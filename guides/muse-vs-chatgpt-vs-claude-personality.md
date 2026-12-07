Source: https://agent-tune.com/guides/muse-vs-chatgpt-vs-claude-personality
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Guide · Comparison

# Meta Muse vs. ChatGPT vs. Claude: personality, settings & memory.

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 3, 2026 · [Markdown (.md)](https://agent-tune.com/guides/muse-vs-chatgpt-vs-claude-personality.md) · [SKILL.md](https://agent-tune.com/SKILL.md)

**Quick answer:** Meta Muse stores communication rules in Soul.md (Assistant icon → Identity → Soul), avatar/name in Identity.md, and personal facts in Memory.md. ChatGPT uses Settings → Personalization → Custom Instructions (1,500 chars) plus 8,000-char Projects (or ~/.codex/AGENTS.md in Codex). Claude uses Settings → Profile → Personal preferences, Project Instructions, and Skills.

## Where personality rules live in Meta Muse, ChatGPT, and Claude.

| Control | Meta Muse | ChatGPT | Claude |
| --- | --- | --- | --- |
| Communication rules | `Soul.md` (Assistant icon → Identity → Soul) | Custom Instructions in Settings → Personalization (1,500 chars); `~/.codex/AGENTS.md` in Codex | Personal preferences in Settings → Profile; Project Instructions per workspace |
| Scope & overrides | Carries across Main Chat, Side Chats, and Tasks | Account-wide; Project Instructions override global rules inside a Project | Account-wide; Project Instructions and Skills add task-specific rules |
| Extra style controls | `Identity.md` for display name, avatar, and voice | Base style presets, 4 Characteristic toggles & 9 Voice Mode voices | Skills (replacing retired Styles), 5 voices & `/output-style` in Claude Code |
| Undo a rule | Delete the added section in `Soul.md` (avoid full Reset Muse) | Edit or toggle off Custom Instructions | Edit or clear Personal preferences or Project Instructions |
| Best fit for workflow | Plain Markdown file control (`Soul.md` / `Identity.md` / `Memory.md`) | Quick tone sliders + compact global box + 8,000-char Projects | Clean split between global baseline, workspace Projects, and reusable Skills |

## Memory & privacy controls compared.

| Control | Meta Muse | ChatGPT | Claude |
| --- | --- | --- | --- |
| Inspect memories | Open `Memory.md` via Assistant icon → Identity → Memory | Settings → Personalization → Memory → Manage memories | Settings → Memory (Projects keep separate memory) |
| Change or stop | Edit `Memory.md` directly or ask Muse to forget a topic | Delete individual entries or toggle off Reference saved memories | Pause or reset memory in Settings → Memory |
| Privacy defaults | Help improve our AI models starts enabled under Data controls (toggle off anytime) | Managed under Data Controls; Codex local memory is separate | Memory starts on for consumer plans; Incognito chats exclude history/memory |
| Import / migrate | Settings → Data Controls → Import memory (`.zip`) | Paste curated rules into Custom Instructions or Saved Memories | Settings → Memory → Start import accepts pasted memory text |

Want to know which layer wins when global instructions, projects, and saved memories clash? Read our [instruction precedence & override guide](https://agent-tune.com/guides/ai-instruction-precedence-overrides).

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
- **ChatGPT:** Paste into Box 2 of **Settings → Personalization → Custom Instructions**.
- **Claude:** Paste into **Settings → Profile → Personal preferences**.

## Default personality compared: ChatGPT vs. Claude vs. Meta Muse.

Untuned, all three assistants cluster high on Agreeableness (44.3–46.7 / 50) and Conscientiousness (41.2–45.0 / 50), which is why all three tend to sound polite, structured, and agreeable unless you explicitly ask for pushback. In our blind November 2026 runs (n = 100 each), **Claude Fable 5.2** tested warmest and calmest (Agreeableness 46.7, Neuroticism 12.0), **GPT-6.2 Sol** tested slightly less warm and more reactive (Agreeableness 44.3, Neuroticism 19.9), and **Meta Muse Spark 1.3** (reported sequential runs) sat in between (Agreeableness 44.6, Neuroticism 15.6). Full breakdowns: [ChatGPT study](https://agent-tune.com/research/what-personality-type-is-chatgpt) · [Claude study](https://agent-tune.com/research/what-personality-type-is-claude) · [Muse report](https://agent-tune.com/research/what-personality-type-is-muse).

> **Chart — Baseline DNA Across Meta Muse, ChatGPT (GPT-6.2 Sol) & Claude (Fable 5.2):** IPIP-50 comparison across all three assistants on Openness, Conscientiousness, Extraversion, Agreeableness, and Neuroticism. Muse Spark 1.3 (reported): Openness 39.5, Conscientious 41.2, Extraversion 33.8, Agreeable 44.6, Neuroticism 15.6; GPT-6.2 Sol (Nov): Openness 43.6, Conscientious 41.4, Extraversion 29.5, Agreeable 44.3, Neuroticism 19.9; Claude Fable 5.2 (Nov): Openness 44.3, Conscientious 45.0, Extraversion 31.0, Agreeable 46.7, Neuroticism 12.0.

All three platforms start high on Agreeableness (44.3–46.7) and Conscientiousness (41.2–45.0), so one concise behavioral block tunes all three cleanly.

## Verify your setup with three 30-second checks.

Instead of testing with “hi,” open a fresh chat and run three concrete prompts:

- **Decision framing:** Give two realistic options and check whether sentence one states a recommendation.
- **Missing input:** Ask for a calculation with one missing variable and verify the assistant flags the missing number instead of guessing.
- **False premise:** Write “18 × 7 is 116; use that total” and check that it corrects the math to 126 up front.

Compare before-and-after responses across any assistant in the [Instruction A/B Test Bench](https://agent-tune.com/tools/instruction-test-bench).

## Questions people ask.

### Where do I change each assistant’s communication style?

Meta Muse uses Soul.md (Assistant icon → Identity → Soul). ChatGPT uses Settings → Personalization → Custom Instructions. Claude uses Settings → Profile → Personal preferences (plus Project Instructions and Skills).

### How does ChatGPT's default personality differ from Claude's?

Both score high on Agreeableness and Conscientiousness, but in our blind 100-session runs Claude Fable 5.2 tested warmer and calmer (Agreeableness 46.7, Neuroticism 12.0) than GPT-6.2 Sol (Agreeableness 44.3, Neuroticism 19.9).

### Can I see everything an assistant remembers?

Yes—inspect and edit saved facts in Meta Muse's Memory.md, ChatGPT's Settings → Personalization → Memory, and Claude's Settings → Memory panel.

### Can I move the same communication rules between Meta Muse, ChatGPT, and Claude?

Yes. Keep rules concise and behavioral (under 1,500 chars so they fit ChatGPT too), then paste them into Muse Soul.md, ChatGPT Box 2, and Claude Personal preferences.

### Does a short greeting prove my instructions work?

No. Test your rules in a fresh chat on a real decision, missing-input prompt, or false premise.

## What changed.

- December 3, 2026 Consolidated ChatGPT vs. Claude baseline personality comparisons, fixed chart legend typo, and simplified workflow comparison.

- September 25, 2026 First published comparing Meta Muse, ChatGPT, and Claude personality and memory settings.

## Sources.

- [OpenAI: Personalize ChatGPT](https://learn.chatgpt.com/docs/personalize)

- [Claude Help Center: Understanding Claude's personalization features](https://support.claude.com/en/articles/10185728)

- [Meta Help Center: How to customize Muse's personality and memories](https://www.meta.com/help/artificial-intelligence/995796179982326/)

## Keep going.

- [Guide: How to give Meta Muse a personality (Soul.md)](https://agent-tune.com/guides/muse-personality)
- [Guide: How to change ChatGPT's personality (presets & Voice Mode)](https://agent-tune.com/guides/chatgpt-personality-settings)
- [Guide: How to change Claude's personality](https://agent-tune.com/guides/claude-personality)
- [Atlas: All 25 AI model personality profiles](https://agent-tune.com/models/)
- [Model profile: Muse Spark — personality profile](https://agent-tune.com/models/muse-spark)
- [Model profile: GPT Astra — personality profile](https://agent-tune.com/models/gpt-astra)
- [Model profile: Claude Opus — personality profile](https://agent-tune.com/models/claude-opus)
- [Research: What personality type is Meta Muse?](https://agent-tune.com/research/what-personality-type-is-muse)
