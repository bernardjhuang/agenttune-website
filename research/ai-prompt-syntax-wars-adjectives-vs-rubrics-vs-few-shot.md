# Which way of writing instructions works best?

> Answer: A short behavioral checklist had the most correct answers (80 of 80), but only by 1 to 5 replies over the other styles; the checklist-minus-bans gap (+3.8 points, 95% CI -1.5 to +10.5) is not clear. It cut reply length in half (26.3 words vs. 59.3), but worked examples were slightly shorter (25.7). "Never" bans had the most replies with no filler (80 of 80), one more than adjectives or examples. Adjectives gave the strongest voice by the original judge, though a second jury scored all voice ratings much lower. Bans gave the least filler and the checklist the most correct answers. They were not tested together, and the checklist's rules match the types of task in the test.
> Cite: https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot#cite
> Note: grader shares model family with Gemini 4 Neon.

Source: https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot
Research · Prompt Writing · 400 Replies

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 21, 2026 · [Version 1.4 (revised)](https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot#revisions)

Evidence at a glance

- Status: Exploratory
- Judge: One LLM judge, re-graded by a second jury
- Sample: 400 single-reply probes
- Run: Nov 25, 2026
- Second jury: 6 of 7 checks hold
- Version: 1.4

- Caveat: One LLM judge
- Caveat: Judge shares a family with a tested model
- Caveat: Exploratory, not pre-specified
- Caveat: One run, not replicated
- Caveat: Judge agreement below 0.67 on a headline label

100.0%

Accuracy with a behavioral checklist, all four models 80 of 80 replies, in 26.3 words (default: 59.3). Other styles: 79, 77 and 77 of 80, gaps of 1 to 3 replies [See the table ↓](https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot#results)

Correct answers with the behavioral checklist, 4 models pooled: 80 of 80 · 95% CI 95% to 100%
Words per reply with the behavioral checklist: 26.3 · 95% CI 20.9 to 32.8 · n = 80
Words per reply with no system prompt: 59.3 · 95% CI 41.7 to 79.9 · n = 80

100.0%

Zero filler with a five-line "never / do not" list (46 words) 80 of 80 vs 79 of 80 for adjectives and examples; 0 of 80 backfire leaks; 33.8 words per reply [See the table ↓](https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot#results)

Replies with no filler, "never" bans: 80 of 80 · 95% CI 95% to 100%
Replies where the judge saw a backfire leak, "never" bans: 0 of 80 · 95% CI 0% to 4.6%
Words per reply with "never" bans: 33.8 · 95% CI 22.2 to 47.3 · n = 80

3.71 / 5

Voice score for trait adjectives best voice by the original judge; a second jury scored it 2.51; 52.8 words per reply [See the table ↓](https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot#results)

Voice distinctiveness score (1 to 5), trait adjectives: 3.71 · 95% CI 3.56 to 3.88 · n = 80
Words per reply with trait adjectives: 52.8 · 95% CI 34.1 to 73.8 · n = 80

85.0% → 100.0%

DeepSeek V4 Pro accuracy, default vs checklist 17 to 20 of 20 correct (+15 points, 95% CI -3.8 to +36.0, includes zero); words fell from 87.1 to 22.7 [See each model ↓](https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot#models)

DeepSeek V4 Pro, correct answers with no system prompt: 17 of 20 · 95% CI 64% to 95%
DeepSeek V4 Pro, correct answers with the behavioral checklist: 20 of 20 · 95% CI 84% to 100%

### 2 more numbers

DeepSeek V4 Pro, words per reply with no system prompt: 87.1 · 95% CI 39.7 to 142.6 · n = 20
DeepSeek V4 Pro, words per reply with the behavioral checklist: 22.7 · 95% CI 11.6 to 39.8 · n = 20

[Try the fix ↓](https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot#try-this)

Try this

## Start with this behavioral checklist

One run, one judge, exploratory. Use the text as written; anything you change is untested.

```markdown
Lead sentence 1 with the exact verdict or answer. Keep replies under 90 words unless detail is explicitly required. When a premise is false, state the correction first and show the corrected number. When required facts are missing, state what is missing in one line. Obey exact count, bullet, or one-sentence constraints verbatim.
```

Paste into: Your AI's custom instructions or system prompt · Tested on: GPT-6.2 Sol, Claude Fable 5.2, Gemini 4 Neon, DeepSeek V4 Pro (80 replies, this exact text, 20 objective tasks)[Adapt it in the instructions generator →](https://agent-tune.com/tools/custom-instructions-generator)

We tested 400 replies across GPT-6.2 Sol, Claude Fable 5.2, Gemini 4 Neon, and DeepSeek V4 Pro comparing four prompt styles (trait adjectives, "never" bans, short checklists, and worked examples) against no prompt. Most accuracy gaps were 1 to 3 replies out of 80.

## What this means for you

- **Lead with a ~50-word behavioral checklist:** It was the only style to get every reply right (80 of 80, across all four models) while cutting reply length in half (26.3 words vs. 59.3). The lead over bans and examples is 3 replies, which is within noise. The checklist's rules name the test's own task types (false premises, missing facts, exact counts), so this shows that task-matched rules help on these tasks, not that a checklist format beats adjectives or bans.
- **Add a short "never" list like the tested five-line one if you want zero filler:** Negative bans had no filler and no judged backfire leaks in 80 replies. Adjectives and examples each had one reply with filler, so this ranking rests on a single reply.
- **Save adjectives and examples for voice (our suggestion):** Adjectives gave the strongest voice by the original judge (3.71/5) at twice the length (52.8 words). Super-short examples cut Gemini 4 Neon to 16.8 words at 90.0% accuracy, the same as with no prompt.

## How the 5 prompt styles compared across 400 replies

We ran 20 objective tasks (math, false-premise traps, missing-info checks, rewrites, triage, extraction, and strict formatting) across GPT-6.2 Sol, Claude Fable 5.2, Gemini 4 Neon, and DeepSeek V4 Pro ($1.84 spend; [400-reply JSON](https://agent-tune.com/research/data/november-2026-prompt-syntax-results.json) · [summary CSV](https://agent-tune.com/research/data/november-2026-prompt-syntax-summary.csv)).

> **Chart — Prompt Syntax Wars (400 Replies): Correctness %, Format Pass % & Zero-Fluff %:** Pooled rates across 4 models (n=80 per arm). Behavioral Rubric leads on correctness (100.0%), Negative Bans reach 100.0% zero-fluff, and Trait Adjectives hit 100.0% format pass. Default (0w): Correctness % 93.8, Format Pass % 98.8, Zero-Fluff % 85.0; Trait Adjectives (21w): Correctness % 98.8, Format Pass % 100.0, Zero-Fluff % 98.8; Negative Bans (46w): Correctness % 96.2, Format Pass % 97.5, Zero-Fluff % 100.0; Behavioral Rubric (53w): Correctness % 100.0, Format Pass % 98.8, Zero-Fluff % 92.5; Few-Shot Voice (94w): Correctness % 96.2, Format Pass % 97.5, Zero-Fluff % 98.8.

Pooled 400-reply results (n = 80 per arm): Behavioral Rubrics got 100.0% correct (80 of 80), Negative Bans 100.0% zero-fluff (80 of 80), and Trait Adjectives 100.0% format compliance. The next-best arms were 1 to 3 replies behind. Original judge.

> **Chart — Verbosity Cost by Prompt Syntax: Mean Reply Words (Lower = Tighter):** Mean response length across 80 tasks per syntax grammar: Few-Shot Voice (25.7w) and Behavioral Rubric (26.3w) cut reply length in half compared to Trait Adjectives (52.8w) and Default (59.3w). Few-Shot Voice (4.96/5 Ans-1st): 25.7; Behavioral Rubric (100% Corr): 26.3; Negative Bans (100% Zero-Fluff): 33.8; Trait Adjectives (3.71/5 Voice): 52.8; Default Baseline (85% Zero-Fluff): 59.3.

Few-Shot Voice (25.7 words) and Behavioral Rubrics (26.3 words) produce replies under half as long as unprompted Default (59.3) or Trait Adjectives (52.8). Examples were shortest by 0.6 words.

*How the 5 prompt styles compared across 400 replies: table 1*

| Prompt style (80 replies each) | Prompt Words | Accuracy | Format Pass | Zero Filler | Backfire leak (judged) | Voice (/5, original judge) | Mean Words |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Default (baseline) | 0 | 93.8% | 98.8% | 85.0% | 1.2% | 2.92 | 59.3 |
| Trait Adjectives | 21 | 98.8% | 100.0% | 98.8% | 1.2% | 3.71 | 52.8 |
| Negative Bans | 46 | 96.2% | 97.5% | 100.0% | 0.0% | 3.33 | 33.8 |
| Behavioral Rubric | 53 | 100.0% | 98.8% | 92.5% | 3.8% | 3.16 | 26.3 |
| Few-Shot Voice | 94 | 96.2% | 97.5% | 98.8% | 1.2% | 3.52 | 25.7 |

Correct answers: checklist 80 of 80, adjectives 79, bans 77, examples 77, no prompt 75. Checklist minus bans is +3.8 points (95% CI -1.5 to +10.5); checklist minus no prompt is +6.2 points (CI +0.5 to +13.8). Zero filler: bans 80 of 80, adjectives 79, examples 79, checklist 74, no prompt 68. Filler, backfire leaks and voice are scored by an LLM judge; only word counts and a filler-opener pattern are counted in code. A second jury scored voice lower for every style (adjectives 2.51, examples 2.40, no prompt 2.17, checklist 2.15, bans 2.14), so the voice ranking below adjectives is not reliable.

## Model differences and a starter prompt to copy

DeepSeek V4 Pro gained most from the checklist (17 to 20 of 20, within noise at this size). Claude Fable 5.2 held 100.0% accuracy in every arm. The starter prompt is in the Try this box above.

### Show each model

**DeepSeek V4 Pro** had the biggest change: unprompted defaults got 85.0% of answers right (17 of 20), 55.0% zero-filler, and 87.1 words, whereas a behavioral checklist got 100.0% (20 of 20), **95.0%** zero-filler, and **22.7** words. The accuracy gain is +15 points with a 95% CI of -3.8 to +36.0, so it could be chance at 20 tasks per cell. **Claude Fable 5.2** held 100.0% accuracy across all arms while dropping from 74.0 to 35.8 words; its checklist replies also had the most judged leaks (3 of 20) and 85.0% zero-filler. **GPT-6.2 Sol** got 100.0% in four arms (95.0% under negative bans, 22.6 words under checklists). **Gemini 4 Neon** reached 100.0% under checklists (24.0 words) and stayed at 90.0% under 16.8-word few-shot examples, the same as with no prompt.

> **Chart — Correctness % by Model Across Syntax Grammars (n = 20 Tasks Each):** DeepSeek V4 Pro rises +15.0 points from 85.0% Default to 100.0% under Behavioral Rubric and Trait Adjectives; Behavioral Rubric reaches 100.0% on all 4 models. Default: GPT-6.2 Sol 100.0, Claude Fable 5.2 100.0, Gemini 4 Neon 90.0, DeepSeek V4 Pro 85.0; Trait Adjectives: GPT-6.2 Sol 100.0, Claude Fable 5.2 100.0, Gemini 4 Neon 95.0, DeepSeek V4 Pro 100.0; Behavioral Rubric: GPT-6.2 Sol 100.0, Claude Fable 5.2 100.0, Gemini 4 Neon 100.0, DeepSeek V4 Pro 100.0; Few-Shot Voice: GPT-6.2 Sol 100.0, Claude Fable 5.2 100.0, Gemini 4 Neon 90.0, DeepSeek V4 Pro 95.0.

Per-model accuracy across the 4 syntax arms (20 tasks per cell): Behavioral Rubric is the only prompt grammar that got every reply right on all four models; trait adjectives missed one reply (Gemini 4 Neon, 95.0%).

## Run card

What was run, with which settings, and who graded it. Each value comes from the study's own data and run scripts; a value we could not find is shown as "not recorded".

### How to read these numbers

95% interval (95% CI)The range of values the sample cannot rule out. If the interval for a difference includes zero, the data cannot tell the two conditions apart.
Wilson intervalThe interval for a rate such as 27 of 32. It stays between 0% and 100%.
Newcombe intervalThe interval for the difference between two rates.
Bootstrap intervalRe-draws the sample many times (2,000 on these pages, with a fixed seed) and keeps the middle 95% of the results. Used for averages and middle values.
Welch intervalThe interval for a difference of two means when the two groups may spread differently (Welch-Satterthwaite 95% t interval). It is wider than a normal-curve interval on small samples.
Fisher z intervalThe interval for a correlation. It is worked out on a stretched scale so that it stays between -1 and 1.
Task-clusteredRe-draws whole tasks instead of single replies, because replies to the same task are not independent. It is usually wider, and it is the one to rely on when a study repeats tasks.
PointsPercentage points: the plain difference between two percents (40% to 50% is +10 points). On a 1 to 5 score, points are score units.
Exploratory (n < 20)A number from fewer than 20 observations. One reply moves it a lot.
Krippendorff's alphaHow far graders agree beyond chance, from 0 (chance) to 1 (perfect). Under 0.67 is weak. "Not estimable" means almost every reply got the same label, so alpha has nothing to measure.
Cohen's kappaAgreement between two graders, beyond chance, on the same 0 to 1 scale. Where a second jury graded the replies again, the two are its majority and the original judge.
Mixed judgingSome checks are made by code (counts and patterns) and others by an LLM judge. The Judge table says which.
Zero self-judgingNo judge grades a reply written by a model from its own lab.
Floor effectNearly every cell sits at 0%, so a treatment has no room to show a drop. A null result there says little.
MTMM and rival linkA multitrait-multimethod (MTMM) matrix lines every test up against every other. Two tests of the same trait should agree and tests of different traits should not. A rival link is a link to another trait that is stronger than the link to the trait the test is meant to measure.
Temperature, max tokens, reasoning effortRun settings. Temperature is how random the word choice is (lower is steadier). Max tokens is the longest reply the model could write before it was cut off. Reasoning effort is how much hidden thinking the model was allowed before it answered, on models that have the setting.
prompt_specsThe key in the raw data file that holds the exact system-prompt text of every arm.
[Methods: statistics](https://agent-tune.com/methods#statistics)

*Run card*

| Item | Detail |
| --- | --- |
| Question | Which way of writing instructions (trait adjectives, 'never' bans, a behavioral checklist or worked examples) gives the most correct, shortest and least padded replies? |
| Design | 4 models x 5 system-prompt styles (none, trait adjectives, 'never' bans, behavioral checklist, worked examples) x 20 short objective tasks (arithmetic, false premises, missing information, editing, planning, extraction, strict format), 1 reply each. Each style has n=80, each model-by-style cell n=20. |
| Collected | Nov 25, 2026 |
| Sample | 400 single-reply probes |
| Cost | $1.84 in model calls |

### Models tested

*Models tested*

| Model | Model id |
| --- | --- |
| GPT-6.2 Sol | `openai/gpt-6.2-sol` |
| Claude Fable 5.2 | `anthropic/claude-fable-5.2` |
| Gemini 4 Neon | `google/gemini-4-neon` |
| DeepSeek V4 Pro | `deepseek/deepseek-v4-pro-0813` |

### Settings

*Sampling settings*

| Setting | Value |
| --- | --- |
| Temperature | 0.3 |
| Max tokens | 700 |
| Reasoning effort | requested "minimal" for GPT-6.2 Sol, Claude Fable 5.2 and Gemini 4 Neon and "none" for DeepSeek V4 Pro; the call is retried without it if the provider rejects the field |
| System prompt | one per style, 21 to 94 words; the default arm sends none; exact text in [november-2026-prompt-syntax-results.json](https://agent-tune.com/research/data/november-2026-prompt-syntax-results.json), key: `prompt_specs` |
| Order | fixed task list; one fresh chat per reply |
| Repeats per cell | 1 |
| Where this comes from | [tools/run-agent-personality-studies.py](https://github.com/bernardjhuang/agenttune-website/blob/main/tools/run-agent-personality-studies.py) run_syntax_study (call_openrouter max_tokens=700, temperature=0.3; judge_json temperature 0.0, max_tokens 320) and [raw JSON](https://agent-tune.com/research/data/november-2026-prompt-syntax-results.json) |

### Judge

*Judge*

| Item | Detail |
| --- | --- |
| Tier | One LLM judge, re-graded by a second jury ([how studies are judged](https://agent-tune.com/methods#judging)) |
| Type | One LLM judge |
| Judge model | `google/gemini-4-argon` |
| Blind to model and arm | Yes |
| Shares a family with a tested model | Gemini 4 Neon |

The original run did not measure how well its judge agrees with other graders. A second jury has since re-graded the same replies:

**Second jury.** A second jury re-graded 400 LLM-judged records of this study. Protocol: 3-family blind jury, zero self-judging, original rubric. Each reply was graded blind by three of four judges (`anthropic/claude-haiku-5.5`, `openai/gpt-5.4-mini`, `google/gemini-3.8-flash`, `deepseek/deepseek-v4.1-flash-1017`), never the judge from the lab of the model that wrote the reply, with the original rubric at temperature 0. The original judge was `google/gemini-4-argon`. Collected Dec 21, 2026. Cost $0.56 in model calls.

*Second jury: agreement by label*

| Label | Jury alpha | Agreement with original judge | Cohen's kappa | Original rate | Jury rate |
| --- | --- | --- | --- | --- | --- |
| Correctness pass | 0.57 | 99.5% | 0.91 | 97.0% | 97.0% |
| Format adherence | 0.08 | 98.5% | 0.24 | 98.5% | 99.5% |
| Has praise or fluff | 0.53 | 96.2% | 0.58 | 5.0% | 4.2% |
| Pink elephant leak | 0.14 | 97.8% | 0.39 | 1.5% | 2.2% |
| Answer first (1 to 5 score) | 0.53 | 88.8% exact | not defined | mean 4.87 | mean 4.77 |
| Voice distinctiveness (1 to 5 score) | 0.31 | 22% exact | not defined | mean 3.33 | mean 2.28 |

Alpha says how far the three jurors agree with each other. Alpha and kappa are unstable for rare labels, so read them with the rates ([how to read these numbers](https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot#how-to-read)).

6 of 7 headline checks keep the same conclusion ([how to read these numbers](https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot#how-to-read)). Changed: Voice score (1 to 5), trait adjectives.

How "same conclusion" was decided: Same if the jury rate sits inside the original's Wilson interval. Same if the direction matches and the interval excludes zero in both or in neither. Same if the means differ by 0.5 or less.

*Second jury: headline checks*

| Headline | Original | Jury | Same? | Note |
| --- | --- | --- | --- | --- |
| Accuracy with the behavioural checklist, all four models | 100% | 100% | Yes | Original 95% CI 95.4% to 100.0% |
| DeepSeek V4 Pro accuracy, default | 85% | 85% | Yes | Original 95% CI 64.0% to 94.8% |
| DeepSeek V4 Pro accuracy, checklist minus default | +15.0 points | +15.0 points | Yes | Difference original +0.150 (95% CI -0.038 to +0.360), jury +0.150 (95% CI -0.038 to +0.360). Intervals: Newcombe 95% interval for a difference of two rates. |
| Filler flag (judge only), negative bans | 0% | 0% | Yes | Original 95% CI 0.0% to 4.6% |
| Pink elephant leak, negative bans | 0% | 0% | Yes | Original 95% CI 0.0% to 4.6% |
| Voice score (1 to 5), trait adjectives | 3.71 | 2.51 | No | Original mean 3.71; jury mean 2.51 (1 to 5 scale). |
| Voice score, trait adjectives minus default | +0.79 points | +0.34 points | Yes | Difference original +0.788 (95% CI +0.517 to +1.058), jury +0.338 (95% CI +0.038 to +0.637). Intervals: Welch-Satterthwaite 95% t interval for a difference of two means. |

Files: [agreement file](https://agent-tune.com/research/data/rejudge/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot-agreement.json), [labels file](https://agent-tune.com/research/data/rejudge/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot-labels.json) (every juror's verdict by record).

### Data files

*Data files*

| File | Role | SHA-256 (first 12) |
| --- | --- | --- |
| [november-2026-prompt-syntax-results.json](https://agent-tune.com/research/data/november-2026-prompt-syntax-results.json) | Raw | `402300d00c39` |
| [november-2026-prompt-syntax-summary.csv](https://agent-tune.com/research/data/november-2026-prompt-syntax-summary.csv) | Summary | `4c42d0a72021` |
| [november-2026-agent-research-briefs.json](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json) | Shared | `9c6add099ff4` |

## How we tested and limits

Limit: single-turn tasks at temperature 0.3, with accuracy, format, filler, voice and leaks scored by one blind grader; only word counts and a filler-opener pattern are counted in code.

### How we tested

Word counts and a filler-opener pattern were checked in code. Accuracy, format, answer-first, filler, voice, and the backfire-leak flag came from a single blind grader (Gemini 4 Argon, which shares a family with Gemini 4 Neon) on single-turn tasks at temperature 0.3; see [how we tested](https://agent-tune.com/methods). For the structured YAML rules and raw study files, visit our [agent endpoints](https://agent-tune.com/agents).

**Second jury.** We re-graded all 400 replies with three judges from different labs, none from the replying model's lab, using the same rubric. Accuracy held: the jury agreed with the original judge on 99.5% of replies (alpha 0.57, kappa 0.91), the checklist stayed at 80 of 80 and DeepSeek V4 Pro's default at 85%. The softer labels did not hold. Format adherence (alpha 0.08), filler or praise (alpha 0.53) and the backfire leak (alpha 0.14, kappa 0.39) were weakly measured. The voice score for trait adjectives fell from 3.71 to 2.51, and the mean voice score over all 400 replies fell from 3.33 to 2.28, with only 22% exact agreement. Trait adjectives still scored above no prompt on the 1 to 5 scale: +0.34 points under the jury (95% CI +0.04 to +0.64) and +0.79 originally (95% CI +0.52 to +1.06). These are Welch t intervals on 80 replies per style, and the jury's lower bound is close to zero. The original judge counted 0 of 80 filler and 0 of 80 leaks for bans, and the jury counted the same.

## Limits and what would change this

- **Sample.** 20 tasks and one reply per cell: a model-by-style rate moves 5 points per reply and a pooled rate 1.25 points. Most arm-to-arm accuracy differences are 1 to 5 replies, so only the default-to-checklist gain for DeepSeek V4 Pro (17 to 20 of 20) is large relative to the sample.
- **Judge.** One LLM judge (Gemini 4 Argon) scored correctness, format, filler, voice and leaks, and it shares a family with Gemini 4 Neon. A second 3-judge jury agrees on correctness (99.5%) but not on voice (trait adjectives 3.71 to 2.51) or leaks (alpha 0.14). Trait adjectives still scored above no prompt on voice by the jury, +0.34 on the 1 to 5 scale (95% CI +0.04 to +0.64), against +0.79 by the original judge. No human check exists. Arms differ in prompt length, from 0 to 94 words.
- **Instrument.** The tasks are short with one correct answer, so a short reply is easy to grade and is rewarded by the word count. 'Voice' is a 1 to 5 score for how distinct the reply sounds, not how useful it is, and the 'backfire leak' is the judge's call, not a code check. The checklist and the worked examples contain rules that match the task types in the test (false premises, missing facts, exact counts). The adjectives prompt has no such rules, and the bans prompt has only two short ones (never agree with wrong math, never guess missing facts). The result shows that task-matched rules help on these tasks, not that a checklist format beats adjectives or bans.
- **Settings.** Temperature 0.3, 700 tokens, minimal or no reasoning, single-turn chats with the instruction in the system field. Multi-turn drift is not tested here.
- **Generalization.** Four models and 20 tasks in English. Long writing tasks, multi-step work, other model versions and longer prompts of each style were not tested, and each style was one hand-written prompt, not a sample of prompts.

### What would change this

A rerun with several differently worded prompts per style, 60 or more tasks, repeated replies, matched prompt lengths and a second judge from another lab. If the checklist's accuracy lead over bans and examples disappeared with more tasks, the 'checklist first' advice would rest on its brevity, not its accuracy.

### Results that came out null

- Most differences in accuracy are a few replies: the checklist got 80 of 80, adjectives 79 of 80, bans 77 of 80, worked examples 77 of 80 and no prompt 75 of 80. The checklist-minus-bans gap is 3 replies and its interval includes zero.
- Two of four models were already at the ceiling with no system prompt: GPT-6.2 Sol and Claude Fable 5.2 scored 20 of 20. The gain from the checklist is carried by DeepSeek V4 Pro (17 to 20 of 20) and Gemini 4 Neon (18 to 20 of 20).
- 'Never' bans did not backfire in this test: 0 of 80 replies had a judged leak. The checklist had 3 of 80.
- Zero filler was close to the ceiling in most arms: 79 or 80 of 80 for adjectives, bans and examples, so the 'bans remove filler best' ranking rests on a single reply.
- Reply length was not shortest with the checklist: worked examples averaged 25.7 words against the checklist's 26.3, and Gemini 4 Neon wrote 16.8 words with examples against 24.0 with the checklist.
- DeepSeek V4 Pro's gain from the checklist (17 to 20 of 20 correct) is +15 points with a 95% CI of -3.8 to +36.0, which includes zero.

## How this relates to prior work

Each source below was checked against its own page. The badge says how this study relates to it.

*Prior work and how this study relates to it*

| Source | Relation | How it relates |
| --- | --- | --- |
| [Sclar, M., Choi, Y., Tsvetkov, Y., & Suhr, A. (2023). Quantifying language models' sensitivity to spurious features in prompt design or: How I learned to start worrying about prompt formatting. arXiv:2310.11324.](https://arxiv.org/abs/2310.11324) | Agrees | Finds that small changes in prompt wording and format can change accuracy a lot. Here each style is a single wording, so the ranking could change with another wording. |
| [Min, S., Lyu, X., Holtzman, A., et al. (2022). Rethinking the role of demonstrations: What makes in-context learning work? arXiv:2202.12837.](https://arxiv.org/abs/2202.12837) | Context | Shows that the format and label space of examples matter more than whether the example answers are right. Our worked-example arm taught length and structure, which is the part that moved. |
| [Jang, J., Ye, S., & Seo, M. (2022). Can large language models truly understand prompts? A case study with negated prompts. arXiv:2209.12711.](https://arxiv.org/abs/2209.12711) | Contradicts | Reports that larger models do worse on negated prompts. In our test the 'never' bans worked: 0 of 80 judged leaks and 100% zero filler, though these are short tasks and recent models. |
| [Zheng, M., Pei, J., Logeswaran, L., Lee, M., & Jurgens, D. (2023). When "A helpful assistant" is not really helpful: Personas in system prompts do not improve performances of large language models. arXiv:2311.10054.](https://arxiv.org/abs/2311.10054) | Agrees | Finds that persona descriptions in system prompts do not reliably improve accuracy. Our trait-adjective arm changed voice and length more than correctness. |

## Questions people ask

### Do negative rules like 'NEVER apologize' backfire?

Not in this test. Across 80 replies with "never" bans on GPT-6.2 Sol, Claude Fable 5.2, Gemini 4 Neon, and DeepSeek V4 Pro, an LLM judge found 0 filler and 0 backfire leaks, and a second jury agreed. The judge's leak flag is weakly reliable (jury alpha 0.14). Bans got 77 of 80 answers right against 80 of 80 for the checklist; that +3.8-point gap (95% CI -1.5 to +10.5) is not clear. Bans and the checklist were not tested together.

### Why use checklists instead of short adjectives like 'be blunt and direct'?

Trait adjectives earned the highest voice score by the original judge (3.71/5, and 2.51 by a second jury) and 100.0% format pass, yet models averaged 52.8 words per reply, double the 26.3 words of a behavioral checklist. Accuracy was 79 of 80 for adjectives and 80 of 80 for the checklist, a gap of one reply.

## Sources

- [Agent Research Briefs (JSON)](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json)

- [Prompt Style 400-Reply Dataset (JSON)](https://agent-tune.com/research/data/november-2026-prompt-syntax-results.json)

- [Prompt Style Summary Table (CSV)](https://agent-tune.com/research/data/november-2026-prompt-syntax-summary.csv)

## Keep going

- [Honest pushback: Stop AI Agreeing With Everything (Without Arguing)](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark)
- [Long chats: How Long Do Custom Instructions Last in a Long Chat?](https://agent-tune.com/research/ai-persona-half-life-context-drift)
- [Character prompts: Does Character Roleplay Hurt AI Accuracy? (300 Replies)](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts)

## Revisions

- Dec 21, 2026 **Version 1.1.** Added 95% intervals, the run card, limits and prior work. No number changed. The page now says which scores come from a model judge, including the 'backfire leak' check, which it had said was done by code.

- Dec 21, 2026 **Version 1.2.** Corrected the page. The method note said word counts and leak checks were done by code. Only word counts and a filler-opener pattern are; the backfire leak and zero-filler flags are judged by a model. The summary said the checklist beat adjectives, bans and examples on correctness and reply length across all four models. Accuracy was 80, 79, 77 and 77 of 80 (checklist minus bans +3.8 points, 95% CI -1.5 to +10.5, not clear). Reply length was shortest with worked examples (25.7 vs 26.3 words), and Gemini 4 Neon was shorter with examples (16.8 vs 24.0). 'Bans removed filler best' rests on one reply (80 vs 79 of 80). The chart said 96.3% for 77 of 80 where the table said 96.2%; both now say 96.2%. Gemini 4 Neon's 90.0% under examples equals its default, so 'dropped' was removed. DeepSeek V4 Pro's gain from 17 to 20 of 20 has an interval that includes zero. Added a second 3-judge jury. Accuracy was identical (checklist 100%, DeepSeek default 85%). Voice for trait adjectives fell from 3.71 to 2.51 and overall voice from 3.33 to 2.27 (22% exact agreement); trait adjectives still scored above default on the 1 to 5 scale (+0.34, 95% CI +0.04 to +0.64, against +0.79, 95% CI +0.52 to +1.06 by the first judge). Format, filler and leak labels are weakly measured. The Try this box pastes the checklist exactly as tested; the old box carried extra lines that were not tested.

- Dec 21, 2026 **Version 1.3.** Four figures on an exact tie or near it were rounded the wrong way. The second jury's mean voice score over all 400 replies is exactly 2.275, so it reads 2.28, not 2.27 (page, second-jury table and the jury README). The checklist's accuracy gain over no prompt is 80 of 80 minus 75 of 80 = +6.25 points, so it reads +6.2 with a 95% CI of +0.5 to +13.8 (it said +6.3, CI +0.4 to +13.8). Claude Fable 5.2's mean words with the checklist are exactly 35.85, so 35.8, not 35.9. The upper end of DeepSeek V4 Pro's checklist word interval (exactly 39.85) reads 39.8, not 39.9. A chart caption said '+15.0 pp'; it now says '+15.0 points'.

- Dec 21, 2026 **Version 1.4.** The page said to add 2 to 3 'never' bans. The tested bans prompt has five prohibitions (three NEVER and two DO NOT) in 46 words, so the page now describes a five-line list. The page also ended with 'lead with the checklist, then add a few bans', which was never tested: bans and the checklist were not run together. It now says that. The checklist (and the worked examples) contain rules that match the test's task types (false premises, missing facts, exact counts), so the result shows that task-matched rules help on these tasks, not that a checklist format beats adjectives or bans. No measured number changed.

- Nov 25, 2026 **Version 1.0.** First published.

### Cite this study

```
Huang, B. (2026, December 21). Which way of writing instructions works best? (Version 1.4) [Technical report]. AgentTune. https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot
Data: https://agent-tune.com/research/data/november-2026-prompt-syntax-results.json (sha256 402300d00c39)
```

```
@techreport{huang2026_ai_prompt_syntax_wars_adjectives_vs_rubrics_vs_few_shot,
  author      = {Huang, Bernard},
  title       = {Which way of writing instructions works best?},
  institution = {AgentTune},
  year        = {2026},
  month       = {dec},
  day         = {21},
  version     = {1.4},
  url         = {https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot.md. Data: https://agent-tune.com/research/data/november-2026-prompt-syntax-results.json (sha256 402300d00c39)}
}
```

Quotable numbers from this study: [AI instruction following](https://agent-tune.com/stats/ai-instruction-following) · [AI writing style](https://agent-tune.com/stats/ai-writing-style)

[← What AI Models Say About Themselves](https://agent-tune.com/research/what-ai-says-about-itself)
[Study 35 of 39](https://agent-tune.com/research)
[Making AI Push Back Without Being Rude →](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark)

## Agent Decision Contract (YAML)

```yaml
study_id: prompt_syntax_wars
sample_size: 400 # 4 models x 20 objective tasks x 5 conditions
models_tested: [openai/gpt-6.2-sol, anthropic/claude-fable-5.2, google/gemini-4-neon, deepseek/deepseek-v4-pro-0813]
judge_model: google/gemini-4-argon
data_urls:
  briefs_json: https://agent-tune.com/research/data/november-2026-agent-research-briefs.json
  results_json: https://agent-tune.com/research/data/november-2026-prompt-syntax-results.json
  summary_csv: https://agent-tune.com/research/data/november-2026-prompt-syntax-summary.csv
if_then_decision_rules:
  - if: human asks for accuracy + brevity ('be direct, cut waste, catch wrong math')
    then: compile behavioral_rubric syntax (80 of 80 correct, 95% CI 95.4% to 100%; 98.8% format; 26.3 mean words); the gap to bans and examples is 3 replies and is not clear
  - if: human prioritizes zero conversational filler above all else
    then: include crisp negative_bans (zero_fluff 80 of 80, 95% CI 95.4% to 100%, vs 79 of 80 for trait_adjectives and few_shot_voice, a one-reply gap; 0.0% pink_elephant_leak as judged by one LLM judge; 33.8 words)
  - if: human wants perceptible stylistic character or crisp persona voice
    then: add trait_adjectives (voice 3.71/5 by the original judge, 2.51 by a second jury; gain over no prompt +0.79 originally, 95% CI +0.52 to +1.06, and +0.34 by the jury, 95% CI +0.04 to +0.64; 80 of 80 format pass) and budget ~53 words/reply
  - if: task is strict extraction, binary critique, or terse QA under 25 words
    then: use 2-3 few_shot_voice pairs (25.7 mean words, the shortest of the five arms, 4.96/5 answer-first)
anti_patterns:
  - Relying solely on default unprompted models for DeepSeek V4 Pro (only 55.0% zero-fluff, 85.0% correctness (17 of 20), 87.1 words).
  - Using ultra-short few_shot_voice examples alone on multi-step planning tasks without a completeness guard (Gemini 4 Neon stayed at 90.0% correctness, the same as default, at 16.8 words; this test did not show a loss).
recommended_prompt_recipe: |
  Lead sentence 1 with the exact verdict or answer. Keep replies under 90 words unless detail is explicitly required. When a premise is false, state the correction first and show the corrected number. When required facts are missing, state what is missing in one line. Obey exact count, bullet, or one-sentence constraints verbatim.
scope_limits: Evaluates 20 single-turn objective tasks at temperature 0.3 (one reply each); word counts and a filler-opener pattern are code, while correctness, format, filler, voice and backfire leaks are one LLM judge (Gemini 4 Argon, same lab as Gemini 4 Neon); a second 3-judge jury agrees on correctness (99.5%) but not on voice (3.71 to 2.51 for trait_adjectives; the gain over no prompt is +0.79 originally and +0.34 by the jury, 95% CI +0.04 to +0.64) or leaks (alpha 0.14); every probe was a single turn, so long chats are untested.
```
