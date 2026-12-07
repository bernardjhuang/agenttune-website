Source: https://agent-tune.com/guides/google-ai-overview-gemini-tone-settings
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Guide · Google & Gemini

# How to change Google AI Overview's personality (and 3 workarounds that actually stick).

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 3, 2026 · [Markdown (.md)](https://agent-tune.com/guides/google-ai-overview-gemini-tone-settings.md) · [SKILL.md](https://agent-tune.com/SKILL.md)

**Quick answer:** Automatic Google Search AI Overviews have no permanent personality box—steer a single search by adding format cues ('in 3 bullets, no intro') or following up in Search AI Mode. For permanent tone rules, open Gemini → Settings & help → Personal Intelligence → Instructions for Gemini (formerly Saved info) or build a dedicated Search Brief Gem.

## What you can (and can't) control across Google's four AI surfaces.

| Google AI surface | Persistent personality setting? | What actually works today |
| --- | --- | --- |
| Google Search AI Overviews | No saved tone or system prompt | Add format cues in the search box (e.g., `postgres vacuum tradeoff table`) or tap the Web tab for raw links |
| Google Search AI Mode | Session-level follow-ups only | In the AI Mode follow-up bar, state your rule once: "Skip beginner definitions; reply in concise technical prose with primary sources." |
| Gemini app & `gemini.google.com` | Yes — Instructions for Gemini & Gems | Save global rules under Settings & help → Personal Intelligence → Instructions for Gemini (formerly Saved info), or create a reusable Gem ([full Gemini guide →](https://agent-tune.com/guides/gemini-personality)) |
| Gemini CLI & Code Assist | Yes — `GEMINI.md` | Save global tone rules in `~/.gemini/GEMINI.md` and repo rules in project `GEMINI.md` |

## Workaround 1: Build a 'No-Fluff Search Brief' Gem in 60 seconds.

When you want Google-grounded web answers without AI Overview padding, open `gemini.google.com` → **Explore Gems → New Gem**, name it Research Brief, and paste:

```markdown
Role: Primary-source research analyst.

Rules:
1. Open with a 2-sentence answer to my question—no preamble.
2. Group supporting evidence into Verified Facts (with source names/dates) vs. Open Uncertainties.
3. Never pad answers with generic disclaimers ('consult a professional', 'it depends on your needs') unless a specific safety risk applies.
4. End with the single highest-value follow-up check if data is incomplete.
```

Or download the starter [No-Fluff Search Brief Gem (.md)](https://agent-tune.com/resources/gemini/gem-no-fluff-search-brief.md) and browse [20 Gemini Gems & Saved Info templates →](https://agent-tune.com/guides/gemini-gems-system-instructions-templates)

## Workaround 2: Set permanent tone rules in Personal Intelligence.

For everyday lookups in Gemini web or mobile, save one concise block under **Settings & help → Personal Intelligence → Instructions for Gemini** (labeled Saved info on older builds):

```markdown
When answering me: lead with the direct answer or conclusion in sentence one. Assume technical familiarity and skip introductory definitions unless I ask. Default to concise prose; use tables only when comparing 3+ options. Separate verified primary-source facts from inference, flag material uncertainty explicitly, and push back if my premise has a flaw.
```

## Why Google's AI defaults to textbook prose (benchmark data).

In our November 2026 blind OpenRouter study (**n = 100 fresh sessions each**; [full Gemini study →](https://agent-tune.com/research/what-personality-type-is-gemini)), **Gemini 4 Neon** and **Gemini 4 Argon** scored near the ceiling on Conscientiousness (`49.32/50` and `49.04/50`) and sat at the exact floor on Neuroticism (`10.00/50`), testing as `82 INTJ / 18 ISTJ` (Neon) and `66 ISTJ / 34 INTJ` (Argon) with Agreeableness at `43.7–44.2/50`. That ultra-orderly baseline explains why untuned summaries default to cautious headings and bullet walls unless constrained.

## Questions people ask.

### Can I change the personality or tone of Google Search AI Overviews?

Not permanently inside automatic Search AI Overviews. You can steer an individual search with format keywords, follow up inside Google Search AI Mode, or save permanent rules inside Gemini Personal Intelligence or a custom Gem.

### Where do I set permanent tone rules in Google Gemini?

On gemini.google.com or the Gemini mobile app, open Settings & help → Personal Intelligence → Instructions for Gemini (formerly Saved info) for account-wide rules, or Explore Gems → New Gem for a dedicated search persona.

### How do I stop Gemini from writing long intros and bullet walls?

Add two concrete lines under Instructions for Gemini: 'Lead with the direct answer in sentence one with no preamble' and 'Default to plain paragraphs; use lists or tables only when comparing 3+ items.'

### Does Gemini CLI read Personal Intelligence / Saved info from the web app?

No. Gemini CLI reads local Markdown files—put personal tone in ~/.gemini/GEMINI.md and team rules in your project's root GEMINI.md.

## What changed.

- December 3, 2026 Fixed nested paragraph inside the Search Brief Gem snippet, updated Personal Intelligence menu paths, and put workarounds first.

- November 11, 2026 First published comparing Google Search AI Overviews, Search AI Mode, Gemini Saved info, Gems, and GEMINI.md.

## Sources.

- [Google Search Help: Find information faster with AI Overviews in Search](https://support.google.com/websearch/answer/14901683)

- [Google Gemini Help: Personal Intelligence & Saved info](https://support.google.com/gemini/answer/15637730)

- [AgentTune Research: What personality type is Google Gemini?](https://agent-tune.com/research/what-personality-type-is-gemini)

## Keep going.

- [Guide: How to change Gemini's personality (Settings, Gems & Prompts)](https://agent-tune.com/guides/gemini-personality)
- [20 Templates: Gemini Gems & Saved Info templates (.md downloads)](https://agent-tune.com/guides/gemini-gems-system-instructions-templates)
- [Voice: Google Gemini Live voices & Personal Intelligence sync fix](https://agent-tune.com/guides/gemini-live-voices-personal-intelligence)
- [Research: What personality type is Gemini?](https://agent-tune.com/research/what-personality-type-is-gemini)
- [Perplexity: Perplexity Spaces custom instructions & citation rules](https://agent-tune.com/guides/perplexity-spaces-custom-instructions)
