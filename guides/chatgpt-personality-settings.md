Source: https://agent-tune.com/guides/chatgpt-personality-settings
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Guide · OpenAI ChatGPT

# How to change ChatGPT's personality: presets, Custom Instructions, and Voice Mode.

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 3, 2026 · [Markdown (.md)](https://agent-tune.com/guides/chatgpt-personality-settings.md) · [SKILL.md](https://agent-tune.com/SKILL.md)

**Quick answer:** Open Settings → Personalization in ChatGPT to choose a Base style preset, adjust Warmth/Enthusiasm/Emoji toggles, and paste concrete rules into Custom Instructions (1,500 chars per box). To change how ChatGPT sounds aloud, open Settings → Voice and pick from 9 voices.

## Where to change ChatGPT's personality (Settings → Personalization).

ChatGPT stacks three account-wide personalization controls alongside workspace-specific Projects and Custom GPTs:

| Layer | Where to find it | Limit & scope | Best controlled here |
| --- | --- | --- | --- |
| Base style & tone presets | Settings → Personalization → Base style and tone | One global preset | Broad voice flavor (Efficient, Candid, Friendly, Professional, Cynic, Robot) |
| Characteristic toggles | Settings → Personalization → Characteristics | More / Default / Less | Warmth, Enthusiasm, Headers & Lists, and Emoji |
| Custom instructions (Box 1 & 2) | Settings → Personalization → Custom instructions | 1,500 chars/box · new chats | Checkable rules: answer-first order, pushback, and no trailing questions |
| Projects & Custom GPTs | Project sidebar / Explore GPTs → Configure | Up to 8,000 chars · scoped | Domain workflows, repo rules, and specialist personas ([8,000-char guide →](https://agent-tune.com/guides/ai-custom-instructions-character-limits)) |

Paste this starter block into Box 2 (**How would you like ChatGPT to respond?** — under 450 characters):

```markdown
## Response rules

- Start with the direct recommendation or answer in the first sentence.
- Keep routine replies brief; use structured headers only for multi-step comparisons.
- State assumptions and flag uncertainties instead of smoothing over gaps.
- Skip flattery, throat-clearing intros, and generic follow-up offers unless the task is blocked.
```

## Three ready-to-paste ChatGPT setups under 600 characters.

Pick the Box 2 block closest to how you work, or leave **Base style** on Default so your written rules stay in full control:

### 1. Sharp Editor & Strategist (pair with Candid or Default)

```markdown
- Put the verdict and concrete tradeoff first; explain rationale after.
- Treat strong claims skeptically: identify weak premises before drafting solutions.
- Omit filler openers, apologies, and &ldquo;Would you like me to...&rdquo; closers.
```

### 2. Calm Technical Mentor (pair with Friendly or Default)

```markdown
- Explain concepts in plain step-by-step prose without talking down.
- Define domain jargon on first use and give one concrete minimal example.
- Pause after key decision points to confirm whether I want to go deeper.
```

### 3. Strict Code & Docs Partner (pair with Efficient)

```markdown
- Output exact commands, schemas, or diffs first; keep commentary to three bullets max.
- Never invent file paths, APIs, or test results; mark unverified details explicitly.
- Wait for confirmation before expanding scope across unrelated modules.
```

Want a block auto-sized under 1,500 characters for your exact preferences? Use the [Custom Instructions Generator](https://agent-tune.com/tools/custom-instructions-generator#target=chatgpt-custom) or browse [20 full Box 1 + Box 2 examples](https://agent-tune.com/guides/chatgpt-custom-instructions-examples).

## ChatGPT Voice Mode: all 9 voices & spoken-cadence prompt.

Open **Settings → Voice** (on iOS, Android, desktop, or web)—or say &ldquo;Switch your voice to Cove&rdquo; mid-call—to choose from all nine built-in voices:

| Voice | Register & accent | Voice character | Best fit |
| --- | --- | --- | --- |
| Cove | Male · US | Composed and direct | Fast work triage, technical Q&A, low-fluff briefs |
| Sol | Female · US | Savvy and relaxed | Natural daily conversation and strategy check-ins |
| Maple | Female · US | Cheerful and candid | Energetic brainstorming and candid sounding board |
| Juniper | Female · US | Open and upbeat | Warm coaching, language practice, friendly pacing |
| Vale | Female · British | Bright and inquisitive | Study sessions, Socratic questioning, editorial review |
| Arbor | Male · British | Easygoing and versatile | Balanced everyday assistant across casual and work topics |
| Spruce | Male · US | Calm and affirming | Unhurried troubleshooting and step-by-step walkthroughs |
| Ember | Male · US | Confident and optimistic | Pitch practice, product framing, and rapid ideation |
| Breeze | Male · US | Animated and earnest | Expressive storytelling and casual back-and-forth |

Voice Mode inherits your Custom Instructions. If ChatGPT reads out long bulleted walls while you drive or walk, add these three lines to Box 2:

```markdown
## Voice & Spoken Cadence
- Answer in 2–4 natural spoken sentences first; wait for me to ask before going deeper.
- Never read out raw URLs, markdown syntax, or nested bullet lists aloud.
- Give one clear recommendation first instead of an unranked list of options.
```

## Projects, Saved Memories, writing samples & cross-device sync.

When ChatGPT ignores a new setting, it is almost always a layer conflict or an old thread:

| Layer | Limit | How it interacts on conflict |
| --- | --- | --- |
| Global Custom Instructions | 1,500 chars/box | Baseline default across normal chats (syncs across web, iOS, Android & desktop) |
| ChatGPT Project Instructions | Up to 8,000 chars + files | Overrides conflicting global Custom Instructions inside that Project |
| Saved Memories | Per-entry facts | Check Personalization → Memory and delete stale tone entries that keep resurfacing ([precedence guide →](https://agent-tune.com/guides/ai-instruction-precedence-overrides)) |

- **Start a fresh thread to test:** Older turns inside an existing chat anchor the previous style, and mobile apps may need one relaunch to pick up Personalization edits.
- **Writing samples vs. rules:** Paste 5–10 short writing samples inside a Project when output must match your exact voice (emails, memos). Use Box 2 rules to control how ChatGPT thinks, pushes back, and structures replies.

## Why presets alone rarely stop sycophancy or trailing questions.

Presets like Candid or Efficient adjust surface phrasing, but they rarely stop agreeable validation or trailing follow-up menus on their own. In our September 2026 study (100 fresh sessions per model), unprompted GPT-6 Astra scored **45.07 / 50** and GPT-6 Sol scored **44.99 / 50** on Big Five Agreeableness, while DISC Dominance sat at **5.12–5.42 / 20**.

Adding explicit behavioral rules in our controlled pilot raised answer-first openings from **14/20 to 19/20**, cut hedges from **0.35 to 0.05 per reply**, and reduced trailing questions from **0.90 to 0.25** without hurting accuracy. Use the preset for light flavor, and rely on concrete Custom Instructions rules for pushback ([anti-sycophancy prompts →](https://agent-tune.com/guides/stop-ai-sycophancy-make-ai-push-back)).

## Questions people ask.

### Where did Custom Instructions move in ChatGPT?

Custom Instructions live inside Settings → Personalization alongside Base style and tone presets and Characteristic toggles, keeping the same two 1,500-character boxes for context about you and how ChatGPT should respond.

### Can I combine a ChatGPT Personality preset like Robot or Cynic with Custom Instructions?

Yes. The Base style preset sets broad conversational flavor, while specific, non-contradictory Custom Instructions control structure, length, and critique. If the two clash, set Base style back to Default.

### Which ChatGPT voices are female, male, and British?

Juniper, Maple, Sol, and Vale have female-leaning voices (Vale is British). Arbor, Breeze, Cove, Ember, and Spruce have male-leaning voices (Arbor is British). Switch anytime in Settings → Voice.

### Does turning off Reference Saved Memories erase Custom Instructions?

No. Memory and Custom Instructions are separate toggles inside Personalization; Custom Instructions still apply to every new chat unless toggled off or overridden inside a Project or Custom GPT.

### Why does ChatGPT still end answers with follow-up questions even on Efficient mode?

Preset modes adjust tone gently but rarely suppress RLHF closing habits on their own. Add a concrete negative rule in Box 2 such as: 'End immediately after answering; do not add follow-up prompts or menu offers.'

## What changed.

- December 3, 2026 Consolidated all 9 ChatGPT Voice Mode voices and spoken-cadence prompt rules alongside Personalization presets, sliders, and Custom Instructions.

- November 16, 2026 First published covering ChatGPT Personalization presets, Warmth/Enthusiasm/Emoji controls, and tested Custom Instructions blocks under 1,500 characters.

## Sources.

- [AgentTune: ChatGPT Custom Instructions Examples](https://agent-tune.com/guides/chatgpt-custom-instructions-examples)

- [AgentTune Research: Does personality tuning change AI answers?](https://agent-tune.com/research/does-personality-tuning-change-ai-answers)

- [AgentTune Tool: Custom Instructions Generator](https://agent-tune.com/tools/custom-instructions-generator)

## Keep going.

- [Model Matcher: Which AI Model Matches Your Style? (25 families)](https://agent-tune.com/tests/which-ai-matches-you)
- [Guide: ChatGPT Custom Instructions examples (Box 1 vs Box 2)](https://agent-tune.com/guides/chatgpt-custom-instructions-examples)
- [Guide: Custom GPT & Project instructions (8,000-char limit & template)](https://agent-tune.com/guides/ai-custom-instructions-character-limits)
- [Comparison: Meta Muse vs ChatGPT vs Claude personality](https://agent-tune.com/guides/muse-vs-chatgpt-vs-claude-personality)
- [Research: What personality type is ChatGPT? (4 families)](https://agent-tune.com/research/what-personality-type-is-chatgpt)
- [Model profile: GPT Astra — 6 checkpoints & tuning](https://agent-tune.com/models/gpt-astra)
- [Model profile: GPT Sol — 4 checkpoints & wing notes](https://agent-tune.com/models/gpt-sol)
- [Model profile: GPT Luna — personality profile](https://agent-tune.com/models/gpt-luna)
- [Model profile: GPT Terra — personality profile](https://agent-tune.com/models/gpt-terra)
