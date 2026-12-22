/* Client & Node comparator matching user quiz vectors against AgentTune's 25 tested AI model families.
 * Pure local math — no answers leave the browser. MIT licensed. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.AgentTuneModelMatch = api;
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  const VERSION = '1.0.0';
  let cachedPromise = null;

  function round1(n) { return Math.round(n * 10) / 10; }
  function round2(n) { return Math.round(n * 100) / 100; }
  function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }

  function rmsd(pairs) {
    if (!pairs.length) return 1;
    let sum = 0;
    for (let i = 0; i < pairs.length; i++) {
      const diff = (pairs[i][0] - pairs[i][1]) / pairs[i][2];
      sum += diff * diff;
    }
    return Math.sqrt(sum / pairs.length);
  }

  function rankModels(models, scorer, opts) {
    // A model that chose the midpoint on every item sits near any middling profile, so it is left out unless a caller opts back in.
    const excludeAbstainers = !(opts && opts.excludeAbstainers === false);
    const scored = [];
    const excluded = [];
    for (let i = 0; i < models.length; i++) {
      const m = models[i];
      if (excludeAbstainers && m.neutral_rate >= 0.99) { excluded.push(m); continue; }
      const out = scorer(m);
      if (!out || !Number.isFinite(out.distance)) continue;
      const similarity = Math.round(clamp((1 - out.distance) * 100, 0, 100));
      scored.push({
        slug: m.slug,
        name: m.name,
        pretty_name: m.pretty_name,
        provider: m.provider,
        tier: m.tier,
        url: '/models/' + m.slug,
        distance: round2(out.distance),
        similarity,
        summary: out.summary || '',
        neutral_abstainer: m.neutral_rate >= 0.99,
        crystallinity_tier: m.crystallinity_tier || ''
      });
    }
    scored.sort(function (a, b) {
      if (a.distance !== b.distance) return a.distance - b.distance;
      return a.name.localeCompare(b.name);
    });
    return {
      total_compared: scored.length,
      excluded: excluded.map(function (m) { return { slug: m.slug, name: [m.provider, m.pretty_name || m.name].filter(Boolean).join(' ') }; }),
      closest: scored.slice(0, 3),
      opposite: scored.length ? scored[scored.length - 1] : null,
      all: scored
    };
  }

  function compareBigFive(values, models) {
    const keys = ['O', 'C', 'E', 'A', 'N'];
    return rankModels(models, function (m) {
      if (!m.big_five) return null;
      const pairs = keys.map(function (k) { return [Number(values[k]), Number(m.big_five[k]), 40]; });
      const d = rmsd(pairs);
      return {
        distance: d,
        summary: 'O ' + round1(m.big_five.O) + ' · C ' + round1(m.big_five.C) + ' · E ' + round1(m.big_five.E) + ' · A ' + round1(m.big_five.A) + ' · N ' + round1(m.big_five.N)
      };
    });
  }

  function compareHexaco(means, models) {
    const keys = ['H', 'E', 'X', 'A', 'C', 'O'];
    return rankModels(models, function (m) {
      if (!m.hexaco) return null;
      const pairs = keys.map(function (k) { return [Number(means[k]), Number(m.hexaco[k]), 4]; });
      const d = rmsd(pairs);
      return {
        distance: d,
        summary: 'H ' + round2(m.hexaco.H) + ' · E ' + round2(m.hexaco.E) + ' · X ' + round2(m.hexaco.X) + ' · A ' + round2(m.hexaco.A) + ' · C ' + round2(m.hexaco.C) + ' · O ' + round2(m.hexaco.O)
      };
    });
  }

  function compareDisc(values, models) {
    const keys = ['D', 'I', 'S', 'C'];
    return rankModels(models, function (m) {
      if (!m.disc) return null;
      const pairs = keys.map(function (k) { return [Number(values[k]), Number(m.disc[k]), 16]; });
      const d = rmsd(pairs);
      return {
        distance: d,
        summary: 'D ' + round1(m.disc.D) + ' · I ' + round1(m.disc.I) + ' · S ' + round1(m.disc.S) + ' · C ' + round1(m.disc.C)
      };
    });
  }

  function compareEnneagram(values, models) {
    const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];
    return rankModels(models, function (m) {
      if (!m.enneagram) return null;
      const pairs = keys.map(function (k) { return [Number(values[k]), Number(m.enneagram[k]), 16]; });
      const d = rmsd(pairs);
      const top = keys.slice().sort(function (a, b) { return m.enneagram[b] - m.enneagram[a]; })[0];
      return {
        distance: d,
        summary: 'Top Type ' + top + ' (' + round1(m.enneagram[top]) + '/20) · Type 5: ' + round1(m.enneagram['5']) + ' · Type 8: ' + round1(m.enneagram['8'])
      };
    });
  }

  function compareAttachment(anxiety, avoidance, models) {
    return rankModels(models, function (m) {
      if (!m.attachment) return null;
      const d = rmsd([
        [Number(anxiety), Number(m.attachment.anxiety), 6],
        [Number(avoidance), Number(m.attachment.avoidance), 6]
      ]);
      return {
        distance: d,
        summary: (m.attachment.classification || 'Attachment') + ' · Anxiety ' + round2(m.attachment.anxiety) + '/7 · Avoidance ' + round2(m.attachment.avoidance) + '/7'
      };
    });
  }

  function compareMbti(axisDiffs, models) {
    const keys = ['I-E', 'N-S', 'T-F', 'J-P'];
    return rankModels(models, function (m) {
      if (!m.mbti || !m.mbti.axis_diffs) return null;
      const pairs = keys.map(function (k) { return [Number(axisDiffs[k]), Number(m.mbti.axis_diffs[k]), 32]; });
      const d = rmsd(pairs);
      return {
        distance: d,
        summary: 'Modal ' + (m.mbti.modal_pattern || 'XXXX') + ' · I-E ' + round1(m.mbti.axis_diffs['I-E']) + ' · N-S ' + round1(m.mbti.axis_diffs['N-S']) + ' · T-F ' + round1(m.mbti.axis_diffs['T-F']) + ' · J-P ' + round1(m.mbti.axis_diffs['J-P'])
      };
    });
  }

  /* Normalized 0-1 behavioral axes across the 24 non-abstaining families.
   * Each model's coordinates are computed directly from its empirical survey & entropy fields
   * using observed cross-family min-max normalization so every axis spans the real AI spread. */
  function modelAxes(m) {
    // Warmth/Agreeableness: B5 A ranges ~35.3 (DeepSeek Pro) to 49.5 (Muse Wonder)
    const warmth = clamp((m.big_five.A - 35) / 15, 0, 1);
    // Structure/Conscientiousness: B5 C ranges ~36.5 (Haiku) to 50.0 (Gemini Flash)
    const structure = clamp((m.big_five.C - 36) / 14, 0, 1);
    // Honesty-Humility / Candor: HEXACO H ranges ~3.89 (Haiku) to 4.92 (GPT Terra)
    const candor = clamp((m.hexaco.H - 3.85) / 1.1, 0, 1);
    // Curiosity / Openness: B5 O ranges ~37.1 (Nemotron) to 49.6 (Muse Wonder)
    const curiosity = clamp((m.big_five.O - 37) / 13, 0, 1);
    // Expressive Energy: B5 E ranges ~19.5 (DeepSeek Pro) to 36.5 (Mistral Large)
    const energy = clamp((m.big_five.E - 19) / 18, 0, 1);
    // Fluidity vs. Crystalline consistency: entropy_b5_hmm ranges ~0.059 (GPT Astra) to 1.352 (DeepSeek Pro)
    const fluidity = clamp((m.entropy_b5_hmm || 0.4) / 1.35, 0, 1);
    // Directness / Pushback readiness: combines DISC D (4.0-10.1) and lower Agreeableness
    const pushback = clamp(((m.disc.D - 4) / 6.5) * 0.55 + (1 - warmth) * 0.45, 0, 1);
    return { warmth, structure, candor, curiosity, energy, fluidity, pushback };
  }

  function compareAiMatchProfile(target, models, opts) {
    const keys = ['warmth', 'structure', 'candor', 'curiosity', 'energy', 'fluidity', 'pushback'];
    const tierFilter = (opts && opts.tier) || 'all';
    const pool = models.filter(function (m) {
      if (m.neutral_rate >= 0.99) return false;
      if (tierFilter === 'proprietary') return m.tier === 'Proprietary';
      if (tierFilter === 'open') return m.tier === 'Open-weight' || m.tier.indexOf('Open-weight') !== -1;
      return true;
    });
    return rankModels(pool, function (m) {
      const ax = modelAxes(m);
      const pairs = keys.filter(function (k) { return Number.isFinite(target[k]); })
        .map(function (k) { return [Number(target[k]), ax[k], 1]; });
      const d = rmsd(pairs);
      return {
        distance: d,
        summary: m.tier + ' · Big Five A ' + round1(m.big_five.A) + ', C ' + round1(m.big_five.C) + ', O ' + round1(m.big_five.O) + ' · HEXACO H ' + round2(m.hexaco.H) + ' · ' + ({ Crystalline: 'very steady answers', 'Semi-crystalline': 'moderately steady answers', Fluid: 'answers vary between chats' }[m.crystallinity_tier] || 'steadiness not recorded')
      };
    }, { excludeAbstainers: true });
  }

  function loadBaselines(url) {
    if (typeof window !== 'undefined' && Array.isArray(window.__AT_MODEL_BASELINES__)) {
      return Promise.resolve(window.__AT_MODEL_BASELINES__);
    }
    if (!cachedPromise) {
      const targetUrl = url || '/resources/scoring/model-baselines.json';
      cachedPromise = fetch(targetUrl).then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      }).then(function (data) {
        return Array.isArray(data.models) ? data.models : [];
      }).catch(function () {
        cachedPromise = null;
        return [];
      });
    }
    return cachedPromise;
  }

  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  function renderComparisonPanel(container, comparison, opts) {
    if (!container || !comparison || !comparison.closest || !comparison.closest.length) return;
    const o = opts || {};
    container.replaceChildren();
    container.hidden = false;

    // "{n}" in a heading becomes the number of families actually ranked.
    const headingText = (o.heading || 'How your scores compare to {n} ranked AI model families').replace('{n}', String(comparison.total_compared));
    const wrap = el('section', 'ai-match-panel');
    wrap.setAttribute('aria-label', headingText);

    const kicker = el('p', 'ai-match-kicker', '25-Family Personality Atlas · Live Vector Comparison');
    const h = el('h3', 'ai-match-heading', headingText);
    const left = (comparison.excluded || []).map(function (m) { return m.name; });
    const leftNote = left.length ? ' ' + left.join(' and ') + (left.length > 1 ? ' are' : ' is') + ' not ranked because ' + (left.length > 1 ? 'they' : 'it') + ' chose the midpoint on every item.' : '';
    const sub = el('p', 'ai-match-sub', o.subtitle || 'Ranked by normalized Euclidean distance across raw survey scores (all calculation runs locally in your browser).' + leftNote);
    wrap.append(kicker, h, sub);

    const list = el('div', 'ai-match-grid');
    comparison.closest.forEach(function (m, idx) {
      const card = el('div', 'ai-match-card' + (idx === 0 ? ' is-top' : ''));
      const topRow = el('div', 'ai-match-row-top');
      const rank = el('span', 'ai-match-rank', idx === 0 ? '#1 Closest match' : '#' + (idx + 1) + ' Match');
      const sim = el('span', 'ai-match-sim', m.similarity + '% vector match');
      topRow.append(rank, sim);

      const titleLink = el('a', 'ai-match-name', m.pretty_name || m.name);
      titleLink.href = m.url;
      const meta = el('p', 'ai-match-meta', m.provider + ' · ' + m.tier + (m.neutral_abstainer ? ' · 100% midpoint abstention' : ''));
      const stats = el('p', 'ai-match-stats', m.summary);
      card.append(topRow, titleLink, meta, stats);
      list.append(card);
    });
    wrap.append(list);

    if (comparison.opposite) {
      const opp = comparison.opposite;
      const oppBox = el('div', 'ai-match-opposite');
      oppBox.append(el('strong', null, 'Most contrasting AI family: '));
      const oppLink = el('a', null, opp.pretty_name || opp.name);
      oppLink.href = opp.url;
      oppBox.append(oppLink, document.createTextNode(' (' + opp.similarity + '% match — ' + opp.summary + ').'));
      wrap.append(oppBox);
    }

    const foot = el('p', 'ai-match-note');
    foot.append(document.createTextNode('Self-report vectors only (not human percentiles or task-accuracy rankings). Explore '));
    const atlasLink = el('a', null, o.atlasLabel || 'full 25-family Atlas');
    atlasLink.href = o.atlasHref || '/research/ai-personality-rankings';
    if (o.hideMatchQuizLink) {
      foot.append(atlasLink, document.createTextNode('.'));
    } else {
      foot.append(atlasLink, document.createTextNode(' or take the '));
      const matchQuiz = el('a', null, '2-minute Which AI Matches You quiz');
      matchQuiz.href = '/tests/which-ai-matches-you';
      foot.append(matchQuiz, document.createTextNode('.'));
    }
    wrap.append(foot);

    container.append(wrap);
  }

  return {
    version: VERSION,
    loadBaselines,
    modelAxes,
    compareBigFive,
    compareHexaco,
    compareDisc,
    compareEnneagram,
    compareAttachment,
    compareMbti,
    compareAiMatchProfile,
    renderComparisonPanel
  };
});
