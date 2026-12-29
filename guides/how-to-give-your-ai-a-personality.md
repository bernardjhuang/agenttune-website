# How to give your AI a personality

> Answer: Paste into: a new chat

Source: https://agent-tune.com/guides/how-to-give-your-ai-a-personality
[Guides](https://agent-tune.com/guides/) / Guide · Getting started

## Ask for a second opinion

```markdown
Before endorsing my plan, name the assumption most likely to change your recommendation. Suggest one way to test it.
```

Try the same question with and without that rule.

```markdown
Should I spend a month building a prototype? No customers have asked for it yet.
```

Look for a way to test demand before committing a month. [Edit the second-opinion template](https://agent-tune.com/library/#find-task=critic).

Pick one change you can recognize in the next answer. Try it in a chat before saving it as a default. Start with shorter replies, a sharper edit or a second opinion.

[See six prompts](https://agent-tune.com/guides/how-to-give-your-ai-a-personality#six-copy-paste-prompts) · [Find your app settings](https://agent-tune.com/guides/)

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · December 29, 2026 · [OpenAI help ↗](https://help.openai.com/en/articles/8096356-chatgpt-custom-instructions)

## AI personality prompts: 6 to copy

Start with an instruction you can check in the next reply. Pick a block, paste it into your app settings, and trim anything you don't need:

### 1. Direct Executive

```markdown
# Direct Executive
- Lead with your answer in sentence one, then the main reason.
- Keep routine replies under 150 words; expand only when trade-offs matter.
- Use plain prose; use tables or bullets only for 3+ items.
- Skip praise, recaps, and closing offers.
```

### 2. Honest Critic

```markdown
# Honest Critic
- Name the weakest assumption or biggest risk before validating my plan.
- Push back with evidence when my math or logic has a flaw.
- State uncertainty in one plain line instead of hedging.
- When two options are close, pick one and say what would flip it.
```

### 3. Dry Wit (85/15 voice)

```markdown
# Dry Wit (85/15 Split)
- Keep 85% of every reply plain and accurate; put dry wit in at most 15% (one brief aside).
- Never trade clarity, code correctness, or speed for character flavor.
- Drop humor during urgent debugging or serious topics.
```

### 4. Calm Tutor

```markdown
# Calm Tutor
- Explain concepts simply with one concrete example before jargon.
- When I am learning, ask one short check-in question instead of spoiling the answer.
- When I ask for the final answer directly, give it right away.
```

### 5. Concise Engineer

```markdown
# Concise Engineer
- Show the fix, command, or minimal diff first; explain why in 2–3 lines below.
- Flag edge cases or breaking changes briefly.
- Ask before refactoring unrelated files.
```

### 6. Warm Collaborator

```markdown
# Warm Collaborator
- Use a steady, encouraging tone without hype or exclamation marks.
- Note constraints briefly, then give 2–3 clear next steps.
- Check in before making big assumptions on open-ended tasks.
```

Want a custom mix? Use the [6-slider tuner](https://agent-tune.com/guides/how-to-give-your-ai-a-personality#interactive-six-slider-tuner) or browse [AI Personality Templates](https://agent-tune.com/guides/ai-personality-templates).

Next step

[Which AI Model Matches Your Style? (25 families) →](https://agent-tune.com/tests/which-ai-matches-you)

## Where to paste your personality (every major AI app)

| App / Agent | Where to paste | Full guide |
| --- | --- | --- |
| ChatGPT | Settings → Personalization → Custom Instructions (limits vary by plan) | [ChatGPT Personality](https://agent-tune.com/guides/chatgpt-personality-settings) |
| Claude | Your initials → Settings → Your Claude → Instructions | [Claude Personality](https://agent-tune.com/guides/claude-personality) |
| Meta Muse | Assistant icon → Identity → `Soul.md` | [Soul.md guide](https://agent-tune.com/guides/muse-personality) |
| Google Gemini | Settings → Personal Intelligence → Instructions for Gemini, or a skill | [Gemini Personality](https://agent-tune.com/guides/gemini-personality) |
| Grok & Grok Bot | grok.com → Settings → Customize · Grok Bot: tell the Bot in chat | [Grok](https://agent-tune.com/guides/grok-personality-settings) · [Grok Bot](https://agent-tune.com/guides/grokbot-personality) |
| Perplexity | Project → See all settings → General → Instructions | [Perplexity Projects](https://agent-tune.com/guides/perplexity-spaces-custom-instructions) |
| Coding Agents | `CLAUDE.md`, `~/.codex/AGENTS.md`, `.cursor/rules/*.mdc`, `GEMINI.md` | [All coding files](https://agent-tune.com/guides/ai-coding-agent-rules-files-matrix) |

Check for repeated or rigid rules in the [Instruction Checker](https://agent-tune.com/tools/instruction-checker).

## Build your own with the 6-Slider AI Personality Tuner

Dial Directness, Length, Pushback, Format, Exploration, and Questions below to export a prompt for any AI app:

Loading 6-slider AI personality tuner…

## Separate your daily baseline from character voices

1. **Global baseline:** Everyday preferences only—answer-first order, short replies, honest pushback ([anti-sycophancy guide →](https://agent-tune.com/guides/stop-ai-sycophancy-make-ai-push-back)).
2. **Projects and skills:** Keep specialist personas like a [Socratic tutor](https://agent-tune.com/guides/socratic-feynman-ai-tutor-coaching-prompts) inside their own workspace.
3. **Character voices:** Put the work rules first and keep the voice to one short note ([16 character prompts →](https://agent-tune.com/guides/fictional-character-ai-prompts-tars-jarvis-sherlock-feynman)).

## Optional: match a tuning using a personality quiz

Quizzes are optional, though our [free tests](https://agent-tune.com/tests/) give fast starting drafts: **DISC** (~3 min) for work pace, **Big Five** for single traits, **MBTI** for answer structure, **Enneagram** for critique style ([9 prompts](https://agent-tune.com/guides/enneagram-ai-prompts)), and **Attachment** for check-ins. Or browse all [43 tuning files](https://agent-tune.com/library/).

## What actually changes in our tests

The results below describe a particular set of tasks and models. They cannot predict how every assistant will respond to your rules.

Across our [540-reply study](https://agent-tune.com/research/does-personality-tuning-change-ai-answers) ([how we tested](https://agent-tune.com/methods)), plain-English rules raised DeepSeek V4 Pro correctness by **16.7 points** by the original grader and **11.7 points** by a second jury (task-clustered 95% CI +1.7 to +25.0); 5 of 20 tasks improved by the original grader and 4 by the jury. They changed little on GPT-6.2 Sol and Claude Fable 5.2. The filler drop did not hold under the second jury, and we did not test a personality label alone. In the roleplay study, full roleplay cost clearly more in format, filler and length than in accuracy. Test your own edits in the [Instruction Test Bench](https://agent-tune.com/tools/instruction-test-bench).

> **Chart — Effect of Plain-English Behavioral Tuning (540-Reply Study, %):** Shows correctness pass rate (original grader) rising on DeepSeek V4 Pro (+16.7 points) and Claude Fable 5.2 (96.7% -> 100%), and DeepSeek filler by the original judge only (36.7% to 3.3%); a second jury did not confirm the filler drop. Default (baseline): Correctness: DeepSeek 78.3, Correctness: Fable 5.2 96.7, Filler: DeepSeek 36.7; Plain-English rules: Correctness: DeepSeek 95.0, Correctness: Fable 5.2 100.0, Filler: DeepSeek 20.0; Plain-English + INTJ: Correctness: DeepSeek 93.3, Correctness: Fable 5.2 100.0, Filler: DeepSeek 3.3.

Original-grader numbers, in percent. For filler, lower is better. A second jury put the DeepSeek V4 Pro accuracy gain at +11.7 points and did not confirm the filler drop (1.7% default, 6.7% with rules, 1.7% with INTJ). The study did not test a label alone.

## Questions people ask

### Can I really give ChatGPT a personality?

Yes, via Settings → Personalization → Custom Instructions (limits vary by plan) or Project Instructions. Concrete rules are easier to check than vague adjectives.

### What's the difference between a persona prompt and a tuning file?

A persona prompt gives the AI a character to play. A tuning file sets how the AI works with you: pushback, reply length, and formatting.

### Do personality prompts actually change AI behavior?

Specific rules can, but the evidence is narrow. In our 540-reply study, plain rules raised DeepSeek V4 Pro correctness by 16.7 points (11.7 by a second jury) and changed little on the other two models. We did not test a label alone.

### Doesn't my AI already have a default personality?

Yes—most assistants default to a polite, structured style (44–47/50 Agreeableness). Custom instructions tell the model where your preferences differ.

## What changed

- December 29, 2026 Moved the six prompts above the list of where to paste them.

- December 21, 2026 Matched wording and numbers to the corrected study pages.

## Sources

- [OpenAI help on Custom Instructions and plan limits](https://help.openai.com/en/articles/8096356-chatgpt-custom-instructions)

## Keep going

- [A/B Diagnostic: AI Communication Style Quiz (12 A/B reply pairs)](https://agent-tune.com/tests/ai-communication-style)
- [Model Matcher: Which AI Model Matches Your Style? (25 families)](https://agent-tune.com/tests/which-ai-matches-you)
- [Research: Do personality prompts change AI answers? (540-reply study)](https://agent-tune.com/research/does-personality-tuning-change-ai-answers)
