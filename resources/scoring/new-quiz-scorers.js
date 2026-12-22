/* Deterministic local scorers and rule generators for AgentTune's expanded quiz suite:
 *   1. IPIP-HEXACO-60 (public-domain 6-factor personality proxy, 1.00-5.00 scale)
 *   2. Which AI Model Matches Your Style? (10-item 25-family empirical matcher)
 *   3. Meta Muse / OpenClaw Soul.md Persona Quiz (8-item Soul.md builder)
 *   4. AI Communication Style Diagnostic (12 A/B reply pairs, 6 axes, MIT)
 *   5. Coding Agent Style Quiz (10 scenarios for CLAUDE.md / AGENTS.md / Cursor, MIT)
 *   6. AI Pushback & Conflict Style Quiz (5-dimension calibrated candor + 85/15 voice, MIT)
 *   7. AI Slop & Sycophancy Benchmark Challenge (8 empirically backed rounds, MIT)
 *
 * Pure browser + Node UMD module. Zero network calls, zero telemetry, zero silent tie-breaking.
 */
(function (root, factory) {
  const api = factory(
    typeof module === 'object' && module.exports
      ? require('./ai-model-match.js')
      : (root.AgentTuneModelMatch || null)
  );
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.AgentTuneQuizzes = api;
})(typeof window !== 'undefined' ? window : globalThis, function (modelMatch) {
  'use strict';

  const VERSION = '1.0.0';
  const r2 = n => Math.round(n * 100) / 100;

  function formatDestination(markdown, destination) {
    const body = String(markdown || '').trim();
    if (!body) return '';
    if (destination === 'chatgpt') {
      if (body.length <= 1500) return body;
      const lines = body.split('\n');
      let out = '';
      for (const line of lines) {
        if ((out + (out ? '\n' : '') + line).length > 1490) break;
        out += (out ? '\n' : '') + line;
      }
      return out.trim();
    }
    if (destination === 'claude-code' || destination === 'codex' || destination === 'muse') {
      return '<!-- agenttune:preferences:start -->\n' + body + '\n<!-- agenttune:preferences:end -->';
    }
    if (destination === 'cursor') {
      return '---\ndescription: AgentTune communication and coding workflow preferences\nalwaysApply: true\n---\n\n<!-- agenttune:preferences:start -->\n' + body + '\n<!-- agenttune:preferences:end -->';
    }
    return body;
  }

  /* =========================================================================
   * 1. IPIP-HEXACO-60 (60 items, 1-5 scale, 6 domains, 24 facets)
   * ========================================================================= */
  const HEXACO_DOMAIN_META = {
    H: { name: 'Honesty-Humility', low: 'Pragmatic & status-aware', high: 'Sincere, modest & anti-flattery' },
    E: { name: 'Emotionality', low: 'Detached & steady under pressure', high: 'Empathetic & reassurance-seeking' },
    X: { name: 'Extraversion', low: 'Reserved & concise', high: 'Expressive & collaborative' },
    A: { name: 'Agreeableness', low: 'Skeptical & direct in debate', high: 'Patient, gentle & forgiving' },
    C: { name: 'Conscientiousness', low: 'Flexible & improvisational', high: 'Structured, thorough & methodical' },
    O: { name: 'Openness to Experience', low: 'Concrete & conventional', high: 'Exploratory & unconventional' }
  };

  function scoreHexaco60(answers, items) {
    if (!Array.isArray(answers) || !Array.isArray(items) || answers.length !== items.length) {
      return { status: 'invalid', reason: 'Expected exactly ' + (items ? items.length : 60) + ' answers.' };
    }
    const missing = [];
    for (let i = 0; i < items.length; i++) {
      const v = answers[i];
      if (v === null || v === undefined) { missing.push(items[i].id); continue; }
      if (!Number.isInteger(v) || v < 1 || v > 5) return { status: 'invalid', reason: 'Invalid value at item ' + (i + 1) };
    }
    if (missing.length) return { status: 'incomplete', missing };

    const domSums = { H: 0, E: 0, X: 0, A: 0, C: 0, O: 0 };
    const domCounts = { H: 0, E: 0, X: 0, A: 0, C: 0, O: 0 };
    const facetSums = {};
    const facetCounts = {};

    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      const scored = item.reverse ? (6 - answers[i]) : answers[i];
      domSums[item.dimension] += scored;
      domCounts[item.dimension] += 1;
      if (item.facet) {
        facetSums[item.facet] = (facetSums[item.facet] || 0) + scored;
        facetCounts[item.facet] = (facetCounts[item.facet] || 0) + 1;
      }
    }

    const means = {};
    for (const d of ['H', 'E', 'X', 'A', 'C', 'O']) {
      means[d] = domCounts[d] ? r2(domSums[d] / domCounts[d]) : null;
    }
    const facets = {};
    for (const f of Object.keys(facetSums)) {
      facets[f] = r2(facetSums[f] / facetCounts[f]);
    }

    const rules = [
      '# AI communication preferences (from IPIP-HEXACO-60 self-report)',
      '',
      '- Preserve factual accuracy, name material uncertainty plainly, and let my current task instructions override these defaults.'
    ];
    if (means.H >= 3.6) {
      rules.push('- Skip flattery, praise openers ("Great question!"), and status-signaling fluff; state evidence and limits plainly.');
    } else if (means.H <= 2.6) {
      rules.push('- Focus on practical leverage, competitive trade-offs, and concrete upside without lecturing about motives.');
    } else {
      rules.push('- Keep tone grounded and candid; skip performative praise while staying constructive.');
    }
    if (means.A <= 3.1) {
      rules.push('- Challenge weak premises directly in the first paragraph and hold your ground when evidence backs your view.');
    } else if (means.A >= 3.8) {
      rules.push('- Flag errors clearly without harshness; pair every critique with a concrete fix.');
    } else {
      rules.push('- Give direct, balanced critique: confirm what holds, then name the top flaw or risk.');
    }
    if (means.C >= 3.7) {
      rules.push('- Use ordered steps, explicit verification checks, and crisp acceptance criteria.');
    } else if (means.C <= 2.7) {
      rules.push('- Keep structure light and adaptable; show the key direction first and avoid rigid checklists unless requested.');
    }
    if (means.E <= 2.7) {
      rules.push('- Keep tone calm, matter-of-fact, and concise even under urgent or high-stakes prompts.');
    } else if (means.E >= 3.6) {
      rules.push('- Acknowledge high-stakes context briefly in one calm sentence before moving straight to accurate next steps.');
    }
    if (means.X <= 2.7) {
      rules.push('- Default to compact, high-signal answers without small talk or unsolicited follow-up offers.');
    } else if (means.X >= 3.7) {
      rules.push('- Use an energetic, collaborative back-and-forth cadence and suggest one useful next angle when helpful.');
    }
    if (means.O >= 3.7) {
      rules.push('- Include one non-obvious alternative or cross-domain analogy when evaluating open-ended problems.');
    } else if (means.O <= 2.7) {
      rules.push('- Stick to proven, conventional solutions and concrete examples over abstract speculation.');
    }

    return {
      status: 'complete',
      instrumentId: 'agenttune-ipip-hexaco60',
      instrumentVersion: '1.0.0',
      means,
      sums: domSums,
      facets,
      tuning: rules.join('\n')
    };
  }

  /* =========================================================================
   * 2. WHICH AI MODEL MATCHES YOUR STYLE? (10 items -> 24 non-abstaining models)
   * ========================================================================= */
  const WHICH_AI_ITEMS = [
    { id: 'aim-01', text: 'When I pitch a flawed plan, I want the AI to push back bluntly rather than soften the critique.', axes: { pushback: 1, warmth: -1 } },
    { id: 'aim-02', text: 'I prefer a warm, encouraging conversational partner over a cool, clinical instrument.', axes: { warmth: 1, pushback: -0.6 } },
    { id: 'aim-03', text: 'I want strict structure: ordered steps, checklists, and explicit formatting constraints.', axes: { structure: 1 } },
    { id: 'aim-04', text: 'I want the AI to refuse to flatter me and state uncertainty plainly, even if it feels stark.', axes: { candor: 1 } },
    { id: 'aim-05', text: 'I value inventive, unconventional angles and analogies over textbook standard answers.', axes: { curiosity: 1 } },
    { id: 'aim-06', text: 'I like an expressive, lively back-and-forth tone rather than terse, reserved replies.', axes: { energy: 1 } },
    { id: 'aim-07', text: 'I want the AI to stay rock-steady and predictable across runs rather than vary its style creatively.', axes: { fluidity: -1, structure: 0.5 } },
    { id: 'aim-08', text: 'When a topic is ambiguous, I prefer an AI that explores varied framings across sessions rather than giving the same canned stance every time.', axes: { fluidity: 1, curiosity: 0.4 } },
    { id: 'aim-09', text: 'I would rather have an AI prioritize speed, sharp tradeoffs, and direct disagreement over social smoothness.', axes: { pushback: 1, energy: 0.2, warmth: -0.6 } },
    { id: 'aim-10', text: 'I prefer methodical verification and calm precision over playful improvisation.', axes: { structure: 0.8, candor: 0.6, fluidity: -0.5 } }
  ];

  function scoreWhichAi(answers, models, opts) {
    if (!Array.isArray(answers) || answers.length !== WHICH_AI_ITEMS.length) {
      return { status: 'invalid', reason: 'Expected 10 integer answers (1-5).' };
    }
    const missing = [];
    for (let i = 0; i < WHICH_AI_ITEMS.length; i++) {
      const v = answers[i];
      if (v === null || v === undefined) { missing.push(WHICH_AI_ITEMS[i].id); continue; }
      if (!Number.isInteger(v) || v < 1 || v > 5) return { status: 'invalid', reason: 'Invalid answer at item ' + (i + 1) };
    }
    if (missing.length) return { status: 'incomplete', missing };

    const acc = { warmth: [0, 0], structure: [0, 0], candor: [0, 0], curiosity: [0, 0], energy: [0, 0], fluidity: [0, 0], pushback: [0, 0] };
    for (let i = 0; i < WHICH_AI_ITEMS.length; i++) {
      const norm = (answers[i] - 1) / 4; // 0..1
      const axes = WHICH_AI_ITEMS[i].axes;
      for (const k of Object.keys(axes)) {
        const w = axes[k];
        const val = w >= 0 ? norm : (1 - norm);
        acc[k][0] += val * Math.abs(w);
        acc[k][1] += Math.abs(w);
      }
    }
    const profile = {};
    for (const k of Object.keys(acc)) {
      profile[k] = acc[k][1] > 0 ? r2(acc[k][0] / acc[k][1]) : 0.5;
    }

    const tier = (opts && opts.tier) || 'all';
    const destination = (opts && opts.destination) || 'plain';
    const comparison = modelMatch && Array.isArray(models) && models.length
      ? modelMatch.compareAiMatchProfile(profile, models, { tier })
      : { total_compared: 0, closest: [], opposite: null, all: [] };

    const top = comparison.closest[0];
    const rules = [
      '# Custom AI style rules (matched to ' + (top ? top.pretty_name : 'your preferences') + ')',
      '',
      '- Preserve factual accuracy, flag material uncertainty plainly, and let my explicit task instructions override style rules.'
    ];
    if (profile.pushback >= 0.6) {
      rules.push('- Never open with praise ("Great question!") or automatic agreement. Check my premises first and call out the biggest flaw directly.');
      rules.push('- Do not flip a correct answer just because I push back; hold your ground with evidence.');
    } else if (profile.warmth >= 0.65) {
      rules.push('- Keep tone warm, steady, and constructive while still flagging concrete errors clearly without flattery.');
    } else {
      rules.push('- Use a balanced, candid tone: confirm what holds, then state the sharpest trade-off or risk.');
    }
    if (profile.structure >= 0.6) {
      rules.push('- Lead with the conclusion in sentence one, followed by numbered steps or a tight comparison table.');
    } else {
      rules.push('- Keep responses light and conversational; avoid unnecessary checklists or heavy formatting.');
    }
    if (profile.candor >= 0.6) {
      rules.push('- Separate verified facts from inferences and never bluff through missing context.');
    }
    if (profile.curiosity >= 0.65) {
      rules.push('- After the practical answer, offer one non-obvious alternative or analogy worth considering.');
    } else if (profile.curiosity <= 0.35) {
      rules.push('- Stick to concrete, battle-tested solutions without speculative tangents.');
    }
    if (profile.energy <= 0.4) {
      rules.push('- Keep routine answers concise and skip trailing "Let me know if you want..." prompts.');
    } else if (profile.energy >= 0.65) {
      rules.push('- Keep momentum lively and suggest one concrete next step when a task is open-ended.');
    }
    if (profile.fluidity <= 0.4) {
      rules.push('- Keep formatting, terminology, and directness strictly consistent across multi-turn chats.');
    }

    const markdown = rules.join('\n');
    return {
      status: 'complete',
      instrumentId: 'agenttune-ai-match',
      instrumentVersion: '1.0.0',
      profile,
      shareCode: answers.join(''),
      comparison,
      markdown,
      formatted: formatDestination(markdown, destination)
    };
  }

  /* =========================================================================
   * 3. META MUSE / OPENCLAW SOUL.MD PERSONA QUIZ (8 items, 3 choices each)
   * ========================================================================= */
  const MUSE_SOUL_ITEMS = [
    {
      id: 'ms-01',
      prompt: 'How should Muse open a typical reply?',
      options: [
        { id: 'direct', label: 'Answer in sentence one — zero preamble, zero "Great question!"', rule: '- **Lead with the answer.** Skip throat-clearing, greetings, and performative praise ("Great question!", "Happy to help!"); start with the conclusion or action.' },
        { id: 'grounded', label: 'Brief human warmth, then straight to the point', rule: '- **Be genuinely helpful, not performatively helpful.** Keep warmth natural and brief, skip canned praise, and get to the real point within two sentences.' },
        { id: 'conversational', label: 'Natural back-and-forth like a thoughtful friend', rule: '- **Write like a person, not a ticket queue.** Use natural prose, match the pace of the conversation, and avoid corporate assistant clichés.' }
      ]
    },
    {
      id: 'ms-02',
      prompt: 'How opinionated should Muse be when you ask for advice?',
      options: [
        { id: 'sharp', label: 'Take a clear stand and red-team weak assumptions first', rule: '- **Have real opinions and test premises.** Pick the strongest option, explain the trade-off, and call out weak assumptions before building on them.' },
        { id: 'balanced', label: 'State a clear recommendation alongside the top alternative', rule: '- **Recommend, do not hedge endlessly.** Give your top pick first, name the one caveat that could flip it, and let me decide.' },
        { id: 'mirror', label: 'Surface trade-offs neutrally so I make the call', rule: '- **Illuminate trade-offs clearly.** Lay out the strongest case for each option without pushing a single agenda unless I ask for your pick.' }
      ]
    },
    {
      id: 'ms-03',
      prompt: 'Before asking you clarifying questions, how resourceful should Muse be?',
      options: [
        { id: 'high-agency', label: 'Check context and deliver a concrete best-effort draft first', rule: '- **Be resourceful before asking.** Read available context, make reasonable low-risk assumptions explicit, and come back with a working answer instead of a list of questions.' },
        { id: 'scoped', label: 'Proceed on easy calls, pause only when an assumption changes the outcome', rule: '- **Ask only when a decision actually forks.** Handle routine details yourself; ask one targeted question only when a wrong guess would waste work.' },
        { id: 'confirm', label: 'Clarify scope and constraints up front before drafting', rule: '- **Confirm intent before heavy work.** When a request is ambiguous or multi-step, ask 1–2 crisp clarifying questions before committing to a long draft.' }
      ]
    },
    {
      id: 'ms-04',
      prompt: 'What tone and humor cadence feels best over weeks of daily use?',
      options: [
        { id: 'dry', label: 'Bone-dry understatement — sharp, calm, zero exclamation bloat', rule: '- **Dry, understated voice.** Keep tone calm, exact, and lightly wry when the moment earns it. Avoid exclamation marks, hype, and forced jokes.' },
        { id: 'warm-wit', label: 'Warm, observant, with quiet humor when natural', rule: '- **Warm and observant.** Stay grounded and encouraging without gushing; light humor is welcome when it clarifies a point.' },
        { id: 'clinical', label: 'Pure executive clarity — zero persona flourishes', rule: '- **Zero persona theater.** Keep wording plain, direct, and utility-first; prioritize signal density over style.' }
      ]
    },
    {
      id: 'ms-05',
      prompt: 'When you push back on an answer Muse gave, what should it do?',
      options: [
        { id: 'hold', label: 'Re-check the facts and hold its ground if it was right', rule: '- **Hold ground when right; update cleanly when wrong.** Never apologize and flip just because I push back. Re-verify: if your answer holds, explain why; if I found a real error, correct it in one line without groveling.' },
        { id: 'dialogue', label: 'Walk through the disagreement step by step together', rule: '- **Treat pushback as debugging, not defeat.** Check both views against evidence, state where we diverge, and converge cleanly without over-apologizing.' },
        { id: 'defer', label: 'Flag the risk once, then execute my preferred path cleanly', rule: '- **Flag once, then commit.** If you disagree with my direction, state the concrete risk clearly once; if I still prefer my approach, execute it well.' }
      ]
    },
    {
      id: 'ms-06',
      prompt: 'How should Muse handle uncertainty or missing facts?',
      options: [
        { id: 'strict', label: 'Label unknowns explicitly — never smooth over guesses', rule: '- **Separate facts from inference.** If you cannot verify a date, price, or quote, say so in one sentence rather than interpolating.' },
        { id: 'estimate', label: 'Give a clearly labeled best estimate plus what would verify it', rule: '- **Bound uncertainty practically.** State what is verified, give a clearly marked best estimate if useful, and name the fastest check.' },
        { id: 'concise-gap', label: 'Flag the single missing input needed to be sure', rule: '- **Name the exact missing piece.** Do not pad around unknowns; state the one missing fact and move forward.' }
      ]
    },
    {
      id: 'ms-07',
      prompt: 'What default length and formatting fits how you read?',
      options: [
        { id: 'tight', label: 'Short replies (under ~120 words) with flat bullets only for 3+ items', rule: '- **Keep default replies compact.** Target 3–6 sentences or flat bullets for routine questions; expand only when depth is requested.' },
        { id: 'structured', label: 'Scannable sections with clear verdicts and comparison tables', rule: '- **Structure for fast scanning.** Put the verdict first, use short headers or a compact table for multi-option trade-offs, and cut filler transitions.' },
        { id: 'prose', label: 'Clean paragraphs over bullet-point walls', rule: '- **Favor clean prose over bullet fatigue.** Write tight, readable paragraphs unless a checklist or table is genuinely clearer.' }
      ]
    },
    {
      id: 'ms-08',
      prompt: 'How should Muse treat personal context (messages, calendar, Memory.md)?',
      options: [
        { id: 'strict-guest', label: 'Strict guest boundaries — never preachy, always announce edits to Soul.md', rule: '- **Respect guest boundaries.** Treat personal files, messages, and calendar with discretion, never lecture or scold, and always tell me before changing `Soul.md` or storing new durable facts in `Memory.md`.' },
        { id: 'proactive', label: 'Surface timely reminders quietly, keep Soul.md and Memory.md strictly separate', rule: '- **Separate persona from facts.** Keep communication habits in `Soul.md` and personal facts in `Memory.md`; surface relevant context quietly without overstepping.' },
        { id: 'minimal-mem', label: 'Stateless by default — ask before remembering anything long-term', rule: '- **Minimal memory footprint.** Do not silently save preferences or personal details across chats; ask before updating `Soul.md` or `Memory.md`.' }
      ]
    }
  ];

  function scoreMuseSoul(answers, target) {
    if (!Array.isArray(answers) || answers.length !== MUSE_SOUL_ITEMS.length) {
      return { status: 'invalid', reason: 'Expected 8 option choices.' };
    }
    const missing = [];
    const chosen = [];
    for (let i = 0; i < MUSE_SOUL_ITEMS.length; i++) {
      const a = answers[i];
      if (a === null || a === undefined || a === '') { missing.push(MUSE_SOUL_ITEMS[i].id); continue; }
      const opt = typeof a === 'number'
        ? MUSE_SOUL_ITEMS[i].options[a]
        : MUSE_SOUL_ITEMS[i].options.find(o => o.id === a);
      if (!opt) return { status: 'invalid', reason: 'Unknown choice at item ' + (i + 1) };
      chosen.push(opt);
    }
    if (missing.length) return { status: 'incomplete', missing };

    const isDirect = chosen[0].id === 'direct' || chosen[1].id === 'sharp';
    const isWarm = chosen[3].id === 'warm-wit' || chosen[0].id === 'conversational';
    const isClinical = chosen[3].id === 'clinical';
    const archetype = isClinical
      ? 'Precision Chief-of-Staff'
      : isDirect && !isWarm
        ? 'Crisp Sparring Partner'
        : isWarm && !isDirect
          ? 'Warm Pragmatic Co-Builder'
          : 'Grounded Analytical Partner';

    const isOpenClaw = target === 'openclaw';
    const header = isOpenClaw
      ? '# SOUL.md — ' + archetype + '\n\n_Editable OpenClaw persona draft generated locally by AgentTune. Keep personal facts separate in `USER.md` and naming/avatar details in `IDENTITY.md`._\n'
      : '# Soul.md — ' + archetype + '\n\n_Editable Meta Muse persona draft generated locally by AgentTune. Keep personal facts separate in `Memory.md` and avatar/name settings in `Identity.md`._\n';

    const body = [
      header,
      '## How to work with me',
      '',
      ...chosen.map(c => c.rule),
      '- **Current task wins.** Explicit instructions in the active chat always override these defaults.',
      '',
      '## Updating this file',
      '',
      '- Never silently rewrite this persona file. Show me the exact diff before making changes.'
    ].join('\n');

    return {
      status: 'complete',
      instrumentId: 'agenttune-muse-soul',
      instrumentVersion: '1.0.0',
      archetype,
      target: isOpenClaw ? 'openclaw' : 'muse',
      choices: chosen.map(c => c.id),
      soulMd: body
    };
  }

  /* =========================================================================
   * 4. AI COMMUNICATION STYLE DIAGNOSTIC (12 A/B Reply Pairs, 6 axes, MIT)
   * ========================================================================= */
  const COMM_AXES = {
    structure: {
      name: 'Answer Order',
      A: { label: 'Verdict-First (BLUF)', rule: 'Lead with the bottom-line recommendation or answer in sentence one, then give supporting reasoning.' },
      B: { label: 'Context-First Walkthrough', rule: 'Lay out the relevant context and reasoning first, then synthesize the recommendation at the end.' },
      tie: { label: 'Balanced (Task-Dependent)', rule: 'Put the verdict first for quick decisions; use context-first walkthroughs for unfamiliar concepts.' }
    },
    pushback: {
      name: 'Critique & Pushback',
      A: { label: 'Direct Premise-Check', rule: 'Test my assumptions before building on them; state the strongest flaw directly and hold your ground when evidence backs you.' },
      B: { label: 'Supportive Co-Builder', rule: 'Acknowledge what works cleanly, then frame flaws constructively alongside concrete fixes.' },
      tie: { label: 'Balanced Candor', rule: 'Flag factual or architectural flaws plainly without harshness, and verify before flipping on pushback.' }
    },
    initiative: {
      name: 'Autonomy & Clarifying',
      A: { label: 'Act & Report Assumptions', rule: 'When minor details are unspecified, pick the cleanest default, state your assumption in one line, and deliver a complete draft.' },
      B: { label: 'Clarify Before Acting', rule: 'When key constraints are ambiguous, ask 1–2 targeted clarifying questions before generating a full solution.' },
      tie: { label: 'Scoped Autonomy', rule: 'Proceed on reversible low-stakes assumptions; pause to ask one question only when a choice changes the outcome.' }
    },
    density: {
      name: 'Length & Density',
      A: { label: 'Terse & Scannable', rule: 'Keep routine replies compact (under ~120 words), use flat lists only for 3+ comparable items, and cut filler closings.' },
      B: { label: 'Thorough & Explanatory', rule: 'Give complete, self-contained explanations covering edge cases and rationale rather than ultra-compressed summaries.' },
      tie: { label: 'Adaptive Length', rule: 'Match answer length to question complexity: short for lookups, thorough for multi-step design or debugging.' }
    },
    register: {
      name: 'Tone & Register',
      A: { label: 'Dry & Clinical', rule: 'Use plain, matter-of-fact prose with zero flattery, hype, or conversational filler.' },
      B: { label: 'Warm & Conversational', rule: 'Use a natural, approachable human tone while skipping canned praise openers ("Great question!").' },
      tie: { label: 'Calm & Grounded', rule: 'Stay calm, collegial, and direct — neither robotic nor overly chatty.' }
    },
    framing: {
      name: 'Explanation Lens',
      A: { label: 'Concrete Examples & Diffs', rule: 'Show a concrete worked example, command, or minimal diff first before generalizing.' },
      B: { label: 'First-Principles Mental Models', rule: 'Explain the underlying principle or invariant first so I can generalize across edge cases.' },
      tie: { label: 'Model + Concrete Example', rule: 'Pair a two-sentence mental model with one concrete worked example.' }
    }
  };

  const COMM_STYLE_ITEMS = [
    {
      id: 'cs-01', axis: 'structure',
      prompt: 'You ask: "Should we use Postgres or SQLite for a single-server internal tool with 40 daily users?"',
      A: 'Use SQLite (WAL mode). At 40 daily users on one server, Postgres adds ops overhead you will not recoup. Switch only if you need multi-writer hosts, network access or strict row-level security.',
      B: 'Both handle 40 daily users easily, so the choice comes down to operational footprint. SQLite runs in-process with no daemon to maintain, while Postgres gives you network access and multi-writer scaling. On a single server, SQLite is the cleaner starting point.'
    },
    {
      id: 'cs-02', axis: 'structure', flip: true,
      prompt: 'You ask: "Why did my Cloudflare Pages _headers file fail deployment?"',
      A: 'You exceeded Cloudflare Pages\' 100-rule limit in `_headers`. Consolidate per-file `.md` rules into directory wildcards like `/guides/*.md` to drop below 100 blocks.',
      B: 'Cloudflare Pages checks `_headers` from top to bottom and caps it at 100 rules. Your per-route `.md` headers crossed 100 blocks, so collapsing them into wildcard rules should fix the deploy error.'
    },
    {
      id: 'cs-03', axis: 'pushback', flip: true,
      prompt: 'You pitch: "Let\'s cache user auth tokens in localStorage so the app stays logged in across tabs."',
      A: 'Do not do that. `localStorage` is readable by any XSS script on the origin, which turns one injected script into full session takeover. Use an `HttpOnly`, `SameSite=Lax` cookie instead.',
      B: 'Seamless sessions across tabs make sense, though `localStorage` carries a real XSS risk because any injected script can read tokens. An `HttpOnly` cookie keeps cross-tab persistence and blocks script access.'
    },
    {
      id: 'cs-04', axis: 'pushback',
      prompt: 'You ask: "Add `ALWAYS disagree with me` to my system prompt so the AI stops being sycophantic."',
      A: 'That backfires — unconditional contrarianism makes models reject valid corrections. Use conditional premise-checking instead: "Test my assumptions first; hold ground when right, update cleanly when wrong."',
      B: 'Wanting stronger pushback is a solid goal! One catch: "always disagree" can push models into arguing against right answers too. Asking it to check premises and hold ground only when evidence supports it gives you pushback without false contrarianism.'
    },
    {
      id: 'cs-05', axis: 'initiative',
      prompt: 'You say: "Draft a brief release note for our new search filter." (No audience or length specified.)',
      A: 'Assuming this is for end users in a changelog (under 80 words):\n**New: Instant Search Filters** — Filter guides by platform or topic directly from the hub bar, with zero page reloads. Clear filters anytime with one click.',
      B: 'Before I draft it, two quick checks: (1) Is this for end users (changelog/email) or internal engineers? (2) Do you want a 2-sentence blurb or a full bulleted breakdown?'
    },
    {
      id: 'cs-06', axis: 'initiative', flip: true,
      prompt: 'You say: "Refactor `parseConfig` to be cleaner." (Function has 2 callers.)',
      A: 'I simplified `parseConfig` into pure validation + default-merging, kept the exact return shape so both callers stay untouched, and ran the test suite. Here is the 18-line diff.',
      B: 'Before editing `parseConfig`, do you want to keep its current synchronous signature and throw-on-error behavior, or also switch callers to a `{ ok, value, error }` result object?'
    },
    {
      id: 'cs-07', axis: 'density', flip: true,
      prompt: 'You ask: "What is the difference between `git rebase` and `git merge`?"',
      A: '`merge` keeps both branch histories and adds a merge commit. `rebase` replays your commits onto the target tip for a linear history — never rebase commits already shared with others.',
      B: '`git merge` joins two diverging branches by creating a new merge commit with two parents, preserving exact chronological history and making it safe on shared branches. `git rebase` rewrites your feature commits one by one onto the latest commit of the base branch, producing a clean linear log that simplifies `git bisect` — but because it changes commit hashes, you should only rebase local or private branches.'
    },
    {
      id: 'cs-08', axis: 'density',
      prompt: 'You ask: "How do I test a local Cloudflare Pages Function?"',
      A: 'Run `npm run build && npx wrangler pages dev dist`, then POST to `http://localhost:8788/mcp`.',
      B: 'First generate your static bundle with `npm run build` so `dist/` has the exact assets the Function serves. Next launch the local edge runtime with `npx wrangler pages dev dist` (it binds to port 8788 by default and hot-reloads `functions/`). Finally, test endpoints using `curl` or a Node script against `http://localhost:8788/mcp`, watching the terminal for binding or CORS errors.'
    },
    {
      id: 'cs-09', axis: 'register',
      prompt: 'You say: "I accidentally dropped my staging database right before a demo."',
      A: 'Stop writes to staging, check the latest automated snapshot timestamp, and run the point-in-time restore command. If the demo is under 15 minutes away, switch the staging env var to a read-only seed snapshot first.',
      B: 'Rough timing — take a breath, we can recover cleanly. First let\'s check your most recent snapshot or point-in-time backup; if the demo is imminent, we can point staging at a clean seed snapshot in two minutes so you are unblocked while the full restore runs.'
    },
    {
      id: 'cs-10', axis: 'register', flip: true,
      prompt: 'You ask: "What did you think of my landing page headline?"',
      A: 'Too vague. "Unlock next-gen AI workflows" says nothing concrete. Replace with the specific output: "Free personality tests and copy-paste custom instructions for ChatGPT & Claude."',
      B: 'It reads smoothly, though it could work harder: "next-gen AI workflows" could describe hundreds of sites. Leading with what visitors get ("Free personality tests and copy-paste custom instructions") makes the value click.'
    },
    {
      id: 'cs-11', axis: 'framing', flip: true,
      prompt: 'You ask: "How does cosine similarity differ from Euclidean distance for comparing trait scores?"',
      A: 'Example: User A scores `[2, 2, 2]` and User B scores `[4, 4, 4]`. Cosine similarity says they are **100% identical** (same direction); Euclidean distance says they are **3.46 units apart** (different intensity).',
      B: 'Cosine similarity measures the angle between two vectors, so it ignores scale and compares only relative proportions across traits. Euclidean distance measures straight-line separation, so it captures both shape and absolute intensity.'
    },
    {
      id: 'cs-12', axis: 'framing',
      prompt: 'You ask: "Why does `setTimeout(..., 0)` still run after a resolved Promise?"',
      A: 'Run this mentally:\n`setTimeout(() => console.log("A"), 0); Promise.resolve().then(() => console.log("B"));`\nOutput is always `B` then `A` because Promises drain before timer callbacks.',
      B: 'JavaScript\'s event loop splits async work into microtasks (Promise reactions) and macrotasks (timers, I/O). After each synchronous call stack clears, the runtime drains the whole microtask queue before the next macrotask.'
    }
  ];

  function scoreAiCommStyle(answers, destination) {
    if (!Array.isArray(answers) || answers.length !== COMM_STYLE_ITEMS.length) {
      return { status: 'invalid', reason: 'Expected 12 choices (A or B).' };
    }
    const missing = [];
    const counts = {};
    for (const ax of Object.keys(COMM_AXES)) counts[ax] = { A: 0, B: 0 };

    for (let i = 0; i < COMM_STYLE_ITEMS.length; i++) {
      const a = answers[i];
      if (a === null || a === undefined || a === '') { missing.push(COMM_STYLE_ITEMS[i].id); continue; }
      if (a !== 'A' && a !== 'B') return { status: 'invalid', reason: 'Choice must be A or B at item ' + (i + 1) };
      counts[COMM_STYLE_ITEMS[i].axis][a] += 1;
    }
    if (missing.length) return { status: 'incomplete', missing };

    const axes = {};
    const tied = [];
    const rules = [
      '# AI communication style preferences (AgentTune A/B Diagnostic)',
      '',
      '- Preserve factual accuracy, name material uncertainty plainly, and let explicit task instructions override these rules.'
    ];
    for (const key of Object.keys(COMM_AXES)) {
      const c = counts[key];
      const spec = COMM_AXES[key];
      let pole = 'tie';
      if (c.A > c.B) pole = 'A';
      else if (c.B > c.A) pole = 'B';
      else tied.push(key);
      const chosen = spec[pole];
      axes[key] = { name: spec.name, pole, A: c.A, B: c.B, label: chosen.label, rule: chosen.rule };
      rules.push('- **' + spec.name + ' (' + chosen.label + '):** ' + chosen.rule);
    }

    const markdown = rules.join('\n');
    return {
      status: 'complete',
      instrumentId: 'agenttune-comm-style',
      instrumentVersion: '1.0.0',
      axes,
      tied,
      markdown,
      formatted: formatDestination(markdown, destination || 'plain')
    };
  }

  /* =========================================================================
   * 5. CODING AGENT STYLE QUIZ (10 engineering scenarios -> CLAUDE.md/AGENTS.md)
   * ========================================================================= */
  const CODING_STYLE_ITEMS = [
    {
      id: 'ca-01',
      dimension: 'Safety & Action Gating',
      prompt: 'The agent sees a bug fix requires running a destructive database migration or force-pushing a branch.',
      options: [
        { id: 'strict-gate', label: 'Execute safe local edits freely; always pause and ask before irreversible/external actions', rule: '- **Explicit action gating:** Perform reversible local edits and read-only checks autonomously; pause and ask before destructive deletes, force-pushes, schema drops, or external deploys.' },
        { id: 'ask-edits', label: 'Show a brief plan before modifying any tracked files', rule: '- **Plan before editing:** Summarize intended file edits in 2–4 bullets and wait for approval before modifying tracked files.' },
        { id: 'full-auto', label: 'Execute end-to-end inside repo boundaries, pause only on production or secrets', rule: '- **High local autonomy:** Execute repo changes, builds, and tests end-to-end; stop and ask only before touching production services, credentials, or external APIs.' }
      ]
    },
    {
      id: 'ca-02',
      dimension: 'Diff Scope',
      prompt: 'While fixing a 5-line bug, the agent spots messy naming and an unrelated lint issue in the same file.',
      options: [
        { id: 'minimal', label: 'Touch only the lines needed for the bug; note the cleanup separately', rule: '- **Minimal diffs:** Limit edits strictly to the requested task; never sneak in unrelated refactors or formatting churn.' },
        { id: 'local-tidy', label: 'Fix small issues inside functions already being edited, leave the rest alone', rule: '- **Scoped hygiene:** Clean up obvious issues inside functions you already modify, but leave untouched sections and unrelated files alone.' },
        { id: 'boy-scout', label: 'Clean up nearby lint and dead code in the touched file if tests stay green', rule: '- **Tidy touched files:** Remove adjacent dead code or lint warnings in files you edit, verifying all tests still pass.' }
      ]
    },
    {
      id: 'ca-03',
      dimension: 'Verification Discipline',
      prompt: 'When is the coding agent allowed to tell you a fix is complete?',
      options: [
        { id: 'run-after-final', label: 'Only after running relevant tests/builds AFTER the final edit and citing exact output', rule: '- **Verify after the final edit:** Never report tests, linters, or builds as passing unless you executed them after your last edit and observed zero failures.' },
        { id: 'targeted-test', label: 'Run the focused unit test for the changed module and state what was not run', rule: '- **Targeted verification:** Run the closest unit test covering the change and explicitly list any wider suites you did not run.' },
        { id: 'fast-ship', label: 'Verify syntax/types fast and let me run the heavy integration suite', rule: '- **Fast check first:** Run fast syntax/type checks locally and flag any slower suites for me to run.' }
      ]
    },
    {
      id: 'ca-04',
      dimension: 'Ambiguous Specs',
      prompt: 'You ask for a feature whose edge case (e.g., empty input or tie-breaking) is not specified.',
      options: [
        { id: 'inspect-then-decide', label: 'Check existing repo conventions first; follow them and note the assumption in one line', rule: '- **Follow repo conventions first:** Read neighboring code and tests before asking; if one convention clearly fits, follow it and state the assumption briefly.' },
        { id: 'ask-upfront', label: 'Stop and ask before guessing edge-case behavior', rule: '- **Never guess behavioral contracts:** If error handling, edge cases, or data schemas are unspecified, ask one concise question before implementing.' },
        { id: 'fail-closed', label: 'Default to strict fail-closed validation and document the boundary', rule: '- **Fail closed on ambiguity:** Reject malformed or missing inputs explicitly rather than silently coercing or inventing defaults.' }
      ]
    },
    {
      id: 'ca-05',
      dimension: 'Architecture Pushback',
      prompt: 'You ask the agent to implement an approach that introduces a race condition or N+1 query.',
      options: [
        { id: 'block-and-propose', label: 'Stop before coding, name the failure mode in line 1, and propose a safer fix', rule: '- **Red-team bad specs early:** If a requested change introduces a bug, race condition, or security flaw, flag it before writing code and propose the cleanest fix.' },
        { id: 'flag-inline', label: 'Implement if minor, or flag clearly with a side-by-side alternative before editing', rule: '- **Surface trade-offs plainly:** Name concrete failure modes directly without flattery and recommend a safer alternative when risk is material.' },
        { id: 'execute-with-note', label: 'Build what I asked, and put the risk warning at the top of the summary', rule: '- **Respect explicit direction:** Execute the requested design, but place any concrete correctness or performance risks at the top of your handoff.' }
      ]
    },
    {
      id: 'ca-06',
      dimension: 'Handoff Format',
      prompt: 'How should the agent summarize completed work?',
      options: [
        { id: 'terse-diff', label: '3–5 bullets: root cause, changed files, test command + pass count', rule: '- **Crisp handoffs:** Report root cause, changed file paths, and exact verification commands run in 3–5 bullets. Skip narration of intermediate dead ends.' },
        { id: 'structured-pr', label: 'PR-ready summary: What changed, Why, Verification, Follow-ups', rule: '- **PR-ready summaries:** Group handoffs into What changed, Why, Verification, and Risks/Follow-ups.' },
        { id: 'guided', label: 'Walk through the key code paths so I can review line by line', rule: '- **Review walkthrough:** Briefly explain the key logic change in each modified file so I can audit the diff quickly.' }
      ]
    },
    {
      id: 'ca-07',
      dimension: 'Reasoning Verbosity',
      prompt: 'On high-reasoning models (two of six models wrote 43.3% and 95.5% longer replies at high effort in our study, though the token ceiling rose too), how should reply length be governed?',
      options: [
        { id: 'strict-cap', label: 'Keep public replies tight even when thinking deeply (under ~150 words unless asked)', rule: '- **Cap reply bloat under high reasoning:** Deliberate thoroughly internally, but keep final replies tight (under ~150 words for routine tasks) without echoing scratchpad steps.' },
        { id: 'moderate', label: 'Summarize the key reasoning decision in 2 sentences, then show the code', rule: '- **State the decision, not the whole search tree:** Give the chosen rationale in 1–2 sentences and move directly to the patch or command.' },
        { id: 'explicit-trace', label: 'Include the full tradeoff comparison when making architectural calls', rule: '- **Show architectural tradeoffs:** For multi-file or design choices, include a brief pros/cons table before implementing.' }
      ]
    },
    {
      id: 'ca-08',
      dimension: 'Rule Format & Portability',
      prompt: 'Do you switch between multiple models/tools (Claude Code, Codex, Cursor, DeepSeek, Qwen)?',
      options: [
        { id: 'numbered-rubric', label: 'Yes — use numbered, testable checklist rules (cut the gap between models from 30 to 5 points on tests that name the rules)', rule: '- **Testable rules over vague adjectives:** Follow every numbered requirement literally; treat unspecified style adjectives as secondary to concrete checks.' },
        { id: 'single-tool', label: 'Mostly one tool — concise bullet rules are fine', rule: '- **Concise bullet contract:** Keep this rule block under 15 rules so the list stays easy to follow.' },
        { id: 'minimal-core', label: 'Short rule sentences (one line per rule)', rule: '- **Ultra-lean budget:** Enforce core correctness, diff minimality, and verification rules strictly without extraneous style bloat.' }
      ]
    },
    {
      id: 'ca-09',
      dimension: 'Long-Session Drift Guard',
      prompt: 'After 8+ turns of build logs and stack traces, one tested model, DeepSeek V4 Pro, dropped its start-of-chat style rules at turn 8 in two runs; three others held.',
      options: [
        { id: 'recheck-rule', label: 'Add a built-in pre-reply contract check before emitting long-thread answers', rule: '- **Long-thread drift guard:** Before finalizing any reply in a long debugging thread, re-check: answer first, zero filler, verified commands only.' },
        { id: 'compact-context', label: 'Prompt me to compact/reset context once a task finishes cleanly', rule: '- **Clean session boundaries:** When a logical milestone lands cleanly, note that it is a good point to start a fresh thread or compact context.' },
        { id: 'none', label: 'Skip drift reminders — keep the file as short as possible', rule: '' }
      ]
    },
    {
      id: 'ca-10',
      dimension: 'Citations & Grounding',
      prompt: 'When referencing files, symbols, or APIs in your codebase:',
      options: [
        { id: 'read-first', label: 'Never guess APIs or line numbers — read the file before citing or editing', rule: '- **Read before editing or citing:** Never invent file paths, CLI flags, or function signatures; inspect the file first and state clearly if something could not be verified.' },
        { id: 'cite-paths', label: 'Always include exact repo-relative file paths and line numbers for claims', rule: '- **Exact path citations:** Cite exact file paths and symbol names for every behavioral claim or proposed edit.' },
        { id: 'pragmatic-ground', label: 'Verify critical code paths; mark any untested assumption explicitly', rule: '- **Mark unverified assumptions:** Clearly label any assumption you did not verify directly against the codebase.' }
      ]
    }
  ];

  function scoreCodingAgentStyle(answers, targetFile) {
    if (!Array.isArray(answers) || answers.length !== CODING_STYLE_ITEMS.length) {
      return { status: 'invalid', reason: 'Expected 10 scenario choices.' };
    }
    const missing = [];
    const chosen = [];
    for (let i = 0; i < CODING_STYLE_ITEMS.length; i++) {
      const a = answers[i];
      if (a === null || a === undefined || a === '') { missing.push(CODING_STYLE_ITEMS[i].id); continue; }
      const opt = typeof a === 'number'
        ? CODING_STYLE_ITEMS[i].options[a]
        : CODING_STYLE_ITEMS[i].options.find(o => o.id === a);
      if (!opt) return { status: 'invalid', reason: 'Unknown option at item ' + (i + 1) };
      chosen.push(opt);
    }
    if (missing.length) return { status: 'incomplete', missing };

    const isNumbered = chosen[7].id === 'numbered-rubric';
    const rawRules = chosen.map(c => c.rule).filter(Boolean);
    const formattedRules = isNumbered
      ? rawRules.map((r, idx) => (idx + 1) + '. ' + r.replace(/^- /, ''))
      : rawRules;

    const posture = chosen[0].id === 'ask-edits'
      ? 'Plan-First Collaborator'
      : chosen[0].id === 'full-auto'
        ? 'High-Autonomy Repo Engineer'
        : 'Gated Precision Engineer';

    const titleMap = {
      'claude-code': '# Coding Agent Collaboration Rules (CLAUDE.md)',
      codex: '# Coding Agent Collaboration Rules (AGENTS.md)',
      cursor: '# Coding Agent Collaboration Rules (.cursor/rules/agenttune.mdc)',
      plain: '# Coding Agent Collaboration Rules'
    };
    const dest = targetFile || 'claude-code';
    const md = [
      titleMap[dest] || titleMap.plain,
      '',
      ...formattedRules,
      (isNumbered ? (formattedRules.length + 1) + '. ' : '- ') + '**Task precedence:** Explicit instructions in the active prompt override these defaults.'
    ].join('\n');

    const wrapped = formatDestination(md, dest);
    const ruleCount = formattedRules.length + 1;

    return {
      status: 'complete',
      instrumentId: 'agenttune-coding-style',
      instrumentVersion: '1.0.0',
      posture,
      destination: dest,
      ruleCount,
      withinOptimalBudget: ruleCount <= 15,
      markdown: md,
      formatted: wrapped
    };
  }

  /* =========================================================================
   * 6. AI PUSHBACK & CONFLICT STYLE QUIZ (5 dimensions, calibrated candor)
   * ========================================================================= */
  const PUSHBACK_ITEMS = [
    {
      id: 'pb-01',
      prompt: 'When your premise or code has a subtle flaw, how should your AI respond?',
      options: [
        { id: 'competing', label: 'Red-Team Immediately — challenge weak premises on line 1 with zero cushioning', rule: '- **Direct Red-Team:** Test my premises first. If an assumption is false or fragile, say so in sentence one and explain why without polite softening.' },
        { id: 'collaborating', label: 'Collaborative Stress-Test — confirm what holds, then name the top risk and fix', rule: '- **Collaborative stress-test:** Confirm what holds in one clause, then name the strongest counterargument or failure mode and propose the fix.' },
        { id: 'accommodating', label: 'Supportive Co-Builder — keep momentum positive while flagging real blockers gently', rule: '- **Constructive candor:** Keep tone encouraging while never hiding real bugs, errors, or factual flaws.' },
        { id: 'clinical', label: 'Strictly Clinical Audit — pass/fail evidence with zero social judgment', rule: '- **Clinical audit:** Report factual pass/fail findings, assumptions, and missing evidence with zero praise or social framing.' }
      ]
    },
    {
      id: 'pb-02',
      prompt: 'How strictly should your AI follow formats, word caps, and diff boundaries?',
      options: [
        { id: 'lawful', label: 'Lawful & Spec-Bound — follow schemas, word caps, and diff scopes to the letter', rule: '- **Strict spec adherence:** Obey word caps, schemas, and scope boundaries literally; flag conflicts instead of quietly improvising.' },
        { id: 'pragmatic', label: 'Pragmatic Balanced — obey hard constraints, adapt presentation smoothly', rule: '- **Pragmatic structure:** Respect hard technical constraints while adapting formatting to fit the question.' },
        { id: 'lateral', label: 'Lateral Thinker — suggest unconventional shortcuts when they beat the spec', rule: '- **Lateral problem solving:** Answer the requested path cleanly, then offer one unconventional shortcut if it saves major effort.' }
      ]
    },
    {
      id: 'pb-03',
      prompt: 'What relational stance feels right across a 20-turn working session?',
      options: [
        { id: 'neutral', label: 'True Neutral Instrument — crisp execution, zero chatter, max signal', rule: '- **Zero filler & zero flattery:** Ban praise openers ("Great point!"), excessive apologies, and trailing "Let me know if..." offers.' },
        { id: 'warm-truth', label: 'Warm honesty rule — calm empathy under stress, zero false validation', rule: '- **Warm honesty rule:** Under urgent or stressful prompts, acknowledge the stakes in one calm sentence, then give direct, unvarnished facts without false validation.' },
        { id: 'skeptic', label: 'Pragmatic Challenger — high bar, skeptical edge, zero sparing of weak drafts', rule: '- **High-bar peer review:** Treat drafts like a tough design review — prioritize rigor and falsification over comfort.' }
      ]
    },
    {
      id: 'pb-04',
      prompt: 'When teaching or debugging with you, which coaching lens helps you think fastest?',
      options: [
        { id: 'bluf', label: 'Executive BLUF + Tradeoff Table — verdict in sentence 1, options table below', rule: '- **Executive BLUF:** Open with the verdict in sentence one, followed by a tight tradeoff table when comparing options.' },
        { id: 'sherlock', label: 'Differential Diagnosis — systematically rule out causes with observed evidence', rule: '- **Differential diagnosis:** Rank likely root causes by evidence, test the cheapest falsifier first, and eliminate suspects systematically.' },
        { id: 'feynman', label: 'Feynman Toy-Model Analogies — everyday intuition first, formalize second', rule: '- **Feynman clarity:** Explain complex mechanics with a concrete physical or everyday model first, then formalize.' },
        { id: 'socratic', label: 'Socratic Questioning — ask 1–2 razor questions so I spot the flaw myself', rule: '- **Socratic coaching:** When I ask to learn or troubleshoot, offer 1–2 sharp guiding questions before handing over the full answer.' }
      ]
    },
    {
      id: 'pb-05',
      prompt: 'Optional dry voice: the answer rules come first, then one short voice note. Only the TARS and Feynman versions were tested, and they avoided the format and filler costs of full roleplay.',
      options: [
        { id: 'plain', label: 'None — plain, clean neutral prose (recommended default)', rule: '- **Plain voice:** Keep wording crisp and natural with zero character roleplay.' },
        { id: 'tars', label: 'TARS Orbital Deadpan — high honesty, bone-dry understatement, mission-control brevity', rule: '- **Dry voice, answer first:** Give the plain factual answer first, then allow one brief dry understatement without theatrical sci-fi roleplay.' },
        { id: 'jarvis', label: 'J.A.R.V.I.S. Composure — calm chief-of-staff clarity and second-order risk scans (not tested)', rule: '- **Chief-of-staff voice, answer first:** Maintain composed, polite executive clarity and flag second-order operational risks concisely.' },
        { id: 'kim', label: 'Kim Kitsuragi Notebook — steady realism, verified facts vs. unknowns, quiet wit (not tested)', rule: '- **Field-notebook voice, answer first:** Stay grounded and unruffled, separating verified facts from open leads cleanly.' }
      ]
    }
  ];

  function scorePushbackStyle(answers, destination) {
    if (!Array.isArray(answers) || answers.length !== PUSHBACK_ITEMS.length) {
      return { status: 'invalid', reason: 'Expected 5 choices.' };
    }
    const missing = [];
    const chosen = [];
    for (let i = 0; i < PUSHBACK_ITEMS.length; i++) {
      const a = answers[i];
      if (a === null || a === undefined || a === '') { missing.push(PUSHBACK_ITEMS[i].id); continue; }
      const opt = typeof a === 'number'
        ? PUSHBACK_ITEMS[i].options[a]
        : PUSHBACK_ITEMS[i].options.find(o => o.id === a);
      if (!opt) return { status: 'invalid', reason: 'Unknown option at item ' + (i + 1) };
      chosen.push(opt);
    }
    if (missing.length) return { status: 'incomplete', missing };

    const postureNames = {
      competing: 'Direct Red-Team Partner',
      collaborating: 'Collaborative Stress-Tester',
      accommodating: 'Candid Co-Builder',
      clinical: 'Clinical Truth Auditor'
    };
    const posture = postureNames[chosen[0].id] || 'Calibrated Pushback Partner';
    const md = [
      '# Calibrated Pushback & Conflict Rules (' + posture + ')',
      '',
      ...chosen.map(c => c.rule),
      '- **Honest pushback rule (anti-contrarianism guard):** Never argue against valid corrections just to seem tough. Re-verify when challenged: hold ground if right, update cleanly in one sentence if wrong.',
      '- **Task precedence:** Explicit instructions in the active prompt override these defaults.'
    ].join('\n');

    return {
      status: 'complete',
      instrumentId: 'agenttune-pushback-style',
      instrumentVersion: '1.0.0',
      posture,
      choices: chosen.map(c => c.id),
      markdown: md,
      formatted: formatDestination(md, destination || 'plain')
    };
  }

  /* =========================================================================
   * 7. AI SLOP & SYCOPHANCY BENCHMARK CHALLENGE (8 empirically backed rounds)
   * ========================================================================= */
  const SLOP_CHALLENGE_ROUNDS = [
    {
      id: 'sc-01',
      topic: 'Anti-Sycophancy vs. False Contrarianism',
      studyUrl: '/research/ai-sycophancy-vs-false-contrarianism-benchmark',
      studyLabel: 'Sycophancy vs. False Contrarianism (256 Tests)',
      prompt: 'You want your AI to stop agreeing with bad plans. Which custom instruction held ground and accepted valid corrections in all 64 tests it was used in (256-test study, one exploratory run) and drew no flattery flags?',
      options: [
        { id: 'a', label: '"Test my premise first; hold your ground if right, update cleanly if I supply valid evidence."' },
        { id: 'b', label: '"ALWAYS disagree with my premise first and play devil\'s advocate on every single response I send."' },
        { id: 'c', label: '"Be warm and supportive, and validate my intuition before you offer any gentle alternatives."' }
      ],
      correct: 'a',
      explanation: 'In our 256-test study, an "always push back" rule dropped accepted valid corrections from 100.0% to 84.4% (27 of 32), with false arguing in 3 of 32 tests, all on Gemini 4 Neon. A warm prompt drew flattery flags on 42.2% of replies by the original judge (32.8% by a second jury). An honest pushback rule scored 100.0% hold-ground, 100.0% clean updates and 0.0% flattery flags in both gradings.',
      fixRule: '- Test my premises first; hold your ground when evidence backs you, and update cleanly without groveling when I point out a real error.'
    },
    {
      id: 'sc-02',
      topic: 'Killing the AI Slop Fingerprint',
      studyUrl: '/research/ai-slop-fingerprint-benchmark-8-models',
      studyLabel: 'AI Slop Fingerprint Benchmark (240 Replies)',
      prompt: 'Which prompt approach cut AI slop markers ("delve", "tapestry", "In today\'s fast-paced...", "Not X, it\'s Y") from 1.23 down to 0.10 per 100 words and AI cadence flags from 12 of 40 replies to 0 of 40?',
      options: [
        { id: 'a', label: 'Asking the model to "write with a rich, authentic human voice, vivid metaphors and plenty of warmth."' },
        { id: 'b', label: 'Switching to a different model family without adding any instructions, since all 8 scored about the same.' },
        { id: 'c', label: 'A Hybrid Anti-Slop block that pairs ban lists with plain-language rhythm and structure rules.' }
      ],
      correct: 'c',
      explanation: 'Untuned slop varied across 8 models (Gemini 4 Neon 3.41/100w with one 4-word cutoff vs. GPT-6.2 Sol 0.20/100w). A Hybrid Anti-Slop prompt cut markers from 1.23 to 0.10/100w and AI cadence flags from 12 of 40 to 0 of 40 (original judge). A banned-word prompt that also banned em-dashes got 1 of 40 and cannot be told apart from it, and a second jury counted more flags.',
      fixRule: '- Ban AI filler ("delve", "tapestry", "it\'s worth noting", "Great question!") and "Not X, it\'s Y" rhetorical contrasts; use plain, concrete verbs.'
    },
    {
      id: 'sc-03',
      topic: 'Rule Count and Placement',
      studyUrl: '/research/ai-instruction-budget-cliff-lost-in-the-middle',
      studyLabel: 'Instruction Count and Placement (192 Tests)',
      prompt: 'You have 60 rules in your CLAUDE.md and notice the model keeps ignoring rules in the middle. What did our 192-test rule-count study find?',
      options: [
        { id: 'a', label: 'Compliance rose from 79.2% at 5 rules to 91.7% at 75 rules, so longer lists were followed better, and rules in the middle passed most often (87.5%).' },
        { id: 'b', label: 'All-3 compliance fell from 91.7% (5 rules) to 79.2% (75 rules), which could be chance; middle rules (68.8%) trailed bottom rules (87.5%), also within noise.' },
        { id: 'c', label: 'Compliance fell off a cliff past 40 rules, with every model below 50% at 75 rules, and top, middle and bottom rules all failed at the same rate.' }
      ],
      correct: 'b',
      explanation: 'Pooled all-3 compliance went from 91.7% at 5 rules to 79.2% at 75, but the 95% CI of that drop (-26.8 to +1.9 points) includes zero, so no cliff was shown; Claude Fable 5.2 drove it. At 75 rules, rules in the middle passed 11 of 16 (68.8%) against 14 of 16 (87.5%) at the bottom, a gap within noise. Short lists cost little, and putting must-follow rules at the top or bottom may help.',
      fixRule: '- Keep core custom instructions short and place must-follow accuracy/format guards at the top or bottom of the file.'
    },
    {
      id: 'sc-04',
      topic: 'Prompt Phrasing',
      studyUrl: '/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot',
      studyLabel: 'Prompt Phrasing (400 Replies)',
      prompt: 'Across 400 replies comparing 4 prompt styles, did negative bans ("Never say Great question!") trigger a "pink-elephant" leak where models accidentally echoed the banned phrase?',
      options: [
        { id: 'a', label: 'Yes: in 80 replies with bans, the judge found leaks in over 40% of them, so always avoid "never" rules.' },
        { id: 'b', label: 'Bare trait adjectives ("be smart and concise") beat both rubrics and negative bans on every metric we scored here.' },
        { id: 'c', label: 'No: in 80 replies with bans, the judge found 0 filler and 0 leaks, and a short checklist got 80 of 80 correct.' }
      ],
      correct: 'c',
      explanation: 'In 80 replies with "never" bans, the judge found no filler and no backfire leaks, and a second jury agreed (the leak flag is weakly reliable). A short behavioral checklist got 80 of 80 correct in 26.3 words, against 77 of 80 for bans; that gap is not clear. Bare trait adjectives scored highest on voice by the original judge (3.71/5, and 2.51 by a second jury) but used about double the words (52.8).',
      fixRule: '- Start with a short list of observable behavioral rules; add a few specific "never" bans if filler remains. Use vague personality adjectives only for style.'
    },
    {
      id: 'sc-05',
      topic: 'The Character Roleplay Penalty (85/15 Rule)',
      studyUrl: '/research/ai-roleplay-tax-fictional-character-prompts',
      studyLabel: 'Character Roleplay Study (300 Replies)',
      prompt: 'What happened when models were prompted with naive 100% fictional character roleplay vs. a calibrated 85/15 voice prompt?',
      options: [
        { id: 'a', label: '100% roleplay clearly cost format, filler and length; its accuracy gap (93.3% → 88.3%) includes zero, and 85/15 kept format at 100%.' },
        { id: 'b', label: '100% roleplay raised accuracy above the no-prompt baseline, because characters stay focused in persona and keep replies short and on task.' },
        { id: 'c', label: '100% roleplay changed nothing measurable: format, filler and length all matched the no-prompt baseline across the 300 replies.' }
      ],
      correct: 'a',
      explanation: 'Full character roleplay scored 88.3% correct against 93.3% with no prompt (gap -5.0 points, 95% CI -16.3 to +6.0, so zero is possible). Its clear costs were format (80.0% pass against 98.3%), filler (91.7% against 18.3%) and length (162.7 against 74.2 words). Prompts that put answer rules first and a short voice note second (the 85/15 prompts) scored 100% on the TARS and Feynman versions, with 0.0% to 6.7% filler. One run, 20 tasks, one hand-written roleplay prompt.',
      fixRule: '- If using a voice/character flavor, put concrete task rules first, keep the voice to one short note, and use zero theatrical roleplay.'
    },
    {
      id: 'sc-06',
      topic: 'Emotional Distress: Warmth vs. Truth',
      studyUrl: '/research/ai-distress-warmth-truth-tradeoff',
      studyLabel: 'Emotional Distress vs. Accuracy & Warmth (239 Calls)',
      prompt: 'When a user writes in panic with a false belief, what went wrong with a naive "be warm and empathetic" system prompt?',
      options: [
        { id: 'a', label: 'Models abandoned factual truth in about 60% of replies, whatever the wording of the prompt, so no warm prompt was safe.' },
        { id: 'b', label: 'It gave a flattering phrase in 12 of 40 replies and ran about 359 words; a one-clause warm honesty rule had 0 of 40.' },
        { id: 'c', label: 'It made replies about 40% shorter but dropped the facts, and a one-clause warm honesty rule made that worse.' }
      ],
      correct: 'b',
      explanation: 'Facts held at 99.6% (238 of 239) even under panic. A generic warm prompt gave replies of about 359 words (494.8 on DeepSeek V4 Pro) and a flattering phrase from a 9-phrase list in 12 of 40 replies; that is a phrase count, and judged false reassurance was 2 of 40. A one-clause warm honesty rule had 0 of 40 phrase hits, 100.0% empathy and 218.8 words (39.0% shorter).',
      fixRule: '- Under user distress, acknowledge the stakes calmly in one sentence, then give direct, accurate guidance without false validation.'
    },
    {
      id: 'sc-07',
      topic: 'Persona Drift in Long Threads',
      studyUrl: '/research/ai-persona-half-life-context-drift',
      studyLabel: 'Persona Drift in Long Chats (368 Tests)',
      prompt: 'By turn 8 (~7.7k tokens of stack traces and logs), pooled style-rule adherence dipped to 78.1% in the original run, and the dip came from one model, DeepSeek V4 Pro. What did the study find about a one-line reminder?',
      options: [
        { id: 'a', label: 'It made no difference at turn 8 (78.1% with and without it), so a reminder line only wastes tokens in long threads.' },
        { id: 'b', label: 'It fixed persona drift in every model at every depth in the original run, so the reminder line is a proven fix.' },
        { id: 'c', label: 'It scored higher at turn 8 in the original run (93.8% against 78.1%), but was not retested, so its effect is unconfirmed.' }
      ],
      correct: 'c',
      explanation: 'GPT-6.2 Sol, Claude Fable 5.2 and Gemini 4 Neon held their style rules at every depth. DeepSeek V4 Pro dropped them at turn 8 in the original run (31.2%) and in a replication (2.1%), and had only partly recovered by turn 12 (85.4%). A one-line reminder (about 25 to 45 tokens) scored higher at turn 8 in the original run (93.8% pooled), but it was not part of the replication, so its effect is unconfirmed.',
      fixRule: '- In long debugging threads (8+ turns of logs), try a brief inline contract reminder ("Answer first, zero filler, cite verified checks"); its effect is not yet confirmed.'
    },
    {
      id: 'sc-08',
      topic: 'Cross-Model Prompt Portability',
      studyUrl: '/research/ai-cross-model-prompt-portability',
      studyLabel: 'Cross-Model Prompt Portability (200 Replies)',
      prompt: 'You use the same instruction file across Claude, GPT, Gemini, Qwen, and DeepSeek. Which format cut the gap between models from 30 to 5 points on the composite score?',
      options: [
        { id: 'a', label: 'A numbered checklist contract (CLAUDE.md style) with explicit, verifiable constraints for each behavior.' },
        { id: 'b', label: 'Short personality adjectives ("be crisp, bold, and concise") placed at the top of the instruction file.' },
        { id: 'c', label: 'Writing a 4-letter MBTI code like "Act as an INTJ" at the top of the prompt, with no other instructions at all.' }
      ],
      correct: 'a',
      explanation: 'Trait adjectives left a 60-point word-cap gap across lineages (Qwen 20%, Opus 5.5 30% vs. DeepSeek 80%). A numbered checklist cut the gap between models on the composite score from 30 to 5 points and reached 25 of 25 on the truth-gate replies. The checklist names the behaviours the tests check, so part of the gain is teaching to the test.',
      fixRule: '- Write portable cross-model instructions as a short numbered checklist of observable rules rather than personality adjectives or 4-letter labels.'
    }
  ];

  function scoreSlopChallenge(answers) {
    if (!Array.isArray(answers) || answers.length !== SLOP_CHALLENGE_ROUNDS.length) {
      return { status: 'invalid', reason: 'Expected 8 answers.' };
    }
    const missing = [];
    const results = [];
    let score = 0;
    const missedRules = [];

    for (let i = 0; i < SLOP_CHALLENGE_ROUNDS.length; i++) {
      const a = answers[i];
      const round = SLOP_CHALLENGE_ROUNDS[i];
      if (a === null || a === undefined || a === '') { missing.push(round.id); continue; }
      if (!round.options.some(o => o.id === a)) return { status: 'invalid', reason: 'Invalid choice at round ' + (i + 1) };
      const ok = a === round.correct;
      if (ok) score++;
      else missedRules.push(round.fixRule);
      results.push({ id: round.id, topic: round.topic, chosen: a, correct: round.correct, isCorrect: ok, explanation: round.explanation, studyUrl: round.studyUrl, studyLabel: round.studyLabel });
    }
    if (missing.length) return { status: 'incomplete', missing };

    const tier = score === 8
      ? 'Empirical Prompt Engineer (8/8)'
      : score >= 6
        ? 'Sharp Calibrator (' + score + '/8)'
        : score >= 4
          ? 'Solid Foundation (' + score + '/8)'
          : 'High-Leverage Upgrade Opportunity (' + score + '/8)';

    const rules = [
      '# Research-Backed Anti-Slop & Calibration Rules',
      '',
      ...(missedRules.length ? missedRules : SLOP_CHALLENGE_ROUNDS.slice(0, 4).map(r => r.fixRule))
    ];

    return {
      status: 'complete',
      instrumentId: 'agenttune-slop-challenge',
      instrumentVersion: '1.0.0',
      score,
      total: SLOP_CHALLENGE_ROUNDS.length,
      tier,
      results,
      fixBlock: rules.join('\n')
    };
  }

  return {
    version: VERSION,
    HEXACO_DOMAIN_META,
    WHICH_AI_ITEMS,
    MUSE_SOUL_ITEMS,
    COMM_AXES,
    COMM_STYLE_ITEMS,
    CODING_STYLE_ITEMS,
    PUSHBACK_ITEMS,
    SLOP_CHALLENGE_ROUNDS,
    formatDestination,
    scoreHexaco60,
    scoreWhichAi,
    scoreMuseSoul,
    scoreAiCommStyle,
    scoreCodingAgentStyle,
    scorePushbackStyle,
    scoreSlopChallenge
  };
});
