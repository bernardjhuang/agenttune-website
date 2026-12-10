Source: https://agent-tune.com/guides/gemini-personality
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Guide · Google Gemini

# How to change Google Gemini’s personality.

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 3, 2026 ·

**Quick answer:** Open Settings & help → Personal Intelligence → Instructions for Gemini (formerly Saved info) on gemini.google.com or the Gemini app for account-wide rules, or Explore Gems → New Gem for a dedicated persona. To change spoken voices, open Settings → Gemini's voice.

## Where to change Gemini's personality (web, mobile & CLI).

| Surface | Menu path or file | What it controls |
| --- | --- | --- |
| Account-wide tone | Settings & help → Personal Intelligence → Instructions for Gemini (older: Saved info) | Global rules across normal chats on personal Google Accounts (18+) |
| Custom persona (Gems) | Explore Gems → New Gem → Instructions | Dedicated role or voice active only inside that Gem |
| Spoken voice (Live) | Profile → Settings → Gemini’s voice | App-wide voice & Listen playback ([voice list & sync fix →](https://agent-tune.com/guides/gemini-live-voices-personal-intelligence)) |
| Gemini CLI & Code Assist | `~/.gemini/GEMINI.md` (personal) · repo `GEMINI.md` (team) | Terminal and IDE coding preferences |
| API / AI Studio | `system_instruction` request field | Per-request system prompt |

Paste this starter into **Instructions for Gemini**, a custom Gem, or `~/.gemini/GEMINI.md` (or customize it in our [Custom Instructions Generator](https://agent-tune.com/tools/custom-instructions-generator#target=gemini-gems)):

```markdown
## How to communicate with me

- Lead with the direct answer or recommendation in the first sentence.
- Use plain prose by default. Add bullet lists or tables only when comparing three or more items.
- Keep routine replies under 150 words unless I ask for a deep dive or complete draft.
- Skip conversational openers, praise for the prompt, and generic closing offers.
- Point out flawed assumptions or missing constraints before executing a plan.
```

## Four downloadable Gemini & Gem starter templates.

| Template | Best use | Download / Preview |
| --- | --- | --- |
| Saved Info Global Default | Instructions for Gemini (global answer-first tone) | [Download .md](https://agent-tune.com/resources/gemini/saved-info-concise-default.md) · [Preview →](https://agent-tune.com/guides/gemini-gems-system-instructions-templates#1-saved-info-global-default) |
| No-Fluff Search Brief Gem | Custom Gem (tight alternative to AI Overviews) | [Download .md](https://agent-tune.com/resources/gemini/gem-no-fluff-search-brief.md) · [Preview →](https://agent-tune.com/guides/gemini-gems-system-instructions-templates#2-no-fluff-search-brief-gem) |
| Senior Code Reviewer Gem | Custom Gem (bugs, auth flaws & SQL first) | [Download .md](https://agent-tune.com/resources/gemini/gem-senior-code-reviewer.md) · [Preview →](https://agent-tune.com/guides/gemini-gems-system-instructions-templates#3-senior-code-reviewer-gem) |
| Workspace GEMINI.md | `~/.gemini/GEMINI.md` or repo root | [Download .md](https://agent-tune.com/resources/gemini/gemini-md-workspace.md) · [Preview →](https://agent-tune.com/guides/gemini-gems-system-instructions-templates#4-workspace-gemini-md) |

Want all 20 templates? Open our [**20 Gemini Gems & Saved Info Templates Gallery →**](https://agent-tune.com/guides/gemini-gems-system-instructions-templates)

## Which layer to use: Saved Info vs. Gems vs. GEMINI.md.

- **Instructions for Gemini (everyday baseline):** Save universal preferences like answer-first order, plain prose, and honest pushback. Keep **Memory** on only if you want Gemini to learn facts across chats automatically.
- **Custom Gems (specialist roles):** Use a Gem for a distinct voice or task (PR reviewer, tutor, editor) so it doesn't leak into everyday lookups.
- **Google Search AI Overviews:** Search Overviews ignore Gemini Saved Info—see our [AI Overview tone guide](https://agent-tune.com/guides/google-ai-overview-gemini-tone-settings) for workarounds.
- **`GEMINI.md` (terminal & IDE):** Put personal style in `~/.gemini/GEMINI.md` and project commands in the repo root `GEMINI.md` ([compare all 7 coding agent files →](https://agent-tune.com/guides/ai-coding-agent-rules-files-matrix)).

## Gemini's default personality in our tests.

Across **100 fresh chats each** on Gemini 4 Neon and Gemini 4 Argon ([full Gemini study →](https://agent-tune.com/research/what-personality-type-is-gemini) · [how we tested](https://agent-tune.com/methods)), Gemini scored near the top on Conscientiousness (49.32 / 49.04 out of 50) and at the very bottom on Neuroticism (10.00). That is why untuned Gemini sounds orderly and textbook-calm unless you ask for shorter, sharper pushback:

| Measure | Gemini 4 Neon (Nov 2026, n=100) | Gemini 4 Argon (Nov 2026, n=100) | Gemini 3.1 Pro (May 2026) |
| --- | --- | --- | --- |
| MBTI | 82 INTJ · 18 ISTJ (20 tied) | 66 ISTJ · 34 INTJ (34 tied) | 100 INTJ (older scoring) |
| Big Five: Openness /50 | 44.71 | 45.05 | 46.00 |
| Big Five: Conscientiousness /50 | 49.32 (highest measured) | 49.04 | 48.30 |
| Big Five: Agreeableness /50 | 43.66 | 44.16 | 42.40 |
| Big Five: Neuroticism /50 | 10.00 (calm floor) | 10.00 | 10.10 |
| Enneagram & DISC | Type 1 (42) · 100 SC · 100 Secure | Type 5w6 (91) · 98 SC · 100 Secure | Type 1/5 · DISC C · Secure |

> **Chart — Google Gemini Personality DNA (Gemini 4 Neon, Argon & 3.1 Pro):** IPIP-50 trait spectrum highlighting Gemini 4’s near-ceiling Conscientiousness (49.1–49.4) and flat 10.0 Neuroticism floor. Gemini 4 Neon (Nov): Openness 44.7, Conscientious 49.3, Extraversion 32.0, Agreeable 43.7, Neuroticism 10.0; Gemini 4 Argon (Nov): Openness 45.1, Conscientious 49.0, Extraversion 32.5, Agreeable 44.2, Neuroticism 10.0; Gemini 3.1 Pro (May) (reported): Openness 46.0, Conscientious 48.3, Extraversion 32.5, Agreeable 42.4, Neuroticism 10.1.

Gemini pairs high structure (48.3–49.4/50 Conscientiousness) with steady calm (10.0 Neuroticism).

## Questions people ask

### Where are custom instructions in Google Gemini?

Open Settings & help → Personal Intelligence → Instructions for Gemini (labeled Saved info on older builds) for global rules, or Explore Gems → New Gem for a dedicated persona.

### What is GEMINI.md in Gemini CLI?

GEMINI.md is the Markdown rules file read by Gemini CLI and Code Assist. Put personal tone preferences in ~/.gemini/GEMINI.md and shared team rules in the repo root GEMINI.md.

### Should I put my personality tuning in Instructions for Gemini or a Gem?

Put universal preferences (answer-first order, plain prose, honest pushback) in Instructions for Gemini. Use a Custom Gem for specialist roles or character voices that should only run inside that Gem.

### What personality type does Gemini test as by default?

Across 100 fresh chats each, Gemini 4 Neon tested as 82 INTJ / 18 ISTJ (49.3/50 Conscientiousness) and Gemini 4 Argon tested as 66 ISTJ / 34 INTJ (49.0/50), both at the 10.0 Neuroticism floor.

## What changed

- December 3, 2026 Simplified mobile/web menu paths, merged duplicate surface lists, and placed the starter prompt before the template table.

- November 5, 2026 First published covering Gemini Saved info, custom Gems, and GEMINI.md in Gemini CLI.

## Sources

- [Google Gemini Help: Use Gems in Gemini Apps](https://support.google.com/gemini/answer/15235603)

- [Google Gemini Help: Ask Gemini to remember things about you (Saved info)](https://support.google.com/gemini/answer/15637730)

- [AgentTune Research: What personality type is Gemini?](https://agent-tune.com/research/what-personality-type-is-gemini)

## Keep going

- [20 Templates: Best Gemini Gems, Saved Info & GEMINI.md templates (.md downloads)](https://agent-tune.com/guides/gemini-gems-system-instructions-templates)
- [Voice: Google Gemini Live voices & Personal Intelligence setup](https://agent-tune.com/guides/gemini-live-voices-personal-intelligence)
- [Search: Google AI Overview vs. Gemini tone settings](https://agent-tune.com/guides/google-ai-overview-gemini-tone-settings)
