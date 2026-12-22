'use strict';
const raw=require('../../research/data/november-2026-ai-slop-fingerprint-results.json');
const {rules,scan}=require('../../resources/labs/ai-writing-cliche-checker.js');
const baseline=raw.records.filter(r=>r.condition==='default');
const cadence=baseline.filter(r=>r.judge.has_ai_cadence);
const stock=cadence.filter(r=>!r.markers.lex_hits);
const signoffs=baseline.filter(r=>r.markers.syco_close);
const before='Great question! We’re excited to announce that we’ve streamlined the process to unlock a seamless experience.\n\nYou can now upload all your receipts together.\n\nLet me know if you have any questions!';
const after='You can now upload all your receipts at once.';
const present=rules.filter(rule=>scan(before).some(h=>h.key===rule.key));
module.exports={
  route:'/tools/ai-writing-cliche-checker',
  title:'AI Writing Cliché Checker with Editing Examples',
  description:'Find stock phrases, generic openings and repeated patterns in English writing. Try a sample rewrite and copy editing rules. Your draft stays in this tab.',
  eyebrow:'Writing & style',
  h1:'Why does my writing sound <em>generic?</em>',
  intro:'Start with the sample email or paste a draft. Spot familiar phrases, decide which ones earn their place and take a short writing preference back to your assistant.',
  status:'7 checks · English prose',
  panelTitle:'Find the phrases worth a second look',
  widget:`
    <div id="style-panel">
      <div class="lab-grid">
        <div>
          <label for="style-text">Original or draft</label>
          <textarea rows="7" id="style-text" spellcheck="false" autocomplete="off" placeholder="Paste your text here…">${before}</textarea>
          <div class="lab-actions">
            <button id="style-pick" type="button" class="lab-btn">Use my text</button>
            <button id="style-switch" type="button" class="lab-btn secondary">See the edit</button>
          </div>
          <p class="lab-note">Text stays in this tab. No upload or AI authorship score.</p>
        </div>
        <div class="lab-box">
          <h3 id="style-found" role="status">${present.length} patterns to review</h3>
          <div id="style-preview"></div>
          <p hidden id="style-more" class="lab-note">The first 400 matches are highlighted. Every matched category is listed below.</p>
        </div>
      </div>
      <div id="style-notes"></div>
      <div class="lab-result">
        <h3>A preference for your next draft</h3>
        <p id="style-preference">Preserve all facts, dates and commitments. ${present.map(r=>r.rule).join(' ')}</p>
        <div class="lab-actions"><button type="button" class="lab-btn secondary" id="style-copy">Copy preference</button><span id="style-copied" role="status"></span></div>
      </div>
    </div>`,
  body:`
    <h2 id="editing-example">Try cutting the first sentence</h2>
    <p>The sample email buries the only thing the reader can do differently. Read the message without the introduction. What information disappeared?</p>
    <div class="lab-box">
      <h3>Sample announcement</h3>
      <p>${before.replace(/\n\n/g,'</p><p>')}</p>
      <h3>One possible edit</h3>
      <p id="style-revision">${after}</p>
    </div>
    <p>Now the reader knows what changed. If you can verify a file limit or the screen where uploads begin, add it. Inventing a detail to make the announcement feel specific would make the edit worse.</p>
    <h2 id="what-it-finds">What the highlights mean</h2>
    <p>This checker looks for seven patterns from AgentTune’s writing study. It finds literal matches without interpreting intent. Keep any phrase that serves your reader.</p>
    <div class="lab-table"><table>
      <thead><tr><th scope="col">Pattern</th><th scope="col">What triggers it</th><th scope="col">Question to ask</th></tr></thead>
      <tbody>
        <tr><th scope="row">Opening</th><td>Familiar starts like “Certainly” and “Great question”</td><td>Would the next sentence be a stronger start?</td></tr>
        <tr><th scope="row">Stock wording</th><td>A list of 22 terms such as “leverage” and “unlock”, plus some word endings</td><td>Is the word literal? Unlocking a door is precise.</td></tr>
        <tr><th scope="row">Familiar contrast</th><td>Paired clauses around “just” or a reversal after a dash</td><td>Does the second half add a useful distinction?</td></tr>
        <tr><th scope="row">Bold list labels</th><td>A Markdown bullet with a bold label followed by punctuation</td><td>Do the labels help a reader scan?</td></tr>
        <tr><th scope="row">Dash</th><td>An em dash or two hyphens surrounded by spaces</td><td>Does the pause sound right aloud?</td></tr>
        <tr><th scope="row">Offer or sign-off</th><td>Familiar phrases like “feel free to” anywhere in the text</td><td>Will the reader know exactly when to follow up?</td></tr>
        <tr><th scope="row">Multiple exclamations</th><td>At least two exclamation marks in a passage</td><td>Does every sentence need that emphasis?</td></tr>
      </tbody>
    </table></div>
    <p>A repeated phrase counts once toward the pattern total. The marked copy shows where the phrases occur. The suggested preference draws on the patterns present, leaving out the words you pasted.</p>
    <h2 id="archive">What we learned from 240 AI replies</h2>
    <p>On November 26, 2026, eight model versions completed ten tasks each across nine writing genres. Four models also tried four changes to the instructions. That gave us ${baseline.length} baseline replies and ${raw.records.length-baseline.length} additional attempts.</p>
    <p>Among the ${baseline.length} baseline replies, the automated judge marked ${cadence.length} as having a formulaic rhythm. Of those, ${stock.length} contained none of the study’s listed stock words. Searching for buzzwords alone would have missed them. One grader’s taste can differ from yours.</p>
    <p>Consider the offer to follow up. Of ${signoffs.length} baseline replies flagged by that rule, ${signoffs.filter(r=>r.task_id==='polite_decline').length} answered a request to politely turn down a demo while keeping the door open. Inviting the vendor to check back next quarter made sense.</p>
    <h2 id="authorship">Can this tell whether a person wrote a passage?</h2>
    <p>No. As a check, we ran these rules on Jane Austen’s <em>Pride and Prejudice</em>. Six of 100 paragraphs triggered a highlight. All six had multiple exclamation marks. A rule about punctuation cannot establish who wrote the words or whether they need editing.</p>
    <details><summary>How we checked the historical sample</summary>
      <p>On December 15, 2026, we used Project Gutenberg’s English plain text, book 1342. Starting with the first sentence of Chapter I, we split the text at blank lines and collapsed internal whitespace. We excluded blocks beginning with an opening square bracket and selected the first 100 paragraphs with at least 30 space-separated words.</p>
      <p>Each paragraph ran through all seven checks independently. This sample comes from one novel and cannot estimate a general false-positive rate for modern emails or technical writing.</p>
    </details>`,
  sources:[
    {label:'Writing study across eight models',href:'/research/ai-slop-fingerprint-benchmark-8-models'},
    {label:'240 replies, text markers and judge ratings (JSON)',href:'/research/data/november-2026-ai-slop-fingerprint-results.json'},
    {label:'Jane Austen, Pride and Prejudice · Project Gutenberg',href:'https://www.gutenberg.org/ebooks/1342'},
    {label:'Plain text used for the historical check',href:'https://www.gutenberg.org/cache/epub/1342/pg1342.txt'}
  ],
  related:[
    {label:'Turn an editing rule into custom instructions',href:'/tools/custom-instructions-generator'},
    {label:'Find repeated and rigid rules in your instructions',href:'/tools/instruction-checker'},
    {label:'Check the length of a reply',href:'/tools/ai-word-limit-test'}
  ]
};
