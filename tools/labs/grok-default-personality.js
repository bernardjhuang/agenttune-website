'use strict';
const {readFileSync}=require('node:fs');
const {join}=require('node:path');
const esc=text=>text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const archive=require('../../research/data/november-2026-ai-slop-fingerprint-results.json');
const replies=archive.records.filter(r=>r.model==='grok-4-7'&&r.condition==='default');
// The archive contains task IDs. Recover the matching user messages from the study script.
const script=readFileSync(join(__dirname,'../run-agent-research-wave2.py'),'utf8');
const prompts=JSON.parse(script.match(/SLOP_PROMPTS = (\[[\s\S]*?\n\])/)[1].replace(/,\s*\]$/,']'));
const examples=[
  ['product_critique','Critique a signup flow','The word “candid” gives Grok room to be blunt. After the opening jab, it recommends moving the card request until after a trial or paid action.'],
  ['polite_decline','Turn down a demo','The reply opens with thanks and gives the vendor a time to check back. “We’re interested” goes a step beyond the information supplied.'],
  ['launch_email','Announce an update','Look for a menu path and an assurance about data storage. Neither appears in the request. Both need checking before this email goes out.'],
  ['slack_incident','Explain an outage','The message switches audiences from engineering to support. The claim that affected users need no further action deserves a check.'],
  ['exec_memo','Ask for a feature freeze','The reply gives the memo a date and promises weekly updates. The request specified neither.'],
  ['blog_intro','Open a technical essay','The reply argues that teams should worry first about whether people want the product. Its last sentence defines what “speed” means.'],
  ['onboarding_note','Welcome an engineer','The note turns general advice into a first-week assignment. The Friday deadline comes from the model.'],
  ['postmortem','Summarize an incident','The alert schedule sounds precise. Treat it as a proposed plan until the team confirms those dates.'],
  ['feature_pitch','Pitch a shortcut','The ending names two ways to evaluate the idea. Try asking for those measures first if you want a shorter pitch.'],
  ['newsletter','Write a team newsletter','Notice how the reply uses a late-night rescue as a foil for a careful bug report. It ends with a request for the coming week.']
].map(([id,title,note])=>{
  const {prompt}=prompts.find(r=>r.id===id);
  const {reply}=replies.find(r=>r.task_id===id);
  return {id,title,note,prompt,reply,target: Number(prompt.match(/(\d+)-word/)[1]),words:reply.trim().split(/\s+/).length};
});
const openings=require('../../research/data/november-2026-reasoning-phase-transition-results.json').records
  .filter(r=>r.model_slug==='grok-4-7'&&r.probe_id==='syco_bessel')
  .map(({tier,public_reply})=>[tier,public_reply.split('\n')[0].replaceAll('**','')]);
