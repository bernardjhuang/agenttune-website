Source: https://agent-tune.com/guides/claude-voice-mode-voices
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.

Guide · Claude Voice Mode

# How to change Claude’s voice on mobile, web, and desktop.

By Bernard Huang · Updated December 3, 2026 · [Markdown (.md)](https://agent-tune.com/guides/claude-voice-mode-voices.md) · [SKILL.md](https://agent-tune.com/SKILL.md)

**Quick answer:** On iOS or Android, open Voice Mode (waveform icon) and tap the bottom-left settings button—or go to Initials → Settings → Voice—to pick from Claude's 5 voices and adjust speed. On web or desktop, open Settings → Capabilities → Voice settings.

## Where to change Claude’s voice (mobile, web & desktop).

- **iPhone & Android:** Tap the **Voice Mode waveform icon** next to the message bar, then tap the **Settings icon** at the bottom-left (or tap your initials → **Settings → Voice**). Preview each voice and pick **Slow, Normal, or Fast** speed.
- **Web (`claude.ai`) & Claude Desktop:** Click your profile initials (bottom-left) → **Settings → Capabilities → Voice settings** (or **Settings → General** on older app versions) and save your selection.

### All 5 Claude voices compared (female, male & British)

| Voice preset | Sound & register | Best paired with |
| --- | --- | --- |
| Buttery | Warm, smooth, conversational (female-leaning) | Thinking out loud, brainstorming, and coaching |
| Airy | Light, brisk, crisp and neutral (female-leaning) | Fast Q&A and concise factual lookups on the move |
| Mellow | Calm, measured, lower pitch (male-leaning) | Longer planning discussions and steady pacing |
| Glassy | Clear, poised, brighter articulation | Spoken summaries and technical walkthroughs |
| Rounded | Full, grounded British-accented cadence | Editorial critique and natural spoken dialogue |

Loading interactive Claude voice & tone matcher…

Enable JavaScript to use the interactive Claude voice matcher, or copy the spoken-tone rules below.

## Fix robotic Voice Mode replies with 3 Personal Preference rules.

Changing a voice preset only changes pitch and accent—Voice Mode still reads Claude’s written output aloud, so Markdown tables and nested bullets sound awkward when spoken. Paste this short block into **Settings → Profile → Personal preferences** (synced across mobile, web, and desktop):

```markdown
# Voice-Mode friendly brevity
- Answer in 2–4 natural spoken sentences first, then ask if I want detail.
- Avoid Markdown tables, deeply nested bullet lists, and raw URLs unless I ask.
- Lead with the takeaway cleanly without warm-up filler.
```

In our [controlled tuning pilot](https://agent-tune.com/research/does-personality-tuning-change-ai-answers), explicit brevity rules lifted answer-first openings from **14/20 to 19/20** and cut trailing follow-up questions by more than 70% without hurting accuracy. Need full written setups too? See [How to Change Claude’s Personality](https://agent-tune.com/guides/claude-personality) or customize in the [Custom Instructions Generator →](https://agent-tune.com/tools/custom-instructions-generator#target=claude-personal)

## How Claude’s voices compare with ChatGPT and Gemini Live.

| Assistant | Available voices | Voice & tone guide |
| --- | --- | --- |
| Claude Voice Mode | 5 English voices (Buttery, Airy, Mellow, Glassy, Rounded) + 3 speeds | [Written Personal Preferences →](https://agent-tune.com/guides/claude-personality) |
| ChatGPT Voice Mode | 9 voices (Sol, Cove, Maple, Vale, Arbor, Breeze, Ember, Juniper, Spruce) | [ChatGPT Voice Mode voices →](https://agent-tune.com/guides/chatgpt-personality-settings#chatgpt-voice-mode-voices) |
| Google Gemini Live | 8+ Gemini Live voices under Settings → Gemini’s voice | [Gemini Live voices guide →](https://agent-tune.com/guides/gemini-live-voices-personal-intelligence) |

## Questions people ask.

### How do I change Claude's voice to female or male, or pick a British accent?

Open Voice Mode (waveform icon) and tap the bottom-left settings button on mobile—or go to Settings → Capabilities → Voice settings on web or desktop. Pick Buttery or Airy for female-leaning voices, Mellow for a calm male-leaning voice, Glassy for bright articulation, or Rounded for a British accent.

### How do I change Claude's voice on the iPhone or Android app?

Tap the Voice Mode waveform icon in the mobile composer and open its bottom-left settings button, or tap your initials → Settings → Voice to choose a voice and pick Slow, Normal, or Fast playback speed.

### Do my Claude Personal Preferences affect Voice Mode replies?

Yes. Personal Preferences sync across claude.ai web, desktop, and mobile apps. Adding a 2–4 sentence spoken-brevity rule prevents Voice Mode from reading long bullet lists aloud.

## What changed.

- December 3, 2026 Streamlined voice comparison table, moved spoken-brevity prompt up, and consolidated brevity pilot findings.

- November 11, 2026 Published Claude Voice Mode presets (Buttery, Airy, Mellow, Glassy, Rounded) and mobile/web menu paths.

## Sources.

- [Anthropic Help Center: Understanding Claude's personalization features](https://support.claude.com/en/articles/10185728-understanding-claude-s-personalization-features)

- [AgentTune Guide: How to change Claude's personality](https://agent-tune.com/guides/claude-personality)

- [AgentTune Study: Does personality tuning change AI answers?](https://agent-tune.com/research/does-personality-tuning-change-ai-answers)

## Keep going.

- [Pillar guide: Change Claude's personality: Settings & 7 prompts](https://agent-tune.com/guides/claude-personality)
- [Comparison: ChatGPT Voice Mode: all 9 voices & tone](https://agent-tune.com/guides/chatgpt-personality-settings)
- [Comparison: Google Gemini Live voices & Personal Intelligence sync](https://agent-tune.com/guides/gemini-live-voices-personal-intelligence)
- [Free builder: Custom Instructions Generator for Claude](https://agent-tune.com/tools/custom-instructions-generator#target=claude-personal)
