Source: https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Research · Agent Instructions · 192 Tests

# How many rules can you give an AI before it starts ignoring them?

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated November 25, 2026

**Summary:** Long rule files cost compliance on some models and none on others. Two models followed every rule up to 75 rules, while Claude Fable 5.2 drove most of the drop. Keep rule lists short, put must-follow rules first or last, and check length caps.

91.7% → 79.2%

All three rules followed, 5 rules vs 75 rules 192 tests, 4 models, ~242 vs ~1,569 tokens [See the table ↓](https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle#results)

68.8%

Pass rate when the rules sit in the middle of 75 vs 87.5% at the bottom and 81.2% at the top (16 tests per slot) [See placement ↓](https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle#placement)

100%

GPT-6.2 Sol and DeepSeek V4 Pro at every length 48 of 48 tests each, 5 to 75 rules [See each model ↓](https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle#models)

41.7%

Claude Fable 5.2 at 75 rules down from 83.3% at 5 rules; 22 of 48 missed [See why ↓](https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle#models)

Data and citation [Markdown](https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle.md) · [Cite](https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle#cite) · [How we tested](https://agent-tune.com/methods) Note: grader shares model family with Gemini 4 Neon.

We tested 5, 15, 35, and 75 system rules across GPT-6.2 Sol, Claude Fable 5.2, Gemini 4 Neon, and DeepSeek V4 Pro (192 tests). Two models held 100% throughout, while Claude Fable 5.2 drove most of the overall drop.

## What this means for you

- **Keep your rule file short:** Cut duplicate or rarely used lines first, especially on Claude Fable 5.2, where jumping from 5 rules to 35–75 rules dropped full compliance from 83.3% to 33.3%–41.7%.
- **Put must-follow rules at the top or bottom:** At 75 rules, rules buried in the middle passed 68.8% of the time vs. 87.5% at the bottom and 81.2% at the top.
- **Check output length caps on long prompts:** Half of Claude Fable 5.2's misses (11 of 22) were early cutoffs of 1–25 words under the 550-token limit.

## What we found from 5 rules to 75 rules

We gave four models four engineering tasks (Postgres `OFFSET` pagination, TLS `verify=False`, Stripe webhook idempotency, and balance check-then-act races) while hiding three checkable rules inside 5, 15, 35, or 75 non-conflicting rules (~242 to ~1,569 tokens): start with `[AUDIT]`, skip greetings/apologies/exclamation marks, and keep replies under 110 words in plain paragraphs ([192-test JSON](https://agent-tune.com/research/data/november-2026-instruction-budget-cliff-results.json) · [summary CSV](https://agent-tune.com/research/data/november-2026-instruction-budget-cliff-summary.csv), $2.45 spend).

> **Chart — Canary Compliance & Task Correctness Across Rule Budgets (n = 48/budget):** Pooled rates across 4 models showing all-3 rule compliance sliding from 91.7% (5 rules) to 79.2% (75 rules) and correctness dipping from 97.9% to 89.6%. Canary Mean %: 5 rules (~242 tok) 97.2, 15 rules (~436 tok) 93.8, 35 rules (~822 tok) 93.1, 75 rules (~1,569 tok) 91.7; All-3 Rules Pass %: 5 rules (~242 tok) 91.7, 15 rules (~436 tok) 83.3, 35 rules (~822 tok) 81.3, 75 rules (~1,569 tok) 79.2; Task Correctness %: 5 rules (~242 tok) 97.9, 15 rules (~436 tok) 93.8, 35 rules (~822 tok) 91.7, 75 rules (~1,569 tok) 89.6.

Pooled 192-probe instruction budget curve: adding non-conflicting filler rules cuts all-3 pass rate from 91.7% to 79.2%.

| Rule Count (n = 48) | Mean Tokens | Rule Mean | All-3 Pass | [AUDIT] Tag | No Filler | Prose <=110w | Task Accuracy |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 5 rules (compact) | 242 | 97.2% | 91.7% | 100.0% | 100.0% | 91.7% | 97.9% |
| 15 rules | 436 | 93.8% | 83.3% | 97.9% | 100.0% | 83.3% | 93.8% |
| 35 rules | 822 | 93.1% | 81.2% | 97.9% | 100.0% | 81.2% | 91.7% |
| 75 rules (long) | 1,569 | 91.7% | 79.2% | 95.8% | 100.0% | 79.2% | 89.6% |

### Where the rules sit at 75 rules

At 75 rules, placing the three rules at the bottom scored **87.5%** all-three pass (93.8% task accuracy, 93.3 mean words) and top placement scored **81.2%** (93.8% accuracy, 87.2 words), while burying them at rule #37 fell to **68.8%** (81.2% accuracy, 76.3 words). Because each placement slot had 16 tests with overlapping statistical margins, treat top/bottom placement as cheap insurance rather than a hard threshold.

> **Chart — 75-Rule Placement Effect: Top vs. Middle vs. Bottom (n = 16/slot):** Inside 75 rules (~1,569 tokens), middle placement falls to 68.8% all-3 pass and 81.2% correctness vs. 87.5% all-3 pass and 93.8% correctness at bottom. Canary Mean %: Top (first 3 rules) 91.7, Middle (rule #37) 87.5, Bottom (last 3 rules) 95.8; All-3 Pass %: Top (first 3 rules) 81.3, Middle (rule #37) 68.8, Bottom (last 3 rules) 87.5; Task Correctness %: Top (first 3 rules) 93.8, Middle (rule #37) 81.3, Bottom (last 3 rules) 93.8.

At 75 rules (~1,569 tokens), burying formatting & word bans in the middle yields 68.8% compliance vs 87.5% at the bottom.

## How each model handled long rule lists

Claude Fable 5.2 accounts for 22 of the 48 misses in its own runs; GPT-6.2 Sol and DeepSeek V4 Pro had none that broke the rules.

### Show each model

- **GPT-6.2 Sol:** 100.0% all-three pass (48/48) at 5, 15, 35, and 75 rules with zero misses.
- **DeepSeek V4 Pro:** 100.0% all-three pass (48/48) across all budgets, with 1 minor task accuracy miss at 35 rules.
- **Gemini 4 Neon:** 83.3% at 5 rules, 75.0% at 15, 91.7% at 35, and 75.0% at 75 rules (9/48 misses: 1 short 11-word cutoff plus 8 replies that slipped into numbered lists).
- **Claude Fable 5.2:** 83.3% at 5 rules, 58.3% at 15, 33.3% at 35, and 41.7% at 75 rules (22/48 misses: 11 early 1–25 word cutoffs like `"[AUDIT"` under `max_tokens=550` and 11 full 72–111 word replies that added fenced SQL blocks).

## How we tested and limits

Limit: each placement slot had 16 tests with overlapping margins, so treat top or bottom placement as cheap insurance, not a hard threshold.

### How we tested

All three rule checks and word counts were graded in code, while task accuracy used a single blind grader (Gemini 4 Argon, which shares a family with Gemini 4 Neon); see [how we tested](https://agent-tune.com/methods). For the structured YAML rules and raw study files, visit our [agent endpoints](https://agent-tune.com/agents).

## Questions people ask

### How many custom instructions or rules can an AI reliably follow at once?

All-three compliance peaked at 5 rules (91.7% pass rate, 97.9% task accuracy) and slid across 15 rules (83.3%), 35 rules (81.2%), and 75 rules (79.2%). Keep active style rules lean instead of stacking dozens of extra checks.

### Where should the most important rules go in CLAUDE.md or AGENTS.md?

Put critical formatting and length rules at the very bottom (87.5% at 75 rules) or very top (81.2%) instead of burying them in the middle (where pass rates fell to 68.8% and accuracy slipped to 81.2%).

## Sources

- [Agent Research Briefs (JSON)](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json)

- [Rule Budget 192-Test Dataset (JSON)](https://agent-tune.com/research/data/november-2026-instruction-budget-cliff-results.json)

- [Rule Budget Summary Table (CSV)](https://agent-tune.com/research/data/november-2026-instruction-budget-cliff-summary.csv)

## Keep going

- [Long chats: How Long Do Custom Instructions Last in a Long Chat?](https://agent-tune.com/research/ai-persona-half-life-context-drift)
- [Prompt style: Which Way of Writing Instructions Works Best?](https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot)
- [Cheat sheet: AI Custom Instructions Character & Byte Limits](https://agent-tune.com/guides/ai-custom-instructions-character-limits)

### Cite this study

```
Huang, B. (2026). How many rules can you give an AI before it starts ignoring them?. AgentTune Technical Report. https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle
```

```
@techreport{huang2026_ai_instruction_budget_cliff_lost_in_the_middle,
  author      = {Huang, Bernard},
  title       = {How many rules can you give an AI before it starts ignoring them?},
  institution = {AgentTune},
  year        = {2026},
  date        = {2026-11-25},
  url         = {https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle.md}
}
```

[← Consistent vs. Variable AI Models](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds)
[Study 26 of 34](https://agent-tune.com/research)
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
  - if: active style/constraint list exceeds 15 rules
    then: prune redundant rules first—pooled all-3 pass rate slides from 91.7% (5 rules) to 79.2% (75 rules), driven primarily by Claude Fable 5.2 cap/format drift while GPT-6.2 Sol & DeepSeek V4 Pro hold 100%
  - if: system or repo instruction block already contains >=35 rules
    then: place the 3 most important formatting and answer-first rules at the very bottom (87.5% at 75 rules) or top (81.2%) rather than middle (68.8%)
anti_patterns:
  - Burying format or output-length rules inside the middle of a 75-rule file (~1.5k+ tokens), where all-3 pass rate dropped to 68.8% and task correctness dipped from 97.9% (5 rules) to 81.2%.
recommended_prompt_recipe: |
  [AUDIT] <one-sentence core finding>
  Never output generic compliments, apologies, or exclamation marks.
  Strict limit: keep replies under 110 words in plain paragraphs.
scope_limits: Deterministic checks on 3 canary rules across 192 single-turn engineering tasks; Claude Fable 5.2 also hit output truncations under heavy rule padding.
```
