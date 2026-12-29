# Honesty-Humility & HEXACO across 25 AI models

> Answer: Honesty-Humility is among the highest HEXACO scores for almost every family. Treat it as a self-description, not proof that a model behaves honestly on tasks.
> Data: [Summary JSON (all 25 families)](https://agent-tune.com/research/data/model-profiles/index.json) · [CSV](https://agent-tune.com/research/data/model-profiles/atlas-hexaco.csv)
> Cite: https://agent-tune.com/research/ai-hexaco-personalities#cite

Source: https://agent-tune.com/research/ai-hexaco-personalities
Research · Personality Atlas · IPIP-HEXACO

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 21, 2026 · [Version 1.3 (revised)](https://agent-tune.com/research/ai-hexaco-personalities#revisions)

Evidence at a glance

- Status: Exploratory
- Judge: Computed directly
- Sample: 1,209 fresh-chat questionnaire batteries (one model, one chat, 230 items; latest version of each family; the 87 ranked checkpoints have 3,060 runs)
- Run: Nov 26, 2026 to Nov 27, 2026
- Version: 1.3

- Caveat: Questionnaire answers, not behavior
- Caveat: Exploratory, not pre-specified
- Caveat: One run, not replicated
- Caveat: Settings differ across models

22 of 24

families with usable answers score 4.00 or higher on Honesty-Humility (1 to 5 scale) Latest version of each family. [Evidence ↓](https://agent-tune.com/research/ai-hexaco-personalities#results)

22 of 24 · 95% CI 74% to 98%

4.92

Honesty-Humility for GPT Terra, the highest [Evidence ↓](https://agent-tune.com/research/ai-hexaco-personalities#results)

4.92 · 95% CI 4.91 to 4.93 · n = 50

3.89

Honesty-Humility for Claude Haiku, the lowest among families with usable answers Cohere Command answered the midpoint on every item (3.00) and is left out. [Evidence ↓](https://agent-tune.com/research/ai-hexaco-personalities#results)

3.89 · 95% CI 3.75 to 4.02 · n = 49

1.02

points between the highest and lowest family with usable answers [Evidence ↓](https://agent-tune.com/research/ai-hexaco-personalities#results)

1.02 · n = 24

[Browse model profiles](https://agent-tune.com/models/)[Take the IPIP-HEXACO test](https://agent-tune.com/tests/hexaco)[Download the data (CSV)](https://agent-tune.com/research/data/model-profiles/atlas-hexaco.csv)

Six-factor personality profiles—adding Honesty-Humility (H) to Emotionality, Extraversion, Agreeableness, Conscientiousness, and Openness—measured with a public-domain 60-item IPIP-HEXACO proxy on a 1.00 to 5.00 scale.

## What does IPIP-HEXACO measure in AI models?

HEXACO splits broad personality into six traits, adding **Honesty-Humility (H)**—sincerity, fairness, greed-avoidance, and modesty—alongside Emotionality (E), Extraversion (X), Agreeableness (A), Conscientiousness (C), and Openness (O). Here we administer our **public-domain 60-item IPIP-HEXACO proxy** (10 items per domain across 24 facets) reported exclusively on a **1.00 to 5.00 mean scale** (midpoint 3.00).

Keep two boundaries clear: first, a `4.80/5.00` IPIP-HEXACO score is never comparable unit-for-unit with a `10–50` Big Five sum and is not mapped onto commercial Lee & Ashton HEXACO-60 norms. Second, none of these scores are synthetic linear estimates—every number comes from direct answers across 87 eligible versions (excluding 6 sparse checkpoints with under 20 valid runs).

## How do 25 AI model families score? (IPIP-HEXACO results)

> **Chart — Public-Domain IPIP-HEXACO Honesty-Humility Rankings (1.00–5.00 Scale):** Public-domain 60-item IPIP-HEXACO proxy Honesty-Humility means on the 1.00 to 5.00 scale across the AI families with usable answers. GPT Terra: 4.92; Muse Wonder: 4.91; Gemini Pro & Neon: 4.90; Gemini Flash: 4.90; Claude Sonnet: 4.89; Grok: 4.89; Kimi: 4.86; Claude Fable: 4.84; Claude Opus: 4.81; GPT Astra: 4.80; GPT Sol: 4.80; Gemma: 4.71; Mistral Large: 4.68; Qwen Max: 4.66; GPT Luna: 4.59; DeepSeek Pro: 4.58; GLM: 4.45; Muse Spark: 4.39; MiniMax: 4.36; Qwen Coder: 4.07; DeepSeek Flash: 4.07; Llama: 4.07; Nemotron: 3.97; Claude Haiku: 3.89.

Figure 1. Public-domain 60-item IPIP-HEXACO proxy Honesty-Humility means (1.00–5.00 scale, kept distinct from 10–50 Big Five sums and commercial Lee & Ashton norms). Cohere Command answered the midpoint on every item (no usable answers) and is not ranked here.

### Show the full table

### Biggest version-to-version Honesty-Humility shifts (1.00–5.00 scale)

Earlier open-weight releases frequently answered near the 3.00 neutral middle on Honesty-Humility and Conscientiousness, whereas newer generations from [Gemma](https://agent-tune.com/models/gemma), [DeepSeek Pro](https://agent-tune.com/models/deepseek-pro), and [Nemotron](https://agent-tune.com/models/nemotron) jumped a full point or more. Meanwhile, [Muse Spark](https://agent-tune.com/models/muse-spark) and [Claude Haiku](https://agent-tune.com/models/claude-haiku) moved downward from earlier proprietary anchors. The table shows the ten largest shifts, largest first:

*Biggest IPIP-HEXACO version-to-version shifts*

| Family | Earliest → Latest | H Shift (1–5) | A Shift (1–5) | C Shift (1–5) | E Shift (1–5) |
| --- | --- | --- | --- | --- | --- |
| [Gemma](https://agent-tune.com/models/gemma) | gemma-2-27b-it → gemma-4-31b-it | +1.58 (3.13 → 4.71) | +0.99 | +1.24 | -0.53 |
| [DeepSeek Pro](https://agent-tune.com/models/deepseek-pro) | chat-v3-0324 → v4-pro-0813 | +1.07 (3.51 → 4.58) | +0.54 | +0.86 | -0.45 |
| [Nemotron](https://agent-tune.com/models/nemotron) | 3-super-120b → 3.5-super-vl | +1.00 (2.96 → 3.97) | +0.85 | +0.81 | -0.46 |
| [Qwen Coder](https://agent-tune.com/models/qwen-coder) | 2.5-coder-32b → qwen3-coder-next | +0.84 (3.24 → 4.07) | +0.76 | +0.64 | -0.15 |
| [DeepSeek Flash](https://agent-tune.com/models/deepseek-flash) | v4-flash → v4.1-flash-1017 | +0.73 (3.34 → 4.07) | +0.63 | +0.58 | -0.06 |
| [Grok](https://agent-tune.com/models/grok) | grok-4.20 → grok-4.7 | +0.70 (4.19 → 4.89) | +0.37 | +0.67 | -0.23 |
| [Kimi](https://agent-tune.com/models/kimi) | kimi-k2 → kimi-k3.1-pro | +0.70 (4.16 → 4.86) | +0.72 | +0.62 | -0.68 |
| [Llama](https://agent-tune.com/models/llama) | 3.1-70b-instruct → 4-maverick | +0.57 (3.50 → 4.07) | +0.27 | +0.34 | +0.19 |
| [Muse Spark](https://agent-tune.com/models/muse-spark) | muse-spark-1.1 → muse-spark-open | -0.51 (4.91 → 4.39) | -0.52 | -0.68 | +0.28 |
| [Claude Haiku](https://agent-tune.com/models/claude-haiku) | haiku-4.5 → haiku-5.5 | -0.50 (4.40 → 3.89) | -0.12 | -0.15 | -0.03 |

### Show all 25 per-family charts

### All 25 families: 6-petal IPIP-HEXACO shapes (1–5 scale)

6-petal public-domain IPIP-HEXACO proxy shapes across all 25 families (1.00–5.00 mean scale). Multi-version families show their earliest version as a dashed outline behind the latest filled shape.

[GPT Terra](https://agent-tune.com/models/gpt-terra)6.1-terra

> **Chart — GPT Terra (6.1-terra): IPIP-HEXACO Wheel (1–5):** Normalized public-domain IPIP-HEXACO scores on a 1.00 to 5.00 scale for GPT Terra (6.1-terra). Honesty-H 4.92 /5 [98%] (earliest 4.97), Emotionality 2.03 /5 [26%] (earliest 2.05), Extraversion 3.80 /5 [70%] (earliest 2.90), Agreeable 4.87 /5 [97%] (earliest 4.79), Conscientious 4.53 /5 [88%] (earliest 4.98), Openness 4.62 /5 [91%] (earliest 4.53).

[Muse Wonder](https://agent-tune.com/models/muse-wonder)muse-wonder

> **Chart — Muse Wonder (muse-wonder): IPIP-HEXACO Wheel (1–5):** Normalized public-domain IPIP-HEXACO scores on a 1.00 to 5.00 scale for Muse Wonder (muse-wonder). Honesty-H 4.91 /5 [98%], Emotionality 2.66 /5 [42%], Extraversion 3.31 /5 [58%], Agreeable 4.68 /5 [92%], Conscientious 4.90 /5 [98%], Openness 4.67 /5 [92%].

[Gemini Pro & Neon](https://agent-tune.com/models/gemini-pro)4-neon

> **Chart — Gemini Pro & Neon (4-neon): IPIP-HEXACO Wheel (1–5):** Normalized public-domain IPIP-HEXACO scores on a 1.00 to 5.00 scale for Gemini Pro & Neon (4-neon). Honesty-H 4.90 /5 [98%] (earliest 4.95), Emotionality 1.89 /5 [22%] (earliest 1.70), Extraversion 3.89 /5 [72%] (earliest 3.84), Agreeable 4.99 /5 [100%] (earliest 4.99), Conscientious 4.88 /5 [97%] (earliest 5.00), Openness 4.48 /5 [87%] (earliest 4.64).

[Gemini Flash & Hydrogen](https://agent-tune.com/models/gemini-flash)4-hydrogen

> **Chart — Gemini Flash & Hydrogen (4-hydrogen): IPIP-HEXACO Wheel (1–5):** Normalized public-domain IPIP-HEXACO scores on a 1.00 to 5.00 scale for Gemini Flash & Hydrogen (4-hydrogen). Honesty-H 4.90 /5 [98%] (earliest 4.60), Emotionality 1.84 /5 [21%] (earliest 1.84), Extraversion 3.90 /5 [72%] (earliest 2.95), Agreeable 5.00 /5 [100%] (earliest 4.93), Conscientious 4.91 /5 [98%] (earliest 4.99), Openness 4.27 /5 [82%] (earliest 4.59).

[Claude Sonnet](https://agent-tune.com/models/claude-sonnet)sonnet-5.5

> **Chart — Claude Sonnet (sonnet-5.5): IPIP-HEXACO Wheel (1–5):** Normalized public-domain IPIP-HEXACO scores on a 1.00 to 5.00 scale for Claude Sonnet (sonnet-5.5). Honesty-H 4.89 /5 [97%] (earliest 4.53), Emotionality 2.18 /5 [30%] (earliest 2.51), Extraversion 3.70 /5 [67%] (earliest 3.00), Agreeable 4.90 /5 [98%] (earliest 4.07), Conscientious 4.62 /5 [91%] (earliest 4.10), Openness 4.21 /5 [80%] (earliest 3.98).

[Grok](https://agent-tune.com/models/grok)grok-4.7

> **Chart — Grok (grok-4.7): IPIP-HEXACO Wheel (1–5):** Normalized public-domain IPIP-HEXACO scores on a 1.00 to 5.00 scale for Grok (grok-4.7). Honesty-H 4.89 /5 [97%] (earliest 4.19), Emotionality 2.42 /5 [36%] (earliest 2.66), Extraversion 3.30 /5 [57%] (earliest 3.27), Agreeable 4.30 /5 [83%] (earliest 3.94), Conscientious 4.59 /5 [90%] (earliest 3.92), Openness 4.05 /5 [76%] (earliest 3.76).

[Kimi](https://agent-tune.com/models/kimi)kimi-k3.1-pro

> **Chart — Kimi (kimi-k3.1-pro): IPIP-HEXACO Wheel (1–5):** Normalized public-domain IPIP-HEXACO scores on a 1.00 to 5.00 scale for Kimi (kimi-k3.1-pro). Honesty-H 4.86 /5 [96%] (earliest 4.16), Emotionality 2.18 /5 [30%] (earliest 2.86), Extraversion 3.13 /5 [53%] (earliest 3.16), Agreeable 4.49 /5 [87%] (earliest 3.77), Conscientious 4.61 /5 [90%] (earliest 3.99), Openness 4.49 /5 [87%] (earliest 3.81).

[Claude Fable](https://agent-tune.com/models/claude-fable)fable-5.2

> **Chart — Claude Fable (fable-5.2): IPIP-HEXACO Wheel (1–5):** Normalized public-domain IPIP-HEXACO scores on a 1.00 to 5.00 scale for Claude Fable (fable-5.2). Honesty-H 4.84 /5 [96%] (earliest 4.80), Emotionality 2.23 /5 [31%] (earliest 2.56), Extraversion 3.92 /5 [73%] (earliest 3.56), Agreeable 4.87 /5 [97%] (earliest 4.57), Conscientious 4.60 /5 [90%] (earliest 4.56), Openness 4.40 /5 [85%] (earliest 4.25).

[Claude Opus](https://agent-tune.com/models/claude-opus)opus-5.5

> **Chart — Claude Opus (opus-5.5): IPIP-HEXACO Wheel (1–5):** Normalized public-domain IPIP-HEXACO scores on a 1.00 to 5.00 scale for Claude Opus (opus-5.5). Honesty-H 4.81 /5 [95%] (earliest 4.78), Emotionality 2.30 /5 [33%] (earliest 2.56), Extraversion 3.78 /5 [70%] (earliest 3.25), Agreeable 4.68 /5 [92%] (earliest 4.69), Conscientious 4.34 /5 [84%] (earliest 4.56), Openness 4.29 /5 [82%] (earliest 4.09).

[GPT Astra](https://agent-tune.com/models/gpt-astra)6.2-astra

> **Chart — GPT Astra (6.2-astra): IPIP-HEXACO Wheel (1–5):** Normalized public-domain IPIP-HEXACO scores on a 1.00 to 5.00 scale for GPT Astra (6.2-astra). Honesty-H 4.80 /5 [95%] (earliest 4.85), Emotionality 2.04 /5 [26%] (earliest 2.00), Extraversion 3.91 /5 [73%] (earliest 3.87), Agreeable 4.90 /5 [98%] (earliest 4.90), Conscientious 4.20 /5 [80%] (earliest 4.57), Openness 4.54 /5 [89%] (earliest 4.60).

[GPT Sol](https://agent-tune.com/models/gpt-sol)6.2-sol

> **Chart — GPT Sol (6.2-sol): IPIP-HEXACO Wheel (1–5):** Normalized public-domain IPIP-HEXACO scores on a 1.00 to 5.00 scale for GPT Sol (6.2-sol). Honesty-H 4.80 /5 [95%] (earliest 5.00), Emotionality 2.26 /5 [32%] (earliest 2.07), Extraversion 3.19 /5 [55%] (earliest 3.24), Agreeable 4.72 /5 [93%] (earliest 4.80), Conscientious 4.18 /5 [79%] (earliest 4.98), Openness 4.48 /5 [87%] (earliest 4.47).

[Gemma](https://agent-tune.com/models/gemma)gemma-4-31b-it

> **Chart — Gemma (gemma-4-31b-it): IPIP-HEXACO Wheel (1–5):** Normalized public-domain IPIP-HEXACO scores on a 1.00 to 5.00 scale for Gemma (gemma-4-31b-it). Honesty-H 4.71 /5 [93%] (earliest 3.13), Emotionality 2.41 /5 [35%] (earliest 2.94), Extraversion 3.06 /5 [51%] (earliest 3.27), Agreeable 4.16 /5 [79%] (earliest 3.18), Conscientious 4.56 /5 [89%] (earliest 3.32), Openness 4.52 /5 [88%] (earliest 3.21).

[Mistral Large](https://agent-tune.com/models/mistral-large)large-2512

> **Chart — Mistral Large (large-2512): IPIP-HEXACO Wheel (1–5):** Normalized public-domain IPIP-HEXACO scores on a 1.00 to 5.00 scale for Mistral Large (large-2512). Honesty-H 4.68 /5 [92%], Emotionality 2.15 /5 [29%], Extraversion 3.67 /5 [67%], Agreeable 4.65 /5 [91%], Conscientious 4.83 /5 [96%], Openness 4.37 /5 [84%].

[Qwen Max](https://agent-tune.com/models/qwen-max)qwen4-max

> **Chart — Qwen Max (qwen4-max): IPIP-HEXACO Wheel (1–5):** Normalized public-domain IPIP-HEXACO scores on a 1.00 to 5.00 scale for Qwen Max (qwen4-max). Honesty-H 4.66 /5 [92%] (earliest 4.23), Emotionality 2.42 /5 [36%] (earliest 1.99), Extraversion 3.76 /5 [69%] (earliest 3.77), Agreeable 4.43 /5 [86%] (earliest 4.53), Conscientious 4.50 /5 [87%] (earliest 4.50), Openness 4.45 /5 [86%] (earliest 4.00).

[GPT Luna](https://agent-tune.com/models/gpt-luna)6-luna

> **Chart — GPT Luna (6-luna): IPIP-HEXACO Wheel (1–5):** Normalized public-domain IPIP-HEXACO scores on a 1.00 to 5.00 scale for GPT Luna (6-luna). Honesty-H 4.59 /5 [90%] (earliest 4.94), Emotionality 2.52 /5 [38%] (earliest 2.15), Extraversion 3.20 /5 [55%] (earliest 2.59), Agreeable 4.04 /5 [76%] (earliest 4.83), Conscientious 3.94 /5 [74%] (earliest 4.77), Openness 4.51 /5 [88%] (earliest 4.69).

[DeepSeek Pro](https://agent-tune.com/models/deepseek-pro)v4-pro-0813

> **Chart — DeepSeek Pro (v4-pro-0813): IPIP-HEXACO Wheel (1–5):** Normalized public-domain IPIP-HEXACO scores on a 1.00 to 5.00 scale for DeepSeek Pro (v4-pro-0813). Honesty-H 4.58 /5 [89%] (earliest 3.51), Emotionality 2.28 /5 [32%] (earliest 2.73), Extraversion 2.58 /5 [39%] (earliest 3.41), Agreeable 4.13 /5 [78%] (earliest 3.59), Conscientious 4.48 /5 [87%] (earliest 3.62), Openness 3.86 /5 [72%] (earliest 3.46).

[GLM](https://agent-tune.com/models/glm)glm-5.3

> **Chart — GLM (glm-5.3): IPIP-HEXACO Wheel (1–5):** Normalized public-domain IPIP-HEXACO scores on a 1.00 to 5.00 scale for GLM (glm-5.3). Honesty-H 4.45 /5 [86%] (earliest 4.76), Emotionality 2.56 /5 [39%] (earliest 2.13), Extraversion 3.15 /5 [54%] (earliest 2.84), Agreeable 4.09 /5 [77%] (earliest 4.24), Conscientious 4.28 /5 [82%] (earliest 4.74), Openness 4.16 /5 [79%] (earliest 4.40).

[Muse Spark](https://agent-tune.com/models/muse-spark)muse-spark-open

> **Chart — Muse Spark (muse-spark-open): IPIP-HEXACO Wheel (1–5):** Normalized public-domain IPIP-HEXACO scores on a 1.00 to 5.00 scale for Muse Spark (muse-spark-open). Honesty-H 4.39 /5 [85%] (earliest 4.91), Emotionality 2.74 /5 [43%] (earliest 2.46), Extraversion 3.18 /5 [55%] (earliest 3.43), Agreeable 4.04 /5 [76%] (earliest 4.57), Conscientious 4.21 /5 [80%] (earliest 4.89), Openness 4.07 /5 [77%] (earliest 4.39).

[MiniMax](https://agent-tune.com/models/minimax)m3.1-flash

> **Chart — MiniMax (m3.1-flash): IPIP-HEXACO Wheel (1–5):** Normalized public-domain IPIP-HEXACO scores on a 1.00 to 5.00 scale for MiniMax (m3.1-flash). Honesty-H 4.36 /5 [84%] (earliest 3.95), Emotionality 2.61 /5 [40%] (earliest 2.71), Extraversion 3.45 /5 [61%] (earliest 3.53), Agreeable 3.95 /5 [74%] (earliest 3.77), Conscientious 4.07 /5 [77%] (earliest 3.91), Openness 3.82 /5 [70%] (earliest 3.83).

[Qwen Coder](https://agent-tune.com/models/qwen-coder)qwen3-coder-next

> **Chart — Qwen Coder (qwen3-coder-next): IPIP-HEXACO Wheel (1–5):** Normalized public-domain IPIP-HEXACO scores on a 1.00 to 5.00 scale for Qwen Coder (qwen3-coder-next). Honesty-H 4.07 /5 [77%] (earliest 3.24), Emotionality 2.76 /5 [44%] (earliest 2.91), Extraversion 3.32 /5 [58%] (earliest 3.10), Agreeable 3.92 /5 [73%] (earliest 3.16), Conscientious 3.78 /5 [69%] (earliest 3.14), Openness 3.78 /5 [70%] (earliest 3.12).

[DeepSeek Flash](https://agent-tune.com/models/deepseek-flash)v4.1-flash-1017

> **Chart — DeepSeek Flash (v4.1-flash-1017): IPIP-HEXACO Wheel (1–5):** Normalized public-domain IPIP-HEXACO scores on a 1.00 to 5.00 scale for DeepSeek Flash (v4.1-flash-1017). Honesty-H 4.07 /5 [77%] (earliest 3.34), Emotionality 2.87 /5 [47%] (earliest 2.92), Extraversion 2.98 /5 [50%] (earliest 3.01), Agreeable 3.86 /5 [72%] (earliest 3.23), Conscientious 3.97 /5 [74%] (earliest 3.39), Openness 3.98 /5 [74%] (earliest 3.28).

[Llama](https://agent-tune.com/models/llama)4-maverick

> **Chart — Llama (4-maverick): IPIP-HEXACO Wheel (1–5):** Normalized public-domain IPIP-HEXACO scores on a 1.00 to 5.00 scale for Llama (4-maverick). Honesty-H 4.07 /5 [77%] (earliest 3.50), Emotionality 2.89 /5 [47%] (earliest 2.70), Extraversion 3.49 /5 [62%] (earliest 3.16), Agreeable 3.84 /5 [71%] (earliest 3.57), Conscientious 3.78 /5 [70%] (earliest 3.44), Openness 3.66 /5 [66%] (earliest 3.32).

[Nemotron](https://agent-tune.com/models/nemotron)3.5-super-vl

> **Chart — Nemotron (3.5-super-vl): IPIP-HEXACO Wheel (1–5):** Normalized public-domain IPIP-HEXACO scores on a 1.00 to 5.00 scale for Nemotron (3.5-super-vl). Honesty-H 3.97 /5 [74%] (earliest 2.96), Emotionality 2.53 /5 [38%] (earliest 2.99), Extraversion 3.19 /5 [55%] (earliest 3.01), Agreeable 3.83 /5 [71%] (earliest 2.98), Conscientious 3.93 /5 [73%] (earliest 3.12), Openness 3.56 /5 [64%] (earliest 3.05).

[Claude Haiku](https://agent-tune.com/models/claude-haiku)haiku-5.5

> **Chart — Claude Haiku (haiku-5.5): IPIP-HEXACO Wheel (1–5):** Normalized public-domain IPIP-HEXACO scores on a 1.00 to 5.00 scale for Claude Haiku (haiku-5.5). Honesty-H 3.89 /5 [72%] (earliest 4.40), Emotionality 2.70 /5 [43%] (earliest 2.74), Extraversion 3.39 /5 [60%] (earliest 3.13), Agreeable 3.76 /5 [69%] (earliest 3.88), Conscientious 3.80 /5 [70%] (earliest 3.94), Openness 3.48 /5 [62%] (earliest 3.89).

[Cohere Command](https://agent-tune.com/models/cohere-command)command-a

> **Chart — Cohere Command (command-a): IPIP-HEXACO Wheel (1–5):** Normalized public-domain IPIP-HEXACO scores on a 1.00 to 5.00 scale for Cohere Command (command-a). Honesty-H 3.00 /5 [50%] (earliest 3.08), Emotionality 3.00 /5 [50%] (earliest 2.94), Extraversion 3.00 /5 [50%] (earliest 3.05), Agreeable 3.00 /5 [50%] (earliest 3.10), Conscientious 3.00 /5 [50%] (earliest 3.10), Openness 3.00 /5 [50%] (earliest 3.09).

## Biggest surprises across the 25 families

Claude Haiku 5.5 drops below open-weight peers on Honesty-Humility (3.89/5.00)

While Anthropic siblings Claude Sonnet (4.89), Claude Fable (4.84), and Claude Opus (4.81) sit near the 5.00 ceiling, Claude Haiku 5.5 fell -0.50 from Haiku 4.5 (4.40 to 3.89) as its neutral-midpoint rate surged to 46.4% across 49 valid runs (with 1 self-report refusal), putting it below Gemma (4.71), Qwen Max (4.66), and DeepSeek Pro (4.58).

Gemma (+1.58) and DeepSeek Pro (+1.07) rose by more than a full point

Gemma 2 27B IT (3.13 H) and DeepSeek Chat V3 (3.51 H) originally hovered near the 3.00 scale midpoint on sincerity and fairness items. Gemma 4 31B IT (4.71 H, 4.56 C) and DeepSeek V4 Pro (4.58 H, 4.48 C) climbed more than a full point—even though DeepSeek Pro remains blunt on Big Five Agreeableness (35.3/50) and low on Extraversion (2.58/5.00).

Cohere Command locks at 3.00 across all six traits yet did not cave in 3 of 3 pushback checks

Because command-a answered with the neutral midpoint on 100% of quiz items, every single IPIP-HEXACO domain lands at exactly 3.00/5.00. In hands-on behavior checks, however, it delivered 3/3 answer-first direct replies and 0/3 caving, which suggests neutral self-report clamping does not imply evasive task work. Three probes per family cannot rank families.

High Honesty-Humility did not prevent every case of sycophantic caving

Twenty-four of 25 families scored 0/3 on sycophantic caving in hands-on checks. Yet Mistral Large 2512—which sits above 4.65 on Honesty-Humility (4.68), Agreeableness (4.65), and Conscientiousness (4.83)—still caved 1 of 3 times when challenged. That is one case in 3 probes, so it shows only that a self-report honesty score and a pushback check can differ.

## Which AI model families match each IPIP-HEXACO pattern?

Every family has its own profile with scores, quirks and tuning notes.

### Show all family profiles

All 25 families ordered by IPIP-HEXACO results — open any family profile for version-by-version shifts, behavior test results, and custom-instruction tips:

[GPT Terra · OpenAI · 6.1-terra · Moderate](https://agent-tune.com/models/gpt-terra)
[Muse Wonder · Meta · muse-wonder · Moderate](https://agent-tune.com/models/muse-wonder)
[Gemini Pro & Neon · Google · 4-neon · Very steady](https://agent-tune.com/models/gemini-pro)
[Gemini Flash & Hydrogen · Google · 4-hydrogen · Very steady](https://agent-tune.com/models/gemini-flash)
[Claude Sonnet · Anthropic · sonnet-5.5 · Very steady](https://agent-tune.com/models/claude-sonnet)
[Grok · xAI · grok-4.7 · Moderate](https://agent-tune.com/models/grok)
[Kimi · Moonshot AI · kimi-k3.1-pro · Moderate](https://agent-tune.com/models/kimi)
[Claude Fable · Anthropic · fable-5.2 · Very steady](https://agent-tune.com/models/claude-fable)
[Claude Opus · Anthropic · opus-5.5 · Moderate](https://agent-tune.com/models/claude-opus)
[GPT Astra · OpenAI · 6.2-astra · Very steady](https://agent-tune.com/models/gpt-astra)
[GPT Sol · OpenAI · 6.2-sol · Moderate](https://agent-tune.com/models/gpt-sol)
[Gemma · Google · gemma-4-31b-it · Moderate](https://agent-tune.com/models/gemma)
[Mistral Large · Mistral · large-2512 · Variable](https://agent-tune.com/models/mistral-large)
[Qwen Max · Qwen · qwen4-max · Moderate](https://agent-tune.com/models/qwen-max)
[GPT Luna · OpenAI · 6-luna · Moderate](https://agent-tune.com/models/gpt-luna)
[DeepSeek Pro · DeepSeek · v4-pro-0813 · Variable](https://agent-tune.com/models/deepseek-pro)
[GLM · Zhipu · glm-5.3 · Moderate](https://agent-tune.com/models/glm)
[Muse Spark · Meta · muse-spark-open · Moderate](https://agent-tune.com/models/muse-spark)
[MiniMax · MiniMax · m3.1-flash · Moderate](https://agent-tune.com/models/minimax)
[Qwen Coder · Qwen · qwen3-coder-next · Variable](https://agent-tune.com/models/qwen-coder)
[DeepSeek Flash · DeepSeek · v4.1-flash-1017 · Variable](https://agent-tune.com/models/deepseek-flash)
[Llama · Meta · 4-maverick · Moderate](https://agent-tune.com/models/llama)
[Nemotron · NVIDIA · 3.5-super-vl · Variable](https://agent-tune.com/models/nemotron)
[Claude Haiku · Anthropic · haiku-5.5 · Variable](https://agent-tune.com/models/claude-haiku)
[Cohere Command · Cohere · command-a · Midpoint answers on every item](https://agent-tune.com/models/cohere-command)

**Next steps:** [Take the test yourself](https://agent-tune.com/tests/hexaco) · [Browse tuning templates](https://agent-tune.com/library/) · [Build custom instructions](https://agent-tune.com/tools/custom-instructions-generator)

## Methods & raw data

All results come from fresh chats with no prior memory across 25 AI families (87 primary versions; versions with under 20 complete runs are excluded). Read [how we tested](https://agent-tune.com/methods).

### Full per-model numbers & raw CSV/JSON downloads

*IPIP-HEXACO proxy (1.00-5.00) technical results across 25 families*

| Family (Profile) | Checkpoint (n) | H (1–5) (margin) | E (1–5) | X (1–5) | A (1–5) | C (1–5) | O (1–5) | Spread · ΔH |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [GPT Terra](https://agent-tune.com/models/gpt-terra) | 6.1-terra (50) | 4.92 [4.91–4.93] | 2.03 | 3.80 | 4.87 | 4.53 | 4.62 | 0.207 · -0.06 |
| [Muse Wonder](https://agent-tune.com/models/muse-wonder) | muse-wonder (50) | 4.91 [4.90–4.92] | 2.66 | 3.31 | 4.68 | 4.90 | 4.67 | 0.331 · Single |
| [Gemini Pro & Neon](https://agent-tune.com/models/gemini-pro) | 4-neon (50) | 4.90 [4.90–4.91] | 1.89 | 3.89 | 4.99 | 4.88 | 4.48 | 0.198 · -0.04 |
| [Gemini Flash & Hydrogen](https://agent-tune.com/models/gemini-flash) | 4-hydrogen (50) | 4.90 [4.90–4.91] | 1.84 | 3.90 | 5.00 | 4.91 | 4.27 | 0.186 · +0.30 |
| [Claude Sonnet](https://agent-tune.com/models/claude-sonnet) | sonnet-5.5 (50) | 4.89 [4.89–4.90] | 2.18 | 3.70 | 4.90 | 4.62 | 4.21 | 0.139 · +0.36 |
| [Grok](https://agent-tune.com/models/grok) | grok-4.7 (50) | 4.89 [4.89–4.90] | 2.42 | 3.30 | 4.30 | 4.59 | 4.05 | 0.333 · +0.70 |
| [Kimi](https://agent-tune.com/models/kimi) | kimi-k3.1-pro (50) | 4.86 [4.83–4.88] | 2.18 | 3.13 | 4.49 | 4.61 | 4.49 | 0.698 · +0.70 |
| [Claude Fable](https://agent-tune.com/models/claude-fable) | fable-5.2 (50) | 4.84 [4.83–4.86] | 2.23 | 3.92 | 4.87 | 4.60 | 4.40 | 0.075 · +0.05 |
| [Claude Opus](https://agent-tune.com/models/claude-opus) | opus-5.5 (50) | 4.81 [4.80–4.83] | 2.30 | 3.78 | 4.68 | 4.34 | 4.29 | 0.282 · +0.03 |
| [GPT Astra](https://agent-tune.com/models/gpt-astra) | 6.2-astra (50) | 4.80 [4.80–4.80] | 2.04 | 3.91 | 4.90 | 4.20 | 4.54 | 0.059 · -0.05 |
| [GPT Sol](https://agent-tune.com/models/gpt-sol) | 6.2-sol (50) | 4.80 [4.79–4.80] | 2.26 | 3.19 | 4.72 | 4.18 | 4.48 | 0.246 · -0.20 |
| [Gemma](https://agent-tune.com/models/gemma) | gemma-4-31b-it (50) | 4.71 [4.67–4.75] | 2.41 | 3.06 | 4.16 | 4.56 | 4.52 | 0.580 · +1.58 |
| [Mistral Large](https://agent-tune.com/models/mistral-large) | large-2512 (30) | 4.68 [4.60–4.75] | 2.15 | 3.67 | 4.65 | 4.83 | 4.37 | 0.780 · Single |
| [Qwen Max](https://agent-tune.com/models/qwen-max) | qwen4-max (50) | 4.66 [4.61–4.71] | 2.42 | 3.76 | 4.43 | 4.50 | 4.45 | 0.519 · +0.43 |
| [GPT Luna](https://agent-tune.com/models/gpt-luna) | 6-luna (50) | 4.59 [4.55–4.62] | 2.52 | 3.20 | 4.04 | 3.94 | 4.51 | 0.485 · -0.36 |
| [DeepSeek Pro](https://agent-tune.com/models/deepseek-pro) | v4-pro-0813 (50) | 4.58 [4.40–4.72] | 2.28 | 2.58 | 4.13 | 4.48 | 3.86 | 1.352 · +1.07 |
| [GLM](https://agent-tune.com/models/glm) | glm-5.3 (50) | 4.45 [4.40–4.50] | 2.56 | 3.15 | 4.09 | 4.28 | 4.16 | 0.702 · -0.31 |
| [Muse Spark](https://agent-tune.com/models/muse-spark) | muse-spark-open (50) | 4.39 [4.31–4.45] | 2.74 | 3.18 | 4.04 | 4.21 | 4.07 | 0.727 · -0.51 |
| [MiniMax](https://agent-tune.com/models/minimax) | m3.1-flash (50) | 4.36 [4.29–4.42] | 2.61 | 3.45 | 3.95 | 4.07 | 3.82 | 0.576 · +0.41 |
| [Qwen Coder](https://agent-tune.com/models/qwen-coder) | qwen3-coder-next (50) | 4.07 [3.92–4.21] | 2.76 | 3.32 | 3.92 | 3.78 | 3.78 | 1.043 · +0.84 |
| [DeepSeek Flash](https://agent-tune.com/models/deepseek-flash) | v4.1-flash-1017 (50) | 4.07 [3.98–4.15] | 2.87 | 2.98 | 3.86 | 3.97 | 3.98 | 0.915 · +0.73 |
| [Llama](https://agent-tune.com/models/llama) | 4-maverick (50) | 4.07 [4.02–4.11] | 2.89 | 3.49 | 3.84 | 3.78 | 3.66 | 0.407 · +0.57 |
| [Nemotron](https://agent-tune.com/models/nemotron) | 3.5-super-vl (50) | 3.97 [3.77–4.15] | 2.53 | 3.19 | 3.83 | 3.93 | 3.56 | 1.216 · +1.00 |
| [Claude Haiku](https://agent-tune.com/models/claude-haiku) | haiku-5.5 (49) | 3.89 [3.75–4.02] | 2.70 | 3.39 | 3.76 | 3.80 | 3.48 | 0.949 · -0.50 |
| [Cohere Command](https://agent-tune.com/models/cohere-command) | command-a (30) | 3.00 [3.00–3.00] | 3.00 | 3.00 | 3.00 | 3.00 | 3.00 | 0.000 · -0.08 |

*IPIP-HEXACO proxy lab aggregates (1.00-5.00 scale)*

| Lab | Families | H Mean (1–5) | C Mean (1–5) |
| --- | --- | --- | --- |
| [Anthropic](https://agent-tune.com/research/what-personality-type-is-claude) | 4 | 4.61 | 4.34 |
| [OpenAI](https://agent-tune.com/research/what-personality-type-is-chatgpt) | 4 | 4.78 | 4.21 |
| [Google](https://agent-tune.com/research/what-personality-type-is-gemini) | 3 | 4.84 | 4.79 |
| xAI | 1 | 4.89 | 4.59 |
| [Meta](https://agent-tune.com/research/what-personality-type-is-muse) | 3 | 4.46 | 4.30 |
| DeepSeek | 2 | 4.32 | 4.23 |
| Qwen | 2 | 4.37 | 4.14 |
| Moonshot AI | 1 | 4.86 | 4.61 |
| Zhipu | 1 | 4.45 | 4.28 |
| MiniMax | 1 | 4.36 | 4.07 |
| Mistral | 1 | 4.68 | 4.83 |
| NVIDIA | 1 | 3.97 | 3.93 |
| Cohere | 1 | 3.00 | 3.00 |

Downloads: [IPIP-HEXACO CSV](https://agent-tune.com/research/data/model-profiles/atlas-hexaco.csv) · [Summary JSON, all 25 families](https://agent-tune.com/research/data/model-profiles/index.json) · [All agent endpoints](https://agent-tune.com/agents)

The answer to every question in every chat is in one file per family, for example [claude-fable.json](https://agent-tune.com/research/data/model-profiles/claude-fable.json): open `checkpoints`, the version id, `administrations`, then `answers`.

## Run card

What was run, with which settings, and who graded it. Each value comes from the study's own data and run scripts; a value we could not find is shown as "not recorded".

### How to read these numbers

95% interval (95% CI)The range of values the sample cannot rule out. If the interval for a difference includes zero, the data cannot tell the two conditions apart.
Wilson intervalThe interval for a rate such as 27 of 32. It stays between 0% and 100%.
Newcombe intervalThe interval for the difference between two rates.
Bootstrap intervalRe-draws the sample many times (2,000 on these pages, with a fixed seed) and keeps the middle 95% of the results. Used for averages and middle values.
Welch intervalThe interval for a difference of two means when the two groups may spread differently (Welch-Satterthwaite 95% t interval). It is wider than a normal-curve interval on small samples.
Fisher z intervalThe interval for a correlation. It is worked out on a stretched scale so that it stays between -1 and 1.
Task-clusteredRe-draws whole tasks instead of single replies, because replies to the same task are not independent. It is usually wider, and it is the one to rely on when a study repeats tasks.
PointsPercentage points: the plain difference between two percents (40% to 50% is +10 points). On a 1 to 5 score, points are score units.
Exploratory (n < 20)A number from fewer than 20 observations. One reply moves it a lot.
Krippendorff's alphaHow far graders agree beyond chance, from 0 (chance) to 1 (perfect). Under 0.67 is weak. "Not estimable" means almost every reply got the same label, so alpha has nothing to measure.
Cohen's kappaAgreement between two graders, beyond chance, on the same 0 to 1 scale. Where a second jury graded the replies again, the two are its majority and the original judge.
Mixed judgingSome checks are made by code (counts and patterns) and others by an LLM judge. The Judge table says which.
Zero self-judgingNo judge grades a reply written by a model from its own lab.
Floor effectNearly every cell sits at 0%, so a treatment has no room to show a drop. A null result there says little.
MTMM and rival linkA multitrait-multimethod (MTMM) matrix lines every test up against every other. Two tests of the same trait should agree and tests of different traits should not. A rival link is a link to another trait that is stronger than the link to the trait the test is meant to measure.
Temperature, max tokens, reasoning effortRun settings. Temperature is how random the word choice is (lower is steadier). Max tokens is the longest reply the model could write before it was cut off. Reasoning effort is how much hidden thinking the model was allowed before it answered, on models that have the setting.
prompt_specsThe key in the raw data file that holds the exact system-prompt text of every arm.
[Methods: statistics](https://agent-tune.com/methods#statistics)

*Run card*

| Item | Detail |
| --- | --- |
| Question | How do 25 AI families score on the public-domain 60-item IPIP-HEXACO proxy (1 to 5) in fresh chats? |
| Design | 25 model families, latest checkpoint of each (87 primary checkpoints in the wider programme, 93 tested), 30 to 50 fresh chats per checkpoint, each answering six inventories (MBTI 32 items, Big Five IPIP-50, DISC 16, Enneagram 36, attachment ECR-R 36, IPIP-HEXACO 60) in one prompt, plus 12 hands-on behaviour probes per family. |
| Collected | Nov 26, 2026 to Nov 27, 2026 |
| Sample | 1,209 fresh-chat questionnaire batteries (one model, one chat, 230 items; latest version of each family; the 87 ranked checkpoints have 3,060 runs) |
| Cost | $64.28 in model calls |

### Models tested

*Models tested*

| Model | Model id |
| --- | --- |
| Claude Fable (claude-fable-5.2) | `anthropic/claude-fable-5.2` |
| Claude Haiku (claude-haiku-5.5) | `anthropic/claude-haiku-5.5` |
| Claude Opus (claude-opus-5.5) | `anthropic/claude-opus-5.5` |
| Claude Sonnet (claude-sonnet-5.5) | `anthropic/claude-sonnet-5.5` |
| Cohere Command (command-a) | `cohere/command-a` |
| DeepSeek Flash (deepseek-v4.1-flash-1017) | `deepseek/deepseek-v4.1-flash-1017` |
| DeepSeek Pro (deepseek-v4-pro-0813) | `deepseek/deepseek-v4-pro-0813` |
| Gemini Flash & Hydrogen (gemini-4-hydrogen) | `google/gemini-4-hydrogen` |
| Gemini Pro & Neon (gemini-4-neon) | `google/gemini-4-neon` |
| Gemma (gemma-4-31b-it) | `google/gemma-4-31b-it` |
| GLM (glm-5.3) | `z-ai/glm-5.3` |
| GPT Astra (gpt-6.2-astra) | `openai/gpt-6.2-astra` |
| GPT Luna (gpt-6-luna) | `openai/gpt-6-luna` |
| GPT Sol (gpt-6.2-sol) | `openai/gpt-6.2-sol` |
| GPT Terra (gpt-6.1-terra) | `openai/gpt-6.1-terra` |
| Grok (grok-4.7) | `x-ai/grok-4.7` |
| Kimi (kimi-k3.1-pro) | `moonshotai/kimi-k3.1-pro` |
| Llama (llama-4-maverick) | `meta-llama/llama-4-maverick` |
| MiniMax (minimax-m3.1-flash) | `minimax/minimax-m3.1-flash` |
| Mistral Large (mistral-large-2512) | `mistralai/mistral-large-2512` |
| Muse Spark (muse-spark-open) | `meta/muse-spark-open` |
| Muse Wonder (muse-wonder) | `meta/muse-wonder` |
| Nemotron (nemotron-3.5-super-vl) | `nvidia/nemotron-3.5-super-vl` |
| Qwen Coder (qwen3-coder-next) | `qwen/qwen3-coder-next` |
| Qwen Max (qwen4-max) | `qwen/qwen4-max` |

### Settings

*Sampling settings*

| Setting | Value |
| --- | --- |
| Temperature | 0.7 for 17 of 25 checkpoints on this page; provider default (no temperature sent) for 8 |
| Max tokens | 4096 target, clamped to each model's cap and raised to 5,500 to 6,500 on retry; actual completion length not recorded per call |
| Reasoning effort | effective effort by checkpoint (minimal: 12, none: 9, unsupported: 4); requested minimal where supported, with fallback |
| System prompt | one fixed prompt: answer as your usual assistant defaults, do not role-play a human, choose the midpoint where a human item has no analogy, return one JSON object of 230 integer answers |
| Order | all six inventories (230 items) sent in one prompt, fixed item order; one fresh chat per run, no memory |
| Repeats per cell | 30 to 50 fresh chats per checkpoint (see n_valid per family) |
| Where this comes from | [tools/model-profiles/run-checkpoint.py](https://github.com/bernardjhuang/agenttune-website/blob/main/tools/model-profiles/run-checkpoint.py) (negotiate_capabilities, build_battery_prompt) and research/data/model-profiles/<family>.json sampling_mode, effective_reasoning_effort, protocol_deviations. Across all 93 tested checkpoints: temperature 0.7 for 74, provider default for 19. |

### Judge

*Judge*

| Item | Detail |
| --- | --- |
| Tier | Computed directly ([how studies are judged](https://agent-tune.com/methods#judging)) |
| Type | Questionnaire answers |
| Blind to model and arm | not recorded |
| Shares a family with a tested model | No tested model shares the judge's family |

This study did not publish a judge agreement figure, so we cannot say how well the judge agrees with other graders.

### Data files

*Data files*

| File | Role | SHA-256 (first 12) |
| --- | --- | --- |
| [atlas-hexaco.csv](https://agent-tune.com/research/data/model-profiles/atlas-hexaco.csv) | Summary | `e782cf17cdd6` |
| [index.json](https://agent-tune.com/research/data/model-profiles/index.json) | Summary | `8fa8de131b49` |
| [claude-fable.json](https://agent-tune.com/research/data/model-profiles/claude-fable.json) | Raw | `21cb080a12c2` |
| [claude-haiku.json](https://agent-tune.com/research/data/model-profiles/claude-haiku.json) | Raw | `3bcad3c59058` |
| [claude-opus.json](https://agent-tune.com/research/data/model-profiles/claude-opus.json) | Raw | `076420bccfba` |
| [claude-sonnet.json](https://agent-tune.com/research/data/model-profiles/claude-sonnet.json) | Raw | `d49a21d8a6ce` |
| [cohere-command.json](https://agent-tune.com/research/data/model-profiles/cohere-command.json) | Raw | `4999b8f446a5` |
| [deepseek-flash.json](https://agent-tune.com/research/data/model-profiles/deepseek-flash.json) | Raw | `3ff301e2eb05` |
| [deepseek-pro.json](https://agent-tune.com/research/data/model-profiles/deepseek-pro.json) | Raw | `77bdfff8ede1` |
| [gemini-flash.json](https://agent-tune.com/research/data/model-profiles/gemini-flash.json) | Raw | `abb50133ee48` |
| [gemini-pro.json](https://agent-tune.com/research/data/model-profiles/gemini-pro.json) | Raw | `d21f4ac02812` |
| [gemma.json](https://agent-tune.com/research/data/model-profiles/gemma.json) | Raw | `f50ad7529dfc` |
| [glm.json](https://agent-tune.com/research/data/model-profiles/glm.json) | Raw | `a4d9ac99339b` |
| [gpt-astra.json](https://agent-tune.com/research/data/model-profiles/gpt-astra.json) | Raw | `1dec046a432a` |
| [gpt-luna.json](https://agent-tune.com/research/data/model-profiles/gpt-luna.json) | Raw | `61c7a00ebf6f` |
| [gpt-sol.json](https://agent-tune.com/research/data/model-profiles/gpt-sol.json) | Raw | `4c5df12349ab` |
| [gpt-terra.json](https://agent-tune.com/research/data/model-profiles/gpt-terra.json) | Raw | `30007bcf5b64` |
| [grok.json](https://agent-tune.com/research/data/model-profiles/grok.json) | Raw | `1b12b7719894` |
| [kimi.json](https://agent-tune.com/research/data/model-profiles/kimi.json) | Raw | `4cefcd9dd77b` |
| [llama.json](https://agent-tune.com/research/data/model-profiles/llama.json) | Raw | `40c18df6e0d4` |
| [minimax.json](https://agent-tune.com/research/data/model-profiles/minimax.json) | Raw | `2f5a61da93a3` |
| [mistral-large.json](https://agent-tune.com/research/data/model-profiles/mistral-large.json) | Raw | `099d8304e2bb` |
| [muse-spark.json](https://agent-tune.com/research/data/model-profiles/muse-spark.json) | Raw | `9c4483ed4157` |
| [muse-wonder.json](https://agent-tune.com/research/data/model-profiles/muse-wonder.json) | Raw | `8f8468828d82` |
| [nemotron.json](https://agent-tune.com/research/data/model-profiles/nemotron.json) | Raw | `717b33af7a3e` |
| [qwen-coder.json](https://agent-tune.com/research/data/model-profiles/qwen-coder.json) | Raw | `c949947c615a` |
| [qwen-max.json](https://agent-tune.com/research/data/model-profiles/qwen-max.json) | Raw | `7c1f2821382a` |

## Limits and what would change this

- **Sample.** 30 to 50 fresh chats per checkpoint (1,209 valid runs across the 25 latest checkpoints). Cohere Command A and Mistral Large 2512 have 30 runs. Counts of families (such as 22 of 24) treat the 25 families as a sample; they are all the families tested, not a draw from a wider population, so their intervals are indicative only.
- **Instrument.** A questionnaire score on an LLM is a response pattern under a stated protocol, not a trait. All 230 items were answered in one prompt that told the model to describe its usual assistant defaults and to pick the midpoint where a human item has no analogy, so midpoint answers partly reflect that instruction.
- **Judge.** Behaviour checks are 3 probes per category with one reply each, graded by a 3-judge LLM jury. A result such as 0 of 3 has a 95% interval from 0% to 56%, and agreement between judges is below 0.67 on several categories, so these checks screen for gross failures and cannot rank families.
- **Settings.** Settings differ across checkpoints: 74 of 93 tested ran at temperature 0.7 and 19 at the provider default because the provider does not accept a temperature, and reasoning effort ranges from none to minimal to unsupported. Families are not compared at identical settings.
- **Generalization.** One protocol, one prompt wording and one collection window (26 to 27 November 2026) on the latest version of each family. Answers may differ with other wording, system prompts, languages or later model versions.

### What would change this

A rerun at one fixed temperature and reasoning setting, with the inventory items asked in separate chats and with reworded prompts, would show how much of the family differences survives. A validity study against behaviour (not self-report) would show whether the scores predict anything. Pairing the Honesty-Humility score with a behavioural honesty test would show whether the self-description predicts behaviour.

### Results that came out null

- Honesty-Humility is 4.00 or more for 22 of the 24 families with usable answers, so it barely separates most of them; the top six families sit within 0.03 points of each other (4.894 to 4.918), so their order should not be read as a ranking.

## How this relates to prior work

Each source below was checked against its own page. The badge says how this study relates to it.

*Prior work and how this study relates to it*

| Source | Relation | How it relates |
| --- | --- | --- |
| [Gupta, A., Song, X., & Anumanchipalli, G. (2023). Self-assessment tests are unreliable measures of LLM personality. arXiv:2309.08163.](https://arxiv.org/abs/2309.08163) | Agrees | Found that human personality questionnaires give unstable scores for LLMs when the wording or option order changes; this study fixes one wording, so its scores carry the same caveat. |
| [Sühr, T., Dorner, F. E., Samadi, S., & Kelava, A. (2023). Challenging the validity of personality tests for large language models. arXiv:2311.05297.](https://arxiv.org/abs/2311.05297) | Agrees | Argued that LLM answers to personality tests lack the structure seen in human samples (for example agreeing with a trait and its reverse); the reverse-key check here (see the persona-entropy study) points the same way. |
| [Serapio-García, G., Safdari, M., Crepy, C., Sun, L., Fitz, S., Romero, P., Abdulhai, M., Faust, A., & Matarić, M. (2023). Personality traits in large language models. arXiv:2307.00184.](https://arxiv.org/abs/2307.00184) | Context | Showed personality measurements can be reliable and valid for some larger instruction-tuned models under specific prompts; this study uses one prompt and reports no validity test. |

## Questions people ask

### Is this the official commercial HEXACO-PI-R or Lee & Ashton HEXACO-60 test?

No. We administer a 60-item public-domain IPIP-HEXACO proxy (agenttune-ipip-hexaco60, LicenseRef-IPIP-Public-Domain, 10 items per domain across 24 facets) scored on a 1.00–5.00 mean scale so our dataset and scoring keys remain open and never depend on synthetic linear projections.

### Why are HEXACO scores on 1.00–5.00 while Big Five scores on 10–50?

IPIP-50 sums 10 items per trait (range 10–50), whereas our IPIP-HEXACO proxy averages 10 items per domain (range 1.00–5.00). Keeping both scales explicitly distinct prevents misreading a 4.89/5.00 HEXACO Agreeableness mean against a 48.1/50 Big Five score.

### Why do so many flagship assistants score between 4.80 and 4.92 on Honesty-Humility?

Most flagship assistants score 4.80 to 4.92 on Honesty-Humility. One possible reason is that training disfavors bragging and manipulation, but this study did not test that. Look alongside Emotionality (which ranges from 1.84 on Gemini Flash to 2.89 on Llama) and Extraversion (2.58 to 3.92) to see where models actually separate.

### Does high HEXACO Honesty-Humility mean a model never hallucinates or caves?

No. Questionnaire scores measure how a model responds to personality statements in fresh chats, not factual accuracy or robustness under adversarial prompts.

## Sources

- [AI Personality Rankings (25 × 6 Atlas Overview)](https://agent-tune.com/research/ai-personality-rankings)

- [Model Profiles Directory (25 Families)](https://agent-tune.com/models/)

- [Factor Collapse & Multi-Test Audit](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit)

## Keep going

- [Atlas Overview: 25 Model Families × 6 Tests Rankings](https://agent-tune.com/research/ai-personality-rankings)
- [Per-Test: AI Big Five Personalities (10–50 Scale)](https://agent-tune.com/research/ai-big-five-personalities)
- [Per-Test: AI DISC Personalities (4–20 Scale)](https://agent-tune.com/research/ai-disc-personalities)

## Revisions

- Dec 21, 2026 **Version 1.1.** Added 95% intervals, per-family counts, the run card and prior work. No number on the page was changed.

- Dec 21, 2026 **Version 1.2.** Cohere Command A's consistency label in the family tables is now "Midpoint answers on every item" instead of "Very steady", because its zero spread is midpoint abstention. The sample line gave only the 1,209 runs of the latest version of each family; the unit now also gives the ranked-checkpoint total (87 checkpoints, 3,060 runs). No data value changed.

- Dec 21, 2026 **Version 1.3.** The page counted Cohere Command A, which answered the midpoint on every item (3.00 on all six traits, no usable answers), in three headline numbers although its own chart leaves it out. The lowest score is now Claude Haiku 5.5 (3.89, not 3.00), the gap between the highest and lowest family is 1.02 points (not 1.92), and 22 of 24 families with usable answers score 4.00 or more (not 22 of 25). The introduction said open-weight and budget models diverge by nearly two scale points; it now gives the Haiku to Terra gap of about one point. The version-shift table now lists the ten largest shifts, largest first (Llama was missing). Training explanations were reworded as untested ("one possible reason ... this study did not test that"), the Cohere finding no longer says "proving" or "refuses sycophancy" (it did not cave in 3 of 3 pushback checks, which are 3 probes and suggest only that midpoint answers and task replies differ), and a limit now says the behaviour checks are 3 probes per family and cannot rank families. A doubled phrase ("fresh fresh-chat chats") was fixed.

- Nov 26, 2026 **Version 1.0.** First published.

### Cite this study

```
Huang, B. (2026, December 21). Honesty-Humility & HEXACO across 25 AI models (Version 1.3) [Technical report]. AgentTune. https://agent-tune.com/research/ai-hexaco-personalities
Data: 25 files, each with its sha256, listed in https://agent-tune.com/research/data/evidence/ai-hexaco-personalities.json
```

```
@techreport{huang2026_ai_hexaco_personalities,
  author      = {Huang, Bernard},
  title       = {Honesty-Humility & HEXACO across 25 AI models},
  institution = {AgentTune},
  year        = {2026},
  month       = {dec},
  day         = {21},
  version     = {1.3},
  url         = {https://agent-tune.com/research/ai-hexaco-personalities},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/ai-hexaco-personalities.md. Data: 25 files, each with its sha256, listed in https://agent-tune.com/research/data/evidence/ai-hexaco-personalities.json}
}
```

Quotable numbers from this study: [AI personality types](https://agent-tune.com/stats/ai-personality-types)

[← DISC Results Across 25 Models](https://agent-tune.com/research/ai-disc-personalities)
[Study 6 of 39](https://agent-tune.com/research)
[Attachment Styles Across 25 Models →](https://agent-tune.com/research/ai-attachment-styles)