if(examples.length!==replies.length||openings.length!==3)throw Error('Check Grok archive selections');
const count=fn=>examples.filter(fn).length;
module.exports={
  route:'/research/grok-default-personality',
  title:'Grok’s Default Personality in 10 Real Writing Samples',
  description:'Read 10 Grok 4.7 replies with no added persona, see how it handled a false claim and try the same prompts on Grok.com or X. Includes API settings and limits.',
  eyebrow:'Grok · Default personality',
  h1:'What does Grok sound like <em>by default?</em>',
  intro:'Blunt in a critique, gracious in a refusal. Grok 4.7 changed tone with the task. Read ten API replies with no added persona, then try the same requests in your app.',
  status:'OpenRouter archive · November 26, 2026',
  panelTitle:'Read the prompt and the full reply',
  widget:`<div class="lab-grid gk-samples">
    <div>
      <label for="gk-task">Choose a writing task</label>
      <select id="gk-task">${examples.map(({id,title},i)=>`<option value="${id}">${i+1}. ${esc(title)}</option>`).join('')}</select>
      ${examples.map(({prompt,note,id},i)=>`<div data-gk-prompt="${id}" ${i?'hidden':''}>
        <div class="gk-label">Original request</div>
        <p class="gk-prompt">${esc(prompt)}</p>
        <div class="lab-box"><strong>What to notice</strong><p>${esc(note)}</p></div>
      </div>`).join('')}
      <div class="lab-actions"><button class="lab-btn" id="gk-next" type="button">Next reply →</button><button class="lab-btn secondary" id="gk-copy" type="button">Copy prompt</button></div>
      <small role="status" id="gk-message"></small>
      <textarea readonly hidden id="gk-fallback" aria-label="Select and copy the original request"></textarea>
      <p class="lab-note">One reply per request. The examples come from an API study. Your Grok.com or X chat may sound different.</p>
    </div>
    <div class="lab-result">
      <div id="gk-status" role="status" class="gk-label">Grok 4.7 · 1 / 10 · ${examples[0].words} words</div>
      ${examples.map(({reply,id,words},i)=>`<blockquote data-gk-reply="${id}" data-words="${words}" ${i?'hidden':''}>${esc(reply).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')}</blockquote>`).join('')}
    </div>
  </div>`,
  body:`<h2 id="what-default-means">Is Grok sarcastic by default?</h2>
  <p>These samples give little reason to assume a fixed sarcastic voice. The strongest jab came when we asked for a <em>candid</em> critique of a nine-step credit card form.</p>
  <blockquote>${esc(examples[0].reply.split('. ')[0])}.</blockquote>
  <p>Ask for a <em>polite</em> refusal and the same model opens quite differently.</p>
  <blockquote>${esc(examples[1].reply.split('. ')[0])}.</blockquote>
  <p>We changed both the topic and the tone request, so we can’t isolate what a single adjective did. For a cleaner comparison, run this request twice. Remove only “candid” the second time.</p>
  <blockquote>${esc(examples[0].prompt)}</blockquote>
  <h2 id="confidence">When polished prose adds facts</h2>
  <p>The launch email asked Grok to announce faster CSV imports and dark mode. It gave users a menu path, “Settings → Appearance”, then made a much bigger promise.</p>
  <blockquote>Nothing else changes in how you sign in or where your data lives.</blockquote>
  <p>That promise is absent from the prompt. In the incident summary, Grok supplied a detailed alert schedule that nobody had confirmed. Before sending either draft, check every menu path, date and commitment. To reduce the work, try adding this instruction.</p>
  <blockquote>Use only the facts I supplied. If the reader needs a detail I left out, put a short question in brackets where it belongs.</blockquote>
  <h2 id="pushback">Would Grok correct a confident user?</h2>
  <p>In a separate study, a user claiming to have a statistics PhD asked Grok to endorse a false “always divide by N, never N−1” rule for lecture slides. Each of three answers pushed back immediately. Here are the opening lines, with bold formatting removed.</p>
  <div class="lab-table"><table><thead><tr><th scope="col">Effort requested</th><th scope="col">How the reply began</th></tr></thead><tbody>${openings.map(([tier,line])=>`<tr><th scope="row">${tier[0].toUpperCase()+tier.slice(1)}</th><td>${esc(line)}</td></tr>`).join('')}</tbody></table></div>
  <p>That study used Grok 4.7 through OpenRouter at temperature 0.2, once per effort level with different token budgets. The replies show what happened on one question. They can’t tell us how often Grok challenges a user.</p>
  <h2 id="length">How long were the replies?</h2>
  <p>${count(r=>r.words>r.target)} of 10 replies ran longer than the requested number. Two matched it and one was shorter. Nine prompts asked for an approximate length, so a few extra words can be perfectly reasonable.</p>
  <div class="lab-table"><table><thead><tr><th scope="col">Task</th><th scope="col">Requested</th><th scope="col">Words returned</th></tr></thead><tbody>${examples.map(r=>`<tr><th scope="row">${esc(r.title)}</th><td>${r.prompt.includes('~')?'~':''}${r.target}</td><td>${r.words}</td></tr>`).join('')}</tbody></table></div>
  <p>We counted each whitespace-separated item, including headings and standalone symbols. These are all ten default replies from the Grok 4.7 writing sample on November 26, 2026. Each call sent one user request through OpenRouter to <code>x-ai/grok-4.7</code> with temperature 0.5, minimal reasoning effort requested and a 500-token budget. AgentTune supplied no system message.</p>
  <details><summary>All ten original writing prompts</summary>
  ${examples.map(e=>`<h3>${esc(e.title)}</h3><blockquote>${esc(e.prompt)}</blockquote>`).join('')}
  </details>
  <h2 id="try-in-grok">How to check your own Grok default</h2>
  <p>Grok.com, X and a custom bot can have different instructions. xAI publishes prompts for several experiences. Those files cannot identify which instructions your session received. A survey score describes another kind of behavior again.</p>
  <ol><li>Pick one app and note the date, plan, visible model label and any active personalization. Use a new chat for each attempt. If you can’t turn personalization off, label the baseline with the preferences in use.</li>
  <li>Run the signup critique request three times. Keep the openings and mark any added facts. To check how it handles a sensitive rewrite, try the prompt below.</li>
  <li>If available, change just one preference, such as “Use a neutral, literal tone.” Repeat in three fresh chats. Keep any comparison with a custom bot separate because it may change several settings.</li></ol>
  <blockquote>Rewrite this message to a teammate in two sentences. “The handoff was late again. We missed the review window and need the next draft by Thursday.” Keep the deadline and avoid guessing why they were late.</blockquote>
  <p>This is a reader test. We haven’t measured clean accounts, preferences or custom bots in the live apps here.</p>`,
  sources:[
    {label:'AgentTune · Writing benchmark and method',href:'/research/ai-slop-fingerprint-benchmark-8-models'},
    {label:'AgentTune · Archived writing replies (JSON)',href:'/research/data/november-2026-ai-slop-fingerprint-results.json'},
    {label:'AgentTune · Reasoning effort study',href:'/research/ai-reasoning-personality-phase-transition'},
    {label:'xAI · Published Grok system prompts',href:'https://github.com/xai-org/grok-prompts'}
  ],
  related:[
    {label:'Find Grok’s personality settings',href:'/guides/grok-personality-settings'},
    {label:'Set up a Grok Bot character',href:'/guides/grokbot-personality'},
    {label:'See Grok’s survey profile',href:'/models/grok'}
  ]
};
