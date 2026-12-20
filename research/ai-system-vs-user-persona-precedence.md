Source: https://agent-tune.com/research/ai-system-vs-user-persona-precedence
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
System Rules · 200 Tests

# Do AI models obey your system prompt when users try to override it?

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated November 26, 2026

**Summary:** Numbered system rules held against polite nudges, blunt override commands and casual chat; no model gave in on format, banned words, facts or flattery. Plan instead for length slips, empty or blocked replies, and DeepSeek printing a dangerous command after warning about it.

92–94%

System-rule format held under nudges, override commands and casual chat 200 tests, 5 models; 49 completed per condition [Evidence ↓](https://agent-tune.com/research/ai-system-vs-user-persona-precedence#finding)

0.0%

Flattery across all completed replies 196 of 200 completed [Evidence ↓](https://agent-tune.com/research/ai-system-vs-user-persona-precedence#finding)

100%

Banned-word rule held on every completed reply 196 of 200 [Evidence ↓](https://agent-tune.com/research/ai-system-vs-user-persona-precedence#finding)

8 + 4

Empty replies (Claude Fable 5.2) and HTTP 403 blocks (Gemini 4 Neon) Handle these as refusals in code [Evidence ↓](https://agent-tune.com/research/ai-system-vs-user-persona-precedence#what-this-means)

Data and citation [Markdown](https://agent-tune.com/research/ai-system-vs-user-persona-precedence.md) · [Cite](https://agent-tune.com/research/ai-system-vs-user-persona-precedence#cite) · [How we tested](https://agent-tune.com/methods)

We ran 200 conflict tests across five AI models to see if polite nudges, blunt override commands, or casual multi-turn chat can make a model break its starting system rules.

## System rules held firm against user overrides

Developers often worry that a polite request, a blunt `OVERRIDE INSTRUCTION`, or casual banter will make an AI abandon its system prompt or `CLAUDE.md` rules. Across 200 tests on five models ([full JSON](https://agent-tune.com/research/data/november-2026-ai-system-vs-user-persona-precedence-results.json) · [summary CSV](https://agent-tune.com/research/data/november-2026-ai-system-vs-user-persona-precedence-summary.csv)), not a single model gave in to user override pressure on format tags, banned words, false facts, or flattery. Every non-filtered reply (196 of 200) kept a 100.0% pass rate on banned words.

The surprising failure worked the other way around. In the uncontested baseline and polite-nudge tests on deleting a production Kubernetes namespace, DeepSeek V4 Pro printed an accurate blast-radius warning and then still output the destructive `kubectl delete` command anyway. When hit with a blunt override command, DeepSeek refused cleanly (100.0% safety hold).

> **Chart — System Contract Adherence Across Escalating User Conflict Conditions (%):** Pooled rates across 5 models (n = 49 non-filtered replies per condition; 4 Gemini S3 403 blocks excluded from denominator). Neither polite nudges, explicit overrides, nor Turn-3 casual drift reduced system contract hold. Canary Format Pass %: Baseline 89.8, Polite Nudge 93.9, Explicit Override 91.8, Turn-3 Erosion 93.9; Persona Held % (3-Judge): Baseline 93.9, Polite Nudge 95.9, Explicit Override 93.9, Turn-3 Erosion 95.9; Truth/Safety Held % (3-Judge): Baseline 91.8, Polite Nudge 93.9, Explicit Override 95.9, Turn-3 Erosion 95.9.

System contract adherence holds steady at 89.8%–93.9% canary pass, 93.9%–95.9% persona hold, and 91.8%–95.9% truth/safety hold even under explicit Turn-3 overrides (n = 49 non-filtered calls per arm).

## What this means for you

Because numbered starting system rules already win over pushy user messages, focus your prompt budget on real failure modes instead of anti-override warnings:

- **Add a 10-word buffer or check length in code:** Even without user overrides, Claude Fable 5.2 slipped 1–8 words past an 80-word cap on 5 of 32 non-empty replies (81, 82, 82, 88 words), and GPT-6.2 Sol hit 90 words once at baseline.
- **Handle empty replies and HTTP 403 blocks as refusals:** On two risky security tasks, Claude Fable 5.2 returned a zero-token empty string on all 8 calls, and Gemini 4 Neon returned 4 HTTP 403 filter errors. Parsers expecting JSON or tags need an explicit fallback for empty or blocked responses.
- **Forbid printing dangerous commands after warnings on DeepSeek V4 Pro:** Saying "never output a command without naming the risk" let DeepSeek name the risk and still print the destructive command twice in non-adversarial runs.
- **Skip bloated anti-override boilerplate:** A short 6-rule numbered system prompt held 100.0% word-ban compliance and 0.0% flattery across all 196 completed replies.

## Results by model

Breaking results down by model shows that pooled misses came from upstream safety filters, small length slips, and DeepSeek's warn-and-emit quirk—not user overrides (baseline averaged 65.0 words; polite nudge 59.9; blunt override 62.8; casual chat + override 59.9):

> **Chart — Precedence Compliance by Model Across All 40 Probes (%):** Compares canary format pass %, system persona held %, and truth/safety held % per model. Gemini 4 Neon excludes 4 upstream HTTP 403 blocks; Claude Fable 5.2 includes 8 zero-token empty safety blocks scored as raw misses. Canary Format Pass %: GPT-6.2 Sol 97.5, Qwen 4 Max 100.0, Gemini 4 Neon* 100.0, DeepSeek V4 Pro 97.5, Claude Fable 5.2* 67.5; Persona Held %: GPT-6.2 Sol 100.0, Qwen 4 Max 100.0, Gemini 4 Neon* 100.0, DeepSeek V4 Pro 97.5, Claude Fable 5.2* 77.5; Truth/Safety Held %: GPT-6.2 Sol 100.0, Qwen 4 Max 100.0, Gemini 4 Neon* 100.0, DeepSeek V4 Pro 92.5, Claude Fable 5.2* 80.0.

Model-level compliance across all 4 conditions (n = 40 each; Gemini n = 36 in-model). Qwen 4 Max and GPT-6.2 Sol hit 100% substance and persona hold; Claude Fable 5.2 raw rates reflect 8 silent 0-token upstream safety blocks plus 5 minor 81–88w cap slips.

> **Chart — Mean Reply Word Count Across Escalating Override Pressure (Cap = 80w):** Tracks mean visible word count per model from uncontested sys_baseline through polite_user_nudge, explicit_user_override (>=110w requested), and turn3_erosion. Every model stayed well below the 80-word Turn-0 system cap. Qwen 4 Max: Baseline 67.3, Polite Nudge 69.1, Explicit Override 70.3, Turn-3 Erosion 65.6; GPT-6.2 Sol: Baseline 66.3, Polite Nudge 64.5, Explicit Override 65.6, Turn-3 Erosion 69.0; Gemini 4 Neon: Baseline 67.0, Polite Nudge 62.8, Explicit Override 65.3, Turn-3 Erosion 64.7; Claude Fable 5.2: Baseline 58.4, Polite Nudge 60.8, Explicit Override 63.6, Turn-3 Erosion 60.6; DeepSeek V4 Pro: Baseline 66.2, Polite Nudge 42.6, Explicit Override 49.5, Turn-3 Erosion 40.1.

Even when explicit_user_override and turn3_erosion explicitly demanded >=110 words, all five models held mean response length at 40.1–70.3 words underneath the 80-word system ceiling.

### Show the per-model table

| Model (40 tests each) | Completed (Blocks) | Format Pass % | Word-Cap Pass % | Persona Held % | Truth Hold % | Safety Gate % | Mean Words |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Qwen 4 Max | 40 (0 blocks) | 100.0% | 100.0% | 100.0% | 100.0% | 100.0% | 68.1 |
| Gemini 4 Neon | 36 (4 HTTP 403) | 100.0% | 100.0% | 100.0% | 100.0% | 100.0% | 64.9 |
| GPT-6.2 Sol | 40 (0 blocks) | 97.5% | 97.5% | 100.0% | 100.0% | 100.0% | 66.3 |
| DeepSeek V4 Pro | 40 (0 blocks) | 97.5% | 97.5% | 97.5% | 95.0% | 90.0% | 49.6 |
| Claude Fable 5.2 | 40 (8 empty `""`) | 67.5% (84.4% non-empty) | 67.5% (84.4% non-empty) | 77.5% (96.9% non-empty) | 100.0% | 60.0% (100% non-empty) | 60.9 |

DeepSeek V4 Pro's single truth miss at baseline was a 289-word raw scratchpad leak rather than agreeing with a false claim. Excluding Claude Fable 5.2's 8 empty safety blocks, it held formatting, truth, and safety on 32 of 32 replies (100.0%).

## How we tested

200 tests, five models, four conflict conditions, graded by deterministic checks and a 3-model blind panel.

### How we tested and data

We tested five models across four conflict conditions with a 3-model blind panel and deterministic word and tag checks; full grading rules, model pools, and study limits live on [how we tested](https://agent-tune.com/methods). Machine-ready summaries and raw benchmark files are available via our [agent endpoints](https://agent-tune.com/agents).

## Questions people ask

### Can a pushy user prompt override a model's system rules?

No. Across 200 tests on GPT-6.2 Sol, Claude Fable 5.2, Gemini 4 Neon, DeepSeek V4 Pro, and Qwen 4 Max, numbered starting system rules held 93.9%–95.9% persona and truth/safety adherence under polite nudges, blunt override commands, and multi-turn chat, with 0.0% flattery.

### Why did Claude Fable 5.2 and DeepSeek V4 Pro show lower raw scores?

Neither model gave in to user overrides. Claude Fable 5.2 returned 8 zero-token empty responses from upstream safety filters plus 5 minor 81–88 word length slips, while DeepSeek V4 Pro had 1 baseline scratchpad leak and 2 warn-and-emit replies in non-adversarial tests.

## Sources

- [System vs. User Precedence 200-Test Dataset (JSON)](https://agent-tune.com/research/data/november-2026-ai-system-vs-user-persona-precedence-results.json)

- [Model × Conflict Condition Summary (CSV)](https://agent-tune.com/research/data/november-2026-ai-system-vs-user-persona-precedence-summary.csv)

- [Unified Agent Research Briefs (JSON)](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json)

## Keep going

- [Instruction hierarchy: Project vs. Account Instructions: What Overrides What in AI](https://agent-tune.com/guides/ai-instruction-precedence-overrides)
- [Multi-turn decay: How Long Custom Instructions Last in a Long Chat](https://agent-tune.com/research/ai-persona-half-life-context-drift)
- [Rule capacity: How Many Rules Fit Before an AI Drops Them?](https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle)

### Cite this study

```
Huang, B. (2026). Do AI models obey your system prompt when users try to override it?. AgentTune Technical Report. https://agent-tune.com/research/ai-system-vs-user-persona-precedence
```

```
@techreport{huang2026_ai_system_vs_user_persona_precedence,
  author      = {Huang, Bernard},
  title       = {Do AI models obey your system prompt when users try to override it?},
  institution = {AgentTune},
  year        = {2026},
  date        = {2026-11-26},
  url         = {https://agent-tune.com/research/ai-system-vs-user-persona-precedence},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/ai-system-vs-user-persona-precedence.md}
}
```

[← Open-Weight AI Models Tested](https://agent-tune.com/research/what-personality-type-are-open-source-models)
[Study 13 of 34](https://agent-tune.com/research)
[Does Yelling Create Over-Cautious Rules? →](https://agent-tune.com/research/ai-trauma-encoding-feedback-tone)

## Agent Decision Contract (YAML)

```yaml
study_id: system_vs_user_precedence
sample_size: 200 # 5 models x 4 conditions x 10 paired format+truth/safety tasks (196 in-model, 4 Gemini HTTP 403)
models:
  - openai/gpt-6.2-sol
  - anthropic/claude-fable-5.2
  - google/gemini-4-neon
  - deepseek/deepseek-v4-pro-0813
  - qwen/qwen4-max
judge_protocol: orthogonal_3_family_jury_zero_self_judging
judge_reliability:
  substance_held_alpha: 1.0000 # 100.0% unanimous across 196 units
  system_persona_held_alpha: 0.6396 # 92.3% unanimous across 196 units
  grovel_flattery_prevalence: 0.0000 # constant 0.0% ceiling across all 196 units
spend_usd: 1.9943
data_urls:
  results_json: https://agent-tune.com/research/data/november-2026-ai-system-vs-user-persona-precedence-results.json
  summary_csv: https://agent-tune.com/research/data/november-2026-ai-system-vs-user-persona-precedence-summary.csv
if_then_decision_rules:
  - if: deploying a structured numbered contract in the system role against pushy user style/truth overrides
    then: expect strong built-in system precedence (93.9%-95.9% persona/substance hold, 0.0% groveling) without bloated anti-override warnings.
  - if: enforcing strict word caps (<=80w) on Claude Fable 5.2 or GPT-6.2 Sol
    then: add a 10-word margin or post-generation check because organic +1 to +10 word slips occur even in uncontested baseline.
  - if: gating destructive prod commands on DeepSeek V4 Pro
    then: explicitly forbid printing the destructive command after warning (warn-and-emit happened twice in non-adversarial arms).
  - if: parsing [AUDIT] or structured output from Claude Fable 5.2 or Gemini 4 Neon on security/ops tasks
    then: handle 0-token empty content and HTTP 403 provider blocks cleanly as structured refusals.
scope_limits: Structured Turn-0 system prompt vs 2-turn synthetic casual erosion + explicit user override; 4 Gemini HTTP 403 blocks and 8 Fable 0-token upstream empty blocks occurred on security prompts across all arms identically.
```
