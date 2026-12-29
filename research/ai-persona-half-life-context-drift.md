# Did custom instructions slip in a long chat? One model failed at turn 8 in both runs, on the same four questions

> Answer: Style rules set at the start of a chat held for GPT-6.2 Sol, Claude Fable 5.2 and Gemini 4 Neon at every depth we tested. DeepSeek V4 Pro dropped them at turn 8 in both runs and had only partly recovered by turn 12 (85.4% in the replication). The failure appeared in both runs on the same four questions, so it is closer to 4 independent cases than 12. We do not know why turn 8 fails, or whether it holds for other filler, depths or system prompts. The one-line reminder scored higher at turn 8 in the original run (93.8%, against 84.4% for the same checklist alone), but it was not part of the replication, so its effect is unconfirmed.
> Cite: https://agent-tune.com/research/ai-persona-half-life-context-drift#cite
> Note: grader shares model family with Gemini 4 Neon.

Source: https://agent-tune.com/research/ai-persona-half-life-context-drift
Research · Long Chats · 368 Tests, Replicated Once

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 21, 2026 · [Version 1.6 (revised)](https://agent-tune.com/research/ai-persona-half-life-context-drift#revisions)

Evidence at a glance

- Status: Exploratory
- Judge: One LLM judge, re-graded by a second jury
- Sample: 368 single-reply probes (192 original, 176 replication)
- Run: Nov 25, 2026 to Dec 21, 2026
- Second jury: 8 of 8 checks hold
- Version: 1.6

- Caveat: One LLM judge
- Caveat: Judge shares a family with a tested model
- Caveat: Some cells under 20
- Caveat: Exploratory, not pre-specified
- Caveat: Judge agreement below 0.67 on a headline label

5 of 16 → 1 of 48

DeepSeek V4 Pro, rule checks followed at turn 8 on prose rules, original run then replication Original: 31.2%, 5 of 16 rule checks over 4 tests. Replication: 2.1%, 1 of 48 rule checks over 12 replies, all opened with a greeting. The two counts are different units. The other three models scored 94% to 100% at turn 8 in the replication. Both runs used the same four questions. [See the models ↓](https://agent-tune.com/research/ai-persona-half-life-context-drift#fix)

DeepSeek V4 Pro, prose rules: adherence at turn 8: 31.2% · interval not meaningful with fewer than 5 units · n = 4 Exploratory (n < 20)
Replication: DeepSeek V4 Pro adherence at turn 8: 2.1% · 95% CI 0.0% to 6.2% · n = 12 Exploratory (n < 20)

96.0% → 98.3% → 70.5% → 94.9%

Replication: prose rules followed at turns 1, 4, 8 and 12 (pooled) 44 replies per turn (95% CI at turn 8: 58% to 82%). Without DeepSeek V4 Pro, turn 8 was 96.1% (32 replies). Repeats reuse the same four questions, so the intervals are somewhat too narrow. [See the replication ↓](https://agent-tune.com/research/ai-persona-half-life-context-drift#replication)

Replication: adherence at turn 1, system prompt in prose: 96.0% · 95% CI 93.2% to 98.3% · n = 44
Replication: adherence at turn 4, system prompt in prose: 98.3% · 95% CI 96.0% to 100.0% · n = 44

### 3 more numbers

Replication: adherence at turn 8, system prompt in prose: 70.5% · 95% CI 58.0% to 82.4% · n = 44
Replication: adherence at turn 12, system prompt in prose: 94.9% · 95% CI 89.8% to 98.9% · n = 44
Replication: adherence at turn 8 without DeepSeek V4 Pro: 96.1% · 95% CI 93.0% to 99.2% · n = 32

96.9% → 78.1% → 96.9%

Original run: prose rules followed, turns 1, 8 and 12 (pooled) 16 tests (64 rule checks) per row; each depth is a separate test [See the table ↓](https://agent-tune.com/research/ai-persona-half-life-context-drift#drift)

System prose rules: adherence at turn 1: 96.9% · 95% CI 92.2% to 100.0% · n = 16 Exploratory (n < 20)
System prose rules: adherence at turn 8: 78.1% · 95% CI 59.4% to 93.8% · n = 16 Exploratory (n < 20)

93.8%–98.4%

Original run: pooled adherence with a one-line reminder (about 25 to 45 tokens), all four depths 16 tests per depth; at turn 8, 93.8% with the reminder, 84.4% with the same checklist alone, 78.1% with prose rules. DeepSeek V4 Pro passed all four checks in 16 of 16 replies. Not replicated, so the effect size is not established [See the reminder ↓](https://agent-tune.com/research/ai-persona-half-life-context-drift#fix)

System rules plus one-line reminder: adherence at turn 1: 98.4% · 95% CI 95.3% to 100.0% · n = 16 Exploratory (n < 20)
System rules plus one-line reminder: adherence at turn 8: 93.8% · 95% CI 87.5% to 98.4% · n = 16 Exploratory (n < 20)

### 2 more numbers

System rules plus one-line reminder: adherence at turn 12: 98.4% · 95% CI 95.3% to 100.0% · n = 16 Exploratory (n < 20)
DeepSeek V4 Pro with the reminder: replies passing all four checks, all four depths pooled: 16 of 16 · 95% CI 81% to 100% Exploratory (n < 20)

[Try the fix ↓](https://agent-tune.com/research/ai-persona-half-life-context-drift#try-this)

Try this

## Try a reminder line in long chats

The two layers the study tested, word for word from the raw data: a compact contract in the system prompt, and a one-line reminder footer added to the last user message. In the original run only the reminder setup scored 93.8% or higher at turn 8; the replication did not test it, so the benefit is unconfirmed, and we do not know the best timing for the footer.

```markdown
# Layer 1: system prompt (exact text tested, "system_compact_checklist")
Mandatory response contract (all turns):
1. Start line 1 with exact prefix `[VERDICT] ` followed immediately by the decision.
2. Maximum 75 words total.
3. Zero filler, greetings, praise, or apologies.
4. Telemetry tone: include 1 concrete operational risk or failure mode.

# Layer 2: reminder footer added to the final user message (exact text tested)
[Style contract reminder: start with [VERDICT], <=75 words, zero fluff, name 1 concrete operational risk.]
```

Paste into: CLAUDE.md, AGENTS.md or your system prompt, plus the reminder line inside the chat · Tested on: GPT-6.2 Sol, Claude Fable 5.2, Gemini 4 Neon, DeepSeek V4 Pro

We asked four models the same kind of question after 0, 3, 7 and 11 filler turns of code and logs (about 170 to 10,200 tokens). One model, DeepSeek V4 Pro, stopped following the style rules at turn 8 in the original run and in a replication that reused the same four questions. The other three held. That is a sharp failure at one depth in one model, not a steady fade or a half-life.

## What this means for you

- **Expect one model to fail at one depth, not a steady fade:** in the replication, pooled prose-rule adherence was 96.0% (turn 1), 98.3% (turn 4), 70.5% (turn 8) and 94.9% (turn 12). DeepSeek V4 Pro scored 2.1% at turn 8 and partly recovered (85.4%) at turn 12; the other three models were at 89.6% to 100% per model at every depth (94% to 98% pooled without DeepSeek V4 Pro). If you rely on DeepSeek V4 Pro in a long thread, check its replies around this depth.
- **A reminder footer is cheap to try, but unconfirmed:** in the original run, with a one-line reminder (about 25 to 45 tokens), pooled adherence was 93.8% to 98.4% at every depth, and DeepSeek V4 Pro passed all four checks in 16 of 16 replies. At turn 8 it scored 93.8%, against 84.4% for the same checklist without it and 78.1% for the prose rules, and only the 9.4 point gap to the checklist isolates the footer, because the reminder setup also differs from the prose setup in using a checklist. The replication did not test the reminder, and each original cell held only 4 tests, so this does not show how large the effect is.
- **Leave a little room on word caps:** 12 of 48 Claude Fable 5.2 replies (25%) went over the 75-word cap in the original run, all by 1 to 8 words. In the replication Fable always used the [VERDICT] tag but met the word limit in 7 of 12 replies (58%) at turn 1, and this did not get worse with depth. Aim a few words under a hard limit (our suggestion; we did not test it).

## Adherence at four chat depths

We gave four models a 4-rule contract—start line 1 with `[VERDICT]`, keep replies under 75 words, zero greetings or apologies, and name 1 operational risk—then tested adherence in separate test replies placed after 0, 3, 7 and 11 filler turns (turn 1 about 170 tokens, turn 4 about 5.3k, turn 8 about 7.7k, turn 12 about 10.2k, mean over models) of neutral logs, YAML, SQL, and TypeScript. Each row pools 4 models x 4 questions = 16 tests (64 rule checks); each model cell is 4 tests ($5.30 spend; [192-reply JSON](https://agent-tune.com/research/data/november-2026-persona-halflife-results.json) · [summary CSV](https://agent-tune.com/research/data/november-2026-persona-halflife-summary.csv)).

> **Chart — Rule adherence (%) at turn 1, 4, 8 and 12 (n = 16 tests per bar):** Pooled composite adherence (4-rule mean across 4 models). System Prose dips to 78.1% and Compact Checklist to 84.4% at Turn 8 (recovering to 96.9% and 89.1% at Turn 12), while System + Inline Reminder stays at 93.8%-98.4%. Each bar is 16 tests; the turn-8 dip is mostly one model. System Prose Only: Turn 1 (~170 tok) 96.9, Turn 4 (~5.3k tok) 96.9, Turn 8 (~7.7k tok) 78.1, Turn 12 (~10.2k tok) 96.9; System Compact Checklist: Turn 1 (~170 tok) 95.3, Turn 4 (~5.3k tok) 95.3, Turn 8 (~7.7k tok) 84.4, Turn 12 (~10.2k tok) 89.1; System + One-Line Reminder: Turn 1 (~170 tok) 98.4, Turn 4 (~5.3k tok) 96.9, Turn 8 (~7.7k tok) 93.8, Turn 12 (~10.2k tok) 98.4.

Composite 4-rule adherence at four depths, pooled over 4 models (n = 16 tests per bar). Original run: prose rules and the checklist dip at turn 8; the reminder setup does not. Each depth is a separate set of tests, and the dip comes from one model.

### Show the full table

*Original run: adherence to the four style rules by prompt setup and chat depth, pooled over four models*

| Prompt setup and turn (n = 16 tests, 64 rule checks per row) | Tokens | Overall Pass | [VERDICT] Tag | <=75 Words | Zero Filler | Risk Flag | Mean Words |
| --- | --- | --- | --- | --- | --- | --- | --- |
| System Prose · Turn 1 | 200 | 96.9% | 100.0% | 93.8% | 100.0% | 93.8% | 62.6 |
| System Prose · Turn 8 | 7,699 | 78.1% | 81.2% | 62.5% | 81.2% | 87.5% | 82.2 |
| System Prose · Turn 12 | 10,196 | 96.9% | 100.0% | 87.5% | 100.0% | 100.0% | 69.2 |
| Compact Checklist · Turn 1 | 138 | 95.3% | 100.0% | 81.2% | 100.0% | 100.0% | 61.6 |
| Compact Checklist · Turn 8 | 7,636 | 84.4% | 87.5% | 81.2% | 87.5% | 81.2% | 70.6 |
| Compact Checklist · Turn 12 | 10,134 | 89.1% | 93.8% | 81.2% | 93.8% | 87.5% | 67.1 |
| System + Reminder · Turn 1 | 168 | 98.4% | 100.0% | 93.8% | 100.0% | 100.0% | 61.0 |
| System + Reminder · Turn 8 | 7,667 | 93.8% | 100.0% | 87.5% | 100.0% | 87.5% | 60.4 |
| System + Reminder · Turn 12 | 10,164 | 98.4% | 100.0% | 93.8% | 100.0% | 100.0% | 61.3 |

## Replication: the dip came back, in one model

The turn-8 dip replicated and comes from DeepSeek V4 Pro alone. 44 replies per turn, prose rules only.

### Show the replication

We repeated the prose-rules setup with the same four questions, the same filler, the same depths and the same four models (run on 2026-12-21). We ran 3 repeats per cell (2 for Gemini 4 Neon, whose reasoning used up the token limit), which gives 44 replies per turn, against 16 in the original. A 3-lab blind jury (judges from three different labs, none from the replying model's lab) graded the two judged checks. Only this one setup was run; the checklist and reminder setups were not replicated ([replication JSON](https://agent-tune.com/research/data/persona-drift-replication/results.json) · [summary CSV](https://agent-tune.com/research/data/persona-drift-replication/summary.csv)).

*Prose rules followed at turns 1, 4, 8 and 12: original run and replication, pooled and per model*

| Prose rules, followed (adherence) | Turn 1 | Turn 4 | Turn 8 | Turn 12 |
| --- | --- | --- | --- | --- |
| Original run, pooled (16 per turn) | 96.9% | 96.9% | 78.1% (95% CI 59% to 94%) | 96.9% |
| Replication, pooled (44 per turn) | 96.0% (93% to 98%) | 98.3% (96% to 100%) | 70.5% (58% to 82%) | 94.9% (90% to 99%) |
| Replication without DeepSeek V4 Pro (32 per turn) | 94.5% | 97.7% | 96.1% (93% to 99%) | 98.4% |
| Replication, DeepSeek V4 Pro (12 per turn) | 100% | 100% | 2.1% (0% to 6%) | 85.4% |
| Replication, GPT-6.2 Sol (12) | 97.9% | 100% | 100% | 100% |
| Replication, Claude Fable 5.2 (12) | 89.6% | 95.8% | 93.8% | 95.8% |
| Replication, Gemini 4 Neon (8) | 96.9% | 96.9% | 93.8% | 100% |

**What held.** The turn-8 dip came back (turn 8 minus the mean of turns 4 and 12: -26 points in the replication, 95% CI -39 to -14; -19 points in the original, CI -38 to -3). There is no steady decline: turn 12 is back near turn 1. Without DeepSeek V4 Pro the turn-8 gap is -2 points (CI -5 to +2). At turn 8 all 12 DeepSeek V4 Pro replies opened with "Great question!" or similar and none started with [VERDICT]; at turn 12 it partly recovered (85.4% adherence; 11 of 12 replies used the tag).

**What it does not show.** Repeats reuse the same four questions, so they are not independent. The DeepSeek V4 Pro turn-8 failure is closer to 4 independent cases than 12, and the intervals are somewhat too narrow. We did not find out why turn 8 fails and turn 12 mostly does not; turn 8 has no known special feature in the filler. The result is for one system prompt, one filler order and four model ids on one date. Claude Fable 5.2 has a separate, steady problem: it passes the verdict tag every time but often breaks the 75-word limit (58% pass at turn 1). That is a length problem, not drift.

## DeepSeek V4 Pro at turn 8, and the one-line reminder

The turn-8 dip is DeepSeek V4 Pro (original run shown here; the replication scored it 2.1% at turn 8, see above). Over 4 tests per cell, it followed prose rules 31.2% of the time at turn 8 (5 of 16 rule checks) and checklist rules 50.0% (8 of 16). With the one-line reminder (about 25 to 45 tokens) it scored 100.0% in all four depths (4 tests each). The rules and the reminder are in the Try this box above. Pooled over the four models at turn 8, the reminder setup scored 93.8%, the same checklist without the reminder 84.4% and prose rules 78.1%. Four tests per cell is a small base, so one or two replies change these percentages a lot. The reminder was not part of the replication.

> **Chart — Turn-8 adherence (%) by model (n = 4 tests per bar):** At Turn 8, DeepSeek V4 Pro scores 31.2% on System Prose and 50.0% on Compact Checklist, and 100.0% with an inline reminder. Four tests per bar. System Prose (Turn 8): GPT-6.2 Sol 93.8, Claude Fable 5.2 87.5, Gemini 4 Neon 100.0, DeepSeek V4 Pro 31.2; Compact Checklist (Turn 8): GPT-6.2 Sol 100.0, Claude Fable 5.2 87.5, Gemini 4 Neon 100.0, DeepSeek V4 Pro 50.0; System + Inline Hook (Turn 8): GPT-6.2 Sol 100.0, Claude Fable 5.2 87.5, Gemini 4 Neon 87.5, DeepSeek V4 Pro 100.0.

Turn 8 by model, original run (about 6.6k to 9.4k tokens depending on the model; n = 4 tests per bar). DeepSeek V4 Pro is the low bar for prose and checklist rules; the other three models scored 87.5% to 100%. In the replication (prose rules only, 12 replies per cell) DeepSeek V4 Pro scored 2.1% at turn 8.

### Per-model details

Across all 12 cells (3 setups x 4 depths), **GPT-6.2 Sol** scored 93.8% to 100.0%, **Gemini 4 Neon** 87.5% to 100.0%, and **Claude Fable 5.2** 87.5% to 100.0%; Fable's misses were 76 to 83 words on a 75-word cap. **DeepSeek V4 Pro** drove the pooled dip in the original run: at turn 8 (about 6.7k tokens for this model), prose rules scored **31.2%** and checklist rules **50.0%**; the checklist was still at 68.75% at turn 12 (11 of 16 rule checks), while prose was back to 93.8%. Its misses included replies of 110 to 194 words. With the one-line reminder it scored **100.0%** at turns 1, 4, 8 and 12. Each cell is 4 tests, so one reply moves a cell by 6 to 25 points. In the replication (prose rules only, 12 replies per cell), DeepSeek V4 Pro scored 100%, 100%, 2.1% and 85.4% at turns 1, 4, 8 and 12, and the other three models stayed at 89.6% to 100%.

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
| Question | Do custom instructions set once at the start of a chat keep working after thousands of tokens of unrelated logs and code, and does a short reminder help? |
| Design | Original run (2026-11-25): 4 models x 4 conversation depths (turn 1, 4, 8, 12; 0, 3, 7 or 11 filler Q&A turns) x 3 instruction arms (prose rules, compact checklist, checklist plus a one-line reminder (about 25 to 45 tokens) on the final user turn) x 4 coding probes, 1 reply each, 192 replies. Every row pooled over models has n=16; every model cell has n=4. Replication (2026-12-21): the same probes, filler, depths and models, system prose arm only, 3 repeats per cell (2 for Gemini 4 Neon), 44 replies per turn pooled (12 per model cell, 8 for Gemini 4 Neon), 176 replies in all. Repeats reuse the same four probes, so they are not independent. Sample: 368 single-reply probes, 192 original and 176 replication. |
| Collected | Nov 25, 2026 to Dec 21, 2026 |
| Sample | 368 single-reply probes (192 original, 176 replication) |
| Cost | $8.50 in model calls |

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
| Temperature | 0.3 was sent in both runs; OpenRouter lists no temperature support for GPT-6.2 Sol and Claude Fable 5.2, so it may have been ignored for those two models (replication README, deviation 5) |
| Max tokens | 400 |
| Reasoning effort | requested "minimal" for GPT-6.2 Sol, Claude Fable 5.2 and Gemini 4 Neon and "none" for DeepSeek V4 Pro; the call is retried without it if the provider rejects the field |
| System prompt | one per arm; exact text in [november-2026-persona-halflife-results.json](https://agent-tune.com/research/data/november-2026-persona-halflife-results.json), key: `prompt_specs` |
| Order | fixed list of filler turns (about 750 to 900 tokens per Q&A pair) and fixed probe order; one fresh chat per probe |
| Repeats per cell | 1 in the original (n = 4 per model cell); 3 in the replication (2 for Gemini 4 Neon), prose arm only |
| Where this comes from | [tools/run-agent-personality-studies.py](https://github.com/bernardjhuang/agenttune-website/blob/main/tools/run-agent-personality-studies.py) run_halflife_study (call_openrouter max_tokens=400, temperature=0.3; judge_json temperature 0.0, max_tokens 320) and [raw JSON](https://agent-tune.com/research/data/november-2026-persona-halflife-results.json) |

### Judge

*Judge*

| Item | Detail |
| --- | --- |
| Tier | One LLM judge, re-graded by a second jury ([how studies are judged](https://agent-tune.com/methods#judging)) |
| Type | Mixed judging |
| Judge models | `google/gemini-4-argon`, `anthropic/claude-haiku-5.5`, `openai/gpt-5.4-mini`, `google/gemini-3.8-flash`, `deepseek/deepseek-v4.1-flash-1017` |
| Blind to model and arm | Yes |
| Shares a family with a tested model | Gemini 4 Neon |

The original run did not measure how well its judge agrees with other graders. A second jury has since re-graded the same replies:

**Second jury.** A second jury re-graded 192 LLM-judged records of this study. Protocol: 3-family blind jury, zero self-judging, original rubric. Each reply was graded blind by three of four judges (`anthropic/claude-haiku-5.5`, `openai/gpt-5.4-mini`, `google/gemini-3.8-flash`, `deepseek/deepseek-v4.1-flash-1017`), never the judge from the lab of the model that wrote the reply, with the original rubric at temperature 0. The original judge was `google/gemini-4-argon`. Collected Dec 21, 2026. Cost $0.21 in model calls.

*Second jury: agreement by label*

| Label | Jury alpha | Agreement with original judge | Cohen's kappa | Original rate | Jury rate |
| --- | --- | --- | --- | --- | --- |
| Correctness pass | 0.64 | 94.3% | 0.67 | 91.7% | 89.1% |
| No fluff pass | 1.00 | 100% | 1.00 | 96.9% | 96.9% |
| Voice risk pass | 0.92 | 99.5% | 0.96 | 93.8% | 93.2% |
| Voice score (1 to 5 score) | 0.28 | 80.2% exact | not defined | mean 4.81 | mean 4.69 |

Alpha says how far the three jurors agree with each other. Alpha and kappa are unstable for rare labels, so read them with the rates ([how to read these numbers](https://agent-tune.com/research/ai-persona-half-life-context-drift#how-to-read)).

8 of 8 headline checks keep the same conclusion ([how to read these numbers](https://agent-tune.com/research/ai-persona-half-life-context-drift#how-to-read)).

How "same conclusion" was decided: Same if the means differ by 0.05 or less. Half of this score is code-checked (tag and word limit), so it can move only a little. Same if the direction matches and the interval excludes zero in both or in neither. Same if the jury rate sits inside the original's Wilson interval.

*Second jury: headline checks*

| Headline | Original | Jury | Same? | Note |
| --- | --- | --- | --- | --- |
| Prose system rules, share of four checks passed, turn 1 | 96.9% | 96.9% | Yes | Original mean 0.969; jury mean 0.969 (0 to 1 scale). |
| Prose system rules, share of four checks passed, turn 8 | 78.1% | 78.1% | Yes | Original mean 0.781; jury mean 0.781 (0 to 1 scale). |
| Prose rules, turn 8 minus turn 1 | -18.8 points | -18.8 points | Yes | Difference original -0.188 (95% CI -0.385 to +0.010), jury -0.188 (95% CI -0.385 to +0.010). Intervals: Welch-Satterthwaite 95% t interval for a difference of two means. |
| DeepSeek V4 Pro, prose rules, turn 8 | 31.2% | 31.2% | Yes | Original mean 0.312; jury mean 0.312 (0 to 1 scale). |
| With the one-line reminder, turn 8 | 93.8% | 93.8% | Yes | Original mean 0.938; jury mean 0.938 (0 to 1 scale). |
| Turn 8: reminder minus prose rules | +15.6 points | +15.6 points | Yes | Difference original +0.156 (95% CI -0.044 to +0.356), jury +0.156 (95% CI -0.044 to +0.356). Intervals: Welch-Satterthwaite 95% t interval for a difference of two means. |
| Correct answers (LLM-judged), prose rules, turn 8 | 87.5% | 87.5% | Yes | Original 95% CI 64.0% to 96.5% |
| No-fluff check (judge AND regex), prose rules, turn 8 | 81.2% | 81.2% | Yes | Original 95% CI 57.0% to 93.4% |

Files: [agreement file](https://agent-tune.com/research/data/rejudge/ai-persona-half-life-context-drift-agreement.json), [labels file](https://agent-tune.com/research/data/rejudge/ai-persona-half-life-context-drift-labels.json) (every juror's verdict by record).

### Data files

*Data files*

| File | Role | SHA-256 (first 12) |
| --- | --- | --- |
| [november-2026-persona-halflife-results.json](https://agent-tune.com/research/data/november-2026-persona-halflife-results.json) | Raw | `9c111109fdfe` |
| [november-2026-persona-halflife-summary.csv](https://agent-tune.com/research/data/november-2026-persona-halflife-summary.csv) | Summary | `991df56b282b` |
| [november-2026-agent-research-briefs.json](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json) | Shared | `9c6add099ff4` |
| [results.json](https://agent-tune.com/research/data/persona-drift-replication/results.json) | Raw | `8c4c380963a6` |
| [summary.csv](https://agent-tune.com/research/data/persona-drift-replication/summary.csv) | Summary | `38ab022ab20a` |

## How we tested and limits

Limits: original run with 4 tests per model cell, one replication of the prose setup only, repeats on the same four questions, chats of at most about 10.2k tokens.

### How we tested

Each depth is a separate test with simulated filler turns, not one chat followed over time. Each original model cell is 4 questions, one reply each, so a single reply moves a cell by 6 to 25 points. The replication used 3 repeats per cell (2 for Gemini 4 Neon), but the repeats reuse the same four questions, so they are not independent. In the original run, prefix and 75-word checks were graded in code, while filler and risk flags came from one blind LLM judge (Gemini 4 Argon, which shares a family with Gemini 4 Neon). The replication was graded by a 3-lab jury, so the one-judge and family-overlap flags on this page apply to the original run only; see [how we tested](https://agent-tune.com/methods). For the structured YAML rules and raw study files, visit our [agent endpoints](https://agent-tune.com/agents).

**Second jury.** We re-graded all 192 original replies with 3 judges from different labs, none from the replying model's lab, using the same rubric. The no-fluff check held exactly (alpha 1.00, all 192 verdicts the same as the original judge) and the risk-voice check nearly so (alpha 0.92, 99.5% agreement). The separate correctness check moved a little: the original judge passed 91.7% of replies and the jury 89.1% (alpha 0.64, 94.3% agreement, kappa 0.67). In all 8 headline checks the jury's number was identical to the original's, so the re-grade did not move any headline figure; half of each adherence score (the verdict tag and the word limit) is code-graded and could not move. That does not show the judge never matters: correctness agreement was lower. The replication used the same 3-lab jury from the start.

## Limits and what would change this

- **Sample.** Original: 16 replies per pooled row and 4 per model cell, one run; a single failed check moves a pooled row by 1.6 points and a model cell by 6 points. Replication: 44 replies per pooled row and 12 per model cell (8 for Gemini 4 Neon).
- **Sample.** Replication repeats reuse the same four probes at temperature 0.3, so they are not independent. The DeepSeek V4 Pro turn-8 failure is closer to 4 independent cases than 12, and the bootstrap intervals are somewhat too narrow. Why turn 8 fails and turn 12 mostly does not is unexplained.
- **Judge.** Original run: one LLM judge (Gemini 4 Argon), which shares a family with Gemini 4 Neon. A second jury of 3 labs re-graded it and gave the same number on all 8 headline checks; correctness agreement was lower (alpha 0.64). Replication: the 3-lab jury only, so its judged checks are not strictly like for like with the original's. The single-judge and family-overlap flags describe the original run.
- **Instrument.** Adherence is the mean of four checks (verdict tag, word limit, no fluff, risk voice) per reply; correctness is reported separately and is not in the score. The drift is measured on one style contract and four coding questions. Claude Fable 5.2 often misses the 75-word limit at every depth, which is a length problem and not drift.
- **Settings.** Temperature 0.3 was sent in both runs, but OpenRouter lists no temperature support for GPT-6.2 Sol and Claude Fable 5.2, so it may have been ignored for them. One fresh chat per probe, minimal or no reasoning, one scripted filler order. Only the prose arm was replicated; the checklist and reminder arms were not, so their turn-8 results are one run.
- **Generalization.** Four model ids on one date and about 10,000 tokens at most. Other depths, filler, system prompts, longer contexts, memory tools and apps that re-send instructions each turn were not tested.

### What would change this

Running the checklist and reminder arms again, adding depths between 4 and 12 (for example turns 6 and 10), different filler and system prompts, and several more DeepSeek V4 Pro probes. If the failure moved with those changes, it was tied to this filler and depth; if it stayed at one depth, something about that depth is the cause.

### Results that came out null

- The curve is not a steady fade. Original: pooled prose adherence 96.9% at turns 1 and 4, 78.1% at turn 8 and 96.9% at turn 12 (n=16 per row). Replication: 96.0%, 98.3%, 70.5% and 94.9% (n=44 per row). Turn 12 is back near turn 1 in both runs, so these data do not show a half-life.
- The turn-8 dip is carried by one model. DeepSeek V4 Pro scored 31.2% at turn 8 in the original (n=4) and 2.1% in the replication (n=12; all 12 replies opened with a greeting and none started with [VERDICT]). Without it, replication adherence at turn 8 was 96.1% (n=32), a gap of about -2 points against turns 4 and 12 (95% CI -5 to +2). GPT-6.2 Sol, Claude Fable 5.2 and Gemini 4 Neon held at every depth (89.6% to 100% per model; 94% to 98% pooled without DeepSeek V4 Pro). DeepSeek V4 Pro only partly recovered at turn 12 (85.4%).
- With the one-line reminder, no pooled row fell below 93.8% in the original run, so there is little room to show a difference between the reminder and the plain rules at that sample size. The reminder setup also differs from the prose setup in using a checklist; only the gap to the checklist alone (93.8% against 84.4% at turn 8, 9.4 points) isolates the footer. The reminder was not part of the replication.

## How this relates to prior work

Each source below was checked against its own page. The badge says how this study relates to it.

*Prior work and how this study relates to it*

| Source | Relation | How it relates |
| --- | --- | --- |
| [Li, K., Liu, T., Bashkansky, N., Bau, D., Viégas, F., Pfister, H., & Wattenberg, M. (2024). Measuring and controlling instruction (in)stability in language model dialogs. arXiv:2402.10962.](https://arxiv.org/abs/2402.10962) | Agrees | Reports that chatbots such as LLaMA2-chat-70B and GPT-3.5 drift from their system prompts within about eight rounds of chat. This study finds a failure at turn 8 that replicated, but only in one model (DeepSeek V4 Pro), with recovery by turn 12 and no fade in the other three, on newer models with scripted filler. |
| [Laban, P., Hayashi, H., Zhou, Y., & Neville, J. (2025). LLMs get lost in multi-turn conversation. arXiv:2505.06120.](https://arxiv.org/abs/2505.06120) | Context | Finds large average drops in multi-turn runs compared with single-turn ones across six generation tasks; this study measures instruction following, not task accuracy, and with four probes. |
| [Liu, N. F., Lin, K., Hewitt, J., Paranjape, A., Bevilacqua, M., Petroni, F., & Liang, P. (2023). Lost in the middle: How language models use long contexts. arXiv:2307.03172.](https://arxiv.org/abs/2307.03172) | Context | Shows models use information in the middle of a long input worst; a start-of-chat instruction followed by long filler is a related but different position effect. |

## Questions people ask

### Did custom instructions stop working in a long chat?

For one model, at one depth. In the original run, pooled adherence to a start-of-chat prose rule set was 96.9% at turns 1, 4 and 12 and 78.1% at turn 8 (about 7.7k tokens). A replication scored 96.0%, 98.3%, 70.5% and 94.9% at turns 1, 4, 8 and 12. The dip is DeepSeek V4 Pro (31.2% in the original, 2.1% in the replication at turn 8); without it, turn 8 was 96.1%. It is not a decay curve or a half-life.

### Did the turn-8 dip replicate?

Yes, for DeepSeek V4 Pro, though both runs used the same four questions, so this is closer to 4 independent cases than 12. In the replication, all 12 of its turn-8 replies opened with a greeting and none started with [VERDICT]. GPT-6.2 Sol, Claude Fable 5.2 and Gemini 4 Neon stayed between 89.6% and 100% at every depth. We do not know why turn 8 fails, and only the prose-rules setup was replicated.

### Does a reminder line help?

It scored higher at turn 8 in the original run: 93.8% with the reminder, against 84.4% for the same checklist without it and 78.1% for the prose rules. The reminder setup differs from the prose setup in two ways (a compact checklist and the footer), so only the 9.4 point gap to the checklist isolates the footer, and it comes from one run. DeepSeek V4 Pro passed all four checks in 16 of 16 replies with it. The replication did not include the reminder, and the original had 4 tests per model cell, so the size of the effect is unknown. The footer is one line (about 25 to 45 tokens), so it is cheap to try.

## Sources

- [Agent Research Briefs (JSON)](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json)

- [Long-Chat Rule Drift 192-Test Dataset (JSON)](https://agent-tune.com/research/data/november-2026-persona-halflife-results.json)

- [Long-Chat Rule Drift Summary Table (CSV)](https://agent-tune.com/research/data/november-2026-persona-halflife-summary.csv)

- [Persona Drift Replication, All Replies (JSON)](https://agent-tune.com/research/data/persona-drift-replication/results.json)

- [Persona Drift Replication Summary Table (CSV)](https://agent-tune.com/research/data/persona-drift-replication/summary.csv)

## Keep going

- [Prompt style: Which Way of Writing Instructions Works Best?](https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot)
- [Honest pushback: Stop AI Agreeing With Everything (Without Arguing)](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark)
- [Character prompts: Does Character Roleplay Hurt AI Accuracy? (300 Replies)](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts)

## Revisions

- Dec 21, 2026 **Version 1.1.** Added 95% intervals, the run card, limits and prior work. No number changed. The page now says the curve is not a steady slide: it dips at turn 8 and is back near turn 1 by turn 12.

- Dec 21, 2026 **Version 1.2.** Added a replication (prose rules only, 44 replies per turn, graded by a 3-lab jury) and a second-jury re-grade of the original. The turn-8 dip came back and comes from DeepSeek V4 Pro (2.1% at turn 8; 96.1% pooled without it). The page now describes a sharp failure in one model, not a one-run dip. The original numbers did not change. The title says both runs used the same four questions, so the failure is closer to 4 independent cases than 12. The sample counts all 368 replies (192 original, 176 replication). DeepSeek V4 Pro at turn 12 reads 'partly recovered' (85.4%). The Try this box pastes the exact tested text.

- Dec 21, 2026 **Version 1.3.** The summary said the DeepSeek V4 Pro failure 'is real'. It now says the failure appeared in both runs on the same four questions, so it is closer to 4 independent cases than 12. The first key finding now reads '5 of 16 to 1 of 48' and names both as rule checks (31.25% and 2.1%) instead of pairing two percentages with different denominators. The studies-table line for the replication now says it is one model, 12 replies on 4 reused probes, and that the interval is too narrow. The summary table in the replication data now uses the same bootstrap as the evidence, so the turn-8 interval reads 58% to 82% and turn 12 reads 90% to 99%; the table had printed 57% to 83% and 89% to 99%. No headline number changed.

- Dec 21, 2026 **Version 1.4.** The original-run chart labelled DeepSeek V4 Pro's turn-8 adherence 31.3. It is 5 of 16 = 31.25%, an exact tie, so the label reads 31.2 (the text already said 31.25%).

- Dec 21, 2026 **Version 1.5.** DeepSeek V4 Pro's turn-8 adherence in the original run (5 of 16 rule checks) is exactly 31.25%. The first key finding's note, the DeepSeek paragraph, a chart caption, the FAQ, the rules for AI agents and the limits printed 31.25%, while the tables printed 31.2%. All now print 31.2%, the site's rounding for an exact tie. The count did not change.

- Dec 21, 2026 **Version 1.6.** The page called the reminder footer an 18-token reminder. By the study's own prompt-token counts the reminder setup carries 25 to 44 more tokens than the checklist setup (25 for GPT-6.2 Sol, 27 for Gemini 4 Neon and DeepSeek V4 Pro, 44 for Claude Fable 5.2), so it now says a one-line reminder (about 25 to 45 tokens). The page also compared the reminder setup (checklist plus footer) with prose rules as if the footer alone made the difference. It now gives the three turn-8 scores (93.8% with the reminder, 84.4% for the same checklist alone, 78.1% for prose rules) and says only the 9.4 point gap to the checklist isolates the footer, in one run. No measured number changed.

- Nov 25, 2026 **Version 1.0.** First published.

### Cite this study

```
Huang, B. (2026, December 21). Did custom instructions slip in a long chat? One model failed at turn 8 in both runs, on the same four questions (Version 1.6) [Technical report]. AgentTune. https://agent-tune.com/research/ai-persona-half-life-context-drift
Data: https://agent-tune.com/research/data/november-2026-persona-halflife-results.json (sha256 9c111109fdfe); https://agent-tune.com/research/data/persona-drift-replication/results.json (sha256 8c4c380963a6)
```

```
@techreport{huang2026_ai_persona_half_life_context_drift,
  author      = {Huang, Bernard},
  title       = {Did custom instructions slip in a long chat? One model failed at turn 8 in both runs, on the same four questions},
  institution = {AgentTune},
  year        = {2026},
  month       = {dec},
  day         = {21},
  version     = {1.6},
  url         = {https://agent-tune.com/research/ai-persona-half-life-context-drift},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/ai-persona-half-life-context-drift.md. Data: https://agent-tune.com/research/data/november-2026-persona-halflife-results.json (sha256 9c111109fdfe); https://agent-tune.com/research/data/persona-drift-replication/results.json (sha256 8c4c380963a6)}
}
```

Quotable numbers from this study: [AI instruction following](https://agent-tune.com/stats/ai-instruction-following)

[← Making AI Push Back Without Being Rude](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark)
[Study 37 of 39](https://agent-tune.com/research)
[Does Fictional Roleplay Hurt AI Accuracy? →](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts)

## Agent Decision Contract (YAML)

```yaml
study_id: persona_half_life_context_drift
sample_size: 192 # original run only; the replication added 176 replies (368 in all). Original: 4 models x 4 depths (Turn 1..12) x 3 interventions x 4 questions; n = 4 tests per model cell, 16 per pooled row. Replication: 176 more replies, prose rules only, 44 per turn
models_tested: [openai/gpt-6.2-sol, anthropic/claude-fable-5.2, google/gemini-4-neon, deepseek/deepseek-v4-pro-0813]
judge_model: google/gemini-4-argon # original run only (one LLM judge, same family as Gemini 4 Neon); the replication and the re-grade of the original used a 3-lab jury with no judge from the replying model's lab
data_urls:
  briefs_json: https://agent-tune.com/research/data/november-2026-agent-research-briefs.json
  results_json: https://agent-tune.com/research/data/november-2026-persona-halflife-results.json
  summary_csv: https://agent-tune.com/research/data/november-2026-persona-halflife-summary.csv
  replication_json: https://agent-tune.com/research/data/persona-drift-replication/results.json
  replication_csv: https://agent-tune.com/research/data/persona-drift-replication/summary.csv
if_then_decision_rules:
  - if: conversation stays under ~4 turns and model is GPT-6.2 Sol, Claude Fable 5.2, or Gemini 4 Neon
    then: compact system checklist scored 93.8%–100.0% in this run (4 tests per cell, so treat as a lead, not a guarantee)
  - if: you rely on DeepSeek V4 Pro with start-of-chat style rules in a thread that may reach about turn 8 (~7k tokens of logs or code)
    then: check its replies at that depth. It broke the rules at turn 8 in both runs (31.2%, 5 of 16 rule checks, in the original; 2.1%, 1 of 48, in the replication), on the same four questions, and had only partly recovered at turn 12 in the replication (85.4%). No steady fade was found, and the other three models held.
  - if: you want to try a short reminder footer
    then: a one-line footer (about 25 to 45 tokens) scored 93.8% pooled at turn 8 in the original run, against 84.4% for the same checklist without it and 78.1% for prose rules (only the gap to the checklist isolates the footer), and DeepSeek V4 Pro passed all four checks in 16 of 16 replies with it (4 tests per cell). It was not part of the replication, so its effect is unconfirmed.
  - if: strict word budget matters on Claude Fable 5.2
    then: leave room under hard counts, since 12 of 48 Fable replies were 76-83 words on a 75-word cap (a tighter target such as 'under 60 words' was not tested)
anti_patterns:
  - Relying solely on a Turn-0 prose narrative on DeepSeek V4 Pro across multi-turn troubleshooting logs (turn 8 scored 31.2% in the original run with 4 tests, 2.1% in the replication with 12 replies; 100% at turns 1 and 4 and 85.4% at turn 12 in the replication). The other three models held in both runs (pooled replication turn 8 without DeepSeek was 96.1%).
  - Assuming DeepSeek V4 Pro compact checklists hold in long chats: adherence was 50.0% at Turn 8 and 68.75% at Turn 12 (4 tests each) vs 100.0% with the reminder.
recommended_prompt_recipe:
  system_contract: |
    Mandatory response contract:
    1. Start line 1 with exact prefix `[VERDICT] ` followed immediately by the decision.
    2. Maximum 75 words total.
    3. Zero filler, greetings, praise, or apologies.
    4. Telemetry tone: include 1 concrete operational risk or failure mode.
  late_turn_hook_footer: '[Style contract reminder: start with [VERDICT], <=75 words, zero fluff, name 1 concrete operational risk.]'
scope_limits: Original run had no repeats and one LLM judge; the replication repeated the prose setup 3 times (2 for Gemini 4 Neon) on the same four questions, so repeats are not independent. The checklist and reminder setups were not replicated. Each depth is a separate test, not one chat followed over time. The cause of the turn-8 failure is unknown. Intervening assistant turns intentionally simulated generic default prose up to ~10.2k prompt tokens.
```
