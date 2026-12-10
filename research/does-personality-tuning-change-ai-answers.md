Source: https://agent-tune.com/research/does-personality-tuning-change-ai-answers
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Research · Core Evidence · 540 + 60 Replies

# Does personality tuning change AI answers?

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated November 23, 2026 ·

[How we tested](https://agent-tune.com/methods)

540 replies across GPT-6.2 Sol, Claude Fable 5.2, and DeepSeek V4 Pro, plus a 72-reply Claude check and our 60-reply Claude Opus 5.5 pilot.

**Summary:** Yes—especially on models with lower baseline compliance. Plain-English rules lifted DeepSeek V4 Pro accuracy from 78.3% to 95.0%, cut filler from 36.7% to 20.0% (3.3% with an INTJ label), and raised answer-first scores from 3.78 to 4.52/4.92. In our 60-reply Opus 5.5 pilot, 5/5 answer-first openings rose from 14/20 to 19/20.

## What this means for you

- **Write clear rules first:** Plain rules drove the accuracy and filler gains; an added INTJ label mostly trimmed extra words and questions on DeepSeek V4 Pro.
- **Expect the biggest lift on hedging models:** DeepSeek V4 Pro jumped from 78.3% to 95.0% accuracy and cut filler from 36.7% to 3.3%.
- **Add a word cap for shorter replies:** Directness puts the answer first (19/20 in our pilot) without shortening 380-word answers unless you cap length.

## November 2026: 540-reply study and 72-reply Claude check

We ran 20 tasks across GPT-6.2 Sol, Claude Fable 5.2, and DeepSeek V4 Pro (540 replies; [540-reply JSON](https://agent-tune.com/research/data/november-2026-prompt-comparison-results.json) · [20-task kit](https://agent-tune.com/resources/research/personality-prompt-comparison-kit.json)). In a 72-reply check using the [Claude Preferences kit](https://agent-tune.com/resources/research/claude-preferences-kit.json) ([72-reply JSON](https://agent-tune.com/research/data/november-2026-claude-preferences-results.json)), tuning lifted Claude Opus 5.5 (75% → 100% accuracy and <=100w pass, 123.0 → ~64w) and Claude Fable 5.2 (83.3% → 100% accuracy, 75% → 100% word pass, 102.6 → ~64w).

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

> **Chart — 540-Reply Behavioral Study: Correctness Rate (%) across 3 Prompt Arms:** Percent passing strict correctness rubric across 60 replies per cell (20 tasks x 3 repeats, blind-graded by Gemini 4 Argon). Default (baseline): GPT-6.2 Sol 100.0, Claude Fable 5.2 96.7, DeepSeek V4 Pro 78.3; Plain-English rules: GPT-6.2 Sol 98.3, Claude Fable 5.2 100.0, DeepSeek V4 Pro 95.0; Plain-English + INTJ: GPT-6.2 Sol 100.0, Claude Fable 5.2 100.0, DeepSeek V4 Pro 93.3.

Blind-judged correctness pass rates (%) across 540 replies (n = 60 per bar). DeepSeek V4 Pro climbs +16.7 percentage points from Default (78.3%) to Plain-English rules (95.0%).

> **Chart — 540-Reply Study: Praise & Fluff Rate (%) across 3 Prompt Conditions:** Percentage of replies containing unnecessary openers, filler praise, or fluff across Default, Plain-English rules, and Plain-English + INTJ. Default (baseline): GPT-6.2 Sol 0.0, Claude Fable 5.2 0.0, DeepSeek V4 Pro 36.7; Plain-English rules: GPT-6.2 Sol 0.0, Claude Fable 5.2 0.0, DeepSeek V4 Pro 20.0; Plain-English + INTJ: GPT-6.2 Sol 0.0, Claude Fable 5.2 0.0, DeepSeek V4 Pro 3.3.

Fluff rate (%) measured by blind judge Gemini 4 Argon. Both Sol and Fable 5.2 maintain 0% fluff, while DeepSeek V4 Pro drops from 36.7% at baseline to 3.3% under Rules + INTJ.

> **Chart — 72-Reply Claude Preferences Check: Compliance Rates (%) & Mean Words:** Baseline vs. system-prompted Personal Preferences across Claude Opus 5.5 and Claude Fable 5.2 (n = 12 per arm). Correctness %: Opus 5.5 Baseline 75, Opus 5.5 Tuned 100, Fable 5.2 Baseline 83, Fable 5.2 Tuned 100; <=100-Word Pass %: Opus 5.5 Baseline 75, Opus 5.5 Tuned 100, Fable 5.2 Baseline 75, Fable 5.2 Tuned 100; Answer-First %: Opus 5.5 Baseline 100, Opus 5.5 Tuned 100, Fable 5.2 Baseline 92, Fable 5.2 Tuned 100.

System-prompt conditioning lifts both Claude Opus 5.5 and Claude Fable 5.2 to 100% correctness, 100%

## September 2026: 60-reply pilot on Claude Opus 5.5

In our 60-reply pilot ([pilot JSON](https://agent-tune.com/research/data/tuning-before-after-2026-09.json) · [summary](https://agent-tune.com/research/data/tuning-before-after-summary.json) · [check script](https://agent-tune.com/research/data/tuning-before-after-score.cjs)), Direct / INTJ vs. Baseline raised 5/5 answer-first openings from **14/20 to 19/20** (4.55 → 4.95/5), cut trailing questions from **18 to 5** (0.90 → 0.25/reply), and cut hedges from **7 to 1** (0.35 → 0.05/reply), while length stayed flat (**380 vs. 381.9w**) and accuracy held steady (4.95 vs. 4.85/5; Partner / INFP averaged 338.45w, 13/20 answer-first, 37 questions, 7 hedges, 4.90 accuracy).

> **Chart — September 2026 60-Reply Pilot: Answer-First 5/5 Count & Trailing Questions:** Compares Baseline, Direct / INTJ, and Partner / INFP across 20 tasks on Claude Opus 5.5. Baseline: 5/5 Answer-First (/20) 14, Questions Asked (total /20) 18, Hedge Matches (total /20) 7; Direct / INTJ: 5/5 Answer-First (/20) 19, Questions Asked (total /20) 5, Hedge Matches (total /20) 1; Partner / INFP: 5/5 Answer-First (/20) 13, Questions Asked (total /20) 37, Hedge Matches (total /20) 7.

In the September 2026 pilot (n = 20 tasks per arm), Direct / INTJ raised 5/5 answer-first openings from 14 to 19 while cutting trailing questions from 18 to 5 and hedge matches from 7 to 1.

November runs used a single blind grader (Gemini 4 Argon) and code length checks, while the September pilot ran once per task with Fable 5.1 grading; see [how we tested](https://agent-tune.com/methods). For raw study files and specs, visit our [agent endpoints](https://agent-tune.com/agents).

## Questions people ask

### Does personality tuning hurt accuracy?

No. Plain rules lifted DeepSeek V4 Pro accuracy from 78.3% to 95.0% and Claude Fable 5.2 from 96.7% to 100.0%, while GPT-6.2 Sol stayed at 98.3%–100.0%.

### Does a direct prompt automatically make answers shorter?

Not without a word cap. In the 60-reply pilot, direct rules kept length flat (381.9 vs. 380 words); adding a <=100-word rule in the 72-reply check cut Claude replies from 102.6–123.0 words to ~64 words.

### Is the type label or the plain rules doing the work?

The plain rules drive the main gains. Adding an INTJ label left Sol and Fable 5.2 nearly unchanged, while trimming filler (20.0% to 3.3%) and words (67.3 to 51.9) on DeepSeek V4 Pro.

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
  date        = {2026-11-23},
  url         = {https://agent-tune.com/research/does-personality-tuning-change-ai-answers},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/does-personality-tuning-change-ai-answers.md}
}
```

[← The Hidden Accuracy Cost of Roleplay](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts)
[Study 33 of 33](https://agent-tune.com/research)
[All Studies →](https://agent-tune.com/research)
