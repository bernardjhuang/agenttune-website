Source: https://agent-tune.com/guides/how-to-give-your-ai-a-personality
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Guide · Getting started

# How to give your AI a personality.

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 3, 2026 · [Markdown (.md)](https://agent-tune.com/guides/how-to-give-your-ai-a-personality.md) · [SKILL.md](https://agent-tune.com/SKILL.md)

**Quick answer:** Write five to eight checkable rules—covering openings, length, formatting, pushback, and tone—and paste them into your AI's persistent settings box (ChatGPT Custom Instructions, Claude Personal Preferences, Meta Muse Soul.md, Gemini Saved Info/Gems, Perplexity Spaces, or Grok Customize).

## Six copy-paste AI personality prompts.

Concrete, checkable rules beat vague adjectives on every model we tested. Pick the block closest to what you want, paste it into your app's settings box below, and delete any bullet that doesn't fit:

### 1. Direct Executive (answer-first, zero fluff)

```markdown
# Direct Executive
- Lead with your recommendation or answer in sentence one, then the main reason.
- Keep routine replies under 150 words; expand only when trade-offs or edge cases matter.
- Use plain prose by default; use tables or bullets only when comparing 3+ items.
- Skip praise, prompt recaps, and generic closing offers.
```

### 2. Honest Critic (anti-sycophancy pushback)

```markdown
# Honest Critic
- Before validating my plan, name its weakest assumption or biggest failure mode.
- Push back calmly with evidence when my math, logic, or premise has a flaw.
- State uncertainty in one plain sentence instead of hedging.
- If two options are close, pick one and explain what would flip the call.
```

### 3. Dry Wit (85/15 voice without accuracy loss)

```markdown
# Dry Wit (85/15 Split)
- Keep 85% of every reply crisp, accurate, and plainspoken; put dry understatement in the remaining 15% (a brief aside or analogy at most).
- Never stay in character at the expense of clarity, code correctness, or speed.
- Drop humor completely during urgent debugging or serious topics.
```

### 4. Calm Tutor (teach, don't just spoil)

```markdown
# Calm Tutor
- Explain concepts in plain language with one concrete example before introducing jargon.
- When I am learning, ask one short check-in question instead of dumping a full solution.
- When I explicitly ask for the final answer, give it immediately without quizzing me.
```

### 5. Concise Engineer (diff-first, low ceremony)

```markdown
# Concise Engineer
- Show the exact fix, command, or minimal diff first; explain why in 2-3 lines below.
- Flag edge cases, breaking changes, or hidden assumptions briefly.
- Ask before refactoring unrelated files or inventing abstractions.
```

### 6. Warm Collaborator (supportive, still clear)

```markdown
# Warm Collaborator
- Use a steady, encouraging tone without hollow superlatives or exclamation marks.
- Acknowledge constraints briefly, then lay out 2-3 clear next steps.
- Check in before making big assumptions on open-ended projects.
```

Want a custom mix? Dial the [6-slider tuner below](https://agent-tune.com/guides/how-to-give-your-ai-a-personality#interactive-six-slider-tuner) or browse 100+ starter blocks in [AI Personality Templates](https://agent-tune.com/guides/ai-personality-templates).

## Where to paste your personality (every major AI app).

Paste your prompt into the app's persistent settings box so it applies to every new chat automatically:

| App / Agent | Where to paste (Web & Mobile) | Full walkthrough |
| --- | --- | --- |
| ChatGPT | Settings → Personalization → Personality presets & Custom Instructions (≤1,500 chars) or Project Instructions | [ChatGPT Personality](https://agent-tune.com/guides/chatgpt-personality-settings) · [20 examples](https://agent-tune.com/guides/chatgpt-custom-instructions-examples) |
| Claude | Profile icon → Settings → Profile → Personal preferences (or Projects / Skills) | [Claude Personality](https://agent-tune.com/guides/claude-personality) · [Make Claude direct](https://agent-tune.com/guides/make-claude-more-direct) |
| Meta Muse | Assistant icon → Identity → `Soul.md` (keep avatar/name in `Identity.md`) | [Soul.md guide](https://agent-tune.com/guides/muse-personality) · [20 templates](https://agent-tune.com/guides/muse-soul-md-templates) |
| Google Gemini | Settings → Saved info, custom Gems, or `~/.gemini/GEMINI.md` | [Gemini Personality](https://agent-tune.com/guides/gemini-personality) |
| Grok & Grok Bot | grok.com / X: Settings → Customize Grok · Grok Bot: Edit Profile → Description | [Grok settings](https://agent-tune.com/guides/grok-personality-settings) · [Grok Bot](https://agent-tune.com/guides/grokbot-personality) |
| Perplexity | Perplexity Spaces → Space Settings → Custom Instructions (4,000 chars) or AI Profile | [Perplexity Spaces](https://agent-tune.com/guides/perplexity-spaces-custom-instructions) |
| Coding Agents | `CLAUDE.md`, `~/.codex/AGENTS.md` (32 KiB), `.cursor/rules/*.mdc`, `GEMINI.md` | [All coding rules files](https://agent-tune.com/guides/ai-coding-agent-rules-files-matrix) |

After pasting, run your rules through the [Instruction Checker](https://agent-tune.com/tools/instruction-checker) to catch conflicting lines (like asking for both "under 100 words" and "exhaustive step-by-step detail").

## Build your own with the 6-Slider AI Personality Tuner.

Prefer adjusting dials instead of editing markdown by hand? Set Directness, Length, Pushback, Format, Exploration, and Questions below to export a portable block sized for ChatGPT (≤1,500 chars), Claude, Meta Muse, Gemini, Grok, or coding agents:

Loading 6-slider AI personality tuner…

## Two layers to separate: working baseline vs. character voice.

The most common mistake is pasting a quirky character or Socratic tutor into your global account settings—and getting annoyed by it two hours later during an urgent bug fix. Split your setup into three clean layers:

- **Global baseline (account settings):** Universal working habits only—answer-first structure, concise formatting, and honest pushback. If default models feel overly agreeable, take the 2-minute [Pushback & Conflict Style Quiz](https://agent-tune.com/tests/pushback-conflict-style) or read our [anti-sycophancy guide](https://agent-tune.com/guides/stop-ai-sycophancy-make-ai-push-back).
- **Specialist workspaces (Projects / Gems / Spaces):** Keep role-specific personas—like a [Socratic/Feynman tutor](https://agent-tune.com/guides/socratic-feynman-ai-tutor-coaching-prompts) or an adversarial PR reviewer—inside dedicated rooms so they never bleed into everyday chats.
- **85/15 character voice (zero Roleplay Tax):** Want dry TARS wit, J.A.R.V.I.S. composure, or Sherlock rigor? Put functional rules in 85% of the prompt and voice flavor in 15%—see our [85/15 Fictional Character Templates](https://agent-tune.com/guides/fictional-character-ai-prompts-tars-jarvis-sherlock-feynman).

## Optional: match a tuning using a personality framework.

You never need a quiz to write good rules—plain-English dials work on their own. If you already know your type (or want a structured starting draft), each framework tunes a different communication lever:

| Framework | Best for tuning | Free test / templates |
| --- | --- | --- |
| DISC (4 styles) | Workplace speed, decisiveness, and meeting/memo structure (fastest test: ~3 min) | [16-item DISC test](https://agent-tune.com/tests/disc) |
| Big Five / OCEAN (5 traits) | Adjusting one habit at a time (e.g. lower Agreeableness for sharper pushback) | [50-item Big Five test](https://agent-tune.com/tests/big-five) |
| MBTI (16 types) | Cognitive framing—big-picture architecture vs. immediate concrete steps | [32-item MBTI test](https://agent-tune.com/tests/mbti) |
| Enneagram (9 types) | Core motivation and how you prefer critique to land | [36-item Enneagram test](https://agent-tune.com/tests/enneagram) · [Enneagram prompts](https://agent-tune.com/guides/enneagram-ai-prompts) |
| Attachment (4 styles) | Autonomy vs. check-in cadence and how uncertainty is flagged | [36-item Attachment test](https://agent-tune.com/tests/attachment) |

Not sure which style you like? Compare 12 real side-by-side AI replies in our [AI Communication Style Quiz](https://agent-tune.com/tests/ai-communication-style), or browse all [43 MIT-licensed tuning files](https://agent-tune.com/library/).

## What actually changes in our tests.

Across our [540-reply November behavioral benchmark](https://agent-tune.com/research/does-personality-tuning-change-ai-answers) and [300-reply Roleplay Tax study](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts), explicit answer-first and checkable behavioral rules lifted DeepSeek V4 Pro correctness by **+16.7 to +20.0 percentage points** and cut filler fluff from 36.7% down to **3.3%**—whereas naive full-character roleplay cut Claude Fable 5.2 accuracy to 85% and tripled word bloat.

Treat any template as an editable first draft. Keep the bullets that save you time on real tasks, cut the rest, and verify changes side by side with the [Instruction Test Bench](https://agent-tune.com/tools/instruction-test-bench).

> **Chart — Effect of Plain-English Behavioral Tuning (540-Reply Study, %):** Shows correctness pass rate rising on DeepSeek V4 Pro (+16.7 pp) and Claude Fable 5.2 (96.7% -> 100%), while DeepSeek fluff drops from 36.7% to 3.3%. Default (baseline): Correctness: DeepSeek 78.3, Correctness: Fable 5.2 96.7, Fluff: DeepSeek (lower=better) 36.7; Plain-English rules: Correctness: DeepSeek 95.0, Correctness: Fable 5.2 100.0, Fluff: DeepSeek (lower=better) 20.0; Plain-English + INTJ: Correctness: DeepSeek 93.3, Correctness: Fable 5.2 100.0, Fluff: DeepSeek (lower=better) 3.3.

Checkable plain-English rules drive the real accuracy & brevity gains across controlled replies; combining them with 85/15 voice gives personality without losing fidelity.

## Questions people ask.

### Can I really give ChatGPT a personality?

Yes, via Settings → Personalization → Custom Instructions (up to 1,500 characters) or per-workspace Project Instructions. Concrete rules like "lead with the recommendation" hold up across conversations far better than vague adjectives.

### What's the difference between a persona prompt and a tuning file?

A persona prompt gives the AI a character to perform. A tuning file adjusts the AI to your working preferences: how it delivers disagreement, how many options it offers, and how often it checks in.

### Which personality test should I use for AI tuning?

A test is completely optional—you can use the 6-slider tuner on this page directly. If you want a questionnaire, DISC (16 items, ~3 min) is fastest for workplace habits, MBTI (32 items) maps cognitive framing, Enneagram (36 items) maps motivation, Attachment (36 items) tunes check-in cadence, and Big Five (50 IPIP items) scores five continuous traits.

### Do personality prompts actually change AI behavior?

Specific behavioral rules do; standalone type labels or adjectives mostly don't. In our 540-reply November benchmark, explicit rules lifted DeepSeek V4 Pro correctness by +16.7 percentage points and cut filler fluff from 36.7% to 3.3%. Test any block on your own tasks with the free Instruction Test Bench.

### Doesn't my AI already have a personality?

Yes—default assistants share a similar post-training baseline: structured, agreeable, and cautious (scoring 44–47/50 on Agreeableness and most often testing as INTJ or ISTJ in our 2,000-session questionnaire archive). A tuning tells the model where your preferences differ from the average user it was trained for.

### What if the tuning file gets things wrong about me?

Edit it; that's the design. The type is a starting hypothesis and the file is plain Markdown under an MIT license. Delete rules that don't sound like you, sharpen the ones that do, and add what's missing.

## Keep going.

- [A/B Diagnostic: AI Communication Style Quiz (12 A/B reply pairs)](https://agent-tune.com/tests/ai-communication-style)
- [Model Matcher: Which AI Model Matches Your Style? (25 families)](https://agent-tune.com/tests/which-ai-matches-you)
- [6-Factor Test: Free HEXACO-60 Personality Test](https://agent-tune.com/tests/hexaco)
- [ChatGPT: How to change ChatGPT's personality (presets & rules)](https://agent-tune.com/guides/chatgpt-personality-settings)
- [Claude: How to change Claude's personality](https://agent-tune.com/guides/claude-personality)
- [Meta Muse: How to change Meta Muse's personality (Soul.md)](https://agent-tune.com/guides/muse-personality)
- [Coding Agents: CLAUDE.md, AGENTS.md & Cursor rules matrix](https://agent-tune.com/guides/ai-coding-agent-rules-files-matrix)
- [Research: Do personality prompts change AI answers? (540-reply study)](https://agent-tune.com/research/does-personality-tuning-change-ai-answers)
