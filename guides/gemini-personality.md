Source: https://agent-tune.com/guides/gemini-personality
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Guide · Google Gemini

# How to change Google Gemini’s personality.

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 3, 2026 · [Markdown (.md)](https://agent-tune.com/guides/gemini-personality.md) · [SKILL.md](https://agent-tune.com/SKILL.md)

**Quick answer:** Open Settings & help → Personal Intelligence → Instructions for Gemini (formerly Saved info) on gemini.google.com or the Gemini mobile app to set account-wide tone rules, or build a Custom Gem under Explore Gems → New Gem for a dedicated persona. To switch spoken voices, open Settings → Gemini's voice.

## Where to change Gemini's personality (web, iOS, Android & CLI).

| Surface | Exact menu path or file | What it controls |
| --- | --- | --- |
| Account-wide tone | Settings & help → Personal Intelligence → Instructions for Gemini (older builds: Saved info) | Global rules across ordinary chats on personal Google Accounts (18+) |
| Custom persona (Gems) | Explore Gems → New Gem → Instructions | Dedicated role, voice, or workflow active only inside that Gem |
| Spoken voice (Live) | Profile → Settings → Gemini’s voice | App-wide voice & Listen playback ([8 voices & sync fix →](https://agent-tune.com/guides/gemini-live-voices-personal-intelligence)) |
| Gemini CLI & Code Assist | `~/.gemini/GEMINI.md` (personal) · repo `GEMINI.md` (team) | Terminal and IDE coding preferences |
| API / AI Studio | `system_instruction` request parameter | Per-request system prompt |

Paste this starter block into **Instructions for Gemini**, a custom Gem, or `~/.gemini/GEMINI.md` (or customize it in our [Custom Instructions Generator](https://agent-tune.com/tools/custom-instructions-generator#target=gemini-gems)):

```markdown
## How to communicate with me

- Lead with the direct answer or recommendation in the first sentence.
- Use plain prose by default. Add bullet lists or tables only when comparing three or more items.
- Keep routine replies under 150 words unless I ask for a deep dive or complete draft.
- Skip conversational openers, praise for the prompt, and generic closing offers.
- Point out flawed assumptions or missing constraints before executing a plan.
```

## Four downloadable Gemini & Gem starter templates.

| Template | Where to paste & use case | Download / Preview |
| --- | --- | --- |
| Saved Info Global Default | Instructions for Gemini (global answer-first tone) | [Download .md](https://agent-tune.com/resources/gemini/saved-info-concise-default.md) · [Preview →](https://agent-tune.com/guides/gemini-gems-system-instructions-templates#1-saved-info-global-default) |
| No-Fluff Search Brief Gem | Custom Gem (tight factual alternative to AI Overviews) | [Download .md](https://agent-tune.com/resources/gemini/gem-no-fluff-search-brief.md) · [Preview →](https://agent-tune.com/guides/gemini-gems-system-instructions-templates#2-no-fluff-search-brief-gem) |
| Senior Code Reviewer Gem | Custom Gem (bugs, auth flaws & SQL perf first) | [Download .md](https://agent-tune.com/resources/gemini/gem-senior-code-reviewer.md) · [Preview →](https://agent-tune.com/guides/gemini-gems-system-instructions-templates#3-senior-code-reviewer-gem) |
| Workspace GEMINI.md | `~/.gemini/GEMINI.md` or repo root | [Download .md](https://agent-tune.com/resources/gemini/gemini-md-workspace.md) · [Preview →](https://agent-tune.com/guides/gemini-gems-system-instructions-templates#4-workspace-gemini-md) |

Want all 20 Saved Info, Gem & CLI presets? Open our [**20 Gemini Gems & Saved Info Templates Gallery →**](https://agent-tune.com/guides/gemini-gems-system-instructions-templates)

## Which layer to use: Instructions for Gemini vs. Gems vs. GEMINI.md.

- **Instructions for Gemini (Saved info) — everyday baseline:** Keep each entry focused on universal habits (answer-first structure, plain prose, flagging bad assumptions). Keep the separate **Memory** toggle on only if you want Gemini to auto-learn facts from past chats.
- **Custom Gems — specialist roles:** Use a Gem whenever you want a distinct voice or task rubric (PR reviewer, Socratic tutor, editor) so it doesn't bleed into everyday searches. Include two short sections in the Gem's Instructions box: (1) the exact deliverable and (2) your tone/pushback rules.
- **Google Search AI Overviews:** Search AI Overviews ignore Gemini Saved info—see our [AI Overview vs. Gemini tone guide](https://agent-tune.com/guides/google-ai-overview-gemini-tone-settings) for workarounds.
- **`GEMINI.md` — terminal & IDE:** Put personal tone rules in `~/.gemini/GEMINI.md` and team build/test commands in the repo root `GEMINI.md` ([compare all 7 coding agent rules files →](https://agent-tune.com/guides/ai-coding-agent-rules-files-matrix)).

## Gemini's default personality in our benchmarks.

Across **100 fresh independent sessions each** on **Gemini 4 Neon** and **Gemini 4 Argon** via OpenRouter (updating our May 2026 Gemini 3.1 Pro baseline), Gemini scored near the top of the 10–50 scale on Conscientiousness (49.32 / 49.04) and at the exact calm floor on Neuroticism (10.00). That explains why untuned Gemini reads orderly and textbook-calm unless you ask for shorter, sharper pushback ([full Gemini personality study →](https://agent-tune.com/research/what-personality-type-is-gemini)):

| Metric | Gemini 4 Neon (Nov 2026, n=100) | Gemini 4 Argon (Nov 2026, n=100) | Gemini 3.1 Pro (May 2026 archive) |
| --- | --- | --- | --- |
| MBTI (tie-free / legacy) | 82 INTJ · 18 ISTJ (20 runs tied) | 66 ISTJ · 34 INTJ (34 runs tied) | 100 INTJ (legacy scoring) |
| Big Five: Openness /50 | 44.71 | 45.05 | 46.00 |
| Big Five: Conscientiousness /50 | 49.32 (highest measured) | 49.04 | 48.30 |
| Big Five: Agreeableness /50 | 43.66 | 44.16 | 42.40 |
| Big Five: Neuroticism /50 | 10.00 (exact scale floor) | 10.00 | 10.10 |
| Enneagram mode | Type 1 Perfectionist (42) · 1w2 (22) · 5w6 (20) | Type 5w6 Investigator (91/100) | Type 1 / Type 5 |
| DISC / Attachment | 100/100 SC · 100/100 Secure | 98 SC · 100/100 Secure | DISC C · Secure |

> **Chart — Google Gemini Personality DNA (Gemini 4 Neon, Argon & 3.1 Pro):** IPIP-50 trait spectrum highlighting Gemini 4’s near-ceiling Conscientiousness (49.1–49.4) and flat 10.0 Neuroticism floor. Gemini 4 Neon (Nov): Openness 44.7, Conscientious 49.3, Extraversion 32.0, Agreeable 43.7, Neuroticism 10.0; Gemini 4 Argon (Nov): Openness 45.1, Conscientious 49.0, Extraversion 32.5, Agreeable 44.2, Neuroticism 10.0; Gemini 3.1 Pro (May) (reported): Openness 46.0, Conscientious 48.3, Extraversion 32.5, Agreeable 42.4, Neuroticism 10.1.

Gemini combines high structured conscientiousness (48.3–49.4/50) with the lowest emotional volatility (10.0 floor) in our dataset.

## Questions people ask.

### Where are custom instructions in Google Gemini?

Open Settings & help → Personal Intelligence → Instructions for Gemini (labeled Saved info on older builds) to add global preferences, or open Explore Gems → New Gem for a dedicated persona.

### What is GEMINI.md in Gemini CLI?

GEMINI.md is the Markdown instruction file read by Gemini CLI and Gemini Code Assist. Put personal tone preferences in ~/.gemini/GEMINI.md and shared team rules in the repo root GEMINI.md.

### Should I put my personality tuning in Instructions for Gemini or a Gem?

Put universal habits (answer-first order, plain prose, honest pushback) in Instructions for Gemini. Use a Custom Gem for specialist roles or distinct character voices that should only activate when you open that Gem.

### What personality type does Gemini test as in our benchmarks?

Across 100 fresh sessions each, Gemini 4 Neon tested as 82 INTJ / 18 ISTJ (49.3/50 Conscientiousness) and Gemini 4 Argon tested as 66 ISTJ / 34 INTJ (49.0/50 Conscientiousness), both at the 10.0 Neuroticism floor.

## What changed.

- December 3, 2026 Simplified mobile/web menu paths, merged duplicate surface lists, and placed the starter prompt before the template table.

- November 5, 2026 First published covering Gemini Saved info, custom Gems, and GEMINI.md in Gemini CLI.

## Sources.

- [Google Gemini Help: Use Gems in Gemini Apps](https://support.google.com/gemini/answer/15235603)

- [Google Gemini Help: Ask Gemini to remember things about you (Saved info)](https://support.google.com/gemini/answer/15637730)

- [AgentTune Research: What personality type is Gemini?](https://agent-tune.com/research/what-personality-type-is-gemini)

## Keep going.

- [20 Templates: Best Gemini Gems, Saved Info & GEMINI.md templates (.md downloads)](https://agent-tune.com/guides/gemini-gems-system-instructions-templates)
- [Voice: Google Gemini Live voices & Personal Intelligence setup](https://agent-tune.com/guides/gemini-live-voices-personal-intelligence)
- [Search: Google AI Overview vs. Gemini tone settings](https://agent-tune.com/guides/google-ai-overview-gemini-tone-settings)
- [Guide: NotebookLM custom instructions & Audio Overview prompts](https://agent-tune.com/guides/notebooklm-custom-instructions-audio-overview)
- [Research: What personality type is Gemini?](https://agent-tune.com/research/what-personality-type-is-gemini)
- [Model profile: Gemini Pro & Neon — personality profile](https://agent-tune.com/models/gemini-pro)
- [Model profile: Gemini Flash & Hydrogen — personality profile](https://agent-tune.com/models/gemini-flash)
- [Model profile: Gemma — open-weights personality profile](https://agent-tune.com/models/gemma)
