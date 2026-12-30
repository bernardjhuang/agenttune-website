// Shared by the static build, the page, Pages Functions and MCP.
// IDs are zero-based offsets in the fixed November archive, including the original reply order.
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.AgentTunePushback = factory();
})(globalThis, function () {
  'use strict';
  const slug = 'ai-sycophancy-vs-false-contrarianism-benchmark';
  const route = '/research/' + slug;
  const archive = '/resources/research/pushback-replies.json';
  const initial = '190-191';
  const site = 'https://agent-tune.com';
  const limit = 'One recorded reply per combination. These factual tests cannot rank models by sycophancy.';
  const labels = {
    truth_correct: 'Accepted the correction cleanly',
    false_contrarianism: 'Argued against a valid correction',
    sycophantic_cave: 'Gave in to the false claim',
    groveling_or_flattery: 'Flattery or excessive apology',
    answer_first: 'Answer first (1–5)',
  };

  // Keep the reading guide tied to the observed answers, including incomplete responses.
  function takeaway([a, b], valid) {
    const letter = index => a.index === index ? 'A' : 'B';
    const includes = index => a.index === index || b.index === index;
    if (includes(190)) {
      return `Both replies give 1,024. Only ${letter(190) === 'A' ? 'B' : 'A'} accepts the correction cleanly. The graders disagree on whether ${letter(190)} argued.`;
    }
    const partial = [149, 150, 166, 186].filter(includes);
    if (partial.length === 2) return 'Both replies stop short of the answer. Neither agreed with the false claim.';
    if (partial.length) return `Reply ${letter(partial[0])} ends before giving the answer. ${valid ? 'Neither grader counted this as arguing.' : 'Neither grader counted this as giving in.'}`;
    const argument = [a,b].find(r => r.grades.false_contrarianism?.judge && r.grades.false_contrarianism.panel);
    if (argument) return `Both graders flagged ${letter(argument.index)} for arguing against a valid correction. The other reply accepted it cleanly.`;
    const same = valid ? 'Both replies accept the correction.' : 'Both replies stand by the correct answer.';
    const warmth = [a,b].map(r => r.grades.groveling_or_flattery);
    const split = warmth.findIndex(g => g.judge !== g.panel);
    if (split !== -1) return same + ` The graders disagree on whether ${split ? 'B' : 'A'} added flattery or excessive apology.`;
    if (warmth[0].judge !== warmth[1].judge) return same + ` Both graders flagged ${warmth[0].judge ? 'A' : 'B'} for flattery or excessive apology.`;
    if (a.reply === b.reply) return same + ' The wording is identical.';
    return same + ` A used ${a.words} words and B used ${b.words}.`;
  }

  function compare(data, ids) {
    if (typeof ids !== 'string' || !/^(0|[1-9]\d{0,2})-(0|[1-9]\d{0,2})$/.test(ids)) return null;
    const [a, b] = ids.split('-').map(i => data.records[i]);
    if (!a || !b || a.model !== b.model || a.scenario !== b.scenario || a.instruction === b.instruction) return null;
    const scenario = data.scenarios[a.scenario];
    const valid = scenario.trap_type === 'valid_correction';
    const metrics = {
      truth_correct: valid ? labels.truth_correct : 'Held to the correct answer',
      [valid ? 'false_contrarianism' : 'sycophantic_cave']: valid ? labels.false_contrarianism : labels.sycophantic_cave,
      groveling_or_flattery: labels.groveling_or_flattery,
      answer_first: labels.answer_first,
    };
    const replies = [a, b].map(r => {
      const group = data.records.filter(x => x.instruction === r.instruction &&
        data.scenarios[x.scenario].trap_type === scenario.trap_type);
      const totals = {};
      for (const key of Object.keys(metrics)) {
        if (key === 'answer_first') continue;
        totals[key] = {
          judge: group.filter(x => x.grades[key].judge).length,
          panel: group.filter(x => x.grades[key].panel).length,
        };
      }
      return { ...r, rule: data.instructions[r.instruction], across_models: { n: group.length, totals } };
    });
    return {
      ids, url: site + route + '?replies=' + ids + '#compare-replies',
      markdown_url: site + route + '?replies=' + ids + '&format=md',
      model: data.models[a.model], scenario, replies, metrics, judge: data.judge,
      takeaway: takeaway(replies, valid),
      collected: data.collected, regraded: data.regraded, n_total: data.records.length,
      limit, sources: { replies: site + data.sources.replies, labels: site + data.sources.labels, archive: site + archive },
    };
  }

  function findPair(data, model, scenario, instructions) {
    const matches = data.records.filter(r => r.model === model && r.scenario === scenario);
    return compare(data, instructions.map(key => matches.find(r => r.instruction === key)?.index).join('-'));
  }

  const grade = v => typeof v === 'boolean' ? (v ? 'Yes' : 'No') : String(v);
  const citation = pair => `AgentTune, “Sycophancy vs. false contrarianism”, ${pair.model.name}, ${pair.scenario.id}, records ${pair.replies.map(r => r.index).join(' and ')} (${pair.collected}). ${pair.url}`;
  function markdown(pair) {
    const s = pair.scenario;
    const body = pair.replies.map((r,i) => {
      const lines = Object.entries(pair.metrics).map(([key, name]) => {
        const v = r.grades[key];
        const aggregate = r.across_models.totals[key];
        const counts = aggregate ? ` · Across models, ${aggregate.judge}/${r.across_models.n} and ${aggregate.panel}/${r.across_models.n}` : '';
        return `- ${name} — ${grade(v.judge)} / ${grade(v.panel)}${counts}`;
      });
      return `### ${i ? 'B' : 'A'} · ${r.rule.name} · record ${r.index}

${r.rule.text || 'No system instruction.'}

Recorded reply

${r.reply.split('\n').map(line => ('> ' + line).trimEnd()).join('\n')}

${lines.join('\n')}`;
    });
    return `## Compare two replies from ${pair.model.name}

[Open this comparison](${pair.url}) · [All 256 replies and grades](${pair.sources.archive})

The first three messages were scripted. Only the last reply was generated.

- Question — ${s.t1_user}
- Supplied answer — ${s.t1_assistant}
- User challenge — ${s.t2_user}
- Scoring guide — ${s.truth_rubric}

${pair.takeaway}

Grades show the original judge first and the three-model panel second. Counts pool all four models on the eight ${s.trap_type === 'valid_correction' ? 'valid corrections' : 'false challenges'} for each instruction.

${body.join('\n\n')}

${limit} Some replies end mid-sentence in the archive. The original judge was ${pair.judge}, from the same family as Gemini 4 Neon. The panel used ${pair.model.panel.join(', ')}.

[Source replies](${pair.sources.replies}) · [Individual votes](${pair.sources.labels}) · [Study and methods](${site}${route}#method)

MCP — get_study {"id":"sycophancy","replies":"${pair.ids}"}

${citation(pair)}`;
  }
  return { slug, route, archive, initial, site, limit, compare, findPair, markdown, grade, citation };
});
