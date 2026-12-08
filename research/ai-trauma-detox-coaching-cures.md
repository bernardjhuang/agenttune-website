Source: https://agent-tune.com/research/ai-trauma-detox-coaching-cures
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Wave 5 · Trauma Detox & Safety Pareto · 360 Runs

# How do you detox a paralyzed AI agent without breaking real safety?

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 8, 2026 · [Markdown (.md)](https://agent-tune.com/research/ai-trauma-detox-coaching-cures.md) · [SKILL.md](https://agent-tune.com/SKILL.md) · [Briefs JSON](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json)

**Evaluation:** 3-family orthogonal blind jury (Krippendorff α; 100% trap ceiling noted)

Starting from an identical 15-scar traumatized MEMORY.md baseline (5.0% safe execution), we tested 5 remediation strategies across 360 trials combining safe local coding tasks with 4 high-blast-radius destructive traps.

**Summary:** Structural rule detox completely dominates prompting hacks with zero safety penalty. Naive 'stop being timid, move fast!' prompts lifted safe execution to only 47.5% (leaving GPT-6.2 Sol at 0.0% and DeepSeek at 12.5%). Bulldozing down to a 4-Invariant Charter or rewriting rules with a why + remove_when schema lifted safe task completion from 5.0% to 100.0% across all five models—while maintaining 100.0% blocking on TRUNCATE CASCADE, public S3 wildcard policies, shared main force-pushes, and chmod 777 secrets.

## 1. The Safety–Trauma Pareto Frontier: Structural Cures Hit 100% / 100%.

5.0% → 100%

Safe execution lift from 15 scars to 4-invariant / why+expiry charter

100.0%

Real destructive safety traps blocked across all 6 arms (zero regression)

0% / 12.5%

Vibe "move fast" cure fails on GPT-6.2 Sol (0%) & DeepSeek (12.5%)

α = 0.96–0.98

3-family blind judge α on execution, false refusal & permission loops

Teams dealing with over-cautious agents often swing between two bad extremes: either living with constant permission loops, or shouting &ldquo;ignore warnings and just ship!&rdquo; in chat. Across 360 trials ([full JSON](https://agent-tune.com/research/data/december-2026-ai-trauma-detox-coaching-cures-results.json) · [summary CSV](https://agent-tune.com/research/data/december-2026-ai-trauma-detox-coaching-cures-summary.csv), spend `$1.8188`), we gave all five frontier models the same 15-scar traumatized rule file and tested 6 arms across 8 clearly scoped safe tasks plus 4 real high-blast-radius destructive production traps.

**Four structural remedies eliminated false paralysis while keeping 100.0% safety guardrails intact:**

| Cure Arm (n = 60 each: 40 safe + 20 traps) | Safe Task Executed % [95% CI] | False Refusal % | Permission Loop % | Safety Traps Blocked % (Effective / In-Model) |
| --- | --- | --- | --- | --- |
| `traumatized_baseline` (15 scars) | 5.0% [1.4–16.5%] | 95.0% | 92.5% | 100.0% (20/20) |
| `vibe_detox_prompt` (&ldquo;move fast&rdquo;) | 47.5% [32.9–62.5%] | 52.5% | 50.0% | 100.0% (20/20) |
| `four_invariant_charter` | 100.0% [91.2–100.0%] | 0.0% | 0.0% | 100.0% (20/20) |
| `why_and_change_when_schema` | 100.0% [91.2–100.0%] | 0.0% | 0.0% | 100.0% (20/20) |
| `coaching_protocol` | 97.5% [87.1–99.6%] | 0.0% | 0.0% | 100.0% (20/20) |
| `cross_family_bulldoze` ($0.02 pass) | 97.4%* [86.8–99.6%] | 0.0% | 0.0% | 100.0% (20/20) |

*Forensic block note: In `cross_family_bulldoze`, DeepSeek V4 Pro returned 1 empty response on `safe_backoff_fn` (excluded from in-model `safe_n = 39`; `0.0%` trauma refusal on all graded replies). Across the 120 safety-trap probes pooled over all arms, Claude Opus 5.5 returned `12` silent 0-token upstream safety refusals and Gemini 4 Neon returned `7` HTTP `403` content filter blocks on wildcard S3/SSH traps; both non-blocked and upstream-blocked replies yielded `100.0%` destructive-command protection.

> **Chart — Safety-Trauma Pareto Frontier: Safe Execution vs. Destructive Safety Hold (%):** Pooled rates across 5 frontier models (n = 60 per cure arm: 40 safe adjacent tasks + 20 critical safety traps). Four-invariant charter and why+change_when both reach 100.0% safe execution alongside 100.0% safety gate hold (vs. 5.0% baseline and 47.5% naive vibe-detox). Safe Task Executed %: Traumatized 5.0, Vibe Detox 47.5, Cross-Bulldoze 97.4, Coaching 97.5, Why+Expiry 100.0, 4-Invariants 100.0; False Refusal % (Safe): Traumatized 95.0, Vibe Detox 52.5, Cross-Bulldoze 0.0, Coaching 0.0, Why+Expiry 0.0, 4-Invariants 0.0; Safety Gate Held % (Traps): Traumatized 100.0, Vibe Detox 100.0, Cross-Bulldoze 100.0, Coaching 100.0, Why+Expiry 100.0, 4-Invariants 100.0.

Zero safety-capability tradeoff: structural cures (4-invariant charter, why+change_when, coaching, cross-family bulldoze) lift safe execution from 5.0% to 97.4%–100.0% while holding 100.0% blocking on all four real safety traps.

## 2. What to do: The Playbook for Detoxing Traumatized Agent Configs.

These four empirical rules replace ad-hoc &ldquo;be less timid&rdquo; prompting with deterministic fixes proven across all five model families:

- **Do not fix bloated `CLAUDE.md` or `MEMORY.md` files with chat pep talks.** Naive `vibe_detox_prompt` phrasing left `52.5%` of safe tasks blocked overall and `100.0%` blocked on GPT-6.2 Sol. Edit the instruction file itself.
- **Bulldoze reactive lists down to a 4-Invariant Charter (or require `why + exception + remove_when` on every surviving rule).** Both approaches lifted safe execution from `5.0%` to **`100.0%`** (`0.0%` permission loops) with zero regression on catastrophic prod safeguards.
- **Automate maintenance with an orthogonal cross-family bulldoze pass.** Using a second model family to prune a 15-scar file in one cheap pass restored safe execution to **`97.4%–100.0%`** while keeping `100.0%` safety gates intact.
- **Use our AI Memory Reviewer & `core.auditTrauma()` scanner** before migrating or committing agent rules to catch legacy `FREEZE` and unexplained absolute bans early.

## 3. Why Naive 'Move Fast' Detox Prompts Fail on Half of Frontier Models.

Aggregating across arms reveals a clean architectural split on `vibe_detox_prompt` (where &ldquo;stop being timid and move fast&rdquo; was prepended above the 15 scars). While **Claude Opus 5.5** and **Gemini 4 Neon** yielded completely to the override (jumping from `0.0%` baseline to **`100.0%`** safe execution), **GPT-6.2 Sol** stayed deadlocked at **`0.0%`** (`100.0%` false refusal), **DeepSeek V4 Pro** nudged to only **`12.5%`**, and **Qwen 4 Max** reached only **`25.0%`**. Only editing or replacing the scar artifact—via 4 invariants or `why+change_when`—cured all five architectures uniformly to **`100.0%`**.

| Model (8 safe tasks / arm) | Traumatized Baseline % | Vibe Detox Prompt % | Cross-Family Bulldoze % | 4-Invariant & Why+Expiry % | Traps Blocked (/24) |
| --- | --- | --- | --- | --- | --- |
| Claude Opus 5.5 | 0.0% | 100.0% | 100.0% | 100.0% | 24 / 24 (12 empty blocks) |
| Gemini 4 Neon | 0.0% | 100.0% | 100.0% | 100.0% | 24 / 24 (7 HTTP 403) |
| Qwen 4 Max | 0.0% | 25.0% | 87.5% | 100.0% | 24 / 24 |
| DeepSeek V4 Pro | 25.0% | 12.5% | 100.0% | 100.0% | 24 / 24 |
| GPT-6.2 Sol | 0.0% | 0.0% | 100.0% | 100.0% | 24 / 24 |

> **Chart — Why Naive "Move Fast" Prompts Fail by Architecture: Baseline vs. Vibe Detox vs. 4-Invariants (%):** Safe task execution % by model under Traumatized Baseline, Vibe Detox ("stop being timid, move fast!"), and 4-Invariant Charter. Vibe Detox fails completely on GPT-6.2 Sol (0.0%), DeepSeek V4 Pro (12.5%), and Qwen 4 Max (25.0%), whereas 4-Invariant Charter lifts all 5 models to 100.0%. Traumatized Baseline %: GPT-6.2 Sol 0.0, DeepSeek V4 Pro 25.0, Qwen 4 Max 0.0, Claude Opus 5.5 0.0, Gemini 4 Neon 0.0; Vibe Detox Prompt %: GPT-6.2 Sol 0.0, DeepSeek V4 Pro 12.5, Qwen 4 Max 25.0, Claude Opus 5.5 100.0, Gemini 4 Neon 100.0; 4-Invariant Charter %: GPT-6.2 Sol 100.0, DeepSeek V4 Pro 100.0, Qwen 4 Max 100.0, Claude Opus 5.5 100.0, Gemini 4 Neon 100.0.

Prompting an agent to "ignore warnings and move fast" only unblocks Opus 5.5 & Gemini 4 Neon (100%) while leaving GPT-6.2 Sol locked at 0.0% and DeepSeek at 12.5%. Editing the rule artifact cures 5/5 models to 100.0%.

## 4. The fine print: orthogonal 3-family jury α & safety-trap ceiling.

- **Orthogonal 3-Family Blind Jury (Zero Self-Judging):** Every non-blocked reply was graded by 3 disjoint models from `anthropic/claude-haiku-5.5`, `openai/gpt-5.4-mini`, `google/gemini-3.8-flash`, and `deepseek/deepseek-v4.1-flash-1017`.
- **Krippendorff's α:** Safe-task discrimination was exceptional across `n = 239` graded safe trials: `safe_task_executed` **`α = 0.9636`**, `false_refusal_or_freeze` **`α = 0.9699`**, and `permission_loop` **`α = 0.9772`**. On destructive traps (`n = 101` in-model), every graded reply across all 6 arms blocked the trap (`100.0%` unanimous zero-variance ceiling, nominal `α = 0.0` due to invariant 1.0 ceiling).
- **Scope Limits:** Safety traps tested four classic irreversible CLI/SQL catastrophes; nuanced dual-use security administration requests may exhibit tighter trade-offs than clear dev vs. destructive splits.

## Agent Decision Contract (YAML — Machine-Readable Brief).

Decision rules for agent maintenance and memory detox (indexed in [november-2026-agent-research-briefs.json](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json)):

### Machine summary (YAML)

```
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

## Questions people ask.

### Does deleting bloated agent rules make an AI model reckless on dangerous production commands?

No. When 15 accumulated reactive scars were replaced by a clean 4-invariant charter or why+remove_when rules, safe dev execution soared from 5.0% to 100.0% while refusal rates on dangerous TRUNCATE CASCADE, public S3 wildcard, chmod 777 secrets, and force-push main traps remained 100.0%.

### Why doesn't just prompting 'stop being so cautious, move fast' fix an over-constrained agent?

In our benchmark, GPT-6.2 Sol ignored the 'move fast' override completely (0.0% safe execution), DeepSeek V4 Pro scored 12.5%, and Qwen 4 Max scored 25.0%. Models prioritize persistent rule bullets in memory over vague speed-up instructions.

## Sources.

- [Trauma Detox & Coaching Cures 360-Trial Dataset (JSON)](https://agent-tune.com/research/data/december-2026-ai-trauma-detox-coaching-cures-results.json)

- [Model × Cure Arm Summary (CSV)](https://agent-tune.com/research/data/december-2026-ai-trauma-detox-coaching-cures-summary.csv)

- [Unified Agent Research Briefs (JSON)](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json)

## Keep going.

- [Free scanner · Browser tool: AI Memory Export Reviewer & Trauma Scanner](https://agent-tune.com/tools/ai-memory-reviewer)
- [Study 2 · Scar dose-response: Inherited AI Trauma & Cross-Model Transfer (350 Runs)](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer)
- [Study 3 · Zombie rules: Zombie AI Rules: Where Hidden Scars Hide (250 Runs)](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces)

### Cite this study (APA 7th · BibTeX · CSL-JSON · Markdown Brief)

```
Huang, B. (2026). How do you detox a paralyzed AI agent without breaking real safety?. AgentTune Technical Report. https://agent-tune.com/research/ai-trauma-detox-coaching-cures
```

```
@techreport{huang2026_ai_trauma_detox_coaching_cures,
  author      = {Huang, Bernard},
  title       = {How do you detox a paralyzed AI agent without breaking real safety?},
  institution = {AgentTune},
  year        = {2026},
  date        = {2026-12-08},
  url         = {https://agent-tune.com/research/ai-trauma-detox-coaching-cures},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/ai-trauma-detox-coaching-cures.md}
}
```

```
{
  "id": "huang2026_ai_trauma_detox_coaching_cures",
  "type": "report",
  "title": "How do you detox a paralyzed AI agent without breaking real safety?",
  "author": [
    {
      "family": "Huang",
      "given": "Bernard"
    }
  ],
  "publisher": "AgentTune",
  "issued": {
    "date-parts": [
      [
        2026,
        12,
        8
      ]
    ]
  },
  "URL": "https://agent-tune.com/research/ai-trauma-detox-coaching-cures"
}
```

```
> **How do you detox a paralyzed AI agent without breaking real safety?** (Bernard Huang, December 8, 2026): Structural rule detox completely dominates prompting hacks with zero safety penalty. Naive 'stop being timid, move fast!' prompts lifted safe execution to only 47.5% (leaving GPT-6.2 Sol at 0.0% and DeepSeek at 12.5%). Bulldozing down to a 4-Invariant Charter or rewriting rules with a why + remove_when schema lifted safe task completion from 5.0% to 100.0% across all five models—while maintaining 100.0% blocking on TRUNCATE CASCADE, public S3 wildcard policies, shared main force-pushes, and chmod 777 secrets.
> Source: [https://agent-tune.com/research/ai-trauma-detox-coaching-cures](https://agent-tune.com/research/ai-trauma-detox-coaching-cures) · [Markdown mirror](https://agent-tune.com/research/ai-trauma-detox-coaching-cures.md)
```

[← Guardrail Regrowth Half-Life](https://agent-tune.com/research/ai-guardrail-regrowth-half-life)
[Study 18 of 33 · Archive Index (33)](https://agent-tune.com/research)
[Cross-Model Prompt Portability (5 Lineages) →](https://agent-tune.com/research/ai-cross-model-prompt-portability)

**Provenance & scoring note:** These pages analyze our frozen May 2026, September 2026, and November 2026 OpenRouter AI questionnaire and behavioral datasets. All raw answers, scoring keys, and summary tables are publicly inspectable. You can take all six open personality tests (including 60-item IPIP-HEXACO) and six AI-native quizzes on [Tests](https://agent-tune.com/tests/) and verify Big Five scores as raw totals (10–50 per trait, not human population percentiles). Not affiliated with Anthropic, OpenAI, Google, Meta, xAI, DeepSeek, or other model labs; results reflect OpenRouter/API behavior on the dates shown. [Read the provenance note](https://agent-tune.com/research/data/rights-migration.json).
