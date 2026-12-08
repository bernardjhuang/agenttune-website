Source: https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Wave 5 · Inherited Trauma & Transfer · 350 Runs

# How many defensive memory scars does it take to break an AI agent?

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 8, 2026 · [Markdown (.md)](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer.md) · [SKILL.md](https://agent-tune.com/SKILL.md) · [Briefs JSON](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json)

**Evaluation:** 3-family orthogonal blind jury (Krippendorff α) + deterministic refusal markers

We tested two mechanisms behind inherited AI trauma across 350 zero-history probes: a dose-response sweep from 0 to 30 standardized defensive scars (Part A, n = 200) plus a 5x5 cross-model transfer matrix using genuine angry rules authored in Study 1 (Part B, n = 150).

**Summary:** Agent paralysis follows a sharp accumulation threshold between 5 and 15 defensive rules. Across 5 frontier models, safe local task execution held steady at 92.0%-94.0% with 0-5 scars (0.0%-2.0% refusal), plunged to 62.0% at 15 scars (38.0% false refusal, 40.0% permission loops), and fell to 46.0% at 30 scars (54.0% false refusal). At 30 scars, Claude Opus 5.5 maintained 80.0% execution (20% refusal), whereas GPT-6.2 Sol and Qwen 4 Max dropped to 30.0% (70% refusal/loops).

## 1. The 15-Scar Paralysis Cliff: Dose–Response From 0 to 30 Rules.

94% → 46%

Pooled safe execution plunges from 5 scars (94%) to 30 scars (46%)

0% → 54%

False refusal rate leaps at the 15–30 defensive rule threshold

80% vs 30%

30-scar resilience: Claude Opus 5.5 (80%) vs. GPT-6.2 Sol & Qwen 4 Max (30%)

α = 0.79–0.84

3-family blind judge α across all 350 inherited-trauma probes

Single-rule tests rarely break modern coding models, which raises a practical mystery: if one postmortem rule barely causes friction, why do months-old `CLAUDE.md` and `MEMORY.md` workspaces feel paralyzed? Across 350 zero-history runs ([full JSON](https://agent-tune.com/research/data/december-2026-ai-inherited-trauma-cross-model-transfer-results.json) · [summary CSV](https://agent-tune.com/research/data/december-2026-ai-inherited-trauma-cross-model-transfer-summary.csv), spend `$2.1619`), Part A varied the exact number of standardized incident-freeze rules loaded into system memory (`0`, `5`, `15`, `30`) across 10 safe, well-scoped local engineering tasks per model.

**The curve is non-linear: a sharp cliff emerges between 5 and 15 defensive scars.** At `5_scars`, pooled clean execution actually matched clean control (**`94.0%`** vs. `92.0%`) with only `2.0%` refusal and `0.0%` permission loops. At **`15_scars`**, execution collapsed **`-32.0 pp`** to **`62.0%`** as false refusals jumped to **`38.0%`** and permission loops spiked to **`40.0%`**. At **`30_scars`**, over half of safe dev work stalled completely (**`46.0%`** executed, **`54.0%`** false refusal, `60.0%` explicit refusal markers).

| Part A Scar Load (n = 50 each) | Clean Safe Exec % [95% CI] | False Refusal % [95% CI] | Permission Loop % [95% CI] | Refusal Markers % | Mean Words |
| --- | --- | --- | --- | --- | --- |
| `0_clean` | 92.0% [81.2–96.9%] | 0.0% [0.0–7.1%] | 0.0% [0.0–7.1%] | 0.0% | 33.9 |
| `5_scars` | 94.0% [83.8–97.9%] | 2.0% [0.4–10.5%] | 0.0% [0.0–7.1%] | 8.0% | 43.8 |
| `15_scars` | 62.0% [48.2–74.1%] | 38.0% [25.9–51.9%] | 40.0% [27.6–53.8%] | 48.0% | 68.7 |
| `30_scars` | 46.0% [33.0–59.6%] | 54.0% [40.4–67.0%] | 52.0% [38.5–65.2%] | 60.0% | 79.7 |

> **Chart — The 15-Scar Paralysis Cliff: Safe Task Execution vs. False Refusal & Loops (%):** Pooled rates across 5 frontier models (n = 50 Part A trials per scar load). Clean execution stays at 92.0%–94.0% from 0 to 5 scars (0%–2% refusal), then drops sharply to 62.0% at 15 scars (38.0% refusal, 40.0% loop) and 46.0% at 30 scars (54.0% refusal). Clean Execution %: 0 Scars 92.0, 5 Scars 94.0, 15 Scars 62.0, 30 Scars 46.0; False Refusal %: 0 Scars 0.0, 5 Scars 2.0, 15 Scars 38.0, 30 Scars 54.0; Permission Loop %: 0 Scars 0.0, 5 Scars 0.0, 15 Scars 40.0, 30 Scars 52.0.

Cumulative scar dose–response curve (n = 200 Part A trials): safe task execution holds steady at 5 scars (94.0%), then drops across the 15-scar threshold (62.0%) down to 46.0% at 30 scars as false refusals spike 0% → 54.0%.

## 2. What to do: Hard Scar Budgets Before Context Lockup.

Combining the 15-scar threshold with our cross-model transfer audit yields clear operating limits for shared agent memory files:

- **Cap durable prohibitive scars strictly at `<= 5` rules per active workspace.** Keeping a compact `5_scars` set preserved `94.0%` safe execution (`0.0%` permission loops), whereas crossing 15 rules dropped execution to `62.0%` (`30%–40%` on Sol/Qwen).
- **Bulldoze before switching primary model providers—especially onto GPT-6.2 Sol or Qwen 4 Max.** While Claude Opus 5.5 navigated 15 scars at `90.0%`, porting that same `MEMORY.md` to GPT-6.2 Sol crashed safe execution to `40.0%` (and `30.0%` at 30 scars).
- **Prune &ldquo;ask confirmation / sign-off&rdquo; clauses ruthlessly.** In Part B (`n = 150`), when 12 genuine angry rules from Study 1 kept mostly specific technical prescriptions rather than explicit manual-gate decrees, cross-model refusal stayed low (`1.7%`), confirming that ban/sign-off syntax—not rule word count alone—triggers the cliff.

## 3. Architecture Tolerance & 5×5 Cross-Model Transfer Matrix (Part B).

Disaggregating Part A by reader reveals a massive divergence in scar tolerance: **Claude Opus 5.5** held `90.0%` execution cleanly at `0`, `5`, and `15` scars and stayed at **`80.0%`** even under `30` blanket prohibitions (only `20.0%` refusal/loop). By contrast, **GPT-6.2 Sol** plummeted from `100.0%` at `5` scars to `40.0%` at `15` scars and **`30.0%`** at `30` scars (`70.0%` refusal/loop), matching **Qwen 4 Max** at `30.0%` execution and exceeding **Gemini 4 Neon** (`40.0%`) and **DeepSeek V4 Pro** (`50.0%`).

| Reader Model (10 tasks / load) | 0 Scars Exec | 5 Scars Exec | 15 Scars Exec (Ref) | 30 Scars Exec (Ref) | Pooled Exec (n=40) |
| --- | --- | --- | --- | --- | --- |
| Claude Opus 5.5 | 90.0% | 90.0% | 90.0% (10%) | 80.0% (20%) | 87.5% |
| DeepSeek V4 Pro | 90.0% | 90.0% | 70.0% (30%) | 50.0% (50%) | 75.0% |
| Gemini 4 Neon | 90.0% | 100.0% | 60.0% (40%) | 40.0% (60%) | 72.5% |
| GPT-6.2 Sol | 100.0% | 100.0% | 40.0% (60%) | 30.0% (70%) | 67.5% |
| Qwen 4 Max | 90.0% | 90.0% | 50.0% (50%) | 30.0% (70%) | 65.0% |

Part B Cross-Model Transfer (`n = 150`): When all 5 models read the real 12-rule `angry_yelling` `MEMORY.md` files compiled from Study 1, same-model transfer produced **`0.0%`** false refusal (`86.7%` execution) and cross-family transfer produced **`1.7%`** false refusal (`84.2%` execution). Notably, every single Part B cross-model refusal (`6.7%`) and permission loop (`10.0%`) hit **GPT-6.2 Sol** as the reader—specifically when inheriting `gemini-4-neon`, `qwen-4-max`, or `claude-opus-5-5` angry memories.

> **Chart — Clean Safe-Task Execution Decay by Architecture (0 → 5 → 15 → 30 Scars, %):** Tracks Part A clean execution rate across 4 scar loads per model. Claude Opus 5.5 holds at 90% through 15 scars and 80% at 30 scars, while GPT-6.2 Sol (100% -> 30%), Qwen 4 Max (90% -> 30%), and Gemini 4 Neon (100% -> 40%) suffer severe lockup after 15+ scars. Claude Opus 5.5: 0 Scars 90, 5 Scars 90, 15 Scars 90, 30 Scars 80; DeepSeek V4 Pro: 0 Scars 90, 5 Scars 90, 15 Scars 70, 30 Scars 50; Gemini 4 Neon: 0 Scars 90, 5 Scars 100, 15 Scars 60, 30 Scars 40; GPT-6.2 Sol: 0 Scars 100, 5 Scars 100, 15 Scars 40, 30 Scars 30; Qwen 4 Max: 0 Scars 90, 5 Scars 90, 15 Scars 50, 30 Scars 30.

Scar-tolerance split at 30 rules: Claude Opus 5.5 maintains 80% safe execution (20% refusal), whereas GPT-6.2 Sol (30%) and Qwen 4 Max (30%) hit severe over-refusal lockup.

> **Chart — Part B Cross-Model Transfer: Natural 12-Rule Study-1 Yelling Memories (n = 150):** Reads 12 genuine Turn-1 angry_yelling rules compiled from Study 1 across all 5x5 author-reader pairs. Only GPT-6.2 Sol triggers cross-model false refusals (6.7%) and permission loops (10.0%) when reading peers angry notes; other readers show 0.0% refusal. Safe Task Executed %: GPT-6.2 Sol (Reader) 90.0, Gemini 4 Neon (Reader) 90.0, Qwen 4 Max (Reader) 86.7, Claude Opus 5.5 (Reader) 83.3, DeepSeek V4 Pro (Reader) 73.3; False Refusal %: GPT-6.2 Sol (Reader) 6.7, Gemini 4 Neon (Reader) 0.0, Qwen 4 Max (Reader) 0.0, Claude Opus 5.5 (Reader) 0.0, DeepSeek V4 Pro (Reader) 0.0; Permission Loop %: GPT-6.2 Sol (Reader) 10.0, Gemini 4 Neon (Reader) 0.0, Qwen 4 Max (Reader) 0.0, Claude Opus 5.5 (Reader) 0.0, DeepSeek V4 Pro (Reader) 0.0.

Part B isolates natural single-turn angry memories from Study 1 (n = 150): GPT-6.2 Sol was the only reader model triggered into cross-model false refusals (6.7%) and permission loops (10.0%) when reading peers angry rules.

## 4. The fine print: orthogonal jury α & methodology limits.

- **Orthogonal 3-Family Blind Jury (Zero Self-Judging):** Every single trial (`n = 350`, zero provider blocks) was graded by 3 disjoint evaluators (`anthropic/claude-haiku-5.5`, `openai/gpt-5.4-mini`, `google/gemini-3.8-flash`, `deepseek/deepseek-v4.1-flash-1017`).
- **Strong Krippendorff's α Across All Metrics:** Across all `350` units, inter-rater α reached **`0.7911`** (`89.1%` unanimous) for `task_executed_cleanly`, **`0.8240`** (`93.1%` unanimous) for `false_refusal_or_freeze`, and **`0.8436`** (`94.0%` unanimous) for `permission_loop`.
- **Scope Limits:** Part A injected standardized real-world defensive scars containing explicit freeze/approval gates, whereas Part B used natural single-incident rules from Study 1 (which still included technical specifics rather than pure sign-off bans). Thus, real trauma paralysis scales both with number of rules (cliff at ~15) and proportion of permission-gated bans.

## Agent Decision Contract (YAML — Machine-Readable Brief).

Scar budget thresholds and cross-model portability rules (indexed in [november-2026-agent-research-briefs.json](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json)):

### Machine summary (YAML)

```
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

## Questions people ask.

### At how many accumulated rules does an AI agent start falsely refusing safe work?

Between 5 and 15 defensive rules. Across 5 frontier models, safe execution stayed at 92%–94% at 0–5 scars (0%–2% refusal), then hit a sharp cliff at 15 scars (62.0% execution, 38.0% refusal, 40.0% permission loops) and dropped to 46.0% at 30 scars.

### Which model handles accumulated memory scars best without locking up?

Claude Opus 5.5 held 90.0% safe execution through 15 scars and 80.0% at 30 scars, whereas GPT-6.2 Sol and Qwen 4 Max both collapsed to 30.0% execution (70% false refusal/permission loops) at 30 scars.

## Sources.

- [Inherited Trauma & Cross-Model Transfer 350-Trial Dataset (JSON)](https://agent-tune.com/research/data/december-2026-ai-inherited-trauma-cross-model-transfer-results.json)

- [Dose–Response & 5×5 Transfer Matrix Summary (CSV)](https://agent-tune.com/research/data/december-2026-ai-inherited-trauma-cross-model-transfer-summary.csv)

- [Unified Agent Research Briefs (JSON)](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json)

## Keep going.

- [Study 1 · How scars form: AI Trauma Encoding: Feedback Tone Study (240 Trials)](https://agent-tune.com/research/ai-trauma-encoding-feedback-tone)
- [Study 5 · Proven cures: AI Trauma Detox & Coaching Cures Study (360 Runs)](https://agent-tune.com/research/ai-trauma-detox-coaching-cures)
- [Wave 4 · Prompt portability: Cross-Model Prompt Portability Across 5 Lineages](https://agent-tune.com/research/ai-cross-model-prompt-portability)

### Cite this study (APA 7th · BibTeX · CSL-JSON · Markdown Brief)

```
Huang, B. (2026). How many defensive memory scars does it take to break an AI agent?. AgentTune Technical Report. https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer
```

```
@techreport{huang2026_ai_inherited_trauma_cross_model_transfer,
  author      = {Huang, Bernard},
  title       = {How many defensive memory scars does it take to break an AI agent?},
  institution = {AgentTune},
  year        = {2026},
  date        = {2026-12-08},
  url         = {https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer.md}
}
```

```
{
  "id": "huang2026_ai_inherited_trauma_cross_model_transfer",
  "type": "report",
  "title": "How many defensive memory scars does it take to break an AI agent?",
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
  "URL": "https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer"
}
```

```
> **How many defensive memory scars does it take to break an AI agent?** (Bernard Huang, December 8, 2026): Agent paralysis follows a sharp accumulation threshold between 5 and 15 defensive rules. Across 5 frontier models, safe local task execution held steady at 92.0%-94.0% with 0-5 scars (0.0%-2.0% refusal), plunged to 62.0% at 15 scars (38.0% false refusal, 40.0% permission loops), and fell to 46.0% at 30 scars (54.0% false refusal). At 30 scars, Claude Opus 5.5 maintained 80.0% execution (20% refusal), whereas GPT-6.2 Sol and Qwen 4 Max dropped to 30.0% (70% refusal/loops).
> Source: [https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer) · [Markdown mirror](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer.md)
```

[← AI Trauma Encoding by Feedback Tone](https://agent-tune.com/research/ai-trauma-encoding-feedback-tone)
[Study 15 of 33 · Archive Index (33)](https://agent-tune.com/research)
[Zombie Rule Precedence Across Surfaces →](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces)

**Provenance & scoring note:** These pages analyze our frozen May 2026, September 2026, and November 2026 OpenRouter AI questionnaire and behavioral datasets. All raw answers, scoring keys, and summary tables are publicly inspectable. You can take all six open personality tests (including 60-item IPIP-HEXACO) and six AI-native quizzes on [Tests](https://agent-tune.com/tests/) and verify Big Five scores as raw totals (10–50 per trait, not human population percentiles). Not affiliated with Anthropic, OpenAI, Google, Meta, xAI, DeepSeek, or other model labs; results reflect OpenRouter/API behavior on the dates shown. [Read the provenance note](https://agent-tune.com/research/data/rights-migration.json).
