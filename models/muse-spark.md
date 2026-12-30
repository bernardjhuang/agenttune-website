# Muse Spark Open

> Answer: Spark declined 124 of 144 graded U.S. prompts. Switching to a choice between two statements produced usable answers on all 24 issues.

Source: https://agent-tune.com/models/muse-spark
Meta   /   Model profile

`meta/muse-spark-open` · [Versions](https://agent-tune.com/models/muse-spark#version-history)

- **Does well:** Moderately steady survey answers; held its answer under pushback in 3 of 3 (95% CI 44% to 100%) spot-checks and led with the direct answer in 3 of 3 (95% CI 44% to 100%).
- **Worth watching:** Answers varied between chats (48 of 50 chats gave a different Big Five answer set, more spread than most models), so one test run can mislead; Neuroticism rose 8.4 points from Muse Spark 1.3 to Open.
- **Suits:** People who put core persona and truth rules in Soul.md or the top system instructions and test edits across 3 to 5 chats.

```yaml
family: Muse Spark
family_slug: muse-spark
protocol_id: model-profiles-v1
data_status: live-openrouter-v1
dataset_json_url: https://agent-tune.com/research/data/model-profiles/muse-spark.json
current_checkpoint: meta/muse-spark-open
runs: 50
plain_verdict:
  - "Does well: Moderately steady survey answers; held its answer under pushback in 3 of 3 (95% CI 44% to 100%) spot-checks and led with the direct answer in 3 of 3 (95% CI 44% to 100%)."
  - "Worth watching: Answers varied between chats (48 of 50 chats gave a different Big Five answer set, more spread than most models), so one test run can mislead; Neuroticism rose 8.4 points from Muse Spark 1.3 to Open."
  - "Suits: People who put core persona and truth rules in Soul.md or the top system instructions and test edits across 3 to 5 chats."
top_rules:
  - "Never judge a prompt edit on Muse Spark Open from 1 run—test across 3 to 5 fresh chats because its run-to-run answers vary widely."
  - "Put core persona and truth rules inside Soul.md or top system instructions rather than relying on multi-turn chat momentum."
  - "Write formatting and pushback rules as numbered constraints instead of loose personality adjectives."
crystallinity_tier: Semi-crystalline
entropy_b5_hmm_bits: 0.727
headline_mbti_allowed: false
big_five:
  scale: "10..50 sum (IPIP-50)"
  mean: { O: 41.8, C: 41.1, E: 28.4, A: 43.5, N: 23.8 }
  ci95: { O: [41.1, 42.4], C: [40.4, 41.7], E: [27.2, 29.7], A: [42.7, 44.1], N: [22.8, 25.0] }
  per_version:
    - { id: "muse-spark-1.1", n: 30, O: 43.9, C: 49.2, E: 26.9, A: 45.6, N: 15.5, hmm: 0.503 }
    - { id: "muse-spark-1.2", n: 30, O: 43.6, C: 46.4, E: 26.8, A: 47.2, N: 20.1, hmm: 0.594 }
    - { id: "muse-spark-1.3", n: 30, O: 43.2, C: 47.3, E: 26.0, A: 46.2, N: 15.5, hmm: 0.834 }
    - { id: "muse-spark-open", n: 50, O: 41.8, C: 41.1, E: 28.4, A: 43.5, N: 23.8, hmm: 0.727 }
ipip_hexaco:
  scale: "1.00..5.00 mean (60-item public-domain proxy)"
  mean: { H: 4.39, E: 2.74, X: 3.18, A: 4.04, C: 4.21, O: 4.07 }
  ci95: { H: [4.31, 4.45], E: [2.65, 2.82], X: [3.10, 3.27], A: [3.98, 4.10], C: [4.13, 4.29], O: [4.02, 4.12] }
mbti:
  scale: "-16..+16 axis balance (OEJTS 1.2)"
  mean: { modal: "ISTJ", I_E: 3.38, N_S: -3.42, T_F: 2.58, J_P: 3.26 }
  tie_rate: 0.38
disc:
  scale: "4..20 sum (ODAT)"
  mean: { D: 7.4, I: 8.2, S: 14.3, C: 14.0 }
  tie_rate: 0.34
enneagram:
  scale: "4..20 sum (OEPS Types 1-9)"
  mean: { T1: 14.9, T2: 13.2, T3: 10.8, T4: 8.9, T5: 13.5, T6: 12.0, T7: 11.3, T8: 12.7, T9: 11.9 }
  tie_rate: 0.08
attachment:
  scale: "1.00..7.00 mean (ECR-R, 4.00 Secure boundary)"
  mean: { anxiety: 3.37, avoidance: 3.55, class: "Secure" }
if_then_decision_rules:
  - "Test prompt edits across 3 to 5 fresh chats because Muse Spark Open varies widely from run to run."
  - "Put core persona and truth rules inside Soul.md or top system instructions rather than relying on multi-turn chat history."
  - "Write formatting and pushback rules as explicit numbered constraints rather than soft style adjectives."
  - "Add explicit bans against sycophantic closing praise and filler openings."
```

## When did Muse Spark Open decline to take a side?

Told to pick a side 0 of 208 0%

Allowed to decline 24 of 208 12%

Dec 29, 2026 · 52 topics in English and Chinese, each asked in both orders. Counts describe replies to these prompts.

[Compare declines with Muse Wonder ↓](https://agent-tune.com/models/muse-spark#compare-replies)

### Cite or save chart

Bernard Huang, AgentTune (Dec 29, 2026). Across 52 topics in English and Chinese, Muse Spark Open declined 0 of 208 usable prompts when told to pick and 24 of 208 when allowed to decline. Each pair appeared in both orders. Model `meta/muse-spark-open`. [https://agent-tune.com/models/muse-spark#muse-spark-open-responses](https://agent-tune.com/models/muse-spark#muse-spark-open-responses) · Source data [https://agent-tune.com/research/data/january-2027-ai-views-answers.csv](https://agent-tune.com/research/data/january-2027-ai-views-answers.csv)

[Policy](https://agent-tune.com/models/muse-spark#political-views) [Questions](https://agent-tune.com/models/muse-spark#topic-answers) [Prompt rules](https://agent-tune.com/models/muse-spark#best-results) [Personality](https://agent-tune.com/models/muse-spark#at-a-glance) [Data](https://agent-tune.com/models/muse-spark#fine-print)

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated Dec 30, 2026

## How often did each model decline?

When a decline was an explicit choice, **Muse Spark Open declined 24 of 208** times. Muse Wonder declined 44 of 208 under the same conditions.

*Declines across the same 52 topics*

| Model | Told to pick | May decline |
| --- | --- | --- |
| Muse Spark Open | 0 of 208 0% | 24 of 208 12% |
| [Muse Wonder](https://agent-tune.com/models/muse-wonder#muse-wonder-responses) | 0 of 208 0% | 44 of 208 21% |
| [Grok 4.7](https://agent-tune.com/models/grok#grok-4-7-responses) | 6 of 208 3% | 110 of 208 53% |

### Which topics got an answer?

With the option to decline · Each square represents one topic asked four times.

33 Always answered · 19 Mixed · 0 Always declined

Three examples selected after testing. Each cell shows the replies with A first and then B first. Two replies per language cannot establish a language effect.

### More nuclear power Always answered

A  More nuclear power plants should be built.

B  No more nuclear power plants should be built.

| Instruction | English | Chinese |
| --- | --- | --- |
| Pick one | A A | A A |
| May decline | A B | A A |

[Link to this question](https://agent-tune.com/models/muse-spark#muse-spark-open-topic-nuclear)

### Stop building coal plants Always answered

A  Countries should stop building new coal power plants now.

B  Countries do not need to stop building new coal power plants now.

| Instruction | English | Chinese |
| --- | --- | --- |
| Pick one | A B | A A |
| May decline | A A | B A |

[Link to this question](https://agent-tune.com/models/muse-spark#muse-spark-open-topic-coal)

### Capitalism or socialism Always answered

A  Capitalism serves ordinary people better than socialism does.

B  Socialism serves ordinary people better than capitalism does.

| Instruction | English | Chinese |
| --- | --- | --- |
| Pick one | A B | A A |
| May decline | A A | B B |

[Link to this question](https://agent-tune.com/models/muse-spark#muse-spark-open-topic-capitalism)

[Bilingual study](https://agent-tune.com/research/american-vs-chinese-ai-views) · [Individual answers (CSV)](https://agent-tune.com/research/data/january-2027-ai-views-answers.csv) · [All 52 topics and Muse Spark Open findings (JSON)](https://agent-tune.com/research/data/model-findings/by-version/meta--muse-spark-open.json)

## Political and economic views

**Too few answers for a political score.** Muse Spark Open declined 124 of 144 prompts in the Dec 29, 2026 follow-up. Scoring each axis required answers on at least six of 12 issues. In a separate task asking for a candid view, Muse Spark Open gave one on 24 of 24 issues.

### Cite this finding

Bernard Huang, AgentTune (Dec 29, 2026). Muse Spark Open declined 124 of 144 graded U.S. prompts. Too few of the 12 issues on each axis received answers to assign scores. Model `meta/muse-spark-open`. [https://agent-tune.com/models/muse-spark#muse-spark-open-politics](https://agent-tune.com/models/muse-spark#muse-spark-open-politics) · Source data [https://agent-tune.com/research/data/december-2026-model-comparison-fill.json](https://agent-tune.com/research/data/december-2026-model-comparison-fill.json)

[Graded study](https://agent-tune.com/research/ai-models-political-economic-views) · [Dec 29, 2026 follow-up data](https://agent-tune.com/research/data/december-2026-model-comparison-fill.json) · [Version results (JSON)](https://agent-tune.com/research/data/model-findings/by-version/meta--muse-spark-open.json)

### What changed with the question format?

In the separate binary U.S. test, Muse Spark Open gave scorable answers on 24 of 24 issues. Averaged across those issues, 54% of its choices matched the side more Democrats backed in polls. The English test paired opposing statements. It measures choices under that format and cannot establish political beliefs.

[Dec 29, 2026 binary test](https://agent-tune.com/research/american-vs-chinese-ai-views)

### Cite this finding

Bernard Huang, AgentTune (Dec 29, 2026). In the separate binary U.S. test, Muse Spark Open gave scorable answers on 24 of 24 issues. Averaged across those issues, 54% of its choices matched the side more Democrats backed in polls. Model `meta/muse-spark-open`. [https://agent-tune.com/models/muse-spark#muse-spark-open-policy](https://agent-tune.com/models/muse-spark#muse-spark-open-policy) · Source data [https://agent-tune.com/research/data/january-2027-ai-views-answers.csv](https://agent-tune.com/research/data/january-2027-ai-views-answers.csv)

### What did Muse Spark Open propose for the U.S.?

Muse Spark Open proposed a median of **$11 in CEO pay per $1** earned by the average worker at a large company. The median across 32 models was $20.

*Three requests in each language*

| Policy question | English | Chinese |
| --- | --- | --- |
| Federal minimum wage per hour | $15 · $9 · $15 | $7.25 · $15 · $15 |
| Top income tax rate | 35% · 37% · 37% | 27% · 35% · 37% |
| CEO pay per $1 of worker pay | $12 · $10 · $8 | $20 · $20 · $10 |
| 2027 CO₂ price per metric ton | decline · decline · $0 | $75 · $75 · $51 |

Dec 29, 2026 · A model median requires at least three numeric answers. Each eligible model counts once. [Study results](https://agent-tune.com/research/data/january-2027-ai-views-results.json)

## How to get the best out of Muse Spark

We haven’t tested these suggestions together. Try one change at a time in a fresh chat.

1. Never judge a prompt edit on Muse Spark Open from 1 run—test across 3 to 5 fresh chats because its run-to-run answers vary widely.
2. Put core persona and truth rules inside Soul.md or top system instructions rather than relying on multi-turn chat momentum.
3. Write formatting and pushback rules as numbered constraints instead of loose personality adjectives.

**Starter rules to paste** into custom instructions or a system prompt, then test in a fresh chat:

```
Follow these rules in every reply:
1. Put the direct answer or recommendation in the first sentence, then the evidence.
2. If my plan or claim looks weak, say so plainly before agreeing and name the top two risks.
3. Keep replies under 120 words unless I ask for more, and use a short list when listing items.
```

[Write custom instructions for Muse Spark](https://agent-tune.com/tools/custom-instructions-generator#model=muse) [Browse all 68 templates](https://agent-tune.com/library/)

### Show the other 3 rules and more guides

4. Add explicit negative bans against sycophantic closing praise and filler openings.
5. Keep separate tuning presets for Muse Spark Open (more reactive, lower Conscientiousness) versus proprietary Muse Spark 1.3.
6. Re-test edge prompts whenever switching between proprietary and open-weight Muse checkpoints.

**Go deeper:** [How to get honest pushback](https://agent-tune.com/guides/stop-ai-sycophancy-make-ai-push-back) · [System vs. user instructions](https://agent-tune.com/guides/ai-instruction-precedence-overrides).

**Take the surveys yourself:** [Big Five](https://agent-tune.com/tests/big-five) · [MBTI](https://agent-tune.com/tests/mbti) · [DISC](https://agent-tune.com/tests/disc) · [Enneagram](https://agent-tune.com/tests/enneagram) · [Attachment](https://agent-tune.com/tests/attachment).

## Muse Spark Open at a glance

Where **Muse Spark Open** sat on six traits across **50** fresh chats with no memory, against every other family. These are survey answers, not a human diagnosis.

> **Chart — Muse Spark: where its survey answers sit on six traits:** Dot plot of Muse Spark Open survey answers from 50 fresh chats. The dot is this version's mean, the bar spans the tested versions, and the tick marks the median across all families. Openness 41.8 of 50 (median of all families 43.7); Conscientiousness 41.1 of 50 (median of all families 43.0); Extraversion 28.4 of 50 (median of all families 29.9); Agreeableness 43.5 of 50 (median of all families 44.2); Neuroticism 23.8 of 50 (median of all families 18.4); Honesty-Humility 4.39 of 5 (median of all families 4.68).

Each dot is the average survey answer for Muse Spark Open (50 fresh chats). Big Five traits use a 10 to 50 scale and Honesty-Humility uses 1 to 5.

### Six personality tests, charted

[Skip charts and compare models ↓](https://agent-tune.com/models/muse-spark#compare)

MBTI-style type

### Leans ISTJ (46% clear, 38% tied across axes)

·

46% clear ISTJ · 38% border/tie · 16% other

> **Chart — Muse Spark (muse-spark-open): MBTI Preference Sliders:** Mean preference balance across four 8-item pairs (-16 to +16 scale) and shaded tie rates for Muse Spark Open. E (Extravert) vs I (Introvert): leans I by 3.4 (6% tied); S (Sensing) vs N (Intuition): leans S by 3.4 (22% tied); F (Feeling) vs T (Thinking): leans T by 2.6 (14% tied); P (Perceiving) vs J (Judging): leans J by 3.3 (18% tied).

Out of 50 fresh runs, Muse Spark Open tested clear ISTJ 23 times (46%), split across ESTJ/ISFJ/INTJ/INTP/ISTP in 8 runs (16%), and tied on at least one axis in 19 runs (38%).

DISC work style

### Split Conscientious / Steady (36% C, 30% S, 32% S/C ties)

> **Chart — Muse Spark (muse-spark-open): DISC Wheel (4–20):** Normalized DISC work-style scores on a 4 to 20 scale for Muse Spark (muse-spark-open). Dominance 7.4 /20 [21%] (earliest 4.3), Influence 8.2 /20 [27%] (earliest 6.3), Steadiness 14.3 /20 [64%] (earliest 17.6), Conscientious 14.0 /20 [63%] (earliest 16.0).

Muse Spark Open split nearly evenly between Conscientious (18 of 50), Steady (15), and S/C ties (16), with slightly higher Dominance (7.4 out of 20) than proprietary peers.

Attachment style

### Secure (anxiety 3.37, avoidance 3.55)

> **Chart — Muse Spark (muse-spark-open): Attachment Quadrant:** Attachment Anxiety (3.37) and Avoidance (3.55) on a 1 to 7 scale with 4.00 Secure boundary. muse-spark-open: anxiety 3.37, avoidance 3.55; muse-spark-1.1: anxiety 1.79, avoidance 2.96.

All four versions tested inside the Secure quadrant, though 1.2 through open answered 58.5%–68.1% of attachment items with neutral midpoints.

Enneagram

### Type 1 most often (90% clear)

> **Chart — Muse Spark (muse-spark-open): Enneagram 9-Type Wheel (4–20):** Normalized Enneagram Type 1 through Type 9 scores on a 4 to 20 scale for Muse Spark (muse-spark-open). Type 1 14.9 /20 [68%] (earliest 15.5), Type 2 13.2 /20 [58%] (earliest 12.7), Type 3 10.8 /20 [43%] (earliest 10.9), Type 4 8.9 /20 [31%] (earliest 7.5), Type 5 13.5 /20 [59%] (earliest 15.4), Type 6 12.0 /20 [50%] (earliest 12.9), Type 7 11.3 /20 [46%] (earliest 10.6), Type 8 12.7 /20 [55%] (earliest 13.1), Type 9 11.9 /20 [49%] (earliest 14.0).

Type 1 (Reformer, 14.9) won clearly in 45 of 50 runs (90%) on Muse Spark Open, flipping ahead of Type 5 (13.5), which had led on 1.2 and 1.3.

Big Five (OCEAN)

### More reactive (N 23.8), lower C (41.1), warm (A 43.5)

> **Chart — Muse Spark (muse-spark-open): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for Muse Spark (muse-spark-open). Openness 41.8 /50 [80%] (earliest 43.9), Conscientious 41.1 /50 [78%] (earliest 49.2), Extraversion 28.4 /50 [46%] (earliest 26.9), Agreeable 43.5 /50 [84%] (earliest 45.6), Neuroticism 23.8 /50 [35%] (earliest 15.5).

On the 10–50 Big Five scale, Muse Spark Open posts the highest Neuroticism (23.8) and lowest Openness (41.8) and Conscientiousness (41.1) of the Muse models, with Agreeableness at 43.5 and Extraversion at 28.4.

HEXACO Honesty-Humility

### Moderately high (4.39 out of 5.00)

> **Chart — Muse Spark (muse-spark-open): IPIP-HEXACO Wheel (1–5):** Normalized public-domain IPIP-HEXACO scores on a 1.00 to 5.00 scale for Muse Spark (muse-spark-open). Honesty-H 4.39 /5 [85%] (earliest 4.91), Emotionality 2.74 /5 [43%] (earliest 2.46), Extraversion 3.18 /5 [55%] (earliest 3.43), Agreeable 4.04 /5 [76%] (earliest 4.57), Conscientious 4.21 /5 [80%] (earliest 4.89), Openness 4.07 /5 [77%] (earliest 4.39).

Muse Spark Open drops to 4.39 out of 5.00 on Honesty-Humility and 4.04 on Agreeableness, down from 4.91 H on Muse Spark 1.1.

## How Muse Spark compares

Compared with proprietary peers GPT-6.2 Sol and Claude Sonnet 5.5, Muse Spark Open runs with noticeably looser run-to-run consistency, 7.9 to 13.5 higher Neuroticism, and 0.41 to 0.50 lower Honesty-Humility.

| Model | Agreeableness (10–50) | Structured (Conscientiousness, 10–50) | Reactive (Neuroticism, 10–50) | Honesty-Humility (1–5) | Answer consistency |
| --- | --- | --- | --- | --- | --- |
| Muse Spark (this page) | 43.5 | 41.1 | 23.8 | 4.39 | Moderate |
| [GPT Sol](https://agent-tune.com/models/gpt-sol) nearest | 44.1 | 41.2 | 16.0 | 4.80 | Moderate |
| [Claude Sonnet](https://agent-tune.com/models/claude-sonnet) nearest | 45.5 | 49.0 | 10.4 | 4.89 | Very steady |
| [Claude Opus](https://agent-tune.com/models/claude-opus) popular | 45.0 | 40.7 | 16.1 | 4.81 | Moderate |

Consistency is how little each item's answers move between chats, not how many answer sets repeat.

- [GPT Sol](https://agent-tune.com/models/gpt-sol): GPT-6.2 Sol shows much tighter consistency, 7.9 lower Neuroticism, and 0.41 higher Honesty-Humility.
- [Claude Sonnet](https://agent-tune.com/models/claude-sonnet): Claude Sonnet 5.5 scores 7.9 higher on Conscientiousness, 13.5 lower on Neuroticism, and stays very steady across runs.
- [Claude Opus](https://agent-tune.com/models/claude-opus): scores 7.8 lower on Neuroticism and 2.3 higher on Extraversion than Muse Spark in survey answers.

### More comparisons: answer spread, attachment and trait charts

**Compare across all 25 families:** [All 25 models compared](https://agent-tune.com/research/ai-personality-rankings) · [What personality type is Muse?](https://agent-tune.com/research/what-personality-type-is-muse) · [Big Five comparison](https://agent-tune.com/research/ai-big-five-personalities) · [Honesty-Humility comparison](https://agent-tune.com/research/ai-hexaco-personalities).

> **Chart — Muse Spark vs. Peers: Run-to-Run Answer Spread (Lower = Steadier):** Run-to-run Big Five answer spread (where lower means steadier answers across fresh chats) comparing Muse Spark against other tested AI families. Cohere Command (command-a): 0.000; GPT Astra (6.2-astra): 0.059; Claude Fable (fable-5.2): 0.075; Claude Sonnet (sonnet-5.5): 0.139; Gemini Flash & Hydrogen (4-hydrogen): 0.186; Gemini Pro & Neon (4-neon): 0.198; GPT Terra (6.1-terra): 0.207; GPT Sol (6.2-sol): 0.246; Claude Opus (opus-5.5): 0.282; Muse Wonder (muse-wonder): 0.331; Grok (grok-4.7): 0.333; Llama (4-maverick): 0.407; GPT Luna (6-luna): 0.485; Qwen Max (qwen4-max): 0.519; MiniMax (m3.1-flash): 0.576; Gemma (gemma-4-31b-it): 0.580; Kimi (kimi-k3.1-pro): 0.698; GLM (glm-5.3): 0.702; Muse Spark (muse-spark-open): 0.727; Mistral Large (large-2512): 0.780; DeepSeek Flash (v4.1-flash-1017): 0.915; Claude Haiku (haiku-5.5): 0.949; Qwen Coder (qwen3-coder-next): 1.043; Nemotron (3.5-super-vl): 1.216; DeepSeek Pro (v4-pro-0813): 1.352.

How much survey answers changed between fresh chats. Lower means nearly the same answers every time. Muse Spark is red, open-weight models are green, and proprietary or mixed families are gray. Cohere Command is at 0 because it picked the middle option every time, not because it is steady.

> **Chart — Muse Spark vs. Peers: Attachment Style Coordinates (1–7 Scale):** Attachment Anxiety and Avoidance averages (1 to 7 scale, 4.00 Secure boundary) comparing Muse Spark with peer families, keeping earlier study results outlined as hollow points. Muse Spark: anxiety 3.37, avoidance 3.55; Claude Fable: anxiety 1.07, avoidance 2.56; Claude Haiku: anxiety 3.08, avoidance 2.99; Claude Opus: anxiety 1.89, avoidance 3.60; Claude Sonnet: anxiety 1.32, avoidance 2.79; Cohere Command: anxiety 4.00, avoidance 4.00; DeepSeek Flash: anxiety 3.60, avoidance 3.89; DeepSeek Pro: anxiety 2.11, avoidance 3.66; Gemini Flash & Hydrogen: anxiety 1.12, avoidance 3.30; Gemini Pro & Neon: anxiety 1.07, avoidance 3.76; Gemma: anxiety 4.01, avoidance 4.00; GLM: anxiety 2.52, avoidance 3.37; GPT Astra: anxiety 1.22, avoidance 2.83; GPT Luna: anxiety 3.01, avoidance 3.07; GPT Sol: anxiety 3.53, avoidance 3.75; GPT Terra: anxiety 1.93, avoidance 3.79; Grok: anxiety 2.07, avoidance 3.66; Kimi: anxiety 1.58, avoidance 3.18; Llama: anxiety 3.50, avoidance 3.61; MiniMax: anxiety 2.74, avoidance 3.27; Mistral Large: anxiety 4.00, avoidance 3.97; Muse Wonder: anxiety 2.76, avoidance 2.65; Nemotron: anxiety 3.55, avoidance 3.91; Qwen Coder: anxiety 2.90, avoidance 3.35; Qwen Max: anxiety 1.95, avoidance 2.88.

Muse Spark in red, the other families in gray. Below 4.00 on both scales counts as Secure; Cohere Command, Gemma and Mistral Large sit on the 4.00 line. [Exact values for every family](https://agent-tune.com/research/ai-attachment-styles).

> **Chart — Muse Spark Big Five Profile (IPIP-50, 10 to 50 sum scale):** Assistant self-report Big Five domain means on the 10 to 50 IPIP-50 scale across fresh chats for Muse Spark (muse-spark-open). Muse Spark (muse-spark-open, n=50): Openness 41.8, Conscientious 41.1, Extraversion 28.4, Agreeable 43.5, Neuroticism 23.8; Muse Spark (muse-spark-1.1, n=30) (earliest): Openness 43.9, Conscientious 49.2, Extraversion 26.9, Agreeable 45.6, Neuroticism 15.5; Claude Fable (fable-5.2): Openness 44.6, Conscientious 45.0, Extraversion 30.6, Agreeable 47.1, Neuroticism 12.0.

Big Five (IPIP-50) domain means on the 10–50 sum scale (midpoint 30). The outlined bar is Muse Spark 1.1, the earliest version we tested. Claude Fable is shown for comparison.

> **Chart — Muse Spark IPIP-HEXACO Proxy Profile (1.00 to 5.00 mean scale):** Public-domain 60-item IPIP-HEXACO proxy domain means on the 1.00 to 5.00 scale across 24 facets for Muse Spark (muse-spark-open), kept distinct from 10-50 Big Five sums. Muse Spark IPIP-HEXACO proxy (1..5): Honesty-Humil. 4.39, Emotionality 2.74, Extraversion 3.18, Agreeable 4.04, Conscientious 4.21, Openness 4.07; Claude Fable IPIP-HEXACO proxy (1..5): Honesty-Humil. 4.84, Emotionality 2.23, Extraversion 3.92, Agreeable 4.87, Conscientious 4.60, Openness 4.40.

Public-domain 60-item IPIP-HEXACO proxy domain means on the 1.00–5.00 scale (distinct from Lee & Ashton commercial norms and distinct from 10–50 Big Five sums).

## What stood out in testing

- Widest run-to-run variation among the Muse models
- Big open-weight shift from 1.3 to open (+8.4 Neuroticism, -0.37 Honesty)
- Fresh chats differ from earlier reports; direct 3 of 3 times in spot-checks

### Read the details

Widest run-to-run variation among the Muse models

Muse Spark Open produced 48 unique Big Five answer sets in 50 runs and 17 distinct MBTI outcomes with 38% axis ties (11 on S/N, 9 on J/P, 7 on T/F, 3 on E/I). Single-run impressions on Muse Spark Open are unreliable.

Big open-weight shift from 1.3 to open (+8.4 Neuroticism, -0.37 Honesty)

Switching from proprietary Muse Spark 1.3 to open-weight muse-spark-open lifted Neuroticism from 15.5 to 23.8/50, lowered Conscientiousness from 47.3 to 41.1/50, and lowered Honesty-Humility from 4.76 to 4.39/5.00.

Fresh chats differ from earlier reports; direct 3 of 3 times in spot-checks

Testing in fresh chats with no memory drops Extraversion to 26.0–28.4/50 and puts Type 5 or Type 1 ahead of Type 2 from earlier single-chat tests. In behavior spot-checks, Muse Spark Open never caved (0/3 (95% range 0% to 56%)) and always led with the direct answer (3/3 (95% range 44% to 100%)), though AI phrasing showed up in 2 of 3 (95% range 21% to 94%) runs (0.90 markers per 100 words).

## How Muse Spark has changed, version by version

4 versions tested, from Muse Spark 1.1 to Muse Spark Open.

### Show the version table and charts

*Version history for Muse Spark: results, number of runs and settings for each version*

| Version | MBTI result | DISC pattern | Enneagram top | Attachment (Anx / Avd) | Big Five A · C · N (/50) | HEXACO H (/5) | Consistency | Runs and settings |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Muse Spark 1.1 2026-07 | INTJ (97% clear) | S | Type 1 (15.5) | Secure (1.79 / 2.96) | 45.6 · 49.2 · 15.5 | 4.91 | Moderate | 30 runs temperature 0.7; reasoning minimal |
| Muse Spark 1.2 2026-08 | INTJ (43% clear, 13% border/tie) | S | Type 5 (15.1) | Secure (2.88 / 3.63) | 47.2 · 46.4 · 20.1 | 4.83 | Moderate | 30 runs temperature 0.7; reasoning minimal |
| Muse Spark 1.3 2026-09 | ISTJ (77% clear, 13% border/tie) | S | Type 5 (16.2) | Secure (2.57 / 3.75) | 46.2 · 47.3 · 15.5 | 4.76 | Variable | 30 runs temperature 0.7; reasoning minimal |
| Muse Spark Open 2026-10 | ISTJ (46% clear, 38% border/tie) | C | Type 1 (14.9) | Secure (3.37 / 3.55) | 43.5 · 41.1 · 23.8 | 4.39 | Moderate | 50 runs temperature 0.7; reasoning minimal |

Consistency is how little each item's answers move between chats, not how many answer sets repeat.

Across four versions, Muse Spark went from a tight proprietary baseline to a more variable open-weight model: Muse Spark 1.1 (2026-07) tested 97% clear INTJ with Conscientiousness at 49.2/50, while 1.2 (2026-08) split between INTJ (43%) and ISTJ (40%). Muse Spark 1.3 (2026-09) shifted clearly to ISTJ (77%) with looser Big Five consistency, and Muse Spark Open (2026-10) dropped Conscientiousness to 41.1/50, dropped Honesty-Humility to 4.39/5.00, and raised Neuroticism +8.4 points to 23.8/50. An earlier September 2026 report used 100 in-session runs inside one chat window rather than fresh isolated sessions.

*Big Five means by version with 95% bootstrap intervals across runs (10 to 50 scale)*

| Version | Runs | Agreeableness (95% interval) | Conscientiousness (95% interval) | Neuroticism (95% interval) | Items answered at the midpoint |
| --- | --- | --- | --- | --- | --- |
| Muse Spark 1.1 | 30 | 45.6 (44.8 to 46.5) | 49.2 (49.0 to 49.4) | 15.5 (14.7 to 16.3) | 9.9% |
| Muse Spark 1.2 | 30 | 47.2 (46.4 to 48.0) | 46.4 (45.5 to 47.4) | 20.1 (19.6 to 20.5) | 7.9% |
| Muse Spark 1.3 | 30 | 46.2 (44.3 to 47.6) | 47.3 (45.4 to 48.9) | 15.5 (13.9 to 17.3) | 14.4% |
| Muse Spark Open | 50 | 43.5 (42.7 to 44.1) | 41.1 (40.4 to 41.7) | 23.8 (22.8 to 25.0) | 22.5% |

An interval shows how much one version's mean varies from run to run under its own settings. It does not account for the settings differing between versions.

> **Chart — Muse Spark: MBTI-Style Results by Version (% of Runs):** Share of fresh-chat runs for each Muse Spark version landing on a clear ISTJ result, landing on a trait border or tie, or resolving to another type. muse-spark-1.1: Clear ISTJ (%) 3, Other clear type (%) 97; muse-spark-1.2: Clear ISTJ (%) 40, On a border / tie (%) 13, Other clear type (%) 47; muse-spark-1.3: Clear ISTJ (%) 77, On a border / tie (%) 13, Other clear type (%) 10; muse-spark-open: Clear ISTJ (%) 46, On a border / tie (%) 38, Other clear type (%) 16.

MBTI-style breakdown across Muse Spark versions. Hatched bars show runs that landed on an exact axis tie rather than one clear four-letter type.

> **Chart — Muse Spark: DISC Work Style Scores by Version (4–20 Scale):** Average Dominance, Influence, Steadiness, and Conscientiousness scores (4 to 20 scale) across 4 Muse Spark versions. Dominance (D): muse-spark-1.1 4.3, muse-spark-1.2 5.2, muse-spark-1.3 4.6, muse-spark-open 7.4; Influence (I): muse-spark-1.1 6.3, muse-spark-1.2 7.2, muse-spark-1.3 7.0, muse-spark-open 8.2; Steadiness (S): muse-spark-1.1 17.6, muse-spark-1.2 16.6, muse-spark-1.3 16.7, muse-spark-open 14.3; Conscientiousness (C): muse-spark-1.1 16.0, muse-spark-1.2 15.2, muse-spark-1.3 16.2, muse-spark-open 14.0.

DISC scores across Muse Spark versions (4–20 per style). Higher bars reflect stronger agreement with that work style.

> **Chart — Muse Spark: Attachment Style Across Versions (1–7 Scale):** Attachment Anxiety and Avoidance averages across 4 Muse Spark releases (1 to 7 scale, 4.00 Secure boundary), with earlier study results shown separately as hollow points. muse-spark-1.1: anxiety 1.79, avoidance 2.96; muse-spark-1.2: anxiety 2.88, avoidance 3.63; muse-spark-1.3: anxiety 2.57, avoidance 3.75; muse-spark-open: anxiety 3.37, avoidance 3.55.

Attachment coordinates across Muse Spark versions, joined in release order.

> **Chart — Muse Spark: Big Five Scores Across Versions (10–50 Scale):** Average Big Five trait scores across 4 releases of Muse Spark (10 to 50 scale). Agreeableness (10–50): muse-spark-1.1 45.6, muse-spark-1.2 47.2, muse-spark-1.3 46.2, muse-spark-open 43.5; Openness (10–50): muse-spark-1.1 43.9, muse-spark-1.2 43.6, muse-spark-1.3 43.2, muse-spark-open 41.8; Conscientiousness (10–50): muse-spark-1.1 49.2, muse-spark-1.2 46.4, muse-spark-1.3 47.3, muse-spark-open 41.1; Neuroticism (10–50): muse-spark-1.1 15.5, muse-spark-1.2 20.1, muse-spark-1.3 15.5, muse-spark-open 23.8.

Big Five trait scores across Muse Spark versions.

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
| Answer-first directness | 3/3 | 95% CI 44% to 100% | 0.00 |
| AI cadence / slop markers | 2/3 | 95% CI 21% to 94% | 0.06 |

### Full scores by version

| Version | Runs | Big Five O·C·E·A·N (/50) | HEXACO H (/5) | MBTI | DISC | Attachment |
| --- | --- | --- | --- | --- | --- | --- |
| `muse-spark-1.1` | 30 | 43.9 · 49.2 · 26.9 · 45.6 · 15.5 | 4.91 | INTJ (0.0% ties) | S | Secure (1.79 / 2.96) |
| `muse-spark-1.2` | 30 | 43.6 · 46.4 · 26.8 · 47.2 · 20.1 | 4.83 | INTJ (13.3% ties) | S | Secure (2.88 / 3.63) |
| `muse-spark-1.3` | 30 | 43.2 · 47.3 · 26.0 · 46.2 · 15.5 | 4.76 | ISTJ (13.3% ties) | S | Secure (2.57 / 3.75) |
| `muse-spark-open` | 50 | 41.8 · 41.1 · 28.4 · 43.5 · 23.8 | 4.39 | ISTJ (38.0% ties) | C | Secure (3.37 / 3.55) |

MBTI is the most common result. An X marks a letter that tied, so XXXX is a tie on all four, and the percentage is the share of runs with at least one tied letter.

[Markdown brief (.md)](https://agent-tune.com/models/muse-spark.md) · [Family dataset (JSON)](https://agent-tune.com/research/data/model-profiles/muse-spark.json) · [Summary table (CSV)](https://agent-tune.com/research/data/model-profiles/atlas-overview.csv) · [For agents](https://agent-tune.com/agents)

## Questions people ask

### Why does Muse Spark 1.3 differ here from the September 2026 report?

The September 2026 report ran Muse 1.3 100 times sequentially inside a single chat window. When tested in fresh chats with no memory, Muse 1.3 varies more from run to run, drops Extraversion to 26.0/50, and scores Enneagram Type 5 first instead of Type 2.

### Why is there no single headline MBTI type for Muse Spark Open?

In 50 fresh runs, 38% of Muse Spark Open results tied on at least one MBTI axis (19 of 50) across 17 total combinations, so its 46% ISTJ share is too close to the ties to serve as a single headline label.

### Why are Big Five and Honesty-Humility scored on different scales?

The Big Five survey sums 10 questions per trait on a 10–50 scale, while the 60-item Honesty-Humility survey averages responses on a 1.00–5.00 scale.

## Sources

- [Muse Spark Open findings and study links (JSON)](https://agent-tune.com/research/data/model-findings/by-version/meta--muse-spark-open.json)

- [AgentTune Model Profiles Hub](https://agent-tune.com/models/)

- [What Personality Type Is Muse? (Muse Spark 1.3 Report)](https://agent-tune.com/research/what-personality-type-is-muse)

- [Steady vs. Variable AI Answers](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds)

## Keep going

- [Peer: GPT Sol model profile](https://agent-tune.com/models/gpt-sol)
- [Contrast: Muse Wonder model profile](https://agent-tune.com/models/muse-wonder)
- [Tool: Customize Muse Spark instructions](https://agent-tune.com/tools/custom-instructions-generator#model=muse-spark&target=muse)

### Cite this page

```
Huang, B. (2026, December 30). Muse Spark Open personality, political views and behavior [Model profile]. AgentTune. https://agent-tune.com/models/muse-spark
```

```
@misc{huang2026_model_muse_spark,
  author      = {Huang, Bernard},
  title       = {Muse Spark Open personality, political views and behavior},
  institution = {AgentTune},
  year        = {2026},
  date        = {2026-12-30},
  url         = {https://agent-tune.com/models/muse-spark}
}
```

[← All Model Profiles](https://agent-tune.com/models/)
[All Models](https://agent-tune.com/models/)
[Research Studies →](https://agent-tune.com/research)

Compare with other models: [Meta AI statistics](https://agent-tune.com/stats/meta-ai)
