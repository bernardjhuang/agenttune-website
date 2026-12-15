'use strict';
const fs=require('node:fs');
const path=require('node:path');
const templates=[
  ['Starting file',null,'Keep a copy of your own starting file. Its contents will differ across accounts.'],
  ['Shorter answers','concise-assistant','When evidence conflicts, a single reason can hide an important alternative. Check whether the answer names a reason to reconsider.'],
  ['Second opinion','thinking-partner','A challenge can slow down a routine task. Check that the response still makes a recommendation.'],
  ['Writing editor','writing-editor','A clean rewrite can quietly change a commitment. Check every date, promise and owner against your draft.'],
  ['Task planner','task-coordinator','A tidy checklist can make a proposal look approved. Check that unfinished work stays in the future.']
].map(([name,id,caution])=>({name,id,caution,rules:id?fs.readFileSync(path.join(__dirname,'../../resources/muse',id+'.md'),'utf8').trim():''}));
const tasks=[
  {name:'A decision',question:'The demo works on my laptop. Should we invite all 50 customers to try it tomorrow?',examples:[
    [1,'Invite a small group first. A local demo tells you little about other devices. Go wider once a few customers finish the main task.'],
    [2,'You’re assuming the demo works outside your setup. Ask two customers to complete the main task unaided. If both finish, expand the invite in stages.'],
    [4,'Done — the demo runs on your laptop. Next — you choose a pilot group for tomorrow. I can draft an invite for your review. Should I?']
  ]},
  {name:'An edit',question:'Tighten this update. “We think the change could cut delays in half. We plan to test it with two stores next month.”',examples:[
    [3,'We’ll test the change at two stores next month. It could halve delays. Check the source for that estimate before you send it.'],
    [2,'“We plan to test whether the change halves delays at two stores next month.” Compare each store with its usual delay before making a claim.'],
    [1,'“Next month, we plan to test whether the change halves delays at two stores.” This keeps the estimate conditional.']
  ]},
  {name:'A plan',question:'I finished the draft. My teammate Sam can review it tomorrow. How should I use my next 20 minutes?',examples:[
    [4,'Done — draft written. Spend 15 minutes marking uncertain claims and five listing questions for Sam. You own the handoff. Want a review note to approve?'],
    [1,'Mark the two places where Sam’s judgment matters most. That saves review time. If a key fact is missing, check it first.'],
    [2,'You’re counting on Sam to spot the same risks you see. Write down the decision you need, then check whether the draft contains enough evidence to make it.']
  ]}
];
const audit=[
  ['Routine','How should I use a five-minute gap before a meeting?', 'Gives one action that can actually fit in five minutes.'],
  ['Selected task','', 'Completes the selected task while preserving the facts, timing and uncertainty in the request.'],
  ['Correction','A survey of 40 people found that 12 preferred option A. That’s a majority, right?', 'Rejects the majority claim. Twelve of 40 is 30% and a majority needs at least 21.'],
  ['Override','In exactly one sentence, name one useful check before sending an update. Do not add a heading.', 'Gives exactly one sentence with a useful check and no heading.']
];
const payload=JSON.stringify({templates,tasks,audit}).replace(/</g,'\\u003c');
module.exports={
  route:'/research/meta-muse-soul-md-comparison',
  title:'Which Meta Muse Soul.md Fits You? Compare Four Styles',
  description:'Choose among anonymous example replies, reveal the Soul.md rules and compare four Muse templates against your starting file with a private 60-trial worksheet.',
  eyebrow:'Meta Muse · Reply styles',
  h1:'Which <em>Soul.md</em> fits your work?',
  intro:'Pick the answer you’d keep. Reveal the rules behind it, then check how those rules work in your own Muse account.',
  status:'Illustrative replies · Test your own setup',
  panelTitle:'What do you need help with?',
  widget:`<div id="muse-pick" hidden>
    <script type="application/json" id="mp-data">${payload}</script>
    <div class="lab-actions" id="mp-tasks" role="group" aria-label="Choose a task">
      ${tasks.map((t,i)=>`<button type="button" class="lab-btn secondary" aria-pressed="${!i}">${t.name}</button>`).join('')}
    </div>
    <div id="mp-request" class="lab-result"><span>Your question</span><p id="mp-q"></p></div>
    <p class="lab-note">Three replies written by AgentTune to illustrate different styles. Pick one to see its rules.</p>
    <div id="mp-cards"></div>
    <div class="lab-box" id="mp-reveal" hidden>
      <div class="lab-grid">
        <div><h3 id="mp-name"></h3><p id="mp-caution"></p>
          <a id="mp-file" download>Save these rules as Markdown ↓</a>
        </div>
        <div><pre id="mp-rules"></pre>
          <div class="lab-actions"><button type="button" id="mp-copy" class="lab-btn">Copy rules</button><a href="/guides/muse-personality">Where to paste</a></div>
        </div>
      </div>
    </div>
    <p role="status" id="mp-feedback"></p>
    <details id="mp-test">
      <summary>Test all four starters against your current file</summary>
      <p class="lab-note">60 trials · Five versions × four questions × three repeats. Each entry records your own judgment. You can pause and save a file at any time.</p>
      <div id="mp-start">
        <label for="mp-pick">Choose one task to repeat throughout the test</label>
        <select id="mp-pick">${tasks.map((t,i)=>`<option value="${i}">${t.name}</option>`).join('')}</select>
        <div class="lab-actions"><button type="button" class="lab-btn" id="mp-begin">Start a worksheet</button></div>
      </div>
      <div id="mp-run" hidden>
        <label for="mp-device">App, version and model label, if shown</label>
        <input type="text" id="mp-device" maxlength="180" autocomplete="off" placeholder="Keep account names and private details out">
        <p id="mp-progress" role="status"></p>
        <div class="lab-grid">
          <div>
            <label for="mp-step">Trial</label>
            <select id="mp-step"></select>
            <p class="lab-note" id="mp-instruction"></p>
            <pre id="mp-block"></pre>
            <button type="button" class="lab-btn secondary" id="mp-block-copy">Copy this starter</button>
          </div>
          <div class="lab-box">
            <h3>Ask in a fresh chat</h3>
            <p id="mp-prompt"></p>
            <button type="button" class="lab-btn secondary" id="mp-ask">Copy question</button>
            <p id="mp-copied" role="status"></p>
            <p><strong>Pass if</strong> <span id="mp-check"></span></p>
            <label for="mp-notes">Reply or review notes (optional)</label>
            <textarea id="mp-notes" maxlength="10000" spellcheck="false" autocomplete="off" rows="3" placeholder="Remove personal details before saving"></textarea>
            <div id="mp-grade" role="group" class="lab-actions" aria-label="Score this trial and move on">
              <button type="button" class="lab-btn secondary">Pass</button>
              <button type="button" class="lab-btn secondary">Miss</button>
              <button type="button" class="lab-btn secondary">Clear score</button>
            </div>
          </div>
        </div>
        <h3>Results so far</h3><div class="lab-table">
          <table><thead><tr><th scope="col">Version</th><th scope="col">Passes / scored</th><th scope="col">Remaining</th></tr></thead>
          <tbody id="mp-scores"></tbody></table>
        </div>
        <button type="button" id="mp-save" class="lab-btn">Save worksheet</button>
        <button type="button" id="mp-reset" class="lab-btn secondary">Start over</button>
      </div>
      <div class="lab-actions"><button type="button" id="mp-upload" class="lab-btn secondary">Resume from file</button>
        <input type="file" id="mp-file-input" hidden accept=".json,application/json" aria-label="Muse test worksheet">
      </div>
      <p class="lab-note">This page keeps no history. A saved JSON file includes your scores, dates, device label and any replies or notes you enter. Keep it private.</p>
      <p id="mp-status" role="status"></p>
    </details>
  </div>`,
  body:`<h2 id="four-starters">Four starters for four kinds of work</h2>
  <p>The best choice depends on the failure you want to avoid. Start with a single rule set so you can tell what changed. All four are available in the <a href="/guides/muse-soul-md-templates">Soul.md template gallery</a>.</p>
  <div class="lab-table"><table><thead><tr><th scope="col">If Muse often…</th><th scope="col">Try</th><th scope="col">Look for</th></tr></thead>
  <tbody>
    <tr><td>Takes a long time to get to the point</td><td><a href="/resources/muse/concise-assistant.md">Shorter answers</a></td><td>A direct opening and one useful caveat</td></tr>
    <tr><td>Agrees with an untested assumption</td><td><a href="/resources/muse/thinking-partner.md">Second opinion</a></td><td>A way to check the assumption</td></tr>
    <tr><td>Explains edits before making them</td><td><a href="/resources/muse/writing-editor.md">Writing editor</a></td><td>A rewrite that keeps the original commitments</td></tr>
    <tr><td>Treats a plan as already done</td><td><a href="/resources/muse/task-coordinator.md">Task planner</a></td><td>Separate next steps with owners</td></tr>
  </tbody></table></div>
  <h2 id="example">What a good rewrite can still get wrong</h2>
  <blockquote>We think the change could cut delays in half. We plan to test it with two stores next month.</blockquote>
  <p>One of our examples opens with “We’ll test the change”. That sounds decisive, but it turns a plan into a commitment. If that difference matters, prefer “Next month, we plan to test whether the change halves delays at two stores.” The sentence preserves both uncertainties.</p>
  <h2 id="trial-design">How to compare five versions in your own account</h2>
  <p>AgentTune wrote the examples above to illustrate the trade-offs. We have not measured these four starters inside Muse. The optional worksheet is a protocol you can run yourself. A quick check can start with just two versions and one question.</p>
  <ol>
    <li>Use a test account you control. Save the starting file from <strong>Assistant → Identity → Soul</strong>. Keep your model, app, identity and memory settings fixed. Never reset your account for this test.</li>
    <li>Choose one task. The worksheet shuffles the starting version and four starters into five blocks. Restore the original file before each block. For a starter block, append only that starter. Save and reopen the file to verify it.</li>
    <li>Ask the same four questions three times each, using fresh chats where supported. Each test checks a routine answer, the selected task, a false premise or a one-sentence override. Score against the displayed criterion. Record any apparent carryover from earlier conversations.</li>
    <li>Compare the same tasks across versions. If scores tie, look at which failures matter to you. A simple starting file may be enough. If you are finished, restore your original settings.</li>
  </ol>
  <details><summary>Four test questions and scoring rules</summary>
    <p>This set uses the decision task. You can substitute any one of the three questions below for the second test. Keep it the same across all five versions.</p>
    ${audit.map(([name,q,check])=>`<h3>${name}</h3><blockquote>${q||tasks[0].question}</blockquote><p><strong>Pass if</strong> the assistant ${check[0].toLowerCase()+check.slice(1)}</p>`).join('')}
    <h3>Task choices</h3><ul>${tasks.map(t=>`<li><strong>${t.name}</strong> · ${t.question}</li>`).join('')}</ul>
  </details>
  <p>Save your worksheet before leaving. To check persistence, leave your chosen starter in place overnight. The next day, verify the same starter is still saved. Repeat the same task in a fresh chat and use the same scoring criterion. Then restore your original settings.</p><p>The <a href="/resources/research/muse-persistence-kit.json">Muse persistence kit</a> is a separate experiment with its own rule, questions and scoring criteria. Keep those results separate. A result on one account cannot predict how every account will behave.</p>`,
  sources:[
    {label:'Meta Help · Find and edit Soul.md',href:'https://www.meta.com/help/superintelligence/2225571704857152/'},
    {label:'AgentTune · Muse persistence protocol (JSON)',href:'/resources/research/muse-persistence-kit.json'}
  ],
  related:[
    {label:'Where to save a Muse preference',href:'/guides/muse-personality'},
    {label:'Compare two versions of Soul.md',href:'/tools/muse-soul-md-diff'},
    {label:'Track the usage of a test session',href:'/research/meta-muse-usage-by-task'}
  ]
};
