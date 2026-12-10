Source: https://agent-tune.com/guides/claude-voice-mode-voices
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Guide · Claude Voice Mode

# How to change Claude’s voice on mobile, web, and desktop.

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 3, 2026 ·

**Quick answer:** On iPhone or Android, open Voice Mode (waveform icon) and tap the bottom-left settings button—or go to Initials → Settings → Voice—to pick from 5 voices and adjust speed. On web or desktop, open Settings → Capabilities → Voice settings.

## Where to change Claude’s voice.

- **iPhone & Android:** Tap the **Voice Mode waveform icon**, then tap the bottom-left **Settings** icon (or initials → **Settings → Voice**) to preview voices and pick **Slow, Normal, or Fast** speed.
- **Web & Desktop:** Click your initials → **Settings → Capabilities → Voice settings** (or **Settings → General** on older versions).

### All 5 Claude voices compared

| Voice | Sound & register | Best fit |
| --- | --- | --- |
| Buttery | Warm, conversational (female-leaning) | Brainstorming & coaching |
| Airy | Brisk, crisp, neutral (female-leaning) | Quick Q&A on the move |
| Mellow | Calm, lower pitch (male-leaning) | Steady planning talks |
| Glassy | Clear, bright articulation | Spoken summaries & walkthroughs |
| Rounded | Full, grounded British cadence | Editorial review & natural dialogue |

Loading interactive Claude voice & tone matcher…

## Make Voice Mode sound natural with 3 rules.

Voice presets only change pitch and accent—Voice Mode still speaks Claude's written text aloud, so Markdown tables and nested bullets sound clunky. Add this block to **Settings → Profile → Personal preferences**:

```markdown
# Voice-Mode friendly brevity
- Answer in 2–4 natural spoken sentences first, then ask if I want detail.
- Skip Markdown tables, nested bullet lists, and raw URLs unless I ask.
- Lead with the main takeaway without warm-up filler.
```

In our [tuning study](https://agent-tune.com/research/does-personality-tuning-change-ai-answers) ([how we test](https://agent-tune.com/methods)), concrete brevity rules boosted answer-first replies and cut trailing questions sharply without hurting accuracy. See [How to Change Claude’s Personality](https://agent-tune.com/guides/claude-personality) or build your own in the [Generator →](https://agent-tune.com/tools/custom-instructions-generator#target=claude-personal)

## Claude vs. ChatGPT and Gemini Live voices.

| Assistant | Voices | Guide |
| --- | --- | --- |
| Claude Voice Mode | 5 English voices (Buttery, Airy, Mellow, Glassy, Rounded) + 3 speeds | [Written Personal Preferences →](https://agent-tune.com/guides/claude-personality) |
| ChatGPT Voice Mode | 9 voices (Sol, Cove, Maple, Vale, Arbor, Breeze, Ember, Juniper, Spruce) | [ChatGPT Voice Mode →](https://agent-tune.com/guides/chatgpt-personality-settings#chatgpt-voice-mode-voices) |
| Google Gemini Live | 8+ voices under Settings → Gemini’s voice | [Gemini Live voices →](https://agent-tune.com/guides/gemini-live-voices-personal-intelligence) |

## Questions people ask

### How do I pick a female, male, or British voice in Claude?

Open Voice settings on mobile or web/desktop. Pick Buttery or Airy for female-leaning voices, Mellow for a calm male-leaning voice, Glassy for bright articulation, or Rounded for a British accent.

### How do I change Claude's voice on iPhone or Android?

Tap the Voice Mode waveform icon and open the bottom-left settings button, or tap Initials → Settings → Voice to switch voices and playback speed.

### Do Claude Personal Preferences affect Voice Mode?

Yes. Personal Preferences sync across web, desktop, and mobile, so a 2–4 sentence spoken-brevity rule stops Voice Mode from reading long lists aloud.

## What changed

- December 3, 2026 Streamlined voice table, moved spoken-brevity prompt up, and tightened prose.

- November 11, 2026 Published Claude Voice Mode presets and mobile/web menu paths.

## Sources

- [Anthropic Help Center: Understanding Claude's personalization features](https://support.claude.com/en/articles/10185728-understanding-claude-s-personalization-features)

- [AgentTune Guide: How to change Claude's personality](https://agent-tune.com/guides/claude-personality)

- [AgentTune Study: Does personality tuning change AI answers?](https://agent-tune.com/research/does-personality-tuning-change-ai-answers)

## Keep going

- [Pillar guide: Change Claude's personality: Settings & 7 prompts](https://agent-tune.com/guides/claude-personality)
- [Comparison: ChatGPT Voice Mode: all 9 voices & tone](https://agent-tune.com/guides/chatgpt-personality-settings)
- [Comparison: Google Gemini Live voices & Personal Intelligence sync](https://agent-tune.com/guides/gemini-live-voices-personal-intelligence)
