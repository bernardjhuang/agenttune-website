# NotebookLM (now Gemini Notebook): steer Audio Overview hosts and chat tone.

> Answer: In NotebookLM (now Gemini Notebook), open a notebook, choose Studio → Audio Overview, pick a format (Deep Dive, Brief or Immersive) and add a short prompt naming the angle, listener level and banter limit. To reuse a past prompt, open the three-dot menu on an episode in Studio and choose View custom prompt.

Source: https://agent-tune.com/guides/notebooklm-custom-instructions-audio-overview
Guide & Builder · NotebookLM

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 21, 2026

## Build your NotebookLM Audio Overview steering prompt.

Pick your briefing format, listener level, and host tone—plus an optional priority question—to generate a clean prompt for **Studio → Audio Overview**:

Loading interactive NotebookLM prompt builder…

Next step

[How to change Google Gemini's personality (Settings, skills & prompts) →](https://agent-tune.com/guides/gemini-personality)

## Four proven Audio Overview prompt templates (plus Notebook chat rules).

### 1. No-Banter Executive Brief (filings, board decks, reports)

Paste into: NotebookLM → Studio → Audio Overview → your prompt

```markdown
Open in the first 30 seconds with the three biggest takeaways and exact numbers from the uploaded sources. Skip podcast jokes, small talk, and filler intros. Focus strictly on financial risks, timeline commitments, and unresolved bottlenecks mentioned in the documents.
```

### 2. Red-Team Critique Debate (strategy memos & papers)

```markdown
Assign Host A to present the strongest case supported by the uploaded sources and Host B to interrogate weak assumptions, sample size limits, and contradictions across documents. Explicitly call out whenever the uploaded sources fail to answer a key question.
```

### 3. Senior Engineer Architecture Deep-Dive

```markdown
Assume both listeners are senior engineers. Skip introductory definitions and focus on interfaces, failure modes, latency/cost tradeoffs, and exact constraints cited in the specifications.
```

### 4. Active-Recall Study & Exam Coach

```markdown
Organize the sources into four clear mental models with concrete examples from the text. End the episode with five rapid-fire review questions and brief answers grounded only in the uploaded material.
```

**Reusing winning prompts:** In the Studio panel, open the three-dot menu on an episode and choose View custom prompt to see the prompt it used. Copy your best-performing block into a reusable note or pair it with our [Google Gemini Personal Intelligence guide](https://agent-tune.com/guides/gemini-personality) for non-notebook chats.

## Steering NotebookLM text chat replies.

This rule is for the text chat, not for Audio Overview. To get structured citations instead of narrative recaps, open the Chat panel, choose Configure Chat → Custom and paste:

Paste into: NotebookLM → Chat panel → Configure Chat → Custom

```markdown
Answer in sentence one with exact source citations. Split supporting points into Verified Source Facts vs. Open Gaps Not Covered by These Documents.
```

Configure Chat also has a response length setting. Want to check whether your prompt wording has conflicting instructions? Run it through our [Instruction Checker](https://agent-tune.com/tools/instruction-checker).

## Questions people ask

### How do I stop NotebookLM hosts from doing small talk?

In Studio → Audio Overview, add this to your prompt before you generate: 'Open in the first 30 seconds with the top three takeaways and concrete numbers. Skip podcast banter, intros, and filler.'

### Can I see the prompt I used for an older Audio Overview?

Yes. Open the three-dot menu on any generated Audio Overview in Studio and choose View custom prompt to see and reuse the prompt that created it.

### Do Gemini Personal Intelligence settings apply in NotebookLM?

No—NotebookLM uses its own notebook sources and Audio Overview prompts rather than pulling your general Gemini tone settings automatically.

### Can Audio Overview focus on just one PDF in a notebook?

Yes. Uncheck the other sources in the Sources panel, or name the exact document you want inside your Audio Overview prompt.

## What changed

- December 21, 2026 Google now calls NotebookLM Gemini Notebook, so the page says so. Fixed the chat rule, which was labeled as an Audio Overview paste and now points to Chat panel → Configure Chat → Custom. Replaced the "Customize" step with Google's wording and the "4-line" claim with "short".

- November 20, 2026 First published with interactive NotebookLM Audio Overview prompt builder and 4 reusable studio templates.

## Sources

- [Gemini Notebook Help: Audio Overview](https://support.google.com/gemininotebook/answer/16212820)

- [Gemini Notebook Help: Configure chat](https://support.google.com/gemininotebook/answer/16179559)

- [AgentTune Guide: Google Gemini Live Voices & Personal Intelligence](https://agent-tune.com/guides/gemini-live-voices-personal-intelligence)

- [AgentTune Guide: How to Give Your AI a Personality](https://agent-tune.com/guides/how-to-give-your-ai-a-personality)

## Keep going

- [Gemini: How to change Google Gemini's personality (Settings, skills & prompts)](https://agent-tune.com/guides/gemini-personality)
- [Gemini Live: Change Gemini Live voices on Android and iPhone](https://agent-tune.com/guides/gemini-live-voices-personal-intelligence)
- [Research AI: Perplexity Projects (formerly Spaces) custom instructions](https://agent-tune.com/guides/perplexity-spaces-custom-instructions)
