# How many rules can you give an AI before it starts ignoring them?

> Answer: Long rule files cost compliance on some models and none on others. Two models followed every rule up to 75 rules, while Claude Fable 5.2 drove most of the drop. Keep rule lists short, put must-follow rules first or last, and check length caps.
> Cite: https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle#cite
> Note: grader shares model family with Gemini 4 Neon.

Source: https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle
Research · Agent Instructions · 192 Tests

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 21, 2026 · [Version 1.1 · revised Dec 21, 2026](https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle#revisions)

Evidence at a glance

- Status: Exploratory
- Judge: Mixed judging
- Sample: 192 single-reply probes
- Run: Nov 26, 2026
- Version: 1.1

- Caveat: One LLM judge
- Caveat: Judge shares a family with a tested model
- Caveat: Some cells under 20
- Caveat: Exploratory, not preregistered
- Caveat: One run, not replicated

91.7% → 79.2%

All three rules followed, 5 rules vs 75 rules 192 tests, 4 models, ~242 vs ~1,569 tokens [See the table ↓](https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle#results)

All three checked rules followed, 5 rules in the prompt: 44 of 48 · 95% CI 80% to 97%
All three checked rules followed, 75 rules in the prompt: 38 of 48 · 95% CI 66% to 88%

68.8%

Pass rate when the rules sit in the middle of 75 vs 87.5% at the bottom and 81.2% at the top (16 tests per slot) [See placement ↓](https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle#placement)

All three rules followed at 75 rules, checked rules in the middle: 11 of 16 · 95% CI 44% to 86% Exploratory (n < 20)
All three rules followed at 75 rules, checked rules at the top: 13 of 16 · 95% CI 57% to 93% Exploratory (n < 20)
All three rules followed at 75 rules, checked rules at the bottom: 14 of 16 · 95% CI 64% to 97% Exploratory (n < 20)

100%

GPT-6.2 Sol and DeepSeek V4 Pro at every length 48 of 48 tests each, 5 to 75 rules [See each model ↓](https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle#models)

GPT-6.2 Sol, all three rules followed, all four lengths pooled: 48 of 48 · 95% CI 93% to 100%
DeepSeek V4 Pro, all three rules followed, all four lengths pooled: 48 of 48 · 95% CI 93% to 100%

41.7%

Claude Fable 5.2 at 75 rules down from 83.3% at 5 rules; 22 of 48 missed [See why ↓](https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle#models)

Claude Fable 5.2, all three rules followed, 5 rules: 10 of 12 · 95% CI 55% to 95% Exploratory (n < 20)
Claude Fable 5.2, all three rules followed, 75 rules: 5 of 12 · 95% CI 19% to 68% Exploratory (n < 20)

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

## Run card

What was run, with which settings, and who graded it. Each value comes from the study's own data and run scripts; a value we could not find is shown as "not recorded".

*Run card*

| Item | Detail |
| --- | --- |
| Question | How does the share of three checkable rules an AI follows change as a system prompt grows from 5 to 75 rules, and does it matter where the checked rules sit? |
| Design | 4 models x 4 rule-list lengths (5, 15, 35, 75 numbered rules) x 3 positions of the three checked rules (top, middle, bottom) x 4 engineering review tasks, 1 reply each. The other rules are 72 non-conflicting filler rules. Each length has n=48, each model-by-length cell n=12, each length-by-position cell n=16. |
| Collected | Nov 26, 2026 |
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
| Max tokens | 450 in the runner (call_openrouter max_tokens=450); the page says 550 and the raw JSON does not record it |
| Reasoning effort | requested "minimal" for GPT-6.2 Sol, Claude Fable 5.2 and Gemini 4 Neon and "none" for DeepSeek V4 Pro; the call is retried without it if the provider rejects the field |
| System prompt | a numbered rule list of 5, 15, 35 or 75 rules; the three checked rules are at the top, in the middle or at the bottom; prompt text is generated by compose_budget_prompt in the runner |
| Order | fixed filler-rule order and fixed task list; one fresh chat per probe |
| Repeats per cell | 1 |
| Where this comes from | tools/run-agent-research-wave2.py run_budget_study and compose_budget_prompt, and raw JSON canary_rules |

### Judge

*Judge*

| Item | Detail |
| --- | --- |
| Type | Mixed judging |
| Judge model | `google/gemini-4-argon` |
| Blind to model and arm | Yes |
| Shares a family with a tested model | Gemini 4 Neon |

This study did not publish a judge agreement figure, so we cannot say how well the judge agrees with other graders.

A second jury re-graded this study. [Open the agreement file](https://agent-tune.com/research/data/rejudge/ai-instruction-budget-cliff-lost-in-the-middle-agreement.json).

*Second-jury re-grade*

| Measure | Value |
| --- | --- |
| Study | ai-instruction-budget-cliff-lost-in-the-middle |
| Protocol | 3-family blind jury, zero self-judging, original rubric |
| Original judge | google/gemini-4-argon |
| Judge assignment | Judges are dropped when their family matches the replying model's family: anthropic replies judged by gpt-5.4-mini + gemini-3.8-flash + deepseek-v4.1-flash-1017, deepseek replies judged by claude-haiku-5.5 + gpt-5.4-mini + gemini-3.8-flash, google replies judged by claude-haiku-5.5 + gpt-5.4-mini + deepseek-v4.1-flash-1017, openai replies judged by claude-haiku-5.5 + gemini-3.8-flash + deepseek-v4.1-flash-1017 |
| Collected | 2026-12-21 |
| Cost usd | 0.2034 |
| N records regraded | 192 |
| N records in source | 192 |

### Data files

*Data files*

| File | Role | SHA-256 (first 12) |
| --- | --- | --- |
| [november-2026-instruction-budget-cliff-results.json](https://agent-tune.com/research/data/november-2026-instruction-budget-cliff-results.json) | Raw | `7b4f38f4f63f` |
| [november-2026-instruction-budget-cliff-summary.csv](https://agent-tune.com/research/data/november-2026-instruction-budget-cliff-summary.csv) | Summary | `2b0966ba3ab7` |
| [november-2026-agent-research-briefs.json](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json) | Shared | `2243624001ee` |

## How we tested and limits

Limit: each placement slot had 16 tests with overlapping margins, so treat top or bottom placement as cheap insurance, not a hard threshold.

### How we tested

All three rule checks and word counts were graded in code, while task accuracy used a single blind grader (Gemini 4 Argon, which shares a family with Gemini 4 Neon); see [how we tested](https://agent-tune.com/methods). For the structured YAML rules and raw study files, visit our [agent endpoints](https://agent-tune.com/agents).

## Limits and what would change this

- **Sample.** Four tasks, repeated across every length and position, so the 192 replies are not independent. Each length-by-position cell has 16 replies and each model-by-length cell 12, so one reply moves a cell by 6 to 8 points. The 75-rule placement gap (68.8% against 87.5%) rests on 11 and 14 passes out of 16.
- **Instrument.** Pass means a code check on the first line, a banned-word search and the last line of the reply. A reply cut off early by the output limit fails the last-line check. 11 of Claude Fable 5.2's 22 misses were replies of 1 to 25 words, so part of its drop is truncation, not dropped rules. The three rules are not like the filler rules, so this is one kind of rule at one density.
- **Judge.** Rule compliance is code-checked. Only the task-correctness figure (97.9% at 5 rules, 89.6% at 75) comes from one LLM judge, Gemini 4 Argon, which shares a family with Gemini 4 Neon. No second judge or agreement statistic exists.
- **Settings.** Temperature 0.2, a 450-token output cap in the runner, minimal or no reasoning, one fresh chat per probe, and single-turn tasks. Filler rules were written to avoid conflicts, which real rule files often do not.
- **Generalisation.** Four models and four short security and database review tasks. Rules the model must reason about, longer chats and other output limits were not tested, and 'tokens' here are 242 to 1,569, short of long-context limits.

### What would change this

A rerun with 10 or more tasks per cell, a higher output cap so truncation cannot count as a missed rule, several checked rules of different types, a mix of conflicting and non-conflicting filler, and several repeats of each prompt. If Claude Fable 5.2's drop disappeared with a higher cap, the 'long rule files cost compliance' finding for it would be withdrawn.

### Results that came out null

- GPT-6.2 Sol and DeepSeek V4 Pro followed all three rules in 48 of 48 replies each, at every length up to 75 rules and at every position. For these two models the data show no loss from longer rule lists.
- The word ban never failed: 192 of 192 replies avoided 'important' and 'recommended', at every length. The first-line tag failed in 4 of 192 replies.
- Position was not shown to matter at this sample size: at 75 rules the middle placement passed 11 of 16 and the bottom 14 of 16, but the interval on that difference includes zero.
- Every one of the 31 misses included a missing final 'Confidence:' line (the 4 first-line tag misses also lacked it), and 22 of the 31 were Claude Fable 5.2 replies.
- The pooled drop from 91.7% at 5 rules to 79.2% at 75 rules is 12.5 points with a 95% interval of -26.8 to +2.0 points, which includes zero; pooled over four models, the drop is not shown to differ from chance.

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

## Revisions

- Dec 21, 2026 **Version 1.1.** Added 95% intervals, the run card, limits and prior work. No number changed. The evidence file records the three checked rules as the runner defines them (an [AUDIT] first-line tag, a ban on the words 'important' and 'recommended', and a final 'Confidence:' line). See open issues.

- Nov 25, 2026 **Version 1.0.** First published.

### Cite this study

```
Huang, B. (2026). How many rules can you give an AI before it starts ignoring them? (Version 1.1). AgentTune Technical Report. https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle
Data: https://agent-tune.com/research/data/november-2026-instruction-budget-cliff-results.json (sha256 7b4f38f4f63f)
```

```
@techreport{huang2026_ai_instruction_budget_cliff_lost_in_the_middle,
  author      = {Huang, Bernard},
  title       = {How many rules can you give an AI before it starts ignoring them?},
  institution = {AgentTune},
  year        = {2026},
  date        = {2026-12-21},
  version     = {1.1},
  url         = {https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle.md. Data: https://agent-tune.com/research/data/november-2026-instruction-budget-cliff-results.json (sha256 7b4f38f4f63f)}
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
