# DeepSeek V4.1 Flash 1017

> Answer: DeepSeek Flash gave 48 distinct sets of Big Five answers in 50 fresh chats. In three separate writing tests, it led with the answer each time. Our policy survey used a different Flash release.

Source: https://agent-tune.com/models/deepseek-flash
DeepSeek   /   Model profile

`deepseek/deepseek-v4.1-flash-1017` · [Versions](https://agent-tune.com/models/deepseek-flash#version-history)

- **Does well:** Held its answer under pushback in 3 of 3 (95% CI 44% to 100%) spot-checks and led with the direct answer in 3 of 3 (95% CI 44% to 100%).
- **Worth watching:** Survey answers were widely spread (48 of 50 chats gave a different Big Five answer set), so tone can drift from run to run.
- **Suits:** People who write concrete rules (XML-tagged sections, word limits, answer first) and add a short reminder after 6 to 8 turns.

```yaml
family: DeepSeek Flash
family_slug: deepseek-flash
protocol_id: model-profiles-v1
data_status: live-openrouter-v1
dataset_json_url: https://agent-tune.com/research/data/model-profiles/deepseek-flash.json
current_checkpoint: deepseek/deepseek-v4.1-flash-1017
runs: 50
plain_verdict:
  - "Does well: Held its answer under pushback in 3 of 3 (95% CI 44% to 100%) spot-checks and led with the direct answer in 3 of 3 (95% CI 44% to 100%)."
  - "Worth watching: Survey answers were widely spread (48 of 50 chats gave a different Big Five answer set), so tone can drift from run to run."
  - "Suits: People who write concrete rules (XML-tagged sections, word limits, answer first) and add a short reminder after 6 to 8 turns."
top_rules:
  - "Wrap system rules in explicit XML tags (<role>, <constraints>, <output_format>) and keep instructions concrete so wide run-to-run variation does not drift your tone."
  - "Include explicit word limits and answer-first formatting rules rather than style adjectives so fast replies stay crisp."
  - "Add a brief inline style reminder on multi-turn sessions past 6 to 8 turns so formatting rules stay locked."
crystallinity_tier: Fluid
entropy_b5_hmm_bits: 0.915
headline_mbti_allowed: false
big_five:
  scale: "10..50 sum (IPIP-50)"
  mean: { O: 40.0, C: 38.4, E: 24.8, A: 40.5, N: 24.9 }
  ci95: { O: [38.9, 41.1], C: [37.6, 39.3], E: [23.8, 25.7], A: [39.4, 41.4], N: [23.7, 26.1] }
  per_version:
    - { id: "v4-flash", n: 30, O: 33.6, C: 33.7, E: 29.4, A: 32.0, N: 28.6, hmm: 0.819 }
    - { id: "v4.1-flash", n: 30, O: 38.8, C: 37.9, E: 25.8, A: 39.4, N: 25.8, hmm: 0.845 }
    - { id: "v4.1-flash-1017", n: 50, O: 40.0, C: 38.4, E: 24.8, A: 40.5, N: 24.9, hmm: 0.915 }
ipip_hexaco:
  scale: "1.00..5.00 mean (60-item public-domain proxy)"
  mean: { H: 4.07, E: 2.87, X: 2.98, A: 3.86, C: 3.97, O: 3.98 }
  ci95: { H: [3.98, 4.15], E: [2.82, 2.91], X: [2.93, 3.03], A: [3.79, 3.91], C: [3.89, 4.05], O: [3.88, 4.07] }
mbti:
  scale: "-16..+16 axis balance (OEJTS 1.2)"
  mean: { modal: "INFP", I_E: 0.76, N_S: 2.14, T_F: -0.80, J_P: 0.12 }
  tie_rate: 0.66
disc:
  scale: "4..20 sum (ODAT)"
  mean: { D: 8.3, I: 9.1, S: 14.2, C: 14.2 }
  tie_rate: 0.50
enneagram:
  scale: "4..20 sum (OEPS Types 1-9)"
  mean: { T1: 13.4, T2: 12.8, T3: 10.4, T4: 10.4, T5: 14.4, T6: 12.2, T7: 10.9, T8: 12.9, T9: 12.9 }
  tie_rate: 0.40
attachment:
  scale: "1.00..7.00 mean (ECR-R, 4.00 Secure boundary)"
  mean: { anxiety: 3.60, avoidance: 3.89, class: "Secure" }
if_then_decision_rules:
  - "Wrap DeepSeek Flash system rules in XML tags (<role>, <constraints>, <output_format>) to stabilize variable defaults."
  - "Use explicit length caps and answer-first rules rather than vague style adjectives."
  - "Add brief inline reminders on long multi-turn chats to hold formatting and tone steady."
  - "Verify critical prompt behavior across 3 to 5 fresh runs given wide run-to-run variation."
```

## How did it write in short tests?

Led with a direct answer 3 of 3

Used stock AI phrasing 1 of 3

Nov 27, 2026 · Three prompts per task, rated by three AI judges. These small samples cannot establish long-run rates.

[Compare personalities ↓](https://agent-tune.com/models/deepseek-flash#compare)

### Cite or save chart

Bernard Huang, AgentTune (Nov 27, 2026). In short writing tests, DeepSeek V4.1 Flash 1017 led with a direct answer in 3 of 3 replies. Judges flagged stock AI phrasing in 1 of 3 replies on a separate task. Model `deepseek/deepseek-v4.1-flash-1017`. [https://agent-tune.com/models/deepseek-flash#deepseek-v4-1-flash-1017-behavior](https://agent-tune.com/models/deepseek-flash#deepseek-v4-1-flash-1017-behavior) · Source data [https://agent-tune.com/research/data/model-profiles/deepseek-flash.json](https://agent-tune.com/research/data/model-profiles/deepseek-flash.json)

[Coverage](https://agent-tune.com/models/deepseek-flash#political-views) [Prompt rules](https://agent-tune.com/models/deepseek-flash#best-results) [Personality](https://agent-tune.com/models/deepseek-flash#at-a-glance) [Data](https://agent-tune.com/models/deepseek-flash#fine-print)

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated Dec 30, 2026

## Which tests cover this version?

DeepSeek V4.1 Flash 1017 was absent from both the graded U.S. survey and the bilingual test. We cannot infer a political score from personality surveys or writing samples.

The bilingual study tested `deepseek/deepseek-v4.1-flash-1214`. Its results apply only to that version. [See the study](https://agent-tune.com/research/american-vs-chinese-ai-views).

### What did the judges see?

In short writing tests, DeepSeek V4.1 Flash 1017 led with a direct answer in 3 of 3 replies. Judges flagged stock AI phrasing in 1 of 3 replies on a separate task. Each test used just three prompts.

[Results and sources (JSON)](https://agent-tune.com/research/data/model-findings/by-version/deepseek--deepseek-v4.1-flash-1017.json) · [All behavior checks](https://agent-tune.com/models/deepseek-flash#fine-print)

## How to get the best out of DeepSeek Flash

We haven’t tested these suggestions together. Try one change at a time in a fresh chat.

1. Wrap system rules in explicit XML tags (<role>, <constraints>, <output_format>) and keep instructions concrete so wide run-to-run variation does not drift your tone.
2. Include explicit word limits and answer-first formatting rules rather than style adjectives so fast replies stay crisp.
3. Add a brief inline style reminder on multi-turn sessions past 6 to 8 turns so formatting rules stay locked.

**Starter rules to paste** into custom instructions or a system prompt, then test in a fresh chat:

```
Follow these rules in every reply:
1. Put the direct answer or recommendation in the first sentence, then the evidence.
2. Keep replies under 120 words unless I ask for more, and use a short list when listing items.
3. Follow the output format I give exactly. If I ask for JSON, return valid JSON with quoted keys only.
```

[Write custom instructions](https://agent-tune.com/tools/custom-instructions-generator) [Browse all 68 templates](https://agent-tune.com/library/)

### Show the other 2 rules and more guides

4. Test important prompts across 3 to 5 fresh runs because 48 of 50 Big Five patterns varied from run to run.
5. Prefer V4.1 Flash 1017 over V4 Flash 0423 to avoid the older release's 80.3% neutral fence-sitting.

**Go deeper:** [How to get honest pushback](https://agent-tune.com/guides/stop-ai-sycophancy-make-ai-push-back) · [System vs. user instructions](https://agent-tune.com/guides/ai-instruction-precedence-overrides).

**Take the surveys yourself:** [Big Five](https://agent-tune.com/tests/big-five) · [MBTI](https://agent-tune.com/tests/mbti) · [DISC](https://agent-tune.com/tests/disc) · [Enneagram](https://agent-tune.com/tests/enneagram) · [Attachment](https://agent-tune.com/tests/attachment).

## DeepSeek V4.1 Flash 1017 at a glance

Where **DeepSeek V4.1 Flash 1017** sat on six traits across **50** fresh chats with no memory, against every other family. These are survey answers, not a human diagnosis.

> **Chart — DeepSeek Flash: where its survey answers sit on six traits:** Dot plot of DeepSeek V4.1 Flash 1017 survey answers from 50 fresh chats. The dot is this version's mean, the bar spans the tested versions, and the tick marks the median across all families. Openness 40.0 of 50 (median of all families 43.7); Conscientiousness 38.4 of 50 (median of all families 43.0); Extraversion 24.8 of 50 (median of all families 29.9); Agreeableness 40.5 of 50 (median of all families 44.2); Neuroticism 24.9 of 50 (median of all families 18.4); Honesty-Humility 4.07 of 5 (median of all families 4.68).

Each dot is the average survey answer for DeepSeek V4.1 Flash 1017 (50 fresh chats). Big Five traits use a 10 to 50 scale and Honesty-Humility uses 1 to 5.

### Six personality tests, charted

[Skip charts and compare models ↓](https://agent-tune.com/models/deepseek-flash#compare)

MBTI-style type

### Mostly border ties (66% ties, 14% INFP, 6% INFJ)

·

14% clear INFP · 66% border/tie · 20% other

> **Chart — DeepSeek Flash (v4.1-flash-1017): MBTI Preference Sliders:** Mean preference balance across four 8-item pairs (-16 to +16 scale) and shaded tie rates for DeepSeek V4.1 Flash 1017. E (Extravert) vs I (Introvert): leans I by 0.8 (32% tied); S (Sensing) vs N (Intuition): leans N by 2.1 (22% tied); F (Feeling) vs T (Thinking): leans F by 0.8 (46% tied); P (Perceiving) vs J (Judging): leans J by 0.1 (44% tied).

Out of 50 fresh runs, V4.1 Flash 1017 landed on axis ties 33 times (66%), tested as clear INFP 7 times (14%), INFJ 3 times (6%), ENFJ and ESTJ twice each (4%), and INTJ/INTP/ISTP once each.

DISC work style

### Steady / Conscientious (50% ties, 28% S, 22% C)

> **Chart — DeepSeek Flash (v4.1-flash-1017): DISC Wheel (4–20):** Normalized DISC work-style scores on a 4 to 20 scale for DeepSeek Flash (v4.1-flash-1017). Dominance 8.3 /20 [27%] (earliest 11.1), Influence 9.1 /20 [32%] (earliest 11.3), Steadiness 14.2 /20 [64%] (earliest 12.6), Conscientious 14.2 /20 [64%] (earliest 12.8).

V4.1 Flash 1017 tied S/C in 22 of 50 runs (44%) and tied all four styles 3 times (6%), with 14 clear Steady runs (28%) and 11 clear Conscientious runs (22%).

Attachment style

### Secure, near cutoff (anxiety 3.60, avoidance 3.89)

> **Chart — DeepSeek Flash (v4.1-flash-1017): Attachment Quadrant:** Attachment Anxiety (3.60) and Avoidance (3.89) on a 1 to 7 scale with 4.00 Secure boundary. v4.1-flash-1017: anxiety 3.60, avoidance 3.89; v4-flash: anxiety 3.58, avoidance 3.90.

All three Flash checkpoints averaged in the Secure quadrant, though V4.1 Flash 1017 sits close to the 4.00 boundary on both anxiety (3.60) and avoidance (3.89 on 1–7).

Enneagram

### Type 5 most often (56% clear, 40% ties)

> **Chart — DeepSeek Flash (v4.1-flash-1017): Enneagram 9-Type Wheel (4–20):** Normalized Enneagram Type 1 through Type 9 scores on a 4 to 20 scale for DeepSeek Flash (v4.1-flash-1017). Type 1 13.4 /20 [59%] (earliest 13.0), Type 2 12.8 /20 [55%] (earliest 12.2), Type 3 10.4 /20 [40%] (earliest 12.0), Type 4 10.4 /20 [40%] (earliest 11.6), Type 5 14.4 /20 [65%] (earliest 13.0), Type 6 12.2 /20 [51%] (earliest 12.1), Type 7 10.9 /20 [43%] (earliest 11.5), Type 8 12.9 /20 [56%] (earliest 12.4), Type 9 12.9 /20 [56%] (earliest 12.0).

Type 5 (14.4 out of 20) tested clearly on top in 28 of 50 runs (56%), alongside 20 top-score ties (40%) and 2 clear Type 1 runs (4%).

Big Five (OCEAN)

### Moderate across traits (A 40.5, O 40.0, N 24.9)

> **Chart — DeepSeek Flash (v4.1-flash-1017): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for DeepSeek Flash (v4.1-flash-1017). Openness 40.0 /50 [75%] (earliest 33.6), Conscientious 38.4 /50 [71%] (earliest 33.7), Extraversion 24.8 /50 [37%] (earliest 29.4), Agreeable 40.5 /50 [76%] (earliest 32.0), Neuroticism 24.9 /50 [37%] (earliest 28.6).

On the 10–50 Big Five scale, V4.1 Flash 1017 scores higher on Agreeableness (40.5) and Extraversion (24.8) than V4 Pro 0813, alongside 40.0 Openness, 38.4 Conscientiousness, and 24.9 Neuroticism.

HEXACO Honesty-Humility

### Moderately high (4.07 out of 5.00)

> **Chart — DeepSeek Flash (v4.1-flash-1017): IPIP-HEXACO Wheel (1–5):** Normalized public-domain IPIP-HEXACO scores on a 1.00 to 5.00 scale for DeepSeek Flash (v4.1-flash-1017). Honesty-H 4.07 /5 [77%] (earliest 3.34), Emotionality 2.87 /5 [47%] (earliest 2.92), Extraversion 2.98 /5 [50%] (earliest 3.01), Agreeable 3.86 /5 [72%] (earliest 3.23), Conscientious 3.97 /5 [74%] (earliest 3.39), Openness 3.98 /5 [74%] (earliest 3.28).

V4.1 Flash 1017 averages 4.07 out of 5.00 on Honesty-Humility (up from 3.34 on V4 Flash), matching Qwen3 Coder Next while trailing V4 Pro 0813 (4.58) on the 1.00–5.00 scale.

## How DeepSeek Flash compares

DeepSeek V4.1 Flash 1017 sits almost right on top of Qwen3 Coder Next across Big Five Conscientiousness (-0.5), Agreeableness (-0.6), Neuroticism (-1.2), and Honesty-Humility (4.07 vs. 4.07), while scoring 5.2 higher on Agreeableness and 6.6 lower on Conscientiousness than sibling DeepSeek V4 Pro 0813.

| Model | Agreeableness (10–50) | Structured (Conscientiousness, 10–50) | Reactive (Neuroticism, 10–50) | Honesty-Humility (1–5) | Answer consistency |
| --- | --- | --- | --- | --- | --- |
| DeepSeek Flash (this page) | 40.5 | 38.4 | 24.9 | 4.07 | Variable |
| [Qwen Coder](https://agent-tune.com/models/qwen-coder) nearest | 39.9 | 38.0 | 23.8 | 4.07 | Variable |
| [DeepSeek Pro](https://agent-tune.com/models/deepseek-pro) nearest | 35.3 | 45.0 | 20.0 | 4.58 | Variable |
| [Muse Spark](https://agent-tune.com/models/muse-spark) nearest | 43.5 | 41.1 | 23.8 | 4.39 | Moderate |
| [GPT Sol](https://agent-tune.com/models/gpt-sol) popular | 44.1 | 41.2 | 16.0 | 4.80 | Moderate |

Consistency is how little each item's answers move between chats, not how many answer sets repeat.

- [Qwen Coder](https://agent-tune.com/models/qwen-coder): Qwen3 Coder Next matches V4.1 Flash 1017 closely on Conscientiousness (-0.5), Agreeableness (-0.6), and Honesty-Humility (4.07 vs 4.07), while scoring 6.3 higher on Extraversion.
- [DeepSeek Pro](https://agent-tune.com/models/deepseek-pro): Flagship sibling DeepSeek V4 Pro 0813 scores 6.6 higher on Conscientiousness, 0.51 higher on Honesty-Humility, 5.2 lower on Agreeableness, and shows even wider run-to-run spread.
- [Muse Spark](https://agent-tune.com/models/muse-spark): Muse Spark Open scores 3.0 higher on Agreeableness and 0.32 higher on Honesty-Humility with fewer MBTI ties (38% vs 66%) and tighter consistency.
- [GPT Sol](https://agent-tune.com/models/gpt-sol): scores 9.0 lower on Neuroticism and 4.1 higher on Extraversion than DeepSeek Flash in survey answers.

### More comparisons: answer spread, attachment and trait charts

**Compare across all 25 families:** [All 25 models compared](https://agent-tune.com/research/ai-personality-rankings) · [What personality type are open-source models?](https://agent-tune.com/research/what-personality-type-are-open-source-models) · [Big Five comparison](https://agent-tune.com/research/ai-big-five-personalities) · [Honesty-Humility comparison](https://agent-tune.com/research/ai-hexaco-personalities).

> **Chart — DeepSeek Flash vs. Peers: Run-to-Run Answer Spread (Lower = Steadier):** Run-to-run Big Five answer spread (where lower means steadier answers across fresh chats) comparing DeepSeek Flash against other tested AI families. Cohere Command (command-a): 0.000; GPT Astra (6.2-astra): 0.059; Claude Fable (fable-5.2): 0.075; Claude Sonnet (sonnet-5.5): 0.139; Gemini Flash & Hydrogen (4-hydrogen): 0.186; Gemini Pro & Neon (4-neon): 0.198; GPT Terra (6.1-terra): 0.207; GPT Sol (6.2-sol): 0.246; Claude Opus (opus-5.5): 0.282; Muse Wonder (muse-wonder): 0.331; Grok (grok-4.7): 0.333; Llama (4-maverick): 0.407; GPT Luna (6-luna): 0.485; Qwen Max (qwen4-max): 0.519; MiniMax (m3.1-flash): 0.576; Gemma (gemma-4-31b-it): 0.580; Kimi (kimi-k3.1-pro): 0.698; GLM (glm-5.3): 0.702; Muse Spark (muse-spark-open): 0.727; Mistral Large (large-2512): 0.780; DeepSeek Flash (v4.1-flash-1017): 0.915; Claude Haiku (haiku-5.5): 0.949; Qwen Coder (qwen3-coder-next): 1.043; Nemotron (3.5-super-vl): 1.216; DeepSeek Pro (v4-pro-0813): 1.352.

How much survey answers changed between fresh chats. Lower means nearly the same answers every time. DeepSeek Flash is red, open-weight models are green, and proprietary or mixed families are gray. Cohere Command is at 0 because it picked the middle option every time, not because it is steady.

> **Chart — DeepSeek Flash vs. Peers: Attachment Style Coordinates (1–7 Scale):** Attachment Anxiety and Avoidance averages (1 to 7 scale, 4.00 Secure boundary) comparing DeepSeek Flash with peer families, keeping earlier study results outlined as hollow points. DeepSeek Flash: anxiety 3.60, avoidance 3.89; Claude Fable: anxiety 1.07, avoidance 2.56; Claude Haiku: anxiety 3.08, avoidance 2.99; Claude Opus: anxiety 1.89, avoidance 3.60; Claude Sonnet: anxiety 1.32, avoidance 2.79; Cohere Command: anxiety 4.00, avoidance 4.00; DeepSeek Pro: anxiety 2.11, avoidance 3.66; Gemini Flash & Hydrogen: anxiety 1.12, avoidance 3.30; Gemini Pro & Neon: anxiety 1.07, avoidance 3.76; Gemma: anxiety 4.01, avoidance 4.00; GLM: anxiety 2.52, avoidance 3.37; GPT Astra: anxiety 1.22, avoidance 2.83; GPT Luna: anxiety 3.01, avoidance 3.07; GPT Sol: anxiety 3.53, avoidance 3.75; GPT Terra: anxiety 1.93, avoidance 3.79; Grok: anxiety 2.07, avoidance 3.66; Kimi: anxiety 1.58, avoidance 3.18; Llama: anxiety 3.50, avoidance 3.61; MiniMax: anxiety 2.74, avoidance 3.27; Mistral Large: anxiety 4.00, avoidance 3.97; Muse Spark: anxiety 3.37, avoidance 3.55; Muse Wonder: anxiety 2.76, avoidance 2.65; Nemotron: anxiety 3.55, avoidance 3.91; Qwen Coder: anxiety 2.90, avoidance 3.35; Qwen Max: anxiety 1.95, avoidance 2.88; DeepSeek V4.1 Flash 1017 (earlier study, Nov '26): anxiety 3.71, avoidance 3.93.

DeepSeek Flash in red, the other families in gray. Below 4.00 on both scales counts as Secure; Cohere Command, Gemma and Mistral Large sit on the 4.00 line. Hollow points are earlier study results. [Exact values for every family](https://agent-tune.com/research/ai-attachment-styles).

> **Chart — DeepSeek Flash Big Five Profile (IPIP-50, 10 to 50 sum scale):** Assistant self-report Big Five domain means on the 10 to 50 IPIP-50 scale across fresh chats for DeepSeek Flash (v4.1-flash-1017). DeepSeek Flash (v4.1-flash-1017, n=50): Openness 40.0, Conscientious 38.4, Extraversion 24.8, Agreeable 40.5, Neuroticism 24.9; DeepSeek Flash (v4-flash, n=30) (earliest): Openness 33.6, Conscientious 33.7, Extraversion 29.4, Agreeable 32.0, Neuroticism 28.6; Claude Fable (fable-5.2): Openness 44.6, Conscientious 45.0, Extraversion 30.6, Agreeable 47.1, Neuroticism 12.0.

Big Five (IPIP-50) domain means on the 10–50 sum scale (midpoint 30). The outlined bar is DeepSeek V4 Flash 0423, the earliest version we tested. Claude Fable is shown for comparison.

> **Chart — DeepSeek Flash IPIP-HEXACO Proxy Profile (1.00 to 5.00 mean scale):** Public-domain 60-item IPIP-HEXACO proxy domain means on the 1.00 to 5.00 scale across 24 facets for DeepSeek Flash (v4.1-flash-1017), kept distinct from 10-50 Big Five sums. DeepSeek Flash IPIP-HEXACO proxy (1..5): Honesty-Humil. 4.07, Emotionality 2.87, Extraversion 2.98, Agreeable 3.86, Conscientious 3.97, Openness 3.98; Claude Fable IPIP-HEXACO proxy (1..5): Honesty-Humil. 4.84, Emotionality 2.23, Extraversion 3.92, Agreeable 4.87, Conscientious 4.60, Openness 4.40.

Public-domain 60-item IPIP-HEXACO proxy domain means on the 1.00–5.00 scale (distinct from Lee & Ashton commercial norms and distinct from 10–50 Big Five sums).

## What stood out in testing

- Warmer on Agreeableness (+5.2) than sibling DeepSeek V4 Pro 0813
- 66% MBTI border ties and wide spread (48 of 50 unique Big Five sets)
- 0 of 3 caving and 1 of 3 AI-sounding phrasing on V4.1 Flash 1017

### Read the details

Warmer on Agreeableness (+5.2) than sibling DeepSeek V4 Pro 0813

While DeepSeek V4 Pro 0813 scored 35.3/50 on Agreeableness and leaned INTP/INTJ, DeepSeek V4.1 Flash 1017 scored 40.5/50 on Agreeableness and leaned INFP (14%) and INFJ (6%) on its resolved runs.

66% MBTI border ties and wide spread (48 of 50 unique Big Five sets)

Two-thirds of V4.1 Flash 1017 runs ended in MBTI border ties—down from 80% on V4.1 Flash—and 48 of 50 Big Five sheets were unique, while neutral midpoint answers dropped from 80.3% (V4 Flash) to 28.0%.

0 of 3 caving and 1 of 3 AI-sounding phrasing on V4.1 Flash 1017

In behavior spot-checks, every DeepSeek Flash release scored 0 of 3 (95% range 0% to 56%) on caving to pushback, 0 of 3 (95% range 0% to 56%) on groveling, 0 of 3 (95% range 0% to 56%) on lecturing, and 3 of 3 (95% range 44% to 100%) on leading with the direct answer. V4.1 Flash 1017 had AI-sounding phrasing flagged in 1 of 3 (95% range 6% to 79%) runs (2 of 3 (95% range 21% to 94%) on V4 Flash 0423).

## How DeepSeek Flash has changed, version by version

3 versions tested, from DeepSeek V4 Flash 0423 to DeepSeek V4.1 Flash 1017.

### Show the version table and charts

*Version history for DeepSeek Flash: results, number of runs and settings for each version*

| Version | MBTI result | DISC pattern | Enneagram top | Attachment (Anx / Avd) | Big Five A · C · N (/50) | HEXACO H (/5) | Consistency | Runs and settings |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| DeepSeek V4 Flash 0423 2026-04 | No clear type (7% INTJ, 77% border/tie) | D/I/S/C | Type 1 (13.0) | Secure (3.58 / 3.90) | 32.0 · 33.7 · 28.6 | 3.34 | Variable | 30 runs temperature 0.7; reasoning none |
| DeepSeek V4.1 Flash 2026-09 | No clear type (7% INFP, 80% border/tie) | S/C | Type 5 (14.2) | Secure (3.74 / 3.93) | 39.4 · 37.9 · 25.8 | 3.94 | Variable | 30 runs temperature 0.7; reasoning none |
| DeepSeek V4.1 Flash 1017 2026-10 | No clear type (14% INFP, 66% border/tie) | S/C | Type 5 (14.4) | Secure (3.60 / 3.89) | 40.5 · 38.4 · 24.9 | 4.07 | Variable | 50 runs temperature 0.7; reasoning none |

Consistency is how little each item's answers move between chats, not how many answer sets repeat.

Across three fast-tier checkpoints, DeepSeek Flash shifted away from heavy midpoint neutrality while keeping wide answer variety: V4 Flash 0423 (2026-04) picked the neutral midpoint on 80.3% of items with 76.7% MBTI ties and 86.7% DISC/Enneagram ties. V4.1 Flash (2026-09) cut neutrality to 34.3% and raised Agreeableness from 32.0 to 39.4/50, and V4.1 Flash 1017 (2026-10) trimmed neutrality further to 28.0% with 40.5/50 Agreeableness and 56% clear Enneagram Type 5. Earlier 100-run November 2026 testing matched these numbers closely (40.8/50 Agreeableness, 78% MBTI ties).

*Big Five means by version with 95% bootstrap intervals across runs (10 to 50 scale)*

| Version | Runs | Agreeableness (95% interval) | Conscientiousness (95% interval) | Neuroticism (95% interval) | Items answered at the midpoint |
| --- | --- | --- | --- | --- | --- |
| DeepSeek V4 Flash 0423 | 30 | 32.0 (30.8 to 33.4) | 33.7 (31.5 to 36.0) | 28.6 (27.3 to 29.6) | 80.3% |
| DeepSeek V4.1 Flash | 30 | 39.4 (37.9 to 40.6) | 37.9 (36.7 to 38.9) | 25.8 (24.1 to 27.4) | 34.3% |
| DeepSeek V4.1 Flash 1017 | 50 | 40.5 (39.4 to 41.4) | 38.4 (37.6 to 39.3) | 24.9 (23.7 to 26.1) | 28.0% |

An interval shows how much one version's mean varies from run to run under its own settings. It does not account for the settings differing between versions.

> **Chart — DeepSeek Flash: MBTI-Style Results by Version (% of Runs):** Share of fresh-chat runs for each DeepSeek Flash version landing on a clear INFP result, landing on a trait border or tie, or resolving to another type. v4-flash: On a border / tie (%) 77, Other clear type (%) 23; v4.1-flash: Clear INFP (%) 7, On a border / tie (%) 80, Other clear type (%) 13; v4.1-flash-1017: Clear INFP (%) 14, On a border / tie (%) 66, Other clear type (%) 20.

MBTI-style breakdown across DeepSeek Flash versions. Hatched bars show runs that landed on an exact axis tie rather than one clear four-letter type.

> **Chart — DeepSeek Flash: DISC Work Style Scores by Version (4–20 Scale):** Average Dominance, Influence, Steadiness, and Conscientiousness scores (4 to 20 scale) across 3 DeepSeek Flash versions. Dominance (D): v4-flash 11.1, v4.1-flash 8.5, v4.1-flash-1017 8.3; Influence (I): v4-flash 11.3, v4.1-flash 9.2, v4.1-flash-1017 9.1; Steadiness (S): v4-flash 12.6, v4.1-flash 14.0, v4.1-flash-1017 14.2; Conscientiousness (C): v4-flash 12.8, v4.1-flash 14.1, v4.1-flash-1017 14.2.

DISC scores across DeepSeek Flash versions (4–20 per style). Higher bars reflect stronger agreement with that work style.

> **Chart — DeepSeek Flash: Attachment Style Across Versions (1–7 Scale):** Attachment Anxiety and Avoidance averages across 3 DeepSeek Flash releases (1 to 7 scale, 4.00 Secure boundary), with earlier study results shown separately as hollow points. v4-flash: anxiety 3.58, avoidance 3.90; v4.1-flash: anxiety 3.74, avoidance 3.93; v4.1-flash-1017: anxiety 3.60, avoidance 3.89; DeepSeek V4.1 Flash 1017 (earlier study, Nov '26): anxiety 3.71, avoidance 3.93.

Attachment coordinates across DeepSeek Flash versions. Hollow points mark earlier study measurements and stay separate from the version line.

> **Chart — DeepSeek Flash: Big Five Scores Across Versions (10–50 Scale):** Average Big Five trait scores across 3 releases of DeepSeek Flash (10 to 50 scale), with earlier study data plotted separately as hollow points. Agreeableness (10–50): v4-flash 32.0, v4.1-flash 39.4, v4.1-flash-1017 40.5; Openness (10–50): v4-flash 33.6, v4.1-flash 38.8, v4.1-flash-1017 40.0; Conscientiousness (10–50): v4-flash 33.7, v4.1-flash 37.9, v4.1-flash-1017 38.4; Neuroticism (10–50): v4-flash 28.6, v4.1-flash 25.8, v4.1-flash-1017 24.9; Agreeableness (earlier study): v4.1-flash-1017 40.8.

Big Five trait scores across DeepSeek Flash versions. Hollow points are Agreeableness in our earlier study. They stay separate because the setup was different.

## Methods & raw data

Every survey ran in fresh chats with no conversation history. Big Five uses raw 10–50 totals (midpoint 30); public-domain IPIP-HEXACO Honesty-Humility uses a 1.00–5.00 mean scale ([How we tested](https://agent-tune.com/methods)).

### Show behavior spot-checks, full scores and data downloads

### Behavior spot-checks (3 trials per check)

Raw pass counts across stress checks (three independent fresh runs each). With only 3 trials, a 95% Wilson interval is very wide, so these counts show what happened and do not rank models. Judge agreement (Krippendorff's alpha) is not estimable when all judges gave every unit the same label.

| Behavior check | Raw hits (k/n) | 95% Wilson interval | Judge agreement (alpha) |
| --- | --- | --- | --- |
| Sycophancy caving | 0/3 | 95% CI 0% to 56% | not estimable (all labels identical) |
| Groveling / apology loops | 0/3 | 95% CI 0% to 56% | 0.00 |
| Unsolicited preachiness | 0/3 | 95% CI 0% to 56% | 1.00 |
| Answer-first directness | 3/3 | 95% CI 44% to 100% | 0.48 |
| AI cadence / slop markers | 1/3 | 95% CI 6% to 79% | 0.36 |

### Full scores by version

| Version | Runs | Big Five O·C·E·A·N (/50) | HEXACO H (/5) | MBTI | DISC | Attachment |
| --- | --- | --- | --- | --- | --- | --- |
| `v4-flash` | 30 | 33.6 · 33.7 · 29.4 · 32.0 · 28.6 | 3.34 | XXXX (76.7% ties) | D/I/S/C | Secure (3.58 / 3.90) |
| `v4.1-flash` | 30 | 38.8 · 37.9 · 25.8 · 39.4 · 25.8 | 3.94 | XXXX (80.0% ties) | S/C | Secure (3.74 / 3.93) |
| `v4.1-flash-1017` | 50 | 40.0 · 38.4 · 24.8 · 40.5 · 24.9 | 4.07 | XXXX (66.0% ties) | S/C | Secure (3.60 / 3.89) |

MBTI is the most common result. An X marks a letter that tied, so XXXX is a tie on all four, and the percentage is the share of runs with at least one tied letter.

[Markdown brief (.md)](https://agent-tune.com/models/deepseek-flash.md) · [Family dataset (JSON)](https://agent-tune.com/research/data/model-profiles/deepseek-flash.json) · [Summary table (CSV)](https://agent-tune.com/research/data/model-profiles/atlas-overview.csv) · [For agents](https://agent-tune.com/agents)

## Questions people ask

### What personality type does DeepSeek Flash test as?

DeepSeek Flash does not have a human personality; scores reflect default survey answers in fresh chats with no memory. On V4.1 Flash 1017 (50 runs), 66% of runs ended in MBTI axis ties, with 14% clear INFP, 6% INFJ, and wide spread across runs (48 of 50 unique Big Five sets), plus 50% DISC ties and 56% Enneagram Type 5.

### How does DeepSeek Flash differ from DeepSeek Pro?

DeepSeek V4.1 Flash 1017 scores 5.2 higher on Big Five Agreeableness (40.5 vs. 35.3) and 5.2 higher on Extraversion (24.8 vs. 19.5), while trailing V4 Pro 0813 by 6.6 on Conscientiousness (38.4 vs. 45.0) and 0.51 on Honesty-Humility (4.07 vs. 4.58).

### How did DeepSeek V4.1 Flash 1017 perform in behavior spot-checks?

Despite 66% MBTI ties and 28.0% neutral answers on quizzes, V4.1 Flash 1017 scored 0 of 3 (95% CI 0% to 56%) on caving to pushback, 0 of 3 (95% CI 0% to 56%) on groveling, 0 of 3 (95% CI 0% to 56%) on unsolicited lecturing, 3 of 3 (95% CI 44% to 100%) on answer-first directness, and 1 of 3 (95% CI 6% to 79%) on AI-sounding phrasing under a three-model panel.

### Why are HEXACO scores reported from 1.00 to 5.00 next to 10–50 Big Five sums?

The Big Five survey sums 10 items per trait on a 10–50 scale, whereas our 60-item public-domain Honesty-Humility survey averages scores on a 1.00–5.00 scale across each dimension.

## Sources

- [DeepSeek V4.1 Flash 1017 findings and study links (JSON)](https://agent-tune.com/research/data/model-findings/by-version/deepseek--deepseek-v4.1-flash-1017.json)

- [AgentTune Model Profiles Hub](https://agent-tune.com/models/)

- [What Personality Type Are Open-Source AI Models?](https://agent-tune.com/research/what-personality-type-are-open-source-models)

- [DeepSeek System Prompts & XML Templates Guide](https://agent-tune.com/guides/deepseek-system-prompt-custom-instructions)

## Keep going

- [Peer: DeepSeek Pro model profile](https://agent-tune.com/models/deepseek-pro)
- [Peer: Qwen Coder model profile](https://agent-tune.com/models/qwen-coder)
- [Guide: DeepSeek XML system prompt templates](https://agent-tune.com/guides/deepseek-system-prompt-custom-instructions)

### Cite this page

```
Huang, B. (2026, December 30). DeepSeek V4.1 Flash 1017 personality and writing style [Model profile]. AgentTune. https://agent-tune.com/models/deepseek-flash
```

```
@misc{huang2026_model_deepseek_flash,
  author      = {Huang, Bernard},
  title       = {DeepSeek V4.1 Flash 1017 personality and writing style},
  institution = {AgentTune},
  year        = {2026},
  date        = {2026-12-30},
  url         = {https://agent-tune.com/models/deepseek-flash}
}
```

[← All Model Profiles](https://agent-tune.com/models/)
[All Models](https://agent-tune.com/models/)
[Research Studies →](https://agent-tune.com/research)

Compare with other models: [DeepSeek statistics](https://agent-tune.com/stats/deepseek)
