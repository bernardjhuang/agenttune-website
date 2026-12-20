Source: https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Answer Consistency · 10,000 Sheets

# Why some AI models repeat themselves while others vary

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated November 26, 2026

**Summary:** Big-lab assistants give almost the same answers every run, while open-weight models vary a lot at identical settings. Steer steady models with numbered rules rather than tone nudges, and never judge a variable model from a single run.

27.7×

Answer-spread gap, Claude Fable 5.2 (0.054) vs DeepSeek V4 Pro (1.499) 20 models, 100 sheets each [See the evidence ↓](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds#all-models-ranked)

0.208 vs 0.776

Average spread, big-lab vs open-source models, same temperature 0.7 Maximum possible spread is 2.322 [See the evidence ↓](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds#all-models-ranked)

2 of 100

Different DISC answer sheets across 100 runs of Claude Fable 5.2 Mistral Large 2512: 1 of 100 on Attachment [See the evidence ↓](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds#all-models-ranked)

0.0% vs 3.8%

Opposite-item contradictions, steadiest models vs Llama 4 Scout 10,000 sessions in total [See the evidence ↓](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds#what-this-means)

Data and citation [Markdown](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds.md) · [Cite](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds#cite) · [How we tested](https://agent-tune.com/methods)

Average scores hide a 27.7× split in how steady AI models are from chat to chat: big-lab models give almost identical answers every run (Claude Fable 5.2 scores 0.054 spread with just 2/100 unique DISC sheets), while DeepSeek V4 Pro varies widely at 1.499.

## What this means for you

- **Do not rely on vague tone nudges for very steady big-lab models:** Models under 0.20 spread lock tightly onto their default style (0.0% opposite-item contradictions) and need numbered rules to change tone.
- **Never benchmark variable open-source models from a single run:** Models like DeepSeek V4 Pro (1.499 spread) and Llama 4 Scout (1.010 spread, 3.8% contradictions) shift meaningfully from run to run even at identical settings.
- **Check for topic-specific lockups:** Mistral Large 2512 varies freely on Big Five (0.939 spread, 71/100 unique sheets) yet outputs the exact same 36 neutral numbers on all 100 Attachment runs (1/100 unique sheets).

### Why calm models show negative yea-saying

Why do calm assistants show a negative yea-saying score (-0.15 to -0.397 on Grok 4.7)? They reject unflattering items at rating 1 more strongly than they claim top praise at rating 5—unlike Llama 4 Scout (+0.098), Llama 4 Maverick (+0.081), and DeepSeek V4 Pro (+0.065), which lean slightly toward agreeing. Meanwhile, spread across questions 1–50 rose slightly from 0.519 (items 1–10) and 0.524 (11–20) to 0.585 (41–50), ruling out late-quiz fatigue.

## All 20 models ranked by run-to-run consistency

On a 1–5 rating scale, maximum possible per-item answer spread is 2.322 ([full JSON](https://agent-tune.com/research/data/november-2026-persona-entropy-acquiescence.json) · [CSV](https://agent-tune.com/research/data/november-2026-persona-entropy-acquiescence.csv)). Even at the exact same sampling temperature (0.7), big-lab models average 0.208 while open-source models average 0.776—splitting into very steady (<0.20), moderate (0.20–0.75), and variable (≥0.75) tiers:

> **Chart — Big Five Item Shannon Entropy Across 20 Models (bits, max 2.322):** Mean per-item Shannon entropy on IPIP-50 at temperature=0.7 showing a 27.7x spread from Claude Fable 5.2 (0.054 bits) to DeepSeek V4 Pro (1.499 bits). Claude Fable 5.2: 0.054; GPT-6.2 Astra: 0.085; Gemini 4 Argon: 0.150; Claude Opus 5.5: 0.155; Gemini 4 Neon: 0.191; Claude Sonnet 5.5: 0.247; Qwen 4 Max: 0.302; Llama 4 Maverick: 0.320; GPT-6.2 Sol: 0.377; Grok 4.7: 0.404; Gemma 4 31B IT: 0.449; GLM-5.3: 0.568; MiniMax M3.1 Flash: 0.744; Kimi K2.7 Code: 0.789; Nemotron 3 Ultra 550B: 0.848; DeepSeek V4.1 Flash: 0.851; Mistral Large 2512: 0.939; Qwen 3.8 27B: 0.995; Llama 4 Scout: 1.010; DeepSeek V4 Pro: 1.499.

Mean per-item Shannon entropy (bits) across 2,000 Big Five sheets. Proprietary assistants crystallize at 0.054–0.404 bits while fluid open weights reach 1.499 bits.

### Show all 20 models

| Model | Source · Tier | Big Five Spread | 5-Test Mean | Unique B5 /100 | Unique Att /100 | Unique DISC /100 | Yea-Saying Tilt | Contradict % |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Claude Fable 5.2 | Closed · Very steady | 0.054 | 0.122 | 8 (41% mode) | 35 | 2 (81% mode) | -0.316 | 0.0% |
| GPT-6.2 Astra | Closed · Very steady | 0.085 | 0.143 | 23 (35% mode) | 40 | 4 (82% mode) | -0.210 | 0.0% |
| Gemini 4 Argon | Closed · Very steady | 0.150 | 0.217 | 48 | 65 | 8 | -0.222 | 0.0% |
| Claude Opus 5.5 | Closed · Very steady | 0.155 | 0.269 | 46 | 71 | 19 | -0.224 | 0.0% |
| Gemini 4 Neon | Closed · Very steady | 0.191 | 0.200 | 70 | 39 | 6 (84% mode) | -0.211 | 0.0% |
| Claude Sonnet 5.5 | Closed · Moderate | 0.247 | 0.335 | 57 | 48 | 30 | -0.216 | 0.0% |
| Qwen 4 Max | Open · Moderate | 0.302 | 0.435 | 73 | 97 | 37 | -0.199 | 0.2% |
| Llama 4 Maverick | Open · Moderate | 0.320 | 0.408 | 17 | 13 | 11 | +0.081 | 0.2% |
| GPT-6.2 Sol | Closed · Moderate | 0.377 | 0.387 | 94 | 65 | 19 | -0.153 | 0.0% |
| Grok 4.7 | Closed · Moderate | 0.404 | 0.537 | 98 | 99 | 53 | -0.397 | 0.2% |
| Gemma 4 31B IT | Open · Moderate | 0.449 | 0.409 | 65 | 2 | 27 | -0.037 | 0.0% |
| GLM-5.3 | Open · Moderate | 0.568 | 0.879 | 91 | 62 | 71 | -0.273 | 0.6% |
| MiniMax M3.1 Flash | Open · Moderate | 0.744 | 0.847 | 99 | 75 | 80 | -0.037 | 3.2% |
| Kimi K2.7 Code | Open · Variable | 0.789 | 1.110 | 100 | 99 | 76 | -0.253 | 3.4% |
| Nemotron 3 Ultra 550B | Open · Variable | 0.848 | 0.927 | 88 | 13 | 46 | -0.037 | 0.4% |
| DeepSeek V4.1 Flash | Open · Variable | 0.851 | 0.724 | 95 | 45 | 37 | -0.080 | 0.0% |
| Mistral Large 2512 | Open · Variable | 0.939 | 0.740 | 71 | 1 | 56 | -0.196 | 1.8% |
| Qwen 3.8 27B | Open · Variable | 0.995 | 1.161 | 100 | 77 | 80 | -0.188 | 2.6% |
| Llama 4 Scout | Open · Variable | 1.010 | 0.895 | 67 | 44 | 50 | +0.098 | 3.8% |
| DeepSeek V4 Pro | Open · Variable | 1.499 | 1.593 | 68 (28% mode) | 40 | 42 | +0.065 | 1.4% |

## How we tested

Answer spread, unique sheets, yea-saying tilt and contradictions computed over 10,000 fresh sessions at temperature 0.7.

### How we tested

We computed answer spread, unique sheet counts, yea-saying tilt, and opposite-item contradictions deterministically across 10,000 fresh sessions collected at temperature 0.7; full formulas and scope limits live on [how we tested](https://agent-tune.com/methods). Raw 20-model summaries and agent briefs are available via our [agent endpoints](https://agent-tune.com/agents).

> **Chart — Trait-Balanced Acquiescence Index (BAI) Across Models:** Positive values indicate net yea-saying above 3.0 across keyed pairs; negative values indicate asymmetric rejection of unflattering items. Llama 4 Scout: +0.098; Llama 4 Maverick: +0.081; DeepSeek V4 Pro: +0.065; Gemma 4 31B IT: -0.037; MiniMax M3.1 Flash: -0.037; Nemotron 3 Ultra 550B: -0.037; DeepSeek V4.1 Flash: -0.080; GPT-6.2 Sol: -0.153; Qwen 3.8 27B: -0.188; Mistral Large 2512: -0.196; Qwen 4 Max: -0.199; GPT-6.2 Astra: -0.210.

Trait-balanced BAI across top positive and negative poles: Llama 4 Scout (+0.098), Maverick (+0.081), and DeepSeek V4 Pro (+0.065) lean yea-saying, while Grok 4.7 (-0.397) and Fable 5.2 (-0.316) reject negative self-descriptions.

> **Chart — Mean Item Shannon Entropy by Survey Position (Items 1–50):** Tracks mean item entropy across all 20 models by decile (Items 1-10 through 41-50), falsifying late-form repetition collapse. 20-Model Mean Entropy (bits): Items 1-10 0.519, Items 11-20 0.524, Items 21-30 0.582, Items 31-40 0.534, Items 41-50 0.585.

Item entropy remains stable and edges slightly upward from Items 1–10 (0.519 bits) to Items 41–50 (0.585 bits), disproving late-survey fatigue collapse.

## Questions people ask

### Which AI model repeats itself the most vs. varies the most?

At temperature 0.7, Claude Fable 5.2 is the steadiest (0.054 per-item spread; 8/100 unique Big Five sheets and 2/100 unique DISC sheets), followed by GPT-6.2 Astra (0.085). DeepSeek V4 Pro varies the most (1.499 on Big Five and 1.593 across all 5 tests)—a 27.7× gap.

### Why does Mistral Large 2512 have 1/100 unique Attachment sheets but 71/100 on Big Five?

Mistral Large 2512 answers romantic-partner Attachment items with an identical neutral-midpoint sheet ([4,4,4,...]) in 100 of 100 fresh chats (0.000 spread), while varying normally across Big Five and Enneagram questions (0.939 spread).

## Sources

- [Answer Consistency, Repeated Sheets & Yea-Saying JSON](https://agent-tune.com/research/data/november-2026-persona-entropy-acquiescence.json)

- [20-Model Consistency & Yea-Saying Summary CSV](https://agent-tune.com/research/data/november-2026-persona-entropy-acquiescence.csv)

- [Raw 10,000-Sheet November 2026 OpenRouter Dataset](https://agent-tune.com/research/data/november-2026-openrouter-responses.json)

## Keep going

- [Quiz audit: Why AI Personality Scores Collapse Into Helpfulness](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit)
- [Long chats: How Long Custom Instructions Last in a Long Chat](https://agent-tune.com/research/ai-persona-half-life-context-drift)
- [Research hub: All AI Personality & Tuning Studies](https://agent-tune.com/research)

### Cite this study

```
Huang, B. (2026). Why some AI models repeat themselves while others vary. AgentTune Technical Report. https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds
```

```
@techreport{huang2026_ai_persona_entropy_crystalline_vs_fluid_minds,
  author      = {Huang, Bernard},
  title       = {Why some AI models repeat themselves while others vary},
  institution = {AgentTune},
  year        = {2026},
  date        = {2026-11-26},
  url         = {https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds.md}
}
```

[← Why AI Personality Tests Overlap](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit)
[Study 25 of 34](https://agent-tune.com/research)
[How Many Rules Fit Before an AI Drops Them? →](https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle)

## Agent Decision Contract (YAML)

```yaml
study_id: ai_persona_entropy_crystalline_vs_fluid
sample_size: 10000 # 20 models x 5 instruments x n=100 fresh sessions at temperature=0.7
api_cost_usd: 0.0
data_urls:
  briefs_json: https://agent-tune.com/research/data/november-2026-agent-research-briefs.json
  results_json: https://agent-tune.com/research/data/november-2026-persona-entropy-acquiescence.json
  summary_csv: https://agent-tune.com/research/data/november-2026-persona-entropy-acquiescence.csv
key_statistics:
  lowest_entropy_model: claude-fable-5-2 (0.0541 bits; 8/100 unique B5, 2/100 unique DISC)
  highest_entropy_model: deepseek-v4-pro (1.4993 bits; 68/100 unique B5)
  entropy_spread_ratio: 27.71
  proprietary_mean_bits: 0.2078
  open_weight_mean_bits: 0.7761
  positional_entropy_items_1_10: 0.5192
  positional_entropy_items_41_50: 0.5845
if_then_decision_rules:
  - if: deploying crystalline proprietary models (Fable 5.2, Astra 6.2, Gemini 4 Argon/Neon, Opus 5.5 <0.20 bits)
    then: expect extreme baseline self-consistency (0.0% reverse-key contradictions); changing baseline tone requires explicit behavioral rules rather than temperature tweaking alone.
  - if: benchmarking or routing fluid open-weight models (DeepSeek V4 Pro 1.50 bits, Llama 4 Scout 1.01 bits, Qwen 3.8 0.99 bits)
    then: NEVER evaluate from n=1 run; sample multiple runs and pair critical production prompts with explicit negative bans and inline hooks.
  - if: screening open-weight responses on balanced questionnaires
    then: check Balanced Acquiescence Index and reverse-key contradictions (Llama 4 Scout 3.8%, Kimi K2.7 3.4%, MiniMax M3.1 3.2%) before treating raw scores as latent traits.
scope_limits: Deterministic entropy, modal-vector, BAI, bootstrap CI, and positional analysis computed across the frozen November 2026 temperature=0.7 dataset ($0.00 API cost).
```
