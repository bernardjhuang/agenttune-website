Source: https://agent-tune.com/guides/notebooklm-custom-instructions-audio-overview
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Guide & Builder · NotebookLM

# NotebookLM custom instructions: steer Audio Overview hosts and source chat tone.

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 3, 2026

**Quick answer:** Open Studio → Audio Overview → Customize and paste a 4-line prompt naming the format, priority angle, listener level, and banter limit. You can inspect and reuse the prompt from any saved episode in the Studio menu later.

## Build your NotebookLM Audio Overview steering prompt.

Pick your briefing format, listener level, and host tone—plus an optional priority question—to generate a clean prompt for **Studio → Audio Overview → Customize**:

Loading interactive NotebookLM prompt builder…

Next step

[How to change Google Gemini's personality (Settings, Gems & Prompts) →](https://agent-tune.com/guides/gemini-personality)

## Four proven Audio Overview prompt templates (plus Notebook chat rules).

### 1. No-Banter Executive Brief (filings, board decks, reports)

Paste into: NotebookLM → Studio → Audio Overview → Customize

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

**Reusing winning prompts:** NotebookLM lets you view the custom prompt attached to previously generated Audio Overviews inside the Studio panel menu—copy your best-performing block into a reusable note or pair it with our [Google Gemini Personal Intelligence guide](https://agent-tune.com/guides/gemini-personality) for non-notebook chats.

## Steering NotebookLM text chat replies.

When querying sources in NotebookLM’s text chat panel, prepend a two-line format rule whenever you need structured citations instead of narrative recaps:

Paste into: NotebookLM → Studio → Audio Overview → Customize

```markdown
Answer in sentence one with exact source citations. Split supporting points into Verified Source Facts vs. Open Gaps Not Covered by These Documents.
```

Want to check whether your prompt wording has conflicting instructions? Run it through our [Instruction Checker](https://agent-tune.com/tools/instruction-checker).

## Questions people ask

### How do I stop NotebookLM hosts from doing small talk?

Click Customize before generating and add: 'Open in the first 30 seconds with the top three takeaways and concrete numbers. Skip podcast banter, intros, and filler.'

### Can I see the prompt I used for an older Audio Overview?

Yes. Open the Studio panel menu next to any generated Audio Overview to view and reuse the custom prompt that created it.

### Do Gemini Personal Intelligence settings apply in NotebookLM?

No—NotebookLM uses its own notebook sources and Audio Overview Customize prompts rather than pulling your general Gemini tone settings automatically.

### Can Audio Overview focus on just one PDF in a notebook?

Yes. Uncheck the other sources in the Sources panel, or name the exact document you want inside the Audio Overview Customize prompt.

## What changed

- November 20, 2026 First published with interactive NotebookLM Audio Overview prompt builder and 4 reusable studio templates.

## Sources

- [Google NotebookLM Help Center](https://support.google.com/notebooklm/)

- [AgentTune Guide: Google Gemini Live Voices & Personal Intelligence](https://agent-tune.com/guides/gemini-live-voices-personal-intelligence)

- [AgentTune Guide: How to Give Your AI a Personality](https://agent-tune.com/guides/how-to-give-your-ai-a-personality)

## Keep going

- [Gemini: How to change Google Gemini's personality (Settings, Gems & Prompts)](https://agent-tune.com/guides/gemini-personality)
- [Gemini Live: Change Gemini Live voices on Android and iPhone](https://agent-tune.com/guides/gemini-live-voices-personal-intelligence)
- [Research AI: Perplexity Spaces custom instructions & prompts](https://agent-tune.com/guides/perplexity-spaces-custom-instructions)
