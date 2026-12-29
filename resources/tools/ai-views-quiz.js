/* "Which AI thinks like you?": the scoring, shared with checks/ai-views-quiz.test.cjs, and the page.
 * Page and data: tools/quiz-ai-views.js. No answer is stored or sent. Answers leave the page only in a link the reader copies. */
(function (root, make) {
  const api = make();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else api.start(root);
})(typeof window === 'undefined' ? globalThis : window, function () {
  'use strict';

  /* ---------------------------------------------------------------- scoring: no page, no clock, no memory
   * models:  [{ us, open, v }], where v has one letter a question: a, b, = (split evenly) or - (would not choose)
   * answers: [{ pick, star }], where pick is a, b, n (neither) or s (skipped) */
  function score(models, answers) {
    const given = answers.map((a, q) => ({ q, pick: a.pick, star: a.star })).filter((a) => a.pick !== 's');
    const all = models.map((m, id) => {
      let points = 0, most = 0, said = 0;
      for (const { q, pick, star } of given) {
        const v = m.v[q], weight = star ? 2 : 1;
        if (v === '-') continue;
        points += weight * (pick === 'n' || v === '=' ? 1 : pick === v ? 2 : 0);
        most += weight * 2;
        said += 1;
      }
      return { id, said, share: most ? points / most : 0, pct: most ? Math.round((100 * points) / most) : 0 };
    });
    // To be ranked, a model needs an answer on two thirds of the questions you answered.
    const enough = (r) => r.said > 0 && 3 * r.said >= 2 * given.length;
    const ranked = all.filter(enough).sort((x, y) => y.pct - x.pct || y.share - x.share || x.id - y.id);
    // Models with the same whole percent share a place, so the page never calls a lead it cannot show.
    const places = [];
    for (const r of ranked) {
      const last = places[places.length - 1];
      if (last && last.pct === r.pct) last.ids.push(r.id); else places.push({ pct: r.pct, ids: [r.id] });
    }
    const top = places[0] || null;
    const average = (keep) => {
      const xs = ranked.filter((r) => keep(models[r.id]));
      return xs.length ? Math.round((100 * xs.reduce((sum, r) => sum + r.share, 0)) / xs.length) : null;
    };
    const sided = given.filter((a) => a.pick !== 'n').map(({ q, pick }) => {
      const other = pick === 'a' ? 'b' : 'a';
      return { q, against: top ? top.ids.filter((id) => models[id].v[q] === other) : [], opposite: models.filter((m) => m.v[q] === other).length, same: models.filter((m) => m.v[q] === pick).length };
    });
    return {
      answered: given.length, ranked, apart: all.filter((r) => !enough(r)), top,
      next: places.slice(1, -1).slice(0, 2),
      least: places.length > 1 ? places[places.length - 1] : null,
      low: !!top && top.pct < 60,
      average: { us: average((m) => m.us), cn: average((m) => !m.us), open: average((m) => m.open), closed: average((m) => !m.open) },
      // Questions where a closest match took the other side.
      differ: sided.filter((x) => x.against.length),
      // Questions where at least half of all models said the opposite, and four or more of them for each one that agreed.
      alone: sided.filter((x) => 2 * x.opposite >= models.length && x.opposite >= 4 * x.same)
    };
  }

  /* ---------------------------------------------------------------- the link: #r=KEY.abnsA…, one letter a question, a capital for a starred one */
  const encode = (key, answers) => key + '.' + answers.map((a) => (a.star && a.pick !== 's' ? a.pick.toUpperCase() : a.pick)).join('');
  /** null: no result in this address. { broken }: one that cannot be read, or that belongs to another list of questions. */
  function decode(hash, key, count) {
    const m = /^#r=(.*)$/.exec(hash || '');
    if (!m) return null;
    const [found, code = ''] = m[1].split('.');
    if (found !== key || code.length !== count || !/^[abnsABN]+$/.test(code) || /^s+$/.test(code)) return { broken: true };
    return { answers: [...code].map((c) => ({ pick: c.toLowerCase(), star: c !== c.toLowerCase() })) };
  }

  /* ---------------------------------------------------------------- the words, for the person who answered (mine) or for a friend who opened the link */
  const list = (xs) => (xs.length < 2 ? xs.join('') : xs.slice(0, -1).join(', ') + ' and ' + xs[xs.length - 1]);
  const number = (n) => ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'][n] || String(n);
  // With more models than this in one place, their number says it better than their names. The full list is further down.
  const CROWD = 8;
  function words(r, models, mine) {
    const names = (p) => (p.ids.length > CROWD ? `${p.ids.length} models` : list(p.ids.map((id) => models[id].name))), closest = names(r.top), ties = r.top.ids.length;
    const you = mine ? 'you' : 'them', a = r.average, each = ties > 1 ? 'each ' : '';
    // [first in the sentence, second in the sentence, average]
    const pair = (both, x, y) => {
      if (x[2] === null || y[2] === null) return '';
      const [more, less] = x[2] >= y[2] ? [x, y] : [y, x];
      return more[2] - less[2] <= 3 ? `${both} matched ${you} about the same: ${x[2]}% and ${y[2]}% on average.`
        : `${more[0]} matched ${you} more than ${less[1]}: ${more[2]}% against ${less[2]}% on average.`;
    };
    return {
      title: r.low ? `No AI here thinks much like ${you}` : ties > 2 ? `${number(ties)} AI models tie for most like ${you}` : `${mine ? 'You' : 'They'} answered most like ${closest}`,
      // Whoever the headline does not name goes on the line under it, unless it is a crowd.
      named: !r.low && (ties < 3 || ties > CROWD),
      same: r.low ? 'the same at best' : ties === 2 ? 'the same, a tie' : 'the same',
      // A match on a few questions should not look like a match on all of them.
      part: r.answered < models[0].v.length ? `${mine ? 'You' : 'They'} answered ${r.answered} of the ${models[0].v.length} questions.` : '',
      country: pair('American and Chinese AI', ['American AI', 'American AI', a.us], ['Chinese AI', 'Chinese AI', a.cn]),
      access: pair('Open and closed models', ['Open models, which their makers offer for download,', 'open ones, which their makers offer for download', a.open], ['Closed models', 'closed ones', a.closed]),
      copy: (r.low ? `No AI here thinks much like me. The closest ${ties > CROWD ? `${ties} of ${models.length} models` : `of ${models.length} models, ${closest},`} ${each}answered ${r.top.pct}% the same.` : `I answered most like ${closest}: ${each}${r.top.pct}% the same.`)
        + (r.least ? ` Least like me: ${names(r.least)}, ${r.least.pct}%.` : '')
    };
  }

  /* ---------------------------------------------------------------- the picture: which row each dot takes so that none overlap */
  function stack(lefts, step) {
    const ends = [];
    return lefts.map((x) => { let row = 0; while (ends[row] !== undefined && x - ends[row] < step) row++; ends[row] = x; return row; });
  }

  /* ---------------------------------------------------------------- the page */
  function start(win) {
    const doc = win.document, holder = doc.getElementById('at-quiz-data');
    if (!holder || !doc.getElementById('quiz-runner')) return;
    const page = JSON.parse(holder.getAttribute('data-json')), { key, questions, models } = page.quiz, n = questions.length;
    const $ = (sel, from = doc) => from.querySelector(sel), $$ = (sel, from = doc) => [...from.querySelectorAll(sel)];
    const h = (tag, attrs, ...kids) => { const el = doc.createElement(tag); for (const [k, v] of Object.entries(attrs || {})) el.setAttribute(k, v); el.append(...kids.filter((k) => k !== null && k !== undefined)); return el; };
    const track = (event) => { if (win.atTrack) win.atTrack(event); };
    const intro = $('#quiz-intro'), run = $('#quiz-runner'), result = $('#quiz-result'), notice = $('#avq-notice');
    const prompt = $('.avq-prompt', run), star = $('.avq-star', run), done = $('.avq-done', run), picks = $$('[data-pick]', run);
    let answers = [], at = 0, busy = false, counted = false, picture = null;

    // Both statement boxes hold every statement, one on top of the other, so no question is taller than the next.
    const slots = $$('.avq-text', run).map((slot, side) => questions.map((q) => slot.appendChild(h('span', {}, q[side]))));

    function show(screen, focus) {
      for (const s of [intro, run, result]) s.hidden = s !== screen;
      win.scrollTo({ top: 0, behavior: 'instant' });
      if (focus) focus.focus({ preventScroll: true });
    }
    function draw() {
      const a = answers[at];
      $('.avq-count', run).textContent = `${at + 1} of ${n}`;
      $('.avq-prompt-n', run).textContent = `Question ${at + 1} of ${n}. `;
      $('.quiz-progress-bar', run).style.width = `${(100 * at) / n}%`;
      slots.forEach((slot) => slot.forEach((s, i) => s.classList.toggle('is-on', i === at)));
      picks.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.pick === a.pick)));
      star.setAttribute('aria-pressed', String(a.star));
      // Someone who came back to change one answer can leave from any question.
      done.hidden = answers.some((x) => !x.pick);
    }
    function begin() {
      answers = questions.map(() => ({ pick: null, star: false })); at = 0; busy = true; counted = false; notice.hidden = true;
      // The start button and the first statement share a place, so a double tap on one must not press the other.
      win.setTimeout(() => { busy = false; }, 350);
      if (win.location.hash) win.history.replaceState(null, '', win.location.pathname + win.location.search);
      track('quiz_start'); draw(); show(run, prompt);
    }
    function choose(pick) {
      if (busy) return;
      busy = true; answers[at].pick = pick; picks.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.pick === pick)));
      // Long enough to see the choice, and to keep a double tap off the next question.
      win.setTimeout(() => {
        if (at + 1 < n) { at++; draw(); prompt.focus({ preventScroll: true }); win.setTimeout(() => { busy = false; }, 120); } else { busy = false; finish(answers, true); }
      }, 170);
    }
    function back() {
      if (busy) return;
      if (at === 0) { show(intro, $('#quiz-start')); return; }
      at--; draw(); prompt.focus({ preventScroll: true });
    }

    /* ------------------------------------------------ the result */
    const side = (id) => (models[id].us ? 'is-us' : 'is-cn');
    const about = (id) => `${models[id].company}, ${models[id].us ? 'American' : 'Chinese'}, ${models[id].open ? 'open' : 'closed'}`;
    const name = (id) => h('span', { class: `avq-name ${side(id)}`, title: about(id) }, models[id].name);
    const named = (p) => (p.ids.length > CROWD ? [`${p.ids.length} models`] : p.ids.map(name));
    const block = (title, ...kids) => h('section', { class: 'avq-block' }, h('h3', {}, title), ...kids);

    function chart(r) {
      const plot = h('div', { class: 'avq-plot', role: 'img', 'aria-label': `${r.ranked.length} models on a line from 0 to 100 percent the same. The highest is ${r.top.pct}%, the lowest ${(r.least || r.top).pct}%. The list further down has every number.` });
      const dots = r.ranked.map((x) => ({ ...x, el: h('i', { class: `avq-dot ${side(x.id)}` }) }))
        .sort((x, y) => x.pct - y.pct || models[y.id].us - models[x.id].us);
      dots.forEach((d, i) => { d.el.style.setProperty('--i', i); plot.append(d.el); });
      const [top, least] = [r.top, r.least].map((p) => {
        if (!p) return null;
        const line = h('i', { class: 'avq-lead' }), tag = h('span', { class: 'avq-tag' }, h('b', {}, `${p.pct}%`), p.ids.length > 1 ? `${p.ids.length} models` : models[p.ids[0]].name);
        plot.append(line, tag); return { p, line, tag };
      });
      const tip = h('div', { class: 'avq-tip', hidden: '' }); plot.append(tip);
      const lay = () => {
        const w = plot.clientWidth, size = w < 560 ? 12 : 16, x = (pct) => Math.round(size / 2 + ((w - size) * pct) / 100), rows = stack(dots.map((d) => x(d.pct)), size + 1);
        const pile = (Math.max(...rows) + 1) * (size + 1), tall = top.tag.offsetHeight, fit = (left, tag) => Math.max(0, Math.min(w - tag.offsetWidth, left));
        plot.style.setProperty('--size', `${size}px`);
        dots.forEach((d, i) => { d.x = x(d.pct); d.y = rows[i] * (size + 1) + size / 2; d.el.style.left = `${d.x - size / 2}px`; d.el.style.bottom = `${d.y - size / 2}px`; });
        // The highest is named to the right of its dot, the lowest to the left of its dot. If the two would meet, the lowest goes a line up.
        top.left = fit(x(top.p.pct) - size / 2, top.tag); top.up = 0;
        if (least) { least.left = fit(x(least.p.pct) + size / 2 - least.tag.offsetWidth, least.tag); least.up = least.left + least.tag.offsetWidth + 10 > top.left ? tall + 4 : 0; }
        for (const t of [top, least].filter(Boolean)) {
          const on = dots.filter((d) => t.p.ids.includes(d.id)), from = Math.max(...on.map((d) => d.y));
          t.tag.style.left = `${t.left}px`; t.tag.style.bottom = `${pile + 12 + t.up}px`;
          Object.assign(t.line.style, { left: `${on[0].x}px`, bottom: `${from}px`, height: `${pile + 10 + t.up - from}px` });
        }
        plot.style.height = `${pile + 12 + tall + (least ? least.up : 0)}px`;
      };
      const near = (e) => {
        const box = plot.getBoundingClientRect(), far = (d) => Math.hypot(d.x - (e.clientX - box.left), d.y - (box.bottom - e.clientY)), d = dots.reduce((best, x) => (far(x) < far(best) ? x : best));
        dots.forEach((x) => x.el.classList.toggle('is-near', x === d));
        tip.replaceChildren(h('b', {}, `${models[d.id].name}, ${d.pct}%`), about(d.id)); tip.hidden = false;
        tip.style.left = `${Math.max(0, Math.min(box.width - tip.offsetWidth, d.x - tip.offsetWidth / 2))}px`; tip.style.bottom = `${d.y + 14}px`;
      };
      const away = () => { tip.hidden = true; dots.forEach((x) => x.el.classList.remove('is-near')); };
      for (const type of ['pointermove', 'pointerdown']) plot.addEventListener(type, near);
      plot.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') away(); });
      picture = { plot, lay, away };
      return h('figure', { class: 'avq-line' }, plot,
        h('div', { class: 'avq-axis', 'aria-hidden': 'true' }, ...['0%', '25%', '50%', '75%', '100%'].map((t) => h('span', {}, t))),
        h('figcaption', { class: 'avq-key' }, h('span', { class: 'avq-name is-us' }, 'American'), h('span', { class: 'avq-name is-cn' }, 'Chinese'), h('span', {}, `How much of each AI’s answers matched ${r.mine ? 'yours' : 'theirs'}`)));
    }

    function sayBox(texts) { return h('dl', { class: 'avq-said' }, ...texts.map(([who, what]) => h('div', {}, h('dt', {}, who), h('dd', {}, what)))); }

    async function copy(button, text, done) {
      const label = button.textContent;
      track('quiz_share');
      try { await win.navigator.clipboard.writeText(text); } catch {
        // No clipboard here: show the text, selected, to copy by hand.
        const box = $('.avq-byhand', result); box.hidden = false; const field = $('textarea', box); field.value = text; field.focus(); field.select(); return;
      }
      button.style.minWidth = `${button.offsetWidth}px`; button.textContent = done; $('.avq-live', result).textContent = done;
      win.setTimeout(() => { button.textContent = label; }, 2000);
    }
    const button = (kind, label, act) => { const b = h('button', { type: 'button', class: `btn ${kind}` }, label); b.addEventListener('click', () => act(b)); return b; };

    function finish(given, mine) {
      const r = { ...score(models, given), mine };
      if (!r.top) { notice.textContent = 'You skipped every question, so there is nothing to compare yet. Answer a few and the match appears.'; notice.hidden = false; show(intro, $('#quiz-start')); return; }
      const w = words(r, models, mine), you = mine ? 'you' : 'them', You = mine ? 'You' : 'They', url = win.location.origin + win.location.pathname;
      const only = r.top.ids.length === 1 ? models[r.top.ids[0]] : null;
      const maker = only && w.named ? `${only.us ? 'An American' : 'A Chinese'} ${only.open ? 'open' : 'closed'} model from ${only.company}` : '', under = [maker, w.part].filter(Boolean).join('. ');
      const title = h('h1', { class: 'avq-title', tabindex: '-1' }, w.title);
      const places = [...r.next.map((p, i) => [i ? '' : 'Next', p]), ...(r.least ? [[`Least like ${you}`, r.least]] : [])];
      const card = h('div', { class: 'avq-card' },
        h('div', { class: 'avq-head' },
          h('div', {}, h('p', { class: 'page-eyebrow' }, mine ? 'Your result' : 'Which AI thinks like you? A result someone shared with you'), title,
            w.named ? null : h('p', { class: 'avq-tied' }, r.low ? 'Closest: ' : null, ...named(r.top)),
            h('p', { class: 'avq-same' }, h('b', {}, `${r.top.pct}%`), ` ${w.same}`),
            under ? h('p', { class: 'avq-maker' }, under) : null),
          h('dl', { class: 'avq-places' }, ...places.map(([label, p]) => h('div', {}, h('dt', {}, label), h('dd', {}, h('b', {}, `${p.pct}%`), h('span', {}, ...named(p))))))),
        chart(r),
        r.apart.length ? h('p', { class: 'avq-apart' }, h('b', {}, 'Would not say enough: '), ...r.apart.map((x) => name(x.id))) : null,
        h('p', { class: 'avq-means' }, [w.country, w.access].filter(Boolean).join(' ')),
        h('p', { class: 'avq-from' }, 'agent-tune.com/tests/which-ai-thinks-like-you'));

      const live = h('span', { class: 'sr-only avq-live', 'aria-live': 'polite' }), byHand = h('label', { class: 'avq-byhand', hidden: '' }, 'Copy this:', h('textarea', { readonly: '', rows: '3' }));
      const actions = mine
        ? h('div', { class: 'avq-actions' },
          h('div', { class: 'cta-row' }, button('btn-primary', 'Copy link to this result', (b) => copy(b, `${url}#r=${encode(key, given)}`, 'Link copied')), button('btn-secondary', 'Copy as text', (b) => copy(b, `${w.copy}\nWhich AI thinks like you? ${url}`, 'Text copied')),
            button('avq-plain', 'Change an answer', () => { at = n - 1; draw(); show(run, prompt); }), button('avq-plain', 'Start over', begin)),
          h('p', { class: 'avq-note' }, 'The link holds your answers, so anyone who has it can see them. The text does not.'), byHand, live)
        : h('div', { class: 'avq-actions' }, h('div', { class: 'cta-row' }, button('btn-primary', 'Take the quiz yourself →', begin)));

      const splits = only ? given.filter((a, i) => (a.pick === 'a' || a.pick === 'b') && only.v[i] === '=').length : 0;
      // The statement the person chose, or the opposite one.
      const statement = (x, other) => questions[x.q][(given[x.q].pick === 'a') === !other ? 0 : 1];
      const item = (x, strong, rest) => h('li', {}, h('p', { class: 'avq-quote' }, statement(x)), h('p', { class: 'avq-note' }, h('b', {}, strong), rest));
      const differ = r.top.ids.length > 3 ? null : block(only ? `Where ${mine ? 'you' : 'they'} and ${only.name} differ` : `Where the closest matches differ from ${you}`,
        r.differ.length ? h('ol', { class: 'avq-items' }, ...r.differ.map((x) => (only ? h('li', {}, sayBox([[You, statement(x)], [only.name, statement(x, true)]])) : item(x, list(x.against.map((id) => models[id].name)), ' said the opposite.'))))
          : h('p', {}, `Nowhere. ${only ? 'It' : 'They'} never took the opposite side.`),
        splits ? h('p', { class: 'avq-note' }, `On ${splits} more ${splits === 1 ? 'question' : 'questions'} it split its answers evenly, which counts as half a match.`) : null);
      const alone = r.alone.length ? block(mine ? 'You are nearly on your own here' : 'They are nearly on their own here',
        h('ol', { class: 'avq-items' }, ...r.alone.map((x) => item(x, `${x.opposite} of ${models.length} models said the opposite.`, ` ${x.same} agreed with ${you}.`))),
        r.alone.some((x) => x.opposite + x.same < models.length) ? h('p', { class: 'avq-note' }, 'The rest split evenly or would not choose.') : null) : null;
      const all = h('details', { class: 'quiz-spec avq-all' }, h('summary', {}, `All ${models.length} models, closest first`),
        h('ol', {}, ...[...r.ranked, ...r.apart].map((x) => h('li', {}, h('b', {}, r.apart.includes(x) ? '–' : `${x.pct}%`), name(x.id), h('span', {}, r.apart.includes(x) ? `answered ${x.said} of ${r.answered}` : about(x.id))))));
      const more = h('nav', { class: 'quiz-next-step', 'aria-label': 'Read more' }, h('h2', {}, 'See the answers behind this'),
        h('ul', { class: 'quiz-next-list' }, ...page.more.map(([href, label, note]) => h('li', {}, h('a', { href }, label), ` ${note}`))));

      result.replaceChildren(card, actions, h('div', { class: 'avq-cols' }, ...[differ, alone].filter(Boolean)), all, more);
      if (mine && !counted) { counted = true; track('quiz_complete'); }
      show(result, title); picture.lay();
    }

    function open() {
      const found = decode(win.location.hash, key, n);
      if (!found) return;
      if (found.answers) { finish(found.answers, false); return; }
      notice.textContent = 'That result link is incomplete or from an older version of this quiz, so it cannot be opened. You can still take the quiz.'; notice.hidden = false; show(intro);
    }

    $('#quiz-start').addEventListener('click', begin);
    $('.avq-back', run).addEventListener('click', back);
    done.addEventListener('click', () => { if (!busy) finish(answers, true); });
    star.addEventListener('click', () => { answers[at].star = !answers[at].star; star.setAttribute('aria-pressed', String(answers[at].star)); });
    picks.forEach((b) => b.addEventListener('click', () => choose(b.dataset.pick)));
    doc.addEventListener('keydown', (e) => {
      if (run.hidden || e.repeat || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || e.defaultPrevented) return;
      if (e.target.closest && e.target.closest('input, textarea, select, dialog, [role="dialog"]')) return;
      const act = { 1: () => choose('a'), 2: () => choose('b'), ArrowLeft: back }[e.key];
      if (act) { e.preventDefault(); act(); }
    });
    win.addEventListener('hashchange', open);
    win.addEventListener('resize', () => { if (picture && !result.hidden) picture.lay(); });
    doc.addEventListener('pointerdown', (e) => { if (picture && !picture.plot.contains(e.target)) picture.away(); });
    open();
  }

  return { score, encode, decode, words, stack, start };
});
