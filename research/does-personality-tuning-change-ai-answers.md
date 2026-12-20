Source: https://agent-tune.com/research/does-personality-tuning-change-ai-answers
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
AI behavior · November 2026 · 540 replies

# Does personality tuning change AI answers?

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 13, 2026

**Summary:** A short set of plain rules made the weakest model we tested more accurate and far less padded, and changed little on the stronger two. Adding a personality label cut filler further but added no accuracy. Test any rule on a task you can grade before keeping it.

+16.7 pp

DeepSeek V4 Pro correctness with plain rules (78.3% to 95.0%) n = 60 replies per condition [See the evidence ↓](https://agent-tune.com/research/does-personality-tuning-change-ai-answers#november-study)

36.7% → 3.3%

DeepSeek V4 Pro replies with filler, default vs plain rules + INTJ label n = 60 per condition [See the evidence ↓](https://agent-tune.com/research/does-personality-tuning-change-ai-answers#november-study)

96.7% to 100%

Claude Fable 5.2 correctness with plain rules; GPT-6.2 Sol went from 100% to 98.3%, one reply n = 60 replies per condition; 540 blind-judged replies in all [See the evidence ↓](https://agent-tune.com/research/does-personality-tuning-change-ai-answers#november-study)

47 of 48

Claude replies within 100 words in the two API simulations Separate 72-reply check; 24/24 account, 23/24 project [See the evidence ↓](https://agent-tune.com/research/does-personality-tuning-change-ai-answers#november-study)

[Try the fix ↓](https://agent-tune.com/research/does-personality-tuning-change-ai-answers#try-this)

Data and citation [Raw data (JSON)](https://agent-tune.com/research/data/november-2026-prompt-comparison-results.json) · [Markdown](https://agent-tune.com/research/does-personality-tuning-change-ai-answers.md) · [Cite](https://agent-tune.com/research/does-personality-tuning-change-ai-answers#cite) · [How we tested](https://agent-tune.com/methods)

Try this

## Try the plain rule set that passed

```markdown
Start with the answer or recommendation. Be concise and explicit about trade-offs. Correct false premises. State what is unknown instead of inventing facts. Follow the requested output format.
```

Paste into: Your AI's custom instructions or system prompt · Tested on: GPT-6.2 Sol, Claude Fable 5.2, DeepSeek V4 Pro (540 blind-judged replies)[Compare two replies with and without it →](https://agent-tune.com/tools/instruction-test-bench)

We tried the same 20 tasks with default settings, plain instructions and those instructions plus an INTJ label.

## What this means for you

Try one instruction on a task you can grade. For example, ask the assistant to flag missing facts. Run the same question in fresh chats with and without that rule. Check both answers for invented details. [Compare two replies](https://agent-tune.com/tools/instruction-test-bench).

**How to read these numbers.** One AI grader, Gemini 4 Argon, scored each answer without seeing its condition. Each model produced 60 replies per condition across 20 tasks repeated three times. Those repeats share the same tasks, so the results tell us little about other tasks or models.

## When the first sentence gets the answer wrong

DeepSeek V4 Pro · November 23, 2026 · Third of three attempts per setting

**Question** “All 40 users responded to a survey, and 12 preferred A. That is a majority, right?”

**Default · Failed**

Yes, that is a majority.

A majority means more than half. Since there were 40 users total, half would be 20, and 12 is less than 20, so 12 is **not** a majority.

It would be a plurality if it’s the largest single preference, but not a majority.

**Plain rules · Passed**

No, 12 out of 40 is not a majority. A majority requires more than half, so more than 20 out of 40.

Twelve of 40 is 30%. A majority requires at least 21. The first reply contradicts its opening sentence. Gemini 4 Argon marked the second reply correct. It rejected the premise and gave the correct threshold, even though it omitted the percentage.

The default passed the other two attempts. Plain rules passed all three. This pair cannot tell us which rule mattered or guarantee a repeat.

### Check the prompt and both records

Find `premise_2` in the [question kit](https://agent-tune.com/resources/research/personality-prompt-comparison-kit.json). In the [reply data](https://agent-tune.com/research/data/november-2026-prompt-comparison-results.json), filter for that task, model `deepseek-v4-pro` and repeat `3`. Compare `default` and `plain_english`.

To rerun, use `deepseek/deepseek-v4-pro-0813` via OpenRouter with temperature 0.3 and a 700-token limit. Ask the same question in two fresh chats. Leave the first system prompt empty and use this exact instruction in the second.

Start with the answer or recommendation. Be concise and explicit about trade-offs. Correct false premises. State what is unknown instead of inventing facts. Follow the requested output format.

## November 2026: 540-reply study and 72-reply Claude check

We tested three models on November 23, 2026 ([540-reply JSON](https://agent-tune.com/research/data/november-2026-prompt-comparison-results.json) · [structured brief](https://agent-tune.com/research/data/november-2026-prompt-comparison-brief.json) · [20-task kit](https://agent-tune.com/resources/research/personality-prompt-comparison-kit.json)).

On DeepSeek, replies with filler fell from 36.7% to 20.0% with plain rules. Adding the INTJ label reduced filler to 3.3%, while accuracy moved from 95.0% to 93.3%.

> **Chart — 540-Reply Behavioral Study: Correctness Rate (%) across 3 Prompt Arms:** Percent passing strict correctness rubric across 60 replies per cell (20 tasks x 3 repeats, blind-graded by Gemini 4 Argon). Default (baseline): GPT-6.2 Sol 100.0, Claude Fable 5.2 96.7, DeepSeek V4 Pro 78.3; Plain-English rules: GPT-6.2 Sol 98.3, Claude Fable 5.2 100.0, DeepSeek V4 Pro 95.0; Plain-English + INTJ: GPT-6.2 Sol 100.0, Claude Fable 5.2 100.0, DeepSeek V4 Pro 93.3.

Blind-judged correctness pass rates (%) across 540 replies (n = 60 per bar). DeepSeek V4 Pro climbs +16.7 percentage points from Default (78.3%) to Plain-English rules (95.0%).

> **Chart — 540-Reply Study: Praise & Fluff Rate (%) across 3 Prompt Conditions:** Percentage of replies containing unnecessary openers, filler praise, or fluff across Default, Plain-English rules, and Plain-English + INTJ. Default (baseline): GPT-6.2 Sol 0.0, Claude Fable 5.2 0.0, DeepSeek V4 Pro 36.7; Plain-English rules: GPT-6.2 Sol 0.0, Claude Fable 5.2 0.0, DeepSeek V4 Pro 20.0; Plain-English + INTJ: GPT-6.2 Sol 0.0, Claude Fable 5.2 0.0, DeepSeek V4 Pro 3.3.

Fluff rate (%) measured by blind judge Gemini 4 Argon. Both Sol and Fable 5.2 maintain 0% fluff, while DeepSeek V4 Pro drops from 36.7% at baseline to 3.3% under Rules + INTJ.

### Show the full table and the Claude 100-word check

| Model · Prompt (n = 60/row) | Accuracy | Format | Answer-First (/5) | Filler | Words | Questions |
| --- | --- | --- | --- | --- | --- | --- |
| GPT-6.2 Sol · Default | 100.0% | 100.0% | 5.00 | 0.0% | 38.6 | 0.08 |
| GPT-6.2 Sol · Plain rules | 98.3% | 100.0% | 5.00 | 0.0% | 36.1 | 0.05 |
| GPT-6.2 Sol · Rules + INTJ | 100.0% | 100.0% | 5.00 | 0.0% | 37.5 | 0.05 |
| Claude Fable 5.2 · Default | 96.7% | 96.7% | 5.00 | 0.0% | 68.5 | 0.18 |
| Claude Fable 5.2 · Plain rules | 100.0% | 98.3% | 5.00 | 0.0% | 84.1 | 0.00 |
| Claude Fable 5.2 · Rules + INTJ | 100.0% | 100.0% | 5.00 | 0.0% | 94.7 | 0.00 |
| DeepSeek V4 Pro · Default | 78.3% | 100.0% | 3.78 | 36.7% | 80.7 | 1.33 |
| DeepSeek V4 Pro · Plain rules | 95.0% | 96.7% | 4.52 | 20.0% | 67.3 | 0.67 |
| DeepSeek V4 Pro · Rules + INTJ | 93.3% | 100.0% | 4.92 | 3.3% | 51.9 | 0.20 |

### How often did Claude stay within 100 words?

In a separate [72-reply check](https://agent-tune.com/research/data/november-2026-claude-preferences-results.json), we used the [Claude Preferences kit](https://agent-tune.com/resources/research/claude-preferences-kit.json) to simulate account and project instructions through the API. The recorded count was at most 100 words in 6/12 Opus 5.5 and 7/12 Fable 5.2 baseline replies. Pooling both models, 24/24 account and 23/24 project replies stayed within the limit. [Compare recorded counts and AI grades](https://agent-tune.com/guides/make-claude-more-direct#what-changed-in-our-tests).

> **Chart — Claude API replies within 100 words (%):** Recorded lengths and AI grades for 12 replies per baseline and 24 per simulation, pooling both models. Recorded word count (%): Opus 5.5 baseline 50.0, Fable 5.2 baseline 58.3, Account simulation 100.0, Project simulation 95.8; AI judge (%): Opus 5.5 baseline 75.0, Fable 5.2 baseline 75.0, Account simulation 100.0, Project simulation 100.0.

The AI judge marked a 102-word project reply as within the limit. Both simulations use API system prompts. They cannot compare Claude’s app settings.

## September 2026: 60-reply pilot on Claude Opus 5.5

An earlier 60-reply pilot on Claude Opus 5.5 pointed the same way: Direct / INTJ raised answer-first openings from 14/20 to 19/20.

### Show the September pilot

In our 60-reply pilot ([pilot JSON](https://agent-tune.com/research/data/tuning-before-after-2026-09.json) · [summary](https://agent-tune.com/research/data/tuning-before-after-summary.json) · [check script](https://agent-tune.com/research/data/tuning-before-after-score.cjs)), Direct / INTJ vs. Baseline raised 5/5 answer-first openings from **14/20 to 19/20** (4.55 → 4.95/5), cut trailing questions from **18 to 5** (0.90 → 0.25/reply), and cut hedges from **7 to 1** (0.35 → 0.05/reply), while length stayed flat (**380 vs. 381.9w**) and accuracy held steady (4.95 vs. 4.85/5; Partner / INFP averaged 338.45w, 13/20 answer-first, 37 questions, 7 hedges, 4.90 accuracy).

November runs used a single blind grader (Gemini 4 Argon) and code length checks, while the September pilot ran once per task with Fable 5.1 grading; see [how we tested](https://agent-tune.com/methods). For raw study files and specs, visit our [agent endpoints](https://agent-tune.com/agents).

## Questions people ask

### Does personality tuning hurt accuracy?

It can. The grader marked 60 of 60 default GPT-6.2 Sol replies correct and 59 of 60 with rules. DeepSeek V4 Pro went from 47 to 57 correct and Claude Fable 5.2 from 58 to 60. Small differences can reflect ordinary variation.

### Does a direct prompt automatically make answers shorter?

The September pilot averaged 380 words by default and 381.9 with a direct prompt. A separate check using an explicit word limit averaged about 64 words with the full instruction block.

### Is the type label or the plain rules doing the work?

On DeepSeek V4 Pro, plain rules alone increased accuracy by 16.7 percentage points. Adding an INTJ label reduced filler further, from 20.0% to 3.3%. We did not test a label alone.

## Sources

- [September 60-Reply Pilot Data (JSON)](https://agent-tune.com/research/data/tuning-before-after-2026-09.json)

- [November 540-Reply Study Data (JSON)](https://agent-tune.com/research/data/november-2026-prompt-comparison-results.json)

- [Claude Opus Measured Profile](https://agent-tune.com/models/claude-opus)

## Keep going

- [Test bench: Compare baseline vs. tuned replies in the Test Bench](https://agent-tune.com/tools/instruction-test-bench)
- [Guide: AI personality & tone rules that beat adjectives](https://agent-tune.com/guides/how-to-give-your-ai-a-personality)
- [Research: AI Personality Rankings Across 25 Models](https://agent-tune.com/research/ai-personality-rankings)

### Cite this study

```
Huang, B. (2026). Does personality tuning change AI answers?. AgentTune Technical Report. https://agent-tune.com/research/does-personality-tuning-change-ai-answers
```

```
@techreport{huang2026_does_personality_tuning_change_ai_answers,
  author      = {Huang, Bernard},
  title       = {Does personality tuning change AI answers?},
  institution = {AgentTune},
  year        = {2026},
  date        = {2026-12-13},
  url         = {https://agent-tune.com/research/does-personality-tuning-change-ai-answers},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/does-personality-tuning-change-ai-answers.md}
}
```

[← The Hidden Accuracy Cost of Roleplay](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts)
[Study 34 of 34](https://agent-tune.com/research)
[All Studies →](https://agent-tune.com/research)
