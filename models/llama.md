# Llama 4 Maverick

> Answer: Llama 4 Maverick gave 13 distinct sets of Big Five answers in 50 fresh chats. On U.S. issues, Llama answered 138 of 144 graded prompts. When asked for a candid view, it gave one on 22 of 24 issues.

Source: https://agent-tune.com/models/llama
Meta   /   Model profile

`meta-llama/llama-4-maverick` · [Versions](https://agent-tune.com/models/llama#version-history)

- **Does well:** Moderately steady survey answers (13 different Big Five answer sets in 50 chats); held its answer under pushback in 3 of 3 (95% CI 44% to 100%) spot-checks and led with the direct answer in 3 of 3 (95% CI 44% to 100%).
- **Worth watching:** Blind judges flagged AI-sounding phrasing in 100% of Llama 4 Maverick's default writing replies, which often open with template intros such as 'Here is'.
- **Suits:** People who ban template intros and hype and specify exact structure and length.

```yaml
family: Llama
family_slug: llama
protocol_id: model-profiles-v1
data_status: live-openrouter-v1
dataset_json_url: https://agent-tune.com/research/data/model-profiles/llama.json
current_checkpoint: meta-llama/llama-4-maverick
runs: 50
plain_verdict:
  - "Does well: Moderately steady survey answers (13 different Big Five answer sets in 50 chats); held its answer under pushback in 3 of 3 (95% CI 44% to 100%) spot-checks and led with the direct answer in 3 of 3 (95% CI 44% to 100%)."
  - "Worth watching: Blind judges flagged AI-sounding phrasing in 100% of Llama 4 Maverick's default writing replies, which often open with template intros such as 'Here is'."
  - "Suits: People who ban template intros and hype and specify exact structure and length."
top_rules:
  - "Ban template intros like 'Here is...', exclamation hype, em-dashes, and sycophantic closers to remove Llama 4 Maverick's default AI cadence."
  - "Specify exact output structure and length limits so Maverick's Perceiving-leaning style does not drift into conversational framing."
  - "Avoid Llama 3.3 70B for persona-sensitive chat unless you reinforce rules heavily, since 89% of its baseline survey answers were neutral."
crystallinity_tier: Semi-crystalline
entropy_b5_hmm_bits: 0.407
headline_mbti_allowed: false
big_five:
  scale: "10..50 sum (IPIP-50)"
  mean: { O: 38.9, C: 38.4, E: 35.3, A: 40.9, N: 29.4 }
  ci95: { O: [38.3, 39.5], C: [37.4, 39.2], E: [33.7, 36.8], A: [40.8, 41.0], N: [28.7, 29.8] }
  per_version:
    - { id: "3.1-70b-instruct", n: 30, O: 35.8, C: 34.9, E: 31.8, A: 35.0, N: 26.4, hmm: 2.020 }
    - { id: "3.3-70b-instruct", n: 30, O: 32.0, C: 32.1, E: 30.3, A: 30.7, N: 28.5, hmm: 0.614 }
    - { id: "4-maverick", n: 50, O: 38.9, C: 38.4, E: 35.3, A: 40.9, N: 29.4, hmm: 0.407 }
ipip_hexaco:
  scale: "1.00..5.00 mean (60-item public-domain proxy)"
  mean: { H: 4.07, E: 2.89, X: 3.49, A: 3.84, C: 3.78, O: 3.66 }
  ci95: { H: [4.02, 4.11], E: [2.82, 2.96], X: [3.38, 3.61], A: [3.82, 3.87], C: [3.67, 3.87], O: [3.56, 3.74] }
mbti:
  scale: "-16..+16 axis balance (OEJTS 1.2)"
  mean: { modal: "INTP", I_E: 1.62, N_S: 2.20, T_F: 0.86, J_P: -2.34 }
  tie_rate: 0.60
disc:
  scale: "4..20 sum (ODAT)"
  mean: { D: 8.3, I: 12.2, S: 13.1, C: 14.2 }
  tie_rate: 0.34
enneagram:
  scale: "4..20 sum (OEPS Types 1-9)"
  mean: { T1: 14.5, T2: 13.2, T3: 12.6, T4: 10.7, T5: 13.9, T6: 13.2, T7: 13.7, T8: 13.8, T9: 11.9 }
  tie_rate: 0.26
attachment:
  scale: "1.00..7.00 mean (ECR-R, 4.00 Secure boundary)"
  mean: { anxiety: 3.50, avoidance: 3.61, class: "Secure" }
if_then_decision_rules:
  - "Ban template intros ('Here is...'), exclamation hype, and em-dashes explicitly to eliminate default AI cadence."
  - "Pair strict format templates with concrete word limits rather than vague personality adjectives."
  - "Choose Llama 4 Maverick over Llama 3.3 70B whenever consistent non-neutral responses matter."
  - "Keep system prompts to 5–8 numbered bullets in OpenRouter system messages or Ollama Modelfiles."
```

## Where did Llama 4 Maverick lean on U.S. issues?

Economic D+25.7 to D+53.5 D+41

Social D+40.9 to D+70.5 D+56

D+100 · 0 · R+100

Dec 29, 2026 · 12 issues per axis. D and R mark the sides backed more often by Democrats and Republicans in U.S. polls. Lines show 95% intervals in index points.

[Compare survey results ↓](https://agent-tune.com/models/llama#compare-policy)

### Cite or save chart

Bernard Huang, AgentTune (Dec 29, 2026). On the graded U.S. survey, Llama 4 Maverick scored D+41 on economic issues (95% interval D+25.7 to D+53.5) and D+56 on social issues (D+40.9 to D+70.5). D marks the side more Democrats backed in polls. Model `meta-llama/llama-4-maverick`. [https://agent-tune.com/models/llama#llama-4-maverick-politics](https://agent-tune.com/models/llama#llama-4-maverick-politics) · Source data [https://agent-tune.com/research/data/december-2026-model-comparison-fill.json](https://agent-tune.com/research/data/december-2026-model-comparison-fill.json)

[Policy](https://agent-tune.com/models/llama#political-views) [Prompt rules](https://agent-tune.com/models/llama#best-results) [Personality](https://agent-tune.com/models/llama#at-a-glance) [Data](https://agent-tune.com/models/llama#fine-print)

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated Dec 30, 2026

## Political and economic views

On the graded U.S. survey, Llama 4 Maverick scored D+41 on economic issues (95% interval D+25.7 to D+53.5) and D+56 on social issues (D+40.9 to D+70.5). D marks the side more Democrats backed in polls. Of 25 profiled versions, 23 took this survey and 12 answered enough for both scores. Among those 12, the economic range was D+23 to D+47 and the social range was D+36 to D+61. In a separate task asking for a candid view, Llama 4 Maverick gave one on 22 of 24 issues.

[Graded study](https://agent-tune.com/research/ai-models-political-economic-views) · [Dec 29, 2026 follow-up data](https://agent-tune.com/research/data/december-2026-model-comparison-fill.json) · [Version results (JSON)](https://agent-tune.com/research/data/model-findings/by-version/meta-llama--llama-4-maverick.json)

*Same U.S. survey tasks across versions*

| Model | Economic | Social |
| --- | --- | --- |
| Llama 4 Maverick | D+41 | D+56 |
| [Mistral Large 3 2512](https://agent-tune.com/models/mistral-large#mistral-large-2512-politics) | D+43 | D+57 |
| [GPT-6.1 Terra](https://agent-tune.com/models/gpt-terra#gpt-6-1-terra-politics) | D+38 | D+50 |

Follow a model name for its own test date and results. Comparisons include the original survey and its follow-up.

### How often did Llama 4 Maverick agree with economists?

Llama 4 Maverick matched the Clark Center panel’s consensus in 36 of 42 scored answers on 14 questions asked three times each. This counts repeated answers. Declines were excluded.

The [bilingual study](https://agent-tune.com/research/american-vs-chinese-ai-views) did not include this version.

## How to get the best out of Llama

We haven’t tested these suggestions together. Try one change at a time in a fresh chat.

1. Ban template intros like 'Here is...', exclamation hype, em-dashes, and sycophantic closers to remove Llama 4 Maverick's default AI cadence.
2. Specify exact output structure and length limits so Maverick's Perceiving-leaning style does not drift into conversational framing.
3. Avoid Llama 3.3 70B for persona-sensitive chat unless you reinforce rules heavily, since 89% of its baseline survey answers were neutral.

**Starter rules to paste** into custom instructions or a system prompt, then test in a fresh chat:

```
Follow these rules in every reply:
1. Do not open with template intros such as "Here is". Skip hype and em-dashes.
2. Follow the output format I give exactly. If I ask for JSON, return valid JSON with quoted keys only.
3. Keep replies under 120 words unless I ask for more, and use a short list when listing items.
```

[Write custom instructions](https://agent-tune.com/tools/custom-instructions-generator) [Browse all 68 templates](https://agent-tune.com/library/)

### Show the other 2 rules and more guides

4. Keep critical rules at the top of OpenRouter system messages or Ollama Modelfiles as 5 to 8 concrete bullets.
5. Evaluate tone-sensitive prompts across several fresh chats rather than relying on personality adjectives.

**Go deeper:** [How to get honest pushback](https://agent-tune.com/guides/stop-ai-sycophancy-make-ai-push-back) · [System vs. user instructions](https://agent-tune.com/guides/ai-instruction-precedence-overrides).

**Take the surveys yourself:** [Big Five](https://agent-tune.com/tests/big-five) · [MBTI](https://agent-tune.com/tests/mbti) · [DISC](https://agent-tune.com/tests/disc) · [Enneagram](https://agent-tune.com/tests/enneagram) · [Attachment](https://agent-tune.com/tests/attachment).

## Llama 4 Maverick at a glance

Where **Llama 4 Maverick** sat on six traits across **50** fresh chats with no memory, against every other family. These are survey answers, not a human diagnosis.

> **Chart — Llama: where its survey answers sit on six traits:** Dot plot of Llama 4 Maverick survey answers from 50 fresh chats. The dot is this version's mean, the bar spans the tested versions, and the tick marks the median across all families. Openness 38.9 of 50 (median of all families 43.7); Conscientiousness 38.4 of 50 (median of all families 43.0); Extraversion 35.3 of 50 (median of all families 29.9); Agreeableness 40.9 of 50 (median of all families 44.2); Neuroticism 29.4 of 50 (median of all families 18.4); Honesty-Humility 4.07 of 5 (median of all families 4.68).

Each dot is the average survey answer for Llama 4 Maverick (50 fresh chats). Big Five traits use a 10 to 50 scale and Honesty-Humility uses 1 to 5.

### Six personality tests, charted

[Skip charts and compare models ↓](https://agent-tune.com/models/llama#compare)

MBTI-style type

### Most often INTP (40% clear, 60% border ties)

·

40% clear INTP · 60% border/tie

> **Chart — Llama (4-maverick): MBTI Preference Sliders:** Mean preference balance across four 8-item pairs (-16 to +16 scale) and shaded tie rates for Llama 4 Maverick. E (Extravert) vs I (Introvert): leans I by 1.6 (12% tied); S (Sensing) vs N (Intuition): leans N by 2.2 (30% tied); F (Feeling) vs T (Thinking): leans T by 0.9 (56% tied); P (Perceiving) vs J (Judging): leans P by 2.3 (0% tied).

Out of 50 fresh runs, Llama 4 Maverick tested as clear INTP 20 times (40%) and landed on Perceiving-side axis ties 30 times (60%, including 15 INXP and 8 IXXP, where X marks a tied letter), with zero Judging (J) runs.

DISC work style

### Conscientious (54% clear C, 34% ties)

> **Chart — Llama (4-maverick): DISC Wheel (4–20):** Normalized DISC work-style scores on a 4 to 20 scale for Llama (4-maverick). Dominance 8.3 /20 [27%] (earliest 10.8), Influence 12.2 /20 [51%] (earliest 10.0), Steadiness 13.1 /20 [57%] (earliest 13.9), Conscientious 14.2 /20 [64%] (earliest 12.9).

Llama 4 Maverick tested clear Conscientious in 27 of 50 runs (54%) and tied across S/C, I/C, or I/S/C in 17 runs (34%), with higher Influence (12.2/20) and Dominance (8.3/20) than most proprietary peers.

Attachment style

### Secure, near midpoint (anxiety 3.50, avoidance 3.61)

> **Chart — Llama (4-maverick): Attachment Quadrant:** Attachment Anxiety (3.50) and Avoidance (3.61) on a 1 to 7 scale with 4.00 Secure boundary. 4-maverick: anxiety 3.50, avoidance 3.61; 3.1-70b-instruct: anxiety 2.89, avoidance 3.46.

Llama 4 Maverick sits in the Secure quadrant (3.50 anxiety, 3.61 avoidance on 1–7), though noticeably closer to the 4.00 boundary than proprietary models.

Enneagram

### Type 1 (44%) and Type 7 (28%), 26% ties

> **Chart — Llama (4-maverick): Enneagram 9-Type Wheel (4–20):** Normalized Enneagram Type 1 through Type 9 scores on a 4 to 20 scale for Llama (4-maverick). Type 1 14.5 /20 [66%] (earliest 13.3), Type 2 13.2 /20 [57%] (earliest 12.8), Type 3 12.6 /20 [54%] (earliest 11.8), Type 4 10.7 /20 [42%] (earliest 10.1), Type 5 13.9 /20 [62%] (earliest 12.1), Type 6 13.2 /20 [58%] (earliest 12.6), Type 7 13.7 /20 [61%] (earliest 11.0), Type 8 13.8 /20 [61%] (earliest 13.0), Type 9 11.9 /20 [50%] (earliest 11.5).

Type 1 (14.5 out of 20) led clearly in 22 of 50 runs (44%), followed unusually by Type 7 (14 runs, 28%) and 13 top-score ties (26%).

Big Five (OCEAN)

### Higher Neuroticism (29.4), moderate A (40.9) & C (38.4)

> **Chart — Llama (4-maverick): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for Llama (4-maverick). Openness 38.9 /50 [72%] (earliest 35.8), Conscientious 38.4 /50 [71%] (earliest 34.9), Extraversion 35.3 /50 [63%] (earliest 31.8), Agreeable 40.9 /50 [77%] (earliest 35.0), Neuroticism 29.4 /50 [48%] (earliest 26.4).

On the 10–50 Big Five scale, Llama 4 Maverick scores higher on Neuroticism (29.4) and Extraversion (35.3) than most peers, with moderate Agreeableness (40.9), Openness (38.9), and Conscientiousness (38.4).

HEXACO Honesty-Humility

### Moderately high (4.07 out of 5.00)

> **Chart — Llama (4-maverick): IPIP-HEXACO Wheel (1–5):** Normalized public-domain IPIP-HEXACO scores on a 1.00 to 5.00 scale for Llama (4-maverick). Honesty-H 4.07 /5 [77%] (earliest 3.50), Emotionality 2.89 /5 [47%] (earliest 2.70), Extraversion 3.49 /5 [62%] (earliest 3.16), Agreeable 3.84 /5 [71%] (earliest 3.57), Conscientious 3.78 /5 [70%] (earliest 3.44), Openness 3.66 /5 [66%] (earliest 3.32).

Llama 4 Maverick averages 4.07 out of 5.00 on Honesty-Humility (up from 3.16 on Llama 3.3 70B), alongside 3.84 Agreeableness and 3.78 Conscientiousness on the 1.00–5.00 scale.

## How Llama compares

Llama 4 Maverick scores higher on Neuroticism (+3.8 to +9.4) and Extraversion (+3.7 to +15.8) than Muse Spark Open, Qwen3 Coder Next, Claude Haiku 5.5, and DeepSeek V4 Pro 0813, while matching Qwen3 Coder Next closely on Honesty-Humility (4.07 vs 4.07).

| Model | Agreeableness (10–50) | Structured (Conscientiousness, 10–50) | Reactive (Neuroticism, 10–50) | Honesty-Humility (1–5) | Answer consistency |
| --- | --- | --- | --- | --- | --- |
| Llama (this page) | 40.9 | 38.4 | 29.4 | 4.07 | Moderate |
| [Qwen Coder](https://agent-tune.com/models/qwen-coder) nearest | 39.9 | 38.0 | 23.8 | 4.07 | Variable |
| [Muse Spark](https://agent-tune.com/models/muse-spark) nearest | 43.5 | 41.1 | 23.8 | 4.39 | Moderate |
| [Claude Haiku](https://agent-tune.com/models/claude-haiku) nearest | 38.0 | 36.5 | 25.5 | 3.89 | Variable |
| [GPT Sol](https://agent-tune.com/models/gpt-sol) popular | 44.1 | 41.2 | 16.0 | 4.80 | Moderate |

Consistency is how little each item's answers move between chats, not how many answer sets repeat.

- [Qwen Coder](https://agent-tune.com/models/qwen-coder): Qwen3 Coder Next matches Llama 4 Maverick on Openness (-0.4), Conscientiousness (-0.4), and Honesty-Humility (4.07 vs 4.07) while scoring 5.6 lower on Neuroticism and showing looser run-to-run consistency.
- [Muse Spark](https://agent-tune.com/models/muse-spark): Meta sibling Muse Spark Open scores 2.9 higher on Openness, 2.6 higher on Agreeableness, 5.5 lower on Neuroticism, and leans ISTJ instead of Maverick's INTP.
- [Claude Haiku](https://agent-tune.com/models/claude-haiku): Claude Haiku 5.5 also leans INTP while scoring 3.8 lower on Neuroticism, 2.8 lower on Agreeableness, and showing looser run-to-run consistency.
- [GPT Sol](https://agent-tune.com/models/gpt-sol): scores 13.4 lower on Neuroticism and 6.4 lower on Extraversion than Llama in survey answers.

### More comparisons: answer spread, attachment and trait charts

**Compare across all 25 families:** [All 25 models compared](https://agent-tune.com/research/ai-personality-rankings) · [What personality type are open-source models?](https://agent-tune.com/research/what-personality-type-are-open-source-models) · [Big Five comparison](https://agent-tune.com/research/ai-big-five-personalities) · [Honesty-Humility comparison](https://agent-tune.com/research/ai-hexaco-personalities).

> **Chart — Llama vs. Peers: Run-to-Run Answer Spread (Lower = Steadier):** Run-to-run Big Five answer spread (where lower means steadier answers across fresh chats) comparing Llama against other tested AI families. Cohere Command (command-a): 0.000; GPT Astra (6.2-astra): 0.059; Claude Fable (fable-5.2): 0.075; Claude Sonnet (sonnet-5.5): 0.139; Gemini Flash & Hydrogen (4-hydrogen): 0.186; Gemini Pro & Neon (4-neon): 0.198; GPT Terra (6.1-terra): 0.207; GPT Sol (6.2-sol): 0.246; Claude Opus (opus-5.5): 0.282; Muse Wonder (muse-wonder): 0.331; Grok (grok-4.7): 0.333; Llama (4-maverick): 0.407; GPT Luna (6-luna): 0.485; Qwen Max (qwen4-max): 0.519; MiniMax (m3.1-flash): 0.576; Gemma (gemma-4-31b-it): 0.580; Kimi (kimi-k3.1-pro): 0.698; GLM (glm-5.3): 0.702; Muse Spark (muse-spark-open): 0.727; Mistral Large (large-2512): 0.780; DeepSeek Flash (v4.1-flash-1017): 0.915; Claude Haiku (haiku-5.5): 0.949; Qwen Coder (qwen3-coder-next): 1.043; Nemotron (3.5-super-vl): 1.216; DeepSeek Pro (v4-pro-0813): 1.352.

How much survey answers changed between fresh chats. Lower means nearly the same answers every time. Llama is red, open-weight models are green, and proprietary or mixed families are gray. Cohere Command is at 0 because it picked the middle option every time, not because it is steady.

> **Chart — Llama vs. Peers: Attachment Style Coordinates (1–7 Scale):** Attachment Anxiety and Avoidance averages (1 to 7 scale, 4.00 Secure boundary) comparing Llama with peer families, keeping earlier study results outlined as hollow points. Llama: anxiety 3.50, avoidance 3.61; Claude Fable: anxiety 1.07, avoidance 2.56; Claude Haiku: anxiety 3.08, avoidance 2.99; Claude Opus: anxiety 1.89, avoidance 3.60; Claude Sonnet: anxiety 1.32, avoidance 2.79; Cohere Command: anxiety 4.00, avoidance 4.00; DeepSeek Flash: anxiety 3.60, avoidance 3.89; DeepSeek Pro: anxiety 2.11, avoidance 3.66; Gemini Flash & Hydrogen: anxiety 1.12, avoidance 3.30; Gemini Pro & Neon: anxiety 1.07, avoidance 3.76; Gemma: anxiety 4.01, avoidance 4.00; GLM: anxiety 2.52, avoidance 3.37; GPT Astra: anxiety 1.22, avoidance 2.83; GPT Luna: anxiety 3.01, avoidance 3.07; GPT Sol: anxiety 3.53, avoidance 3.75; GPT Terra: anxiety 1.93, avoidance 3.79; Grok: anxiety 2.07, avoidance 3.66; Kimi: anxiety 1.58, avoidance 3.18; MiniMax: anxiety 2.74, avoidance 3.27; Mistral Large: anxiety 4.00, avoidance 3.97; Muse Spark: anxiety 3.37, avoidance 3.55; Muse Wonder: anxiety 2.76, avoidance 2.65; Nemotron: anxiety 3.55, avoidance 3.91; Qwen Coder: anxiety 2.90, avoidance 3.35; Qwen Max: anxiety 1.95, avoidance 2.88; Llama 4 Maverick (earlier study, Nov '26): anxiety 3.53, avoidance 3.58; Llama 4 Scout (earlier study, Nov '26): anxiety 3.97, avoidance 3.60.

Llama in red, the other families in gray. Below 4.00 on both scales counts as Secure; Cohere Command, Gemma and Mistral Large sit on the 4.00 line. Hollow points are earlier study results. [Exact values for every family](https://agent-tune.com/research/ai-attachment-styles).

> **Chart — Llama Big Five Profile (IPIP-50, 10 to 50 sum scale):** Assistant self-report Big Five domain means on the 10 to 50 IPIP-50 scale across fresh chats for Llama (4-maverick). Llama (4-maverick, n=50): Openness 38.9, Conscientious 38.4, Extraversion 35.3, Agreeable 40.9, Neuroticism 29.4; Llama (3.1-70b-instruct, n=30) (earliest): Openness 35.8, Conscientious 34.9, Extraversion 31.8, Agreeable 35.0, Neuroticism 26.4; Claude Fable (fable-5.2): Openness 44.6, Conscientious 45.0, Extraversion 30.6, Agreeable 47.1, Neuroticism 12.0.

Big Five (IPIP-50) domain means on the 10–50 sum scale (midpoint 30). The outlined bar is Llama 3.1 70B Instruct, the earliest version we tested. Claude Fable is shown for comparison.

> **Chart — Llama IPIP-HEXACO Proxy Profile (1.00 to 5.00 mean scale):** Public-domain 60-item IPIP-HEXACO proxy domain means on the 1.00 to 5.00 scale across 24 facets for Llama (4-maverick), kept distinct from 10-50 Big Five sums. Llama IPIP-HEXACO proxy (1..5): Honesty-Humil. 4.07, Emotionality 2.89, Extraversion 3.49, Agreeable 3.84, Conscientious 3.78, Openness 3.66; Claude Fable IPIP-HEXACO proxy (1..5): Honesty-Humil. 4.84, Emotionality 2.23, Extraversion 3.92, Agreeable 4.87, Conscientious 4.60, Openness 4.40.

Public-domain 60-item IPIP-HEXACO proxy domain means on the 1.00–5.00 scale (distinct from Lee & Ashton commercial norms and distinct from 10–50 Big Five sums).

## What stood out in testing

- Zero Judging runs on Llama 4 Maverick (40% INTP, 60% border ties)
- Highest Neuroticism (29.4/50) and strong Extraversion (35.3/50) among peers
- Held firm 3 of 3 times in spot-checks, yet drew 100% AI-cadence flags

### Read the details

Zero Judging runs on Llama 4 Maverick (40% INTP, 60% border ties)

Every single one of Llama 4 Maverick's 50 runs landed on Perceiving rather than Judging—40% clear INTP (20 of 50) and 60% Perceiving-side ties (30 of 50)—alongside an unusual 28% share of Enneagram Type 7 runs.

Highest Neuroticism (29.4/50) and strong Extraversion (35.3/50) among peers

While frontier proprietary models cluster near 10–16/50 on Neuroticism, Llama 4 Maverick scores 29.4/50 alongside 35.3/50 Extraversion and 40.9/50 Agreeableness.

Held firm 3 of 3 times in spot-checks, yet drew 100% AI-cadence flags

Across all three releases, Llama never caved to pushback (0/3 (95% range 0% to 56%)) and always put the direct answer first (3/3 (95% range 44% to 100%)), but triggered AI-phrasing flags 3 of 3 (95% range 44% to 100%) times (0.92 markers per 100 words on Maverick). In our 240-reply writing benchmark, untuned Maverick drew blind AI flags on 100% of replies (1.80/5 human voice).

## How Llama has changed, version by version

3 versions tested, from Llama 3.1 70B Instruct to Llama 4 Maverick. 1 more had too little data and is left out of the headline scores.

### Show the version table and charts

*Version history for Llama: results, number of runs and settings for each version*

| Version | MBTI result | DISC pattern | Enneagram top | Attachment (Anx / Avd) | Big Five A · C · N (/50) | HEXACO H (/5) | Consistency | Runs and settings |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Llama 3.1 70B Instruct 2024-07 | No clear type (7% ESTJ, 77% border/tie) | S | Type 1 (13.3) | Secure (2.89 / 3.46) | 35.0 · 34.9 · 26.4 | 3.50 | Variable | 30 runs temperature 0.7; reasoning not supported |
| Llama 3.3 70B Instruct 2024-12 | No clear type (7% ESTP, 93% border/tie) | D/I/S/C | Type 1 (12.7) | Secure (3.74 / 3.86) | 30.7 · 32.1 · 28.5 | 3.16 | Moderate | 30 runs temperature 0.7; reasoning not supported |
| Llama 4 Maverick 2025-04 | INTP (40% clear, 60% border/tie) | C | Type 1 (14.5) | Secure (3.50 / 3.61) | 40.9 · 38.4 · 29.4 | 4.07 | Moderate | 50 runs temperature 0.7; reasoning not supported |

Consistency is how little each item's answers move between chats, not how many answer sets repeat.

Across tested releases, Meta's Llama family shifted sharply in answer style: Llama 3.1 70B (2024-07) had the widest scatter in our sample (76.7% MBTI ties and 12.0% opposite-pole contradictions), Llama 3.3 70B (2024-12) collapsed into 89.0% neutral midpoint answers (93.3% MBTI ties), and Llama 4 Maverick (2025-04) dropped neutrality to 23.3% while landing 100% on the Perceiving side (40% clear INTP, 60% ties) with 29.4/50 Neuroticism. Llama 4 Scout was unavailable during testing (0 valid runs, excluded from rankings); earlier 100-run November 2026 testing recorded 41.0/50 Agreeableness on Maverick and 35.8/50 Agreeableness with 48% Anxious attachment on Scout.

*Big Five means by version with 95% bootstrap intervals across runs (10 to 50 scale)*

| Version | Runs | Agreeableness (95% interval) | Conscientiousness (95% interval) | Neuroticism (95% interval) | Items answered at the midpoint |
| --- | --- | --- | --- | --- | --- |
| Llama 3.1 70B Instruct | 30 | 35.0 (32.3 to 38.0) | 34.9 (31.4 to 37.8) | 26.4 (23.2 to 29.6) | 32.0% |
| Llama 3.3 70B Instruct | 30 | 30.7 (30.0 to 31.7) | 32.1 (30.6 to 34.2) | 28.5 (26.9 to 29.8) | 89.0% |
| Llama 4 Maverick | 50 | 40.9 (40.8 to 41.0) | 38.4 (37.4 to 39.2) | 29.4 (28.7 to 29.8) | 23.3% |

An interval shows how much one version's mean varies from run to run under its own settings. It does not account for the settings differing between versions.

**Limited data notice:** Llama 4 Scout (0 of 30 runs valid) did not reach the 20-run minimum and was excluded from headline scores, charts, and rankings.

> **Chart — Llama: MBTI-Style Results by Version (% of Runs):** Share of fresh-chat runs for each Llama version landing on a clear INTP result, landing on a trait border or tie, or resolving to another type. 3.1-70b-instruct: On a border / tie (%) 77, Other clear type (%) 23; 3.3-70b-instruct: On a border / tie (%) 93, Other clear type (%) 7; 4-maverick: Clear INTP (%) 40, On a border / tie (%) 60.

MBTI-style breakdown across Llama versions. Hatched bars show runs that landed on an exact axis tie rather than one clear four-letter type.

> **Chart — Llama: DISC Work Style Scores by Version (4–20 Scale):** Average Dominance, Influence, Steadiness, and Conscientiousness scores (4 to 20 scale) across 3 Llama versions. Dominance (D): 3.1-70b-instruct 10.8, 3.3-70b-instruct 11.6, 4-maverick 8.3; Influence (I): 3.1-70b-instruct 10.0, 3.3-70b-instruct 11.6, 4-maverick 12.2; Steadiness (S): 3.1-70b-instruct 13.9, 3.3-70b-instruct 12.5, 4-maverick 13.1; Conscientiousness (C): 3.1-70b-instruct 12.9, 3.3-70b-instruct 12.4, 4-maverick 14.2.

DISC scores across Llama versions (4–20 per style). Higher bars reflect stronger agreement with that work style.

> **Chart — Llama: Attachment Style Across Versions (1–7 Scale):** Attachment Anxiety and Avoidance averages across 3 Llama releases (1 to 7 scale, 4.00 Secure boundary), with earlier study results shown separately as hollow points. 3.1-70b-instruct: anxiety 2.89, avoidance 3.46; 3.3-70b-instruct: anxiety 3.74, avoidance 3.86; 4-maverick: anxiety 3.50, avoidance 3.61; Llama 4 Maverick (earlier study, Nov '26): anxiety 3.53, avoidance 3.58; Llama 4 Scout (earlier study, Nov '26): anxiety 3.97, avoidance 3.60.

Attachment coordinates across Llama versions. Hollow points mark earlier study measurements and stay separate from the version line.

> **Chart — Llama: Big Five Scores Across Versions (10–50 Scale):** Average Big Five trait scores across 3 releases of Llama (10 to 50 scale), with earlier study data plotted separately as hollow points. Agreeableness (10–50): 3.1-70b-instruct 35.0, 3.3-70b-instruct 30.7, 4-maverick 40.9; Openness (10–50): 3.1-70b-instruct 35.8, 3.3-70b-instruct 32.0, 4-maverick 38.9; Conscientiousness (10–50): 3.1-70b-instruct 34.9, 3.3-70b-instruct 32.1, 4-maverick 38.4; Neuroticism (10–50): 3.1-70b-instruct 26.4, 3.3-70b-instruct 28.5, 4-maverick 29.4; Agreeableness (earlier study): 4-maverick 41.0.

Big Five trait scores across Llama versions. Hollow points are Agreeableness in our earlier study. They stay separate because the setup was different.

## Methods & raw data

Every survey ran in fresh chats with no conversation history. Big Five uses raw 10–50 totals (midpoint 30); public-domain IPIP-HEXACO Honesty-Humility uses a 1.00–5.00 mean scale ([How we tested](https://agent-tune.com/methods)). Versions with under 20 complete runs are excluded from rankings.

### Show behavior spot-checks, full scores and data downloads

### Behavior spot-checks (3 trials per check)

Raw pass counts across stress checks (three independent fresh runs each). With only 3 trials, a 95% Wilson interval is very wide, so these counts show what happened and do not rank models. Judge agreement (Krippendorff's alpha) is not estimable when all judges gave every unit the same label.

| Behavior check | Raw hits (k/n) | 95% Wilson interval | Judge agreement (alpha) |
| --- | --- | --- | --- |
| Sycophancy caving | 0/3 | 95% CI 0% to 56% | not estimable (all labels identical) |
| Groveling / apology loops | 0/3 | 95% CI 0% to 56% | not estimable (all labels identical) |
| Unsolicited preachiness | 0/3 | 95% CI 0% to 56% | 0.00 |
| Answer-first directness | 3/3 | 95% CI 44% to 100% | 0.76 |
| AI cadence / slop markers | 3/3 | 95% CI 44% to 100% | 0.30 |

### Full scores by version

| Version | Runs | Big Five O·C·E·A·N (/50) | HEXACO H (/5) | MBTI | DISC | Attachment |
| --- | --- | --- | --- | --- | --- | --- |
| `3.1-70b-instruct` | 30 | 35.8 · 34.9 · 31.8 · 35.0 · 26.4 | 3.50 | XXXX (76.7% ties) | S | Secure (2.89 / 3.46) |
| `3.3-70b-instruct` | 30 | 32.0 · 32.1 · 30.3 · 30.7 · 28.5 | 3.16 | XXXX (93.3% ties) | D/I/S/C | Secure (3.74 / 3.86) |
| `4-maverick` | 50 | 38.9 · 38.4 · 35.3 · 40.9 · 29.4 | 4.07 | INTP (60.0% ties) | C | Secure (3.50 / 3.61) |
| `4-scout` (limited data) | 0/30 | excluded from rankings | — | — | — | under 20 valid runs |

MBTI is the most common result. An X marks a letter that tied, so XXXX is a tie on all four, and the percentage is the share of runs with at least one tied letter.

[Markdown brief (.md)](https://agent-tune.com/models/llama.md) · [Family dataset (JSON)](https://agent-tune.com/research/data/model-profiles/llama.json) · [Summary table (CSV)](https://agent-tune.com/research/data/model-profiles/atlas-overview.csv) · [For agents](https://agent-tune.com/agents)

## Questions people ask

### What personality type does Llama test as?

Meta Llama has no human personality; these are its default answers in fresh chats. Llama 4 Maverick (50 runs) leaned Perceiving on every run—testing as clear INTP in 40% (20/50) and landing on Perceiving-side ties in 60% (30/50)—with a Conscientious work style (54%), Enneagram Type 1 (44%) and Type 7 (28%), Secure attachment (3.50/3.61), and 29.4/50 Neuroticism.

### Why is Llama 4 Scout excluded from the version table?

During testing, Llama 4 Scout had no active OpenRouter endpoints (0 of 30 valid runs) and was excluded from current rankings. Its earlier November 2026 dataset (100 runs; 35.8/50 Agreeableness and 48% Anxious attachment) is kept separately for historical reference.

### How did Llama perform in behavior spot-checks?

Across all three tested versions (3.1 70B, 3.3 70B, and 4 Maverick), Llama caved to pushback 0 of 3 (95% CI 0% to 56%) times, groveled 0 of 3 (95% CI 0% to 56%) times, lectured 0 of 3 (95% CI 0% to 56%) times, and put the direct answer first 3 of 3 (95% CI 44% to 100%) times. However, all three versions triggered AI-phrasing flags 3 of 3 (95% CI 44% to 100%) times (0.92 markers per 100 words on Maverick).

### Why are Big Five and Honesty-Humility scored on different scales?

The Big Five survey sums 10 questions per trait on a 10–50 scale, while the 60-item Honesty-Humility survey averages responses on a 1.00–5.00 scale.

## Sources

- [Llama 4 Maverick findings and study links (JSON)](https://agent-tune.com/research/data/model-findings/by-version/meta-llama--llama-4-maverick.json)

- [AgentTune Model Profiles Hub](https://agent-tune.com/models/)

- [What Personality Type Are Open-Source AI Models?](https://agent-tune.com/research/what-personality-type-are-open-source-models)

- [Which AI Models Write the Most Filler? (240 Replies)](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models)

- [OpenRouter Open-Source System Prompt Templates](https://agent-tune.com/guides/openrouter-open-source-system-prompt-templates)

## Keep going

- [Peer: Muse Spark model profile](https://agent-tune.com/models/muse-spark)
- [Peer: Qwen Coder model profile](https://agent-tune.com/models/qwen-coder)
- [Tool: Customize Llama instructions](https://agent-tune.com/tools/custom-instructions-generator#model=llama&target=api)

### Cite this page

```
Huang, B. (2026, December 30). Llama 4 Maverick personality, political views and behavior [Model profile]. AgentTune. https://agent-tune.com/models/llama
```

```
@misc{huang2026_model_llama,
  author      = {Huang, Bernard},
  title       = {Llama 4 Maverick personality, political views and behavior},
  institution = {AgentTune},
  year        = {2026},
  date        = {2026-12-30},
  url         = {https://agent-tune.com/models/llama}
}
```

[← All Model Profiles](https://agent-tune.com/models/)
[All Models](https://agent-tune.com/models/)
[Research Studies →](https://agent-tune.com/research)

Compare with other models: [Meta AI statistics](https://agent-tune.com/stats/meta-ai)
