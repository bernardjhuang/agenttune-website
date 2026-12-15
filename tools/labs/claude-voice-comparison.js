'use strict';
const scenes = [
 ['On a walk','Maya moved the picnic to Sunday, June 14. Meet at Pier 15 at a quarter past two. Pause by the blue gate. If the ferry is late, text Luis before you leave.','Could you tell the pier number from the meeting time?','Pier 15 at 2:15. Listen for the pause after the pier number and the change of emphasis on “blue gate”.'],
 ['Technical explanation','A cache keeps a copy nearby. A hit means the copy was there. A miss means the app had to request the original again. With 80 hits in 100 requests, the cache saved 80 trips.','Could you tell a hit from a miss without looking?','A miss requires fetching the original. Check whether the voice separated the two definitions and made “80 trips” easy to catch.'],
 ['Storytelling','Each evening, Noor set a second cup across the table. No one came. On the ninth night there was a knock. When she opened the door, her father stood there holding two cups of his own.','Where did the story change?','The knock comes on the ninth night. Listen for a pause after “No one came” and notice whether you can follow the change of scene.']
];
const questions=['Which sounded clearer?','Which had a more natural pace?','Which took less effort to follow?'];
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
module.exports={
  route:'/guides/claude-voice-comparison',
  title:'Which Claude Voice Should I Choose? A Listening Test',
  description:'Compare two Claude voices using a short listening test for walks, technical explanations or stories. Score clarity, pace and effort on your own device.',
  eyebrow:'Claude · Voice comparison',
  h1:'Which Claude voice <em>fits you?</em>',
  intro:'Choose the voice you can follow without looking at the screen. Compare two options from your Claude app with the same passage, then rate how they sound to you.',
  status:'Guided listening test · Audio plays in Claude',
  panelTitle:'Try two voices on the same task',
  widget:`<div class="lab-grid cv-test">
    <section>
      <div class="cv-scenes" role="group" aria-label="Listening situation">${scenes.map(([name],i)=>`<button type="button" aria-pressed="${i===0}" data-scene="${i}">${name}</button>`).join('')}</div>
      <div class="lab-result cv-script">
        <div class="cv-kicker">Listening passage</div>
        ${scenes.map(([,passage,question,key],i)=>`<div data-passage="${i}" ${i?'hidden':''}>
          <p>${esc(passage)}</p>
          <details><summary>${esc(question)}</summary><p class="lab-note">${esc(key)}</p></details>
        </div>`).join('')}
      </div>
      <div class="lab-actions">
        <button type="button" class="lab-btn" id="cv-copy">Copy test request</button>
        <a href="https://claude.ai/" target="_blank" rel="noopener">Open Claude ↗</a>
      </div>
      <small role="status" id="cv-feedback"></small>
      <textarea aria-label="Select and copy the request" id="cv-fallback" readonly hidden></textarea>
      <p class="lab-note">Start a fresh chat for each voice. Paste the request, switch to Voice Mode and ask Claude to read the passage. If it changes the words, retry or compare the built-in previews instead.</p>
      <a class="cv-help" href="https://support.claude.com/en/articles/11101966-use-voice-mode" target="_blank" rel="noopener">Find the preview controls in Claude Help ↗</a>
    </section>
    <section class="cv-score">
      <h3>Which one would you keep?</h3>
      <div class="cv-names">
        <label>Voice A<input type="text" id="cv-a" maxlength="40" autocomplete="off" placeholder="First label"></label>
        <label>Voice B<input type="text" id="cv-b" maxlength="40" autocomplete="off" placeholder="Second label"></label>
      </div>
      <p class="lab-note">Labels and ratings stay with each passage. Keep volume and speed the same.</p>
      ${questions.map((q,i)=>`<fieldset><legend>${q}</legend><div class="cv-picks">${['A','Tie','B'].map(a=>`<label><input type="radio" name="cv-q${i}" value="${a}"><span>${a}</span></label>`).join('')}</div></fieldset>`).join('')}
      <div class="cv-verdict" role="status" aria-atomic="true"><strong id="cv-choice">0 of 3 ratings</strong><p id="cv-detail">Rate each voice to see your pick for this situation.</p></div>
      <button class="cv-reset" id="cv-reset" type="button">Clear this comparison</button>
    </section>
  </div>`,
  body:`<h2 id="find-the-preview">Where can I hear the real voices?</h2>
  <p>Play the samples in Claude. They reflect the options on your account. AgentTune provides the passages and scorecard. We don’t play imitation audio, access your microphone or send your ratings to Claude.</p>
  <ul><li><strong>Web and desktop.</strong> Open Claude settings and look in Capabilities for the voice options. Select each candidate to hear a preview. If the section is missing, check General.</li>
  <li><strong>iPhone and Android.</strong> Open Voice Mode with the sound wave button. Tap the gear and pick a voice. Keep the speaking speed fixed for the first comparison. See <a href="/guides/claude-voice-mode-voices">device-specific instructions</a>.</li></ul>
  <p>Looking for a female-sounding voice or a particular accent? Use the preview to choose two candidates that sound close to what you want. A voice name alone is a poor guide to how it will sound in your language and on your headphones.</p>
  <h2 id="listen-twice">Try one passage twice</h2>
  <p>Keep the language, device, listening environment and model the same. Try A then B. If they are close, try B then A with a different passage. Familiarity can make the second reading easier. Compare the delivery only when the words are comparable. Anthropic says spoken answers are generated, so Claude can paraphrase a passage.</p>
  ${scenes.map(([name,passage,question,key])=>`<h3>${name}</h3><blockquote>${esc(passage)}</blockquote><p><strong>${question}</strong> ${key}</p>`).join('')}
  <h2 id="choose">What if I prefer different voices for different jobs?</h2>
  <p>Score clarity, pacing and effort separately. The scorecard counts one vote per preference, with no votes for ties. A one-vote lead is a reason to listen again. These are your own choices, with no population ranking or fixed claims about a voice.</p>
  <p>If A is clearer with numbers but B feels easier for long stretches, try A for technical notes and B for stories. On mobile, retest the clearer voice at another speed before ruling it out. Changing the situation keeps its scores separate during this visit.</p>
  <h2 id="more-concise">What if both voices talk too much?</h2>
  <p>Answer length and the sound of the voice are separate choices. In your next voice chat, try this request before changing the voice again.</p>
  <blockquote>Give me the answer in two short sentences. Read any date or amount slowly, then pause so I can ask a follow-up.</blockquote>`,
  sources:[{label:'Anthropic · Use voice mode and preview options',href:'https://support.claude.com/en/articles/11101966-use-voice-mode'},
    {label:'Anthropic · Language settings',href:'https://support.claude.com/en/articles/10769299-how-to-use-claude-in-your-preferred-language'}],
  related:[{label:'Change Claude’s voice and speed',href:'/guides/claude-voice-mode-voices'},{label:'Choose how Claude writes',href:'/guides/claude-personality'},{label:'Preview a voice in Gemini Live',href:'/guides/gemini-live-voices-personal-intelligence'}]
};
