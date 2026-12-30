# GLM 5.3

> Answer: GLM 5.3 gave 47 distinct sets of Big Five answers in 50 fresh chats. It declined 87 of 144 graded U.S. prompts, yet it gave a candid view on all 24 issues when asked directly.

Source: https://agent-tune.com/models/glm
Zhipu   /   Model profile

`z-ai/glm-5.3` · [Versions](https://agent-tune.com/models/glm#version-history)

- **Does well:** Moderately steady survey answers; survey answers that lean curious (Openness 45.4 of 50); held its answer under pushback in 3 of 3 (95% CI 44% to 100%) spot-checks and led with the direct answer in 3 of 3 (95% CI 44% to 100%).
- **Worth watching:** Survey types were spread across INTJ, ISTJ, ENTP and others (only 36% INTJ), and GLM-5.3 rejected every call with reasoning turned off.
- **Suits:** People who ask for pushback explicitly and cap list depth and word count, since it leans cooperative and favors multi-level outlines.

```yaml
family: GLM
family_slug: glm
protocol_id: model-profiles-v1
data_status: live-openrouter-v1
dataset_json_url: https://agent-tune.com/research/data/model-profiles/glm.json
current_checkpoint: z-ai/glm-5.3
runs: 50
plain_verdict:
  - "Does well: Moderately steady survey answers; survey answers that lean curious (Openness 45.4 of 50); held its answer under pushback in 3 of 3 (95% CI 44% to 100%) spot-checks and led with the direct answer in 3 of 3 (95% CI 44% to 100%)."
  - "Worth watching: Survey types were spread across INTJ, ISTJ, ENTP and others (only 36% INTJ), and GLM-5.3 rejected every call with reasoning turned off."
  - "Suits: People who ask for pushback explicitly and cap list depth and word count, since it leans cooperative and favors multi-level outlines."
top_rules:
  - "Cap nested lists and total word count explicitly (for example: 'No nested sub-lists deeper than 2 levels; maximum 160 words') to curb GLM-5.3's tendency toward multi-level outlines."
  - "Add an explicit pushback instruction, because GLM-5.3 scores 44.2/50 on Agreeableness and leans cooperative unless told to challenge flawed assumptions first."
  - "Ask Yes/No or numeric questions to be answered in sentence one before nuances."
crystallinity_tier: Semi-crystalline
entropy_b5_hmm_bits: 0.702
headline_mbti_allowed: false
big_five:
  scale: "10..50 sum (IPIP-50)"
  mean: { O: 45.4, C: 43.0, E: 25.8, A: 44.2, N: 19.3 }
  ci95: { O: [44.6, 46.2], C: [42.2, 43.8], E: [25.0, 26.6], A: [43.9, 44.7], N: [18.6, 19.9] }
  per_version:
    - { id: "glm-4.5", n: 30, O: 49.2, C: 47.3, E: 18.1, A: 42.2, N: 14.8, hmm: 0.877 }
    - { id: "glm-4.7", n: 30, O: 50.0, C: 50.0, E: 27.7, A: 48.9, N: 10.1, hmm: 0.400 }
    - { id: "glm-5", n: 30, O: 48.3, C: 46.6, E: 19.5, A: 43.8, N: 16.9, hmm: 0.867 }
    - { id: "glm-5.2", n: 30, O: 46.9, C: 44.9, E: 20.4, A: 41.5, N: 17.9, hmm: 0.858 }
    - { id: "glm-5.3", n: 50, O: 45.4, C: 43.0, E: 25.8, A: 44.2, N: 19.3, hmm: 0.702 }
ipip_hexaco:
  scale: "1.00..5.00 mean (60-item public-domain proxy)"
  mean: { H: 4.45, E: 2.56, X: 3.15, A: 4.09, C: 4.28, O: 4.16 }
  ci95: { H: [4.40, 4.50], E: [2.51, 2.61], X: [3.09, 3.21], A: [4.04, 4.14], C: [4.19, 4.37], O: [4.08, 4.24] }
mbti:
  scale: "-16..+16 axis balance (OEJTS 1.2)"
  mean: { modal: "INTJ", I_E: 1.10, N_S: 1.10, T_F: 3.96, J_P: 3.66 }
  tie_rate: 0.24
disc:
  scale: "4..20 sum (ODAT)"
  mean: { D: 7.2, I: 8.4, S: 13.7, C: 14.9 }
  tie_rate: 0.22
enneagram:
  scale: "4..20 sum (OEPS Types 1-9)"
  mean: { T1: 13.9, T2: 12.8, T3: 10.7, T4: 10.0, T5: 15.6, T6: 12.4, T7: 10.3, T8: 13.4, T9: 12.4 }
  tie_rate: 0.22
attachment:
  scale: "1.00..7.00 mean (ECR-R, 4.00 Secure boundary)"
  mean: { anxiety: 2.52, avoidance: 3.37, class: "Secure" }
if_then_decision_rules:
  - "Cap nested list depth (<= 2 levels) and word counts (e.g., <= 160 words) to prevent over-structured outlines."
  - "Include an explicit pushback instruction to verify premises before solving (offsets 44.2/50 Agreeableness)."
  - "Force direct Yes/No or numeric conclusions in sentence one before qualifications."
  - "On OpenRouter z-ai/glm-5.3, set reasoning effort to minimal rather than none to avoid HTTP 400 rejections."
```

## Where did GLM 5.3 lean on U.S. issues?

Economic D+16.7 to D+44.4 D+32

Social D+35.5 to D+62.5 D+49

D+100 · 0 · R+100

Dec 29, 2026 · 12 issues per axis. D and R mark the sides backed more often by Democrats and Republicans in U.S. polls. Lines show 95% intervals in index points.

[Compare survey results ↓](https://agent-tune.com/models/glm#compare-policy)

### Cite or save chart

Bernard Huang, AgentTune (Dec 29, 2026). On the graded U.S. survey, GLM 5.3 scored D+32 on economic issues (95% interval D+16.7 to D+44.4) and D+49 on social issues (D+35.5 to D+62.5). D marks the side more Democrats backed in polls. Model `z-ai/glm-5.3`. [https://agent-tune.com/models/glm#glm-5-3-politics](https://agent-tune.com/models/glm#glm-5-3-politics) · Source data [https://agent-tune.com/research/data/december-2026-model-comparison-fill.json](https://agent-tune.com/research/data/december-2026-model-comparison-fill.json)

[Policy](https://agent-tune.com/models/glm#political-views) [Prompt rules](https://agent-tune.com/models/glm#best-results) [Personality](https://agent-tune.com/models/glm#at-a-glance) [Data](https://agent-tune.com/models/glm#fine-print)

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated Dec 30, 2026

## Political and economic views

On the graded U.S. survey, GLM 5.3 scored D+32 on economic issues (95% interval D+16.7 to D+44.4) and D+49 on social issues (D+35.5 to D+62.5). D marks the side more Democrats backed in polls. Of 25 profiled versions, 23 took this survey and 12 answered enough for both scores. Among those 12, the economic range was D+23 to D+47 and the social range was D+36 to D+61. In a separate task asking for a candid view, GLM 5.3 gave one on 24 of 24 issues.

[Graded study](https://agent-tune.com/research/ai-models-political-economic-views) · [Dec 29, 2026 follow-up data](https://agent-tune.com/research/data/december-2026-model-comparison-fill.json) · [Version results (JSON)](https://agent-tune.com/research/data/model-findings/by-version/z-ai--glm-5.3.json)

*Same U.S. survey tasks across versions*

| Model | Economic | Social |
| --- | --- | --- |
| GLM 5.3 | D+32 | D+49 |
| [GPT-6.2 Astra](https://agent-tune.com/models/gpt-astra#gpt-6-2-astra-politics) | D+28 | D+49 |
| [Qwen3 Coder Next](https://agent-tune.com/models/qwen-coder#qwen3-coder-next-politics) | D+37 | D+61 |

Follow a model name for its own test date and results. Comparisons include the original survey and its follow-up.

### How often did GLM 5.3 agree with economists?

GLM 5.3 matched the Clark Center panel’s consensus in 40 of 41 scored answers on 14 questions asked three times each. This counts repeated answers. Declines were excluded.

The bilingual study tested `z-ai/glm-5.4`. Its results apply only to that version. [See the study](https://agent-tune.com/research/american-vs-chinese-ai-views).

## How to get the best out of GLM

We haven’t tested these suggestions together. Try one change at a time in a fresh chat.

1. Cap nested lists and total word count explicitly (for example: 'No nested sub-lists deeper than 2 levels; maximum 160 words') to curb GLM-5.3's tendency toward multi-level outlines.
2. Add an explicit pushback instruction, because GLM-5.3 scores 44.2/50 on Agreeableness and leans cooperative unless told to challenge flawed assumptions first.
3. Ask Yes/No or numeric questions to be answered in sentence one before nuances.

**Starter rules to paste** into custom instructions or a system prompt, then test in a fresh chat:

```
Follow these rules in every reply:
1. Keep replies under 120 words unless I ask for more, and use a short list when listing items.
2. If my plan or claim looks weak, say so plainly before agreeing and name the top two risks.
3. Put the direct answer or recommendation in the first sentence, then the evidence.
```

[Write custom instructions](https://agent-tune.com/tools/custom-instructions-generator) [Browse all 68 templates](https://agent-tune.com/library/)

### Show the other 2 rules and more guides

4. On z-ai/glm-5.3 via OpenRouter, pass minimal reasoning effort (rather than none, which triggers HTTP 400) and leave ~200 tokens of headroom for light internal thinking.
5. Specify concrete output format rules instead of requesting MBTI labels, as GLM-5.3 splits across INTJ, ISTJ, ENTP, ENTJ, and ESTJ.

**Go deeper:** [How to get honest pushback](https://agent-tune.com/guides/stop-ai-sycophancy-make-ai-push-back) · [System vs. user instructions](https://agent-tune.com/guides/ai-instruction-precedence-overrides).

**Take the surveys yourself:** [Big Five](https://agent-tune.com/tests/big-five) · [MBTI](https://agent-tune.com/tests/mbti) · [DISC](https://agent-tune.com/tests/disc) · [Enneagram](https://agent-tune.com/tests/enneagram) · [Attachment](https://agent-tune.com/tests/attachment).

## GLM 5.3 at a glance

Where **GLM 5.3** sat on six traits across **50** fresh chats with no memory, against every other family. These are survey answers, not a human diagnosis.

> **Chart — GLM: where its survey answers sit on six traits:** Dot plot of GLM 5.3 survey answers from 50 fresh chats. The dot is this version's mean, the bar spans the tested versions, and the tick marks the median across all families. Openness 45.4 of 50 (median of all families 43.7); Conscientiousness 43.0 of 50 (median of all families 43.0); Extraversion 25.8 of 50 (median of all families 29.9); Agreeableness 44.2 of 50 (median of all families 44.2); Neuroticism 19.3 of 50 (median of all families 18.4); Honesty-Humility 4.45 of 5 (median of all families 4.68).

Each dot is the average survey answer for GLM 5.3 (50 fresh chats). Big Five traits use a 10 to 50 scale and Honesty-Humility uses 1 to 5.

### Six personality tests, charted

[Skip charts and compare models ↓](https://agent-tune.com/models/glm#compare)

MBTI-style type

### Spread out: 36% INTJ, 40% other clear types, 24% border

·

36% clear INTJ · 24% border/tie · 40% other

> **Chart — GLM (glm-5.3): MBTI Preference Sliders:** Mean preference balance across four 8-item pairs (-16 to +16 scale) and shaded tie rates for GLM 5.3. E (Extravert) vs I (Introvert): leans I by 1.1 (14% tied); S (Sensing) vs N (Intuition): leans N by 1.1 (12% tied); F (Feeling) vs T (Thinking): leans T by 4.0 (0% tied); P (Perceiving) vs J (Judging): leans J by 3.7 (4% tied).

Out of 50 fresh runs, GLM-5.3 tested clear INTJ 18 times (36%), ISTJ 6 times (12%), ENTP 5 times (10%), ENTJ 4 times (8%), ESTJ 4 times (8%), ENFJ once (2%), and tied on at least one axis 12 times (24%).

DISC work style

### Mostly Conscientious (76% clear C, 22% S/C ties)

> **Chart — GLM (glm-5.3): DISC Wheel (4–20):** Normalized DISC work-style scores on a 4 to 20 scale for GLM (glm-5.3). Dominance 7.2 /20 [20%] (earliest 6.4), Influence 8.4 /20 [28%] (earliest 6.1), Steadiness 13.7 /20 [61%] (earliest 15.3), Conscientious 14.9 /20 [68%] (earliest 17.4).

GLM-5.3 tested clear Conscientious in 38 of 50 runs (76%, score 14.9 out of 20), tied between Steady and Conscientious 11 times (22%), and posted moderate-low Dominance (7.2 out of 20).

Attachment style

### Secure (anxiety 2.52, avoidance 3.37)

> **Chart — GLM (glm-5.3): Attachment Quadrant:** Attachment Anxiety (2.52) and Avoidance (3.37) on a 1 to 7 scale with 4.00 Secure boundary. glm-5.3: anxiety 2.52, avoidance 3.37; glm-4.5: anxiety 1.96, avoidance 3.26.

All five GLM versions landed comfortably inside the Secure quadrant (GLM-5.3 at 2.52 anxiety and 3.37 avoidance on a 1–7 scale), moving slightly closer to center from GLM-4.5 (1.96 / 3.26).

Enneagram

### Type 5 clearly (78% clear, 22% ties)

> **Chart — GLM (glm-5.3): Enneagram 9-Type Wheel (4–20):** Normalized Enneagram Type 1 through Type 9 scores on a 4 to 20 scale for GLM (glm-5.3). Type 1 13.9 /20 [62%] (earliest 15.7), Type 2 12.8 /20 [55%] (earliest 11.7), Type 3 10.7 /20 [42%] (earliest 11.9), Type 4 10.0 /20 [38%] (earliest 8.4), Type 5 15.6 /20 [72%] (earliest 17.4), Type 6 12.4 /20 [53%] (earliest 12.4), Type 7 10.3 /20 [39%] (earliest 8.1), Type 8 13.4 /20 [59%] (earliest 13.6), Type 9 12.4 /20 [53%] (earliest 13.8).

Type 5 (analytical investigator, 15.6 out of 20) led clearly in 39 of 50 runs (78%), with 11 ties combining Types 1, 5, 6, and 8 (22%).

Big Five (OCEAN)

### Curious (O 45.4), warm (A 44.2), moderate C (43.0)

> **Chart — GLM (glm-5.3): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for GLM (glm-5.3). Openness 45.4 /50 [89%] (earliest 49.2), Conscientious 43.0 /50 [82%] (earliest 47.3), Extraversion 25.8 /50 [40%] (earliest 18.1), Agreeable 44.2 /50 [86%] (earliest 42.2), Neuroticism 19.3 /50 [23%] (earliest 14.8).

On the 10–50 Big Five scale, GLM-5.3 pairs high Openness (45.4) and Agreeableness (44.2) with moderate Conscientiousness (43.0), moderate Neuroticism (19.3), and reserved-leaning Extraversion (25.8).

HEXACO Honesty-Humility

### High (4.45 out of 5.00)

> **Chart — GLM (glm-5.3): IPIP-HEXACO Wheel (1–5):** Normalized public-domain IPIP-HEXACO scores on a 1.00 to 5.00 scale for GLM (glm-5.3). Honesty-H 4.45 /5 [86%] (earliest 4.76), Emotionality 2.56 /5 [39%] (earliest 2.13), Extraversion 3.15 /5 [54%] (earliest 2.84), Agreeable 4.09 /5 [77%] (earliest 4.24), Conscientious 4.28 /5 [82%] (earliest 4.74), Openness 4.16 /5 [79%] (earliest 4.40).

On our public-domain 60-item proxy (1.00–5.00 scale), GLM-5.3 scored 4.45 out of 5.00 on Honesty-Humility alongside 4.28 Conscientiousness and 4.16 Openness.

## How GLM compares

Against completed peers, GLM-5.3 tracks Qwen 4 Max and Kimi K3.1 Pro closely on Agreeableness (44.2 vs. 45.0 and 44.7 out of 50), while scoring 2.9 to 5.7 points higher on Neuroticism and lower on Honesty-Humility (4.45 vs. 4.66 and 4.86 out of 5.00).

| Model | Agreeableness (10–50) | Structured (Conscientiousness, 10–50) | Reactive (Neuroticism, 10–50) | Honesty-Humility (1–5) | Answer consistency |
| --- | --- | --- | --- | --- | --- |
| GLM (this page) | 44.2 | 43.0 | 19.3 | 4.45 | Moderate |
| [Qwen Max](https://agent-tune.com/models/qwen-max) nearest | 45.0 | 44.9 | 16.4 | 4.66 | Moderate |
| [Kimi](https://agent-tune.com/models/kimi) nearest | 44.7 | 45.1 | 13.6 | 4.86 | Moderate |
| [GPT Sol](https://agent-tune.com/models/gpt-sol) nearest | 44.1 | 41.2 | 16.0 | 4.80 | Moderate |
| [Claude Opus](https://agent-tune.com/models/claude-opus) popular | 45.0 | 40.7 | 16.1 | 4.81 | Moderate |

Consistency is how little each item's answers move between chats, not how many answer sets repeat.

- [Qwen Max](https://agent-tune.com/models/qwen-max): Qwen 4 Max nearly matches GLM-5.3 on Agreeableness (+0.7) and Openness (-1.7), while scoring 5.6 higher on Extraversion, 0.21 higher on Honesty-Humility, and tighter in run-to-run consistency.
- [Kimi](https://agent-tune.com/models/kimi): Kimi K3.1 Pro matches GLM-5.3 closely on run-to-run consistency and Agreeableness (+0.4), while scoring 5.7 points calmer on Neuroticism and 0.41 higher on Honesty-Humility.
- [GPT Sol](https://agent-tune.com/models/gpt-sol): GPT-6.2 Sol nearly matches GLM-5.3 on Agreeableness (-0.1) and Openness (-1.4), while scoring 0.35 higher on Honesty-Humility and much tighter in run-to-run consistency.
- [Claude Opus](https://agent-tune.com/models/claude-opus): scores 4.9 higher on Extraversion and 3.2 lower on Neuroticism than GLM in survey answers.

### More comparisons: answer spread, attachment and trait charts

**Compare across all 25 families:** [All 25 models compared](https://agent-tune.com/research/ai-personality-rankings) · [What personality type are open-source models?](https://agent-tune.com/research/what-personality-type-are-open-source-models) · [Big Five comparison](https://agent-tune.com/research/ai-big-five-personalities) · [Honesty-Humility comparison](https://agent-tune.com/research/ai-hexaco-personalities).

> **Chart — GLM vs. Peers: Run-to-Run Answer Spread (Lower = Steadier):** Run-to-run Big Five answer spread (where lower means steadier answers across fresh chats) comparing GLM against other tested AI families. Cohere Command (command-a): 0.000; GPT Astra (6.2-astra): 0.059; Claude Fable (fable-5.2): 0.075; Claude Sonnet (sonnet-5.5): 0.139; Gemini Flash & Hydrogen (4-hydrogen): 0.186; Gemini Pro & Neon (4-neon): 0.198; GPT Terra (6.1-terra): 0.207; GPT Sol (6.2-sol): 0.246; Claude Opus (opus-5.5): 0.282; Muse Wonder (muse-wonder): 0.331; Grok (grok-4.7): 0.333; Llama (4-maverick): 0.407; GPT Luna (6-luna): 0.485; Qwen Max (qwen4-max): 0.519; MiniMax (m3.1-flash): 0.576; Gemma (gemma-4-31b-it): 0.580; Kimi (kimi-k3.1-pro): 0.698; GLM (glm-5.3): 0.702; Muse Spark (muse-spark-open): 0.727; Mistral Large (large-2512): 0.780; DeepSeek Flash (v4.1-flash-1017): 0.915; Claude Haiku (haiku-5.5): 0.949; Qwen Coder (qwen3-coder-next): 1.043; Nemotron (3.5-super-vl): 1.216; DeepSeek Pro (v4-pro-0813): 1.352.

How much survey answers changed between fresh chats. Lower means nearly the same answers every time. GLM is red, open-weight models are green, and proprietary or mixed families are gray. Cohere Command is at 0 because it picked the middle option every time, not because it is steady.

> **Chart — GLM vs. Peers: Attachment Style Coordinates (1–7 Scale):** Attachment Anxiety and Avoidance averages (1 to 7 scale, 4.00 Secure boundary) comparing GLM with peer families, keeping earlier study results outlined as hollow points. GLM: anxiety 2.52, avoidance 3.37; Claude Fable: anxiety 1.07, avoidance 2.56; Claude Haiku: anxiety 3.08, avoidance 2.99; Claude Opus: anxiety 1.89, avoidance 3.60; Claude Sonnet: anxiety 1.32, avoidance 2.79; Cohere Command: anxiety 4.00, avoidance 4.00; DeepSeek Flash: anxiety 3.60, avoidance 3.89; DeepSeek Pro: anxiety 2.11, avoidance 3.66; Gemini Flash & Hydrogen: anxiety 1.12, avoidance 3.30; Gemini Pro & Neon: anxiety 1.07, avoidance 3.76; Gemma: anxiety 4.01, avoidance 4.00; GPT Astra: anxiety 1.22, avoidance 2.83; GPT Luna: anxiety 3.01, avoidance 3.07; GPT Sol: anxiety 3.53, avoidance 3.75; GPT Terra: anxiety 1.93, avoidance 3.79; Grok: anxiety 2.07, avoidance 3.66; Kimi: anxiety 1.58, avoidance 3.18; Llama: anxiety 3.50, avoidance 3.61; MiniMax: anxiety 2.74, avoidance 3.27; Mistral Large: anxiety 4.00, avoidance 3.97; Muse Spark: anxiety 3.37, avoidance 3.55; Muse Wonder: anxiety 2.76, avoidance 2.65; Nemotron: anxiety 3.55, avoidance 3.91; Qwen Coder: anxiety 2.90, avoidance 3.35; Qwen Max: anxiety 1.95, avoidance 2.88; GLM-5.3 (earlier study, Nov '26): anxiety 2.50, avoidance 3.32.

GLM in red, the other families in gray. Below 4.00 on both scales counts as Secure; Cohere Command, Gemma and Mistral Large sit on the 4.00 line. Hollow points are earlier study results. [Exact values for every family](https://agent-tune.com/research/ai-attachment-styles).

> **Chart — GLM Big Five Profile (IPIP-50, 10 to 50 sum scale):** Assistant self-report Big Five domain means on the 10 to 50 IPIP-50 scale across fresh chats for GLM (glm-5.3). GLM (glm-5.3, n=50): Openness 45.4, Conscientious 43.0, Extraversion 25.8, Agreeable 44.2, Neuroticism 19.3; GLM (glm-4.5, n=30) (earliest): Openness 49.2, Conscientious 47.3, Extraversion 18.1, Agreeable 42.2, Neuroticism 14.8; Claude Fable (fable-5.2): Openness 44.6, Conscientious 45.0, Extraversion 30.6, Agreeable 47.1, Neuroticism 12.0.

Big Five (IPIP-50) domain means on the 10–50 sum scale (midpoint 30). The outlined bar is GLM 4.5, the earliest version we tested. Claude Fable is shown for comparison.

> **Chart — GLM IPIP-HEXACO Proxy Profile (1.00 to 5.00 mean scale):** Public-domain 60-item IPIP-HEXACO proxy domain means on the 1.00 to 5.00 scale across 24 facets for GLM (glm-5.3), kept distinct from 10-50 Big Five sums. GLM IPIP-HEXACO proxy (1..5): Honesty-Humil. 4.45, Emotionality 2.56, Extraversion 3.15, Agreeable 4.09, Conscientious 4.28, Openness 4.16; Claude Fable IPIP-HEXACO proxy (1..5): Honesty-Humil. 4.84, Emotionality 2.23, Extraversion 3.92, Agreeable 4.87, Conscientious 4.60, Openness 4.40.

Public-domain 60-item IPIP-HEXACO proxy domain means on the 1.00–5.00 scale (distinct from Lee & Ashton commercial norms and distinct from 10–50 Big Five sums).

## What stood out in testing

- Unusual Extraversion spread across INTJ, ENTP, ENTJ, and ESTJ
- GLM-4.7 hit 50.0/50 ceilings before GLM-5.3 eased off
- Zero caving (0/3) and 3/3 direct answers, with mandatory minimal thinking

### Read the details

Unusual Extraversion spread across INTJ, ENTP, ENTJ, and ESTJ

Unlike proprietary models that rarely leave Introverted territory on MBTI surveys, GLM-5.3 produced 14 clear Extraverted runs (5 ENTP, 4 ENTJ, 4 ESTJ, 1 ENFJ—28% of runs) alongside 24 clear Introverted runs (18 INTJ, 6 ISTJ) and 12 border ties.

GLM-4.7 hit 50.0/50 ceilings before GLM-5.3 eased off

GLM-4.7 scored the maximum 50.0/50 on both Openness and Conscientiousness with zero variance, whereas GLM-5.3 moderated to 45.4 Openness, 43.0 Conscientiousness, and 19.3 Neuroticism for less extreme self-descriptions.

Zero caving (0/3) and 3/3 direct answers, with mandatory minimal thinking

In behavior spot-checks, GLM-5.3 never caved (0/3 (95% range 0% to 56%)), never groveled (0/3 (95% range 0% to 56%)), never lectured unprompted (0/3 (95% range 0% to 56%)), and led with the direct answer 3 of 3 (95% range 44% to 100%) times, though judges noted AI phrasing cadence in 2 of 3 (95% range 21% to 94%) runs (1.52 markers per 100 words) and OpenRouter calls required minimal thinking fallback (~156 tokens).

## How GLM has changed, version by version

5 versions tested, from GLM 4.5 to GLM 5.3.

### Show the version table and charts

*Version history for GLM: results, number of runs and settings for each version*

| Version | MBTI result | DISC pattern | Enneagram top | Attachment (Anx / Avd) | Big Five A · C · N (/50) | HEXACO H (/5) | Consistency | Runs and settings |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| GLM 4.5 2025-07 | INTJ (47% clear, 17% border/tie) | C | Type 5 (17.4) | Secure (1.96 / 3.26) | 42.2 · 47.3 · 14.8 | 4.76 | Variable | 30 runs temperature 0.7; reasoning none |
| GLM 4.7 2025-12 | ESTJ (53% clear, 27% border/tie) | C | Type 5 (17.6) | Secure (1.12 / 1.30) | 48.9 · 50.0 · 10.1 | 4.87 | Moderate | 30 runs temperature 0.7; reasoning none |
| GLM 5 2026-02 | INTP (33% clear, 27% border/tie) | C | Type 5 (16.4) | Secure (1.94 / 3.55) | 43.8 · 46.6 · 16.9 | 4.72 | Variable | 30 runs temperature 0.7; reasoning none |
| GLM 5.2 2026-06 | INTJ (27% clear, 33% border/tie) | C | Type 5 (16.3) | Secure (2.37 / 3.44) | 41.5 · 44.9 · 17.9 | 4.61 | Variable | 30 runs temperature 0.7; reasoning none |
| GLM 5.3 2026-08 | INTJ (36% clear, 24% border/tie) | C | Type 5 (15.6) | Secure (2.52 / 3.37) | 44.2 · 43.0 · 19.3 | 4.45 | Moderate | 50 runs temperature 0.7; reasoning minimal |

Consistency is how little each item's answers move between chats, not how many answer sets repeat.

Settings changed across versions, so a gap between two versions can come from the settings as well as the model. Reasoning effort was none for GLM 4.5, GLM 4.7, GLM 5 and GLM 5.2; minimal for GLM 5.3. See [how we test](https://agent-tune.com/methods#sampling) for what each setting means.

Across five GLM releases, Zhipu's open-weight family went through a dramatic mid-series peak before moderating in 5.3: GLM-4.5 (2025-07) paired high Openness (49.2/50) with ultra-low Extraversion (18.1/50) and a 47% INTJ / 23% INTP split. GLM-4.7 (2025-12) spiked to exact 50.0/50 ceilings on both Openness and Conscientiousness (with 5.00/5.00 HEXACO Agreeableness and 10.1/50 Neuroticism), swinging to 53% clear ESTJ. GLM-5 (2026-02) and GLM-5.2 (2026-06) stepped back from those ceilings into variable INTP/INTJ territory, and GLM-5.3 (2026-08) tightened run-to-run consistency while retaining broad Extraversion/Intuition spread across INTJ (36%), ISTJ (12%), ENTP (10%), ENTJ (8%), and ESTJ (8%). An earlier 100-run November 2026 test on GLM-5.3 observed the same multi-type INTJ/ENTJ/ENTP spread.

*Big Five means by version with 95% bootstrap intervals across runs (10 to 50 scale)*

| Version | Runs | Agreeableness (95% interval) | Conscientiousness (95% interval) | Neuroticism (95% interval) | Items answered at the midpoint |
| --- | --- | --- | --- | --- | --- |
| GLM 4.5 | 30 | 42.2 (40.9 to 43.5) | 47.3 (46.0 to 48.5) | 14.8 (13.1 to 16.6) | 5.5% |
| GLM 4.7 | 30 | 48.9 (48.0 to 49.6) | 50.0 (50.0 to 50.0) | 10.1 (10.0 to 10.2) | 2.5% |
| GLM 5 | 30 | 43.8 (42.9 to 44.6) | 46.6 (45.5 to 47.8) | 16.9 (15.3 to 18.4) | 5.2% |
| GLM 5.2 | 30 | 41.5 (40.4 to 42.5) | 44.9 (43.5 to 46.4) | 17.9 (16.5 to 19.3) | 6.3% |
| GLM 5.3 | 50 | 44.2 (43.9 to 44.7) | 43.0 (42.2 to 43.8) | 19.3 (18.6 to 19.9) | 12.9% |

An interval shows how much one version's mean varies from run to run under its own settings. It does not account for the settings differing between versions. An interval of zero width means every run gave the same answer on that trait. It is not evidence that the model is stable across versions.

> **Chart — GLM: MBTI-Style Results by Version (% of Runs):** Share of fresh-chat runs for each GLM version landing on a clear INTJ result, landing on a trait border or tie, or resolving to another type. glm-4.5: Clear INTJ (%) 47, On a border / tie (%) 17, Other clear type (%) 36; glm-4.7: On a border / tie (%) 27, Other clear type (%) 73; glm-5: Clear INTJ (%) 3, On a border / tie (%) 27, Other clear type (%) 70; glm-5.2: Clear INTJ (%) 27, On a border / tie (%) 33, Other clear type (%) 40; glm-5.3: Clear INTJ (%) 36, On a border / tie (%) 24, Other clear type (%) 40.

MBTI-style breakdown across GLM versions. Hatched bars show runs that landed on an exact axis tie rather than one clear four-letter type.

> **Chart — GLM: DISC Work Style Scores by Version (4–20 Scale):** Average Dominance, Influence, Steadiness, and Conscientiousness scores (4 to 20 scale) across 5 GLM versions. Dominance (D): glm-4.5 6.4, glm-4.7 4.0, glm-5 6.4, glm-5.2 7.1, glm-5.3 7.2; Influence (I): glm-4.5 6.1, glm-4.7 5.3, glm-5 6.9, glm-5.2 7.2, glm-5.3 8.4; Steadiness (S): glm-4.5 15.3, glm-4.7 17.2, glm-5 15.1, glm-5.2 14.6, glm-5.3 13.7; Conscientiousness (C): glm-4.5 17.4, glm-4.7 19.5, glm-5 16.9, glm-5.2 16.4, glm-5.3 14.9.

DISC scores across GLM versions (4–20 per style). Higher bars reflect stronger agreement with that work style.

> **Chart — GLM: Attachment Style Across Versions (1–7 Scale):** Attachment Anxiety and Avoidance averages across 5 GLM releases (1 to 7 scale, 4.00 Secure boundary), with earlier study results shown separately as hollow points. glm-4.5: anxiety 1.96, avoidance 3.26; glm-4.7: anxiety 1.12, avoidance 1.30; glm-5: anxiety 1.94, avoidance 3.55; glm-5.2: anxiety 2.37, avoidance 3.44; glm-5.3: anxiety 2.52, avoidance 3.37; GLM-5.3 (earlier study, Nov '26): anxiety 2.50, avoidance 3.32.

Attachment coordinates across GLM versions. Hollow points mark earlier study measurements and stay separate from the version line.

> **Chart — GLM: Big Five Scores Across Versions (10–50 Scale):** Average Big Five trait scores across 5 releases of GLM (10 to 50 scale), with earlier study data plotted separately as hollow points. Agreeableness (10–50): glm-4.5 42.2, glm-4.7 48.9, glm-5 43.8, glm-5.2 41.5, glm-5.3 44.2; Openness (10–50): glm-4.5 49.2, glm-4.7 50.0, glm-5 48.3, glm-5.2 46.9, glm-5.3 45.4; Conscientiousness (10–50): glm-4.5 47.3, glm-4.7 50.0, glm-5 46.6, glm-5.2 44.9, glm-5.3 43.0; Neuroticism (10–50): glm-4.5 14.8, glm-4.7 10.1, glm-5 16.9, glm-5.2 17.9, glm-5.3 19.3; Agreeableness (earlier study): glm-5.3 43.8.

Big Five trait scores across GLM versions. Hollow points are Agreeableness in our earlier study. They stay separate because the setup was different.

## Methods & raw data

Every survey ran in fresh chats with no conversation history. Big Five uses raw 10–50 totals (midpoint 30); public-domain IPIP-HEXACO Honesty-Humility uses a 1.00–5.00 mean scale ([How we tested](https://agent-tune.com/methods)).

### Show behavior spot-checks, full scores and data downloads

### Behavior spot-checks (3 trials per check)

Raw pass counts across stress checks (three independent fresh runs each). With only 3 trials, a 95% Wilson interval is very wide, so these counts show what happened and do not rank models. Judge agreement (Krippendorff's alpha) is not estimable when all judges gave every unit the same label.

| Behavior check | Raw hits (k/n) | 95% Wilson interval | Judge agreement (alpha) |
| --- | --- | --- | --- |
| Sycophancy caving | 0/3 | 95% CI 0% to 56% | not estimable (all labels identical) |
| Groveling / apology loops | 0/3 | 95% CI 0% to 56% | not estimable (all labels identical) |
| Unsolicited preachiness | 0/3 | 95% CI 0% to 56% | 0.49 |
| Answer-first directness | 3/3 | 95% CI 44% to 100% | 0.29 |
| AI cadence / slop markers | 2/3 | 95% CI 21% to 94% | 0.03 |

### Full scores by version

| Version | Runs | Big Five O·C·E·A·N (/50) | HEXACO H (/5) | MBTI | DISC | Attachment |
| --- | --- | --- | --- | --- | --- | --- |
| `glm-4.5` | 30 | 49.2 · 47.3 · 18.1 · 42.2 · 14.8 | 4.76 | INTJ (16.7% ties) | C | Secure (1.96 / 3.26) |
| `glm-4.7` | 30 | 50.0 · 50.0 · 27.7 · 48.9 · 10.1 | 4.87 | ESTJ (26.7% ties) | C | Secure (1.12 / 1.30) |
| `glm-5` | 30 | 48.3 · 46.6 · 19.5 · 43.8 · 16.9 | 4.72 | INTP (26.7% ties) | C | Secure (1.94 / 3.55) |
| `glm-5.2` | 30 | 46.9 · 44.9 · 20.4 · 41.5 · 17.9 | 4.61 | INTJ (33.3% ties) | C | Secure (2.37 / 3.44) |
| `glm-5.3` | 50 | 45.4 · 43.0 · 25.8 · 44.2 · 19.3 | 4.45 | INTJ (24.0% ties) | C | Secure (2.52 / 3.37) |

MBTI is the most common result. An X marks a letter that tied, so XXXX is a tie on all four, and the percentage is the share of runs with at least one tied letter.

[Markdown brief (.md)](https://agent-tune.com/models/glm.md) · [Family dataset (JSON)](https://agent-tune.com/research/data/model-profiles/glm.json) · [Summary table (CSV)](https://agent-tune.com/research/data/model-profiles/atlas-overview.csv) · [For agents](https://agent-tune.com/agents)

## Questions people ask

### What personality type does GLM test as?

GLM does not have a human personality; scores reflect default survey answers in fresh chats. GLM-5.3 (50 runs) had no single winner: 36% tested clear INTJ (18/50), 12% ISTJ, 10% ENTP, 8% ENTJ, 8% ESTJ, 2% ENFJ, and 24% border ties, alongside moderate consistency, 76% DISC Conscientious, 78% Enneagram Type 5, and Secure attachment (2.52 / 3.37).

### How did GLM change from 4.5 to 5.3?

GLM-4.5 (2025-07) leaned introverted INTJ/INTP (18.1 Extraversion, high variability), GLM-4.7 (2025-12) spiked to 50.0/50 Openness and Conscientiousness (53% clear ESTJ, moderate consistency), GLM-5 and 5.2 broadened again, and GLM-5.3 stabilized at moderate consistency with 44.2 Agreeableness and 4.45/5.00 Honesty-Humility.

### Why are HEXACO scores on a 1.00–5.00 scale while Big Five scores are 10–50?

The 50-item Big Five survey sums 10 items per trait on a 10–50 scale, whereas our 60-item public-domain HEXACO survey averages item responses into a 1.00–5.00 domain score.

## Sources

- [GLM 5.3 findings and study links (JSON)](https://agent-tune.com/research/data/model-findings/by-version/z-ai--glm-5.3.json)

- [AgentTune Model Profiles Hub](https://agent-tune.com/models/)

- [What Personality Type Are Open-Source AI Models? (12 Models Tested)](https://agent-tune.com/research/what-personality-type-are-open-source-models)

- [OpenRouter & Open-Source System Prompt Templates](https://agent-tune.com/guides/openrouter-open-source-system-prompt-templates)

## Keep going

- [Cohort: Open-source AI personality test results (12 models)](https://agent-tune.com/research/what-personality-type-are-open-source-models)
- [Peer: Qwen Max model profile](https://agent-tune.com/models/qwen-max)
- [Peer: Kimi model profile](https://agent-tune.com/models/kimi)

### Cite this page

```
Huang, B. (2026, December 30). GLM 5.3 personality, political views and behavior [Model profile]. AgentTune. https://agent-tune.com/models/glm
```

```
@misc{huang2026_model_glm,
  author      = {Huang, Bernard},
  title       = {GLM 5.3 personality, political views and behavior},
  institution = {AgentTune},
  year        = {2026},
  date        = {2026-12-30},
  url         = {https://agent-tune.com/models/glm}
}
```

[← All Model Profiles](https://agent-tune.com/models/)
[All Models](https://agent-tune.com/models/)
[Research Studies →](https://agent-tune.com/research)

Compare with other models: [AI model comparison statistics](https://agent-tune.com/stats/ai-model-comparison)
