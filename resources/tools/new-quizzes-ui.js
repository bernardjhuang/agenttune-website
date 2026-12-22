/* Shared interactive UI runner for AgentTune's expanded quiz suite (7 local browser quizzes).
 * Zero network uploads; only loads static /resources/scoring/model-baselines.json when needed. */
(function () {
  'use strict';

  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function downloadText(text, filename, mime) {
    if (!text) return;
    const blob = new Blob([text], { type: mime || 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function setCodeWell(preId, text) {
    const pre = $(preId);
    if (pre) pre.textContent = text || '';
  }

  /* HEXACO has no library templates of its own: its extraversion, agreeableness, conscientiousness and
     openness domains map to the matching high/low Big Five template. Honesty-Humility and Emotionality
     have no counterpart, and an exact tie in distance from the midpoint leaves the result unmapped. */
  function hexacoKey(means) {
    let best = null, tied = false;
    ['X', 'A', 'C', 'O'].forEach(function (k) {
      const dev = Math.abs(means[k] - 3);
      if (best === null || dev > best.dev) { best = { k: k, dev: dev, high: means[k] > 3 }; tied = false; }
      else if (dev === best.dev) tied = true;
    });
    return !best || tied || best.dev === 0 ? null : best.k + '-' + (best.high ? 'high' : 'low');
  }

  function bindCopyDownload(getText, filenameFn, copyId, dlId, mime) {
    const copyBtn = $(copyId || 'quiz-copy-tuning');
    const dlBtn = $(dlId || 'quiz-download-tuning');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        const txt = getText();
        if (txt && window.ATQuiz) window.ATQuiz.copyTuning(txt, copyBtn);
      });
    }
    if (dlBtn) {
      dlBtn.addEventListener('click', function () {
        const txt = getText();
        const fn = typeof filenameFn === 'function' ? filenameFn() : filenameFn;
        if (txt) downloadText(txt, fn, mime);
      });
    }
  }

  function renderAxisRow(label, sub, pct, rightText) {
    const li = el('li', 'nq-score-item');
    const top = el('div', 'nq-score-top');
    top.append(el('strong', null, label), el('span', 'nq-score-val', rightText));
    li.append(top);
    if (sub) li.append(el('p', 'nq-score-sub', sub));
    const bar = el('div', 'quiz-axis-bar');
    const fill = el('div', 'quiz-axis-fill');
    fill.style.width = Math.max(0, Math.min(100, pct)) + '%';
    bar.append(fill);
    li.append(bar);
    return li;
  }

  /* =========================================================================
   * 1. HEXACO-60 (60 Likert items, 1-5)
   * ========================================================================= */
  function initHexaco(app) {
    const Q = window.AgentTuneQuizzes;
    const M = window.AgentTuneModelMatch;
    const ITEMS = window.__AT_HEXACO_ITEMS__ || [];
    if (!Q || !ITEMS.length) return;

    const total = ITEMS.length;
    const state = { currentIndex: 0, answers: new Array(total).fill(null), currentTuning: '', currentJson: '' };
    const advance = window.ATQuiz.transition();
    const draft = window.ATQuiz.draft(document, state, total, 5, 'agenttune-ipip-hexaco60@1.0.0');
    const likertBtns = Array.from(document.querySelectorAll('.quiz-likert-btn'));

    function start() {
      $('quiz-intro').hidden = true;
      $('quiz-result').hidden = true;
      $('quiz-runner').hidden = false;
      $('quiz-restart').hidden = false;
      renderQuestion();
      window.ATQuiz.focusScreen(document);
    }
    draft.bind(start);
    $('quiz-start').addEventListener('click', function () {
      state.currentIndex = 0;
      start();
      if (window.atTrack) window.atTrack('quiz_start');
    });

    function renderQuestion() {
      advance.cancel();
      draft.save();
      const item = ITEMS[state.currentIndex];
      $('quiz-progress-current').textContent = String(state.currentIndex + 1);
      $('quiz-progress-bar').style.width = ((state.currentIndex / total) * 100) + '%';
      const stmt = item.text.charAt(0).toLowerCase() + item.text.slice(1);
      $('quiz-item-statement').textContent = 'I ' + stmt;
      likertBtns.forEach(function (b) {
        const selected = Number(b.dataset.value) === state.answers[state.currentIndex];
        b.classList.toggle('selected', selected);
        b.setAttribute('aria-pressed', String(selected));
      });
      $('quiz-back').disabled = state.currentIndex === 0;
      window.ATQuiz.focusQuestion(document, state.currentIndex, total);
    }

    function selectAnswer(value) {
      if ($('quiz-runner').hidden) return;
      if (!advance.schedule(function () {
        if (state.currentIndex < total - 1) { state.currentIndex++; renderQuestion(); }
        else showResult();
      })) return;
      state.answers[state.currentIndex] = value;
      draft.save();
      likertBtns.forEach(function (b) {
        const on = Number(b.dataset.value) === value;
        b.classList.toggle('selected', on);
        b.setAttribute('aria-pressed', String(on));
      });
    }

    likertBtns.forEach(function (b) {
      b.addEventListener('click', function (e) {
        if (e.detail > 1) return;
        selectAnswer(Number(b.dataset.value));
      });
    });
    $('quiz-back').addEventListener('click', function () {
      advance.cancel();
      if (state.currentIndex > 0) { state.currentIndex--; renderQuestion(); }
    });
    document.addEventListener('keydown', function (e) {
      if (window.ATQuiz.ignoreShortcut(e) || $('quiz-runner').hidden) return;
      if (/^[1-5]$/.test(e.key)) { e.preventDefault(); selectAnswer(Number(e.key)); }
      else if (e.key === 'Backspace') { e.preventDefault(); $('quiz-back').click(); }
    });

    function showResult() {
      const result = Q.scoreHexaco60(state.answers, ITEMS);
      if (result.status !== 'complete') return;
      $('quiz-runner').hidden = true;
      $('quiz-result').hidden = false;
      draft.clear();

      const list = $('quiz-result-scores');
      list.replaceChildren();
      ['H', 'E', 'X', 'A', 'C', 'O'].forEach(function (k) {
        const meta = Q.HEXACO_DOMAIN_META[k];
        const mean = result.means[k];
        const pct = ((mean - 1) / 4) * 100;
        list.append(renderAxisRow(
          k + ' — ' + meta.name,
          mean >= 3.5 ? meta.high : (mean <= 2.5 ? meta.low : 'Mid-range between ' + meta.low.toLowerCase() + ' and ' + meta.high.toLowerCase()),
          pct,
          mean.toFixed(2) + ' / 5.00'
        ));
      });

      const facetList = $('quiz-facet-scores');
      if (facetList) {
        facetList.replaceChildren();
        Object.entries(result.facets).forEach(function (entry) {
          const li = el('li', null);
          li.append(el('strong', null, entry[0] + ': '), document.createTextNode(entry[1].toFixed(2) + ' / 5.00'));
          facetList.append(li);
        });
      }

      const destSel = $('nq-destination');
      function updateExport() {
        const dest = destSel ? destSel.value : 'plain';
        state.currentTuning = Q.formatDestination(result.tuning, dest);
        setCodeWell('quiz-output-code', state.currentTuning);
      }
      if (destSel) destSel.onchange = updateExport;
      updateExport();

      state.currentJson = JSON.stringify({
        instrumentId: result.instrumentId,
        instrumentVersion: result.instrumentVersion,
        means: result.means,
        facets: result.facets
      }, null, 2);
      setCodeWell('quiz-result-json', state.currentJson);

      if (M && $('ai-model-match-slot')) {
        M.loadBaselines().then(function (models) {
          if (!models.length) return;
          const comp = M.compareHexaco(result.means, models);
          M.renderComparisonPanel($('ai-model-match-slot'), comp, {
            heading: 'Your HEXACO-60 scores vs. {n} ranked AI model families',
            atlasLabel: 'AI HEXACO Atlas (25 families)',
            atlasHref: '/research/ai-hexaco-personalities'
          });
        });
      }

      if (window.atTrack) window.atTrack('quiz_complete');
      window.ATQuiz.focusScreen(document);
    }

    window.ATQuiz.share({
      state: state, codec: window.ATQuiz.codec.digits(total, 5), show: showResult,
      key: function () { const r = Q.scoreHexaco60(state.answers, ITEMS); return r.status === 'complete' ? hexacoKey(r.means) : null; }
    });
    bindCopyDownload(function () { return state.currentTuning; }, 'agenttune-hexaco-preferences.md');
    bindCopyDownload(function () { return state.currentJson; }, 'agenttune-hexaco60-result.json', 'quiz-copy-json', 'quiz-download-json', 'application/json');

    $('quiz-restart').addEventListener('click', function () {
      advance.cancel();
      draft.clear();
      state.currentIndex = 0;
      state.answers = new Array(total).fill(null);
      state.currentTuning = '';
      $('quiz-result').hidden = true;
      $('quiz-runner').hidden = true;
      $('quiz-intro').hidden = false;
      $('quiz-restart').hidden = true;
      window.ATQuiz.focusScreen(document);
    });
  }

  /* =========================================================================
   * 2. WHICH AI MODEL MATCHES YOU (10 Likert items + live 24-model ranker)
   * ========================================================================= */
  function initWhichAi() {
    const Q = window.AgentTuneQuizzes;
    const M = window.AgentTuneModelMatch;
    if (!Q || !M) return;

    const ITEMS = Q.WHICH_AI_ITEMS;
    const total = ITEMS.length;
    const state = { currentIndex: 0, answers: new Array(total).fill(null), models: [], currentTuning: '', shareCode: '' };
    const advance = window.ATQuiz.transition();
    const draft = window.ATQuiz.draft(document, state, total, 5, 'agenttune-ai-match@1.0.0');
    const likertBtns = Array.from(document.querySelectorAll('.quiz-likert-btn'));

    // Read privacy-safe 10-digit share code from URL hash and strip fragment immediately
    let sharedAnswers = null;
    try {
      const m = /^#m=([1-5]{10})$/.exec(window.location.hash || '');
      if (m) {
        sharedAnswers = m[1].split('').map(Number);
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, '', window.location.pathname + window.location.search);
        }
      }
    } catch (_) {}

    const baselinesReady = M.loadBaselines().then(function (models) { state.models = models; return models; });

    function start() {
      $('quiz-intro').hidden = true;
      $('quiz-result').hidden = true;
      $('quiz-runner').hidden = false;
      $('quiz-restart').hidden = false;
      renderQuestion();
      window.ATQuiz.focusScreen(document);
    }
    draft.bind(start);
    $('quiz-start').addEventListener('click', function () {
      state.currentIndex = 0;
      start();
      if (window.atTrack) window.atTrack('quiz_start');
    });

    function renderQuestion() {
      advance.cancel();
      draft.save();
      const item = ITEMS[state.currentIndex];
      $('quiz-progress-current').textContent = String(state.currentIndex + 1);
      $('quiz-progress-bar').style.width = ((state.currentIndex / total) * 100) + '%';
      $('quiz-item-statement').textContent = item.text;
      likertBtns.forEach(function (b) {
        const selected = Number(b.dataset.value) === state.answers[state.currentIndex];
        b.classList.toggle('selected', selected);
        b.setAttribute('aria-pressed', String(selected));
      });
      $('quiz-back').disabled = state.currentIndex === 0;
      window.ATQuiz.focusQuestion(document, state.currentIndex, total);
    }

    function selectAnswer(value) {
      if ($('quiz-runner').hidden) return;
      if (!advance.schedule(function () {
        if (state.currentIndex < total - 1) { state.currentIndex++; renderQuestion(); }
        else showResult();
      })) return;
      state.answers[state.currentIndex] = value;
      draft.save();
      likertBtns.forEach(function (b) {
        const on = Number(b.dataset.value) === value;
        b.classList.toggle('selected', on);
        b.setAttribute('aria-pressed', String(on));
      });
    }

    likertBtns.forEach(function (b) {
      b.addEventListener('click', function (e) {
        if (e.detail > 1) return;
        selectAnswer(Number(b.dataset.value));
      });
    });
    $('quiz-back').addEventListener('click', function () {
      advance.cancel();
      if (state.currentIndex > 0) { state.currentIndex--; renderQuestion(); }
    });
    document.addEventListener('keydown', function (e) {
      if (window.ATQuiz.ignoreShortcut(e) || $('quiz-runner').hidden) return;
      if (/^[1-5]$/.test(e.key)) { e.preventDefault(); selectAnswer(Number(e.key)); }
      else if (e.key === 'Backspace') { e.preventDefault(); $('quiz-back').click(); }
    });

    function renderResult(models) {
      const tierSel = $('nq-tier-filter');
      const destSel = $('nq-destination');
      const tier = tierSel ? tierSel.value : 'all';
      const destination = destSel ? destSel.value : 'plain';
      const res = Q.scoreWhichAi(state.answers, models, { tier, destination });
      if (res.status !== 'complete') return;

      $('quiz-intro').hidden = true;
      $('quiz-runner').hidden = true;
      $('quiz-result').hidden = false;
      $('quiz-restart').hidden = false;
      draft.clear();

      state.shareCode = res.shareCode;
      state.currentTuning = res.formatted;

      const top = res.comparison.closest[0];
      $('quiz-result-code').textContent = top
        ? 'Your closest AI style match: ' + top.pretty_name + ' (' + top.similarity + '%)'
        : 'Your AI style profile';

      const matchSlot = $('ai-model-match-slot');
      if (matchSlot && res.comparison.closest.length) {
        M.renderComparisonPanel(matchSlot, res.comparison, {
          heading: 'Top 3 matching AI model families (out of ' + res.comparison.total_compared + ' ranked)',
          subtitle: 'Cohere Command A is excluded from behavioral recommendations because it selected the neutral midpoint on 100% of survey items.',
          atlasLabel: '25-Family Personality Atlas',
          atlasHref: '/research/ai-personality-rankings',
          hideMatchQuizLink: true
        });
      }

      const axisList = $('quiz-result-scores');
      if (axisList) {
        axisList.replaceChildren();
        const labels = {
          pushback: ['Pushback & Direct Critique', 'Low (gentle) ↔ High (red-team)'],
          warmth: ['Conversational Warmth', 'Cool/clinical ↔ Warm/encouraging'],
          structure: ['Structure & Checklists', 'Flexible prose ↔ Strict checklists'],
          candor: ['Honesty-Humility & Uncertainty', 'Pragmatic ↔ Stark anti-flattery'],
          curiosity: ['Exploratory Openness', 'Concrete/standard ↔ Unconventional'],
          energy: ['Expressive Energy', 'Reserved/terse ↔ Lively/collaborative'],
          fluidity: ['Style Fluidity vs. Consistency', 'Crystalline steady ↔ Fluid/varied']
        };
        Object.keys(labels).forEach(function (k) {
          axisList.append(renderAxisRow(labels[k][0], labels[k][1], res.profile[k] * 100, Math.round(res.profile[k] * 100) + '%'));
        });
      }

      setCodeWell('quiz-output-code', res.formatted);
    }

    function showResult() {
      baselinesReady.then(function (models) {
        renderResult(models);
        if (window.atTrack) window.atTrack('quiz_complete');
        window.ATQuiz.focusScreen(document);
      });
    }

    const tierSel = $('nq-tier-filter');
    const destSel = $('nq-destination');
    if (tierSel) tierSel.addEventListener('change', function () { renderResult(state.models); });
    if (destSel) destSel.addEventListener('change', function () { renderResult(state.models); });

    bindCopyDownload(function () { return state.currentTuning; }, 'agenttune-ai-match-rules.md');
    // This quiz keeps its own #m= link (read above); the shared block adds only the next step.
    window.ATQuiz.share({ state: state, share: false, codec: window.ATQuiz.codec.digits(total, 5), show: showResult, key: function () { return null; } });
    const shareBtn = $('quiz-copy-share');
    if (shareBtn) {
      shareBtn.addEventListener('click', function () {
        if (!state.shareCode) return;
        const url = window.location.origin + window.location.pathname + '#m=' + state.shareCode;
        window.ATQuiz.copyTuning(url, shareBtn);
        if (window.atTrack) window.atTrack('quiz_share');
      });
    }

    $('quiz-restart').addEventListener('click', function () {
      advance.cancel();
      draft.clear();
      state.currentIndex = 0;
      state.answers = new Array(total).fill(null);
      state.currentTuning = '';
      $('quiz-result').hidden = true;
      $('quiz-runner').hidden = true;
      $('quiz-intro').hidden = false;
      $('quiz-restart').hidden = true;
      window.ATQuiz.focusScreen(document);
    });

    if (sharedAnswers) {
      state.answers = sharedAnswers;
      baselinesReady.then(function (models) { renderResult(models); });
    }
  }

  /* =========================================================================
   * 3. GENERIC OPTION-LIST RUNNER (Muse Soul, Coding Agent, Pushback)
   * ========================================================================= */
  function initOptionQuiz(config) {
    const ITEMS = config.items;
    const total = ITEMS.length;
    const state = { currentIndex: 0, answers: new Array(total).fill(null), currentOutput: '' };
    const advance = window.ATQuiz.transition();

    function start() {
      $('quiz-intro').hidden = true;
      $('quiz-result').hidden = true;
      $('quiz-runner').hidden = false;
      $('quiz-restart').hidden = false;
      renderQuestion();
      window.ATQuiz.focusScreen(document);
    }

    $('quiz-start').addEventListener('click', function () {
      state.currentIndex = 0;
      start();
      if (window.atTrack) window.atTrack('quiz_start');
    });

    function renderQuestion() {
      advance.cancel();
      const item = ITEMS[state.currentIndex];
      $('quiz-progress-current').textContent = String(state.currentIndex + 1);
      $('quiz-progress-bar').style.width = ((state.currentIndex / total) * 100) + '%';
      const dimEl = $('quiz-item-dimension');
      if (dimEl) dimEl.textContent = item.dimension || ('Question ' + (state.currentIndex + 1));
      $('quiz-item-statement').textContent = item.prompt;

      const list = $('quiz-options-list');
      list.replaceChildren();
      item.options.forEach(function (opt, idx) {
        const btn = el('button', 'scenario-opt-btn');
        btn.type = 'button';
        btn.dataset.choice = opt.id;
        const selected = state.answers[state.currentIndex] === opt.id;
        btn.classList.toggle('selected', selected);
        btn.setAttribute('aria-pressed', String(selected));

        const num = el('span', 'scenario-opt-num', String(idx + 1));
        const body = el('span', 'scenario-opt-label', opt.label);
        btn.append(num, body);
        btn.addEventListener('click', function (e) {
          if (e.detail > 1) return;
          selectChoice(opt.id);
        });
        list.append(btn);
      });

      $('quiz-back').disabled = state.currentIndex === 0;
      window.ATQuiz.focusQuestion(document, state.currentIndex, total);
    }

    function selectChoice(choiceId) {
      if ($('quiz-runner').hidden) return;
      if (!advance.schedule(function () {
        if (state.currentIndex < total - 1) { state.currentIndex++; renderQuestion(); }
        else showResult();
      })) return;
      state.answers[state.currentIndex] = choiceId;
      document.querySelectorAll('.scenario-opt-btn').forEach(function (b) {
        const on = b.dataset.choice === choiceId;
        b.classList.toggle('selected', on);
        b.setAttribute('aria-pressed', String(on));
      });
    }

    $('quiz-back').addEventListener('click', function () {
      advance.cancel();
      if (state.currentIndex > 0) { state.currentIndex--; renderQuestion(); }
    });

    document.addEventListener('keydown', function (e) {
      if (window.ATQuiz.ignoreShortcut(e) || $('quiz-runner').hidden) return;
      const item = ITEMS[state.currentIndex];
      const idx = Number(e.key) - 1;
      if (/^[1-9]$/.test(e.key) && item && item.options[idx]) {
        e.preventDefault();
        selectChoice(item.options[idx].id);
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        $('quiz-back').click();
      }
    });

    function showResult() {
      const destSel = $('nq-destination');
      const target = destSel ? destSel.value : config.defaultTarget;
      const res = config.score(state.answers, target);
      if (res.status !== 'complete') return;

      $('quiz-runner').hidden = true;
      $('quiz-result').hidden = false;
      state.currentOutput = config.getOutput(res);
      config.renderResult(res);
      setCodeWell('quiz-output-code', state.currentOutput);
      const fnEl = document.querySelector('.nq-output-filename');
      if (fnEl) fnEl.textContent = typeof config.filename === 'function' ? config.filename() : config.filename;

      if (destSel) {
        destSel.onchange = function () {
          const next = config.score(state.answers, destSel.value);
          if (next.status === 'complete') {
            state.currentOutput = config.getOutput(next);
            config.renderResult(next);
            setCodeWell('quiz-output-code', state.currentOutput);
            if (fnEl) fnEl.textContent = typeof config.filename === 'function' ? config.filename() : config.filename;
          }
        };
      }

      if (window.atTrack) window.atTrack('quiz_complete');
      window.ATQuiz.focusScreen(document);
    }

    bindCopyDownload(function () { return state.currentOutput; }, config.filename);
    window.ATQuiz.share({
      state: state, show: showResult, key: function () { return null; },
      codec: window.ATQuiz.codec.choices(ITEMS.map(function (item) { return item.options.map(function (o) { return o.id; }); }))
    });

    $('quiz-restart').addEventListener('click', function () {
      advance.cancel();
      state.currentIndex = 0;
      state.answers = new Array(total).fill(null);
      state.currentOutput = '';
      $('quiz-result').hidden = true;
      $('quiz-runner').hidden = true;
      $('quiz-intro').hidden = false;
      $('quiz-restart').hidden = true;
      window.ATQuiz.focusScreen(document);
    });
  }

  /* =========================================================================
   * 4. AI COMMUNICATION STYLE (12 A/B REPLY PAIRS)
   * ========================================================================= */
  function initCommStyle() {
    const Q = window.AgentTuneQuizzes;
    if (!Q) return;
    const ITEMS = Q.COMM_STYLE_ITEMS;
    const total = ITEMS.length;
    const state = { currentIndex: 0, answers: new Array(total).fill(null), currentOutput: '' };
    const advance = window.ATQuiz.transition();

    function start() {
      $('quiz-intro').hidden = true;
      $('quiz-result').hidden = true;
      $('quiz-runner').hidden = false;
      $('quiz-restart').hidden = false;
      renderQuestion();
      window.ATQuiz.focusScreen(document);
    }
    $('quiz-start').addEventListener('click', function () {
      state.currentIndex = 0;
      start();
      if (window.atTrack) window.atTrack('quiz_start');
    });

    function renderQuestion() {
      advance.cancel();
      const item = ITEMS[state.currentIndex];
      const axisSpec = Q.COMM_AXES[item.axis];
      $('quiz-progress-current').textContent = String(state.currentIndex + 1);
      $('quiz-progress-bar').style.width = ((state.currentIndex / total) * 100) + '%';
      $('quiz-item-dimension').textContent = axisSpec.name + ' · Pair ' + (state.currentIndex + 1) + ' of ' + total;
      $('quiz-item-statement').textContent = item.prompt;
      // A pair with flip: true shows its Pole B reply first, so position does not follow the pole.
      const leftPole = item.flip ? 'B' : 'A';
      const rightPole = item.flip ? 'A' : 'B';
      $('ab-text-a').textContent = item[leftPole];
      $('ab-text-b').textContent = item[rightPole];

      const btnA = $('ab-btn-a');
      const btnB = $('ab-btn-b');
      btnA.classList.toggle('selected', state.answers[state.currentIndex] === leftPole);
      btnB.classList.toggle('selected', state.answers[state.currentIndex] === rightPole);
      btnA.setAttribute('aria-pressed', String(state.answers[state.currentIndex] === leftPole));
      btnB.setAttribute('aria-pressed', String(state.answers[state.currentIndex] === rightPole));
      $('quiz-back').disabled = state.currentIndex === 0;
      window.ATQuiz.focusQuestion(document, state.currentIndex, total);
    }

    function selectChoice(position) {
      if ($('quiz-runner').hidden) return;
      // position is the button chosen (A = left, B = right); the answer stored is the pole of that reply.
      const flipped = Boolean(ITEMS[state.currentIndex].flip);
      const val = flipped ? (position === 'A' ? 'B' : 'A') : position;
      if (!advance.schedule(function () {
        if (state.currentIndex < total - 1) { state.currentIndex++; renderQuestion(); }
        else showResult();
      })) return;
      state.answers[state.currentIndex] = val;
      $('ab-btn-a').classList.toggle('selected', position === 'A');
      $('ab-btn-b').classList.toggle('selected', position === 'B');
      $('ab-btn-a').setAttribute('aria-pressed', String(position === 'A'));
      $('ab-btn-b').setAttribute('aria-pressed', String(position === 'B'));
    }

    $('ab-btn-a').addEventListener('click', function (e) { if (e.detail <= 1) selectChoice('A'); });
    $('ab-btn-b').addEventListener('click', function (e) { if (e.detail <= 1) selectChoice('B'); });
    $('quiz-back').addEventListener('click', function () {
      advance.cancel();
      if (state.currentIndex > 0) { state.currentIndex--; renderQuestion(); }
    });
    document.addEventListener('keydown', function (e) {
      if (window.ATQuiz.ignoreShortcut(e) || $('quiz-runner').hidden) return;
      if (e.key === '1' || e.key.toLowerCase() === 'a') { e.preventDefault(); selectChoice('A'); }
      else if (e.key === '2' || e.key.toLowerCase() === 'b') { e.preventDefault(); selectChoice('B'); }
      else if (e.key === 'Backspace') { e.preventDefault(); $('quiz-back').click(); }
    });

    function showResult() {
      const destSel = $('nq-destination');
      const res = Q.scoreAiCommStyle(state.answers, destSel ? destSel.value : 'plain');
      if (res.status !== 'complete') return;
      $('quiz-runner').hidden = true;
      $('quiz-result').hidden = false;

      const list = $('quiz-result-scores');
      list.replaceChildren();
      Object.values(res.axes).forEach(function (ax) {
        const pct = ax.pole === 'A' ? 100 : (ax.pole === 'B' ? 100 : 50);
        const badge = ax.pole === 'tie' ? '1–1 tie (Balanced)' : '2–0 (' + ax.label + ')';
        list.append(renderAxisRow(ax.name + ': ' + ax.label, ax.rule, pct, badge));
      });

      const noteEl = $('quiz-tie-summary');
      if (noteEl) {
        noteEl.textContent = res.tied.length
          ? 'Exact 1–1 ties preserved on ' + res.tied.length + ' axis(es) — balanced rules were selected rather than forcing an artificial pole.'
          : 'Clear 2–0 preference across all 6 communication axes.';
      }

      state.currentOutput = res.formatted;
      setCodeWell('quiz-output-code', res.formatted);
      const countEl = $('quiz-char-count');
      if (countEl) countEl.textContent = res.formatted.length + ' characters';

      if (destSel) {
        destSel.onchange = function () {
          const next = Q.scoreAiCommStyle(state.answers, destSel.value);
          if (next.status === 'complete') {
            state.currentOutput = next.formatted;
            setCodeWell('quiz-output-code', next.formatted);
            if (countEl) countEl.textContent = next.formatted.length + ' characters' + (destSel.value === 'chatgpt' ? ' / 1,500 limit' : '');
          }
        };
      }

      if (window.atTrack) window.atTrack('quiz_complete');
      window.ATQuiz.focusScreen(document);
    }

    bindCopyDownload(function () { return state.currentOutput; }, 'agenttune-communication-style.md');
    window.ATQuiz.share({
      state: state, show: showResult, key: function () { return null; },
      codec: window.ATQuiz.codec.choices(ITEMS.map(function () { return ['A', 'B']; }))
    });
    $('quiz-restart').addEventListener('click', function () {
      advance.cancel();
      state.currentIndex = 0;
      state.answers = new Array(total).fill(null);
      state.currentOutput = '';
      $('quiz-result').hidden = true;
      $('quiz-runner').hidden = true;
      $('quiz-intro').hidden = false;
      $('quiz-restart').hidden = true;
      window.ATQuiz.focusScreen(document);
    });
  }

  /* =========================================================================
   * 5. AI SLOP & SYCOPHANCY BENCHMARK CHALLENGE (8 rounds w/ instant reveal)
   * ========================================================================= */
  function initSlopChallenge() {
    const Q = window.AgentTuneQuizzes;
    if (!Q) return;
    const ROUNDS = Q.SLOP_CHALLENGE_ROUNDS;
    const total = ROUNDS.length;
    const state = { currentIndex: 0, answers: new Array(total).fill(null), locked: false, currentOutput: '' };

    function start() {
      $('quiz-intro').hidden = true;
      $('quiz-result').hidden = true;
      $('quiz-runner').hidden = false;
      $('quiz-restart').hidden = false;
      renderRound();
      window.ATQuiz.focusScreen(document);
    }
    $('quiz-start').addEventListener('click', function () {
      state.currentIndex = 0;
      state.answers = new Array(total).fill(null);
      start();
      if (window.atTrack) window.atTrack('quiz_start');
    });

    function renderRound() {
      const round = ROUNDS[state.currentIndex];
      state.locked = state.answers[state.currentIndex] !== null;
      $('quiz-progress-current').textContent = String(state.currentIndex + 1);
      $('quiz-progress-bar').style.width = ((state.currentIndex / total) * 100) + '%';
      $('quiz-item-dimension').textContent = 'Round ' + (state.currentIndex + 1) + ' · ' + round.topic;
      $('quiz-item-statement').textContent = round.prompt;

      const list = $('quiz-options-list');
      list.replaceChildren();
      round.options.forEach(function (opt, idx) {
        const btn = el('button', 'scenario-opt-btn');
        btn.type = 'button';
        btn.dataset.choice = opt.id;
        btn.disabled = state.locked;
        if (state.locked) {
          if (opt.id === round.correct) btn.classList.add('is-correct');
          else if (opt.id === state.answers[state.currentIndex]) btn.classList.add('is-wrong');
        }
        btn.append(el('span', 'scenario-opt-num', String(idx + 1)), el('span', 'scenario-opt-label', opt.label));
        btn.addEventListener('click', function () {
          if (state.locked) return;
          state.answers[state.currentIndex] = opt.id;
          state.locked = true;
          renderRound();
          showFeedback(round, opt.id);
        });
        list.append(btn);
      });

      const fb = $('challenge-feedback');
      const nextBtn = $('challenge-next');
      if (state.locked) {
        showFeedback(round, state.answers[state.currentIndex]);
      } else {
        fb.hidden = true;
        nextBtn.hidden = true;
      }
      window.ATQuiz.focusQuestion(document, state.currentIndex, total);
    }

    function showFeedback(round, chosenId) {
      const fb = $('challenge-feedback');
      const nextBtn = $('challenge-next');
      const ok = chosenId === round.correct;
      fb.hidden = false;
      fb.className = 'challenge-feedback ' + (ok ? 'is-pass' : 'is-miss');
      fb.replaceChildren();
      fb.append(
        el('p', 'challenge-verdict', ok ? 'Correct — matches the benchmark data.' : 'Not quite — here is what the benchmark found:'),
        el('p', null, round.explanation)
      );
      const cite = el('p', 'challenge-cite');
      cite.append(document.createTextNode('Source study: '));
      const a = el('a', null, round.studyLabel);
      a.href = round.studyUrl;
      cite.append(a);
      fb.append(cite);

      nextBtn.hidden = false;
      nextBtn.textContent = state.currentIndex < total - 1 ? 'Next round →' : 'See final score & fix rules →';
    }

    $('challenge-next').addEventListener('click', function () {
      if (state.currentIndex < total - 1) {
        state.currentIndex++;
        renderRound();
      } else {
        showResult();
      }
    });

    function showResult() {
      const res = Q.scoreSlopChallenge(state.answers);
      if (res.status !== 'complete') return;
      $('quiz-runner').hidden = true;
      $('quiz-result').hidden = false;
      $('quiz-result-code').textContent = res.tier;

      const summary = $('quiz-result-scores');
      summary.replaceChildren();
      res.results.forEach(function (r, idx) {
        const li = el('li', 'nq-score-item');
        const top = el('div', 'nq-score-top');
        top.append(
          el('strong', null, (idx + 1) + '. ' + r.topic),
          el('span', 'nq-score-val ' + (r.isCorrect ? 'is-pass' : 'is-miss'), r.isCorrect ? 'Correct' : 'Missed')
        );
        const p = el('p', 'nq-score-sub', r.explanation);
        const link = el('a', null, 'Read ' + r.studyLabel + ' →');
        link.href = r.studyUrl;
        li.append(top, p, link);
        summary.append(li);
      });

      state.currentOutput = res.fixBlock;
      setCodeWell('quiz-output-code', state.currentOutput);

      if (window.atTrack) window.atTrack('quiz_complete');
      window.ATQuiz.focusScreen(document);
    }

    bindCopyDownload(function () { return state.currentOutput; }, 'agenttune-anti-slop-rules.md');
    window.ATQuiz.share({
      state: state, show: showResult, key: function () { return null; },
      codec: window.ATQuiz.codec.choices(ROUNDS.map(function (r) { return r.options.map(function (o) { return o.id; }); }))
    });
    $('quiz-restart').addEventListener('click', function () {
      state.currentIndex = 0;
      state.answers = new Array(total).fill(null);
      state.locked = false;
      state.currentOutput = '';
      $('quiz-result').hidden = true;
      $('quiz-runner').hidden = true;
      $('quiz-intro').hidden = false;
      $('quiz-restart').hidden = true;
      window.ATQuiz.focusScreen(document);
    });
  }

  /* =========================================================================
   * BOOTSTRAP BY data-quiz-kind
   * ========================================================================= */
  document.addEventListener('DOMContentLoaded', function () {
    const app = $('nq-app');
    if (!app) return;
    const kind = app.dataset.quizKind;
    const Q = window.AgentTuneQuizzes;
    if (kind === 'hexaco') initHexaco(app);
    else if (kind === 'which-ai-matches-you') initWhichAi();
    else if (kind === 'ai-communication-style') initCommStyle();
    else if (kind === 'ai-slop-sycophancy-challenge') initSlopChallenge();
    else if (kind === 'muse-soul-quiz' && Q) {
      initOptionQuiz({
        items: Q.MUSE_SOUL_ITEMS,
        defaultTarget: 'muse',
        score: Q.scoreMuseSoul,
        getOutput: function (res) { return res.soulMd; },
        filename: function () { return ($('nq-destination') && $('nq-destination').value === 'openclaw') ? 'SOUL.md' : 'Soul.md'; },
        renderResult: function (res) {
          $('quiz-result-code').textContent = 'Your ' + (res.target === 'openclaw' ? 'OpenClaw SOUL.md' : 'Meta Muse Soul.md') + ' draft: ' + res.archetype;
        }
      });
    } else if (kind === 'coding-agent-style' && Q) {
      initOptionQuiz({
        items: Q.CODING_STYLE_ITEMS,
        defaultTarget: 'claude-code',
        score: Q.scoreCodingAgentStyle,
        getOutput: function (res) { return res.formatted; },
        filename: function () {
          const d = $('nq-destination') ? $('nq-destination').value : 'claude-code';
          return d === 'codex' ? 'AGENTS.md' : d === 'cursor' ? 'agenttune.mdc' : 'CLAUDE.md';
        },
        renderResult: function (res) {
          $('quiz-result-code').textContent = res.posture;
          const meta = $('quiz-budget-meta');
          if (meta) {
            meta.textContent = res.ruleCount + ' concrete rules (' + res.formatted.length + ' chars) — ' +
              (res.withinOptimalBudget
                ? 'a short list; our instruction-count study found short lists cost little but showed no cliff.'
                : 'trim to <=15 rules to keep the list short.');
          }
        }
      });
    } else if (kind === 'pushback-conflict-style' && Q) {
      initOptionQuiz({
        items: Q.PUSHBACK_ITEMS,
        defaultTarget: 'plain',
        score: Q.scorePushbackStyle,
        getOutput: function (res) { return res.formatted; },
        filename: 'agenttune-pushback-rules.md',
        renderResult: function (res) {
          $('quiz-result-code').textContent = res.posture;
        }
      });
    }
  });
})();
