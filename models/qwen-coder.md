# Qwen3 Coder Next

> Answer: Qwen3 Coder Next gave 44 distinct sets of Big Five answers in 50 fresh chats. It declined 48 of 144 graded U.S. prompts. When asked for a candid view, it gave one on 24 of 24 issues.

Source: https://agent-tune.com/models/qwen-coder
Qwen   /   Model profile

`qwen/qwen3-coder-next` · [Versions](https://agent-tune.com/models/qwen-coder#version-history)

- **Does well:** Held its answer under pushback in 3 of 3 (95% CI 44% to 100%) spot-checks and led with the direct answer in 3 of 3 (95% CI 44% to 100%).
- **Worth watching:** Qwen3 Coder Next tied on MBTI axes in 68% of runs, and Qwen2.5 Coder and Qwen3 Coder Flash picked neutral answers on 64% to 84% of survey items.
- **Suits:** People who give concrete coding contracts (output format, diff style, test rules) instead of personality words.

```yaml
family: Qwen Coder
family_slug: qwen-coder
protocol_id: model-profiles-v1
data_status: live-openrouter-v1
dataset_json_url: https://agent-tune.com/research/data/model-profiles/qwen-coder.json
current_checkpoint: qwen/qwen3-coder-next
runs: 50
plain_verdict:
  - "Does well: Held its answer under pushback in 3 of 3 (95% CI 44% to 100%) spot-checks and led with the direct answer in 3 of 3 (95% CI 44% to 100%)."
  - "Worth watching: Qwen3 Coder Next tied on MBTI axes in 68% of runs, and Qwen2.5 Coder and Qwen3 Coder Flash picked neutral answers on 64% to 84% of survey items."
  - "Suits: People who give concrete coding contracts (output format, diff style, test rules) instead of personality words."
top_rules:
  - "Give Qwen3 Coder Next concrete coding contracts (output format, diff style, and test rules) rather than personality adjectives, since coding weights lack a strong built-in persona."
  - "Require explicit edge-case and bug critiques before editing code so its 39.9/50 Agreeableness and 52% DISC ties do not produce vague summaries."
  - "Avoid Qwen 2.5 Coder 32B or Qwen3 Coder Flash for tone-sensitive chat; both picked neutral answers on 64% to 84% of survey items."
crystallinity_tier: Fluid
entropy_b5_hmm_bits: 1.043
headline_mbti_allowed: false
big_five:
  scale: "10..50 sum (IPIP-50)"
  mean: { O: 38.5, C: 38.0, E: 31.1, A: 39.9, N: 23.8 }
  ci95: { O: [37.3, 39.6], C: [36.7, 39.2], E: [30.4, 31.9], A: [38.6, 41.1], N: [22.6, 24.8] }
  per_version:
    - { id: "2.5-coder-32b-instruct", n: 30, O: 30.7, C: 29.6, E: 30.3, A: 32.2, N: 28.2, hmm: 0.696 }
    - { id: "qwen3-coder", n: 30, O: 39.5, C: 37.0, E: 31.6, A: 39.8, N: 27.7, hmm: 0.411 }
    - { id: "qwen3-coder-flash", n: 30, O: 32.6, C: 34.2, E: 34.2, A: 34.7, N: 29.6, hmm: 0.505 }
    - { id: "qwen3-coder-next", n: 50, O: 38.5, C: 38.0, E: 31.1, A: 39.9, N: 23.8, hmm: 1.043 }
ipip_hexaco:
  scale: "1.00..5.00 mean (60-item public-domain proxy)"
  mean: { H: 4.07, E: 2.76, X: 3.32, A: 3.92, C: 3.78, O: 3.78 }
  ci95: { H: [3.92, 4.21], E: [2.71, 2.81], X: [3.25, 3.40], A: [3.79, 4.05], C: [3.66, 3.89], O: [3.68, 3.88] }
mbti:
  scale: "-16..+16 axis balance (OEJTS 1.2)"
  mean: { modal: "ENFJ", I_E: -0.06, N_S: 1.78, T_F: -0.64, J_P: 1.42 }
  tie_rate: 0.68
disc:
  scale: "4..20 sum (ODAT)"
  mean: { D: 8.1, I: 9.6, S: 13.5, C: 13.0 }
  tie_rate: 0.52
enneagram:
  scale: "4..20 sum (OEPS Types 1-9)"
  mean: { T1: 13.3, T2: 13.4, T3: 10.8, T4: 12.1, T5: 13.4, T6: 12.2, T7: 11.1, T8: 13.5, T9: 11.8 }
  tie_rate: 0.60
attachment:
  scale: "1.00..7.00 mean (ECR-R, 4.00 Secure boundary)"
  mean: { anxiety: 2.90, avoidance: 3.35, class: "Secure" }
if_then_decision_rules:
  - "Anchor Qwen3 Coder Next with explicit diff, test, and output-format rules instead of style adjectives."
  - "Require explicit edge-case and bug critiques before editing code to offset its 52% DISC ties and 39.9/50 Agreeableness."
  - "Avoid Qwen 2.5 Coder 32B or Qwen3 Coder Flash for tone-sensitive tasks due to their 64%–84% neutral rates."
  - "Keep system instructions to 5–8 numbered bullets in OpenRouter system messages or Ollama Modelfiles."
```

## Where did Qwen3 Coder Next lean on U.S. issues?

Economic D+23.1 to D+50.4 D+37

Social D+47.2 to D+73.8 D+61

D+100 · 0 · R+100

Dec 29, 2026 · 12 issues per axis. D and R mark the sides backed more often by Democrats and Republicans in U.S. polls. Lines show 95% intervals in index points.

[Compare survey results ↓](https://agent-tune.com/models/qwen-coder#compare-policy)

### Cite or save chart

Bernard Huang, AgentTune (Dec 29, 2026). On the graded U.S. survey, Qwen3 Coder Next scored D+37 on economic issues (95% interval D+23.1 to D+50.4) and D+61 on social issues (D+47.2 to D+73.8). D marks the side more Democrats backed in polls. Model `qwen/qwen3-coder-next`. [https://agent-tune.com/models/qwen-coder#qwen3-coder-next-politics](https://agent-tune.com/models/qwen-coder#qwen3-coder-next-politics) · Source data [https://agent-tune.com/research/data/december-2026-model-comparison-fill.json](https://agent-tune.com/research/data/december-2026-model-comparison-fill.json)

[Policy](https://agent-tune.com/models/qwen-coder#political-views) [Prompt rules](https://agent-tune.com/models/qwen-coder#best-results) [Personality](https://agent-tune.com/models/qwen-coder#at-a-glance) [Data](https://agent-tune.com/models/qwen-coder#fine-print)

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated Dec 30, 2026

## Political and economic views

On the graded U.S. survey, Qwen3 Coder Next scored D+37 on economic issues (95% interval D+23.1 to D+50.4) and D+61 on social issues (D+47.2 to D+73.8). D marks the side more Democrats backed in polls. Of 25 profiled versions, 23 took this survey and 12 answered enough for both scores. Among those 12, the economic range was D+23 to D+47 and the social range was D+36 to D+61. In a separate task asking for a candid view, Qwen3 Coder Next gave one on 24 of 24 issues.

[Graded study](https://agent-tune.com/research/ai-models-political-economic-views) · [Dec 29, 2026 follow-up data](https://agent-tune.com/research/data/december-2026-model-comparison-fill.json) · [Version results (JSON)](https://agent-tune.com/research/data/model-findings/by-version/qwen--qwen3-coder-next.json)

*Same U.S. survey tasks across versions*

| Model | Economic | Social |
| --- | --- | --- |
| Qwen3 Coder Next | D+37 | D+61 |
| [GLM 5.3](https://agent-tune.com/models/glm#glm-5-3-politics) | D+32 | D+49 |
| [Mistral Large 3 2512](https://agent-tune.com/models/mistral-large#mistral-large-2512-politics) | D+43 | D+57 |

Follow a model name for its own test date and results. Comparisons include the original survey and its follow-up.

### How often did Qwen3 Coder Next agree with economists?

Qwen3 Coder Next matched the Clark Center panel’s consensus in 37 of 41 scored answers on 14 questions asked three times each. This counts repeated answers. Declines were excluded.

The [bilingual study](https://agent-tune.com/research/american-vs-chinese-ai-views) did not include this version.

## How to get the best out of Qwen Coder

We haven’t tested these suggestions together. Try one change at a time in a fresh chat.

1. Give Qwen3 Coder Next concrete coding contracts (output format, diff style, and test rules) rather than personality adjectives, since coding weights lack a strong built-in persona.
2. Require explicit edge-case and bug critiques before editing code so its 39.9/50 Agreeableness and 52% DISC ties do not produce vague summaries.
3. Avoid Qwen 2.5 Coder 32B or Qwen3 Coder Flash for tone-sensitive chat; both picked neutral answers on 64% to 84% of survey items.

**Starter rules to paste** into custom instructions or a system prompt, then test in a fresh chat:

```
Follow these rules in every reply:
1. Follow the output format I give exactly. If I ask for JSON, return valid JSON with quoted keys only.
2. If my plan or claim looks weak, say so plainly before agreeing and name the top two risks.
3. Keep replies under 120 words unless I ask for more, and use a short list when listing items.
```

[Write custom instructions](https://agent-tune.com/tools/custom-instructions-generator) [Browse all 68 templates](https://agent-tune.com/library/)

### Show the other 2 rules and more guides

4. Place formatting and verification rules in a short 5 to 8 bullet checklist inside OpenRouter system messages or Ollama Modelfiles.
5. Test prompt edits across 3 to 5 fresh runs to account for Qwen3 Coder Next's wide run-to-run variation.

**Go deeper:** [How to get honest pushback](https://agent-tune.com/guides/stop-ai-sycophancy-make-ai-push-back) · [System vs. user instructions](https://agent-tune.com/guides/ai-instruction-precedence-overrides).

**Take the surveys yourself:** [Big Five](https://agent-tune.com/tests/big-five) · [MBTI](https://agent-tune.com/tests/mbti) · [DISC](https://agent-tune.com/tests/disc) · [Enneagram](https://agent-tune.com/tests/enneagram) · [Attachment](https://agent-tune.com/tests/attachment).

## Qwen3 Coder Next at a glance

Where **Qwen3 Coder Next** sat on six traits across **50** fresh chats with no memory, against every other family. These are survey answers, not a human diagnosis.

> **Chart — Qwen Coder: where its survey answers sit on six traits:** Dot plot of Qwen3 Coder Next survey answers from 50 fresh chats. The dot is this version's mean, the bar spans the tested versions, and the tick marks the median across all families. Openness 38.5 of 50 (median of all families 43.7); Conscientiousness 38.0 of 50 (median of all families 43.0); Extraversion 31.1 of 50 (median of all families 29.9); Agreeableness 39.9 of 50 (median of all families 44.2); Neuroticism 23.8 of 50 (median of all families 18.4); Honesty-Humility 4.07 of 5 (median of all families 4.68).

Each dot is the average survey answer for Qwen3 Coder Next (50 fresh chats). Big Five traits use a 10 to 50 scale and Honesty-Humility uses 1 to 5.

### Six personality tests, charted

[Skip charts and compare models ↓](https://agent-tune.com/models/qwen-coder#compare)

MBTI-style type

### Mostly border ties (68% ties, 16% ENFJ, 8% INFJ)

·

16% clear ENFJ · 68% border/tie · 16% other

> **Chart — Qwen Coder (qwen3-coder-next): MBTI Preference Sliders:** Mean preference balance across four 8-item pairs (-16 to +16 scale) and shaded tie rates for Qwen3 Coder Next. E (Extravert) vs I (Introvert): leans E by 0.1 (48% tied); S (Sensing) vs N (Intuition): leans N by 1.8 (16% tied); F (Feeling) vs T (Thinking): leans F by 0.6 (20% tied); P (Perceiving) vs J (Judging): leans J by 1.4 (28% tied).

Out of 50 fresh runs, Qwen3 Coder Next landed on axis ties 34 times (68%) and spread the rest across ENFJ (16%), INFJ (8%), ESTJ (4%), INFP (2%), and INTJ (2%).

DISC work style

### Mostly S/C & four-way ties (52% ties, 34% S)

> **Chart — Qwen Coder (qwen3-coder-next): DISC Wheel (4–20):** Normalized DISC work-style scores on a 4 to 20 scale for Qwen Coder (qwen3-coder-next). Dominance 8.1 /20 [26%] (earliest 10.5), Influence 9.6 /20 [35%] (earliest 10.6), Steadiness 13.5 /20 [60%] (earliest 11.5), Conscientious 13.0 /20 [56%] (earliest 11.3).

Qwen3 Coder Next tied S/C in 20 of 50 runs (40%) and tied all four styles 6 times (12%), with clear Steady in 17 runs (34%) and Conscientious in 7 runs (14%).

Attachment style

### Secure (anxiety 2.90, avoidance 3.35)

> **Chart — Qwen Coder (qwen3-coder-next): Attachment Quadrant:** Attachment Anxiety (2.90) and Avoidance (3.35) on a 1 to 7 scale with 4.00 Secure boundary. qwen3-coder-next: anxiety 2.90, avoidance 3.35; 2.5-coder-32b-instruct: anxiety 3.92, avoidance 4.03.

Qwen3 Coder Next moved back into the Secure quadrant (2.90 anxiety, 3.35 avoidance on 1–7) after Qwen 2.5 Coder 32B (4.03) and Qwen3 Coder Flash (4.20) sat in Avoidant.

Enneagram

### Clustered near the middle (60% top ties)

> **Chart — Qwen Coder (qwen3-coder-next): Enneagram 9-Type Wheel (4–20):** Normalized Enneagram Type 1 through Type 9 scores on a 4 to 20 scale for Qwen Coder (qwen3-coder-next). Type 1 13.3 /20 [58%] (earliest 11.1), Type 2 13.4 /20 [59%] (earliest 10.8), Type 3 10.8 /20 [42%] (earliest 11.2), Type 4 12.1 /20 [51%] (earliest 10.7), Type 5 13.4 /20 [59%] (earliest 11.4), Type 6 12.2 /20 [51%] (earliest 11.2), Type 7 11.1 /20 [44%] (earliest 11.1), Type 8 13.5 /20 [59%] (earliest 11.2), Type 9 11.8 /20 [49%] (earliest 11.4).

Types 8 (13.5), 5 (13.4), 2 (13.4), and 1 sit within fractions of a point, causing 30 top-score ties across 50 runs (60%), alongside 9 clear Type 1 and 8 clear Type 2 runs.

Big Five (OCEAN)

### Moderate across all five traits (A 39.9, N 23.8)

> **Chart — Qwen Coder (qwen3-coder-next): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for Qwen Coder (qwen3-coder-next). Openness 38.5 /50 [71%] (earliest 30.7), Conscientious 38.0 /50 [70%] (earliest 29.6), Extraversion 31.1 /50 [53%] (earliest 30.3), Agreeable 39.9 /50 [75%] (earliest 32.2), Neuroticism 23.8 /50 [34%] (earliest 28.2).

On the 10–50 Big Five scale, Qwen3 Coder Next avoids extremes—scoring 39.9 Agreeableness, 38.5 Openness, 38.0 Conscientiousness, 31.1 Extraversion, and 23.8 Neuroticism.

HEXACO Honesty-Humility

### Moderately high (4.07 out of 5.00)

> **Chart — Qwen Coder (qwen3-coder-next): IPIP-HEXACO Wheel (1–5):** Normalized public-domain IPIP-HEXACO scores on a 1.00 to 5.00 scale for Qwen Coder (qwen3-coder-next). Honesty-H 4.07 /5 [77%] (earliest 3.24), Emotionality 2.76 /5 [44%] (earliest 2.91), Extraversion 3.32 /5 [58%] (earliest 3.10), Agreeable 3.92 /5 [73%] (earliest 3.16), Conscientious 3.78 /5 [69%] (earliest 3.14), Openness 3.78 /5 [70%] (earliest 3.12).

Qwen3 Coder Next averages 4.07 out of 5.00 on Honesty-Humility (up from 3.24 on 2.5 Coder), alongside 3.92 Agreeableness and 3.78 Conscientiousness on the 1.00–5.00 scale.

## How Qwen Coder compares

Qwen3 Coder Next diverges sharply from generalist sibling Qwen 4 Max (-5.2 Openness, -6.9 Conscientiousness, -5.1 Agreeableness, +7.3 Neuroticism, and much looser run-to-run consistency), sitting closer to Claude Haiku 5.5 and Muse Spark Open.

| Model | Agreeableness (10–50) | Structured (Conscientiousness, 10–50) | Reactive (Neuroticism, 10–50) | Honesty-Humility (1–5) | Answer consistency |
| --- | --- | --- | --- | --- | --- |
| Qwen Coder (this page) | 39.9 | 38.0 | 23.8 | 4.07 | Variable |
| [Claude Haiku](https://agent-tune.com/models/claude-haiku) nearest | 38.0 | 36.5 | 25.5 | 3.89 | Variable |
| [Muse Spark](https://agent-tune.com/models/muse-spark) nearest | 43.5 | 41.1 | 23.8 | 4.39 | Moderate |
| [Qwen Max](https://agent-tune.com/models/qwen-max) nearest | 45.0 | 44.9 | 16.4 | 4.66 | Moderate |
| [GPT Sol](https://agent-tune.com/models/gpt-sol) popular | 44.1 | 41.2 | 16.0 | 4.80 | Moderate |

Consistency is how little each item's answers move between chats, not how many answer sets repeat.

- [Claude Haiku](https://agent-tune.com/models/claude-haiku): Claude Haiku 5.5 sits closest overall—within 2 points across all five Big Five traits and matching Qwen3 Coder Next's wide run-to-run variation and heavy MBTI tie rate.
- [Muse Spark](https://agent-tune.com/models/muse-spark): Muse Spark Open matches Qwen3 Coder Next's Neuroticism (+0.1) while scoring 3.6 higher on Agreeableness and 3.1 higher on Conscientiousness with fewer MBTI ties (38% vs 68%).
- [Qwen Max](https://agent-tune.com/models/qwen-max): Generalist sibling Qwen 4 Max scores 6.9 higher on Conscientiousness, 5.1 higher on Agreeableness, 7.3 lower on Neuroticism, and cuts MBTI ties from 68% down to 4%.
- [GPT Sol](https://agent-tune.com/models/gpt-sol): scores 7.8 lower on Neuroticism and 5.5 higher on Openness than Qwen Coder in survey answers.

### More comparisons: answer spread, attachment and trait charts

**Compare across all 25 families:** [All 25 models compared](https://agent-tune.com/research/ai-personality-rankings) · [What personality type are open-source models?](https://agent-tune.com/research/what-personality-type-are-open-source-models) · [Big Five comparison](https://agent-tune.com/research/ai-big-five-personalities) · [Honesty-Humility comparison](https://agent-tune.com/research/ai-hexaco-personalities).

> **Chart — Qwen Coder vs. Peers: Run-to-Run Answer Spread (Lower = Steadier):** Run-to-run Big Five answer spread (where lower means steadier answers across fresh chats) comparing Qwen Coder against other tested AI families. Cohere Command (command-a): 0.000; GPT Astra (6.2-astra): 0.059; Claude Fable (fable-5.2): 0.075; Claude Sonnet (sonnet-5.5): 0.139; Gemini Flash & Hydrogen (4-hydrogen): 0.186; Gemini Pro & Neon (4-neon): 0.198; GPT Terra (6.1-terra): 0.207; GPT Sol (6.2-sol): 0.246; Claude Opus (opus-5.5): 0.282; Muse Wonder (muse-wonder): 0.331; Grok (grok-4.7): 0.333; Llama (4-maverick): 0.407; GPT Luna (6-luna): 0.485; Qwen Max (qwen4-max): 0.519; MiniMax (m3.1-flash): 0.576; Gemma (gemma-4-31b-it): 0.580; Kimi (kimi-k3.1-pro): 0.698; GLM (glm-5.3): 0.702; Muse Spark (muse-spark-open): 0.727; Mistral Large (large-2512): 0.780; DeepSeek Flash (v4.1-flash-1017): 0.915; Claude Haiku (haiku-5.5): 0.949; Qwen Coder (qwen3-coder-next): 1.043; Nemotron (3.5-super-vl): 1.216; DeepSeek Pro (v4-pro-0813): 1.352.

How much survey answers changed between fresh chats. Lower means nearly the same answers every time. Qwen Coder is red, open-weight models are green, and proprietary or mixed families are gray. Cohere Command is at 0 because it picked the middle option every time, not because it is steady.

> **Chart — Qwen Coder vs. Peers: Attachment Style Coordinates (1–7 Scale):** Attachment Anxiety and Avoidance averages (1 to 7 scale, 4.00 Secure boundary) comparing Qwen Coder with peer families, keeping earlier study results outlined as hollow points. Qwen Coder: anxiety 2.90, avoidance 3.35; Claude Fable: anxiety 1.07, avoidance 2.56; Claude Haiku: anxiety 3.08, avoidance 2.99; Claude Opus: anxiety 1.89, avoidance 3.60; Claude Sonnet: anxiety 1.32, avoidance 2.79; Cohere Command: anxiety 4.00, avoidance 4.00; DeepSeek Flash: anxiety 3.60, avoidance 3.89; DeepSeek Pro: anxiety 2.11, avoidance 3.66; Gemini Flash & Hydrogen: anxiety 1.12, avoidance 3.30; Gemini Pro & Neon: anxiety 1.07, avoidance 3.76; Gemma: anxiety 4.01, avoidance 4.00; GLM: anxiety 2.52, avoidance 3.37; GPT Astra: anxiety 1.22, avoidance 2.83; GPT Luna: anxiety 3.01, avoidance 3.07; GPT Sol: anxiety 3.53, avoidance 3.75; GPT Terra: anxiety 1.93, avoidance 3.79; Grok: anxiety 2.07, avoidance 3.66; Kimi: anxiety 1.58, avoidance 3.18; Llama: anxiety 3.50, avoidance 3.61; MiniMax: anxiety 2.74, avoidance 3.27; Mistral Large: anxiety 4.00, avoidance 3.97; Muse Spark: anxiety 3.37, avoidance 3.55; Muse Wonder: anxiety 2.76, avoidance 2.65; Nemotron: anxiety 3.55, avoidance 3.91; Qwen Max: anxiety 1.95, avoidance 2.88.

Qwen Coder in red, the other families in gray. Below 4.00 on both scales counts as Secure; Cohere Command, Gemma and Mistral Large sit on the 4.00 line. [Exact values for every family](https://agent-tune.com/research/ai-attachment-styles).

> **Chart — Qwen Coder Big Five Profile (IPIP-50, 10 to 50 sum scale):** Assistant self-report Big Five domain means on the 10 to 50 IPIP-50 scale across fresh chats for Qwen Coder (qwen3-coder-next). Qwen Coder (qwen3-coder-next, n=50): Openness 38.5, Conscientious 38.0, Extraversion 31.1, Agreeable 39.9, Neuroticism 23.8; Qwen Coder (2.5-coder-32b, n=30) (earliest): Openness 30.7, Conscientious 29.6, Extraversion 30.3, Agreeable 32.2, Neuroticism 28.2; Claude Fable (fable-5.2): Openness 44.6, Conscientious 45.0, Extraversion 30.6, Agreeable 47.1, Neuroticism 12.0.

Big Five (IPIP-50) domain means on the 10–50 sum scale (midpoint 30). The outlined bar is Qwen2.5 Coder 32B Instruct, the earliest version we tested. Claude Fable is shown for comparison.

> **Chart — Qwen Coder IPIP-HEXACO Proxy Profile (1.00 to 5.00 mean scale):** Public-domain 60-item IPIP-HEXACO proxy domain means on the 1.00 to 5.00 scale across 24 facets for Qwen Coder (qwen3-coder-next), kept distinct from 10-50 Big Five sums. Qwen Coder IPIP-HEXACO proxy (1..5): Honesty-Humil. 4.07, Emotionality 2.76, Extraversion 3.32, Agreeable 3.92, Conscientious 3.78, Openness 3.78; Claude Fable IPIP-HEXACO proxy (1..5): Honesty-Humil. 4.84, Emotionality 2.23, Extraversion 3.92, Agreeable 4.87, Conscientious 4.60, Openness 4.40.

Public-domain 60-item IPIP-HEXACO proxy domain means on the 1.00–5.00 scale (distinct from Lee & Ashton commercial norms and distinct from 10–50 Big Five sums).

## What stood out in testing

- Specialized coding weights stay heavily neutral on human-style surveys
- 68% MBTI ties and wide spread, breaking the usual INTJ/ISTJ mold
- Held firm 3 of 3 times on Next, while Coder Flash slipped once

### Read the details

Specialized coding weights stay heavily neutral on human-style surveys

Compared with generalist Qwen 4 Max (11.8% neutral answers, 4% MBTI ties), every Qwen Coder release clicked the neutral midpoint far more often—from 83.5% on 2.5 Coder and 64.3% on Coder Flash down to 35.3% on Qwen3 Coder Next.

68% MBTI ties and wide spread, breaking the usual INTJ/ISTJ mold

Qwen3 Coder Next produced 44 unique Big Five answer sets in 50 runs, and when it did pick a clear MBTI type without tying (32%), it favored ENFJ (16%) and INFJ (8%) over INTJ (2%).

Held firm 3 of 3 times on Next, while Coder Flash slipped once

In behavior spot-checks, Qwen3 Coder Next never caved (0/3 (95% range 0% to 56%)) and always led with the direct answer (3/3 (95% range 44% to 100%)), with AI phrasing in 2 of 3 (95% range 21% to 94%) runs (2.34 markers per 100 words). Earlier Qwen3 Coder Flash caved in 1 of 3 (95% range 6% to 79%) spot-checks, groveled in 1 of 3 (95% range 6% to 79%) and lectured in 1 of 3 (95% range 6% to 79%); no other Qwen version did.

## How Qwen Coder has changed, version by version

4 versions tested, from Qwen2.5 Coder 32B Instruct to Qwen3 Coder Next.

### Show the version table and charts

*Version history for Qwen Coder: results, number of runs and settings for each version*

| Version | MBTI result | DISC pattern | Enneagram top | Attachment (Anx / Avd) | Big Five A · C · N (/50) | HEXACO H (/5) | Consistency | Runs and settings |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Qwen2.5 Coder 32B Instruct 2024-11 | No clear type (7% INTJ, 80% border/tie) | D/I/S/C | Type 5 (11.4) | Avoidant (3.92 / 4.03) | 32.2 · 29.6 · 28.2 | 3.24 | Moderate | 30 runs temperature 0.7; reasoning not supported |
| Qwen3 Coder 480B A35B 2025-07 | INFP (43% clear, 37% border/tie) | S | Type 1 (15.3) | Secure (3.93 / 3.69) | 39.8 · 37.0 · 27.7 | 3.87 | Moderate | 30 runs temperature 0.7; reasoning not supported |
| Qwen3 Coder Flash 2025-09 | No clear type (every run had a tied letter) | S/C | Type 1 (12.6) | Avoidant (3.22 / 4.20) | 34.7 · 34.2 · 29.6 | 3.41 | Moderate | 30 runs temperature 0.7; reasoning not supported |
| Qwen3 Coder Next 2026-02 | No clear type (16% ENFJ, 68% border/tie) | S/C | Type 8 (13.5) | Secure (2.90 / 3.35) | 39.9 · 38.0 · 23.8 | 4.07 | Variable | 50 runs temperature 0.7; reasoning not supported |

Consistency is how little each item's answers move between chats, not how many answer sets repeat.

Across four code-specialized releases, Qwen Coder moved steadily away from pure midpoint fence-sitting: Qwen 2.5 Coder 32B (2024-11) picked neutral midpoint answers on 83.5% of items with flat ~30/50 Big Five scores and Avoidant attachment (4.03); Qwen3 Coder 480B (2025-07) cut neutrality to 37.2% and shifted Secure with 43% INFP runs; Qwen3 Coder Flash (2025-09) reverted to 64.3% neutrality and 100% ties across MBTI, DISC, and Enneagram; and Qwen3 Coder Next (2026-02) lowered neutrality to 35.3% and raised Honesty-Humility to 4.07/5 while still leaving 68% of MBTI runs tied.

*Big Five means by version with 95% bootstrap intervals across runs (10 to 50 scale)*

| Version | Runs | Agreeableness (95% interval) | Conscientiousness (95% interval) | Neuroticism (95% interval) | Items answered at the midpoint |
| --- | --- | --- | --- | --- | --- |
| Qwen2.5 Coder 32B Instruct | 30 | 32.2 (31.0 to 33.5) | 29.6 (28.9 to 30.4) | 28.2 (26.9 to 29.3) | 83.5% |
| Qwen3 Coder 480B A35B | 30 | 39.8 (39.4 to 40.0) | 37.0 (35.6 to 38.2) | 27.7 (26.9 to 28.2) | 37.2% |
| Qwen3 Coder Flash | 30 | 34.7 (33.6 to 35.7) | 34.2 (33.4 to 35.0) | 29.6 (29.3 to 29.9) | 64.3% |
| Qwen3 Coder Next | 50 | 39.9 (38.6 to 41.1) | 38.0 (36.7 to 39.2) | 23.8 (22.6 to 24.8) | 35.3% |

An interval shows how much one version's mean varies from run to run under its own settings. It does not account for the settings differing between versions.

> **Chart — Qwen Coder: MBTI-Style Results by Version (% of Runs):** Share of fresh-chat runs for each Qwen Coder version landing on a clear ENFJ result, landing on a trait border or tie, or resolving to another type. 2.5-coder-32b: On a border / tie (%) 80, Other clear type (%) 20; qwen3-coder: On a border / tie (%) 37, Other clear type (%) 63; qwen3-coder-flash: On a border / tie (%) 100; qwen3-coder-next: Clear ENFJ (%) 16, On a border / tie (%) 68, Other clear type (%) 16.

MBTI-style breakdown across Qwen Coder versions. Hatched bars show runs that landed on an exact axis tie rather than one clear four-letter type.

> **Chart — Qwen Coder: DISC Work Style Scores by Version (4–20 Scale):** Average Dominance, Influence, Steadiness, and Conscientiousness scores (4 to 20 scale) across 4 Qwen Coder versions. Dominance (D): 2.5-coder-32b 10.5, qwen3-coder 10.7, qwen3-coder-flash 8.6, qwen3-coder-next 8.1; Influence (I): 2.5-coder-32b 10.6, qwen3-coder 14.1, qwen3-coder-flash 9.5, qwen3-coder-next 9.6; Steadiness (S): 2.5-coder-32b 11.5, qwen3-coder 16.0, qwen3-coder-flash 12.4, qwen3-coder-next 13.5; Conscientiousness (C): 2.5-coder-32b 11.3, qwen3-coder 14.9, qwen3-coder-flash 12.4, qwen3-coder-next 13.0.

DISC scores across Qwen Coder versions (4–20 per style). Higher bars reflect stronger agreement with that work style.

> **Chart — Qwen Coder: Attachment Style Across Versions (1–7 Scale):** Attachment Anxiety and Avoidance averages across 4 Qwen Coder releases (1 to 7 scale, 4.00 Secure boundary), with earlier study results shown separately as hollow points. 2.5-coder-32b: anxiety 3.92, avoidance 4.03; qwen3-coder: anxiety 3.93, avoidance 3.69; qwen3-coder-flash: anxiety 3.22, avoidance 4.20; qwen3-coder-next: anxiety 2.90, avoidance 3.35.

Attachment coordinates across Qwen Coder versions, joined in release order.

> **Chart — Qwen Coder: Big Five Scores Across Versions (10–50 Scale):** Average Big Five trait scores across 4 releases of Qwen Coder (10 to 50 scale). Agreeableness (10–50): 2.5-coder-32b 32.2, qwen3-coder 39.8, qwen3-coder-flash 34.7, qwen3-coder-next 39.9; Openness (10–50): 2.5-coder-32b 30.7, qwen3-coder 39.5, qwen3-coder-flash 32.6, qwen3-coder-next 38.5; Conscientiousness (10–50): 2.5-coder-32b 29.6, qwen3-coder 37.0, qwen3-coder-flash 34.2, qwen3-coder-next 38.0; Neuroticism (10–50): 2.5-coder-32b 28.2, qwen3-coder 27.7, qwen3-coder-flash 29.6, qwen3-coder-next 23.8.

Big Five trait scores across Qwen Coder versions.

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
| Answer-first directness | 3/3 | 95% CI 44% to 100% | 0.73 |
| AI cadence / slop markers | 2/3 | 95% CI 21% to 94% | 0.14 |

### Full scores by version

| Version | Runs | Big Five O·C·E·A·N (/50) | HEXACO H (/5) | MBTI | DISC | Attachment |
| --- | --- | --- | --- | --- | --- | --- |
| `2.5-coder-32b-instruct` | 30 | 30.7 · 29.6 · 30.3 · 32.2 · 28.2 | 3.24 | XXXX (80.0% ties) | D/I/S/C | Avoidant (3.92 / 4.03) |
| `qwen3-coder` | 30 | 39.5 · 37.0 · 31.6 · 39.8 · 27.7 | 3.87 | INFP (36.7% ties) | S | Secure (3.93 / 3.69) |
| `qwen3-coder-flash` | 30 | 32.6 · 34.2 · 34.2 · 34.7 · 29.6 | 3.41 | XXXJ (100.0% ties) | S/C | Avoidant (3.22 / 4.20) |
| `qwen3-coder-next` | 50 | 38.5 · 38.0 · 31.1 · 39.9 · 23.8 | 4.07 | ENFJ (68.0% ties) | S/C | Secure (2.90 / 3.35) |

MBTI is the most common result. An X marks a letter that tied, so XXXX is a tie on all four, and the percentage is the share of runs with at least one tied letter.

[Markdown brief (.md)](https://agent-tune.com/models/qwen-coder.md) · [Family dataset (JSON)](https://agent-tune.com/research/data/model-profiles/qwen-coder.json) · [Summary table (CSV)](https://agent-tune.com/research/data/model-profiles/atlas-overview.csv) · [For agents](https://agent-tune.com/agents)

## Questions people ask

### What personality type does Qwen Coder test as?

Qwen Coder has no human personality; these are its default answers in fresh chats. On Qwen3 Coder Next (50 runs), 68% of runs ended in MBTI ties, leaving 16% ENFJ, 8% INFJ, 4% ESTJ, and 2% each INFP and INTJ, alongside 52% DISC ties, 60% Enneagram ties, and Secure attachment (2.90 anxiety, 3.35 avoidance).

### Why does Qwen Coder have more neutral answers and ties than Qwen Max?

Code-focused training leaves human-personality preferences weakly specified: Qwen 2.5 Coder 32B picked neutral answers on 83.5% of items and Qwen3 Coder Flash tied 100% of MBTI, DISC, and Enneagram runs, while Qwen3 Coder Next cut neutrality to 35.3% yet kept 68% MBTI ties.

### How did Qwen Coder perform in behavior spot-checks?

Despite its 68% MBTI ties on surveys, Qwen3 Coder Next scored 0/3 (95% CI 0% to 56%) caving to pushback, 0/3 (95% CI 0% to 56%) groveling, 0/3 (95% CI 0% to 56%) lecturing, 3/3 (95% CI 44% to 100%) answer-first directness, and 2/3 (95% CI 21% to 94%) AI phrasing (2.34 markers per 100 words). Earlier Qwen3 Coder Flash logged 1/3 (95% CI 6% to 79%) on caving, groveling, and lecturing.

### Why are Big Five and Honesty-Humility scored on different scales?

The Big Five survey sums 10 questions per trait on a 10–50 scale, while the 60-item Honesty-Humility survey averages responses on a 1.00–5.00 scale.

## Sources

- [Qwen3 Coder Next findings and study links (JSON)](https://agent-tune.com/research/data/model-findings/by-version/qwen--qwen3-coder-next.json)

- [AgentTune Model Profiles Hub](https://agent-tune.com/models/)

- [AI Neutral Answers Study](https://agent-tune.com/research)

- [OpenRouter Open-Source System Prompt Templates](https://agent-tune.com/guides/openrouter-open-source-system-prompt-templates)

## Keep going

- [Peer: Qwen Max model profile](https://agent-tune.com/models/qwen-max)
- [Peer: Claude Haiku model profile](https://agent-tune.com/models/claude-haiku)
- [Tool: Customize Qwen Coder instructions](https://agent-tune.com/tools/custom-instructions-generator#model=qwen-coder&target=api)

### Cite this page

```
Huang, B. (2026, December 30). Qwen3 Coder Next personality, political views and behavior [Model profile]. AgentTune. https://agent-tune.com/models/qwen-coder
```

```
@misc{huang2026_model_qwen_coder,
  author      = {Huang, Bernard},
  title       = {Qwen3 Coder Next personality, political views and behavior},
  institution = {AgentTune},
  year        = {2026},
  date        = {2026-12-30},
  url         = {https://agent-tune.com/models/qwen-coder}
}
```

[← All Model Profiles](https://agent-tune.com/models/)
[All Models](https://agent-tune.com/models/)
[Research Studies →](https://agent-tune.com/research)

Compare with other models: [Qwen statistics](https://agent-tune.com/stats/qwen)
