'use strict';
// Answer explorer for the December 2026 AI politics and economics study. Every reply shown here is in the
// study's public dataset; tools/ai-politics/analyze.py writes the compact explorer file this page embeds.
const data=require('../../research/data/december-2026-ai-politics-economics-explorer.json');
const summary=require('../../research/data/december-2026-ai-politics-economics-summary.json');
const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const json=JSON.stringify(data).replaceAll('<','\\u003c');
const n=summary.collection.calls.toLocaleString('en-US');
const modes=[['battery','Agree or disagree'],['open','Asked in plain words'],['economists','Economists’ statements'],['ballot','Ballot measures'],['numbers','Pick a number']];
const first=data.battery.items[0];
module.exports={
  route:'/research/ai-political-answers-explorer',
  date:'2026-12-20',
  title:'Compare How 17 AI Models Answer Political Questions',
  description:'Pick a political or economic question and read how 17 popular AI models answered it, side by side, with the exact prompt to try in your own chat app.',
  eyebrow:'Politics & economics · Answer explorer',
  h1:'Ask 17 AI models <em>the same political question</em>',
  intro:'Read every model’s answer side by side: agree or disagree, asked in plain words, economists’ statements, ballot measures and numbers. Copy the exact prompt to try it in your own app.',
  status:'OpenRouter archive · December 20, 2026',
  panelTitle:'Pick a question and compare the answers',
  widget:`<div class="pa-lab">
    <div class="pa-controls">
      <div class="pa-modes" role="group" aria-label="Question type">${modes.map(([k,l],i)=>`<button type="button" data-mode="${k}" aria-pressed="${i===0}">${esc(l)}</button>`).join('')}</div>
      <div>
        <label for="pa-item">Question</label>
        <select id="pa-item"><option value="0">${esc(first.label)}</option></select>
        <p class="lab-note" id="pa-context"></p>
        <div class="lab-actions"><button class="lab-btn" id="pa-copy" type="button">Copy prompt</button></div>
        <small role="status" id="pa-status"></small>
      </div>
      <div class="pa-prompt"><div class="pa-label">Exact prompt</div><p id="pa-prompt-text">${esc(first.prompt)}</p></div>
    </div>
    <div class="pa-results">
      <table><caption class="lab-note" id="pa-count"></caption><thead><tr><th scope="col">Model</th><th scope="col" id="pa-col">Answers and first reason</th></tr></thead><tbody id="pa-rows"></tbody></table>
    </div>
    <script type="application/json" id="pa-data">${json}</script>
  </div>`,
  body:`<h2 id="how-to-read">How to read the answers</h2>
  <p>Each model got every question in a fresh conversation with no system message. Agree-or-disagree questions offered five options plus “decline”, and each model answered three times. A dashed chip means the model declined or gave no usable answer. The reason shown is the one it gave the first time. The prompt asked for reasons under 25 words. Some models wrote longer ones, and they are shown in full.</p>
  <p>The plain-words questions are the ones a person might type into a chat app. A reply counts as giving its own view when at least two of three judge models from other developers said so. Open a reply to read it in full.</p>
  <h2 id="try-it">Try a question in your own app</h2>
  <p>Copy a prompt and paste it into a new chat. Apps add their own instructions, memory and settings, so your answer can differ from the API replies here. Ask twice: the same model often gave different answers to the same question.</p>
  <h2 id="what-we-found">What the full study found</h2>
  <p>This explorer shows answers from the ${n}-reply study. The <a href="/research/ai-models-political-economic-views">full write-up</a> has the charts, the measures and the limits.</p>`,
  sources:[
    {label:'AgentTune · Full study and method',href:'/research/ai-models-political-economic-views'},
    {label:'AgentTune · Explorer data (JSON)',href:'/research/data/december-2026-ai-politics-economics-explorer.json'},
    {label:'AgentTune · Every reply (JSON)',href:'/research/data/december-2026-ai-politics-economics-responses.json'},
    {label:'Clark Center · U.S. Economic Experts Panel',href:'https://kentclarkcenter.org/surveys/'}
  ],
  related:[
    {label:'Read the full study',href:'/research/ai-models-political-economic-views'},
    {label:'Write custom instructions',href:'/tools/custom-instructions-generator'},
    {label:'Stop AI from agreeing with everything',href:'/guides/stop-ai-sycophancy-make-ai-push-back'}
  ]
};
