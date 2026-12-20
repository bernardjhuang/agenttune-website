/* Shared quiz behavior. The scorer does not invent a preference on tied axes. */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.ATQuiz = api;
})(typeof window !== "undefined" ? window : globalThis, function () {
  function transition(clock = globalThis) {
    let timer = null;
    let generation = 0;
    return {
      schedule(advance) {
        if (timer !== null) return false;
        const current = ++generation;
        timer = clock.setTimeout(() => {
          if (current !== generation) return;
          timer = null;
          advance();
        }, 220);
        return true;
      },
      cancel() {
        generation++;
        if (timer !== null) clock.clearTimeout(timer);
        timer = null;
      }
    };
  }

  function scoreMbti(answers, items, preferences = {}) {
    const axes = { EI: { E: 0, I: 0 }, SN: { S: 0, N: 0 }, TF: { T: 0, F: 0 }, JP: { J: 0, P: 0 } };
    const answered = { EI: 0, SN: 0, TF: 0, JP: 0 };
    items.forEach((item, i) => {
      const value = answers[i];
      if (!Number.isInteger(value) || value < 1 || value > 5) return;
      answered[item.axis]++;
      if (value !== 3) axes[item.axis][value < 3 ? item.low : item.high] += Math.abs(value - 3);
    });
    const tied = [], incomplete = [], unresolved = [];
    const pattern = Object.keys(axes).map(axis => {
      const [a, b] = axis;
      if (answered[axis] !== items.filter(item => item.axis === axis).length) {
        incomplete.push(axis); unresolved.push(axis); return "X";
      }
      if (axes[axis][a] !== axes[axis][b]) return axes[axis][a] > axes[axis][b] ? a : b;
      tied.push(axis);
      if (preferences[axis] === a || preferences[axis] === b) return preferences[axis];
      unresolved.push(axis);
      return "X";
    }).join("");
    return { type: unresolved.length ? null : pattern, pattern, axes, tied, incomplete, unresolved };
  }

  // Answer buttons advance immediately, so they are buttons rather than a radio group.
  function focusQuestion(doc, index, total) {
    const card = doc.getElementById("quiz-card");
    const text = id => doc.getElementById(id)?.textContent || "";
    const prompt = text("quiz-item-statement") || "First statement: " + text("quiz-statement-first") + ". Second statement: " + text("quiz-statement-second");
    const label = `Question ${index + 1} of ${total}. ${prompt}`;
    doc.getElementById("quiz-announcement").textContent = doc.activeElement === card ? label : "";
    card.setAttribute("aria-label", label);
    card.focus({ preventScroll: true });
    fitLikert(doc);
  }
  // Show endpoint labels only when the five (or seven) labels would wrap at this width.
  let fitBound = false;
  function fitLikert(doc) {
    if (!doc.querySelectorAll || typeof globalThis.getComputedStyle !== "function") return;
    const run = () => doc.querySelectorAll(".quiz-likert").forEach(group => {
      group.classList.remove("quiz-likert-ends");
      let wraps = false;
      group.querySelectorAll(".quiz-likert-label").forEach(label => {
        const line = parseFloat(globalThis.getComputedStyle(label).lineHeight) || 16;
        if (label.getBoundingClientRect().height > line * 1.5) wraps = true;
      });
      group.classList.toggle("quiz-likert-ends", wraps);
    });
    run();
    if (!fitBound && globalThis.addEventListener) { fitBound = true; globalThis.addEventListener("resize", run); }
  }
  function focusScreen(doc) {
    const result = doc.getElementById("quiz-result");
    const target = !result.hidden ? doc.getElementById("quiz-result-code") :
      !doc.getElementById("quiz-intro").hidden ? doc.getElementById("quiz-start") : doc.getElementById("quiz-card");
    target.setAttribute("tabindex", target.tagName === "BUTTON" ? "0" : "-1");
    target.focus({ preventScroll: true });
    globalThis.scrollTo({ top: 0, behavior: "auto" });
  }
  function ignoreShortcut(e) {
    return e.repeat || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey ||
      /^(INPUT|TEXTAREA|SELECT)$/.test(e.target?.tagName || "") || e.target?.isContentEditable ||
      (e.target?.closest && !!e.target.closest('[role="dialog"]'));
  }
  async function copyTuning(text, button) {
    const original = button.dataset.copyLabel || button.textContent;
    button.dataset.copyLabel = original;
    button.setAttribute("aria-live", "polite");
    try {
      await globalThis.navigator.clipboard.writeText(text);
      button.textContent = "Copied ✓";
      if (globalThis.atTrack) globalThis.atTrack("tuning_copy");
      globalThis.setTimeout(() => { button.textContent = original; }, 2000);
      return true;
    } catch {
      button.textContent = "Copy unavailable — select the text or download";
      return false;
    }
  }
  function draft(doc, state, count, max = 5, instrumentVersion = '') {
    const key = 'at_quiz_v1:' + globalThis.location.pathname + (instrumentVersion ? ':' + instrumentVersion : '');
    const ttl = 7 * 24 * 60 * 60 * 1000;
    const read = () => {
      try {
        const saved = JSON.parse(globalThis.localStorage.getItem(key));
        if (!saved || !Number.isFinite(saved.updated) || Date.now() - saved.updated > ttl || !Array.isArray(saved.answers) || saved.answers.length !== count ||
          saved.answers.some(v => v !== null && (!Number.isInteger(v) || v < 1 || v > max))) { globalThis.localStorage.removeItem(key); return null; }
        return saved;
      } catch { return null; }
    };
    const clear = () => { try { globalThis.localStorage.removeItem(key); } catch {} };
    const intro = doc.getElementById('quiz-intro');
    const row = doc.createElement('div'); row.className = 'local-progress';
    const notice = doc.createElement('p'); notice.textContent = 'You have a saved test in this browser (kept for up to 7 days).';
    const resume = doc.createElement('button'); resume.type = 'button'; resume.className = 'btn btn-secondary'; resume.textContent = 'Resume saved test';
    const reset = doc.createElement('button'); reset.type = 'button'; reset.className = 'btn btn-secondary'; reset.textContent = 'Clear saved progress';
    row.append(notice, resume, reset); intro.append(row);
    // The row exists only while there is saved progress to resume or clear.
    const sync = () => { const saved = read(), has = !!saved && saved.answers.some(v => v !== null); row.hidden = !has; resume.hidden = !has; reset.hidden = !has; };
    sync();
    reset.addEventListener('click', () => { clear(); sync(); });
    return {
      bind(start) { resume.addEventListener('click', () => { const saved = read(); if (!saved) { sync(); return; } state.answers = saved.answers; state.currentIndex = Math.min(count - 1, Math.max(0, Number(saved.index) || 0)); start(); if (globalThis.atTrack) globalThis.atTrack('quiz_resume'); }); },
      save() { try { globalThis.localStorage.setItem(key, JSON.stringify({ answers: state.answers, index: state.currentIndex, updated: Date.now() })); } catch {} sync(); },
      clear() { clear(); sync(); }
    };
  }

  /* Answer codecs for #r= result links: one character per answer, no personal data beyond the answers. */
  const codec = {
    digits(count, max) {
      const ok = new RegExp('^[1-' + max + ']{' + count + '}$');
      return {
        enc: answers => answers.length === count && answers.every(v => Number.isInteger(v) && v >= 1 && v <= max) ? answers.join('') : null,
        dec: text => ok.test(text) ? text.split('').map(Number) : null
      };
    },
    // idsByItem[i] lists the option ids of item i in display order; the code stores the 1-based position.
    choices(idsByItem) {
      return {
        enc: answers => {
          if (answers.length !== idsByItem.length) return null;
          const out = answers.map((a, i) => idsByItem[i].indexOf(a) + 1);
          return out.every(n => n > 0) ? out.join('') : null;
        },
        dec: text => {
          if (!new RegExp('^[1-9]{' + idsByItem.length + '}$').test(text)) return null;
          const out = text.split('').map((c, i) => idsByItem[i][Number(c) - 1]);
          return out.every(v => v !== undefined) ? out : null;
        }
      };
    }
  };

  /* Shared result shell: a "Next step" block (matching library template, generator, one related quiz) and a
     shareable #r= link that restores the result without retaking. Page data comes from #at-quiz-data. */
  function share(opts) {
    const doc = opts.doc || globalThis.document, state = opts.state;
    const inert = { restore() {}, link() { return ''; } };
    if (!doc || !doc.querySelector || typeof globalThis.MutationObserver !== 'function') return inert;
    const result = doc.getElementById('quiz-result');
    if (!result) return inert;
    let data = {};
    try { data = JSON.parse(doc.getElementById('at-quiz-data').getAttribute('data-json')); } catch {}
    const el = (tag, cls, text) => { const n = doc.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
    const link = () => {
      const code = opts.codec.enc(state.answers);
      if (!code) return '';
      const extra = opts.extra ? opts.extra.get() : '';
      return globalThis.location.origin + globalThis.location.pathname + '#r=' + code + (extra ? '.' + extra : '');
    };
    const render = () => {
      const old = doc.getElementById('quiz-next-step');
      if (old) old.remove();
      if (result.hidden) return;
      let key = null;
      try { key = opts.key(); } catch {}
      const tpl = (data.template_map && key && data.template_map[key]) || data.fallback_template;
      const box = el('section', 'quiz-next-step');
      box.id = 'quiz-next-step';
      box.setAttribute('aria-labelledby', 'quiz-next-heading');
      const h = el('h2', null, 'Next step'); h.id = 'quiz-next-heading';
      const list = el('ul', 'quiz-next-list');
      const add = (item, why) => {
        if (!item || !item.url) return;
        const li = el('li'), a = el('a', null, item.label); a.href = item.url;
        li.append(a, el('span', null, ' ' + (item.note || why || '')));
        list.append(li);
      };
      add(tpl, 'Matching template from the library');
      add(data.generator, 'Write your own rules');
      add(data.related, 'Another quiz that builds on this one');
      box.append(h, list);
      if (opts.share !== false) {
        const row = el('div', 'quiz-share');
        const btn = el('button', 'btn btn-secondary', 'Copy result link');
        btn.type = 'button'; btn.id = 'quiz-copy-result-link';
        btn.addEventListener('click', () => {
          const url = link();
          if (url) { copyTuning(url, btn); if (globalThis.atTrack) globalThis.atTrack('quiz_share'); }
        });
        row.append(btn, el('span', 'quiz-share-note', 'Opens this result without retaking. Your answers sit in the part of the link after the #, which is never sent to a server.'));
        box.append(row);
      }
      const restart = doc.getElementById('quiz-restart');
      const anchor = restart && restart.parentElement && restart.parentElement !== result ? restart.parentElement : restart;
      if (anchor && anchor.parentElement && anchor.parentElement.insertBefore) anchor.parentElement.insertBefore(box, anchor);
      else result.append(box);
    };
    let queued = false;
    const refresh = () => { if (queued) return; queued = true; Promise.resolve().then(() => { queued = false; render(); }); };
    const observer = new globalThis.MutationObserver(refresh);
    observer.observe(result, { attributes: true, attributeFilter: ['hidden'] });
    const code = doc.getElementById('quiz-result-code');
    if (code) observer.observe(code, { childList: true, characterData: true, subtree: true });
    const restore = () => {
      const m = opts.share === false ? null : /^#r=([A-Za-z0-9]+)(?:\.([A-Za-z0-9]*))?$/.exec(globalThis.location.hash || '');
      const answers = m && opts.codec.dec(m[1]);
      if (!answers) return false;
      state.answers = answers;
      state.currentIndex = answers.length - 1;
      if (opts.extra && m[2]) opts.extra.set(m[2]);
      for (const id of ['quiz-intro', 'quiz-runner']) { const n = doc.getElementById(id); if (n) n.hidden = true; }
      const restart = doc.getElementById('quiz-restart'); if (restart) restart.hidden = false;
      result.hidden = false;
      opts.show();
      return true;
    };
    globalThis.setTimeout(restore, 0);
    return { restore, link };
  }
  return { draft, transition, scoreMbti, focusQuestion, focusScreen, ignoreShortcut, copyTuning, codec, share };
});
