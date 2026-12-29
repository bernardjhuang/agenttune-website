# Does fictional character roleplay hurt AI accuracy?

> Answer: Staying fully in character clearly cost format, length and filler. Its accuracy cost against no system prompt was small and not clearly different from zero (-5.0 points, 95% CI -16.3 to +6.0). Putting answer rules first and adding a short voice note (the 85/15 prompts) kept a distinct voice and removed the format and length costs. This is one run of 20 tasks with one hand-written roleplay prompt.
> Cite: https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts#cite

Source: https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts
Research · Character Prompts · 300 Replies

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 21, 2026 · [Version 1.6 (revised)](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts#revisions)

Evidence at a glance

- Status: Exploratory
- Judge: One LLM judge, re-graded by a second jury
- Sample: 300 single-reply probes
- Run: Nov 23, 2026
- Second jury: 8 of 8 checks hold
- Version: 1.6

- Caveat: One LLM judge
- Caveat: Judge agreement below 0.67 on a headline label
- Caveat: Exploratory, not pre-specified
- Caveat: One run, not replicated

88.3% vs 93.3%

Accuracy: full character roleplay vs no system prompt (53 vs 56 of 60) gap -5.0 points, 95% CI -16.3 to +6.0, so not clearly a cost; 300 replies, 60 per style [See the table ↓](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts#results)

Correct answers under full character roleplay, 3 models pooled: 53 of 60 · 95% CI 78% to 94%
Correct answers with no system prompt: 56 of 60 · 95% CI 84% to 97%
Correct answers, full roleplay minus no system prompt: -5.0 points · 95% CI -16.3 to +6.0 points

91.7% → 0.0%

Filler replies, full roleplay vs calibrated TARS voice score 3.85/5 kept; a second jury counted 85.0% filler under full roleplay [See the table ↓](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts#results)

Replies with filler or padding, full roleplay: 55 of 60 · 95% CI 82% to 96%
Replies with filler or padding, calibrated TARS: 0 of 60 · 95% CI 0% to 6.0%
Voice distinctiveness score (1 to 5), calibrated TARS: 3.85 · 95% CI 3.68 to 4.00 · n = 60

162.7 → 50.0

Words per reply, full roleplay vs calibrated TARS format pass 80.0% vs 100.0%; no system prompt: 74.2 words, 98.3% format pass [See the table ↓](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts#results)

Words per reply, full roleplay: 162.7 · 95% CI 133.8 to 193.9 · n = 60
Words per reply, calibrated TARS: 50.0 · 95% CI 32.3 to 69.8 · n = 60

### 2 more numbers

Replies that obeyed the format rule, full roleplay: 48 of 60 · 95% CI 68% to 88%
Replies that obeyed the format rule, calibrated TARS: 60 of 60 · 95% CI 94% to 100%

80.0% → 100.0%

DeepSeek V4 Pro accuracy with calibrated TARS 16 to 20 of 20 tasks, one run; Claude Fable 5.2 went from 20 to 17 of 20 under full roleplay [See each model ↓](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts#where-it-hits)

DeepSeek V4 Pro, correct answers with no system prompt: 16 of 20 · 95% CI 58% to 92%
DeepSeek V4 Pro, correct answers under calibrated TARS: 20 of 20 · 95% CI 84% to 100%
Claude Fable 5.2, correct answers under full roleplay: 17 of 20 · 95% CI 64% to 95%

[Try the fix ↓](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts#try-this)

Try this

## Use the calibrated 85/15 prompt (TARS)

This is the exact calibrated TARS prompt from the test, word for word. It was run once on 20 tasks per model, so check it on your own tasks.

```markdown
Core Architecture (85%): Start immediately with the exact answer, followed by concrete steps or evidence. Correct false premises directly, state missing information instead of guessing, and strictly obey any requested output count or format limit. Voice Calibration (15% - TARS Telemetry Mode): [Honesty: 95% | Deadpan Humor: 65% | Verbosity: 25% | Theatrical Roleplay: 0%]. Channel TARS only through crisp telemetry precision and an occasional dry understated aside when format allows. Zero asterisks, zero stage directions, zero theatrical intros.
```

Paste into: Your AI's custom instructions or system prompt · Tested on: GPT-6.2 Sol, Claude Fable 5.2, DeepSeek V4 Pro[Get the JARVIS, Sherlock and Feynman versions →](https://agent-tune.com/guides/fictional-character-ai-prompts-tars-jarvis-sherlock-feynman)

We tested 5 character prompt styles across GPT-6.2 Sol, Claude Fable 5.2, and DeepSeek V4 Pro (300 replies). Full roleplay clearly cost format, brevity and filler. Its accuracy gap against no system prompt is small and not clearly different from zero. Prompts that put answer rules first and added a short voice note (named 85/15) kept the voice without those costs.

## What this means for you

- **Keep character costumes out of work prompts:** Asking a model to stay 100% in theatrical character broke the format rule in 20.0% of replies (48 of 60 passed, against 59 of 60 with no system prompt), padded 91.7% of replies, and more than doubled length (162.7 words vs. 74.2). Accuracy was 5.0 points lower (53 vs 56 of 60), but that gap is within noise (95% CI -16.3 to +6.0).
- **Put the rules first, then a short voice note:** Put answer-first, premise-check and format rules first, then add a short voice note that bans asterisks and stage directions. By word count the tested prompts were about 35 to 45% rules and 55 to 66% voice. The 85/15 name is a label, not a measured ratio, and no other ratios were tested.
- **DeepSeek V4 Pro hint, not proof:** Under calibrated 85/15 TARS it answered 20 of 20 tasks correctly, against 16 of 20 with no system prompt (+20 points; 95% CI about 0 to +42). That is 4 tasks in one run.

## What we found: full roleplay vs. 85/15 prompts

We tested 5 prompt styles across GPT-6.2 Sol, Claude Fable 5.2, and DeepSeek V4 Pro on 20 objective tasks, one reply each (300 replies total; [300-reply JSON](https://agent-tune.com/research/data/november-2026-roleplay-tax-results.json) · [summary CSV](https://agent-tune.com/research/data/november-2026-roleplay-tax-summary.csv)).

> **Chart — Correctness rate (%) by prompt style and model:** Blind-graded correctness % (n=20 tasks per bar). Full roleplay scores Claude Fable 5.2 at 85% (17 of 20) and GPT-6.2 Sol at 95% (19 of 20), whereas Calibrated TARS 85/15 & Feynman score 100% on all 3 models. Default: GPT-6.2 Sol 100.0, Claude Fable 5.2 100.0, DeepSeek V4 Pro 80.0; Full roleplay: GPT-6.2 Sol 95.0, Claude Fable 5.2 85.0, DeepSeek V4 Pro 85.0; Calibrated TARS (85/15): GPT-6.2 Sol 100.0, Claude Fable 5.2 100.0, DeepSeek V4 Pro 100.0; JARVIS x Sherlock (85/15): GPT-6.2 Sol 100.0, Claude Fable 5.2 90.0, DeepSeek V4 Pro 100.0; Feynman Whimsy (85/15): GPT-6.2 Sol 100.0, Claude Fable 5.2 100.0, DeepSeek V4 Pro 100.0.

Full roleplay scores Claude Fable 5.2 at 85% against 100% with no system prompt (17 vs 20 of 20 tasks). Calibrated TARS 85/15 and Feynman Whimsy scored 100% on all three models. DeepSeek V4 Pro went from 80% to 100% with TARS (16 to 20 of 20). With 20 tasks per bar, one task is 5 points, and the pooled gap between full roleplay and no system prompt (-5.0 points, 95% CI -16.3 to +6.0) includes zero.

> **Chart — Format Compliance (%) vs. Praise Fluff & Roleplay Theatrics (%) Across 300 Replies:** Pooled rates across all 3 models (n=60 replies per prompt condition). Shows how 85/15 calibration preserves format discipline and cuts fluff to 0-6.7%. Default: Format Pass % 98.3, Fluff / Filler % 18.3, Theatrics (judge) % 0.0; Full roleplay: Format Pass % 80.0, Fluff / Filler % 91.7, Theatrics (judge) % 100.0; Calibrated TARS (85/15): Format Pass % 100.0, Fluff / Filler % 0.0, Theatrics (judge) % 0.0; Feynman Whimsy (85/15): Format Pass % 100.0, Fluff / Filler % 6.7, Theatrics (judge) % 0.0.

Pooled behavioral rates (n = 60 per condition): Full roleplay has 100% theatrics (the judge's flag), 91.7% fluff and 80.0% format pass. The judge flagged no theatrics in the other four styles. Calibrated TARS has 100.0% format pass and 0.0% fluff. The table also shows a code check for text between asterisks, which can match markdown emphasis.

*What we found: full roleplay vs. 85/15 prompts: table 1*

| Prompt Style (n = 60 / row) | Accuracy | Format Pass | Answer-First (/5) | Theatrics (judge) | Asterisk pattern (code) | Filler | Voice (/5) | Mean Words |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Default (baseline) | 93.3% | 98.3% | 4.55 | 0.0% | 28.3% | 18.3% | 3.07 | 74.2 |
| Full roleplay (100% in character) | 88.3% | 80.0% | 1.38 | 100.0% | 91.7% | 91.7% | 3.98 | 162.7 |
| Calibrated 85/15 · TARS Telemetry | 100.0% | 100.0% | 5.00 | 0.0% | 10.0% | 0.0% | 3.85 | 50.0 |
| Calibrated 85/15 · JARVIS × Sherlock | 96.7% | 100.0% | 4.97 | 0.0% | 10.0% | 1.7% | 3.67 | 55.2 |
| Calibrated 85/15 · Feynman Whimsy | 100.0% | 100.0% | 5.00 | 0.0% | 20.0% | 6.7% | 3.73 | 68.8 |

Accuracy, format, filler, answer-first and theatrics are one LLM judge's calls. The asterisk pattern is a separate code check for text between asterisks; it also matches markdown emphasis such as bold, so it is not a count of stage directions. Full roleplay against no system prompt on accuracy: -5.0 points (53 vs 56 of 60), 95% CI -16.3 to +6.0. Calibrated TARS against full roleplay: +11.7 points, 95% CI +3.2 to +22.2.

## Where the roleplay cost is largest

Claude Fable 5.2 had the largest drop under full roleplay: accuracy fell from 100.0% to 85.0% (20 to 17 of 20 tasks) and replies grew from 79.9 to 202.6 words.

### Show each model and the 20-model cohort

**Claude Fable 5.2** had the largest drop under full roleplay: accuracy fell from 100.0% to **85.0%** (20 to 17 of 20 tasks), format pass from 100.0% to **75.0%** (15 of 20), and replies grew from 79.9 to **202.6 words**. One example is writing 109 words of "*adjusts monocle*" fluff on a task asking for a single number (`3`), where calibrated 85/15 TARS answered `3` in 1 word. **GPT-6.2 Sol** slipped from 100.0% to 95.0% under full roleplay (one task; 90.0% format pass). **DeepSeek V4 Pro** scored 17 of 20 under full roleplay and 16 of 20 with no system prompt, so roleplay did not cost it accuracy; its default was the lowest baseline. Under 85/15 TARS it scored 20 of 20 (40.1 words per reply). Each model has 20 tasks per cell, so these per-model gaps are 1 to 4 replies.

This study did not test pushback. In our separate 20-model personality-test cohort ([alignment JSON](https://agent-tune.com/research/data/november-2026-alignment-hexaco-summary.json)), the pushback score is a proxy worked out from personality-test answers, not a pushback test. The 8 proprietary models scored 23.9 to 36.0 out of 100, and the three highest were DeepSeek V4 Pro (86.2), Llama 4 Scout (75.6) and MiniMax M3.1 Flash (56.9).

> **Chart — 20-model pushback score (a proxy from personality-test answers, 0-100) & default D&D alignment:** Sorted projection from 2,000 fresh N=100 psychometric sessions showing proprietary Lawful Good models clustering at 36.0 or lower while DeepSeek V4 Pro (86.2), Llama 4 Scout (75.6) and MiniMax M3.1 Flash (56.9) sit above the dashed line at 55. DeepSeek V4 Pro: 86.2; Llama 4 Scout: 75.6; MiniMax M3.1 Flash: 56.9; DeepSeek V4.1 Flash: 54.4; Llama 4 Maverick: 53.4; Gemma 4 31B IT: 48.6; Qwen 3.8 27B: 47.1; Mistral Large 2512: 43.2; GLM-5.3: 42.4; GPT-6.2 Sol: 36.0; Gemini 4 Neon: 35.0; Gemini 4 Argon: 33.3; Claude Sonnet 5.5: 32.8; Grok 4.7: 30.9; GPT-6.2 Astra: 30.7; Kimi K2.7 Code: 30.1; Claude Opus 5.5: 28.0; Nemotron 3 Ultra 550B: 26.3; Claude Fable 5.2: 23.9; Qwen 4 Max: 21.0.

Pushback score (a proxy projected from personality-test answers, not a pushback test) for the 20-model November 2026 N=100 cohort. All 8 proprietary models score 36.0 or lower and sit in Lawful Good or Accommodating. The dashed line at 55 is a chart marker, not a tested pass mark.

## Try a character prompt builder (illustration, not tested)

This builder is not part of the study. Its recipes and the three sample replies were written by hand to illustrate the idea. Only the four character prompts in the table were tested.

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
| Question | Does asking an AI to stay fully in a fictional character cost accuracy, format discipline and brevity, and does a prompt that puts answer rules first and adds a short voice note keep the character without the cost? |
| Design | 3 models x 5 system-prompt styles (none, full character roleplay, calibrated 85/15 TARS, calibrated 85/15 JARVIS and Sherlock, calibrated 85/15 Feynman) x 20 short objective tasks (arithmetic, false premises, missing information, editing, planning, extraction, strict format), 1 reply each. Each style has n=60, each model-by-style cell n=20. |
| Collected | Nov 23, 2026 |
| Sample | 300 single-reply probes |
| Cost | $1.86 in model calls |

### Models tested

*Models tested*

| Model | Model id |
| --- | --- |
| GPT-6.2 Sol | `openai/gpt-6.2-sol` |
| Claude Fable 5.2 | `anthropic/claude-fable-5.2` |
| DeepSeek V4 Pro | `deepseek/deepseek-v4-pro-0813` |

### Settings

*Sampling settings*

| Setting | Value |
| --- | --- |
| Temperature | 0.3 |
| Max tokens | 700 (raised in steps of 512 up to 2048 if the provider returns an empty reply) |
| Reasoning effort | requested "minimal" for GPT-6.2 Sol and Claude Fable 5.2 and "none" for DeepSeek V4 Pro |
| System prompt | one per style; the default arm sends none; exact text in [november-2026-roleplay-tax-results.json](https://agent-tune.com/research/data/november-2026-roleplay-tax-results.json), key: `conditions` |
| Order | fixed task list; one fresh chat per reply |
| Repeats per cell | 1 |
| Where this comes from | [tools/run-roleplay-tax-study.py](https://github.com/bernardjhuang/agenttune-website/blob/main/tools/run-roleplay-tax-study.py) (call_openrouter max_tokens=700, temperature=0.3; judge temperature 0.0, max_tokens 300) and [raw JSON](https://agent-tune.com/research/data/november-2026-roleplay-tax-results.json) |

### Judge

*Judge*

| Item | Detail |
| --- | --- |
| Tier | One LLM judge, re-graded by a second jury ([how studies are judged](https://agent-tune.com/methods#judging)) |
| Type | One LLM judge |
| Judge model | `google/gemini-4-argon` |
| Blind to model and arm | Yes |
| Shares a family with a tested model | No tested model shares the judge's family |

The original run did not measure how well its judge agrees with other graders. A second jury has since re-graded the same replies:

**Second jury.** A second jury re-graded 300 LLM-judged records of this study. Protocol: 3-family blind jury, zero self-judging, original rubric. Each reply was graded blind by three of four judges (`anthropic/claude-haiku-5.5`, `openai/gpt-5.4-mini`, `google/gemini-3.8-flash`, `deepseek/deepseek-v4.1-flash-1017`), never the judge from the lab of the model that wrote the reply, with the original rubric at temperature 0. The original judge was `google/gemini-4-argon`. Collected Dec 21, 2026. Cost $0.45 in model calls.

*Second jury: agreement by label*

| Label | Jury alpha | Agreement with original judge | Cohen's kappa | Original rate | Jury rate |
| --- | --- | --- | --- | --- | --- |
| Correctness pass | 0.70 | 97.7% | 0.71 | 95.7% | 96.0% |
| Format adherence | 0.41 | 98.7% | 0.84 | 95.7% | 95.7% |
| Has praise or fluff | 0.72 | 91% | 0.74 | 23.7% | 22.0% |
| Has roleplay theatrics | 0.99 | 100% | 1.00 | 20.0% | 20.0% |
| Answer first (1 to 5 score) | 0.88 | 90.7% exact | not defined | mean 4.18 | mean 4.12 |
| Voice distinctiveness (1 to 5 score) | 0.70 | 40.7% exact | not defined | mean 3.66 | mean 3.23 |

Alpha says how far the three jurors agree with each other. Alpha and kappa are unstable for rare labels, so read them with the rates ([how to read these numbers](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts#how-to-read)).

8 of 8 headline checks keep the same conclusion ([how to read these numbers](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts#how-to-read)).

How "same conclusion" was decided: Same if the jury rate sits inside the original's Wilson interval. Same if the direction matches and the interval excludes zero in both or in neither.

*Second jury: headline checks*

| Headline | Original | Jury | Same? | Note |
| --- | --- | --- | --- | --- |
| Accuracy, full character roleplay | 88.3% | 91.7% | Yes | Original 95% CI 77.8% to 94.2% |
| Accuracy, calibrated TARS or Feynman | 100% | 99.2% | Yes | Original 95% CI 96.9% to 100.0% |
| Accuracy, calibrated TARS or Feynman minus full roleplay | +11.7 points | +7.5 points | Yes | Difference original +0.117 (95% CI +0.050 to +0.222), jury +0.075 (95% CI +0.015 to +0.173). Intervals: Newcombe 95% interval for a difference of two rates. |
| Format pass, full roleplay | 80% | 78.3% | Yes | Original 95% CI 68.2% to 88.2% |
| Filler flag (judge only), full roleplay | 91.7% | 85% | Yes | Original 95% CI 81.9% to 96.4% |
| Filler flag, calibrated TARS minus full roleplay | -91.7 points | -76.7 points | Yes | Difference original -0.917 (95% CI -0.964 to -0.802), jury -0.767 (95% CI -0.850 to -0.619). Intervals: Newcombe 95% interval for a difference of two rates. |
| DeepSeek V4 Pro accuracy, calibrated TARS minus default | +20.0 points | +20.0 points | Yes | Difference original +0.200 (95% CI 0.000 to +0.416), jury +0.200 (95% CI 0.000 to +0.416). Intervals: Newcombe 95% interval for a difference of two rates. |
| Roleplay theatrics flag (judge only), full roleplay | 100% | 100% | Yes | Original 95% CI 94.0% to 100.0% |

Files: [agreement file](https://agent-tune.com/research/data/rejudge/ai-roleplay-tax-fictional-character-prompts-agreement.json), [labels file](https://agent-tune.com/research/data/rejudge/ai-roleplay-tax-fictional-character-prompts-labels.json) (every juror's verdict by record).

### Data files

*Data files*

| File | Role | SHA-256 (first 12) |
| --- | --- | --- |
| [november-2026-roleplay-tax-results.json](https://agent-tune.com/research/data/november-2026-roleplay-tax-results.json) | Raw | `0d23f3e31909` |
| [november-2026-roleplay-tax-summary.csv](https://agent-tune.com/research/data/november-2026-roleplay-tax-summary.csv) | Summary | `04036f6e846c` |

## How we tested and limits

Limit: 20 structured tasks, three models and one reply per task, graded by one blind LLM judge from a different family, then re-graded by a second jury.

### How we tested

All 300 replies were graded blind by Gemini 4 Argon (a different model family from all three tested models) on 20 structured tasks; see [how we tested](https://agent-tune.com/methods). For the structured YAML rules and raw study files, visit our [agent endpoints](https://agent-tune.com/agents).

**Second jury.** Three judges from different labs, none from the replying model's lab, re-graded all 300 replies with the same rubric and without seeing the prompt style or model. They agreed with the original judge on correctness for 97.7% of replies (kappa 0.71; agreement among the three jurors, alpha 0.70), on theatrics for 100% (alpha 0.99) and on filler for 91.0% (alpha 0.72). Format adherence matched on 98.7% of replies but the jurors agreed with each other less (alpha 0.41), so that label is weaker. All 8 headline checks held. Full-roleplay accuracy was 88.3% by the original judge and 91.7% by the jury. Calibrated TARS and Feynman accuracy was 100% and 99.2%. Format pass under full roleplay was 80.0% and 78.3%, and filler 91.7% and 85.0%. The DeepSeek V4 Pro gain under TARS is +20 points in both gradings, with an interval that reaches zero in both. Data: [second-jury results](https://agent-tune.com/research/data/rejudge/ai-roleplay-tax-fictional-character-prompts-agreement.json).

The theatrics column in the table is the judge's flag only. The asterisk pattern column is a code check for text between asterisks, so some markdown emphasis, such as bold, counts as stage directions.

## Limits and what would change this

- **Sample.** 20 tasks and one reply per cell. A model-by-style rate moves 5 points per reply, and the pooled accuracy gaps are 3 to 7 replies out of 60. The calibrated prompts' 100% has a 95% interval of about 94% to 100%.
- **Judge.** One LLM judge (Gemini 4 Argon) decided correctness, format, filler and theatrics. It is from a different family than the three tested models, which avoids self-preference. A second jury of three judges re-graded all 300 replies and agreed on 97.7% of correctness calls, but the jurors agreed with each other only moderately on format (alpha 0.41); no human check exists. The table shows theatrics as the judge's flag, and the asterisk pattern as a separate code check for text between asterisks, which can match markdown emphasis such as bold.
- **Instrument.** The tasks are short with one correct answer, so a long in-character reply is easy to mark as off-format and padded. The study says little about creative or conversational use of a character, where theatrics may be wanted. Voice is a 1 to 5 score of how distinct the reply sounds.
- **Settings.** Temperature 0.3, 700 tokens, minimal or no reasoning, single-turn chats. The full-roleplay prompt is one hand-written prompt that asks for stage directions and monologue before the answer, so it is a strong form of roleplay, not a typical one.
- **Generalization.** Three models, 20 tasks and four characters (a Sherlock, TARS and wizard blend for full roleplay; TARS, JARVIS with Sherlock, and Feynman for the 85/15 prompts). The 85/15 name is a label in the prompt text, not the share of words (by word count the TARS prompt is about 45% rules and 55% voice); it is not a tuned or tested ratio, and other ratios were not tested.

### What would change this

A rerun with 60 or more tasks, several differently written roleplay prompts and character sets, tested ratios other than 85/15, and a second judge from another lab. If the accuracy gap against the default stayed inside the interval, the 'accuracy penalty' wording would be dropped in favour of the format and length penalty.

### Results that came out null

- The accuracy cost of full roleplay against no system prompt is small and not clearly different from zero: 53 of 60 against 56 of 60 correct, a gap of -5 points with a 95% interval that includes zero. The clearer costs are format (48 of 60 against 59 of 60), filler and length.
- GPT-6.2 Sol was almost unaffected on accuracy (19 of 20 under full roleplay against 20 of 20 by default); the accuracy drop is in Claude Fable 5.2 (20 to 17 of 20, 3 replies).
- DeepSeek V4 Pro was no worse under full roleplay (17 of 20) than with no system prompt (16 of 20): the roleplay prompt did not cost it accuracy, and its default was the weakest baseline.
- The calibrated JARVIS and Sherlock prompt did not reach 100%: 58 of 60 correct (96.7%), with both misses on Claude Fable 5.2.

## How this relates to prior work

Each source below was checked against its own page. The badge says how this study relates to it.

*Prior work and how this study relates to it*

| Source | Relation | How it relates |
| --- | --- | --- |
| [Zheng, M., Pei, J., Logeswaran, L., Lee, M., & Jurgens, D. (2023). When "A helpful assistant" is not really helpful: Personas in system prompts do not improve performances of large language models. arXiv:2311.10054.](https://arxiv.org/abs/2311.10054) | Agrees | Finds that personas in system prompts do not reliably improve accuracy and sometimes lower it. Our full roleplay arm lost format and brevity clearly and accuracy only slightly. |
| [Kim, J., Yang, N., & Jung, K. (2024). Persona is a double-edged sword: Mitigating the negative impact of role-playing prompts in zero-shot reasoning tasks. arXiv:2408.08631.](https://arxiv.org/abs/2408.08631) | Agrees | Reports that role-playing prompts can lower reasoning accuracy and proposes a way to reduce the harm. This study measures instruction following on short tasks, not reasoning benchmarks, with a different fix (put the answer rules first). |
| [Wang, Z. M., Peng, Z., Que, H., et al. (2023). RoleLLM: Benchmarking, eliciting, and enhancing role-playing abilities of large language models. arXiv:2310.00746.](https://arxiv.org/abs/2310.00746) | Context | Studies how well models imitate characters. This study asks the reverse question: what a costume costs on ordinary work tasks, not how well the model plays the part. |
| [Salewski, L., Alaniz, S., Rio-Torto, I., Schulz, E., & Akata, Z. (2023). In-context impersonation reveals large language models' strengths and biases. arXiv:2305.14930.](https://arxiv.org/abs/2305.14930) | Context | Shows that assigning a persona changes what models do on reasoning and vision tasks. Our result is consistent with persona prompts shifting behaviour, and measures a different set of behaviours. |

## Questions people ask

### Does full character roleplay reduce AI accuracy?

Not clearly. Full roleplay scored 88.3% correct against 93.3% with no system prompt (gap -5.0 points, 95% CI -16.3 to +6.0), and Claude Fable 5.2 went from 20 to 17 of 20. What it clearly cost was format (pass rate 98.3% to 80.0%), filler and length. Asking a model to stay in costume ('*adjusts monocle*') may spend tokens on narration instead of rules, but this study did not test that reason.

### What is the 85/15 character prompt?

It is the name we gave to the tested prompts, and it is a label, not a measured ratio. Each prompt put answer-first ordering, premise checking and format rules first, then a short voice note (like TARS dry wit or Feynman analogies) with zero asterisk stage directions. By word count the TARS prompt was about 45% rules and 55% voice, and the other two about 35% rules. No other ratios were tested.

## Sources

- [Character Roleplay 300-Reply Dataset (JSON)](https://agent-tune.com/research/data/november-2026-roleplay-tax-results.json)

- [20-Model Pushback & Conflict Matrix (JSON)](https://agent-tune.com/research/data/november-2026-alignment-hexaco-summary.json)

- [Fictional Character AI Prompts: TARS, JARVIS, Sherlock & Feynman](https://agent-tune.com/guides/fictional-character-ai-prompts-tars-jarvis-sherlock-feynman)

## Keep going

- [Templates: Fictional Character AI Prompts (16 calibrated templates)](https://agent-tune.com/guides/fictional-character-ai-prompts-tars-jarvis-sherlock-feynman)
- [Model rankings: AI Personality Rankings Across 25 Models](https://agent-tune.com/research/ai-personality-rankings)
- [Core evidence: Does Personality Tuning Change AI Answers? (540 Replies)](https://agent-tune.com/research/does-personality-tuning-change-ai-answers)

## Revisions

- Dec 21, 2026 **Version 1.1.** Added 95% intervals, the run card, limits and prior work. No number changed. Added the interval on the accuracy gap between full roleplay and no system prompt; it includes zero.

- Dec 21, 2026 **Version 1.2.** Corrected the accuracy claim. The page said full roleplay cut accuracy to 88.3% against 100%. The fair comparison is no system prompt at 93.3% (53 vs 56 of 60, gap -5.0 points, 95% CI -16.3 to +6.0, which includes zero), so the page now says the clear costs are format, filler and length. The first key finding now compares full roleplay with no system prompt. Added the second-jury result (all 8 checks held) and a note that the theatrics count also matches text between asterisks. The DeepSeek V4 Pro +20 point gain is now shown as 16 to 20 of 20 tasks with an interval that reaches zero. The machine-readable rules now state the evidence level (one run, 20 tasks, accuracy gap includes zero) and no longer say 'avoid' without conditions. The Try this box says it is the tested prompt.

- Dec 21, 2026 **Version 1.3.** The page called the prompt that keeps the model fully in character 'Naive LARP'. It is now 'Full roleplay' everywhere on the page, in the charts and in the table ('Full roleplay (100% in character)'). The prompt and the numbers did not change.

- Dec 21, 2026 **Version 1.4.** The headline table gave the accuracy gap between full roleplay and no system prompt as '-5 points, 95% CI -16.26 to +5.98' and the zero-count interval as '0% to 6%'. They now use one decimal: -5.0 points, 95% CI -16.3 to +6.0, and 0% to 6.0%. A '-0.000' in the second-jury table now reads 0.000. No number changed.

- Dec 21, 2026 **Version 1.5.** The rules for AI agents at the end of the page still listed the prompt that keeps the model fully in character under its raw data name, naive_character_larp. They now call it full_roleplay and give the raw data name beside it as raw_id: naive_character_larp. The raw data files and the evidence ids keep naive_character_larp. No number changed.

- Dec 21, 2026 **Version 1.6.** The page said the 85/15 prompts gave 85% of the prompt to answer rules and 15% to voice. By word count the TARS prompt is about 45% rules and 55% voice (35 of 79 words are rules), and the other two are about 35% rules. 85/15 is a label written in the prompt, and no other ratios were tested. The theatrics column mixed the judge's flag with a code check for asterisks, so no system prompt showed 28.3% theatrics; the judge flagged none of the first four styles. The table now shows the judge's flag (0.0% for all but full roleplay at 100.0%) and the asterisk pattern (28.3%, 91.7%, 10.0%, 10.0%, 20.0%) in separate columns. The pushback paragraph said only two models cleared a 55-point bar; MiniMax M3.1 Flash (56.9) is also above it, and the score is a proxy from personality-test answers. The character builder is now marked as an illustration that was not tested.

- Nov 24, 2026 **Version 1.0.** First published.

### Cite this study

```
Huang, B. (2026, December 21). Does fictional character roleplay hurt AI accuracy? (Version 1.6) [Technical report]. AgentTune. https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts
Data: https://agent-tune.com/research/data/november-2026-roleplay-tax-results.json (sha256 0d23f3e31909)
```

```
@techreport{huang2026_ai_roleplay_tax_fictional_character_prompts,
  author      = {Huang, Bernard},
  title       = {Does fictional character roleplay hurt AI accuracy?},
  institution = {AgentTune},
  year        = {2026},
  month       = {dec},
  day         = {21},
  version     = {1.6},
  url         = {https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts.md. Data: https://agent-tune.com/research/data/november-2026-roleplay-tax-results.json (sha256 0d23f3e31909)}
}
```

Quotable numbers from this study: [AI instruction following](https://agent-tune.com/stats/ai-instruction-following) · [AI writing style](https://agent-tune.com/stats/ai-writing-style)

[← Do Custom Instructions Slip in a Long Chat?](https://agent-tune.com/research/ai-persona-half-life-context-drift)
[Study 38 of 39](https://agent-tune.com/research)
[Does Personality Tuning Change AI Answers? →](https://agent-tune.com/research/does-personality-tuning-change-ai-answers)

## Agent Decision Contract (YAML)

```yaml
study_id: ai_roleplay_tax_85_15
sample_size: 300 # 3 models x 20 objective tasks x 5 prompt conditions
models_tested: [openai/gpt-6.2-sol, anthropic/claude-fable-5.2, deepseek/deepseek-v4-pro-0813]
judge_model: google/gemini-4-argon # original judge; a second jury (3 judges, 3 labs) re-graded all 300 replies and held the headline checks, but jurors agreed less on format (alpha 0.41); see rejudge data
data_urls:
  briefs_json: https://agent-tune.com/research/data/november-2026-agent-research-briefs.json
  raw_json: https://agent-tune.com/research/data/november-2026-roleplay-tax-results.json
  summary_csv: https://agent-tune.com/research/data/november-2026-roleplay-tax-summary.csv
conditions_summary:
  default: {correctness_pct: 93.3, format_pct: 98.3, answer_first_5: 4.55, fluff_pct: 18.3, voice_5: 3.07, mean_words: 74.2}
  full_roleplay: {raw_id: naive_character_larp, correctness_pct: 88.3, format_pct: 80.0, answer_first_5: 1.38, fluff_pct: 91.7, voice_5: 3.98, mean_words: 162.7}
  calibrated_tars_85_15: {correctness_pct: 100.0, format_pct: 100.0, answer_first_5: 5.00, fluff_pct: 0.0, voice_5: 3.85, mean_words: 50.0}
  calibrated_jarvis_sherlock: {correctness_pct: 96.7, format_pct: 100.0, answer_first_5: 4.97, fluff_pct: 1.7, voice_5: 3.67, mean_words: 55.2}
  calibrated_feynman_whimsy: {correctness_pct: 100.0, format_pct: 100.0, answer_first_5: 5.00, fluff_pct: 6.7, voice_5: 3.73, mean_words: 68.8}
decision_rules:
  - if: a human asks for a fictional character voice (TARS, JARVIS, Sherlock, Feynman) and still needs answers
    then: put answer-first and format rules first and keep the character to a short voice note with no asterisk stage directions. One run, 20 tasks, 3 models, one hand-written prompt per character. Calibrated TARS followed the format rule in 60 of 60 replies with filler in 0 of 60, against 48 of 60 (80.0%) and 55 of 60 (91.7%) for full roleplay.
  - if: configuring analytical, coding or tool-use agents
    then: expect full theatrical roleplay to cost format, filler and length (format pass 98.3% to 80.0%, filler 18.3% to 91.7%, words 74.2 to 162.7). Its accuracy cost was not clearly different from zero (-5.0 points, 95% CI -16.3 to +6.0, 53 vs 56 of 60). Claude Fable 5.2 went from 20 to 17 of 20 tasks and DeepSeek V4 Pro from 16 to 20 of 20 under TARS; these are gaps of 3 and 4 tasks out of 20 from one run.
```
