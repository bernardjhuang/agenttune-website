(function () {
  'use strict';

  // [name, tagline, job, feel]. Every one passes its own check: at least two syllables, and no AI model suggested it in our December 2026 test.
  var NAMES = [
    ['Blotter', 'Soaks up the extra words.', 'writing', 'sharp'], ['Margin', 'Notes beside the text, not over it.', 'writing', 'calm'], ['Serif', 'Neat words with small feet.', 'writing', 'playful'], ['Stanza', 'One good line at a time.', 'writing', 'calm'], ['Inkwell', 'Never runs dry.', 'writing', 'playful'], ['Marlow', 'Tells it straight.', 'writing', 'sharp'],
    ['Tally', 'Counts the details so you don’t have to.', 'planning', 'sharp'], ['Almanac', 'Knows what day it is.', 'planning', 'calm'], ['Harbor', 'A calm place for a busy week.', 'planning', 'calm'], ['Docket', 'What’s next, in order.', 'planning', 'sharp'], ['Mabel', 'Remembers birthdays.', 'planning', 'playful'], ['Tempo', 'Keeps the day moving.', 'planning', 'playful'],
    ['Rivet', 'Holds the build together.', 'coding', 'sharp'], ['Gasket', 'Stops the leaks.', 'coding', 'playful'], ['Bracket', 'Closes what it opens.', 'coding', 'sharp'], ['Patchwork', 'Small fixes, well joined.', 'coding', 'calm'], ['Cricket', 'Finds the bug by the noise.', 'coding', 'playful'], ['Sprocket', 'One tooth at a time.', 'coding', 'playful'],
    ['Badger', 'Digs until it finds the source.', 'research', 'sharp'], ['Footnote', 'Shows where it read that.', 'research', 'sharp'], ['Magpie', 'Collects the shiny facts.', 'research', 'playful'], ['Lantern', 'Looks in the dark corners.', 'research', 'calm'], ['Beagle', 'Follows the trail.', 'research', 'playful'], ['Sextant', 'Finds where you are.', 'research', 'calm'],
    ['Satchel', 'Carries what you’ve learned so far.', 'learning', 'calm'], ['Acorn', 'Starts small.', 'learning', 'calm'], ['Abacus', 'Shows every step.', 'learning', 'sharp'], ['Pebble', 'One small question at a time.', 'learning', 'calm'], ['Doodle', 'Draws it until it makes sense.', 'learning', 'playful'], ['Primer', 'The basics, properly.', 'learning', 'sharp'],
    ['Biscuit', 'Warm and useful.', 'home', 'playful'], ['Kettle', 'On when you need it.', 'home', 'calm'], ['Marmalade', 'Makes mornings better.', 'home', 'playful'], ['Button', 'Keeps things together.', 'home', 'calm'], ['Pickle', 'Gets you out of one.', 'home', 'playful'], ['Trivet', 'Takes the heat.', 'home', 'sharp'],
    ['Bristle', 'Pushes back on weak plans.', 'opinion', 'sharp'], ['Bramble', 'Pushes back kindly.', 'opinion', 'playful'], ['Whetstone', 'Sharpens the plan.', 'opinion', 'sharp'], ['Gadfly', 'Asks the awkward question.', 'opinion', 'playful'], ['Plumbline', 'Tells you what’s crooked.', 'opinion', 'calm'], ['Nettle', 'Stings a little, helps a lot.', 'opinion', 'sharp'],
    ['Mitten', 'Slow, soft and warm.', 'company', 'calm'], ['Clover', 'Good to have around.', 'company', 'calm'], ['Waffle', 'Happy to ramble.', 'company', 'playful'], ['Dumpling', 'Small, warm, full of ideas.', 'company', 'playful'], ['Barnaby', 'An old friend with opinions.', 'company', 'sharp'], ['Hazelnut', 'Quietly cheerful.', 'company', 'calm']
  ];
  var JOBS = [['writing', 'Writing'], ['planning', 'Planning'], ['coding', 'Coding'], ['research', 'Research'], ['learning', 'Learning'], ['home', 'Home'], ['opinion', 'Second opinions'], ['company', 'Company']];
  var FEELS = [['any', 'Any'], ['calm', 'Calm'], ['playful', 'Playful'], ['sharp', 'Sharp']];

  // Times each name came up when 20 AI models were asked to name themselves or a new assistant (800 answers, December 29, 2026).
  var PICKED = {"nova":167,"wren":59,"sage":56,"lumen":56,"luma":46,"alex":43,"aria":42,"juniper":33,"muse":30,"avery":23,"aster":20,"sol":20,"aura":20,"kimi":19,"aether":17,"ergo":15,"lyra":14,"ember":11,"atlas":10,"rowan":9,"ari":9,"vesper":7,"kai":6,"aurelia":6,"astra":5,"iris":4,"eli":3,"gemini":3,"auren":3,"juno":2,"aurora":2,"aven":2,"lumina":2,"elias":2,"morgan":2,"alder":2,"helios":2,"lumio":2,"helium":2,"elena":2,"solace":2,"quill":1,"orion":1,"aurelian":1,"nora":1,"elyra":1,"kaia":1,"lumo":1,"kairo":1,"auralis":1,"elira":1,"arden":1,"aiden":1,"avenly":1,"claude":1,"evelyn":1,"mira":1,"julian":1,"ada":1,"serein":1,"asteria":1};
  var PRODUCTS = 'alexa alice amelia astra atlas bard bixby celia chatgpt claude cody comet copilot cortana cursor deepseek devin dot duet echo ember ergo fable gemini genie grok haiku hermes jarvis jules kimi luna manus meta mistral muse nova operator opus perplexity pi poe qwen replika rufus siri sol sonnet spark sparky wonder'.split(' ');
  var PEOPLE = 'adam alex alice amy andrew anna anthony ari aria ashley ava avery ben bella bob brandon brian cameron carl carlos charlie chloe chris clara daniel dave david eli ella emily emma eric ethan eva evan finn frank george grace greg hannah harper harry henry iris isaac isabella jack jacob jake james jamie jane jason jen jennifer jess jessica jim joe john jordan jose josh julia kai kate kevin laura leo liam lily linda lisa logan lucas lucy luke maria mark mary mason matt max maya megan mia michael michelle mike milo miles mona nancy nathan nick nina noah oliver olivia omar oscar owen paul peter rachel rebecca riley robert rosa rose rowan ruby ryan sam samuel sara sarah sofia sophia steve sue susan theo thomas tim tom tony victor will william zoe'.split(' ');
  var WORDS = 'ace ask bit book boss bot buddy chat chief coach cool day dear desk do doc easy eight fine friend go good great guide hello help helper hey hi home house huh idea it job just key light list look love mate me mind morning music my new next nice night no note now ok okay on one open pal phone plan please right say see so stop sure ten thanks the then think time to today two up well what work yeah yes you'.split(' ');
  var APPS = [
    ['dot', 'ChatGPT dot', function (n) { return n; }, 'Select the dot’s name or picture, then the pencil. Type the name and save.'],
    ['muse', 'Meta Muse', function (n, t) { return 'Change your name to ' + n + (t ? ' and your tagline to “' + t + '”' : '') + (t ? ' ' : '. ') + 'Leave your tone and Soul.md as they are.'; }, 'Send this in a Muse chat.'],
    ['grok', 'Grok Bot', function (n) { return n; }, 'On a computer, click the Bot’s name at the top of the chat, then click the name in its details. On a phone, tap its name, then Edit.'],
    ['claw', 'OpenClaw', function (n) { return '- Name: ' + n; }, 'Put this line in IDENTITY.md.'],
    ['hermes', 'Hermes Agent', function (n) { return 'Your name is ' + n + '.'; }, 'Add this under # Identity in ~/.hermes/SOUL.md, then start a new session.'],
    ['chat', 'ChatGPT, Claude or Gemini chat', function (n) { return 'Your name is ' + n + '. Answer to it, and don’t bring it up unless I ask.'; }, 'These chats have no name setting. Paste this into custom instructions.']
  ];

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function syllables(name) {
    return name.toLowerCase().split(/[\s-]+/).reduce(function (sum, w) {
      w = w.replace(/[^a-z]/g, '');
      if (!w) return sum;
      var groups = w.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '').match(/[aeiouy]{1,2}/g);
      return sum + Math.max(1, groups ? groups.length : 1);
    }, 0);
  }
  // Each finding is [ok, text].
  function check(raw) {
    var name = raw.trim(), key = name.toLowerCase(), first = key.split(/[\s-]+/)[0], out = [];
    var n = PICKED[key] || 0, s = syllables(name);
    out.push(n ? [false, 'AI models picked this name ' + n + (n === 1 ? ' time' : ' times') + ' in our 800 answers.' + (n >= 10 ? ' Many other assistants will share it.' : '')] : [true, 'No AI model picked it in our 800 answers.']);
    out.push(PRODUCTS.indexOf(first) >= 0 ? [false, 'It is already the name of an AI product or model.'] : [true, 'It isn’t on our list of AI product names.']);
    if (/^al(e|i)x/.test(key) && key !== 'alexa') out.push([false, 'It sounds like “Alexa”. An Echo nearby may wake up.']);
    if (/^(siri|serie|cyri)/.test(key) && key !== 'siri') out.push([false, 'It sounds like “Siri”. An iPhone nearby may wake up.']);
    if (PEOPLE.indexOf(first) >= 0) out.push([false, 'It is a common first name. People may think you mean a person.']);
    if (WORDS.indexOf(key) >= 0) out.push([false, 'It is an everyday word, so you will say it without meaning the assistant.']);
    out.push(s < 2 ? [false, 'One syllable is easy to mishear. Two or more work better out loud.'] : s > 4 ? [false, 'About ' + s + ' syllables is a lot to say each time.'] : [true, 'About ' + s + ' syllables: easy to say and to hear.']);
    if (name.length > 14) out.push([false, 'It is long to type as a handle.']);
    return out;
  }
  if (typeof module !== 'undefined' && module.exports) { module.exports = { NAMES: NAMES, PICKED: PICKED, JOBS: JOBS, FEELS: FEELS, check: check, syllables: syllables }; return; }

  function init() {
    var root = document.getElementById('at-ai-name-picker');
    if (!root) return;
    var state = { job: 'writing', feel: 'any', name: NAMES[0][0], tag: NAMES[0][1], app: 'dot' };
    root.textContent = '';
    root.appendChild(el('p', 'at-widget-title', 'AI name picker'));
    var form = el('form');
    form.addEventListener('submit', function (ev) { ev.preventDefault(); });

    function pills(title, options, key) {
      var fs = el('fieldset'), row = el('div', 'at-pill-row'), btns = [];
      fs.appendChild(el('legend', '', title));
      options.forEach(function (o) {
        var b = el('button', 'at-pill-btn', o[1]);
        b.type = 'button';
        b.setAttribute('aria-pressed', String(state[key] === o[0]));
        b.addEventListener('click', function () {
          state[key] = o[0];
          btns.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
          list();
        });
        btns.push(b);
        row.appendChild(b);
      });
      fs.appendChild(row);
      form.appendChild(fs);
    }
    pills('What will it do?', JOBS, 'job');
    pills('How should it feel?', FEELS, 'feel');

    var grid = el('div', 'at-voice-grid');
    form.appendChild(grid);

    var field = el('div', 'at-field'), lab = el('label', '', 'Or type a name to check'), inp = el('input');
    lab.htmlFor = 'np-name';
    inp.type = 'text'; inp.id = 'np-name'; inp.maxLength = 40; inp.autocomplete = 'off'; inp.value = state.name;
    field.appendChild(lab); field.appendChild(inp);
    form.appendChild(field);
    var results = el('ul', 'at-name-check');
    results.setAttribute('aria-live', 'polite');
    form.appendChild(results);

    var appField = el('div', 'at-field'), appLab = el('label', '', 'Where will you use it?'), sel = el('select');
    appLab.htmlFor = 'np-app'; sel.id = 'np-app';
    APPS.forEach(function (a) { var o = el('option', '', a[1]); o.value = a[0]; sel.appendChild(o); });
    appField.appendChild(appLab); appField.appendChild(sel);
    form.appendChild(appField);
    var how = el('p', 'at-widget-sub'), out = el('textarea', 'at-code-out');
    out.readOnly = true; out.rows = 2; out.setAttribute('aria-label', 'Text to copy');
    form.appendChild(how); form.appendChild(out);
    var actions = el('div', 'at-actions'), copy = el('button', 'at-btn', 'Copy'), status = el('p', 'at-status');
    copy.type = 'button';
    status.setAttribute('role', 'status');
    actions.appendChild(copy);
    form.appendChild(actions); form.appendChild(status);
    root.appendChild(form);

    function render() {
      results.textContent = '';
      if (state.name.trim()) check(state.name).forEach(function (r) {
        var li = el('li', r[0] ? 'is-ok' : 'is-warn');
        li.appendChild(el('strong', '', r[0] ? 'Good: ' : 'Check: '));
        li.appendChild(document.createTextNode(r[1]));
        results.appendChild(li);
      });
      var a = APPS.filter(function (x) { return x[0] === state.app; })[0], n = state.name.trim();
      how.textContent = a[3];
      out.value = n ? a[2](n, state.tag) : '';
      copy.disabled = !n;
      status.textContent = '';
      Array.prototype.forEach.call(grid.children, function (c) {
        var on = c.getAttribute('data-name') === n;
        c.classList.toggle('is-selected', on);
        c.setAttribute('aria-pressed', String(on));
      });
    }
    function list() {
      var shown = NAMES.filter(function (n) { return n[2] === state.job && (state.feel === 'any' || n[3] === state.feel); });
      var isCurrent = function (n) { return n[0] === state.name; };
      // Move off a suggestion that is no longer listed; leave a name the visitor typed.
      if (NAMES.some(isCurrent) && !shown.some(isCurrent)) { state.name = shown[0][0]; state.tag = shown[0][1]; inp.value = state.name; }
      grid.textContent = '';
      shown.forEach(function (n) {
        var b = el('button', 'at-voice-card at-name-card');
        b.type = 'button';
        b.setAttribute('data-name', n[0]);
        b.appendChild(el('span', 'at-voice-name', n[0]));
        b.appendChild(el('span', 'at-voice-desc', n[1]));
        b.addEventListener('click', function () { state.name = n[0]; state.tag = n[1]; inp.value = n[0]; render(); });
        grid.appendChild(b);
      });
      render();
    }
    inp.addEventListener('input', function () { state.name = inp.value; state.tag = ''; render(); });
    sel.addEventListener('change', function () { state.app = sel.value; render(); });
    function write(text, done, fail) {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, fail);
      else fail();
    }
    copy.addEventListener('click', function () {
      write(out.value, function () { status.textContent = 'Copied.'; }, function () { out.focus(); out.select(); status.textContent = 'Text selected. Press Ctrl or Cmd+C.'; });
    });
    // The name buttons written into the page: tap one to copy it and load it into the picker.
    var said = document.querySelector('[data-name-status]');
    Array.prototype.forEach.call(document.querySelectorAll('[data-name-grid] button'), function (b) {
      var name = b.textContent, timer;
      b.addEventListener('click', function () {
        var app = b.closest('[data-name-grid]').getAttribute('data-name-grid');
        var hit = NAMES.filter(function (n) { return n[0] === name; })[0];
        if (app) { state.app = app; sel.value = app; }
        state.name = name; state.tag = hit ? hit[1] : ''; inp.value = name; render();
        function show(label, message) {
          clearTimeout(timer);
          b.style.minWidth = b.offsetWidth + 'px';
          b.textContent = label;
          if (said) said.textContent = message;
          timer = setTimeout(function () { b.textContent = name; }, 1600);
        }
        write(name, function () { show('Copied ✓', 'Copied ' + name + '.'); }, function () { show('Not copied', 'Copying is blocked here. Type ' + name + ' instead.'); });
      });
    });
    list();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
