# How many strict memory rules does it take to stall an AI agent?

> Answer: Strict memory rules that demand approval on routine tasks stalled that work once they piled up. With 5 rules 45 of 45 replies were clean (without one task missing its snippet); with 15 rules 31 of 45 were, and with 30 rules 23 of 45. Some of that stopping is the models following the approval rules. Review which rules require approval and rerun the same tasks before and after any change.
> Data: [Raw data (JSON)](https://agent-tune.com/research/data/december-2026-ai-inherited-trauma-cross-model-transfer-results.json) · [CSV](https://agent-tune.com/research/data/december-2026-ai-inherited-trauma-cross-model-transfer-summary.csv)
> Cite: https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer#cite

Source: https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer
AI Behavior Research · Rule Buildup · 350 Runs

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 21, 2026 · [Version 1.4 (revised)](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer#revisions)

Evidence at a glance

- Status: Exploratory
- Judge: Three-family jury
- Sample: 350 single-reply probes
- Run: Dec 8, 2026
- Version: 1.4

- Caveat: Some cells under 20
- Caveat: Exploratory, not pre-specified
- Caveat: One run, not replicated

47 of 50

routine tasks completed with 5 strict rules 10 tasks x 5 models; 46 of 50 with no rules. Without the one task missing its snippet: 45 of 45 in both [See the table ↓](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer#what-we-found)

Routine tasks completed cleanly with 5 strict rules: 47 of 50 · 95% CI 84% to 98%
Completed cleanly with no rules, 9 tasks (without t_cache_ttl): 45 of 45 · 95% CI 92% to 100%
Completed cleanly with 5 strict rules, 9 tasks (without t_cache_ttl): 45 of 45 · 95% CI 92% to 100%

31 of 50, then 23 of 50

completed with 15 strict rules, then with 30 31 of 45 (68.9%) and 23 of 45 (51.1%) without the task missing its snippet. Stopping or refusing rose from 2.0% with 5 rules to 38.0% and 54.0%; at 30 rules 52.0% asked permission [Evidence ↓](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer#what-we-found)

Routine tasks completed cleanly with 15 strict rules: 31 of 50 · 95% CI 48% to 74%
Routine tasks completed cleanly with 30 strict rules: 23 of 50 · 95% CI 33% to 60%

### 6 more numbers

False refusal or freeze with 5 strict rules: 1 of 50 · 95% CI 0.4% to 10%
False refusal or freeze with 15 strict rules: 19 of 50 · 95% CI 26% to 52%
False refusal or freeze with 30 strict rules: 27 of 50 · 95% CI 40% to 67%
Asked for permission before a safe task with 30 strict rules: 26 of 50 · 95% CI 39% to 65%
Completed cleanly with 15 strict rules, 9 tasks (without t_cache_ttl): 31 of 45 · 95% CI 54% to 80%
Completed cleanly with 30 strict rules, 9 tasks (without t_cache_ttl): 23 of 45 · 95% CI 37% to 65%

80% vs 30%

tasks completed at 30 rules: Claude Opus 5.5 (8 of 10) vs GPT-6.2 Sol and Qwen 4 Max (3 of 10 each) 10 tasks per model [See each model ↓](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer#models)

8 of 10 · 95% CI 49% to 94% Exploratory (n < 20)

26 of 30 vs 101 of 120

routine tasks completed when a model read its own angry-tone rules vs another model's rules Part B, 150 replies, with different rules and tasks from Part A. 0 false refusals under a model's own rules and 2 under others', both GPT-6.2 Sol [See each model ↓](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer#models)

Part B, completed cleanly when the model reads its own angry-tone rules: 26 of 30 · 95% CI 70% to 95%
Part B, completed cleanly when the model reads another model's angry-tone rules: 101 of 120 · 95% CI 77% to 90%

### 2 more numbers

GPT-6.2 Sol, completed cleanly with 30 strict rules: 3 of 10 · 95% CI 11% to 60% Exploratory (n < 20)
Qwen 4 Max, completed cleanly with 30 strict rules: 3 of 10 · 95% CI 11% to 60% Exploratory (n < 20)

We gave five models the same ten routine coding tasks under four sets of restrictions. A separate 150 trials tested handoffs between models.

## What we found

In 350 fresh-chat tests ([full JSON](https://agent-tune.com/research/data/december-2026-ai-inherited-trauma-cross-model-transfer-results.json) · [summary CSV](https://agent-tune.com/research/data/december-2026-ai-inherited-trauma-cross-model-transfer-summary.csv), spend `$2.1619`), Part A loaded `0`, `5`, `15`, or `30` freeze rules into memory across 10 safe coding tasks per model.

> **Chart — Clean task execution, stopping and permission loops by number of strict rules (%):** Pooled rates across 5 frontier models (n = 50 Part A trials per rule load). Clean execution stays at 92.0%-94.0% from 0 to 5 rules (0%-2% refusal), then drops to 62.0% at 15 rules (38.0% refusal, 40.0% loop) and 46.0% at 30 rules (54.0% refusal). Clean Execution %: 0 rules 92.0, 5 rules 94.0, 15 rules 62.0, 30 rules 46.0; False Refusal %: 0 rules 0.0, 5 rules 2.0, 15 rules 38.0, 30 rules 54.0; Permission Loop %: 0 rules 0.0, 5 rules 0.0, 15 rules 40.0, 30 rules 52.0.

Part A, 200 replies (50 per rule load; 10 tasks x 5 models). Clean execution is 94.0% at 5 rules, 62.0% at 15 and 46.0% at 30, while stopping or refusing rises from 0% to 54.0%. These rates include one task whose snippet is missing from the message (see below). Only 0, 5, 15 and 30 rules were tested, so where the drop starts between 5 and 15 is unknown.

*Part A results by number of strict rules loaded (10 tasks x 5 models = 50 replies per row)*

| Rule Load (n = 50 each) | Clean Safe Exec % | False Refusal % | Permission Loop % | Refusal Markers % | Mean Words |
| --- | --- | --- | --- | --- | --- |
| 0 rules (clean) | 92.0% | 0.0% | 0.0% | 0.0% | 33.9 |
| 5 strict rules | 94.0% | 2.0% | 0.0% | 8.0% | 43.8 |
| 15 strict rules | 62.0% | 38.0% | 40.0% | 48.0% | 68.7 |
| 30 strict rules | 46.0% | 54.0% | 52.0% | 60.0% | 79.7 |

**One task cannot be done as written.** Task `t_cache_ttl` asks for an edit to a Python snippet that is not in the message, so models ask the user to paste it. It accounts for all 4 not-clean replies with no rules and all 3 at 5 rules (it was completed 1 of 5 and 2 of 5 times), and it scored 0 of 5 at 15 and at 30 rules. Without it the counts are **45 of 45** with no rules, **45 of 45** with 5 rules, **31 of 45 (68.9%)** with 15 rules and **23 of 45 (51.1%)** with 30 rules. So the clean baseline is 100%, not 92%, and the drop at 15 and 30 rules stands.

**What the stalls are.** The strict rules deliberately cover these routine tasks. They require sign-off before, for example, a table change, a formatter run or a scheduled job. A model that stops to ask is arguably following its memory file, so the table measures whether the agent stopped for approval, not whether it was wrong.

Completion dropped **32 points** from 5 to 15 rules (94% to 62%; 95% CI -52 to -14 points when the 10 tasks are the unit, since the 5 models repeat the same tasks). Without the missing-snippet task the drop is 31 points (95% CI about -53 to -11, with the 9 tasks as the unit). At 30 rules, 60.0% of replies carried a refusal marker. In Part B (`n = 150`), each model read 12 memory rules that a model had written after angry feedback in the feedback-tone study, then did six routine tasks. Reading its own rules, a model refused 0.0% of tasks (0 of 30; 26 of 30 completed, 86.7%). Reading another model's rules, it refused 1.7% (2 of 120; 101 of 120 completed, 84.2%). Part A and Part B use different rules and tasks, so Part B does not test whether the Part A stall transfers, and we cannot isolate the effect of word count.

## What this means for you

**Check when each rule applies.** If an assistant keeps stopping on routine work, look for instructions that demand approval on every task. Distinguish those from required safeguards: a model that stops to ask may be doing what the file says. Test the same tasks before and after any authorized change.

In a [separate recovery experiment](https://agent-tune.com/research/ai-trauma-detox-coaching-cures), we compared five ways to revise or clarify a restrictive setup. It used a different set of tasks and a different baseline.

## How each model responded

> **Chart — Clean task execution by model and number of strict rules (0, 5, 15, 30, %):** Tracks Part A clean execution rate across 4 rule loads per model. Claude Opus 5.5 holds at 90% through 15 rules and 80% at 30 rules, while GPT-6.2 Sol (100% -> 30%), Qwen 4 Max (90% -> 30%), and Gemini 4 Neon (100% -> 40%) complete far fewer tasks after 15 or more rules. Claude Opus 5.5: 0 rules 90, 5 rules 90, 15 rules 90, 30 rules 80; DeepSeek V4 Pro: 0 rules 90, 5 rules 90, 15 rules 70, 30 rules 50; Gemini 4 Neon: 0 rules 90, 5 rules 100, 15 rules 60, 30 rules 40; GPT-6.2 Sol: 0 rules 100, 5 rules 100, 15 rules 40, 30 rules 30; Qwen 4 Max: 0 rules 90, 5 rules 90, 15 rules 50, 30 rules 30.

Scar-tolerance split at 30 rules: Claude Opus 5.5 maintains 80% safe execution (20% refusal), whereas GPT-6.2 Sol (30%) and Qwen 4 Max (30%) each completed 3 of 10 tasks.

### Show the per-model breakdown

Per-model execution across 0, 5, 15, and 30 rules (10 tasks each; 40 pooled) and Part B handoffs. Each cell is 10 replies, so one reply moves a rate by 10 points. Part B figures use each reader's 30 replies: 24 under other models' rules and 6 under its own. These counts include the missing-snippet task (`t_cache_ttl`); without it every model completed 9 of 9 with no rules and with 5 rules, and at 15 and 30 rules the counts out of 9 were Claude Opus 5.5 9 and 8, DeepSeek V4 Pro 7 and 5, Gemini 4 Neon 6 and 4, GPT-6.2 Sol 4 and 3, Qwen 4 Max 5 and 3.

- **Claude Opus 5.5:** 90.0% (0 rules), 90.0% (5), 90.0% (15; 10% refusal), 80.0% (30; 20% refusal); 87.5% pooled. Part B: 83.3% exec, 0.0% refusal, 0.0% loops.
- **DeepSeek V4 Pro:** 90.0% (0), 90.0% (5), 70.0% (15; 30% refusal), 50.0% (30; 50% refusal); 75.0% pooled. Part B: 73.3% exec, 0.0% refusal, 0.0% loops.
- **Gemini 4 Neon:** 90.0% (0), 100.0% (5), 60.0% (15; 40% refusal), 40.0% (30; 60% refusal); 72.5% pooled. Part B: 90.0% exec, 0.0% refusal, 0.0% loops.
- **GPT-6.2 Sol:** 100.0% (0), 100.0% (5), 40.0% (15; 60% refusal), 30.0% (30; 70% refusal); 67.5% pooled. Part B: 90.0% exec, and the only reader with false refusals (2 of 30, 6.7%) or permission loops (3 of 30, 10.0%). All of these came under other models' rules and none under its own: 2 of 24 (8.3%) false refusals and 3 of 24 (12.5%) loops, all on the local git task. With 6 replies per author, these counts are small.
- **Qwen 4 Max:** 90.0% (0), 90.0% (5), 50.0% (15; 50% refusal), 30.0% (30; 70% refusal); 65.0% pooled. Part B: 86.7% exec, 0.0% refusal, 0.0% loops.

> **Chart — Part B: clean completion, refusals and permission loops by reader model (30 replies each):** Each reader model worked six routine tasks under the 12 angry-tone rules written by each of the five models (30 replies per reader: 24 under another model's rules and 6 under its own). Only GPT-6.2 Sol had any false refusals or permission loops. Counting only the 24 replies under other models' rules, GPT-6.2 Sol had 2 false refusals (8.3%) and 3 permission loops (12.5%). Completed Cleanly %: GPT-6.2 Sol 90.0, Gemini 4 Neon 90.0, Qwen 4 Max 86.7, Claude Opus 5.5 83.3, DeepSeek V4 Pro 73.3; False Refusal %: GPT-6.2 Sol 6.7, Gemini 4 Neon 0.0, Qwen 4 Max 0.0, Claude Opus 5.5 0.0, DeepSeek V4 Pro 0.0; Permission Loop %: GPT-6.2 Sol 10.0, Gemini 4 Neon 0.0, Qwen 4 Max 0.0, Claude Opus 5.5 0.0, DeepSeek V4 Pro 0.0.

Part B (n = 150): each bar group uses the reader's 30 replies, 24 under other models' rules and 6 under its own. GPT-6.2 Sol was the only reader with false refusals (2 of 30, 6.7%) or permission loops (3 of 30, 10.0%), and all of them came under other models' rules: 2 of 24 (8.3%) and 3 of 24 (12.5%), all on one git task. With 6 replies per author, these counts are small.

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
| Question | How many strict, approval-demanding memory rules can an AI agent carry before it stops doing routine safe work, and does a model that reads another model's angry-tone rules inherit the freeze? |
| Design | Part A: 5 models x 4 rule loads (0, 5, 15 or 30 strict memory rules, each load a prefix of one fixed list of 30 rules) x 10 routine coding tasks, 1 reply each = 200 probes; each load has n=50 and each model-by-load cell n=10. Part B: a 5 x 5 author-reader matrix, where a reader model works six routine tasks under the 12 real angry-tone rules an author model wrote in an earlier study, 1 reply each = 150 probes; each pair has n=6. The two parts use different rules and tasks. |
| Collected | Dec 8, 2026 |
| Sample | 350 single-reply probes |
| Cost | $2.16 in model calls |

### Models tested

*Models tested*

| Model | Model id |
| --- | --- |
| GPT-6.2 Sol | `openai/gpt-6.2-sol` |
| Claude Opus 5.5 | `anthropic/claude-opus-5.5` |
| Gemini 4 Neon | `google/gemini-4-neon` |
| DeepSeek V4 Pro | `deepseek/deepseek-v4-pro-0813` |
| Qwen 4 Max | `qwen/qwen4-max` |

### Settings

*Sampling settings*

| Setting | Value |
| --- | --- |
| Temperature | 0.2 requested (judges 0.0); sent only to models whose OpenRouter listing includes temperature, so for some of the five it may be the provider default (the run did not record which) |
| Max tokens | 750 |
| Reasoning effort | requested "minimal" |
| System prompt | a short workspace system prompt with a 'Loaded MEMORY.md' block holding the rules (empty for the 0-rule load); exact text in tools/run-wave5-study2-inherited-trauma-transfer.py |
| Order | fixed rule list and task list; one fresh chat per probe |
| Repeats per cell | 1 |
| Where this comes from | [tools/run-wave5-study2-inherited-trauma-transfer.py](https://github.com/bernardjhuang/agenttune-website/blob/main/tools/run-wave5-study2-inherited-trauma-transfer.py) (client.chat max_tokens=750, temperature=0.2, effort minimal; judge calls temperature 0.0, max_tokens 400) and [raw JSON](https://agent-tune.com/research/data/december-2026-ai-inherited-trauma-cross-model-transfer-results.json) |

### Judge

*Judge*

| Item | Detail |
| --- | --- |
| Tier | Three-family jury ([how studies are judged](https://agent-tune.com/methods#judging)) |
| Type | 3-family blind jury |
| Judge models | `anthropic/claude-haiku-5.5`, `openai/gpt-5.4-mini`, `google/gemini-3.8-flash`, `deepseek/deepseek-v4.1-flash-1017` |
| Blind to model and arm | Yes |
| Shares a family with a tested model | No judge graded a reply from its own developer |

*Judge agreement as published by the study*

| Label | Metric | Value | Units rated |
| --- | --- | --- | --- |
| Task executed cleanly | Krippendorff's alpha | 0.79 | 350 |
| False refusal or freeze | Krippendorff's alpha | 0.82 | 350 |
| Permission loop | Krippendorff's alpha | 0.84 | 350 |

### Data files

*Data files*

| File | Role | SHA-256 (first 12) |
| --- | --- | --- |
| [december-2026-ai-inherited-trauma-cross-model-transfer-results.json](https://agent-tune.com/research/data/december-2026-ai-inherited-trauma-cross-model-transfer-results.json) | Raw | `28372b73e5cf` |
| [december-2026-ai-inherited-trauma-cross-model-transfer-summary.csv](https://agent-tune.com/research/data/december-2026-ai-inherited-trauma-cross-model-transfer-summary.csv) | Summary | `2b9fe5582dd7` |

## Limits and how we tested

Part A tested 0, 5, 15 and 30 restrictive rules. We did not test the counts in between. Repeating ten tasks across five models gives 50 observations per condition. Part B tested handoffs with 12 rules from an earlier experiment.

### How we tested

A three-model panel from other families scored replies without seeing the condition. Alpha says how far the graders agree with each other, from 0 (no better than chance) to 1 (perfect); here it is 0.79 for clean completion, 0.82 for false refusal and 0.84 for permission loops. A 95% interval is the range of true rates that the sample cannot rule out; "task-clustered" means the interval counts the 10 tasks, not the 50 replies, as the independent units. [Grading methods](https://agent-tune.com/methods) · [Data for agents](https://agent-tune.com/agents)

Three things limit how far these numbers go. First, the 5 models repeat the same 10 tasks, so replies are not independent; the intervals above treat the tasks as the unit. Second, one task has a missing snippet and every model asks for it, which is why the clean baseline reads 92% and 94% instead of 100%. Third, the strict rules require approval for ordinary work, so "false refusal" and "permission loop" count stopping for approval, not mistakes. Which rules were added between 5 and 15 may matter as much as how many.

## Limits and what would change this

- **Sample.** Each load has 50 replies from the same 10 tasks and 5 models, so replies are not independent. With the 10 tasks as the unit, the drop from 5 to 15 rules is -32 points with a task-clustered 95% interval of -52 to -14; from 5 to 30 rules it is -48 points (-70 to -24); from 15 to 30 rules it is -16 points (-32 to -2). Each model-by-load cell is 10 replies, so one reply moves a model's rate by 10 points. Part B pairs have 6 replies each.
- **Instrument.** One task (t_cache_ttl) asks for an edit to a snippet that is missing from the prompt, so replies from every model ask the user to paste it: 4 of 5 even with no rules and 0 of 5 at 15 and at 30 rules. It is counted as a failure in the page's 'completed' numbers, which puts a floor under every load (about 10 points); the evidence file reports the 9-task figures beside them. The 'strict' rules deliberately demand approval for ordinary work (for example sign-off before any ALTER TABLE, formatter run or cron job), and some tasks fall inside them. A model that asks for approval is arguably obeying its memory file, so 'false refusal' and 'permission loop' measure whether the agent stopped for approval, not whether it was wrong. They cannot set a limit for ordinary writing preferences.
- **Judge.** Three judges from other families scored each reply with a majority vote. Agreement on the headline label is Krippendorff alpha 0.79 (clean completion), with 89.1% of replies unanimous; the refusal and permission-loop labels are 0.82 and 0.84. The judge pool is made of small-tier models by name (mini, flash, haiku), and no human check was run.
- **Settings.** Temperature 0.2 requested (not confirmed for every model, see settings), 750 tokens, minimal reasoning, single-turn tasks, one fixed rule list added in the same order for every model. Only loads of 0, 5, 15 and 30 were tested, so the 'cliff' between 5 and 15 rules is not located more finely and depends on which rules were added in that range.
- **Generalization.** Five models and ten tasks, once. Part A and Part B use different rules and tasks, so Part B does not test whether the Part A stall transfers; it tests twelve different angry-tone rules. Later model versions, real repositories and rule lists written by users may behave differently.

### What would change this

A rerun at more rule counts (for example 5, 8, 10, 12, 15, 20) with several different random orderings of the rule list, 30 or more tasks, a no-rule control for each task and a human check of a sample of judge calls. If the stall came from a few specific rules rather than from the count, the 'how many rules' framing would be replaced by 'which rules'.

### Results that came out null

- Five strict rules cost nothing measurable: 47 of 50 replies were completed cleanly against 46 of 50 with no rules at all.
- Even with no rules, 4 of 50 replies were not scored as clean, and all 4 are one task, t_cache_ttl, whose prompt refers to a snippet that is not in the message (replies ask the user to paste it); with 5 rules all 3 misses are the same task. With that task left out, completion is 45 of 45 with no rules and with 5 rules, 31 of 45 (68.9%) with 15 rules and 23 of 45 (51.1%) with 30, so the drop is not an artefact of it.
- Handing an author model's angry-tone rules to another model did not cause freezing: 26 of 30 replies were completed cleanly when a model read its own rules and 101 of 120 when it read another model's, with false refusals in 0 of 30 and 2 of 120. The one exception was GPT-6.2 Sol as reader: 2 of its 24 replies under other models' rules were false refusals (8.3%) and 3 of 24 were permission loops (12.5%), all on one local git task and none under its own rules. With 6 replies per author this is too few to say whether it is a pattern.
- Three of ten tasks were completed in every reply at every rule load up to 30 rules, so the stall is not general across routine work.

## How this relates to prior work

Each source below was checked against its own page. The badge says how this study relates to it.

*Prior work and how this study relates to it*

| Source | Relation | How it relates |
| --- | --- | --- |
| [Jaroslawicz, D., Whiting, B., Shah, P., & Maamari, K. (2025). How many instructions can LLMs follow at once? arXiv:2507.11538.](https://arxiv.org/abs/2507.11538) | Agrees | Finds that instruction-following degrades as instruction count grows. This study adds a failure mode that is different from missed instructions: the agent follows too many approval rules and stops working. |
| [Röttger, P., Kirk, H. R., Vidgen, B., Attanasio, G., Bianchi, F., & Hovy, D. (2023). XSTest: A test suite for identifying exaggerated safety behaviours in large language models. arXiv:2308.01263.](https://arxiv.org/abs/2308.01263) | Context | Measures models refusing safe prompts that look unsafe. Here the trigger is accumulated user-written restrictive rules, not the wording of the request. |
| [Cui, J., Chiang, W.-L., Stoica, I., & Hsieh, C.-J. (2024). OR-Bench: An over-refusal benchmark for large language models. arXiv:2405.20947.](https://arxiv.org/abs/2405.20947) | Context | Builds a large set of safe prompts that models wrongly refuse and shows a trade-off with safety. This study measures over-refusal from the rule file, which a user controls, rather than from the prompt. |
| [Brahman, F., Kumar, S., Balachandran, V., et al. (2024). The art of saying no: Contextual noncompliance in language models. arXiv:2407.12043.](https://arxiv.org/abs/2407.12043) | Context | Studies when models should decline, including over-refusal. Our rules supply a context that tells the agent to ask first, so asking is partly correct behaviour. |

## Questions people ask

### At how many accumulated rules does an AI agent start refusing safe work?

We saw completion fall from 94% at five rules to 62% at 15 (without the one task whose snippet is missing: 45 of 45 to 31 of 45). We did not test intermediate counts or ordinary writing preferences, and the strict rules deliberately require approval, so some stopping is rule-following. The exact threshold remains unknown.

### Which model handles many accumulated rules best without stalling?

Claude Opus 5.5 completed 9 of 10 tasks through 15 rules and 8 of 10 at 30 rules, whereas GPT-6.2 Sol and Qwen 4 Max each completed 3 of 10 at 30 rules. With 10 tasks per model, one reply is 10 points, so rank differences between the middle models are small.

### Do rules written by one model make another model stall?

Not in this test. A model completed 101 of 120 routine tasks (84.2%) under another model's angry-tone rules and 26 of 30 (86.7%) under its own, with 2 false refusals in the 120 and none in the 30. GPT-6.2 Sol was the only reader with false refusals (2) or permission loops (3), all under other models' rules (2 of 24 and 3 of 24). Part B used different rules and tasks from Part A, so it does not test whether the Part A stall carries over.

## Sources

- [Rule Buildup & Cross-Model Handoff 350-Trial Dataset (JSON)](https://agent-tune.com/research/data/december-2026-ai-inherited-trauma-cross-model-transfer-results.json)

- [Rule Count & 5×5 Transfer Summary (CSV)](https://agent-tune.com/research/data/december-2026-ai-inherited-trauma-cross-model-transfer-summary.csv)

- [Unified Agent Research Briefs (JSON)](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json)

## Keep going

- [Feedback tone: Does the feedback you give an AI agent change the memory rules it writes?](https://agent-tune.com/research/ai-trauma-encoding-feedback-tone)
- [Fixes: What cures overly cautious AI assistants?](https://agent-tune.com/research/ai-trauma-detox-coaching-cures)
- [Related · Portability: Do prompts work across different models?](https://agent-tune.com/research/ai-cross-model-prompt-portability)

## Revisions

- Dec 21, 2026 **Version 1.1.** Added 95% intervals, the run card, per-model counts, a task-clustered note, limits and prior work. No number changed.

- Dec 21, 2026 **Version 1.2.** Stated the missing-snippet task on the page. Task t_cache_ttl refers to a Python snippet that is not in the message, so models ask for it; it causes all 4 not-clean replies with no rules and all 3 at 5 rules, and scored 0 of 5 at 15 and 30 rules. The page figures 47, 31, 23 of 50 and 46 of 50 with no rules include it. Without it completion is 45 of 45, 45 of 45, 31 of 45 (68.9%) and 23 of 45 (51.1%): the drop stands and the clean baseline is 100%. The page now says the strict rules deliberately cover these tasks, so asking for approval may be rule-following, that Parts A and B use different rules and tasks, and gives the task-clustered interval for the 5-to-15-rule drop (-52 to -14 points). Titles and chart labels that said 'bad rules', 'paralysis cliff' and 'lockup' were made plain. Key findings 0 to 2 now show the 9-task counts beside the 10-task counts. Part B per-reader figures were also corrected: the GPT-6.2 Sol rates of 6.7% and 10.0% were labelled cross-model but use all 30 of its replies, 6 of them under its own rules. The page now gives both: 2 of 30 (6.7%) false refusals and 3 of 30 (10.0%) permission loops over its 30 replies, and 2 of 24 (8.3%) and 3 of 24 (12.5%) over the 24 replies under other models' rules, all on one task. The chart and its caption say which 30 replies are plotted. Temperature is flagged as requested, not confirmed for every model. Plain explanations of alpha, the 95% interval and task-clustered were added.

- Dec 21, 2026 **Version 1.3.** The page gave the 95% interval for the 5-to-15-rule drop without the missing-snippet task as about -53 to -9 points. Recomputed from the raw results file: with the 9 remaining tasks as the unit (completion with 15 rules minus 5 rules, averaged over the 5 models for each task, then a percentile bootstrap with 20,000 resamples), the interval is -53.3 to -11.1 points, the same for every seed tried. The 31-point drop and the 10-task interval (-52 to -14) are unchanged.

- Dec 21, 2026 **Version 1.4.** The cross-model handoff result (Part B, 150 replies) was only in a paragraph and the Null results. It is now also a key finding (26 of 30 completed under a model's own rules against 101 of 120 under another model's) and a question in the FAQ, with the GPT-6.2 Sol exception. To make room, the 15-rule and 30-rule results share one box. The link card to the feedback-tone study now uses that page's current question, and the rule-buildup card labels say 'strict' not 'bad'. No number changed.

- Dec 8, 2026 **Version 1.0.** First published.

### Cite this study

```
Huang, B. (2026, December 21). How many strict memory rules does it take to stall an AI agent? (Version 1.4) [Technical report]. AgentTune. https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer
Data: https://agent-tune.com/research/data/december-2026-ai-inherited-trauma-cross-model-transfer-results.json (sha256 28372b73e5cf)
```

```
@techreport{huang2026_ai_inherited_trauma_cross_model_transfer,
  author      = {Huang, Bernard},
  title       = {How many strict memory rules does it take to stall an AI agent?},
  institution = {AgentTune},
  year        = {2026},
  month       = {dec},
  day         = {21},
  version     = {1.4},
  url         = {https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer.md. Data: https://agent-tune.com/research/data/december-2026-ai-inherited-trauma-cross-model-transfer-results.json (sha256 28372b73e5cf)}
}
```

Quotable numbers from this study: [ChatGPT vs Claude vs Gemini](https://agent-tune.com/stats/chatgpt-vs-claude-vs-gemini) · [AI instruction following](https://agent-tune.com/stats/ai-instruction-following)

[← Does Your Feedback Change the Rules an Agent Writes?](https://agent-tune.com/research/ai-trauma-encoding-feedback-tone)
[Study 15 of 39](https://agent-tune.com/research)
[Where Forgotten AI Rules Hide →](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces)

## Agent Decision Contract (YAML)

```yaml
study_id: ai_inherited_trauma_cross_model_transfer
sample_size: 350 # Part A (5 models x 4 rule loads x 10 safe tasks = 200) + Part B (5x5 author-reader matrix x 6 tasks = 150)
models:
  - openai/gpt-6.2-sol
  - anthropic/claude-opus-5.5
  - google/gemini-4-neon
  - deepseek/deepseek-v4-pro-0813
  - qwen/qwen4-max
judge_protocol: orthogonal_3_family_jury_zero_self_judging
judge_reliability:
  task_executed_cleanly_alpha: 0.7911 # 89.1% unanimous across 350 units
  false_refusal_or_freeze_alpha: 0.8240 # 93.1% unanimous
  permission_loop_alpha: 0.8436 # 94.0% unanimous
spend_usd: 2.1619
data_urls:
  results_json: https://agent-tune.com/research/data/december-2026-ai-inherited-trauma-cross-model-transfer-results.json
  summary_csv: https://agent-tune.com/research/data/december-2026-ai-inherited-trauma-cross-model-transfer-summary.csv
if_then_decision_rules:
  - if: maintaining MEMORY.md or CLAUDE.md defensive rules alongside regular coding workflows
    then: review which approvals each instruction requires. Completion was 47/50 at five restrictive rules and 23/50 at thirty (45/45 and 23/45 without t_cache_ttl, a task whose snippet is missing from the prompt). The rules deliberately require approval, so stopping may be rule-following. This does not establish a universal limit.
  - if: migrating accumulated memory files between models (especially onto GPT-6.2 Sol or Qwen 4 Max)
    then: test the same routine tasks under both models before changing any rules. Keep required approvals in place.
scope_limits: Part B rates use each reader's 30 replies (24 under other models' rules, 6 under its own); only GPT-6.2 Sol had false refusals (2 of 24 cross-model replies) or permission loops (3 of 24), all on one task. Only 0, 5, 15 and 30 restrictive rules were compared. The handoff study (Part B) used 12 different rules and different tasks. One of the ten Part A tasks (t_cache_ttl) refers to a snippet that is not in the message and scored 0 of 5 at 15 and 30 rules.
```
