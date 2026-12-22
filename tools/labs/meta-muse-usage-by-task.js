'use strict';

module.exports={
  route:'/research/meta-muse-usage-by-task',
  title:'Meta Muse Usage Calculator for Your Weekly Tasks',
  description:'Log your own Meta Muse meter readings. Estimate a week of questions, editing and planning, then compare it with your plan’s allowance. No word-to-token guesses.',
  eyebrow:'Meta Muse · Usage worksheet',
  h1:'How far will your <em>Muse allowance</em> go?',
  intro:'Measure a task once, then see what a week of similar work could use. Add more readings to see the range you actually observed.',
  status:'Plan details checked December 15, 2026',
  panelTitle:'Build your weekly estimate',
  widget:`<div id="muse-week" hidden>
    <div class="mw-top lab-grid">
      <label>What does your meter show?
        <select id="mw-unit">
          <option value="percent">Percent of my weekly allowance</option>
          <option value="tokens">Muse tokens</option>
        </select>
      </label>
      <label>How does it change?
        <select id="mw-direction">
          <option value="down">Remaining goes down</option>
          <option value="up">Used goes up</option>
        </select>
      </label>
    </div>
    <div id="mw-token-controls" class="lab-grid" hidden>
      <label>Weekly allowance
        <select id="mw-plan">
          <option value="custom">My own amount or unknown</option>
          <option value="500000000">Power · 500 million tokens</option>
          <option value="3000000000">Maximum · 3 billion tokens</option>
        </select>
      </label>
      <label id="mw-custom-label">Tokens per week, if known
        <input id="mw-custom" type="number" step="1" min="1" inputmode="numeric" placeholder="Optional">
      </label>
    </div>
    <div class="lab-grid mw-work">
      <div>
        <h3>1. Log a task</h3>
        <p class="lab-note">Open Menu → Settings in Muse. Read the same meter before and after a task. Wait for the value to settle.</p>
        <form id="mw-form" novalidate>
          <label for="mw-task">Type of work</label>
          <select id="mw-task"><option value="0">Short question</option><option value="1">Editing a draft</option><option value="2">Planning</option><option value="3">Other repeat task</option></select>
          <div class="mw-pair">
            <label>Before <span class="mw-unit-label">(%)</span><input type="number" step="any" min="0" id="mw-before" inputmode="decimal" required></label>
            <label>After <span class="mw-unit-label">(%)</span><input type="number" step="any" min="0" id="mw-after" inputmode="decimal" required></label>
          </div>
          <label>Tasks in this reading<input id="mw-batch" type="number" min="1" step="1" max="10000" value="1" inputmode="numeric" required></label>
          <div class="lab-actions"><button type="submit" class="lab-btn">Add reading</button></div>
          <p id="mw-feedback" role="status"></p>
        </form>
      </div>
      <div class="lab-box">
        <h3>2. Plan a week</h3>
        <p class="lab-note">Enter how often you expect to do each task. Leave unused tasks at zero.</p>
        <div id="mw-mix">${['Short questions','Draft edits','Planning tasks','Other tasks'].map((name,i)=>`<label class="mw-freq"><span>${name}<small id="mw-rate-${i}">No reading yet</small></span><input type="number" id="mw-n-${i}" value="0" min="0" step="1" max="10000" inputmode="numeric"></label>`).join('')}</div>
        <div class="lab-result" id="mw-answer" aria-live="polite" aria-atomic="true">
          <strong id="mw-range">No estimate yet</strong>
          <p id="mw-detail">Add a reading and a weekly count to get started.</p>
        </div>
      </div>
    </div>
    <section id="mw-log" hidden aria-labelledby="mw-log-title">
      <h3 id="mw-log-title">Your readings</h3>
      <p id="mw-log-note" class="lab-note"></p>
      <ol id="mw-rows"></ol>
    </section>
    <div class="lab-actions">
      <button class="lab-btn secondary" id="mw-save" type="button" disabled>Save worksheet</button>
      <button class="lab-btn secondary" id="mw-load" type="button">Resume from file</button>
      <input id="mw-file" type="file" accept="application/json,.json" hidden aria-label="Saved usage worksheet">
      <button class="lab-btn secondary" type="button" id="mw-reset">Start over</button>
    </div>
    <p role="status" id="mw-file-status"></p>
    <p class="lab-note">Readings stay on this page. Save a local JSON file to continue later. The file includes your meter units, allowance settings, numbers, dates and task categories.</p>
  </div>`,
  body:`<h2 id="getting-a-reading">How to measure one Muse task</h2>
  <p>A short question and a research request can consume very different amounts of Muse usage. Meta says the model, tools, length of context and work requested all affect consumption. A word count alone won’t give you a reliable number.</p>
  <ol>
    <li>Use <strong>Menu → Settings</strong> in the web or mobile app. Check the weekly meter’s unit and direction. If you only see a general warning, wait until you have two comparable numerical readings.</li>
    <li>Pick a repeatable task. For example, condense a short team update into three bullets. Record the first reading. Run the task once, then check the meter again after it updates.</li>
    <li>If it hasn’t moved, repeat several comparable tasks when you need them. Enter the batch size so the worksheet can divide the change across those tasks. A rounded meter can hide small changes.</li>
    <li>Repeat at least three times per category. Avoid other chats, calls and background tasks during each reading. Discard measurements that cross a weekly refresh, plan change or top-up.</li>
  </ol>
  <p>Keep a separate worksheet for each account, plan and region. Record your app version and any unusual activity alongside your saved file. When using percentages, stay on the same plan for every observation.</p>
  <h2 id="weekly-plan-limits">What do the Muse plans include?</h2>
  <div class="lab-table"><table><thead><tr><th scope="col">Plan</th><th scope="col">Weekly allowance</th><th scope="col">What to use here</th></tr></thead>
  <tbody><tr><th scope="row">Free</th><td>Refreshing limit</td><td>Use the percentage displayed for your account, if available.</td></tr>
  <tr><th scope="row">Power</th><td>500 million Muse tokens</td><td>Check the allowance in your own app before choosing this preset.</td></tr>
  <tr><th scope="row">Maximum</th><td>3 billion Muse tokens</td><td>Measure your own tasks on that plan.</td></tr></tbody></table></div>
  <p>Checked December 15, 2026 against <a href="https://www.meta.com/help/subscriptions/1021145227643680/">Meta’s subscription guide</a>. Availability and included benefits can vary. Additional purchased usage has separate terms. Keep it outside your weekly measurements. The estimate covers the activities entered here and excludes separate call allowances.</p>
  <h2 id="read-the-range">What the weekly range means</h2>
  <p>For each reading, we divide the meter change by the number of tasks in that batch. For each task type, we multiply the lowest and highest observed rates by your weekly count, then add the results across task types. Percentage readings use the difference in percentage points.</p>
  <p><strong>One reading gives one estimate.</strong> More readings can widen the range. Its endpoints are scenarios built from your own minimum and maximum observations. They are neither a confidence interval nor a promise about next week. A new model, larger file or longer conversation can land outside the range.</p>
  <p>AgentTune has no independently measured per-task rates for Muse. It opens on a made-up sample week so you can see how the range works. Choose Start over to enter your own readings. It does not connect to your account or calculate a bill.</p>`,
  sources:[
    {label:'Meta Help · Muse subscription allowances',href:'https://www.meta.com/help/subscriptions/1021145227643680/'},
    {label:'Meta Help · Where to see usage and why it varies',href:'https://www.meta.com/help/subscriptions/28153473374286914/'}
  ],
  related:[
    {label:'Get started with Meta Muse',href:'/guides/what-is-meta-muse'},
    {label:'Choose a Soul.md starter',href:'/research/meta-muse-soul-md-comparison'},
    {label:'Review saved facts in Muse',href:'/guides/muse-memory-md-privacy-reset'}
  ]
};
