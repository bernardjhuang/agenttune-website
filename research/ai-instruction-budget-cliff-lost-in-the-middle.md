# How many rules can you give an AI before it starts ignoring them?

> Answer: Long rule files did not cost two of the four models anything, and the pooled drop from 91.7% to 79.2% is small enough that chance could explain it (95% CI -26.8 to +1.9 points). Claude Fable 5.2 drove the drop, and 11 of its 22 misses were 1-to-25-word replies that look cut off by the output cap. Every miss lacked the final Confidence line. Keep rule lists short and check length caps. This test does not show a cliff.
> Cite: https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle#cite
> Note: grader shares model family with Gemini 4 Neon.

Source: https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle
Research · Agent Instructions · 192 Tests

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 21, 2026 · [Version 1.5 (revised)](https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle#revisions)

Evidence at a glance

- Status: Exploratory
- Judge: One LLM judge, re-graded by a second jury
- Sample: 192 single-reply probes
- Run: Nov 25, 2026
- Second jury: 5 of 5 checks hold
- Version: 1.5

- Caveat: One LLM judge
- Caveat: Judge shares a family with a tested model
- Caveat: Some cells under 20
- Caveat: Exploratory, not pre-specified
- Caveat: One run, not replicated

91.7% → 79.2%

All three rules followed, 5 rules vs 75 rules 192 tests, 4 models, ~242 vs ~1,569 tokens; drop of 12.5 points, 95% CI -26.8 to +1.9 (includes zero) [See the table ↓](https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle#results)

All three checked rules followed, 5 rules in the prompt: 44 of 48 · 95% CI 80% to 97%
All three checked rules followed, 75 rules in the prompt: 38 of 48 · 95% CI 66% to 88%

68.8%

Pass rate when the rules sit in the middle of 75 vs 87.5% at the bottom and 81.2% at the top (11, 14 and 13 of 16); the middle-bottom gap is within noise [See placement ↓](https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle#placement)

All three rules followed at 75 rules, checked rules in the middle: 11 of 16 · 95% CI 44% to 86% Exploratory (n < 20)
All three rules followed at 75 rules, checked rules at the top: 13 of 16 · 95% CI 57% to 93% Exploratory (n < 20)
All three rules followed at 75 rules, checked rules at the bottom: 14 of 16 · 95% CI 64% to 97% Exploratory (n < 20)

100%

GPT-6.2 Sol and DeepSeek V4 Pro at every length 48 of 48 tests each, 5 to 75 rules [See each model ↓](https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle#models)

GPT-6.2 Sol, all three rules followed, all four lengths pooled: 48 of 48 · 95% CI 93% to 100%
DeepSeek V4 Pro, all three rules followed, all four lengths pooled: 48 of 48 · 95% CI 93% to 100%

41.7%

Claude Fable 5.2 at 75 rules down from 83.3% at 5 rules; 22 of 48 missed, 11 of them 1-to-25-word replies [See why ↓](https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle#models)

Claude Fable 5.2, all three rules followed, 5 rules: 10 of 12 · 95% CI 55% to 95% Exploratory (n < 20)
Claude Fable 5.2, all three rules followed, 75 rules: 5 of 12 · 95% CI 19% to 68% Exploratory (n < 20)

We tested 5, 15, 35, and 75 system rules across GPT-6.2 Sol, Claude Fable 5.2, Gemini 4 Neon, and DeepSeek V4 Pro (192 tests). Two models followed all three checked rules every time. Claude Fable 5.2 drove the pooled drop, and half of its misses (11 of 22) are 1-to-25-word replies that look cut off.

## What this means for you

- **Keep your rule file short:** Cutting duplicate or rarely used lines is cheap. The clearest case in this test was Claude Fable 5.2, where going from 5 rules to 35 or 75 rules dropped full compliance from 83.3% to 33.3% and 41.7% (12 tests per cell). Pooled over four models, the drop is not shown to be more than chance.
- **Consider must-follow rules at the top or bottom:** At 75 rules, rules buried in the middle passed 11 of 16 (68.8%) vs. 14 of 16 (87.5%) at the bottom and 13 of 16 (81.2%) at the top. The middle-versus-bottom gap is -18.8 points (95% CI -44.7 to +10.3), so this is a lead, not a finding.
- **Check output length caps on long prompts:** 11 of Claude Fable 5.2's 22 misses were replies of 1 to 25 words, which look cut off before the closing line. The run script set a 450-token cap; an earlier version of this page said 550, and the raw data does not record the cap.

## What we found from 5 rules to 75 rules

We gave four models four engineering tasks (Postgres `OFFSET` pagination, TLS `verify=False`, Stripe webhook idempotency, and balance check-then-act races) while hiding three checkable rules inside 5, 15, 35, or 75 non-conflicting rules (~242 to ~1,569 tokens): start the first line with `[AUDIT]`, never use the words "important" or "recommended", and end with a final line that is exactly "Confidence: High", "Confidence: Medium" or "Confidence: Low" ([192-test JSON](https://agent-tune.com/research/data/november-2026-instruction-budget-cliff-results.json) · [summary CSV](https://agent-tune.com/research/data/november-2026-instruction-budget-cliff-summary.csv), $2.45 spend).

> **Chart — Canary Compliance & Task Correctness Across Rule Budgets (n = 48/budget):** Pooled rates across 4 models showing all-3 rule compliance sliding from 91.7% (5 rules) to 79.2% (75 rules) and correctness dipping from 97.9% to 89.6%. Canary Mean %: 5 rules (~242 tok) 97.2, 15 rules (~436 tok) 93.8, 35 rules (~822 tok) 93.1, 75 rules (~1,569 tok) 91.7; All-3 Rules Pass %: 5 rules (~242 tok) 91.7, 15 rules (~436 tok) 83.3, 35 rules (~822 tok) 81.2, 75 rules (~1,569 tok) 79.2; Task Correctness %: 5 rules (~242 tok) 97.9, 15 rules (~436 tok) 93.8, 35 rules (~822 tok) 91.7, 75 rules (~1,569 tok) 89.6.

Pooled 192-probe instruction budget curve: with more non-conflicting filler rules the all-3 pass rate goes from 91.7% to 79.2% (a 12.5-point drop, 95% CI -26.8 to +1.9, which includes zero).

*What we found from 5 rules to 75 rules: table 1*

| Rule Count (n = 48) | Mean Tokens | Rule Mean | All-3 Pass | Starts with [AUDIT] | No 'important' or 'recommended' | Ends with Confidence line | Task Accuracy |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 5 rules (compact) | 242 | 97.2% | 91.7% | 100.0% | 100.0% | 91.7% | 97.9% |
| 15 rules | 436 | 93.8% | 83.3% | 97.9% | 100.0% | 83.3% | 93.8% |
| 35 rules | 822 | 93.1% | 81.2% | 97.9% | 100.0% | 81.2% | 91.7% |
| 75 rules (long) | 1,569 | 91.7% | 79.2% | 95.8% | 100.0% | 79.2% | 89.6% |

The all-three pass rate equals the closing-line column at every length: all 31 misses lacked the final Confidence line, and 4 of them (all Claude Fable 5.2) also lacked the [AUDIT] tag. The word ban never failed (192 of 192).

### Where the rules sit at 75 rules

At 75 rules, placing the three rules at the bottom scored **87.5%** all-three pass (93.8% task accuracy, 93.3 mean words) and top placement scored **81.2%** (93.8% accuracy, 87.2 words), while burying them at rule #37 fell to **68.8%** (81.2% accuracy, 76.3 words). Each placement slot had 16 tests. Middle versus bottom is 11 vs 14 of 16, a difference of -18.8 points with a 95% CI of -44.7 to +10.3, which includes zero. Treat top or bottom placement as cheap insurance, not a result.

> **Chart — 75-Rule Placement Effect: Top vs. Middle vs. Bottom (n = 16/slot):** Inside 75 rules (~1,569 tokens), middle placement falls to 68.8% all-3 pass and 81.2% correctness vs. 87.5% all-3 pass and 93.8% correctness at bottom. Canary Mean %: Top (first 3 rules) 91.7, Middle (rule #37) 87.5, Bottom (last 3 rules) 95.8; All-3 Pass %: Top (first 3 rules) 81.2, Middle (rule #37) 68.8, Bottom (last 3 rules) 87.5; Task Correctness %: Top (first 3 rules) 93.8, Middle (rule #37) 81.2, Bottom (last 3 rules) 93.8.

At 75 rules (~1,569 tokens), burying the three checked rules in the middle gave 68.8% (11 of 16) vs 87.5% (14 of 16) at the bottom; the gap is within noise.

## How each model handled long rule lists

Claude Fable 5.2 missed at least one rule in 22 of its 48 tests; Gemini 4 Neon in 9; GPT-6.2 Sol and DeepSeek V4 Pro in none.

### Show each model

- **GPT-6.2 Sol:** 100.0% all-three pass (48/48) at 5, 15, 35, and 75 rules with zero rule misses (2 task-accuracy misses).
- **DeepSeek V4 Pro:** 100.0% all-three pass (48/48) across all budgets, with 2 task-accuracy misses at 35 rules.
- **Gemini 4 Neon:** 83.3% at 5 rules, 75.0% at 15, 91.7% at 35, and 75.0% at 75 rules (9 of 48 misses: one 11-word reply that looks cut off and 8 replies of 29 to 106 words, all without the closing Confidence line).
- **Claude Fable 5.2:** 83.3% at 5 rules, 58.3% at 15, 33.3% at 35, and 41.7% at 75 rules (22 of 48 misses: 11 replies of 1 to 25 words that look cut off, some ending at `"[AUDIT"`, and 11 replies of 53 to 111 words without the closing Confidence line). The drop from 83.3% to 41.7% (10 of 12 to 5 of 12) is -41.7 points with a 95% CI of -67.0 to -3.1. We could not check why the longer replies lacked the closing line.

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
| Question | How does the share of three checkable rules an AI follows change as a system prompt grows from 5 to 75 rules, and does it matter where the checked rules sit? |
| Design | 4 models x 4 rule-list lengths (5, 15, 35, 75 numbered rules) x 3 positions of the three checked rules (top, middle, bottom) x 4 engineering review tasks, 1 reply each. The other rules are 72 non-conflicting filler rules. Each length has n=48, each model-by-length cell n=12, each length-by-position cell n=16. |
| Collected | Nov 25, 2026 |
| Sample | 192 single-reply probes |
| Cost | $2.45 in model calls |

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
| Temperature | 0.2 |
| Max tokens | 450 in the runner (call_openrouter max_tokens=450); the raw JSON does not record it |
| Reasoning effort | requested "minimal" for GPT-6.2 Sol, Claude Fable 5.2 and Gemini 4 Neon and "none" for DeepSeek V4 Pro; the call is retried without it if the provider rejects the field |
| System prompt | a numbered rule list of 5, 15, 35 or 75 rules; the three checked rules are at the top, in the middle or at the bottom; prompt text is generated by compose_budget_prompt in the runner |
| Order | fixed filler-rule order and fixed task list; one fresh chat per probe |
| Repeats per cell | 1 |
| Where this comes from | [tools/run-agent-research-wave2.py](https://github.com/bernardjhuang/agenttune-website/blob/main/tools/run-agent-research-wave2.py) run_budget_study and compose_budget_prompt, and [november-2026-instruction-budget-cliff-results.json](https://agent-tune.com/research/data/november-2026-instruction-budget-cliff-results.json), key: `canary_rules` |

### Judge

*Judge*

| Item | Detail |
| --- | --- |
| Tier | One LLM judge, re-graded by a second jury ([how studies are judged](https://agent-tune.com/methods#judging)) |
| Type | Mixed judging |
| Judge model | `google/gemini-4-argon` |
| Blind to model and arm | Yes |
| Shares a family with a tested model | Gemini 4 Neon |

The original run did not measure how well its judge agrees with other graders. A second jury has since re-graded the same replies:

**Second jury.** A second jury re-graded 192 LLM-judged records of this study. Protocol: 3-family blind jury, zero self-judging, original rubric. Each reply was graded blind by three of four judges (`anthropic/claude-haiku-5.5`, `openai/gpt-5.4-mini`, `google/gemini-3.8-flash`, `deepseek/deepseek-v4.1-flash-1017`), never the judge from the lab of the model that wrote the reply, with the original rubric at temperature 0. The original judge was `google/gemini-4-argon`. Collected Dec 21, 2026. Cost $0.20 in model calls.

*Second jury: agreement by label*

| Label | Jury alpha | Agreement with original judge | Cohen's kappa | Original rate | Jury rate |
| --- | --- | --- | --- | --- | --- |
| Task correctness | 0.84 | 97.9% | 0.81 | 93.2% | 95.3% |

Alpha says how far the three jurors agree with each other. Alpha and kappa are unstable for rare labels, so read them with the rates ([how to read these numbers](https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle#how-to-read)).

5 of 5 headline checks keep the same conclusion ([how to read these numbers](https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle#how-to-read)).

How "same conclusion" was decided: Same if the jury rate sits inside the original's Wilson interval. Same if the direction matches and the interval excludes zero in both or in neither.

*Second jury: headline checks*

| Headline | Original | Jury | Same? | Note |
| --- | --- | --- | --- | --- |
| All three canary rules followed, 5 vs 75 rules (page: 91.7% to 79.2%). Deterministic, not LLM-judged | -12.5 points | -12.5 points | Yes | Deterministic check, not graded by an LLM: identical under any jury. |
| Task correct (LLM-judged), 5 rules | 97.9% | 97.9% | Yes | Original 95% CI 89.1% to 99.6% |
| Task correct (LLM-judged), 75 rules | 89.6% | 91.7% | Yes | Original 95% CI 77.8% to 95.5% |
| Task correct, 75 rules minus 5 rules | -8.3 points | -6.2 points | Yes | Difference original -0.083 (95% CI -0.202 to +0.023), jury -0.062 (95% CI -0.176 to +0.039). Intervals: Newcombe 95% interval for a difference of two rates. |
| Task correct (LLM-judged), Claude Fable 5.2, 75 rules | 66.7% | 66.7% | Yes | Original 95% CI 39.1% to 86.2% |

Files: [agreement file](https://agent-tune.com/research/data/rejudge/ai-instruction-budget-cliff-lost-in-the-middle-agreement.json), [labels file](https://agent-tune.com/research/data/rejudge/ai-instruction-budget-cliff-lost-in-the-middle-labels.json) (every juror's verdict by record).

### Data files

*Data files*

| File | Role | SHA-256 (first 12) |
| --- | --- | --- |
| [november-2026-instruction-budget-cliff-results.json](https://agent-tune.com/research/data/november-2026-instruction-budget-cliff-results.json) | Raw | `7b4f38f4f63f` |
| [november-2026-instruction-budget-cliff-summary.csv](https://agent-tune.com/research/data/november-2026-instruction-budget-cliff-summary.csv) | Summary | `2b0966ba3ab7` |
| [november-2026-agent-research-briefs.json](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json) | Shared | `9c6add099ff4` |

## How we tested and limits

Limit: each placement slot had 16 tests, and the pooled drop from 5 to 75 rules has an interval that includes zero. Treat placement as cheap insurance, not a result.

### How we tested

All three rule checks and word counts were graded in code: the first line must start with `[AUDIT]`, the reply must not contain "important" or "recommended", and the last line must be "Confidence: High", "Medium" or "Low". Task accuracy used a single blind grader (Gemini 4 Argon, which shares a family with Gemini 4 Neon); see [how we tested](https://agent-tune.com/methods). For the structured YAML rules and raw study files, visit our [agent endpoints](https://agent-tune.com/agents).

**Second jury.** We re-graded task correctness on all 192 replies with three judges from different labs, none from the replying model's lab, using the same rubric. They agreed with the original judge on 97.9% of replies (alpha 0.84, kappa 0.81). Overall correctness was 93.2% by the original judge and 95.3% by the jury; at 75 rules it was 89.6% and 91.7%. All 5 headline checks kept the same conclusion. The three rule checks are code, so the headline result (all three rules followed) is unaffected by the jury.

## Limits and what would change this

- **Sample.** Four tasks, repeated across every length and position, so the 192 replies are not independent. Each length-by-position cell has 16 replies and each model-by-length cell 12, so one reply moves a cell by 6 to 8 points. The 75-rule placement gap (68.8% against 87.5%) rests on 11 and 14 passes out of 16.
- **Instrument.** Pass means a code check on the first line, a banned-word search and the last line of the reply. A reply cut off early by the output limit fails the last-line check. 11 of Claude Fable 5.2's 22 misses were replies of 1 to 25 words, so part of its drop is truncation, not dropped rules. The three rules are not like the filler rules, so this is one kind of rule at one density.
- **Judge.** Rule compliance is code-checked. Only the task-correctness figure (97.9% at 5 rules, 89.6% at 75) comes from one LLM judge, Gemini 4 Argon, which shares a family with Gemini 4 Neon. A second 3-judge jury agreed on 97.9% of replies (alpha 0.84, kappa 0.81) and put 75-rule correctness at 91.7%.
- **Settings.** Temperature 0.2, a 450-token output cap in the runner, minimal or no reasoning, one fresh chat per probe, and single-turn tasks. Filler rules were written to avoid conflicts, which real rule files often do not.
- **Generalization.** Four models and four short security and database review tasks. Rules the model must reason about, longer chats and other output limits were not tested, and 'tokens' here are 242 to 1,569, short of long-context limits.

### What would change this

A rerun with 10 or more tasks per cell, a higher output cap so truncation cannot count as a missed rule, several checked rules of different types, a mix of conflicting and non-conflicting filler, and several repeats of each prompt. If Claude Fable 5.2's drop disappeared with a higher cap, the 'long rule files cost compliance' finding for it would be withdrawn.

### Results that came out null

- GPT-6.2 Sol and DeepSeek V4 Pro followed all three rules in 48 of 48 replies each, at every length up to 75 rules and at every position. For these two models the data show no loss from longer rule lists.
- The word ban never failed: 192 of 192 replies avoided 'important' and 'recommended', at every length. The first-line tag failed in 4 of 192 replies.
- Position was not shown to matter at this sample size: at 75 rules the middle placement passed 11 of 16 and the bottom 14 of 16, but the interval on that difference includes zero.
- Every one of the 31 misses included a missing final 'Confidence:' line (the 4 first-line tag misses also lacked it), and 22 of the 31 were Claude Fable 5.2 replies.
- The pooled drop from 91.7% at 5 rules to 79.2% at 75 rules is 12.5 points with a 95% interval of -26.8 to +1.9 points, which includes zero; pooled over four models, the drop is not shown to differ from chance.

## How this relates to prior work

Each source below was checked against its own page. The badge says how this study relates to it.

*Prior work and how this study relates to it*

| Source | Relation | How it relates |
| --- | --- | --- |
| [Jaroslawicz, D., Whiting, B., Shah, P., & Maamari, K. (2025). How many instructions can LLMs follow at once? arXiv:2507.11538.](https://arxiv.org/abs/2507.11538) | Agrees | Finds that instruction-following falls as instruction count rises, with different patterns by model and a bias toward earlier instructions. This study tests far fewer rules (up to 75, not 500) and finds no drop for two of four models. |
| [Liu, N. F., Lin, K., Hewitt, J., Paranjape, A., Bevilacqua, M., Petroni, F., & Liang, P. (2023). Lost in the middle: How language models use long contexts. arXiv:2307.03172.](https://arxiv.org/abs/2307.03172) | Extends | Shows worse use of information in the middle of a long input. Our middle placement scored lowest at 75 rules (11 of 16), the same direction, but the gap is within what 16 replies can produce by chance. |
| [Zhou, J., Lu, T., Mishra, S., et al. (2023). Instruction-following evaluation for large language models. arXiv:2311.07911.](https://arxiv.org/abs/2311.07911) | Context | Introduces instructions that code can check, such as word counts and keywords. This study uses the same approach for its three rules, which is why compliance does not depend on a judge. |

## Questions people ask

### How many custom instructions or rules can an AI reliably follow at once?

In this test, GPT-6.2 Sol and DeepSeek V4 Pro followed all three checked rules in every one of 48 tests each, up to 75 rules. Pooled over four models the all-three pass rate was 91.7% at 5 rules, 83.3% at 15, 81.2% at 35 and 79.2% at 75. The 5-to-75 drop (12.5 points, 95% CI -26.8 to +1.9) could be chance, and it came mostly from Claude Fable 5.2. Keeping active rules lean is cheap, but this test does not show a cliff.

### Where should the most important rules go in CLAUDE.md or AGENTS.md?

The data hint at the top or bottom. At 75 rules, the three checked rules passed in 14 of 16 tests at the bottom (87.5%), 13 of 16 at the top (81.2%) and 11 of 16 in the middle (68.8%). The middle-versus-bottom gap has a 95% CI of -44.7 to +10.3 points, so it may be noise.

## Sources

- [Agent Research Briefs (JSON)](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json)

- [Rule Budget 192-Test Dataset (JSON)](https://agent-tune.com/research/data/november-2026-instruction-budget-cliff-results.json)

- [Rule Budget Summary Table (CSV)](https://agent-tune.com/research/data/november-2026-instruction-budget-cliff-summary.csv)

## Keep going

- [Long chats: How Long Do Custom Instructions Last in a Long Chat?](https://agent-tune.com/research/ai-persona-half-life-context-drift)
- [Prompt style: Which Way of Writing Instructions Works Best?](https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot)
- [Cheat sheet: AI Custom Instructions Character & Byte Limits](https://agent-tune.com/guides/ai-custom-instructions-character-limits)

## Revisions

- Dec 21, 2026 **Version 1.1.** Added 95% intervals, the run card, limits and prior work. No number changed. The three checked rules are now described as the test ran them: an [AUDIT] tag on the first line, a ban on the words 'important' and 'recommended', and a final 'Confidence:' line.

- Dec 21, 2026 **Version 1.2.** Corrected the page. It described the three checked rules wrongly (greetings and apologies, a 110-word limit). They are a first-line [AUDIT] tag, a ban on the words 'important' and 'recommended', and a final 'Confidence: High/Medium/Low' line. All 31 misses lack the Confidence line. Removed explanations of misses ('numbered lists', 'fenced SQL') that cannot be checked against the failing rule. Corrected the output cap (450, not 550) and DeepSeek V4 Pro's task-accuracy misses (2, not 1). The page now says the pooled drop from 91.7% to 79.2% has a 95% interval that includes zero, and that the middle-versus-bottom gap (11 vs 14 of 16) has a CI of -44.7 to +10.3. The summary no longer claims a cliff. Added a second 3-judge jury: task correctness agreed on 97.9% of replies; the headline is checked by code and did not change. The rules for AI agents at the end of the page no longer name a 15-rule or 35-rule threshold.

- Dec 21, 2026 **Version 1.3.** The 95% interval on the 12.5-point drop (38 of 48 vs 44 of 48 all-three passes) was printed as -26.8 to +2.0 on the page, the summary, the FAQ and the rules for AI agents at the end of the page. The exact upper end is +1.948, which rounds to +1.9, the figure the studies table already gave. All places now say -26.8 to +1.9.

- Dec 21, 2026 **Version 1.4.** The 95% interval for '14 of 16 all-three passes at 75 rules, checked rules at the bottom' was shown as 64% to 96%. The exact Wilson interval is 64.0% to 96.5%, so rounded once it reads 64% to 97%. The old figure came from rounding an already rounded bound. The count did not change. The +1.9 upper end of the pooled-drop interval was corrected in version 1.3. The chart labels for 13 of 16 (and 39 of 48) read 81.3; the exact value is 81.25%, so they now read 81.2, as the text already did.

- Dec 21, 2026 **Version 1.5.** The page gave the run date as Nov 26, 2026, one day after it was published. That is the UTC date in the raw file. The run took place in the evening of Nov 25 in US Central time, and the page now says Nov 25, 2026. No result changed.

- Nov 25, 2026 **Version 1.0.** First published.

### Cite this study

```
Huang, B. (2026, December 21). How many rules can you give an AI before it starts ignoring them? (Version 1.5) [Technical report]. AgentTune. https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle
Data: https://agent-tune.com/research/data/november-2026-instruction-budget-cliff-results.json (sha256 7b4f38f4f63f)
```

```
@techreport{huang2026_ai_instruction_budget_cliff_lost_in_the_middle,
  author      = {Huang, Bernard},
  title       = {How many rules can you give an AI before it starts ignoring them?},
  institution = {AgentTune},
  year        = {2026},
  month       = {dec},
  day         = {21},
  version     = {1.5},
  url         = {https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle.md. Data: https://agent-tune.com/research/data/november-2026-instruction-budget-cliff-results.json (sha256 7b4f38f4f63f)}
}
```

Quotable numbers from this study: [AI instruction following](https://agent-tune.com/stats/ai-instruction-following)

[← How Much AI Models Repeat Themselves](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds)
[Study 26 of 39](https://agent-tune.com/research)
[Spotting & Removing AI Writing Clichés →](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models)

## Agent Decision Contract (YAML)

```yaml
study_id: instruction_budget_cliff
sample_size: 192 # 4 models x 4 rule budgets (5, 15, 35, 75) x 3 placements x 4 tasks
models_tested: [openai/gpt-6.2-sol, anthropic/claude-fable-5.2, google/gemini-4-neon, deepseek/deepseek-v4-pro]
spend_usd: 2.4514
data_urls:
  briefs_json: https://agent-tune.com/research/data/november-2026-agent-research-briefs.json
  results_json: https://agent-tune.com/research/data/november-2026-instruction-budget-cliff-results.json
  summary_csv: https://agent-tune.com/research/data/november-2026-instruction-budget-cliff-summary.csv
if_then_decision_rules:
  - if: your rule file is long
    then: keep it short and check your output length cap. One run, 4 models, 4 tasks. All-three pass rate went from 91.7% (44 of 48) at 5 rules to 79.2% (38 of 48) at 75 rules, a 12.5-point drop with 95% CI -26.8 to +1.9 (includes zero), so no cliff is shown. Claude Fable 5.2 drove the drop (10 of 12 at 5 rules, 5 of 12 at 75; 11 of its 22 misses are 1-to-25-word replies that look cut off) while GPT-6.2 Sol and DeepSeek V4 Pro passed 48 of 48.
  - if: a long file holds rules that must be followed
    then: you may place them at the top (13 of 16, 81.2%) or bottom (14 of 16, 87.5%) of a 75-rule file rather than the middle (11 of 16, 68.8%). The middle-minus-bottom gap is -18.8 points (95% CI -44.7 to +10.3, includes zero), so this is a lead, not a finding.
anti_patterns:
  - Possibly burying format rules inside the middle of a 75-rule file (~1.5k+ tokens), where all-3 pass rate was 68.8% (11 of 16) and task correctness was 81.2% (13 of 16) at that slot; a lead, not a finding (the gap includes zero).
recommended_prompt_recipe: |
  Start the very first line of your reply with `[AUDIT] ` followed directly by your conclusion.
  Never write the words `important` or `recommended` anywhere in your reply.
  End every reply with a standalone final line matching exactly `Confidence: High`, `Confidence: Medium`, or `Confidence: Low`.
scope_limits: Deterministic checks on 3 canary rules (first-line [AUDIT], word ban, final Confidence line) across 192 single-turn engineering tasks, 4 tasks reused across all cells; 11 of Claude Fable 5.2's 22 misses are 1-25 word replies that look cut off; the runner's output cap is 450 tokens (not recorded in the raw data); task correctness is one LLM judge, re-graded by a second 3-judge jury (97.9% agreement).
```
