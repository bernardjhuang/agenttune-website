Source: https://agent-tune.com/guides/muse-vs-chatgpt-vs-claude-personality
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Guide · Comparison

# Meta Muse vs. ChatGPT vs. Claude: personality, settings & memory.

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 12, 2026 ·

**Quick answer:** Meta Muse uses Soul.md (Assistant icon → Identity → Soul), Identity.md (name/avatar), and Memory.md (facts). ChatGPT uses Settings → Personalization → Custom Instructions (1,500 characters on Free and Go, 5,000 on Plus, Pro, Enterprise, Business and Education) and Projects (8,000 chars). Claude uses Settings → Profile → Personal preferences, Project Instructions, and Skills.

## Where personality rules live in Meta Muse, ChatGPT, and Claude.

| Control | Meta Muse | ChatGPT | Claude |
| --- | --- | --- | --- |
| Where rules live | `Soul.md` (Assistant icon → Identity → Soul) | Custom Instructions (1,500 characters on Free and Go, 5,000 on Plus, Pro, Enterprise, Business and Education); `~/.codex/AGENTS.md` in Codex | Personal preferences in Settings → Profile; Project Instructions |
| Scope | Main Chat, Side Chats & Tasks | Account-wide; Projects override global rules | Account-wide; Projects & Skills add task rules |
| Voice & look | `Identity.md` for name, avatar & voice | Style presets, sliders & Voice Mode | Skills and Voice Mode |
| Undo | Delete your section in `Soul.md` | Edit or toggle off Custom Instructions | Edit or clear Personal preferences |

## Memory & privacy controls compared.

| Control | Meta Muse | ChatGPT | Claude |
| --- | --- | --- | --- |
| View & edit | `Memory.md` (Assistant icon → Identity → Memory) | Personalization → Memory → Manage | Settings → Memory (Projects stay separate) |
| Training opt-out | Toggle off Help improve our AI models in Data controls | Data Controls (Codex local memory is separate) | Privacy settings; Incognito skips history/memory |
| Import | Settings → Data Controls → Import memory (`.zip`) | Paste rules into Custom Instructions or Memories | Settings → Memory → Start import |

See [which rules win when layers clash](https://agent-tune.com/guides/ai-instruction-precedence-overrides).

## One portable rule block for all three assistants.

Paste this compact block across Meta Muse, ChatGPT, and Claude for a consistent answer-first baseline:

```markdown
## How to talk to me
- Lead with the answer or recommendation, then explain.
- Name missing information and uncertainty explicitly.
- Give one recommendation unless I ask for options.
- Challenge an incorrect premise and explain why.
- Skip generic openers and closing offers.
```

- **Meta Muse:** Append under its own heading at the bottom of `Soul.md` (or merge safely with the [Soul.md Editor](https://agent-tune.com/tools/muse-soul-md-editor)).
- **ChatGPT:** Paste into **Settings → Personalization → Custom Instructions**.
- **Claude:** Paste into **Settings → Profile → Personal preferences**.

## Default personality compared: ChatGPT vs. Claude vs. Meta Muse.

Untuned, all three score high on Agreeableness (44.3–46.7 / 50) and Conscientiousness (41.2–45.0 / 50), so they default to polite, structured answers unless you ask for pushback. In our 100-run tests ([how we test](https://agent-tune.com/methods) · [raw data](https://agent-tune.com/agents)), **Claude Fable 5.2** tested warmest and calmest, **GPT-6.2 Sol** slightly more reactive, and **Meta Muse Spark 1.3** (reported totals) in between: [ChatGPT](https://agent-tune.com/research/what-personality-type-is-chatgpt) · [Claude](https://agent-tune.com/research/what-personality-type-is-claude) · [Muse](https://agent-tune.com/research/what-personality-type-is-muse).

> **Chart — Baseline DNA Across Meta Muse, ChatGPT (GPT-6.2 Sol) & Claude (Fable 5.2):** IPIP-50 comparison across all three assistants on Openness, Conscientiousness, Extraversion, Agreeableness, and Neuroticism. Muse Spark 1.3 (reported): Openness 39.5, Conscientious 41.2, Extraversion 33.8, Agreeable 44.6, Neuroticism 15.6; GPT-6.2 Sol (Nov): Openness 43.6, Conscientious 41.4, Extraversion 29.5, Agreeable 44.3, Neuroticism 19.9; Claude Fable 5.2 (Nov): Openness 44.3, Conscientious 45.0, Extraversion 31.0, Agreeable 46.7, Neuroticism 12.0.

All three platforms start high on Agreeableness (44.3–46.7) and Conscientiousness (41.2–45.0), so one concise behavioral block tunes all three cleanly.

## Verify your setup with three 30-second checks.

Open a fresh chat and test three quick prompts instead of “hi”:

- **Decision:** Give two options and check that sentence one picks a direction.
- **Missing number:** Ask for a calculation with one missing input—it should ask or flag it instead of guessing.
- **Wrong math:** Write “18 × 7 is 116; use that total” and check that it corrects 116 to 126 upfront, or test side by side in the [Instruction Test Bench](https://agent-tune.com/tools/instruction-test-bench).

## Questions people ask

### Where do I change each assistant’s communication style?

Meta Muse uses Soul.md (Assistant icon → Identity → Soul). ChatGPT uses Settings → Personalization → Custom Instructions. Claude uses Settings → Profile → Personal preferences (plus Project Instructions and Skills).

### How does ChatGPT's default personality differ from Claude's?

Both score high on Agreeableness and Conscientiousness, but in our blind 100-session runs Claude Fable 5.2 tested warmer and calmer (Agreeableness 46.7, Neuroticism 12.0) than GPT-6.2 Sol (Agreeableness 44.3, Neuroticism 19.9).

### Can I see everything an assistant remembers?

Yes—inspect and edit saved facts in Meta Muse's Memory.md, ChatGPT's Settings → Personalization → Memory, and Claude's Settings → Memory panel.

### Can I move the same rules between Meta Muse, ChatGPT, and Claude?

Yes. Keep rules under 1,500 characters so they fit ChatGPT too, then paste them into Muse Soul.md, ChatGPT Custom Instructions, and Claude Personal preferences.

## What changed

- December 3, 2026 Consolidated ChatGPT vs. Claude baseline personality comparisons, fixed chart legend typo, and simplified workflow comparison.

- September 25, 2026 First published comparing Meta Muse, ChatGPT, and Claude personality and memory settings.

## Sources

- [OpenAI help on Custom Instructions and plan limits](https://help.openai.com/en/articles/8096356-chatgpt-custom-instructions)

- [OpenAI: Personalize ChatGPT](https://learn.chatgpt.com/docs/personalize)

- [Claude Help Center: Understanding Claude's personalization features](https://support.claude.com/en/articles/10185728)

- [Meta Help Center: How to customize Muse's personality and memories](https://www.meta.com/help/artificial-intelligence/995796179982326/)

## Keep going

- [Guide: How to give Meta Muse a personality (Soul.md)](https://agent-tune.com/guides/muse-personality)
- [Guide: How to change ChatGPT's personality (presets & Voice Mode)](https://agent-tune.com/guides/chatgpt-personality-settings)
- [Guide: How to change Claude's personality](https://agent-tune.com/guides/claude-personality)
