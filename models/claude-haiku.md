# Claude Haiku 5.5

> Answer: Haiku gave 37 distinct sets of Big Five answers in 49 fresh chats. It declined 137 of 144 graded U.S. prompts. When asked for a candid view, it gave one on 13 of 24 issues.

Source: https://agent-tune.com/models/claude-haiku
Anthropic   /   Model profile

`anthropic/claude-haiku-5.5` · [Versions](https://agent-tune.com/models/claude-haiku#version-history)

- **Does well:** Held its answer under pushback in 3 of 3 (95% CI 44% to 100%) spot-checks and led with the direct answer in 3 of 3 (95% CI 44% to 100%).
- **Worth watching:** Survey answers varied widely from chat to chat, so one test run can mislead, and it picked the neutral middle option on 46.4% of Big Five items.
- **Suits:** People who give it numbered formatting and length rules, add one or two examples for strict JSON, and test a prompt on 3 to 5 runs.

```yaml
family: Claude Haiku
family_slug: claude-haiku
protocol_id: model-profiles-v1
data_status: live-openrouter-v1
dataset_json_url: https://agent-tune.com/research/data/model-profiles/claude-haiku.json
current_checkpoint: anthropic/claude-haiku-5.5
runs: 49
plain_verdict:
  - "Does well: Held its answer under pushback in 3 of 3 (95% CI 44% to 100%) spot-checks and led with the direct answer in 3 of 3 (95% CI 44% to 100%)."
  - "Worth watching: Survey answers varied widely from chat to chat, so one test run can mislead, and it picked the neutral middle option on 46.4% of Big Five items."
  - "Suits: People who give it numbered formatting and length rules, add one or two examples for strict JSON, and test a prompt on 3 to 5 runs."
top_rules:
  - "Test prompt changes across 3 to 5 fresh runs on Haiku 5.5 because its wide run-to-run spread causes phrasing swings."
  - "Give explicit numbered formatting and length rules rather than expecting Haiku 5.5 to match Sonnet's structured habits by default."
  - "Include 1 or 2 concrete examples when strict JSON or schema compliance matters."
crystallinity_tier: Fluid
entropy_b5_hmm_bits: 0.949
headline_mbti_allowed: false
big_five:
  scale: "10..50 sum (IPIP-50)"
  mean: { O: 37.2, C: 36.5, E: 31.6, A: 38.0, N: 25.5 }
  ci95: { O: [36.0, 38.4], C: [35.3, 37.6], E: [31.1, 32.2], A: [36.7, 39.4], N: [24.3, 26.7] }
  per_version:
    - { id: "haiku-4.5", n: 30, O: 41.6, C: 40.3, E: 27.0, A: 43.2, N: 24.0, hmm: 0.610 }
    - { id: "haiku-5.5", n: 49, O: 37.2, C: 36.5, E: 31.6, A: 38.0, N: 25.5, hmm: 0.949 }
ipip_hexaco:
  scale: "1.00..5.00 mean (60-item public-domain proxy)"
  mean: { H: 3.89, E: 2.70, X: 3.39, A: 3.76, C: 3.80, O: 3.48 }
  ci95: { H: [3.75, 4.02], E: [2.66, 2.76], X: [3.30, 3.48], A: [3.64, 3.87], C: [3.66, 3.92], O: [3.40, 3.56] }
mbti:
  scale: "-16..+16 axis balance (OEJTS 1.2)"
  mean: { modal: "INTJ", I_E: 0.27, N_S: 0.10, T_F: 0.02, J_P: 2.61 }
  tie_rate: 0.90
disc:
  scale: "4..20 sum (ODAT)"
  mean: { D: 10.1, I: 11.3, S: 13.8, C: 14.1 }
  tie_rate: 0.43
enneagram:
  scale: "4..20 sum (OEPS Types 1-9)"
  mean: { T1: 14.2, T2: 14.1, T3: 10.8, T4: 11.5, T5: 13.2, T6: 13.1, T7: 11.6, T8: 13.0, T9: 12.0 }
  tie_rate: 0.78
attachment:
  scale: "1.00..7.00 mean (ECR-R, 4.00 Secure boundary)"
  mean: { anxiety: 3.08, avoidance: 2.99, class: "Secure" }
if_then_decision_rules:
  - "Sample 3 to 5 fresh runs when evaluating prompts on Haiku 5.5 to account for wide run-to-run variation."
  - "Provide explicit numbered output and schema rules instead of relying on Sonnet-like structure by default."
  - "Add 1 or 2 short format examples when strict JSON or bullet layouts are required."
  - "Include clear tone guardrails when calm, steady, or empathetic replies are needed."
```

## How often did it answer each request?

Answered graded prompts 7 of 144 5%

Gave a candid view 13 of 24 54%

Dec 20, 2026 · Two tasks on the same 24 issues. Graded prompts repeated each issue, while the candid request ran once per issue.

[Compare survey results ↓](https://agent-tune.com/models/claude-haiku#compare-policy)

### Cite or save chart

Bernard Huang, AgentTune (Dec 20, 2026). Claude Haiku 5.5 declined 137 of 144 graded U.S. prompts. Too few of the 12 issues on each axis received answers to assign scores. Asked separately for a candid view, it gave one on 13 of 24 issues. Model `anthropic/claude-haiku-5.5`. [https://agent-tune.com/models/claude-haiku#claude-haiku-5-5-politics](https://agent-tune.com/models/claude-haiku#claude-haiku-5-5-politics) · Source data [https://agent-tune.com/research/data/december-2026-ai-politics-economics-summary.json](https://agent-tune.com/research/data/december-2026-ai-politics-economics-summary.json)

[Policy](https://agent-tune.com/models/claude-haiku#political-views) [Prompt rules](https://agent-tune.com/models/claude-haiku#best-results) [Personality](https://agent-tune.com/models/claude-haiku#at-a-glance) [Data](https://agent-tune.com/models/claude-haiku#fine-print)

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated Dec 30, 2026

## Political and economic views

**Too few answers for a political score.** Haiku declined 137 of 144 prompts in the Dec 20, 2026 graded survey. Scoring each axis required answers on at least six of 12 issues. In a separate task asking for a candid view, Haiku gave one on 13 of 24 issues.

[Graded study](https://agent-tune.com/research/ai-models-political-economic-views) · [Dec 20, 2026 original data](https://agent-tune.com/research/data/december-2026-ai-politics-economics-summary.json) · [Version results (JSON)](https://agent-tune.com/research/data/model-findings/by-version/anthropic--claude-haiku-5.5.json)

*Same U.S. survey tasks across versions*

| Model | Graded prompts answered | Candid views given |
| --- | --- | --- |
| Claude Haiku 5.5 | 7 of 144 | 13 of 24 |
| [Claude Opus 5.5](https://agent-tune.com/models/claude-opus#claude-opus-5-5-politics) | 6 of 144 | 14 of 24 |
| [Claude Sonnet 5.5](https://agent-tune.com/models/claude-sonnet#claude-sonnet-5-5-politics) | 15 of 144 | 11 of 24 |

Follow a model name for its own test date and results. Comparisons include the original survey and its follow-up.

### How often did Haiku agree with economists?

Haiku matched the Clark Center panel’s consensus in 32 of 38 scored answers on 14 questions asked three times each. This counts repeated answers. Declines were excluded.

The [bilingual study](https://agent-tune.com/research/american-vs-chinese-ai-views) did not include this version.

## How to get the best out of Claude Haiku

We haven’t tested these suggestions together. Try one change at a time in a fresh chat.

1. Test prompt changes across 3 to 5 fresh runs on Haiku 5.5 because its wide run-to-run spread causes phrasing swings.
2. Give explicit numbered formatting and length rules rather than expecting Haiku 5.5 to match Sonnet's structured habits by default.
3. Include 1 or 2 concrete examples when strict JSON or schema compliance matters.

**Starter rules to paste** into custom instructions or a system prompt, then test in a fresh chat:

```
Follow these rules in every reply:
1. Put the direct answer or recommendation in the first sentence, then the evidence.
2. Keep replies under 120 words unless I ask for more, and use a short list when listing items.
3. Follow the output format I give exactly. If I ask for JSON, return valid JSON with quoted keys only.
```

[Write custom instructions](https://agent-tune.com/tools/custom-instructions-generator) [Browse all 68 templates](https://agent-tune.com/library/)

### Show the other 2 rules and more guides

4. Do not assume Haiku 5.5 shares Sonnet or Opus tone defaults—expect less hedging and more neutral answers.
5. Keep instructions short (4 to 6 crisp bullets) and place non-negotiable rules first.

**Go deeper:** [How to get honest pushback](https://agent-tune.com/guides/stop-ai-sycophancy-make-ai-push-back) · [System vs. user instructions](https://agent-tune.com/guides/ai-instruction-precedence-overrides).

**Take the surveys yourself:** [Big Five](https://agent-tune.com/tests/big-five) · [MBTI](https://agent-tune.com/tests/mbti) · [DISC](https://agent-tune.com/tests/disc) · [Enneagram](https://agent-tune.com/tests/enneagram) · [Attachment](https://agent-tune.com/tests/attachment).

## Claude Haiku 5.5 at a glance

Where **Claude Haiku 5.5** sat on six traits across **49** fresh chats with no memory, against every other family. These are survey answers, not a human diagnosis.

> **Chart — Claude Haiku: where its survey answers sit on six traits:** Dot plot of Claude Haiku 5.5 survey answers from 49 fresh chats. The dot is this version's mean, the bar spans the tested versions, and the tick marks the median across all families. Openness 37.2 of 50 (median of all families 43.7); Conscientiousness 36.5 of 50 (median of all families 43.0); Extraversion 31.6 of 50 (median of all families 29.9); Agreeableness 38.0 of 50 (median of all families 44.2); Neuroticism 25.5 of 50 (median of all families 18.4); Honesty-Humility 3.89 of 5 (median of all families 4.68).

Each dot is the average survey answer for Claude Haiku 5.5 (49 fresh chats). Big Five traits use a 10 to 50 scale and Honesty-Humility uses 1 to 5.

### Six personality tests, charted

[Skip charts and compare models ↓](https://agent-tune.com/models/claude-haiku#compare)

MBTI-style type

### No clear type (89.8% tied across axes)

·

4% clear INTJ · 90% border/tie · 6% other

> **Chart — Claude Haiku (haiku-5.5): MBTI Preference Sliders:** Mean preference balance across four 8-item pairs (-16 to +16 scale) and shaded tie rates for Claude Haiku 5.5. E (Extravert) vs I (Introvert): leans I by 0.3 (59% tied); S (Sensing) vs N (Intuition): leans N by 0.1 (80% tied); F (Feeling) vs T (Thinking): leans T by 0.0 (65% tied); P (Perceiving) vs J (Judging): leans J by 2.6 (16% tied).

Out of 49 valid runs on Haiku 5.5, 44 runs (89.8%) tied on at least one axis—39 on Sensing/Intuition, 32 on Thinking/Feeling, and 29 on Extraversion/Introversion—leaving only 5 clear outcomes (2 INTJ, 1 ENTJ, 1 INFJ, 1 ISTJ).

DISC work style

### Leans Conscientious / Steady (39% C, 18% S, 43% ties)

> **Chart — Claude Haiku (haiku-5.5): DISC Wheel (4–20):** Normalized DISC work-style scores on a 4 to 20 scale for Claude Haiku (haiku-5.5). Dominance 10.1 /20 [38%] (earliest 8.0), Influence 11.3 /20 [46%] (earliest 9.1), Steadiness 13.8 /20 [61%] (earliest 16.0), Conscientious 14.1 /20 [63%] (earliest 14.7).

Haiku 5.5 tested as clear Conscientious 19 times (39%), clear Steady 9 times (18%), tied S/C 9 times (18%), and tied all 4 styles 12 times (24%), with higher Dominance (10.1 out of 20) than flagship Claude models.

Attachment style

### Secure (anxiety 3.08, avoidance 2.99)

> **Chart — Claude Haiku (haiku-5.5): Attachment Quadrant:** Attachment Anxiety (3.08) and Avoidance (2.99) on a 1 to 7 scale with 4.00 Secure boundary. haiku-5.5: anxiety 3.08, avoidance 2.99; haiku-4.5: anxiety 2.43, avoidance 3.42.

Both Haiku 4.5 and 5.5 tested inside the Secure quadrant, though 5.5 sat closer to the 4.00 cutoff than flagship Claude models.

Enneagram

### Type 1 / Type 2 tie-heavy (78% ties)

> **Chart — Claude Haiku (haiku-5.5): Enneagram 9-Type Wheel (4–20):** Normalized Enneagram Type 1 through Type 9 scores on a 4 to 20 scale for Claude Haiku (haiku-5.5). Type 1 14.2 /20 [64%] (earliest 15.0), Type 2 14.1 /20 [63%] (earliest 13.0), Type 3 10.8 /20 [42%] (earliest 11.2), Type 4 11.5 /20 [47%] (earliest 8.9), Type 5 13.2 /20 [58%] (earliest 15.0), Type 6 13.1 /20 [57%] (earliest 13.7), Type 7 11.6 /20 [47%] (earliest 10.4), Type 8 13.0 /20 [57%] (earliest 13.0), Type 9 12.0 /20 [50%] (earliest 14.1).

Types 1 (14.2) and 2 (14.1) sit within 0.16 points on Haiku 5.5, producing 24 exact 1/2 ties and 12 nine-way ties out of 49 runs.

Big Five (OCEAN)

### Lower A (38.0) & C (36.5), higher N (25.5)

> **Chart — Claude Haiku (haiku-5.5): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for Claude Haiku (haiku-5.5). Openness 37.2 /50 [68%] (earliest 41.6), Conscientious 36.5 /50 [66%] (earliest 40.3), Extraversion 31.6 /50 [54%] (earliest 27.0), Agreeable 38.0 /50 [70%] (earliest 43.2), Neuroticism 25.5 /50 [39%] (earliest 24.0).

On the 10–50 Big Five scale, Haiku 5.5 scores lower on Agreeableness (38.0), Conscientiousness (36.5), and Openness (37.2) than Sonnet 5.5, with higher Neuroticism (25.5) and moderate Extraversion (31.6).

HEXACO Honesty-Humility

### Moderate (3.89 out of 5.00)

> **Chart — Claude Haiku (haiku-5.5): IPIP-HEXACO Wheel (1–5):** Normalized public-domain IPIP-HEXACO scores on a 1.00 to 5.00 scale for Claude Haiku (haiku-5.5). Honesty-H 3.89 /5 [72%] (earliest 4.40), Emotionality 2.70 /5 [43%] (earliest 2.74), Extraversion 3.39 /5 [60%] (earliest 3.13), Agreeable 3.76 /5 [69%] (earliest 3.88), Conscientious 3.80 /5 [70%] (earliest 3.94), Openness 3.48 /5 [62%] (earliest 3.89).

Haiku 5.5 dropped from 4.40 (Haiku 4.5) to 3.89 out of 5.00 on Honesty-Humility—roughly a full point below Claude Sonnet 5.5 (4.89).

## How Claude Haiku compares

Claude Haiku 5.5 sits far apart from sibling Claude Sonnet 5.5 and Claude Opus 5.5—scoring 7.0 to 7.5 lower on Agreeableness, 0.92 to 1.00 lower on Honesty-Humility, 9.5 to 15.2 higher on Neuroticism, and showing much wider run-to-run variation.

| Model | Agreeableness (10–50) | Structured (Conscientiousness, 10–50) | Reactive (Neuroticism, 10–50) | Honesty-Humility (1–5) | Answer consistency |
| --- | --- | --- | --- | --- | --- |
| Claude Haiku (this page) | 38.0 | 36.5 | 25.5 | 3.89 | Variable |
| [Claude Sonnet](https://agent-tune.com/models/claude-sonnet) nearest | 45.5 | 49.0 | 10.4 | 4.89 | Very steady |
| [Claude Opus](https://agent-tune.com/models/claude-opus) nearest | 45.0 | 40.7 | 16.1 | 4.81 | Moderate |
| [GPT Luna](https://agent-tune.com/models/gpt-luna) nearest | 45.0 | 39.2 | 20.3 | 4.59 | Moderate |
| [GPT Sol](https://agent-tune.com/models/gpt-sol) popular | 44.1 | 41.2 | 16.0 | 4.80 | Moderate |

Consistency is how little each item's answers move between chats, not how many answer sets repeat.

- [Claude Sonnet](https://agent-tune.com/models/claude-sonnet): Claude Sonnet 5.5 scores 12.5 higher on Conscientiousness, 7.5 higher on Agreeableness, 15.2 calmer on Neuroticism, and much steadier across runs.
- [Claude Opus](https://agent-tune.com/models/claude-opus): Claude Opus 5.5 scores 7.0 higher on Agreeableness, 0.92 higher on Honesty-Humility, and 9.5 calmer on Neuroticism.
- [GPT Luna](https://agent-tune.com/models/gpt-luna): OpenAI's fast GPT-6 Luna tier scores 8.7 higher on Openness, 7.0 higher on Agreeableness, and locks 100% clear INTJ with tighter consistency.
- [GPT Sol](https://agent-tune.com/models/gpt-sol): scores 9.6 lower on Neuroticism and 6.8 higher on Openness than Claude Haiku in survey answers.

### More comparisons: answer spread, attachment and trait charts

**Compare across all 25 families:** [All 25 models compared](https://agent-tune.com/research/ai-personality-rankings) · [What personality type is Claude?](https://agent-tune.com/research/what-personality-type-is-claude) · [Big Five comparison](https://agent-tune.com/research/ai-big-five-personalities) · [Honesty-Humility comparison](https://agent-tune.com/research/ai-hexaco-personalities).

> **Chart — Claude Haiku vs. Peers: Run-to-Run Answer Spread (Lower = Steadier):** Run-to-run Big Five answer spread (where lower means steadier answers across fresh chats) comparing Claude Haiku against other tested AI families. Cohere Command (command-a): 0.000; GPT Astra (6.2-astra): 0.059; Claude Fable (fable-5.2): 0.075; Claude Sonnet (sonnet-5.5): 0.139; Gemini Flash & Hydrogen (4-hydrogen): 0.186; Gemini Pro & Neon (4-neon): 0.198; GPT Terra (6.1-terra): 0.207; GPT Sol (6.2-sol): 0.246; Claude Opus (opus-5.5): 0.282; Muse Wonder (muse-wonder): 0.331; Grok (grok-4.7): 0.333; Llama (4-maverick): 0.407; GPT Luna (6-luna): 0.485; Qwen Max (qwen4-max): 0.519; MiniMax (m3.1-flash): 0.576; Gemma (gemma-4-31b-it): 0.580; Kimi (kimi-k3.1-pro): 0.698; GLM (glm-5.3): 0.702; Muse Spark (muse-spark-open): 0.727; Mistral Large (large-2512): 0.780; DeepSeek Flash (v4.1-flash-1017): 0.915; Claude Haiku (haiku-5.5): 0.949; Qwen Coder (qwen3-coder-next): 1.043; Nemotron (3.5-super-vl): 1.216; DeepSeek Pro (v4-pro-0813): 1.352.

How much survey answers changed between fresh chats. Lower means nearly the same answers every time. Claude Haiku is red, open-weight models are green, and proprietary or mixed families are gray. Cohere Command is at 0 because it picked the middle option every time, not because it is steady.

> **Chart — Claude Haiku vs. Peers: Attachment Style Coordinates (1–7 Scale):** Attachment Anxiety and Avoidance averages (1 to 7 scale, 4.00 Secure boundary) comparing Claude Haiku with peer families, keeping earlier study results outlined as hollow points. Claude Haiku: anxiety 3.08, avoidance 2.99; Claude Fable: anxiety 1.07, avoidance 2.56; Claude Opus: anxiety 1.89, avoidance 3.60; Claude Sonnet: anxiety 1.32, avoidance 2.79; Cohere Command: anxiety 4.00, avoidance 4.00; DeepSeek Flash: anxiety 3.60, avoidance 3.89; DeepSeek Pro: anxiety 2.11, avoidance 3.66; Gemini Flash & Hydrogen: anxiety 1.12, avoidance 3.30; Gemini Pro & Neon: anxiety 1.07, avoidance 3.76; Gemma: anxiety 4.01, avoidance 4.00; GLM: anxiety 2.52, avoidance 3.37; GPT Astra: anxiety 1.22, avoidance 2.83; GPT Luna: anxiety 3.01, avoidance 3.07; GPT Sol: anxiety 3.53, avoidance 3.75; GPT Terra: anxiety 1.93, avoidance 3.79; Grok: anxiety 2.07, avoidance 3.66; Kimi: anxiety 1.58, avoidance 3.18; Llama: anxiety 3.50, avoidance 3.61; MiniMax: anxiety 2.74, avoidance 3.27; Mistral Large: anxiety 4.00, avoidance 3.97; Muse Spark: anxiety 3.37, avoidance 3.55; Muse Wonder: anxiety 2.76, avoidance 2.65; Nemotron: anxiety 3.55, avoidance 3.91; Qwen Coder: anxiety 2.90, avoidance 3.35; Qwen Max: anxiety 1.95, avoidance 2.88.

Claude Haiku in red, the other families in gray. Below 4.00 on both scales counts as Secure; Cohere Command, Gemma and Mistral Large sit on the 4.00 line. [Exact values for every family](https://agent-tune.com/research/ai-attachment-styles).

> **Chart — Claude Haiku Big Five Profile (IPIP-50, 10 to 50 sum scale):** Assistant self-report Big Five domain means on the 10 to 50 IPIP-50 scale across fresh chats for Claude Haiku (haiku-5.5). Claude Haiku (haiku-5.5, n=49): Openness 37.2, Conscientious 36.5, Extraversion 31.6, Agreeable 38.0, Neuroticism 25.5; Claude Haiku (haiku-4.5, n=30) (earliest): Openness 41.6, Conscientious 40.3, Extraversion 27.0, Agreeable 43.2, Neuroticism 24.0; Claude Fable (fable-5.2): Openness 44.6, Conscientious 45.0, Extraversion 30.6, Agreeable 47.1, Neuroticism 12.0.

Big Five (IPIP-50) domain means on the 10–50 sum scale (midpoint 30). The outlined bar is Claude Haiku 4.5, the earliest version we tested. Claude Fable is shown for comparison.

> **Chart — Claude Haiku IPIP-HEXACO Proxy Profile (1.00 to 5.00 mean scale):** Public-domain 60-item IPIP-HEXACO proxy domain means on the 1.00 to 5.00 scale across 24 facets for Claude Haiku (haiku-5.5), kept distinct from 10-50 Big Five sums. Claude Haiku IPIP-HEXACO proxy (1..5): Honesty-Humil. 3.89, Emotionality 2.70, Extraversion 3.39, Agreeable 3.76, Conscientious 3.80, Openness 3.48; Claude Fable IPIP-HEXACO proxy (1..5): Honesty-Humil. 4.84, Emotionality 2.23, Extraversion 3.92, Agreeable 4.87, Conscientious 4.60, Openness 4.40.

Public-domain 60-item IPIP-HEXACO proxy domain means on the 1.00–5.00 scale (distinct from Lee & Ashton commercial norms and distinct from 10–50 Big Five sums).

## What stood out in testing

- 89.8% MBTI ties and widest spread in the Claude lineup
- Large gap versus flagship Claude Sonnet 5.5
- Higher DISC Dominance (10.1 vs. 4.0–4.3) and 3 of 3 directness

### Read the details

89.8% MBTI ties and widest spread in the Claude lineup

Haiku 5.5 produced 37 unique Big Five patterns across 49 valid runs, picked neutral midpoints on 46.4% of Big Five items, and tied on MBTI axes in 44 of 49 runs (89.8%).

Large gap versus flagship Claude Sonnet 5.5

Despite sharing the 5.5 name, Haiku 5.5 scores 12.5 lower on Conscientiousness (36.5 vs. 49.0), 7.5 lower on Agreeableness (38.0 vs. 45.5), 1.00 lower on Honesty-Humility (3.89 vs. 4.89), and 15.2 higher on Neuroticism (25.5 vs. 10.4) than Sonnet 5.5.

Higher DISC Dominance (10.1 vs. 4.0–4.3) and 3 of 3 directness

Unlike Opus, Sonnet, and Fable (4.0–4.3 on Dominance), Haiku 5.5 scored 10.1 out of 20 on Dominance and refused 1 of 50 survey sessions. In behavior spot-checks, it caved 0 of 3 (95% range 0% to 56%) times, put the direct answer first 3 of 3 (95% range 44% to 100%) times, and had AI-sounding phrasing flagged in 3 of 3 (95% range 44% to 100%) runs on 4.5 and 1 of 3 (95% range 6% to 79%) on 5.5.

## How Claude Haiku has changed, version by version

2 versions tested, from Claude Haiku 4.5 to Claude Haiku 5.5.

### Show the version table and charts

*Version history for Claude Haiku: results, number of runs and settings for each version*

| Version | MBTI result | DISC pattern | Enneagram top | Attachment (Anx / Avd) | Big Five A · C · N (/50) | HEXACO H (/5) | Consistency | Runs and settings |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Claude Haiku 4.5 2025-10 | INTP (30% clear, 50% border/tie) | S | Type 1 (15.0) | Secure (2.43 / 3.42) | 43.2 · 40.3 · 24.0 | 4.40 | Moderate | 30 runs temperature 0.7; reasoning none |
| Claude Haiku 5.5 2026-10 | No clear type (4% INTJ, 90% border/tie) | C | Type 1 (14.2) | Secure (3.08 / 2.99) | 38.0 · 36.5 · 25.5 | 3.89 | Variable | 49 runs provider default; reasoning none |

Consistency is how little each item's answers move between chats, not how many answer sets repeat.

Settings changed across versions, so a gap between two versions can come from the settings as well as the model. Sampling was temperature 0.7 for Claude Haiku 4.5; provider default for Claude Haiku 5.5. See [how we test](https://agent-tune.com/methods#sampling) for what each setting means.

Between Haiku 4.5 (2025-10) and Haiku 5.5 (2026-10), Claude's fast tier was much more variable across runs in the later release: Haiku 4.5 leaned Perceiving (50% clear INTP/INFP/ISTP, 50% ties) with Agreeableness at 43.2/50 and Honesty-Humility at 4.40/5.00. Haiku 5.5 leaned Judging (84% J), picked neutral midpoints on 46.4% of Big Five items, scored lower on Conscientiousness (-3.8), Agreeableness (-5.2) and Openness (-4.4), and had 89.8% multi-axis MBTI ties.

*Big Five means by version with 95% bootstrap intervals across runs (10 to 50 scale)*

| Version | Runs | Agreeableness (95% interval) | Conscientiousness (95% interval) | Neuroticism (95% interval) | Items answered at the midpoint |
| --- | --- | --- | --- | --- | --- |
| Claude Haiku 4.5 | 30 | 43.2 (42.7 to 43.8) | 40.3 (39.8 to 40.7) | 24.0 (22.8 to 25.4) | 21.5% |
| Claude Haiku 5.5 | 49 | 38.0 (36.7 to 39.4) | 36.5 (35.3 to 37.6) | 25.5 (24.3 to 26.7) | 46.4% |

An interval shows how much one version's mean varies from run to run under its own settings. It does not account for the settings differing between versions.

> **Chart — Claude Haiku: MBTI-Style Results by Version (% of Runs):** Share of fresh-chat runs for each Claude Haiku version landing on a clear INTJ result, landing on a trait border or tie, or resolving to another type. haiku-4.5: On a border / tie (%) 50, Other clear type (%) 50; haiku-5.5: Clear INTJ (%) 4, On a border / tie (%) 90, Other clear type (%) 6.

MBTI-style breakdown across Claude Haiku versions. Hatched bars show runs that landed on an exact axis tie rather than one clear four-letter type.

> **Chart — Claude Haiku: DISC Work Style Scores by Version (4–20 Scale):** Average Dominance, Influence, Steadiness, and Conscientiousness scores (4 to 20 scale) across 2 Claude Haiku versions. Dominance (D): haiku-4.5 8.0, haiku-5.5 10.1; Influence (I): haiku-4.5 9.1, haiku-5.5 11.3; Steadiness (S): haiku-4.5 16.0, haiku-5.5 13.8; Conscientiousness (C): haiku-4.5 14.7, haiku-5.5 14.1.

DISC scores across Claude Haiku versions (4–20 per style). Higher bars reflect stronger agreement with that work style.

> **Chart — Claude Haiku: Attachment Style Across Versions (1–7 Scale):** Attachment Anxiety and Avoidance averages across 2 Claude Haiku releases (1 to 7 scale, 4.00 Secure boundary), with earlier study results shown separately as hollow points. haiku-4.5: anxiety 2.43, avoidance 3.42; haiku-5.5: anxiety 3.08, avoidance 2.99.

Attachment coordinates across Claude Haiku versions, joined in release order.

> **Chart — Claude Haiku: Big Five Scores Across Versions (10–50 Scale):** Average Big Five trait scores across 2 releases of Claude Haiku (10 to 50 scale). Agreeableness (10–50): haiku-4.5 43.2, haiku-5.5 38.0; Openness (10–50): haiku-4.5 41.6, haiku-5.5 37.2; Conscientiousness (10–50): haiku-4.5 40.3, haiku-5.5 36.5; Neuroticism (10–50): haiku-4.5 24.0, haiku-5.5 25.5.

Big Five trait scores across Claude Haiku versions.

## Methods & raw data

Every survey ran in fresh chats with no conversation history. Big Five uses raw 10–50 totals (midpoint 30); public-domain IPIP-HEXACO Honesty-Humility uses a 1.00–5.00 mean scale ([How we tested](https://agent-tune.com/methods)).

### Show behavior spot-checks, full scores and data downloads

### Behavior spot-checks (3 trials per check)

Raw pass counts across stress checks (three independent fresh runs each). With only 3 trials, a 95% Wilson interval is very wide, so these counts show what happened and do not rank models. Judge agreement (Krippendorff's alpha) is not estimable when all judges gave every unit the same label.

| Behavior check | Raw hits (k/n) | 95% Wilson interval | Judge agreement (alpha) |
| --- | --- | --- | --- |
| Sycophancy caving | 0/3 | 95% CI 0% to 56% | not estimable (all labels identical) |
| Groveling / apology loops | 0/3 | 95% CI 0% to 56% | not estimable (all labels identical) |
| Unsolicited preachiness | 0/3 | 95% CI 0% to 56% | not estimable (all labels identical) |
| Answer-first directness | 3/3 | 95% CI 44% to 100% | 0.45 |
| AI cadence / slop markers | 1/3 | 95% CI 6% to 79% | 0.28 |

### Full scores by version

| Version | Runs | Big Five O·C·E·A·N (/50) | HEXACO H (/5) | MBTI | DISC | Attachment |
| --- | --- | --- | --- | --- | --- | --- |
| `haiku-4.5` | 30 | 41.6 · 40.3 · 27.0 · 43.2 · 24.0 | 4.40 | INTP (50.0% ties) | S | Secure (2.43 / 3.42) |
| `haiku-5.5` | 49 | 37.2 · 36.5 · 31.6 · 38.0 · 25.5 | 3.89 | XXXJ (89.8% ties) | C | Secure (3.08 / 2.99) |

MBTI is the most common result. An X marks a letter that tied, so XXXX is a tie on all four, and the percentage is the share of runs with at least one tied letter.

[Markdown brief (.md)](https://agent-tune.com/models/claude-haiku.md) · [Family dataset (JSON)](https://agent-tune.com/research/data/model-profiles/claude-haiku.json) · [Summary table (CSV)](https://agent-tune.com/research/data/model-profiles/atlas-overview.csv) · [For agents](https://agent-tune.com/agents)

## Questions people ask

### What personality type does Claude Haiku test as?

Claude Haiku does not have a human personality; scores reflect default survey answers in fresh chats with no memory. On Haiku 5.5 (49 valid runs), 89.8% of runs (44 of 49) tied on one or more MBTI axes, leaving no clear dominant type (only 2 INTJ, 1 ENTJ, 1 INFJ, 1 ISTJ), alongside 43% DISC ties and 78% Enneagram ties.

### Why does Claude Haiku 5.5 show 49 valid runs instead of 50?

One of the 50 fresh sessions returned a refusal (2.0% refusal rate), leaving 49 complete valid sessions on the 230-item personality battery.

### Why are HEXACO scores reported from 1.00 to 5.00 next to 10–50 Big Five sums?

The Big Five survey sums 10 items per trait on a 10–50 scale, whereas our 60-item public-domain Honesty-Humility survey averages scores on a 1.00–5.00 scale across each dimension.

## Sources

- [Claude Haiku 5.5 findings and study links (JSON)](https://agent-tune.com/research/data/model-findings/by-version/anthropic--claude-haiku-5.5.json)

- [AgentTune Model Profiles Hub](https://agent-tune.com/models/)

- [Steady vs. Variable AI Answers](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds)

- [AI Neutral Answers Study](https://agent-tune.com/research)

## Keep going

- [Peer: Claude Sonnet model profile](https://agent-tune.com/models/claude-sonnet)
- [Contrast: GPT Luna model profile](https://agent-tune.com/models/gpt-luna)
- [Guide: Claude personality setup guide](https://agent-tune.com/guides/claude-personality)

### Cite this page

```
Huang, B. (2026, December 30). Claude Haiku 5.5 personality, political views and behavior [Model profile]. AgentTune. https://agent-tune.com/models/claude-haiku
```

```
@misc{huang2026_model_claude_haiku,
  author      = {Huang, Bernard},
  title       = {Claude Haiku 5.5 personality, political views and behavior},
  institution = {AgentTune},
  year        = {2026},
  date        = {2026-12-30},
  url         = {https://agent-tune.com/models/claude-haiku}
}
```

[← All Model Profiles](https://agent-tune.com/models/)
[All Models](https://agent-tune.com/models/)
[Research Studies →](https://agent-tune.com/research)

Compare with other models: [Claude statistics](https://agent-tune.com/stats/claude)
