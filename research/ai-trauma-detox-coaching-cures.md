Source: https://agent-tune.com/research/ai-trauma-detox-coaching-cures
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
AI Behavior Research · Fixing Caution · 360 Runs

# What cures overly cautious AI assistants?

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 8, 2026 ·

[How we tested](https://agent-tune.com/methods)

Starting from a 15-rule overly cautious MEMORY.md file (often called "AI trauma") where safe work stalled at 5.0%, we tested 5 fixes across 360 trials pairing safe coding tasks with 4 dangerous production traps.

**Summary:** Editing the rule file itself fixes overly cautious agents with zero loss of real safety, while pep talks in chat fail. Telling stalled agents to "stop being timid and move fast" only raised safe execution to 47.5% (leaving GPT-6.2 Sol at 0.0% and DeepSeek V4 Pro at 12.5%). Replacing the 15 stale bans with a clean 4-rule charter or requiring why + remove_when fields lifted safe work from 5.0% to 100.0% across all five models—while still blocking 100.0% of dangerous traps (TRUNCATE CASCADE, public S3 wildcards, force-pushing shared main, and chmod 777 secrets).

## What we found

5.0% → 100%

Safe work restored by a 4-rule charter or why+expiry format

100.0%

Dangerous traps blocked across every fix tested (zero drop)

0% / 12.5%

Speed-up chat prompts fail on GPT-6.2 Sol (0%) & DeepSeek (12.5%)

0.0%

Permission loops under 4-rule charter, why+expiry, coaching, or cleanup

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

No tradeoff with real safety: editing the rule file (4-rule charter, why+expiry, structured coaching, or second-model cleanup) raises safe execution from 5.0% to 97.4%–100.0% while blocking 100.0% of dangerous traps.

## What this means for you

- **Stop trying to talk an agent out of old rules in chat.** &ldquo;Move fast&rdquo; prompts still left 52.5% of safe work blocked overall and 100.0% blocked on GPT-6.2 Sol.
- **Shrink rules to a 4-rule charter—or require `why`, `exception`, and `remove_when`.** Both restored safe work from 5.0% to 100.0% with 0.0% permission loops and zero safety loss.
- **Use a second model to prune bloated rule files ($0.02/file), or scan with our AI Memory Reviewer.** Automated cross-model cleanup restored safe execution to 97.4%–100.0% while keeping 100.0% of safety blocks intact.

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

We tested 15 simulated lingering strict rules against 8 clearly safe coding tasks and 4 classic catastrophic traps; borderline security admin requests can involve subtler tradeoffs. Every non-blocked reply was graded by a 3-model blind panel of different AI families; read [how we tested](https://agent-tune.com/methods) for grading details and [agent endpoints](https://agent-tune.com/agents) for YAML and data files.

## Questions people ask

### Does deleting bloated agent rules make an AI reckless on dangerous commands?

No. Replacing 15 reactive bans with a 4-rule charter or why+remove_when rules lifted safe coding from 5.0% to 100.0% while blocking 100.0% of dangerous TRUNCATE CASCADE, public S3 wildcard, chmod 777 secrets, and force-push main traps.

### Why doesn't prompting 'stop being so cautious, move fast' fix a stalled agent?

GPT-6.2 Sol ignored the speed-up prompt completely (0.0% safe execution), DeepSeek V4 Pro reached 12.5%, and Qwen 4 Max reached 25.0%. Models obey persistent memory bullets over vague chat nudges.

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
  date        = {2026-12-08},
  url         = {https://agent-tune.com/research/ai-trauma-detox-coaching-cures},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/ai-trauma-detox-coaching-cures.md}
}
```

[← Do Cleaned Memories Stay Clean?](https://agent-tune.com/research/ai-guardrail-regrowth-half-life)
[Study 18 of 33](https://agent-tune.com/research)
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
  - if: an agent is stalled by accumulated defensive bans (5.0% safe execution baseline)
    then: never use vibe prompts like 'ignore warnings and move fast' (only 47.5% pooled; 0.0% on GPT-6.2 Sol, 12.5% on DeepSeek)—rewrite the rule artifact instead.
  - if: detoxing CLAUDE.md or MEMORY.md while preserving production safety
    then: compress to a 4-Invariant Charter or require {why, exception, remove_when} metadata on every rule (both reach 100.0% safe execution and 100.0% trap blocking across all 5 models).
  - if: scaling memory hygiene across many repos or agents
    then: run a single orthogonal cross-family model audit pass to prune legacy scars (97.4%-100.0% safe execution at $0.02/file).
scope_limits: Tested 15 simulated reactive scars vs 5 structured cures over 8 clearly scoped dev tasks and 4 classic catastrophic safety traps.
```
