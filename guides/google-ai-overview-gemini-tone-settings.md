# How to change Google AI Overview's personality (and 2 workarounds that stick).

> Answer: Automatic Google Search AI Overviews have no saved personality box—steer a search with format cues ('in 3 bullets, no intro') or follow up in Search AI Mode. For permanent rules, open Gemini → Settings → Personal Intelligence → Instructions for Gemini (formerly Saved info) or make a Search Brief skill.

Source: https://agent-tune.com/guides/google-ai-overview-gemini-tone-settings
Guide · Google & Gemini

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 22, 2026

## What you can (and can't) control across Google's four AI surfaces.

| Google AI surface | Saved tone setting? | What works today |
| --- | --- | --- |
| Google Search AI Overviews | No saved tone or prompt | Add format cues in your query (e.g., `postgres vacuum tradeoff table`) or tap the Web tab for raw links |
| Google Search AI Mode | Follow-ups in the same session | Tell the follow-up bar once: "Skip beginner definitions; use concise prose with primary sources." |
| Gemini app & web | Yes — Instructions & skills | Save global rules under Settings → Personal Intelligence → Instructions for Gemini (formerly Saved info), or build a skill ([full Gemini guide →](https://agent-tune.com/guides/gemini-personality)) |
| Gemini CLI & Code Assist | Yes — `GEMINI.md` | Put personal rules in `~/.gemini/GEMINI.md` and team rules in repo `GEMINI.md` |

Next step

[Gemini Gems are now skills: 20 templates (.md downloads) →](https://agent-tune.com/guides/gemini-gems-system-instructions-templates)

## Workaround 1: Build a 'No-Fluff Search Brief' skill in 60 seconds.

For Google-grounded answers without AI Overview fluff, open `gemini.google.com` → **Customize → Skills → Create → Create manually** (look under More if Customize is missing), name it Research Brief, add a short description, and paste this as the instructions:

```markdown
Role: Primary-source research analyst.

Rules:
1. Open with a 2-sentence answer to my question—no preamble.
2. Group supporting evidence into Verified Facts (with source names/dates) vs. Open Uncertainties.
3. Never pad answers with generic disclaimers ('consult a professional', 'it depends on your needs') unless a specific safety risk applies.
4. End with the single highest-value follow-up check if data is incomplete.
```

Or download the starter [No-Fluff Search Brief skill (.md)](https://agent-tune.com/resources/gemini/gem-no-fluff-search-brief.md) and browse [20 Gemini templates →](https://agent-tune.com/guides/gemini-gems-system-instructions-templates)

## Workaround 2: Set permanent tone rules in Personal Intelligence.

For daily lookups in Gemini, save this concise block. On the web, open **Settings → Personal Intelligence → Instructions for Gemini**. In the phone app, tap Menu and your profile picture, then Personal Intelligence. Older builds call it Saved info.

```markdown
When answering me: lead with the direct answer or conclusion in sentence one. Assume technical familiarity and skip introductory definitions unless I ask. Default to concise prose; use tables only when comparing 3+ options. Separate verified primary-source facts from inference, flag material uncertainty explicitly, and push back if my premise has a flaw.
```

## Why Google's AI defaults to textbook prose.

In our 100-run tests ([full Gemini study →](https://agent-tune.com/research/what-personality-type-is-gemini) · [how we tested](https://agent-tune.com/methods)), **Gemini 4 Neon** and **Gemini 4 Argon** scored near the top on Conscientiousness (`49.32/50` and `49.04/50`) and at the very bottom on Neuroticism (`10.00/50`), testing mostly INTJ and ISTJ. That ultra-orderly default explains why untuned summaries lean toward cautious headings and bullet walls unless you set tighter rules.

## Questions people ask

### Can I change the personality or tone of Google Search AI Overviews?

Not permanently inside automatic Search AI Overviews. You can steer one search with format keywords, follow up inside Search AI Mode, or save permanent rules in Gemini Personal Intelligence or a skill.

### Where do I set permanent tone rules in Google Gemini?

On gemini.google.com, open Settings → Personal Intelligence → Instructions for Gemini (formerly Saved info). In the phone app, tap Menu, then your profile picture, then Personal Intelligence. For a dedicated search assistant, use Customize → Skills → Create.

### How do I stop Gemini from writing long intros and bullet walls?

Add two lines under Instructions for Gemini: 'Lead with the direct answer in sentence one with no intro' and 'Use plain paragraphs by default; use lists or tables only when comparing 3+ items.'

### Does Gemini CLI read Personal Intelligence / Saved info from the web app?

No. Gemini CLI reads local Markdown files—put personal tone in ~/.gemini/GEMINI.md and team rules in your project's root GEMINI.md.

## What changed

- December 22, 2026 Added the phone app’s path to Instructions for Gemini.

- December 21, 2026 Google removed personal Gems on December 17, 2026. Workaround 1 now builds a skill (Customize → Skills → Create manually). Fixed the Gemini menu path to Settings → Personal Intelligence (there is no "& help" level).

- December 3, 2026 Fixed nested paragraph inside the Search Brief Gem snippet, updated Personal Intelligence menu paths, and put workarounds first.

- November 11, 2026 First published comparing Google Search AI Overviews, Search AI Mode, Gemini Saved info, Gems, and GEMINI.md.

## Sources

- [Google Search Help: Find information faster with AI Overviews in Search](https://support.google.com/websearch/answer/14901683)

- [Google Gemini Help: Personal Intelligence & Saved info](https://support.google.com/gemini/answer/15637730)

- [Google Gemini Help: moving from Gems to skills](https://support.google.com/gemini/answer/18560919)

- [AgentTune Research: What personality type is Google Gemini?](https://agent-tune.com/research/what-personality-type-is-gemini)

## Keep going

- [Guide: How to change Gemini's personality (Settings, skills & prompts)](https://agent-tune.com/guides/gemini-personality)
- [20 Templates: Gemini Gems are now skills: 20 templates (.md downloads)](https://agent-tune.com/guides/gemini-gems-system-instructions-templates)
- [Voice: Change Gemini Live voices on Android and iPhone](https://agent-tune.com/guides/gemini-live-voices-personal-intelligence)
