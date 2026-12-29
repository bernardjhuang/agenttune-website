(function () {
  'use strict';

  var PLATFORMS = {
    grok: {
      title: 'Match a Grok voice with reply rules',
      sub: 'Pick a voice you want to try. Copy a short set of rules for how Grok should answer.',
      where: 'Voice: voice mode → voice settings · Rules: grok.com → Settings → Customize',
      // Descriptions and accents follow Grok's voice API page (December 22, 2026). It gives no gender for these voices.
      voices: [
        { name: 'Ara', tone: 'warm', desc: 'Warm and friendly. Try it for everyday questions.' },
        { name: 'Eve', tone: 'warm', accent: 'uk', desc: 'Energetic and upbeat, with a British accent. Try it for brainstorming.' },
        { name: 'Leo', tone: 'clear', accent: 'uk', desc: 'Authoritative and strong, with a British accent. Try it for briefings and reviews.' },
        { name: 'Rex', tone: 'clear', desc: 'Confident and clear. Try it for decisions and critique.' },
        { name: 'Sal', tone: 'calm', desc: 'Smooth and balanced. Try it for back-and-forth planning.' }
      ],
      promptFor: function (v, pace) {
        return '## Customize Grok Rules (paired with ' + v.name + ' voice)\n' +
          '- Start with the direct conclusion in sentence one; keep Voice Mode replies concise and natural.\n' +
          '- Use plain, clear language; skip forced sarcasm, slang, and filler intros unless I ask for banter.\n' +
          '- Pacing: ' + pace + '\n' +
          '- Distinguish verified primary facts from live X commentary or speculation.\n' +
          '- Push back directly with evidence when my assumption is wrong.';
      }
    }
  };

  var PACES = {
    brisk: 'Fast and concise (2–3 sentences, bottom-line first).',
    balanced: 'Conversational and measured (short answer first, one concise reason).',
    reflective: 'Unhurried thinking partner (brief check-in, clear tradeoffs, calm cadence).'
  };

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function init() {
    var root = document.getElementById('at-voice-picker');
    if (!root) return;
    var key = root.getAttribute('data-platform') || 'grok';
    var cfg = PLATFORMS[key];
    if (!cfg) return;

    var state = { filter: 'all', pace: 'brisk', selected: cfg.voices[0].name };

    root.textContent = '';
    root.appendChild(el('p', 'at-widget-title', cfg.title));
    root.appendChild(el('p', 'at-widget-sub', cfg.sub));

    var form = el('form');
    form.addEventListener('submit', function (e) { e.preventDefault(); });

    var fsReg = el('fieldset');
    fsReg.appendChild(el('legend', '', 'Filter by sound'));
    var pills = el('div', 'at-pill-row');

    var filters = [
      { val: 'all', label: 'All voices' },
      { val: 'warm', label: 'Warm or upbeat' },
      { val: 'clear', label: 'Clear and strong' },
      { val: 'calm', label: 'Smooth' },
      { val: 'uk', label: 'British accent' }
    ];

    var filterBtns = [];
    filters.forEach(function (f) {
      var b = el('button', 'at-pill-btn', f.label);
      b.type = 'button';
      b.addEventListener('click', function () {
        state.filter = f.val;
        syncButtons();
        render();
      });
      filterBtns.push({ btn: b, spec: f });
      pills.appendChild(b);
    });
    fsReg.appendChild(pills);
    form.appendChild(fsReg);

    var paceField = el('div', 'at-field');
    var paceId = 'at-voice-pace-' + key;
    var paceLabel = el('label', '', 'Spoken reply cadence');
    paceLabel.htmlFor = paceId;
    var paceSelect = el('select');
    paceSelect.id = paceId;
    paceSelect.name = 'pace';
    [
      ['brisk', 'Brisk & direct (2–3 spoken sentences)'],
      ['balanced', 'Balanced (answer + key reason)'],
      ['reflective', 'Calm coaching & exploration']
    ].forEach(function (opt) {
      var o = document.createElement('option');
      o.value = opt[0];
      o.textContent = opt[1];
      paceSelect.appendChild(o);
    });
    paceSelect.addEventListener('change', function () {
      state.pace = paceSelect.value;
      renderOutput();
    });
    paceField.appendChild(paceLabel);
    paceField.appendChild(paceSelect);
    form.appendChild(paceField);

    var grid = el('div', 'at-voice-grid');
    form.appendChild(grid);

    var outWrap = el('div', 'at-out-wrap');
    var meta = el('div', 'at-out-meta');
    var whereEl = el('span', '', cfg.where);
    var countEl = el('span', '');
    meta.appendChild(whereEl);
    meta.appendChild(countEl);
    outWrap.appendChild(meta);

    var outId = 'at-voice-out-' + key;
    var outLabel = el('label', 'visually-hidden', 'Generated voice tone instructions');
    outLabel.htmlFor = outId;
    var outArea = el('textarea', 'at-code-out');
    outArea.id = outId;
    outArea.readOnly = true;
    outArea.rows = 7;
    outWrap.appendChild(outLabel);
    outWrap.appendChild(outArea);

    var actions = el('div', 'at-actions');
    var copyBtn = el('button', 'at-btn', 'Copy voice-friendly rules');
    copyBtn.type = 'button';
    var status = el('p', 'at-status');
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');

    copyBtn.addEventListener('click', function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(outArea.value).then(function () {
          status.textContent = 'Copied rules for ' + state.selected + '. Paste them into Settings → Customize, then start a new voice chat.';
        }, function () {
          outArea.select();
          status.textContent = 'Text selected. Use your device’s Copy command.';
        });
      } else {
        outArea.select();
        status.textContent = 'Text selected. Use your device’s Copy command.';
      }
    });
    actions.appendChild(copyBtn);
    outWrap.appendChild(actions);
    outWrap.appendChild(status);
    form.appendChild(outWrap);
    root.appendChild(form);

    function syncButtons() {
      filterBtns.forEach(function (item) {
        item.btn.setAttribute('aria-pressed', String(state.filter === item.spec.val));
      });
    }

    function renderOutput() {
      var v = cfg.voices.find(function (x) { return x.name === state.selected; }) || cfg.voices[0];
      var text = cfg.promptFor(v, PACES[state.pace] || PACES.brisk);
      status.textContent = '';
      outArea.value = text;
      countEl.textContent = text.length + ' chars · Voice: ' + v.name;
    }

    function render() {
      grid.textContent = '';
      var filtered = cfg.voices.filter(function (v) {
        return state.filter === 'all' || v.tone === state.filter || v.accent === state.filter;
      });
      if (!filtered.some(function (v) { return v.name === state.selected; })) {
        state.selected = filtered[0].name;
      }
      filtered.forEach(function (v) {
        var card = el('div', 'at-voice-card' + (v.name === state.selected ? ' is-selected' : ''));
        var head = el('div', 'at-voice-name');
        head.appendChild(el('span', '', v.name));
        if (v.accent === 'uk') head.appendChild(el('span', 'at-voice-tag', 'British'));
        card.appendChild(head);
        card.appendChild(el('p', 'at-voice-desc', v.desc));
        var pick = el('button', 'at-btn secondary', v.name === state.selected ? 'Selected' : 'Use this voice');
        pick.type = 'button';
        pick.setAttribute('aria-label', pick.textContent + ' · ' + v.name);
        pick.setAttribute('aria-pressed', String(state.selected === v.name));
        pick.addEventListener('click', function () {
          state.selected = v.name;
          render();
          grid.querySelector('[aria-pressed=true]')?.focus();
          status.textContent = 'Rules updated for ' + v.name + '.';
        });
        card.appendChild(pick);
        grid.appendChild(card);
      });
      renderOutput();
    }

    syncButtons();
    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
