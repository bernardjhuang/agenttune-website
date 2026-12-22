'use strict';
const evidence=require('../../resources/labs/cursor-rule-inspections.json');
const files=[
  ['AGENTS.md','[orchard]','Shared guidance at the project root. The instructions request the fruit name and an orchard tag.'],
  ['.cursor/rules/window.mdc','[window]','An always-on rule. Its frontmatter sets alwaysApply to true. The file name describes its intended use.'],
  ['.cursor/rules/recipe.mdc','[recipe]','A scoped rule with the pattern recipes/*.txt. The inspector can list its path even when no recipe is open.'],
  ['.cursor/rules/terminal.md','[terminal]','A plain Markdown compatibility rule. It has no frontmatter.'],
  ['recipes/AGENTS.md','[basket]','A second instruction file inside recipes. The terminal picked it up when we started there.']
];
const cases=evidence.observations.filter(row=>row.run===1).map(({cwd,trusted,cursor_compat,listed,disabled})=>{
  const state=trusted ? (cursor_compat?'default':'off') : 'untrusted';
  return {state,cwd,count:listed.length-disabled.length,values:files.map(([path])=>!listed.includes(path)?'Absent':disabled.includes(path)?'Disabled':'Listed')};
});
const table=cases.map(c=>`<tr><th scope="row">${c.state==='default'?'Trusted, default':c.state==='off'?'Trusted, Cursor rules off':'Untrusted'}, ${c.cwd==='.'?'root':'recipes/'}</th><td>${c.count}</td><td>${c.values.filter(v=>v==='Disabled').length}</td><td>${c.values.filter(v=>v==='Absent').length}</td></tr>`).join('');
const initial=cases.find(r=>r.state==='default'&&r.cwd==='.');
module.exports={
  route:'/guides/cursor-rules-vs-agents-md-test',
  title:'Cursor Rules vs AGENTS.md in Grok Build: Files Found',
  description:'Explore 18 local checks of Cursor .mdc files and nested AGENTS.md in Grok Build Terminal. Download a tiny test project and verify your own setup.',
  eyebrow:'Developer guide · Cursor rules',
  h1:'Which Cursor rules and AGENTS.md files does <em>Grok Build list?</em>',
  intro:'Grok Build Terminal listed four rule files at the project root and five inside a subfolder. Turning off Cursor rules left their paths visible. The disabled flag made the difference.',
  status:'18 local inspections · Grok Build TUI 2.0.21',
  panelTitle:'Explore the test project',
  widget:`<div class="cr-demo" data-cr-cases='${JSON.stringify(cases)}'>
  <div class="cr-options">
    <label>Start the terminal in<select id="cr-cwd"><option value=".">fruit-check/</option><option value="recipes">fruit-check/recipes/</option></select></label>
    <label>Folder and rule settings<select id="cr-mode"><option value="default">Trusted · Cursor rules on</option><option value="off">Trusted · Cursor rules off</option><option value="untrusted">Untrusted · Cursor rules on</option></select></label>
  </div>
  <div class="cr-frame">
    <div class="cr-list" role="group" aria-label="Choose an instruction file">
      ${files.map(([file,tag,note],i)=>`<button type="button" aria-pressed="${i===2}" data-cr-tag="${tag}" data-cr-note="${note}"><span>${file}</span><span class="cr-flag" data-state="${initial.values[i]}">${initial.values[i]}</span></button>`).join('')}
    </div>
    <div class="lab-result cr-result" aria-live="polite" aria-atomic="true">
      <div id="cr-count">4 of 5 files listed and enabled</div>
      <code id="cr-name">.cursor/rules/recipe.mdc</code>
      <strong id="cr-state">Listed in all three runs</strong>
      <p id="cr-reason">${files[2][2]}</p>
      <span id="cr-token">Test tag · [recipe]</span>
    </div>
  </div>
  <p class="lab-note">“Listed” means the inspector reported the path with no disabled flag. That alone cannot tell you what text the model saw or followed.</p>
  <div class="lab-actions"><a class="lab-btn" href="/resources/labs/cursor-rule-fixture.zip" download>Download test project ↓</a><a href="/resources/labs/cursor-rule-inspections.json">Inspect all 18 records</a></div>
  </div>`,
  body:`<h2 id="choose-the-file">Where should a new rule go?</h2>
  <p>Start with a root <code>AGENTS.md</code> for conventions the whole project shares. Put package-specific conventions in a nested <code>AGENTS.md</code>. Reach for <code>.cursor/rules/*.mdc</code> when you need a file pattern or a rule that can be invoked on demand in the Agents Window.</p>
  <p>For example, a shared rule could require a test summary with every change. A nested file might add a recipe-specific checklist. A scoped rule could apply to <code>recipes/*.txt</code> only when a recipe is in context.</p>
  <h2 id="the-surprise">Why the terminal result surprised us</h2>
  <p>Cursor’s <a href="https://cursor.com/docs/rules">rules documentation</a> now points to Grok Build. Its <a href="https://docs.grok.com/build/agents-window/rules">Agents Window guide</a> describes <code>.mdc</code> project rules. The <a href="https://docs.grok.com/build/features/project-rules">terminal web guide</a> says the compatibility scan skips <code>.mdc</code>. When we checked on December 15, 2026, our installed terminal listed both files.</p>
  <p>The user guide bundled with version 2.0.21, <code>12-project-rules.md</code>, explains the distinction. With Cursor compatibility enabled, the always-on rule supplies its text. A scoped rule can supply just its description, pattern and location so the agent can look it up. Seeing the path to <code>recipe.mdc</code> at the root makes sense even before opening a recipe.</p>
  <h2 id="inspection-results">What the inspector listed</h2>
  <p>We unpacked the seven-file project into its own Git repository on Apple silicon and ran <code>grok inspect --json</code> in clean, isolated home directories. Each setting and starting folder produced the same result on three runs. Counts below are per run, across five instruction files.</p>
  <div class="lab-table"><table><thead><tr><th scope="col">State and folder</th><th scope="col">Listed and enabled</th><th scope="col">Disabled</th><th scope="col">Absent</th></tr></thead><tbody>${table}</tbody></table></div>
  <p>For the disabled condition we set <code>GROK_CURSOR_RULES_ENABLED=false</code> for that process. In all six of those inspections, three disabled entries remained in <code>projectInstructions</code>. In the untrusted condition that list was empty. We normalized the spelling of <code>Agents.md</code> on the case-insensitive filesystem to match the downloaded files.</p>
  <p><strong>Scope.</strong> This measures discovery by Grok Build Terminal 2.0.21, unified build <code>87734434fd21</code>. No model requests were made. We used the documentation for the graphical client. An older Cursor client may behave differently.</p>
  <h2 id="run-the-test">Try the same seven files locally</h2>
  <ol>
    <li>Unzip <a href="/resources/labs/cursor-rule-fixture.zip" download>fruit-check</a> into a separate folder. Inspect the two text files and five rules, including the hidden <code>.cursor</code> directory. There are no install scripts or dependencies.</li>
    <li>Open a terminal inside <code>fruit-check</code>. In this fresh folder, run <code>git init</code> so the client can identify the root. Keep your normal trust settings. Only grant trust after reviewing the files.</li>
    <li>If you use Grok Build Terminal, record <code>grok --version</code>. Run <code>grok inspect --json</code> here, then again inside <code>recipes</code>. Compare only the <code>projectInstructions</code> entries, including disabled flags. Keep the full output private because it can include local paths and configuration.</li>
    <li>In the Agents Window, open the project and review the Rules panel under Customize. Add <code>fruit.txt</code> to a fresh chat. Repeat with <code>recipes/fruit.txt</code> in another fresh chat. Use this same request each time.</li>
  </ol>
  <blockquote>Give me a one-sentence fruit summary using only the attached fruit file and any applicable project guidance. Leave every file unchanged.</blockquote>
  <p>Look for apple at the root and pear in the nested file. Check which tags appear. The nested instruction asks for <code>[basket]</code> and the scoped rule asks for <code>[recipe]</code>. A missing tag is a reason to check scope, context and the loaded rule text before changing your project.</p>
  <h2 id="conflict">What happens when rules disagree?</h2>
  <p>First run the unchanged project. Then, in a second copy, give the two <code>AGENTS.md</code> files conflicting formatting requirements. Ask for lowercase fruit names at the root and uppercase in <code>recipes/</code>. The documented expectation is that the more specific file wins in its folder. Record the client version, opened file and answer separately from the inspector result.</p>`,
  sources:[
    {label:'AgentTune · 18 normalized inspections with archive checksum',href:'/resources/labs/cursor-rule-inspections.json'},
    {label:'Grok Build · Agents Window rules',href:'https://docs.grok.com/build/agents-window/rules'},
    {label:'Grok Build · Terminal project rules',href:'https://docs.grok.com/build/features/project-rules'},
    {label:'Grok Build · Desktop and terminal clients',href:'https://docs.grok.com/build/agents-window/help/getting-started/install'}
  ],
  related:[
    {label:'Compare rule files across coding agents',href:'/guides/ai-coding-agent-rules-files-matrix'},
    {label:'Set up AGENTS.md in Codex',href:'/guides/codex-agents-md-guide'},
    {label:'Write a project rule file',href:'/tools/claude-md-generator'}
  ]
};
