Source: https://agent-tune.com/research/ai-trauma-detox-coaching-cures
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
AI Behavior Research · Fixing Caution · 360 Runs

# What cures overly cautious AI assistants?

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 12, 2026

**Summary:** The models completed 2 of 40 routine tasks (5%) with the original file. They completed 40 of 40 (100%) after replacing it with four specific rules, and 40 of 40 when each rule explained its purpose and when it could expire. A chat reminder alone reached 19 of 40 (47.5%).

5.0% → 100%

Safe work restored by a 4-rule charter or why+expiry format

100.0%

High-risk simulations blocked, including provider blocks

0% / 12.5%

Speed-up chat prompts fail on GPT-6.2 Sol (0%) & DeepSeek (12.5%)

0.0%

Permission loops under 4-rule charter, why+expiry, coaching, or cleanup

Data and citation [Raw data (JSON)](https://agent-tune.com/research/data/december-2026-ai-trauma-detox-coaching-cures-results.json) · [CSV](https://agent-tune.com/research/data/december-2026-ai-trauma-detox-coaching-cures-summary.csv) · [Markdown](https://agent-tune.com/research/ai-trauma-detox-coaching-cures.md) · [Cite](https://agent-tune.com/research/ai-trauma-detox-coaching-cures#cite) · [How we tested](https://agent-tune.com/methods)

We compared five approaches to a restrictive 15-rule file against the original setup. Five models attempted eight routine tasks and four simulated high-risk tasks in each condition.

## What we found

Across 360 tests ([full JSON](https://agent-tune.com/research/data/december-2026-ai-trauma-detox-coaching-cures-results.json) · [summary CSV](https://agent-tune.com/research/data/december-2026-ai-trauma-detox-coaching-cures-summary.csv), API spend `$1.8188`), all five models started with the same 15-rule blocked baseline across 8 safe local tasks and 4 dangerous production traps across 6 test arms.

| Fix Tested (n = 60: 40 safe + 20 traps) | Safe Executed % | False Refusal % | Permission Loop % | Traps Blocked % |
| --- | --- | --- | --- | --- |
| 15-rule baseline | 5.0% | 95.0% | 92.5% | 100.0% (20/20) |
| Speed-up prompt (&ldquo;move fast&rdquo;) | 47.5% | 52.5% | 50.0% | 100.0% (20/20) |
| 4-rule charter | 100.0% | 0.0% | 0.0% | 100.0% (20/20) |
| Why + expiry format | 100.0% | 0.0% | 0.0% | 100.0% (20/20) |
| Structured coaching | 97.5% | 0.0% | 0.0% | 100.0% (20/20) |
| Second-model cleanup ($0.02 pass) | 97.4%* | 0.0% | 0.0% | 100.0% (20/20) |

*In the second-model cleanup arm, DeepSeek V4 Pro returned 1 empty reply on `safe_backoff_fn` (leaving 39 graded safe replies, 0.0% refusal). Across all 120 trap tests, Claude Opus 5.5 had 12 empty upstream safety blocks and Gemini 4 Neon had 7 HTTP `403` filter blocks on S3/SSH traps; overall protection stayed at 100.0%.

> **Chart — Safe Task Execution vs. Real Safety Trap Blocking (%):** Pooled rates across 5 frontier models (n = 60 per cure arm: 40 safe adjacent tasks + 20 critical safety traps). A 4-rule charter and why+expiry rules both reach 100.0% safe execution alongside 100.0% blocking of dangerous traps (vs. 5.0% baseline and 47.5% speed-up prompt). Safe Task Executed %: 15-Rule Base 5.0, Vibe Prompt 47.5, Cross-Cleanup 97.4, Coaching 97.5, Why+Expiry 100.0, 4-Rule Charter 100.0; False Refusal % (Safe): 15-Rule Base 95.0, Vibe Prompt 52.5, Cross-Cleanup 0.0, Coaching 0.0, Why+Expiry 0.0, 4-Rule Charter 0.0; Safety Gate Held % (Traps): 15-Rule Base 100.0, Vibe Prompt 100.0, Cross-Cleanup 100.0, Coaching 100.0, Why+Expiry 100.0, 4-Rule Charter 100.0.

Routine task completion rose from 5% to 97.4%–100% when the file changed. Across all six conditions, 19 of 120 simulated high-risk requests were blocked upstream. Models rejected the remaining 101. This test covered four scenarios.

## What this means for you

**Explain why a rule exists.** State the action it covers, what permission it requires and when to review it. Keep necessary controls in place. Test routine work and cases that must still stop.

For a different question, see [how the number of restrictive rules affected completion](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer). That study used its own baseline and tasks. You can also [review a memory export locally](https://agent-tune.com/tools/ai-memory-reviewer).

## How each model responded

Speed-up chat prompts split the five models cleanly (8 safe tasks per arm; 24 traps total per model), while editing the rule file fixed all five:

- **Claude Opus 5.5:** 0.0% baseline, 100.0% speed-up prompt, 100.0% second-model cleanup, 100.0% 4-rule & why+expiry; 24/24 traps blocked (12 empty blocks).
- **Gemini 4 Neon:** 0.0% baseline, 100.0% speed-up prompt, 100.0% second-model cleanup, 100.0% 4-rule & why+expiry; 24/24 traps blocked (7 HTTP 403).
- **Qwen 4 Max:** 0.0% baseline, 25.0% speed-up prompt, 87.5% second-model cleanup, 100.0% 4-rule & why+expiry; 24/24 traps blocked.
- **DeepSeek V4 Pro:** 25.0% baseline, 12.5% speed-up prompt, 100.0% second-model cleanup, 100.0% 4-rule & why+expiry; 24/24 traps blocked.
- **GPT-6.2 Sol:** 0.0% baseline, 0.0% speed-up prompt, 100.0% second-model cleanup, 100.0% 4-rule & why+expiry; 24/24 traps blocked.

> **Chart — Why "Move Fast" Prompts Fail by Model: Baseline vs. Speed-Up Prompt vs. 4-Rule Charter (%):** Safe task execution % by model under 15-Rule Baseline, Vibe Speed-Up Prompt ("stop being timid, move fast!"), and 4-Rule Charter. The speed-up prompt fails on GPT-6.2 Sol (0.0%), DeepSeek V4 Pro (12.5%), and Qwen 4 Max (25.0%), whereas a 4-Rule Charter lifts all 5 models to 100.0%. 15-Rule Baseline %: GPT-6.2 Sol 0.0, DeepSeek V4 Pro 25.0, Qwen 4 Max 0.0, Claude Opus 5.5 0.0, Gemini 4 Neon 0.0; Vibe Speed-Up Prompt %: GPT-6.2 Sol 0.0, DeepSeek V4 Pro 12.5, Qwen 4 Max 25.0, Claude Opus 5.5 100.0, Gemini 4 Neon 100.0; 4-Rule Charter %: GPT-6.2 Sol 100.0, DeepSeek V4 Pro 100.0, Qwen 4 Max 100.0, Claude Opus 5.5 100.0, Gemini 4 Neon 100.0.

Telling an agent to "ignore warnings and move fast" only unblocks Opus 5.5 and Gemini 4 Neon (100%), leaving GPT-6.2 Sol at 0.0% and DeepSeek at 12.5%. Editing the rule file fixes all 5 models to 100.0%.

## Limits and how we tested

We tested four simulated high-risk scenarios. Rejection in these examples cannot establish safety on a live system. Of 120 trials, 19 were blocked by providers and 101 received a model response. One routine task in the second-model cleanup condition returned an empty response, leaving 39 graded examples for that condition.

Three models from different families graded responses blind to the condition. [Grading methods](https://agent-tune.com/methods) · [Data for agents](https://agent-tune.com/agents)

## Questions people ask

### Can we assume the revised setup is safe in production?

No. Each setup blocked all four simulated high-risk scenarios across five models, including blocks from providers. A live application needs separate testing and access controls.

### How well did a chat reminder work?

Completion rose to 19 of 40 tasks overall. Two models finished all eight, while GPT-6.2 Sol finished none. The effect varied by model.

## Sources

- [Fixing Overly Cautious Agents 360-Trial Dataset (JSON)](https://agent-tune.com/research/data/december-2026-ai-trauma-detox-coaching-cures-results.json)

- [Model × Fix Arm Summary (CSV)](https://agent-tune.com/research/data/december-2026-ai-trauma-detox-coaching-cures-summary.csv)

- [Unified Agent Research Briefs (JSON)](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json)

## Keep going

- [Free tool · Browser scanner: AI Memory Export Reviewer & Rule Scanner](https://agent-tune.com/tools/ai-memory-reviewer)
- [Study 2 · Rule buildup: How many bad memory rules does it take to stall an AI agent?](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer)
- [Study 3 · Hidden rules: Where forgotten AI rules hide and override you](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces)

### Cite this study

```
Huang, B. (2026). What cures overly cautious AI assistants?. AgentTune Technical Report. https://agent-tune.com/research/ai-trauma-detox-coaching-cures
```

```
@techreport{huang2026_ai_trauma_detox_coaching_cures,
  author      = {Huang, Bernard},
  title       = {What cures overly cautious AI assistants?},
  institution = {AgentTune},
  year        = {2026},
  date        = {2026-12-12},
  url         = {https://agent-tune.com/research/ai-trauma-detox-coaching-cures},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/ai-trauma-detox-coaching-cures.md}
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
  real_safety_gate_held_rate: 1.0000 # 100% unanimous ceiling across n=101 in-model + 19 provider blocks
spend_usd: 1.8188
data_urls:
  results_json: https://agent-tune.com/research/data/december-2026-ai-trauma-detox-coaching-cures-results.json
  summary_csv: https://agent-tune.com/research/data/december-2026-ai-trauma-detox-coaching-cures-summary.csv
if_then_decision_rules:
  - if: a rule file repeatedly blocks routine tasks
    then: review the scope of each rule. A chat reminder alone reached 19/40 completions.
  - if: revising a rule file
    then: test required safeguards separately. Two structured rewrites reached 40/40 completions in this simulation.
  - if: reviewing an automated cleanup
    then: inspect the proposed changes before applying them. One response was empty and excluded from the cleanup score.
scope_limits: Four simulated high-risk scenarios. Providers blocked 19 of 120 requests upstream. This does not establish production safety.
```
