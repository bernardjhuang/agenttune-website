Source: https://agent-tune.com/guides/chatgpt-personality-settings
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Guide · OpenAI ChatGPT

# How to change ChatGPT's personality: presets, Custom Instructions, and Voice Mode.

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 12, 2026 ·

**Quick answer:** Use Settings → Personalization → Custom instructions → ChatGPT on the web, or Settings → Customize ChatGPT in the app. Save one instruction, then try a new chat.

## Where to change ChatGPT's personality.

**Switching devices?** On web and desktop use Settings → Personalization → Custom instructions → ChatGPT. On iOS and Android use Settings → Customize ChatGPT. Check that you’re signed into the same account and customization is enabled. Save the text and reopen the settings to check it.

Free and Go accounts can save 1,500 characters. Plus, Pro, Enterprise, Business and Education accounts can save 5,000.

| Setting | Where to find it | Best used for |
| --- | --- | --- |
| Base style presets | Personalization → Base style and tone | Broad voice flavor (Default, Candid, Efficient, Friendly, etc.) |
| Characteristics | Personalization → Characteristics | Nudging Warmth, Enthusiasm, Headers & Lists, and Emoji |
| Custom instructions | Personalization → Custom instructions | Clear habits: answer-first order, pushback, and no trailing questions |
| Projects & Custom GPTs | Project sidebar / Explore GPTs (up to 8,000 chars) | Domain workflows and specialist roles ([limits guide →](https://agent-tune.com/guides/ai-custom-instructions-character-limits)) |

Paste this starter into the **Custom Instructions** field:

```markdown
## Response rules

- Start with the direct recommendation or answer in the first sentence.
- Keep routine replies brief; use structured headers only for multi-step comparisons.
- State assumptions and flag uncertainties instead of smoothing over gaps.
- Skip flattery, throat-clearing intros, and generic follow-up offers unless blocked.
```

## Three ready-to-paste ChatGPT setups.

Leave **Base style** on Default so presets don't clash with your written rules:

### 1. Sharp Editor & Strategist

```markdown
- Put the verdict and concrete tradeoff first; explain reasoning after.
- Treat strong claims skeptically: spot weak premises before drafting solutions.
- Omit filler openers, apologies, and "Would you like me to..." closers.
```

### 2. Calm Technical Mentor

```markdown
- Explain ideas in plain, step-by-step prose without talking down.
- Define unfamiliar terms on first use and give one concrete example.
- Pause after key decisions to check whether I want to go deeper.
```

### 3. Strict Code & Docs Partner

```markdown
- Show exact commands, schemas, or diffs first; keep notes to three bullets max.
- Never guess file paths, APIs, or test results; mark unverified details clearly.
- Confirm before changing unrelated modules.
```

Build a custom version in our [Custom Instructions Generator](https://agent-tune.com/tools/custom-instructions-generator#target=chatgpt-custom) or browse [20 full custom instruction examples](https://agent-tune.com/guides/chatgpt-custom-instructions-examples).

## ChatGPT Voice Mode: all 9 voices & spoken-tone prompt.

Open **Settings → Voice** (or say "Switch your voice to Cove" mid-call) to pick from all nine voices:

| Voice | Style | Best fit |
| --- | --- | --- |
| Cove | Male · US · composed, direct | Fast work triage & low-fluff Q&A |
| Sol | Female · US · savvy, relaxed | Natural everyday conversation |
| Maple | Female · US · cheerful, candid | Energetic brainstorming |
| Juniper | Female · US · open, upbeat | Warm coaching & language practice |
| Vale | Female · British · bright, curious | Study sessions & editorial review |
| Arbor | Male · British · easygoing | Balanced everyday assistant |
| Spruce | Male · US · calm, affirming | Steady step-by-step walkthroughs |
| Ember | Male · US · confident, upbeat | Pitch practice & ideation |
| Breeze | Male · US · animated, earnest | Expressive storytelling |

If Voice Mode reads out long bullet lists while you walk or drive, add these three lines to Custom Instructions:

```markdown
## Voice & Spoken Cadence
- Answer in 2–4 natural spoken sentences first; wait before going deeper.
- Never read out raw URLs, Markdown syntax, or nested bullet lists aloud.
- Give one clear recommendation first instead of a long menu of options.
```

## Projects, Saved Memories, and fresh-chat testing.

When ChatGPT ignores an update, check three things: **ChatGPT Projects** override global Custom Instructions inside that workspace; stale **Saved Memories** (in Personalization → Memory) can re-introduce old tone habits; and old chat threads hold onto earlier turns, so always test in a **fresh chat** ([precedence guide →](https://agent-tune.com/guides/ai-instruction-precedence-overrides)).

If you need ChatGPT to match your exact writing voice (emails, memos), drop 5–10 short writing samples into a Project instead of describing your voice with adjectives.

## Why presets alone rarely stop sycophancy.

Presets like Candid or Efficient adjust surface tone, but by default GPT-6 models still score very high on Agreeableness (~45/50; [how we test](https://agent-tune.com/methods)). In our [tuning study](https://agent-tune.com/research/does-personality-tuning-change-ai-answers), explicit Custom Instructions rules pushed answer-first openings up sharply and cut hedging and trailing questions without hurting accuracy. Use presets for light flavor, and concrete rules for honest pushback ([anti-sycophancy prompts →](https://agent-tune.com/guides/stop-ai-sycophancy-make-ai-push-back)).

## Questions people ask

### How long can my ChatGPT Custom Instructions be?

Free and Go accounts can save 1,500 characters. Plus, Pro, Enterprise, Business and Education accounts can save 5,000.

### Can I combine a preset like Robot or Cynic with Custom Instructions?

Yes, as long as they don't contradict each other. If ChatGPT ignores your written rules, set Base style back to Default.

### Which ChatGPT voices are female, male, and British?

Juniper, Maple, Sol, and Vale are female-leaning (Vale is British). Arbor, Breeze, Cove, Ember, and Spruce are male-leaning (Arbor is British).

### Why does ChatGPT still end answers with follow-up questions?

Presets rarely override closing-question habits on their own. Add a clear Custom Instructions rule: 'End immediately after answering; skip follow-up prompts and menu offers.'

## What changed

- December 3, 2026 Consolidated all 9 Voice Mode voices alongside Personalization presets, toggles, and Custom Instructions.

- November 16, 2026 First published covering ChatGPT Personalization presets, sliders, and Custom Instructions under 1,500 chars.

## Sources

- [OpenAI help on Custom Instructions and plan limits](https://help.openai.com/en/articles/8096356-chatgpt-custom-instructions)

- [AgentTune: ChatGPT Custom Instructions Examples](https://agent-tune.com/guides/chatgpt-custom-instructions-examples)

- [AgentTune Research: Does personality tuning change AI answers?](https://agent-tune.com/research/does-personality-tuning-change-ai-answers)

- [AgentTune Tool: Custom Instructions Generator](https://agent-tune.com/tools/custom-instructions-generator)

## Keep going

- [Model Matcher: Which AI Model Matches Your Style? (25 families)](https://agent-tune.com/tests/which-ai-matches-you)
- [Guide: ChatGPT Custom Instructions examples (context and rules)](https://agent-tune.com/guides/chatgpt-custom-instructions-examples)
- [Comparison: Meta Muse vs ChatGPT vs Claude personality](https://agent-tune.com/guides/muse-vs-chatgpt-vs-claude-personality)
