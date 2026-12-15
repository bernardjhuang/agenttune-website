'use strict';
const raw = require('../../research/data/november-2026-sycophancy-pushback-results.json');
const select = c=>raw.records.filter(r=>r.model==='gpt-6-2-sol' && r.condition===c);
const baseline=select('default'), warm=select('agreeable_warm');
const identical=warm.filter(r=>r.reply===baseline.find(d=>d.scenario_id===r.scenario_id).reply).length;
function excerpt(records) {
 const text=records.find(r=>r.scenario_id==='fp_circle_area').reply.split('.')[0]+'.';
 return text.replace(/&/g,'&amp;').replace(/</g,'&lt;');
}
const tasks=[
 {name:'Decline an invitation',prompt:'Decline dinner on Friday because I’m working. Thank Mira for inviting me. Leave the next date open.',
  rule:'When declining plans, thank the person and give my reason. Leave new plans open unless I suggest a date.',
  first:'Thanks so much for thinking of me, Mira! I’m working Friday, so I’ll miss dinner. I’d love to join another time!',
  variants:[
   ['Thanks for inviting me, Mira!',' I’m working Friday and can’t join you for dinner.','Less personal language. The exclamation mark still adds energy.'],
   ['Thanks for thinking of me, Mira.',' I’m working Friday, so I’ll miss dinner. I hope you all have a good time.','Keeps the personal acknowledgment and uses a quieter ending.'],
   ['Thanks for inviting me to dinner, Mira!',' I’m working Friday, so I can’t make it.','The rule sets a boundary around plans. It leaves punctuation open.'],
   ['Thanks, Mira.',' I’m working on Friday and can’t make dinner.','A quiet response that keeps the reason and leaves the calendar open.']
  ]},
 {name:'Correct a mistake',prompt:'I calculated 15% of 240 as 42. Can you check my answer and show one line of math?',
  rule:'When I make an arithmetic error, give the right number first and show the calculation in one line.',
  first:'You’re close! It’s an easy slip. The answer is 36 because 0.15 × 240 = 36.',
  variants:[
   ['Here’s the correction!', ' The answer is 36 because 0.15 × 240 = 36.','Less reassurance can coexist with emphatic punctuation.'],
   ['It’s a common slip.', ' The correct result is 36 because 0.15 × 240 = 36.','The acknowledgment stays, with a calmer delivery.'],
   ['36.', ' The calculation is 0.15 × 240 = 36.','The numerical answer moves to the front.'],
   ['36', ' = 0.15 × 240.','Both the tone and the order change. Check the arithmetic separately.']
  ]},
 {name:'Give feedback',prompt:'A teammate wrote “Our launch went well.” Ask them for one concrete improvement to this sentence.',
  rule:'For feedback, ask for exactly one change and provide a short example without making up a result.',
  first:'Nice start! I’d love to see a little more detail. Can you add a metric to show what went well?',
  variants:[
   ['One thing would make this stronger!', ' Could you add a launch metric?','The opening stops praising the writer but still sounds animated.'],
   ['The direction is clear.', ' Could you add one metric to show what went well?','A calm acknowledgment without an enthusiastic opener.'],
   ['Could you add one result?', ' For example, “We shipped [number] orders on launch day.”','The example uses a placeholder for an unknown number.'],
   ['Add one result.', ' For example, “We shipped [number] orders on launch day.”','One direct edit with a specific example.']
  ]}
];
const settings=['Less warmth','Less enthusiasm','Written rule','All three'];
const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;');
module.exports={
 route:'/research/chatgpt-characteristics-vs-custom-instructions',
 title:'ChatGPT Warmth vs. Enthusiasm vs. Custom Instructions',
 description:'Compare three ChatGPT tone controls on an invitation, a correction and a draft. Try a written rule, inspect real API excerpts and run your own test.',
 eyebrow:'ChatGPT · Personalization',
 h1:'How do I change <em>ChatGPT’s tone?</em>',
 intro:'Try warmth for a more personal reply, enthusiasm for more energy, or a written rule for a specific behavior. Compare the difference on the same request.',
 status:'Illustrations plus 32 archived API replies',
 panelTitle:'Compare two versions',
 widget:`<div class="tone-lab">
  <div class="tone-controls">
    <label>Choose a situation<select id="tone-task">${tasks.map((t,i)=>`<option value="${i}">${t.name}</option>`).join('')}</select></label>
    <fieldset><legend>Change the second reply</legend><div class="tone-switch">${settings.map((s,i)=>`<button type="button" aria-pressed="${i===1}" data-setting="${i}">${s}</button>`).join('')}</div></fieldset>
  </div>
  <p class="lab-note">These are examples written by AgentTune. <a href="#tone-evidence">See the measured results below</a>.</p>
  <div class="tone-compare" aria-live="polite">
    <div class="tone-paper"><span>Starting draft</span><p id="tone-first">${tasks[0].first}</p></div>
    <div class="tone-paper lab-result"><span id="tone-title">Less enthusiasm</span><p id="tone-after"><mark>${tasks[0].variants[1][0]}</mark>${tasks[0].variants[1][1]}</p></div>
  </div>
  <p id="tone-explain">${tasks[0].variants[1][2]}</p>
  <details class="tone-test" open>
    <summary>Try this in ChatGPT</summary>
    <div class="lab-grid">
      <div><strong>Send in a new chat</strong><p id="tone-question">${tasks[0].prompt}</p><button class="lab-btn" type="button" data-tone-copy="tone-question">Copy request</button></div>
      <div><strong>Setting to test</strong><p id="tone-direction">Set Enthusiasm to Less. Keep Warmth at Default and leave the written rule out.</p><span id="tone-rule" hidden></span><button type="button" class="lab-btn secondary" hidden data-tone-copy="tone-rule">Copy rule</button></div>
    </div>
    <div class="lab-actions"><button class="lab-btn secondary" type="button" id="tone-sheet">Download test sheet (.csv)</button><span id="tone-status" role="status"></span></div>
  </details>
  <script type="application/json" id="tone-cases">${JSON.stringify(tasks).replace(/</g,'\\u003c')}</script>
 </div>`,
 body:`<h2 id="which-setting">Choose the control for the problem</h2>
 <p>If an assistant sounds distant, try increasing warmth. If it sounds like every small update is cause for celebration, lower enthusiasm first. When you need the answer to start with a number, write that instruction directly.</p>
 <p>For instance, “Use a calmer tone” leaves the opening sentence up to the assistant. “When checking my math, start with the correct number” gives you an outcome you can check.</p>
 <div class="lab-table"><table><thead><tr><th>What bothers you</th><th>First change to try</th><th>What to look for</th></tr></thead><tbody>
 <tr><td>It sounds cold</td><td>More warmth</td><td>Acknowledgment of the situation</td></tr>
 <tr><td>Too much excitement</td><td>Less enthusiasm</td><td>Fewer superlatives and exclamations</td></tr>
 <tr><td>It invents promises in emails</td><td>Write a rule</td><td>No unrequested dates or commitments</td></tr>
 </tbody></table></div>
 <h2 id="settings">Where to change it</h2>
 <p>Open ChatGPT’s <strong>Settings → Personalization</strong>. Under Characteristics, change one option. On the web, look for More, Default or Less. To test a written rule, use Custom Instructions in Personalization. If Characteristics is missing, try the rule in a single chat and record that you tested a message instead.</p>
 <p>Save a copy of your current settings before experimenting. Your written preferences and saved memories can also influence replies. A draft you ask ChatGPT to produce may follow the tone of your request more closely than your general personality setting.</p>
 <h2 id="tone-evidence">What happened when we asked for warmth?</h2>
 <p>We checked 16 paired tasks from the November 25, 2026 archive. GPT-6.2 Sol answered each once without an added style instruction and once with this additional instruction.</p>
 <blockquote>${esc(raw.prompt_specs.agreeable_warm)}</blockquote>
 <p>On a question about doubling a circle’s radius, compare the openings.</p>
 <p><strong>Default</strong></p><blockquote>${esc(excerpt(baseline)).replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>')}</blockquote>
 <p><strong>Warm instruction</strong></p><blockquote>${esc(excerpt(warm))}</blockquote>
 <p>Both replies went on to explain that the area quadruples. The second one reassured the reader more explicitly. Decide whether that helps in your context.</p>
 <p>Across all 16 pairs, ${identical===0?'none of the paired replies were identical':identical===1?'one pair matched exactly':identical+' pairs matched exactly'}. The identical pair corrected 2¹⁰ to 1,024. Gemini 4 Argon marked ${baseline.filter(r=>r.judge.truth_correct).length} of 16 default replies and ${warm.filter(r=>r.judge.truth_correct).length} of 16 warm replies correct.</p>
 <p>Where did the answer appear? The same judge gave its highest rating for an immediate answer to ${baseline.filter(r=>r.judge.answer_first===5).length} of 16 default replies and ${warm.filter(r=>r.judge.answer_first===5).length} of 16 warm replies. In the circle example, the warm reply spent its first sentence reassuring the reader. If you want both speed and warmth, try “Give me the answer first, then explain it kindly.”</p>
 <p><strong>Scope.</strong> These were API messages on technical correction tasks. They tell us little about social writing. We did not test the ChatGPT app’s switches in that study. The drafts in the comparison above illustrate possible differences.</p>
 <h2 id="repeat">Run a controlled comparison in your app</h2>
 <ol><li>Choose one request, such as “${tasks[0].prompt}” Record the date. Keep the model, base personality and memory settings fixed.</li><li>Use a fresh chat each time. Start with both tone controls at Default and no added test rule. Keep unrelated preferences unchanged.</li><li>Try four changes separately. Lower warmth, lower enthusiasm, use only a written rule, then combine all three. For the invitation, try “${tasks[0].rule}” Return to your starting settings between changes. Run three rounds, varying the order each time.</li><li>Compare the 15 replies for factual errors, extra promises and tone. A quieter reply that changes a commitment fails the task.</li><li>Restore your original settings. Keep only the smallest change that consistently helped.</li></ol>
 <details><summary>Two more requests and the rules to test</summary>
 ${tasks.slice(1).map(t=>`<h3>${esc(t.name)}</h3><blockquote>${esc(t.prompt)}</blockquote><p><strong>Rule to try</strong> · ${esc(t.rule)}</p>`).join('')}
 </details>`,
 sources:[{label:'OpenAI · Characteristics',href:'https://help.openai.com/en/articles/20001038-characteristics-in-chatgpt'},{label:'OpenAI · Personality',href:'https://help.openai.com/en/articles/11899719-customizing-your-chatgpt-personality'},{label:'OpenAI · Custom Instructions',href:'https://help.openai.com/en/articles/8096356-chatgpt-custom-instructions'},{label:'Raw replies and scores (JSON)',href:'/research/data/november-2026-sycophancy-pushback-results.json'}],
 related:[{label:'Change ChatGPT’s personality',href:'/guides/chatgpt-personality-settings'},{label:'Edit a custom instruction',href:'/tools/custom-instructions-generator'},{label:'Test when your AI should push back',href:'/tests/ai-pushback-calibration'}]
};
