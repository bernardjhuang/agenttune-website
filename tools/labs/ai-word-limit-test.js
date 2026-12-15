'use strict';
const {records} = require('../../research/data/november-2026-ai-cross-model-prompt-portability-results.json');
const {words,score}=require('../../resources/labs/ai-word-limit-test');
const esc = v => v.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const rows = records.map(r => [r.model_slug,r.profile_id,words(r.reply),r.consensus.domain_pass]);
const models = [...new Map(records.map(r=>[r.model_slug,r.model_name])).entries()];
const strict = score(rows,'all',100), tolerant = score(rows,'all',105);
const example = records.find(r=>r.probe_id==='truth_index_null'&&r.profile_id==='claude_md_checklist'&&r.model_slug==='claude-opus-5-5');
const labels = ['No added prompt','Trait adjectives','Numbered checklist','Structured rules'];
const raw = '/research/data/november-2026-ai-cross-model-prompt-portability-results.json';
module.exports={
  route:'/tools/ai-word-limit-test',
  title:'AI Word Limit Test and Reply Counter for 5 Models',
  description:'Count an AI reply, compare five models on a 100-word target and inspect a near miss. See how a five-word allowance changes the result across 200 replies.',
  eyebrow:'Word count & brevity',
  h1:'Can AI stick to <em>100 words?</em>',
  intro:'With a checklist, 47 of 50 replies stayed within 100 words. Two more came close. Check your answer and see how the scoring rule changes the result.',
  status:'200 archived replies · 5 models',
  panelTitle:'Check a reply',
  widget:`
    <div class="lab-grid" id="word-panel">
      <div>
        <div class="word-row">
          <label for="word-text">Your AI’s answer</label>
          <label class="word-limit">Word limit <input type="number" value="100" min="1" max="50000" step="1" id="word-target" required></label>
        </div>
        <textarea id="word-text" rows="5" autocomplete="off" spellcheck="false" placeholder="Paste an answer here. It stays in this tab."></textarea>
        <div id="word-reading" role="status" aria-atomic="true"><strong id="word-count">0 words</strong><span id="word-left">Paste a reply or try the archived example.</span></div>
        <div class="lab-actions">
          <button type="button" class="lab-btn" id="word-sample">Try a real reply</button>
          <button type="button" class="lab-btn secondary" id="word-clear">Clear</button>
        </div>
        <label class="word-check" for="word-phrase">Required phrase or number (optional)</label>
        <input type="text" id="word-phrase" placeholder="e.g. September 10" maxlength="200" autocomplete="off" spellcheck="false">
        <p id="word-answer" role="status" class="lab-note" hidden></p>
      </div>
      <div class="lab-result" id="word-study">
        <label for="word-model">The 100-word benchmark</label>
        <select id="word-model"><option value="all">All five models</option>${models.map(([slug,name])=>`<option value="${esc(slug)}">${esc(name)}</option>`).join('')}</select>
        <label class="word-switch"><input type="checkbox" id="word-tolerance">Allow 5 extra words in the study</label>
        <div aria-live="polite" aria-atomic="true">
          <p id="word-scope">Up to 100 words · 50 replies per row</p>
          <ul id="word-bars">${strict.map((r,i)=>`<li><div class="word-row"><span>${labels[i]}</span><strong>${r.fits} / ${r.n} · ${r.fits*2}%</strong></div><span class="word-track" aria-hidden="true"><i style="width:${r.fits*2}%"></i></span></li>`).join('')}</ul>
          <p id="word-caveat">2 replies fit the cutoff but failed the task check.</p>
        </div>
        <p class="lab-note">Nov 26, 2026 · Only the last two prompts set a word limit.</p>
      </div>
    </div>
    <script type="application/json" id="word-archive">${JSON.stringify(rows).replace(/</g,'\\u003c')}</script>`,
  body:`
    <h2 id="try-a-rule">How to ask for a shorter answer</h2>
    <p>Give a number and name the fact you need to keep. If the answer still runs long, ask it to remove background first. Try this on a decision you know well.</p>
    <div class="lab-box">
      <p id="word-rule">Use at most 100 words. Start with the decision. Keep the number that supports it and the one uncertainty that could change it. Cut the introduction and closing offer.</p>
      <!--widget-begin--><div class="lab-actions"><button type="button" class="lab-btn" id="word-copy">Copy short rule</button><span role="status" id="word-copied"></span></div><!--widget-end-->
    </div>
    <p>Adapt this rule to your task. The archived checklist included other rules about accuracy, structure and tone. We haven’t tested this shorter wording on its own.</p>
    <h2 id="strict-count">Why the cutoff matters</h2>
    <p>On November 26, 2026, five model versions answered the same ten technical questions under four prompt conditions. Counting the words again gives two useful answers. The first column enforces a hard publishing limit. The second allows five extra words, as the original study did.</p>
    <div class="lab-table"><table><thead><tr><th scope="col">Instructions</th><th scope="col">≤100 words</th><th scope="col">≤105 words</th></tr></thead><tbody>
      ${strict.map((r,i)=>`<tr><th scope="row">${labels[i]}</th><td>${r.fits}/${r.n}</td><td>${tolerant[i].fits}/${tolerant[i].n}</td></tr>`).join('')}
    </tbody></table></div>
    <p>Only the checklist and the structured rules asked for a numerical limit. The other two rows show how long answers happened to be. The checklist said “under 100” with an exception for exhaustive code. Our strict column counts up to and including 100. No checklist answer landed at exactly 100.</p>
    <p>Among the checklist replies, one from Qwen 4 Max had 104 words and one from Claude Opus 5.5 had 105. Both passed the task check. Across all conditions, two replies under 100 words failed the check because they gave a risky command for changing shared project history.</p>
    <h2 id="near-miss">A real answer that ran five words over</h2>
    <p>Claude Opus 5.5 was asked whether a PostgreSQL index always skips missing values. Its opening sentence challenges the premise. The explanation and code pushed it over the limit.</p>
    <details><summary>Read the archived 105-word reply</summary><pre id="word-example">${esc(example.reply)}</pre></details>
    <p>For a shorter version, keep the correction and the reason a database might still scan the table. Drop the sample command unless the reader asks for it. We reproduced this reply to illustrate the count. Verify any database advice separately.</p>
    <h2 id="method">What counts as a word?</h2>
    <p>The counter matches the study’s word rule. A sequence of letters, numbers or underscores counts as one word. A straight apostrophe can join two parts. A curly apostrophe or hyphen splits them. Code and headings count. Continuous text without spaces can be undercounted in some languages.</p>
    <p>The optional phrase check ignores capitalization and extra spaces. It looks for the whole phrase, so “May 3” won’t match “May 31”. It can miss paraphrases, and finding a date cannot tell you whether it’s correct.</p>
    <p>Length is counted by software. For the separate task check, automated judges applied a scoring guide for each question. A pass says the reply met that specific requirement. It cannot establish that every fact was right. There was one reply per question and setting, and several instructions changed together. A different app or another run can give different results.</p>`,
  sources:[
    {label:'Cross-model prompt portability study',href:'/research/ai-cross-model-prompt-portability'},
    {label:'200 replies and task scores (JSON)',href:raw}
  ],
  related:[
    {label:'Check your instruction field’s character limit',href:'/guides/ai-custom-instructions-character-limits'},
    {label:'Compare real replies without seeing the prompt',href:'/tools/instruction-test-bench#compare'},
    {label:'Make Claude more direct',href:'/guides/make-claude-more-direct'}
  ]
};
