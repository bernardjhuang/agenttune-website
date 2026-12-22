'use strict';

module.exports = {
  route: '/tools/muse-soul-md-diff',
  title: 'Compare Meta Muse Soul.md Files & Restore Selected Lines',
  description: 'Compare a saved Meta Muse Soul.md with the copy in your app. Review changed instructions, restore individual lines and download a revised file locally.',
  eyebrow: 'Meta Muse · Version history',
  h1: 'What changed in your <em>Soul.md?</em>',
  intro: 'Compare two versions of your Muse instructions. Put back the lines you miss and keep the edits you like.',
  status: 'Local comparison · No file upload',
  panelTitle: 'Compare two copies',
  widget: `<section id="soul-diff" hidden aria-label="Compare and restore Soul.md">
    <div class="sd-intro">
      <p class="lab-note" id="sd-example">These are two fictional files. Select a change to try restoring it.</p>
      <div class="lab-actions">
        <button id="sd-own" class="lab-btn secondary" type="button">Use my files</button>
        <button id="sd-sample" class="lab-btn secondary" type="button" hidden>Try example</button>
      </div>
    </div>
    <div class="lab-grid">
      <div>
        <label for="sd-old">Earlier backup</label>
        <textarea id="sd-old" rows="6" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="Paste a copy you saved earlier"></textarea>
      </div>
      <div>
        <label for="sd-new">Current Soul.md</label>
        <textarea id="sd-new" rows="6" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="Paste from Assistant → Identity → Soul"></textarea>
      </div>
    </div>
    <label class="sd-empty" hidden><input id="sd-confirm" type="checkbox"> <span id="sd-emptytext">The blank copy is intentionally empty</span></label>
    <div class="lab-actions">
      <button class="lab-btn" id="sd-compare" type="button">Compare lines ↓</button>
      <button class="lab-btn secondary" id="sd-clear" type="button">Clear both</button>
    </div>
    <p id="sd-status" role="status"></p>
    <div id="sd-compare-panel" hidden>
      <div id="sd-edits">
        <div class="sd-intro">
          <h3>Which edits should we undo?</h3>
          <button id="sd-all" class="lab-btn secondary" type="button">Select all</button>
        </div>
        <p class="lab-note">Check a row to undo that edit in the preview. Unchecked lines stay as they are now. Line numbers refer to each input above.</p>
        <div id="sd-list"></div>
      </div>
      <div class="sd-intro">
        <h3><label for="sd-preview">Revised Soul.md</label></h3>
        <span id="sd-count" role="status"></span>
      </div>
      <div class="lab-box" id="sd-flags" hidden></div>
      <textarea id="sd-preview" rows="7" readonly spellcheck="false" aria-describedby="sd-privacy"></textarea>
      <div class="lab-actions">
        <button class="lab-btn" type="button" id="sd-copy">Copy revised file</button>
        <button class="lab-btn secondary" type="button" id="sd-download">Save .md</button>
        <button class="lab-btn secondary" type="button" id="sd-notes">Save selected edits</button>
      </div>
      <p id="sd-feedback" role="status"></p>
      <p class="lab-note" id="sd-privacy">Copy and save only affect this device. Nothing here updates Muse. “Save selected edits” gives you a review list, separate from the full file.</p>
    </div>
  </section>`,
  body: `<h2 id="where-to-look">Where to find your current Soul.md</h2>
  <p>In Muse, open the Assistant icon, then <strong>Identity → Soul</strong>. Save the entire text somewhere private before you edit. For the earlier version, use a backup you recognize from before the change.</p>
  <p><strong>Lost your old copy?</strong> There’s no way to reconstruct the original from the current file alone. Save a copy today. To rebuild a single preference, try a <a href="/guides/muse-soul-md-templates">short Soul.md starter</a> in the <a href="/tools/muse-soul-md-editor">Muse editor</a>. An account reset can permanently delete chats, files and tasks.</p>
  <h2 id="choose-edits">Keep the useful edit</h2>
  <p>Suppose a new instruction asks Muse to give a long explanation every time. A different line now asks it to flag unknowns. You like the second change. Restore just the old length rule and leave the uncertainty rule alone.</p>
  <ol>
    <li><strong>Compare.</strong> Paste both files. “Added” means a line appeared in the current version. “Removed” means it appeared only in the earlier one.</li>
    <li><strong>Review.</strong> Check an added line to take it out, a removed line to bring it back, or a changed line to recover its earlier wording. Reordered sections can produce both additions and removals. Check the heading and the lines beneath it together.</li>
    <li><strong>Verify.</strong> Read the full preview. Save a private copy, then paste it back into Soul only when you’re ready. Ask the same question in a new chat. If behavior gets worse, restore the copy you made before this edit.</li>
  </ol>
  <h2 id="how-it-works">What the comparison can tell you</h2>
  <p>This tool matches identical lines in order. It pairs adjacent removals and additions by position. Spaces and blank lines count. It treats common line endings alike. Repeated headings can align in more than one valid way, so check the full preview when you move a section.</p>
  <p>Simple wording checks look for a few fixed phrases: be brief against explain every detail, ask questions against never ask, and ask before acting against without asking. A clean result does not mean there is no clash. The checks can miss paraphrases and misunderstand exceptions. They can’t tell who changed a file or which instruction Muse will follow. For an exact comparison, use plain text or Markdown copies up to 100,000 characters and 1,500 lines each.</p>
  <p>Text stays in the current page. This tool saves no history. Clear the fields when you finish on a shared device. Files you download and text you copy remain on your device.</p>`,
  sources: [
    {label: 'Meta Help · Edit Soul.md and manage Muse data', href: 'https://www.meta.com/help/superintelligence/2225571704857152/'}
  ],
  related: [
    {label:'Change Muse’s personality',href:'/guides/muse-personality'},
    {label:'Try four Muse reply styles',href:'/research/meta-muse-soul-md-comparison'},
    {label:'Add a new rule to a backup',href:'/tools/muse-soul-md-editor'}
  ]
};
