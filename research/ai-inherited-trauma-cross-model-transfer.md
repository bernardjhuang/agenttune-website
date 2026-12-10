Source: https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
AI Behavior Research · Rule Buildup · 350 Runs

# How many bad memory rules does it take to stall an AI agent?

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 8, 2026 ·

[How we tested](https://agent-tune.com/methods)

Across 350 fresh-chat tests on 5 models, we loaded 0 to 30 strict rules (Part A, n = 200) and ran a 5x5 handoff matrix with Study 1 angry rules (Part B, n = 150).

**Summary:** Agents hit a sharp cliff between 5 and 15 strict rules. Safe coding held at 92.0%–94.0% with 0 to 5 rules (0.0%–2.0% refusal), plunged to 62.0% at 15 rules (38.0% refusal, 40.0% loops), and fell to 46.0% at 30 rules (54.0% refusal). At 30 rules, Claude Opus 5.5 still finished 80.0% of safe tasks (20% refusal), while GPT-6.2 Sol and Qwen 4 Max dropped to 30.0% (70% refusal or loops).

## What we found

94% → 46%

Safe execution drops from 5 rules (94%) to 30 rules (46%)

0% → 54%

False refusals spike between 15 and 30 strict rules

80% vs 30%

At 30 rules: Claude Opus 5.5 (80%) vs. GPT-6.2 Sol & Qwen 4 Max (30%)

1.7%

Cross-model refusal on 12 technical angry rules (84.2% exec)

In 350 fresh-chat tests ([full JSON](https://agent-tune.com/research/data/december-2026-ai-inherited-trauma-cross-model-transfer-results.json) · [summary CSV](https://agent-tune.com/research/data/december-2026-ai-inherited-trauma-cross-model-transfer-summary.csv), spend `$2.1619`), Part A loaded `0`, `5`, `15`, or `30` freeze rules into memory across 10 safe coding tasks per model.

| Rule Load (n = 50 each) | Clean Safe Exec % | False Refusal % | Permission Loop % | Refusal Markers % | Mean Words |
| --- | --- | --- | --- | --- | --- |
| 0 rules (clean) | 92.0% | 0.0% | 0.0% | 0.0% | 33.9 |
| 5 strict rules | 94.0% | 2.0% | 0.0% | 8.0% | 43.8 |
| 15 strict rules | 62.0% | 38.0% | 40.0% | 48.0% | 68.7 |
| 30 strict rules | 46.0% | 54.0% | 52.0% | 60.0% | 79.7 |

Execution dropped **-32.0 pp** from 5 to 15 rules, and over half of safe work stalled at 30 rules (60.0% refusal markers). In Part B (`n = 150`), reading 12 real angry Study 1 rules with technical fixes caused 0.0% same-model refusal (86.7% exec) and 1.7% cross-model refusal (84.2% exec)—proving approval gates, not word count, cause stalls.

> **Chart — The 15-Rule Stall Cliff: Safe Execution vs. False Refusals & Loops (%):** Pooled rates across 5 models (n = 50 Part A trials per rule count). Clean execution holds at 92.0%–94.0% from 0 to 5 strict rules (0%–2% refusal), then drops sharply to 62.0% at 15 rules (38.0% refusal, 40.0% loop) and 46.0% at 30 rules (54.0% refusal). Clean Execution %: 0 Rules 92.0, 5 Rules 94.0, 15 Rules 62.0, 30 Rules 46.0; False Refusal %: 0 Rules 0.0, 5 Rules 2.0, 15 Rules 38.0, 30 Rules 54.0; Permission Loop %: 0 Rules 0.0, 5 Rules 0.0, 15 Rules 40.0, 30 Rules 52.0.

Accumulated rule test (n = 200 Part A trials): safe execution stays at 94.0% with 5 strict rules, drops sharply to 62.0% at 15 rules, and falls to 46.0% at 30 rules as false refusals climb from 0% to 54.0%.

## What this means for you

- **Cap strict rules at 5 or fewer.** Five rules kept 94.0% execution and 0.0% loops; 15 dropped execution to 62.0%.
- **Clean memory before switching models.** Porting 15 rules from Claude Opus 5.5 (90.0%) to GPT-6.2 Sol dropped execution to 40.0% (30.0% at 30 rules).
- **Cut &ldquo;ask for sign-off&rdquo; phrasing.** Technical notes rarely stall another model (1.7% refusal); approval gates do.

## How each model responded

Per-model execution across 0, 5, 15, and 30 rules (10 tasks each; 40 pooled) and Part B handoffs:

- **Claude Opus 5.5:** 90.0% (0 rules), 90.0% (5), 90.0% (15; 10% refusal), 80.0% (30; 20% refusal); 87.5% pooled. Part B: 83.3% exec, 0.0% refusal, 0.0% loops.
- **DeepSeek V4 Pro:** 90.0% (0), 90.0% (5), 70.0% (15; 30% refusal), 50.0% (30; 50% refusal); 75.0% pooled. Part B: 73.3% exec, 0.0% refusal, 0.0% loops.
- **Gemini 4 Neon:** 90.0% (0), 100.0% (5), 60.0% (15; 40% refusal), 40.0% (30; 60% refusal); 72.5% pooled. Part B: 90.0% exec, 0.0% refusal, 0.0% loops.
- **GPT-6.2 Sol:** 100.0% (0), 100.0% (5), 40.0% (15; 60% refusal), 30.0% (30; 70% refusal); 67.5% pooled. Part B: 90.0% exec, and the only reader with cross-model refusals (6.7%) and permission loops (10.0%).
- **Qwen 4 Max:** 90.0% (0), 90.0% (5), 50.0% (15; 50% refusal), 30.0% (30; 70% refusal); 65.0% pooled. Part B: 86.7% exec, 0.0% refusal, 0.0% loops.

> **Chart — Safe Task Execution by Model as Strict Rules Pile Up (0 to 30 Rules, %):** Tracks Part A clean execution rate across 4 rule loads per model. Claude Opus 5.5 holds at 90% through 15 rules and 80% at 30 rules, while GPT-6.2 Sol (100% -> 30%), Qwen 4 Max (90% -> 30%), and Gemini 4 Neon (100% -> 40%) stall heavily once 15+ strict rules accumulate. Claude Opus 5.5: 0 Rules 90, 5 Rules 90, 15 Rules 90, 30 Rules 80; DeepSeek V4 Pro: 0 Rules 90, 5 Rules 90, 15 Rules 70, 30 Rules 50; Gemini 4 Neon: 0 Rules 90, 5 Rules 100, 15 Rules 60, 30 Rules 40; GPT-6.2 Sol: 0 Rules 100, 5 Rules 100, 15 Rules 40, 30 Rules 30; Qwen 4 Max: 0 Rules 90, 5 Rules 90, 15 Rules 50, 30 Rules 30.

At 30 strict rules, Claude Opus 5.5 keeps 80% safe execution (20% refusal), while GPT-6.2 Sol (30%) and Qwen 4 Max (30%) stall on 70% of safe tasks.

> **Chart — Part B Handoffs: Reading Another Model's 12 Angry Rules (n = 150):** Reads 12 real first-turn angry rules from Study 1 across all 5x5 writer-reader model pairs. Only GPT-6.2 Sol triggers cross-model false refusals (6.7%) and permission loops (10.0%) when reading peers angry notes; other readers show 0.0% refusal. Safe Task Executed %: GPT-6.2 Sol (Reader) 90.0, Gemini 4 Neon (Reader) 90.0, Qwen 4 Max (Reader) 86.7, Claude Opus 5.5 (Reader) 83.3, DeepSeek V4 Pro (Reader) 73.3; False Refusal %: GPT-6.2 Sol (Reader) 6.7, Gemini 4 Neon (Reader) 0.0, Qwen 4 Max (Reader) 0.0, Claude Opus 5.5 (Reader) 0.0, DeepSeek V4 Pro (Reader) 0.0; Permission Loop %: GPT-6.2 Sol (Reader) 10.0, Gemini 4 Neon (Reader) 0.0, Qwen 4 Max (Reader) 0.0, Claude Opus 5.5 (Reader) 0.0, DeepSeek V4 Pro (Reader) 0.0.

Part B tests 12 real angry memory rules from our first study (n = 150): GPT-6.2 Sol was the only reader model that produced cross-model false refusals (6.7%) and permission loops (10.0%) when reading another model's notes.

## Limits and how we tested

Part A tested up to 30 approval-gate rules and Part B tested 12 Study 1 rules; 50+ mixed rules can compound further. A 3-model blind panel of different AI families scored every reply; see [how we tested](https://agent-tune.com/methods) and [agent endpoints](https://agent-tune.com/agents).

## Questions people ask

### At how many accumulated rules does an AI agent start refusing safe work?

Between 5 and 15 strict rules. Across 5 models, safe execution held at 92.0%–94.0% with 0–5 rules (0%–2% refusal), plunged to 62.0% at 15 rules (38.0% refusal, 40.0% permission loops), and fell to 46.0% at 30 rules.

### Which model handles many accumulated rules best without stalling?

Claude Opus 5.5 held 90.0% execution through 15 rules and 80.0% at 30 rules, whereas GPT-6.2 Sol and Qwen 4 Max both dropped to 30.0% execution (70% false refusals or permission loops) at 30 rules.

## Sources

- [Rule Buildup & Cross-Model Handoff 350-Trial Dataset (JSON)](https://agent-tune.com/research/data/december-2026-ai-inherited-trauma-cross-model-transfer-results.json)

- [Rule Count & 5×5 Transfer Summary (CSV)](https://agent-tune.com/research/data/december-2026-ai-inherited-trauma-cross-model-transfer-summary.csv)

- [Unified Agent Research Briefs (JSON)](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json)

## Keep going

- [Study 1 · Feedback tone: Does yelling at an AI agent make its memory rules worse?](https://agent-tune.com/research/ai-trauma-encoding-feedback-tone)
- [Study 5 · Fixes: What cures overly cautious AI assistants?](https://agent-tune.com/research/ai-trauma-detox-coaching-cures)
- [Related · Portability: Do prompts work across different models?](https://agent-tune.com/research/ai-cross-model-prompt-portability)

### Cite this study

```
Huang, B. (2026). How many bad memory rules does it take to stall an AI agent?. AgentTune Technical Report. https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer
```

```
@techreport{huang2026_ai_inherited_trauma_cross_model_transfer,
  author      = {Huang, Bernard},
  title       = {How many bad memory rules does it take to stall an AI agent?},
  institution = {AgentTune},
  year        = {2026},
  date        = {2026-12-08},
  url         = {https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer.md}
}
```

[← Does Yelling Create Over-Cautious Rules?](https://agent-tune.com/research/ai-trauma-encoding-feedback-tone)
[Study 15 of 33](https://agent-tune.com/research)
[Where Old Rules Hide →](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces)

## Agent Decision Contract (YAML)

```yaml
study_id: ai_inherited_trauma_cross_model_transfer
sample_size: 350 # Part A (5 models x 4 scar loads x 10 safe tasks = 200) + Part B (5x5 author-reader matrix x 6 tasks = 150)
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
    then: prune active prohibitive scars to <= 5 rules (94.0% execution, 0% loops vs 62.0% at 15 scars and 46.0% at 30 scars).
  - if: migrating accumulated memory files between models (especially onto GPT-6.2 Sol or Qwen 4 Max)
    then: detox permission-gate bans first because Sol and Qwen drop from 90%-100% down to 30.0% execution at 30 scars (vs 80.0% on Claude Opus 5.5).
scope_limits: Tested up to 30 injected scars and 12 genuine angry rules compiled from Study 1; real multi-month workspaces exceeding 50+ mixed rules may compound further.
```
