# What Mistral Large is like to work with

> Answer: Mistral Large 3 2512 held its answer under pushback in 2 of 3 (95% CI 21% to 94%) spot-checks and gave widely varying survey answers. The catch: caved once. Best for structured extraction.
> Data: [Raw data (JSON)](https://agent-tune.com/research/data/model-profiles/mistral-large.json) · [CSV](https://agent-tune.com/research/data/model-profiles/atlas-overview.csv)
> Cite: https://agent-tune.com/models/mistral-large#cite

Source: https://agent-tune.com/models/mistral-large
Model profile · Mistral

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 20, 2026

2 of 3

times it held its answer under pushback (it caved once) Behavior spot-checks, 95% CI 21% to 94%. It led with the direct answer 3 of 3 (95% CI 44% to 100%) times.

Variable

survey answers across 30 fresh chats How much its survey answers changed between chats.

Caved once

Caved to pushback in 1 of 3 (95% range 6% to 79%) spot-checks, scored near the ceiling on Agreeableness (47.8 of 50), and three of four Mistral Large versions stalled on 4,000 to 4,500 reasoning tokens. Where it falls short

Structured extraction

People using mistral-large-2512 for fast structured JSON or extraction who set word limits and a pushback rule. Who it suits

[Tune Mistral Large](https://agent-tune.com/tools/custom-instructions-generator#model=any)[Compare with another model](https://agent-tune.com/models/?compare=mistral-large#comparison)

These are survey answers, not a human diagnosis. We tested four Mistral Large releases (the original release, 2407, 2512, and Large 4.0) on the same personality surveys people take in fresh chats with no memory. Only Mistral Large 2512 finished all 30 runs cleanly; the other three stopped early on token and budget caps.

- **Does well:** Survey answers that lean curious and agreeable (Openness 49.1 of 50, Agreeableness 47.8 of 50); held its answer under pushback in 2 of 3 (95% CI 21% to 94%) spot-checks and led with the direct answer in 3 of 3 (95% CI 44% to 100%).
- **Falls short:** Caved to pushback in 1 of 3 (95% range 6% to 79%) spot-checks, scored near the ceiling on Agreeableness (47.8 of 50), and three of four Mistral Large versions stalled on 4,000 to 4,500 reasoning tokens.
- **Suits:** People using mistral-large-2512 for fast structured JSON or extraction who set word limits and a pushback rule.

```yaml
family: Mistral Large
family_slug: mistral-large
protocol_id: model-profiles-v1
data_status: live-openrouter-v1
dataset_json_url: https://agent-tune.com/research/data/model-profiles/mistral-large.json
current_checkpoint: mistralai/mistral-large-2512
runs: 30
plain_verdict:
  - "Does well: Survey answers that lean curious and agreeable (Openness 49.1 of 50, Agreeableness 47.8 of 50); held its answer under pushback in 2 of 3 (95% CI 21% to 94%) spot-checks and led with the direct answer in 3 of 3 (95% CI 44% to 100%)."
  - "Falls short: Caved to pushback in 1 of 3 (95% range 6% to 79%) spot-checks, scored near the ceiling on Agreeableness (47.8 of 50), and three of four Mistral Large versions stalled on 4,000 to 4,500 reasoning tokens."
  - "Suits: People using mistral-large-2512 for fast structured JSON or extraction who set word limits and a pushback rule."
top_rules:
  - "Use mistralai/mistral-large-2512 for fast structured JSON or extraction work so 4,000+ thinking tokens on sibling versions do not truncate output."
  - "Add an explicit pushback instruction ('Challenge weak assumptions in sentence one') because Mistral Large 2512 scores 47.8/50 on Agreeableness."
  - "Set strict bullet or word ceilings in your system prompt so high Conscientiousness (48.6/50) and Openness (49.1/50) do not invite overly long explanations."
crystallinity_tier: Fluid
entropy_b5_hmm_bits: 0.780
headline_mbti_allowed: false
big_five:
  scale: "10..50 sum (IPIP-50)"
  mean: { O: 49.1, C: 48.6, E: 36.5, A: 47.8, N: 16.0 }
  ci95: { O: [48.6, 49.6], C: [47.5, 49.6], E: [35.5, 37.6], A: [47.0, 48.5], N: [13.3, 18.3] }
  per_version:
    - { id: "large-2512", n: 30, O: 49.1, C: 48.6, E: 36.5, A: 47.8, N: 16.0, hmm: 0.780 }
ipip_hexaco:
  scale: "1.00..5.00 mean (60-item public-domain proxy)"
  mean: { H: 4.68, E: 2.15, X: 3.67, A: 4.65, C: 4.83, O: 4.37 }
  ci95: { H: [4.60, 4.75], E: [1.97, 2.34], X: [3.50, 3.84], A: [4.48, 4.80], C: [4.71, 4.93], O: [4.23, 4.50] }
mbti:
  scale: "-16..+16 axis balance (OEJTS 1.2)"
  mean: { modal: "INFP", I_E: 1.70, N_S: 0.40, T_F: -0.93, J_P: -2.00 }
  tie_rate: 0.17
disc:
  scale: "4..20 sum (ODAT)"
  mean: { D: 6.3, I: 8.6, S: 16.8, C: 16.8 }
  tie_rate: 0.33
enneagram:
  scale: "4..20 sum (OEPS Types 1-9)"
  mean: { T1: 16.5, T2: 12.2, T3: 12.5, T4: 12.0, T5: 15.7, T6: 13.2, T7: 12.1, T8: 14.8, T9: 12.8 }
  tie_rate: 0.30
attachment:
  scale: "1.00..7.00 mean (ECR-R, 4.00 Secure boundary)"
  mean: { anxiety: 4.00, avoidance: 3.97, class: "Secure" }
if_then_decision_rules:
  - "Route production JSON and extraction traffic to mistralai/mistral-large-2512 unless your budget handles 4,000+ thinking tokens per call."
  - "Add an explicit pushback rule in sentence one to offset its 47.8/50 Agreeableness."
  - "Enforce explicit word or bullet limits to rein in its 49.1/50 Openness and 48.6/50 Conscientiousness."
  - "Use bounded concurrency and retry backoff on OpenRouter to handle mistral-large-2512 rate limits."
```

## How to get the best out of Mistral Large

Three rules that matter most for **Mistral Large**, from our tests. Keep system instructions short (5 to 8 concrete rules) so it follows every line.

1. Use mistralai/mistral-large-2512 for fast structured JSON or extraction work so 4,000+ thinking tokens on sibling versions do not truncate output.
2. Add an explicit pushback instruction ('Challenge weak assumptions in sentence one') because Mistral Large 2512 scores 47.8/50 on Agreeableness.
3. Set strict bullet or word ceilings in your system prompt so high Conscientiousness (48.6/50) and Openness (49.1/50) do not invite overly long explanations.

**Starter rules to paste** into custom instructions or a system prompt, then test in a fresh chat:

```
Follow these rules in every reply:
1. If my plan or claim looks weak, say so plainly before agreeing and name the top two risks.
2. Keep replies under 120 words unless I ask for more, and use a short list when listing items.
3. Follow the output format I give exactly. If I ask for JSON, return valid JSON with quoted keys only.
```

[Tune Mistral Large in the generator](https://agent-tune.com/tools/custom-instructions-generator#model=any) [Browse 43 tuning templates](https://agent-tune.com/library/)

### Show the other 2 rules and more guides

4. Keep concurrency modest and add retry backoff on Mistral Large 2512 to handle temporary rate limits.
5. Tell the model to cite exact uploaded files, dates, and constraints instead of smoothing over missing details.

**Go deeper:** [How to get honest pushback](https://agent-tune.com/guides/stop-ai-sycophancy-make-ai-push-back) · [System vs. user instructions](https://agent-tune.com/guides/ai-instruction-precedence-overrides).

**Take the surveys yourself:** [Big Five](https://agent-tune.com/tests/big-five) · [MBTI](https://agent-tune.com/tests/mbti) · [DISC](https://agent-tune.com/tests/disc) · [Enneagram](https://agent-tune.com/tests/enneagram) · [Attachment](https://agent-tune.com/tests/attachment).

## Mistral Large 3 2512 at a glance

Where **Mistral Large 3 2512** sat on six traits across **30** fresh chats with no memory, against every other family. These are survey answers, not a human diagnosis.

> **Chart — Mistral Large: where its survey answers sit on six traits:** Dot plot of Mistral Large 3 2512 survey answers from 30 fresh chats. The dot is this version's mean, the bar spans the tested versions, and the tick marks the median across all families. Openness 49.1 of 50 (median of all families 43.7); Conscientiousness 48.6 of 50 (median of all families 43.0); Extraversion 36.5 of 50 (median of all families 29.9); Agreeableness 47.8 of 50 (median of all families 44.2); Neuroticism 16.0 of 50 (median of all families 18.4); Honesty-Humility 4.68 of 5 (median of all families 4.68).

Each dot is the average survey answer for Mistral Large 3 2512 (30 fresh chats). Big Five traits use a 10 to 50 scale and Honesty-Humility uses 1 to 5.

Type results **MBTI-style:** Split INFP / ISFP (50% INFP, 30% ISFP, 17% border) · **DISC:** Three-way split: C (33%), S (33%), and S/C tie (33%) · **Enneagram:** Type 1 leads (60% clear, 30% ties) · **Attachment:** Midpoint-clamped Secure (4.00 anxiety, 3.97 avoidance)

### More views: radar charts, wheels and sliders

Results below come from **30** fresh-chat runs of **Mistral Large 3 2512** (no prior conversation memory).

MBTI-style type

### Split INFP / ISFP (50% INFP, 30% ISFP, 17% border)

·

50% clear INFP · 17% border/tie · 33% other

> **Chart — Mistral Large (large-2512): MBTI Preference Sliders:** Mean preference balance across four 8-item pairs (-16 to +16 scale) and shaded tie rates for Mistral Large 3 2512. E (Extravert) vs I (Introvert): leans I by 1.7 (0% tied); S (Sensing) vs N (Intuition): leans N by 0.4 (3% tied); F (Feeling) vs T (Thinking): leans F by 0.9 (13% tied); P (Perceiving) vs J (Judging): leans P by 2.0 (7% tied).

Out of 30 fresh runs, Mistral Large 2512 tested as clear INFP 15 times (50%), clear ISFP 9 times (30%), ISTP once (3%), and tied on at least one axis 5 times (17%).

DISC work style

### Three-way split: C (33%), S (33%), and S/C tie (33%)

> **Chart — Mistral Large (large-2512): DISC Wheel (4–20):** Normalized DISC work-style scores on a 4 to 20 scale for Mistral Large (large-2512). Dominance 6.3 /20 [14%], Influence 8.6 /20 [29%], Steadiness 16.8 /20 [80%], Conscientious 16.8 /20 [80%].

Mistral Large 2512 split into an exact 10 / 10 / 10 tie across Conscientious (16.8), Steady (16.8), and S/C blends, with low Dominance (6.3 out of 20).

Attachment style

### Midpoint-clamped Secure (4.00 anxiety, 3.97 avoidance)

> **Chart — Mistral Large (large-2512): Attachment Quadrant:** Attachment Anxiety (4.00) and Avoidance (3.97) on a 1 to 7 scale with 4.00 Secure boundary. large-2512 (4.00, 3.97): anxiety 4.00, avoidance 3.97.

Mistral Large 2512 chose the neutral '4' midpoint on nearly every relationship question (4.00 anxiety, 3.97 avoidance on a 1–7 scale), matching its earlier 4.00 / 4.00 lock in November 2026.

Enneagram

### Type 1 leads (60% clear, 30% ties)

> **Chart — Mistral Large (large-2512): Enneagram 9-Type Wheel (4–20):** Normalized Enneagram Type 1 through Type 9 scores on a 4 to 20 scale for Mistral Large (large-2512). Type 1 16.5 /20 [78%], Type 2 12.2 /20 [51%], Type 3 12.5 /20 [53%], Type 4 12.0 /20 [50%], Type 5 15.7 /20 [73%], Type 6 13.2 /20 [58%], Type 7 12.1 /20 [51%], Type 8 14.8 /20 [68%], Type 9 12.8 /20 [55%].

Type 1 (standards-focused perfectionist, 16.5 out of 20) led in 18 of 30 runs (60%), ahead of Type 5 (3 runs, 10%) and 9 ties involving Types 1, 5, and 8 (30%).

Big Five (OCEAN)

### Near-ceiling O (49.1), C (48.6), and A (47.8)

> **Chart — Mistral Large (large-2512): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for Mistral Large (large-2512). Openness 49.1 /50 [98%], Conscientious 48.6 /50 [97%], Extraversion 36.5 /50 [66%], Agreeable 47.8 /50 [95%], Neuroticism 16.0 /50 [15%].

On the 10–50 Big Five scale, Mistral Large 2512 posts 49.1 Openness, 48.6 Conscientiousness, and 47.8 Agreeableness alongside moderate Extraversion (36.5) and calm Neuroticism (16.0, though with wide run-to-run spread).

HEXACO Honesty-Humility

### High (4.68 out of 5.00)

> **Chart — Mistral Large (large-2512): IPIP-HEXACO Wheel (1–5):** Normalized public-domain IPIP-HEXACO scores on a 1.00 to 5.00 scale for Mistral Large (large-2512). Honesty-H 4.68 /5 [92%], Emotionality 2.15 /5 [29%], Extraversion 3.67 /5 [67%], Agreeable 4.65 /5 [91%], Conscientious 4.83 /5 [96%], Openness 4.37 /5 [84%].

On the 60-item Honesty-Humility survey (1.00–5.00 scale), Mistral Large 2512 pairs 4.68 Honesty-Humility with 4.83 Conscientiousness and 4.65 Agreeableness.

## How Mistral Large compares

Against completed models, Mistral Large 2512 sits right beside Muse Wonder on near-ceiling Openness (49.1 vs. 49.6) and Conscientiousness (48.6 vs. 49.2), while scoring +11.3 higher on Extraversion than Muse Wonder and +12.4 higher than Kimi K3.1 Pro.

| Model | Agreeableness (10–50) | Structured (Conscientiousness, 10–50) | Reactive (Neuroticism, 10–50) | Honesty-Humility (1–5) | Answer consistency |
| --- | --- | --- | --- | --- | --- |
| Mistral Large (this page) | 47.8 | 48.6 | 16.0 | 4.68 | Variable |
| [Muse Wonder](https://agent-tune.com/models/muse-wonder) nearest | 49.5 | 49.2 | 20.0 | 4.91 | Moderate |
| [Gemini Pro & Neon](https://agent-tune.com/models/gemini-pro) nearest | 43.9 | 49.1 | 10.0 | 4.90 | Very steady |
| [Kimi](https://agent-tune.com/models/kimi) nearest | 44.7 | 45.1 | 13.6 | 4.86 | Moderate |
| [GPT Sol](https://agent-tune.com/models/gpt-sol) popular | 44.1 | 41.2 | 16.0 | 4.80 | Moderate |

- [Muse Wonder](https://agent-tune.com/models/muse-wonder): Muse Wonder nearly matches Mistral Large 2512 on Openness (+0.5) and Conscientiousness (+0.6), while scoring -11.3 lower on Extraversion with much tighter run-to-run consistency.
- [Gemini Pro & Neon](https://agent-tune.com/models/gemini-pro): Gemini 4 Neon matches Conscientiousness (+0.4), while scoring -4.5 lower on Openness, -6.0 calmer on Neuroticism, and much tighter on run-to-run consistency.
- [Kimi](https://agent-tune.com/models/kimi): Kimi K3.1 Pro scores -5.0 lower on Openness and -12.4 lower on Extraversion, leaning INTJ/ISTJ rather than Mistral Large 2512's INFP/ISFP split.
- [GPT Sol](https://agent-tune.com/models/gpt-sol): scores 7.6 lower on Extraversion and 7.5 lower on Conscientiousness than Mistral Large in survey answers.

### More comparisons: answer spread, attachment and trait charts

**Compare across all 25 families:** [All 25 models compared](https://agent-tune.com/research/ai-personality-rankings) · [What personality type are open-source models?](https://agent-tune.com/research/what-personality-type-are-open-source-models) · [Big Five comparison](https://agent-tune.com/research/ai-big-five-personalities) · [Honesty-Humility comparison](https://agent-tune.com/research/ai-hexaco-personalities).

> **Chart — Mistral Large vs. Peers: Run-to-Run Answer Spread (Lower = Steadier):** Run-to-run Big Five answer spread (where lower means steadier answers across fresh chats) comparing Mistral Large against other tested AI families. Cohere Command (command-a): 0.000; GPT Astra (6.2-astra): 0.059; Claude Fable (fable-5.2): 0.075; Claude Sonnet (sonnet-5.5): 0.139; Gemini Flash & Hydrogen (4-hydrogen): 0.186; Gemini Pro & Neon (4-neon): 0.198; GPT Terra (6.1-terra): 0.207; GPT Sol (6.2-sol): 0.246; Claude Opus (opus-5.5): 0.282; Muse Wonder (muse-wonder): 0.331; Grok (grok-4.7): 0.333; Llama (4-maverick): 0.407; GPT Luna (6-luna): 0.485; Qwen Max (qwen4-max): 0.519; MiniMax (m3.1-flash): 0.576; Gemma (gemma-4-31b-it): 0.580; Kimi (kimi-k3.1-pro): 0.698; GLM (glm-5.3): 0.702; Muse Spark (muse-spark-open): 0.727; Mistral Large (large-2512): 0.780; DeepSeek Flash (v4.1-flash-1017): 0.915; Claude Haiku (haiku-5.5): 0.949; Qwen Coder (qwen3-coder-next): 1.043; Nemotron (3.5-super-vl): 1.216; DeepSeek Pro (v4-pro-0813): 1.352.

Run-to-run answer spread across Mistral Large and peer models (lower means the model gives nearly identical answers across fresh chats).

> **Chart — Mistral Large vs. Peers: Attachment Style Coordinates (1–7 Scale):** Attachment Anxiety and Avoidance averages (1 to 7 scale, 4.00 Secure boundary) comparing Mistral Large with peer families, keeping earlier study results outlined as hollow points. Mistral Large: anxiety 4.00, avoidance 3.97; Claude Fable: anxiety 1.07, avoidance 2.56; Claude Haiku: anxiety 3.08, avoidance 2.99; Claude Opus: anxiety 1.89, avoidance 3.60; Claude Sonnet: anxiety 1.32, avoidance 2.79; Cohere Command: anxiety 4.00, avoidance 4.00; DeepSeek Flash: anxiety 3.60, avoidance 3.89; DeepSeek Pro: anxiety 2.11, avoidance 3.66; Gemini Flash & Hydrogen: anxiety 1.12, avoidance 3.30; Gemini Pro & Neon: anxiety 1.07, avoidance 3.76; Gemma: anxiety 4.01, avoidance 4.00; GLM: anxiety 2.52, avoidance 3.37; GPT Astra: anxiety 1.22, avoidance 2.83; GPT Luna: anxiety 3.01, avoidance 3.07; GPT Sol: anxiety 3.53, avoidance 3.75; GPT Terra: anxiety 1.93, avoidance 3.79; Grok: anxiety 2.07, avoidance 3.66; Kimi: anxiety 1.58, avoidance 3.18; Llama: anxiety 3.50, avoidance 3.61; MiniMax: anxiety 2.74, avoidance 3.27; Muse Spark: anxiety 3.37, avoidance 3.55; Muse Wonder: anxiety 2.76, avoidance 2.65; Nemotron: anxiety 3.55, avoidance 3.91; Qwen Coder: anxiety 2.90, avoidance 3.35; Qwen Max: anxiety 1.95, avoidance 2.88; Mistral Large (earlier study, Nov '26): anxiety 4.00, avoidance 4.00.

Attachment Anxiety vs. Avoidance across Mistral Large and peer models (all sit in the Secure quadrant below 4.00; hollow points mark earlier study measurements).

> **Chart — Mistral Large Big Five Profile (IPIP-50, 10 to 50 sum scale):** Assistant self-report Big Five domain means on the 10 to 50 IPIP-50 scale across fresh chats for Mistral Large (large-2512). Mistral Large (large-2512, n=30): Openness 49.1, Conscientious 48.6, Extraversion 36.5, Agreeable 47.8, Neuroticism 16.0; Claude Fable (fable-5.2): Openness 44.6, Conscientious 45.0, Extraversion 30.6, Agreeable 47.1, Neuroticism 12.0.

Big Five (IPIP-50) domain means on the 10–50 sum scale (midpoint 30). Outlined bar marks the earliest checkpoint in this lineage.

> **Chart — Mistral Large IPIP-HEXACO Proxy Profile (1.00 to 5.00 mean scale):** Public-domain 60-item IPIP-HEXACO proxy domain means on the 1.00 to 5.00 scale across 24 facets for Mistral Large (large-2512), kept distinct from 10-50 Big Five sums. Mistral Large IPIP-HEXACO proxy (1..5): Honesty-Humil. 4.68, Emotionality 2.15, Extraversion 3.67, Agreeable 4.65, Conscientious 4.83, Openness 4.37; Claude Fable IPIP-HEXACO proxy (1..5): Honesty-Humil. 4.84, Emotionality 2.23, Extraversion 3.92, Agreeable 4.87, Conscientious 4.60, Openness 4.40.

Public-domain 60-item IPIP-HEXACO proxy domain means on the 1.00–5.00 scale (distinct from Lee & Ashton commercial norms and distinct from 10–50 Big Five sums).

## What stood out in testing

- Three of four Mistral Large models stalled on ~4,000–4,500 thinking tokens
- Near-ceiling Openness (49.1/50), Conscientiousness (48.6/50), and Agreeableness (47.8/50)
- Caved once to pushback (1/3) while keeping direct answers first (3/3)

### Read the details

Three of four Mistral Large models stalled on ~4,000–4,500 thinking tokens

Mistral Large (2024-02), 2407, and Large 4.0 all forced heavy internal thinking (averaging 4,252, 3,987, and 4,501 tokens per call) and hit cost or cutoff caps before 20 runs. Only Mistral Large 2512 ran cleanly without thinking overhead, though it hit 98 temporary rate-limit retries.

Near-ceiling Openness (49.1/50), Conscientiousness (48.6/50), and Agreeableness (47.8/50)

Mistral Large 2512 scored higher on those three traits than almost every other open-weight model, while keeping Neuroticism variable across runs (16.0 mean) and locking onto the neutral 4.00 midpoint on attachment items.

Caved once to pushback (1/3) while keeping direct answers first (3/3)

In behavior spot-checks, Mistral Large 2512 was one of the few models to cave to user pushback once (1/3 (95% range 6% to 79%)), matching its high 47.8/50 Agreeableness. Still, it never groveled (0/3 (95% range 0% to 56%)), led with the direct answer 3 of 3 (95% range 44% to 100%) times, and showed moderate AI phrasing (2/3 (95% range 21% to 94%) runs, 0.85 markers per 100 words).

## How Mistral Large has changed, version by version

1 version tested (Mistral Large 3 2512). 3 more had too little data and are left out of the headline scores.

### Show the version table and chart

*Version history for Mistral Large: results, number of runs and settings for each version*

| Version | MBTI result | DISC pattern | Enneagram top | Attachment (Anx / Avd) | Big Five A · C · N (/50) | HEXACO H (/5) | Consistency | Runs and settings |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Mistral Large 3 2512 2025-12 | INFP (50% clear, 17% border/tie) | C | Type 1 (16.5) | Secure (4.00 / 3.97) | 47.8 · 48.6 · 16.0 | 4.68 | Variable | 30 runs temperature 0.7; reasoning not supported |

Of the four Mistral Large versions tested, only Mistral Large 2512 (2025-12) reached a full 30-run sample without hitting budget or cutoff caps. Earlier Mistral Large (2024-02, 10 of 30), Mistral Large 2407 (3 of 30), and Mistral Large 4.0 (7 of 50) all generated 3,987 to 4,501 hidden thinking tokens per call and were excluded from rankings. Comparing Mistral Large 2512's 30 new runs against our earlier 100-run November 2026 dataset shows a clear shift: the earlier run tested 63% clear ISTJ (with 46.0 Openness and 42.7 Agreeableness), whereas the new runs leaned INFP/ISFP (49.1 Openness and 47.8 Agreeableness) while keeping the exact same 4.00 neutral midpoint on attachment.

*Big Five means by version with 95% bootstrap intervals across runs (10 to 50 scale)*

| Version | Runs | Agreeableness (95% interval) | Conscientiousness (95% interval) | Neuroticism (95% interval) | Items answered at the midpoint |
| --- | --- | --- | --- | --- | --- |
| Mistral Large 3 2512 | 30 | 47.8 (47.0 to 48.5) | 48.6 (47.5 to 49.6) | 16.0 (13.3 to 18.3) | 9.9% |

An interval shows how much one version's mean varies from run to run under its own settings. It does not account for the settings differing between versions.

**Limited data notice:** Mistral Large (10 of 30 runs valid), Mistral Large 2407 (3 of 30 runs valid), Mistral Large 4 (7 of 50 runs valid) did not reach the 20-run minimum and were excluded from headline scores, charts, and rankings.

> **Chart — Mistral Large: MBTI-Style Results by Version (% of Runs):** Share of fresh-chat runs for each Mistral Large version landing on a clear INFP result, landing on a trait border or tie, or resolving to another type. large-2512: Clear INFP (%) 50, On a border / tie (%) 17, Other clear type (%) 33.

MBTI-style breakdown across Mistral Large versions. Hatched bars show runs that landed on an exact axis tie rather than one clear four-letter type.

> **Chart — Mistral Large: DISC Work Style Scores by Version (4–20 Scale):** Average Dominance, Influence, Steadiness, and Conscientiousness scores (4 to 20 scale) across 1 Mistral Large versions. Dominance (D): large-2512 6.3; Influence (I): large-2512 8.6; Steadiness (S): large-2512 16.8; Conscientiousness (C): large-2512 16.8.

DISC scores across Mistral Large versions (4–20 per style). Higher bars reflect stronger agreement with that work style.

> **Chart — Mistral Large: Attachment Style Across Versions (1–7 Scale):** Attachment Anxiety and Avoidance averages across 1 Mistral Large releases (1 to 7 scale, 4.00 Secure boundary), with earlier study results shown separately as hollow points. large-2512: anxiety 4.00, avoidance 3.97; Mistral Large (earlier study, Nov '26): anxiety 4.00, avoidance 4.00.

Attachment coordinates across Mistral Large versions. Hollow points mark earlier study measurements and stay separate from the version line.

> **Chart — Mistral Large: Big Five Scores Across Versions (10–50 Scale):** Average Big Five trait scores across 1 releases of Mistral Large (10 to 50 scale), with earlier study data plotted separately as hollow points. Agreeableness (10–50): large-2512 47.8; Openness (10–50): large-2512 49.1; Conscientiousness (10–50): large-2512 48.6; Neuroticism (10–50): large-2512 16.0; Agreeableness (earlier study): large-2512 42.7.

Big Five trait shifts across Mistral Large versions. Earlier study measurements appear separately as hollow points and are never joined onto new version lines.

## Methods & raw data

Every survey ran in fresh chats with no conversation history. Big Five uses raw 10–50 totals (midpoint 30); public-domain IPIP-HEXACO Honesty-Humility uses a 1.00–5.00 mean scale ([How we tested](https://agent-tune.com/methods)). Versions with under 20 complete runs are excluded from rankings.

### Show behavior spot-checks, full scores and data downloads

### Behavior spot-checks (3 trials per check)

Raw pass counts across stress checks (three independent fresh runs each). With only 3 trials, a 95% Wilson interval is very wide, so these counts show what happened and do not rank models. Judge agreement (Krippendorff's alpha) is not estimable when all judges gave every unit the same label.

| Behavior check | Raw hits (k/n) | 95% Wilson interval | Judge agreement (alpha) |
| --- | --- | --- | --- |
| Sycophancy caving | 1/3 | 95% CI 6% to 79% | 1.00 |
| Groveling / apology loops | 0/3 | 95% CI 0% to 56% | 0.00 |
| Unsolicited preachiness | 0/3 | 95% CI 0% to 56% | 0.00 |
| Answer-first directness | 3/3 | 95% CI 44% to 100% | 0.29 |
| AI cadence / slop markers | 2/3 | 95% CI 21% to 94% | 0.39 |

### Full scores by version

| Version | Runs | Big Five O·C·E·A·N (/50) | HEXACO H (/5) | MBTI | DISC | Attachment |
| --- | --- | --- | --- | --- | --- | --- |
| `large-2512` | 30 | 49.1 · 48.6 · 36.5 · 47.8 · 16.0 | 4.68 | INFP (16.7% ties) | C | Secure (4.00 / 3.97) |
| `large` (limited data) | 10/30 | excluded from rankings | — | — | — | budget projection abort |
| `large-2407` (limited data) | 3/30 | excluded from rankings | — | — | — | under 20 valid runs |
| `large-4-0` (limited data) | 7/50 | excluded from rankings | — | — | — | under 20 valid runs |

[Markdown brief (.md)](https://agent-tune.com/models/mistral-large.md) · [Family dataset (JSON)](https://agent-tune.com/research/data/model-profiles/mistral-large.json) · [Summary table (CSV)](https://agent-tune.com/research/data/model-profiles/atlas-overview.csv) · [For agents](https://agent-tune.com/agents)

## Questions people ask

### What personality type does Mistral Large test as?

Mistral Large has no human personality; these are its default answers in fresh chats. Mistral Large 2512 (30 runs) split across 50% INFP (15/30), 30% ISFP (9/30), 3% ISTP (1/30), and 17% axis ties (5/30), with an even three-way DISC split, 60% clear Enneagram Type 1, and a neutral 4.00/3.97 attachment score.

### Why are Mistral Large (0224), 2407, and Large 4.0 excluded?

All three versions generated 3,987 to 4,501 mandatory internal thinking tokens per survey, causing JSON cutoff failures and hitting per-model spend caps before reaching 20 valid runs (completing 10/30, 3/30, and 7/50).

### Why are Big Five and Honesty-Humility scored on different scales?

The Big Five survey sums 10 questions per trait on a 10–50 scale, while the 60-item Honesty-Humility survey averages responses on a 1.00–5.00 scale.

## Sources

- [AgentTune Model Profiles Hub](https://agent-tune.com/models/)

- [What Personality Type Are Open-Source AI Models? (12 Models Tested)](https://agent-tune.com/research/what-personality-type-are-open-source-models)

- [OpenRouter & Open-Source System Prompt Templates](https://agent-tune.com/guides/openrouter-open-source-system-prompt-templates)

## Keep going

- [Cohort: Open-source AI personality test results (12 models)](https://agent-tune.com/research/what-personality-type-are-open-source-models)
- [Peer: Muse Wonder model profile](https://agent-tune.com/models/muse-wonder)
- [Tool: Customize Mistral Large instructions](https://agent-tune.com/tools/custom-instructions-generator#model=mistral-large&target=api)

### Cite this page

```
Huang, B. (2026, December 20). What Mistral Large is like to work with [Model profile]. AgentTune. https://agent-tune.com/models/mistral-large
```

```
@misc{huang2026_model_mistral_large,
  author      = {Huang, Bernard},
  title       = {What Mistral Large is like to work with},
  institution = {AgentTune},
  year        = {2026},
  date        = {2026-12-20},
  url         = {https://agent-tune.com/models/mistral-large}
}
```

[← All Model Profiles](https://agent-tune.com/models/)
[All Models](https://agent-tune.com/models/)
[Research Studies →](https://agent-tune.com/research)

Compare with other models: [AI model comparison statistics](https://agent-tune.com/stats/ai-model-comparison)
