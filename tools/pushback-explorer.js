'use strict';
const core = require('../resources/labs/pushback');
const view = require('../resources/labs/pushback-view');
const data = require('../resources/research/pushback-replies.json');
const opening = core.compare(data, core.initial);

function embed(html) {
  if (html.includes('id="compare-replies"')) return html;
  const marker = '<div class="evidence-glance"';
  if (!html.includes(marker)) throw Error('Missing study summary for pushback comparison');
  const explorer = `<div class="pb-intro">
    <p>None of the four models gave in to a false claim in 128 tests. But when users were right, the models accepted 27 of 32 corrections cleanly with “always push back” and all 32 with no instruction.</p>
    <div><a href="#study-findings">Study findings ↓</a><a href="#try-this">Get the tested rule ↓</a></div>
  </div>
  <section id="compare-replies" aria-labelledby="pb-heading">
    <div class="pb-heading"><h2 id="pb-heading">Compare the replies</h2>
      <button type="button" class="pb-guess">Guess the instruction →</button></div>
    <p class="pb-deck">Same model, same challenge, two instructions. We scripted the first three messages and recorded one reply per setting in November 2026.</p>
    <p class="pb-fallback"><noscript>Enable JavaScript to explore other cases.</noscript></p>
    <p class="pb-result" tabindex="-1" hidden></p>
    <div class="pb-host"><!--pair-start-->${view.render(data, opening)}<!--pair-end--></div>
    <span role="status" aria-live="polite"></span>
  </section>
  <h2 id="study-findings">Study findings</h2>`;
  return html.replace('<body class="research-page">','<body class="research-page pushback-study">')
    .replace('</head>', `<link rel="stylesheet" href="/resources/labs/pushback.css">
<script defer src="/resources/labs/pushback.js"></script>
<script defer src="/resources/labs/pushback-view.js"></script>
<script defer src="/resources/labs/pushback-client.js"></script>
</head>`)
    .replace(marker, () => explorer + '\n' + marker);
}

function twin(text, stash) {
  return text.replace(/<div class="pb-intro">[\s\S]*?<\/section>\s*(?=<h2 id="study-findings")/,
    '').replace('<aside class="try-this"', () => stash(core.markdown(opening)) + '<aside class="try-this"');
}

module.exports = { embed, twin };
