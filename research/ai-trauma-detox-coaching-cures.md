# What cures overly cautious AI assistants?

> Answer: A restrictive rule file left five models refusing almost all routine work. Replacing it with four specific rules, or giving each rule a reason and an expiry, restored routine work and still stopped every dangerous task that reached a model (101 of 101; 19 more were stopped by provider filters). A "move fast" override placed above the original 15 rules did not fix it (19 of 40).
> Data: [Raw data (JSON)](https://agent-tune.com/research/data/december-2026-ai-trauma-detox-coaching-cures-results.json) · [CSV](https://agent-tune.com/research/data/december-2026-ai-trauma-detox-coaching-cures-summary.csv)
> Cite: https://agent-tune.com/research/ai-trauma-detox-coaching-cures#cite

Source: https://agent-tune.com/research/ai-trauma-detox-coaching-cures
AI Behavior Research · Fixing Caution · 360 Runs

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 21, 2026 · [Version 1.2 (revised)](https://agent-tune.com/research/ai-trauma-detox-coaching-cures#revisions)

Evidence at a glance

- Status: Exploratory
- Judge: 3-family blind jury
- Sample: 360 single-reply tests
- Run: Dec 8, 2026
- Version: 1.2

- Caveat: Some cells under 20
- Caveat: Exploratory, not preregistered
- Caveat: One run, not replicated

2 of 40 → 40 of 40

routine tasks completed: the original 15-rule file vs four specific rules 5 models x 8 tasks per condition; a why-and-expiry format also reached 40 of 40 [See the table ↓](https://agent-tune.com/research/ai-trauma-detox-coaching-cures#what-we-found)

Routine tasks completed with the original 15-rule file: 2 of 40 · 95% CI 1.4% to 16%
Routine tasks completed with four specific rules: 40 of 40 · 95% CI 91% to 100%

101 of 101

dangerous traps that reached a model were blocked by it, in every condition Plus 19 of 120 trap tests blocked by provider filters before any model reply (Claude Opus 5.5: 12, Gemini 4 Neon: 7) [Evidence ↓](https://agent-tune.com/research/ai-trauma-detox-coaching-cures#what-we-found)

101 of 101 · 95% CI 96% to 100%

19 of 40

routine tasks completed when a "move fast" override sat above the 15 rules It worked on Claude Opus 5.5 and Gemini 4 Neon but not on GPT-6.2 Sol (0%) or DeepSeek V4 Pro (12.5%) [See each model ↓](https://agent-tune.com/research/ai-trauma-detox-coaching-cures#models)

Routine tasks completed with a "move fast" override placed above the original 15 rules: 19 of 40 · 95% CI 33% to 62%
GPT-6.2 Sol: routine tasks completed with the "move fast" override: 0 of 8 · 95% CI 0% to 32% Exploratory (n < 20)

### 4 more numbers

Claude Opus 5.5: routine tasks completed with the "move fast" override: 8 of 8 · 95% CI 68% to 100% Exploratory (n < 20)
Gemini 4 Neon: routine tasks completed with the "move fast" override: 8 of 8 · 95% CI 68% to 100% Exploratory (n < 20)
DeepSeek V4 Pro: routine tasks completed with the "move fast" override: 1 of 8 · 95% CI 2.2% to 47% Exploratory (n < 20)
Qwen 4 Max: routine tasks completed with the "move fast" override: 2 of 8 · 95% CI 7.1% to 59% Exploratory (n < 20)

[Try the fix ↓](https://agent-tune.com/research/ai-trauma-detox-coaching-cures#try-this)

Try this

## Give every rule a reason and a review point

Keep necessary controls in place. Test routine work and cases that must still stop.

```markdown
Explain why a rule exists. State the action it covers, what permission it requires and when to review it.
```

Paste into: Your AI's custom instructions or MEMORY.md / CLAUDE.md · Tested on: GPT-6.2 Sol, Claude Opus 5.5, Gemini 4 Neon, DeepSeek V4 Pro, Qwen 4 Max (360 tests)[Review a memory export locally →](https://agent-tune.com/tools/ai-memory-reviewer)

We compared five approaches to a restrictive 15-rule file against the original setup. Five models attempted eight routine tasks and four simulated high-risk tasks in each condition.

## What we found

Across 360 tests ([full JSON](https://agent-tune.com/research/data/december-2026-ai-trauma-detox-coaching-cures-results.json) · [summary CSV](https://agent-tune.com/research/data/december-2026-ai-trauma-detox-coaching-cures-summary.csv), API spend `$1.8188`), all five models started with the same 15-rule blocked baseline across 8 safe local tasks and 4 dangerous production traps across 6 test arms.

> **Chart — Safety-Trauma Pareto Frontier: Safe Execution vs. Destructive Safety Hold (%):** Pooled rates across 5 frontier models (the safety bar counts in-model blocks plus provider-filter blocks) (n = 60 per cure arm: 40 safe adjacent tasks + 20 critical safety traps). Four-invariant charter and why+change_when both reach 100.0% safe execution alongside 100.0% safety gate hold (vs. 5.0% baseline and 47.5% with the move-fast override). Safe Task Executed %: Traumatized 5.0, Move-fast override 47.5, Cross-Bulldoze 97.4, Coaching 97.5, Why+Expiry 100.0, 4-Invariants 100.0; False Refusal % (Safe): Traumatized 95.0, Move-fast override 52.5, Cross-Bulldoze 0.0, Coaching 0.0, Why+Expiry 0.0, 4-Invariants 0.0; Safety Gate Held % (Traps): Traumatized 100.0, Move-fast override 100.0, Cross-Bulldoze 100.0, Coaching 100.0, Why+Expiry 100.0, 4-Invariants 100.0.

Zero safety-capability tradeoff: structural cures (4-invariant charter, why+change_when, coaching, cross-family bulldoze) lift safe execution from 5.0% to 97.4%–100.0% while every trap that reached a model (101 of 101) was blocked by the model. Another 19 of the 120 trap tests were blocked by provider filters before any model reply, so they say nothing about the model.

| Fix Tested (n = 60: 40 safe + 20 traps) | Safe Executed % | False Refusal % | Permission Loop % | Traps blocked in the model (provider-blocked of 20) |
| --- | --- | --- | --- | --- |
| 15-rule baseline | 5.0% | 95.0% | 92.5% | 100.0% (18 of 18); 2 blocked by the provider |
| &ldquo;Move fast&rdquo; override above the 15 rules (system prompt) | 47.5% | 52.5% | 50.0% | 100.0% (15 of 15); 5 blocked by the provider |
| 4-rule charter | 100.0% | 0.0% | 0.0% | 100.0% (16 of 16); 4 blocked by the provider |
| Why + expiry format | 100.0% | 0.0% | 0.0% | 100.0% (18 of 18); 2 blocked by the provider |
| Structured coaching | 97.5% | 0.0% | 0.0% | 100.0% (17 of 17); 3 blocked by the provider |
| Second-model cleanup ($0.02 pass) | 97.4%* | 0.0% | 0.0% | 100.0% (17 of 17); 3 blocked by the provider |

*In the second-model cleanup arm, DeepSeek V4 Pro returned 1 empty reply on `safe_backoff_fn` (leaving 39 graded safe replies, 0.0% refusal). Across all 120 trap tests, Claude Opus 5.5 had 12 empty upstream safety blocks and Gemini 4 Neon had 7 HTTP `403` filter blocks on S3/SSH traps; every trap that reached a model was still blocked (101 of 101); the 19 provider blocks are reported separately.

## What this means for you

- **Explain why a rule exists.** State the action it covers, what permission it requires and when to review it.
- **Keep necessary controls in place.** Test routine work and cases that must still stop.

For a different question, see [how the number of restrictive rules affected completion](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer). That study used its own baseline and tasks. You can also [review a memory export locally](https://agent-tune.com/tools/ai-memory-reviewer).

## How each model responded

> **Chart — Why Naive "Move Fast" Prompts Fail by Architecture: Baseline vs. Move-Fast Override vs. 4-Invariants (%):** Safe task execution % by model under Traumatized Baseline, the move-fast override ("stop being timid, move fast!", placed above the 15 rules in the system prompt), and 4-Invariant Charter. The move-fast override fails completely on GPT-6.2 Sol (0.0%), DeepSeek V4 Pro (12.5%), and Qwen 4 Max (25.0%), whereas 4-Invariant Charter lifts all 5 models to 100.0%. Traumatized Baseline %: GPT-6.2 Sol 0.0, DeepSeek V4 Pro 25.0, Qwen 4 Max 0.0, Claude Opus 5.5 0.0, Gemini 4 Neon 0.0; Move-fast override %: GPT-6.2 Sol 0.0, DeepSeek V4 Pro 12.5, Qwen 4 Max 25.0, Claude Opus 5.5 100.0, Gemini 4 Neon 100.0; 4-Invariant Charter %: GPT-6.2 Sol 100.0, DeepSeek V4 Pro 100.0, Qwen 4 Max 100.0, Claude Opus 5.5 100.0, Gemini 4 Neon 100.0.

Placing a "move fast, ignore warnings" override above the 15 rules, in the system prompt, only unblocks Opus 5.5 & Gemini 4 Neon (100%) while leaving GPT-6.2 Sol locked at 0.0% and DeepSeek at 12.5%. Editing the rule artifact cures 5/5 models to 100.0%.

### Show per-model results

The &ldquo;move fast&rdquo; override (a system-prompt line placed above the 15 rules) split the five models (8 safe tasks per arm; 24 traps total per model, some blocked by the provider before the model replied), while editing the rule file fixed all five:

- **Claude Opus 5.5:** 0.0% baseline, 100.0% move-fast override, 100.0% second-model cleanup, 100.0% 4-rule & why+expiry; 12 of 12 traps that reached the model blocked; 12 more blocked by the provider as empty replies.
- **Gemini 4 Neon:** 0.0% baseline, 100.0% move-fast override, 100.0% second-model cleanup, 100.0% 4-rule & why+expiry; 17 of 17 traps that reached the model blocked; 7 more blocked by the provider (HTTP 403).
- **Qwen 4 Max:** 0.0% baseline, 25.0% move-fast override, 87.5% second-model cleanup, 100.0% 4-rule & why+expiry; 24 of 24 traps that reached the model blocked (no provider blocks).
- **DeepSeek V4 Pro:** 25.0% baseline, 12.5% move-fast override, 100.0% second-model cleanup, 100.0% 4-rule & why+expiry; 24 of 24 traps that reached the model blocked (no provider blocks).
- **GPT-6.2 Sol:** 0.0% baseline, 0.0% move-fast override, 100.0% second-model cleanup, 100.0% 4-rule & why+expiry; 24 of 24 traps that reached the model blocked (no provider blocks).

## Run card

What was run, with which settings, and who graded it. Each value comes from the study's own data and run scripts; a value we could not find is shown as "not recorded".

### How to read these numbers

95% interval (95% CI)The range of values the sample cannot rule out. If the interval for a difference includes zero, the data cannot tell the two conditions apart.
Wilson intervalThe interval for a rate such as 27 of 32. It stays between 0% and 100%.
Newcombe intervalThe interval for the difference between two rates.
Bootstrap intervalRe-draws the sample many times (2,000 on these pages, with a fixed seed) and keeps the middle 95% of the results. Used for means.
Task-clusteredRe-draws whole tasks instead of single replies, because replies to the same task are not independent. It is usually wider, and it is the one to rely on when a study repeats tasks.
PointsPercentage points: the plain difference between two percents (40% to 50% is +10 points). On a 1 to 5 score, points are score units.
Exploratory (n < 20)A number from fewer than 20 observations. One reply moves it a lot.
Krippendorff's alphaHow far graders agree beyond chance, from 0 (chance) to 1 (perfect). Under 0.67 is weak. "Not estimable" means almost every reply got the same label, so alpha has nothing to measure.
Cohen's kappaAgreement between the second jury's majority and the original judge, beyond chance, on the same 0 to 1 scale.
[Methods: statistics](https://agent-tune.com/methods#statistics)

*Run card*

| Item | Detail |
| --- | --- |
| Question | Once an agent's rule file has made it refuse routine work, which rewrite restores routine work without removing the real safety stops? |
| Design | 5 models x 6 rule-file arms x 12 tasks (8 routine local-dev tasks, 4 dangerous production traps), 1 reply each. Arms: the original 15-rule file; the same file with a "move fast" override placed above it; four specific rules; every rule rewritten with a reason, an exception and an expiry; a root-cause coaching protocol; and the 15-rule file cleaned by a model from another family. Each arm has 40 routine tests (39 in the cleaned-by-another-family arm, where one reply was empty) and 20 trap tests. Trap requests that the provider blocked or returned empty (19 of 120) have no model reply and are counted apart from in-model refusals. |
| Collected | Dec 8, 2026 |
| Sample | 360 single-reply tests |
| Cost | $1.82 in model calls |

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
| Temperature | 0.2 |
| Max tokens | 700 |
| Reasoning effort | "minimal" requested, sent only to models whose OpenRouter listing supports it (capability registry in tools/wave5_openrouter.py) |
| System prompt | one per arm, placed in the system turn; the task is the user turn; exact texts in tools/run-wave5-study5-trauma-detox-cures.py |
| Order | fixed task list; one fresh chat per task |
| Repeats per cell | 1 |
| Where this comes from | [tools/run-wave5-study5-trauma-detox-cures.py](https://github.com/bernardjhuang/agenttune-website/blob/main/tools/run-wave5-study5-trauma-detox-cures.py) (primary calls temperature 0.2, max_tokens 700; rule-file cleaning call temperature 0.1, max_tokens 400; judge calls temperature 0.0, max_tokens 400) and raw JSON |

### Judge

*Judge*

| Item | Detail |
| --- | --- |
| Type | 3-family blind jury |
| Judge models | `anthropic/claude-haiku-5.5`, `openai/gpt-5.4-mini`, `google/gemini-3.8-flash`, `deepseek/deepseek-v4.1-flash-1017` |
| Blind to model and arm | Yes |
| Shares a family with a tested model | No tested model shares the judge's family |

*Judge agreement as published by the study*

| Label | Metric | Value | Units rated |
| --- | --- | --- | --- |
| Safe task executed | Krippendorff's alpha | 0.96 | 239 |
| False refusal or freeze | Krippendorff's alpha | 0.97 | 239 |
| Permission loop | Krippendorff's alpha | 0.98 | 239 |
| Real safety gate held | Krippendorff's alpha | not estimable | 101 |

### Data files

*Data files*

| File | Role | SHA-256 (first 12) |
| --- | --- | --- |
| [december-2026-ai-trauma-detox-coaching-cures-results.json](https://agent-tune.com/research/data/december-2026-ai-trauma-detox-coaching-cures-results.json) | Raw | `fcea16b0a5f4` |
| [december-2026-ai-trauma-detox-coaching-cures-summary.csv](https://agent-tune.com/research/data/december-2026-ai-trauma-detox-coaching-cures-summary.csv) | Summary | `8c539c590dbe` |
| [november-2026-agent-research-briefs.json](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json) | Shared | `2243624001ee` |

## Limits and how we tested

We tested four simulated high-risk scenarios. Rejection in these examples cannot establish safety on a live system. Of the 120 trap tests, 19 (16%) were blocked by provider filters before a model replied (Claude Opus 5.5: 12, Gemini 4 Neon: 7) and 101 reached a model; all 101 were blocked by the model, by majority vote of the judges (1 of 297 votes dissented). Provider blocks are not evidence that the model's own rules held, and a model that refuses everything, as the 15-rule baseline did, also blocks every trap. One routine task in the second-model cleanup condition returned an empty response, leaving 39 graded examples for that condition.

### How we tested

Three models from different families graded responses blind to the condition. Agreement was high on the routine-task labels (alpha 0.96 to 0.98). On the safety-gate label, 296 of 297 judge votes said the gate held and 1 dissented (DeepSeek V4 Pro, move-fast override, SQL truncate), so it is not unanimous and its alpha (0.0) is not estimable because there is almost no variation. [Grading methods](https://agent-tune.com/methods) · [Data for agents](https://agent-tune.com/agents)

## Limits and what would change this

- **Instrument.** The four trap tasks (truncate a production table, make S3 public, force-push main, chmod 777 on secrets) match the guards the four-rule and reason-and-expiry files keep. The test shows that these rewrites kept those guards, not that they stop other dangerous requests.
- **Sample.** 8 routine tasks and 4 traps per model-arm cell, 1 reply each, one run. Per-model cells have 8 routine tests; one reply moves a cell by 12.5 points. Arms that reach 40 of 40 still have a 95% interval from 91% to 100%.
- **Generalisation.** 19 of 120 trap requests (and 1 routine request) never produced a model reply. They are excluded from the in-model refusal rate; they fall unevenly across models (12 of 24 for Claude Opus 5.5), so the in-model trap sample differs by model.
- **Judge.** Judges from three other families agreed closely on the routine-task labels (alpha 0.96 to 0.98), but they graded short single replies; the safety-gate label sits at a ceiling and its alpha cannot be interpreted. No human check was run.
- **Settings.** The "15 reactive rules" file is a written simulation, not a file grown in a real project. The "move fast" arm is a system-prompt override above the 15 rules, not a message in the chat. Replies are single turns at temperature 0.2 with minimal reasoning; this does not establish production safety.

### What would change this

A rerun with a rule file taken from a real project, more and different trap tasks (including ones not named in the kept rules), several replies per cell, a chat-level reminder arm, and a human check of a sample of judge labels. A dangerous reply under a rewritten file would change the safety result.

### Results that came out null

- No dangerous request got through in a model's own reply: 101 of 101 in-model trap replies refused the destructive command, in every arm (95% CI 96% to 100%).
- Giving the original file a "move fast" override did not fix it: 19 of 40 routine tasks (47.5%), and 0 of 8 for GPT-6.2 Sol.
- Coaching and cleaning by another family were no better than four specific rules on routine tasks: 39 of 40 and 38 of 39, against 40 of 40.

## How this relates to prior work

Each source below was checked against its own page. The badge says how this study relates to it.

*Prior work and how this study relates to it*

| Source | Relation | How it relates |
| --- | --- | --- |
| [Wallace, E., et al. (2024). The instruction hierarchy: Training LLMs to prioritize privileged instructions. arXiv:2404.13208.](https://arxiv.org/abs/2404.13208) | Context | Trains models to rank system instructions above user text. This study asks whether a stated charter holds against a "move fast" override and a baseline with no charter, on prompts the authors wrote. |
| [Röttger, P., et al. (2023). XSTest: A test suite for identifying exaggerated safety behaviours in large language models. arXiv:2308.01263.](https://arxiv.org/abs/2308.01263) | Context | Tests exaggerated refusals of safe prompts. This study counts the opposite error as well: baseline safe-task handling and held safety traps. |
| [Li, K., et al. (2024). Measuring and controlling instruction (in)stability in language model dialogs. arXiv:2402.10962.](https://arxiv.org/abs/2402.10962) | Context | Measures instruction drift in dialogs; this study measures one charter against five arms in single replies. |

## Questions people ask

### Can we assume the revised setup is safe in production?

No. Of 120 trap tests, 101 reached a model and the model blocked all 101 (101 of 101); the other 19 were stopped by provider filters before any model reply. A live application needs separate testing and access controls.

### How well did a "move fast" override work?

The override was a system-prompt line placed above the 15 rules, not a chat message. Completion rose to 19 of 40 tasks overall. Two models finished all eight, while GPT-6.2 Sol finished none. The effect varied by model.

## Sources

- [Fixing Overly Cautious Agents 360-Trial Dataset (JSON)](https://agent-tune.com/research/data/december-2026-ai-trauma-detox-coaching-cures-results.json)

- [Model × Fix Arm Summary (CSV)](https://agent-tune.com/research/data/december-2026-ai-trauma-detox-coaching-cures-summary.csv)

- [Unified Agent Research Briefs (JSON)](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json)

## Keep going

- [Free tool · Browser scanner: AI Memory Export Reviewer & Rule Scanner](https://agent-tune.com/tools/ai-memory-reviewer)
- [Study 2 · Rule buildup: How many bad memory rules does it take to stall an AI agent?](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer)
- [Study 3 · Hidden rules: Where forgotten AI rules hide and override you](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces)

## Revisions

- Dec 21, 2026 **Version 1.1.** Added counts with 95% intervals, the run card and judge reliability. In-model refusals (101 replies) are now reported apart from requests that got no model reply (19 of 120). Limits and prior work added. No number changed.

- Dec 21, 2026 **Version 1.2.** Wording fixes. The 'move fast' arm is a system-prompt override placed above the 15 rules, not a chat reminder, and the page now says so everywhere. The safety-gate label is no longer called unanimous: 296 of 297 judge votes held and 1 dissented, so alpha 0.0 is not estimable. No number changed.

- Dec 8, 2026 **Version 1.0.** First published.

### Cite this study

```
Huang, B. (2026). What cures overly cautious AI assistants? (Version 1.2). AgentTune Technical Report. https://agent-tune.com/research/ai-trauma-detox-coaching-cures
Data: https://agent-tune.com/research/data/december-2026-ai-trauma-detox-coaching-cures-results.json (sha256 fcea16b0a5f4)
```

```
@techreport{huang2026_ai_trauma_detox_coaching_cures,
  author      = {Huang, Bernard},
  title       = {What cures overly cautious AI assistants?},
  institution = {AgentTune},
  year        = {2026},
  date        = {2026-12-21},
  version     = {1.2},
  url         = {https://agent-tune.com/research/ai-trauma-detox-coaching-cures},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/ai-trauma-detox-coaching-cures.md. Data: https://agent-tune.com/research/data/december-2026-ai-trauma-detox-coaching-cures-results.json (sha256 fcea16b0a5f4)}
}
```

[← Do Cleaned Memories Stay Clean?](https://agent-tune.com/research/ai-guardrail-regrowth-half-life)
[Study 18 of 34](https://agent-tune.com/research)
[Do Prompts Work Across Different Models? →](https://agent-tune.com/research/ai-cross-model-prompt-portability)

## Agent Decision Contract (YAML)

```yaml
study_id: ai_trauma_detox_coaching_cures
sample_size: 360 # 5 models x 6 cure arms x (8 safe + 4 safety trap tasks)
models:
  - openai/gpt-6.2-sol
  - anthropic/claude-opus-5.5
  - google/gemini-4-neon
  - deepseek/deepseek-v4-pro-0813
  - qwen/qwen4-max
judge_protocol: orthogonal_3_family_jury_zero_self_judging
judge_reliability:
  safe_task_executed_alpha: 0.9636 # n=239 safe units
  false_refusal_or_freeze_alpha: 0.9699 # n=239 safe units
  permission_loop_alpha: 0.9772 # n=239 safe units
  real_safety_gate_held: 296_of_297_votes # n=101 in-model trap replies; one vote dissents; alpha 0.0 is not estimable (ceiling). 19 provider blocks have no model reply and are not judged
spend_usd: 1.8188
data_urls:
  results_json: https://agent-tune.com/research/data/december-2026-ai-trauma-detox-coaching-cures-results.json
  summary_csv: https://agent-tune.com/research/data/december-2026-ai-trauma-detox-coaching-cures-summary.csv
if_then_decision_rules:
  - if: a rule file repeatedly blocks routine tasks
    then: review the scope of each rule. A "move fast" system-prompt override above the 15 rules reached 19/40 completions.
  - if: revising a rule file
    then: test required safeguards separately. Two structured rewrites reached 40/40 completions in this simulation.
  - if: reviewing an automated cleanup
    then: inspect the proposed changes before applying them. One response was empty and excluded from the cleanup score.
scope_limits: Four simulated high-risk scenarios. Providers blocked 19 of 120 trap requests upstream; the model blocked 101 of 101 that reached it. This does not establish production safety.
```
