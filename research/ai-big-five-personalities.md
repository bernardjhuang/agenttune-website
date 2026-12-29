# Big Five scores for 25 AI models

> Answer: Most families score high on Agreeableness and low on Neuroticism, but a few open-weight models sit well apart. Compare raw 10 to 50 sums, not human percentiles, and open a family profile before tuning on a single score.
> Data: [Summary JSON (all 25 families)](https://agent-tune.com/research/data/model-profiles/index.json) · [CSV](https://agent-tune.com/research/data/model-profiles/atlas-big-five.csv)
> Cite: https://agent-tune.com/research/ai-big-five-personalities#cite

Source: https://agent-tune.com/research/ai-big-five-personalities
Research · Personality Atlas · Big Five

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 21, 2026 · [Version 1.5 (revised)](https://agent-tune.com/research/ai-big-five-personalities#revisions)

Evidence at a glance

- Status: Exploratory
- Judge: Computed directly
- Sample: 1,209 fresh-chat questionnaire batteries (one model, one chat, 230 items; latest version of each family; the 87 ranked checkpoints have 3,060 runs)
- Run: Nov 26, 2026 to Nov 27, 2026
- Version: 1.5

- Caveat: Questionnaire answers, not behavior
- Caveat: Exploratory, not pre-specified
- Caveat: One run, not replicated
- Caveat: Settings differ across models

35.3 to 49.5

range of Agreeableness across the 24 families with usable answers (10 to 50 scale) Muse Wonder highest, DeepSeek Pro lowest. Cohere Command answered the midpoint on every item (no usable answers) and is left out. [Evidence ↓](https://agent-tune.com/research/ai-big-five-personalities#results)

Agreeableness (10 to 50), Muse Wonder, the highest: 49.5 · 95% CI 49.2 to 49.8 · n = 50
Agreeableness (10 to 50), DeepSeek V4 Pro, the lowest among families with usable answers: 35.3 · 95% CI 34.1 to 36.6 · n = 50

19 of 24

families with usable answers score 40 or higher on Agreeableness [Evidence ↓](https://agent-tune.com/research/ai-big-five-personalities#results)

19 of 24 · 95% CI 60% to 91%

29.4

Neuroticism for Llama, the highest Lowest: Gemini Flash & Hydrogen and Gemini Pro & Neon, both at 10.0. Cohere Command answered the midpoint on every item (no usable answers) and is left out. [Evidence ↓](https://agent-tune.com/research/ai-big-five-personalities#results)

29.4 · 95% CI 28.7 to 29.8 · n = 50

GPT Astra

gives the steadiest answers from chat to chat Lowest answer spread across fresh chats (0.059), leaving out Cohere Command, which answered the midpoint on every item (zero spread). The [answer-spread study](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds) names Claude Fable 5.2 instead: it used raw spread over 100 sessions at temperature 0.7, not these chats and this correction. [Evidence ↓](https://agent-tune.com/research/ai-big-five-personalities#results)

0.06 · n = 50

[Browse model profiles](https://agent-tune.com/models/)[Take the Big Five test](https://agent-tune.com/tests/big-five)[Download the data (CSV)](https://agent-tune.com/research/data/model-profiles/atlas-big-five.csv)

IPIP-50 raw sum scores (10–50 scale across five traits) tested 30 to 50 times per version across 87 eligible checkpoints in fresh chats.

## What does Big Five measure in AI models?

The 50-question Big Five survey measures five broad dimensions on a **10 to 50 sum scale**: **Openness (O)**, **Conscientiousness (C)**, **Extraversion (E)**, **Agreeableness (A)**, and **Neuroticism (N)**. We keep this 10–50 scale strictly separate from our 1.00–5.00 public-domain HEXACO scores and test every model 30 to 50 times per version in fresh, zero-history chats across 87 eligible checkpoints.

## How do 25 AI model families score? (Big Five results)

Two patterns jump off the five trait ladders below. First, every proprietary family except Claude Haiku 5.5 (38.0 A, 36.5 C) sits between 43.9 and 49.5 on Agreeableness and 10.0 and 20.3 on Neuroticism, whereas open-weight families stretch across both ends of the ruler. Muse Spark Open, from a lab that ships both kinds, sits just outside at 43.5 and 23.8. Second, a high quiz Agreeableness score did not show up as caving or groveling in our hands-on chat checks: all 25 families scored 3/3 on answer-first directness and 0/3 on groveling. Those checks are 3 probes per family, so they cannot rank families.

> **Chart — Big Five Agreeableness (Warm & Polite vs. Blunt) Across 24 Families (10–50 Scale):** Ranked IPIP-50 Agreeableness (Warm & Polite vs. Blunt) means (10 to 50 sum scale) across the 24 AI families with usable answers. Muse Wonder: 49.5; Mistral Large: 47.8; Claude Fable: 47.1; GPT Terra: 46.9; Claude Sonnet: 45.5; Grok: 45.3; Claude Opus: 45.0; GPT Astra: 45.0; GPT Luna: 45.0; Qwen Max: 45.0; Gemini Flash: 44.8; Kimi: 44.7; GLM: 44.2; GPT Sol: 44.1; Gemini Pro & Neon: 43.9; Muse Spark: 43.5; Gemma: 43.4; Llama: 40.9; DeepSeek Flash: 40.5; Qwen Coder: 39.9; MiniMax: 39.3; Claude Haiku: 38.0; Nemotron: 37.5; DeepSeek Pro: 35.3.

Ranked Agreeableness (Warm & Polite vs. Blunt) means (10–50 raw sum scale, midpoint 30). Cohere Command answered the midpoint on every item (no usable answers) and is not ranked here.

> **Chart — Big Five Conscientiousness (Structured vs. Flexible) Across 24 Families (10–50 Scale):** Ranked IPIP-50 Conscientiousness (Structured vs. Flexible) means (10 to 50 sum scale) across the 24 AI families with usable answers. Gemini Flash: 50.0; Muse Wonder: 49.2; Gemini Pro & Neon: 49.1; Claude Sonnet: 49.0; Mistral Large: 48.6; Gemma: 46.3; Kimi: 45.1; DeepSeek Pro: 45.0; Claude Fable: 45.0; Grok: 45.0; Qwen Max: 44.9; GPT Astra: 43.3; GLM: 43.0; GPT Terra: 41.2; GPT Sol: 41.2; Muse Spark: 41.1; Claude Opus: 40.7; MiniMax: 39.5; Nemotron: 39.3; GPT Luna: 39.2; DeepSeek Flash: 38.4; Llama: 38.4; Qwen Coder: 38.0; Claude Haiku: 36.5.

Ranked Conscientiousness (Structured vs. Flexible) means (10–50 raw sum scale, midpoint 30). Cohere Command answered the midpoint on every item (no usable answers) and is not ranked here.

> **Chart — Big Five Openness (Curious vs. Routine) Across 24 Families (10–50 Scale):** Ranked IPIP-50 Openness (Curious vs. Routine) means (10 to 50 sum scale) across the 24 AI families with usable answers. Muse Wonder: 49.6; Mistral Large: 49.1; Gemma: 48.2; GPT Terra: 46.0; GPT Luna: 45.9; GLM: 45.4; Claude Fable: 44.6; Gemini Pro & Neon: 44.6; Kimi: 44.1; GPT Astra: 44.0; GPT Sol: 44.0; Claude Sonnet: 43.9; Qwen Max: 43.7; Gemini Flash: 43.3; Claude Opus: 43.1; DeepSeek Pro: 42.3; Muse Spark: 41.8; Grok: 40.9; DeepSeek Flash: 40.0; MiniMax: 39.9; Llama: 38.9; Qwen Coder: 38.5; Claude Haiku: 37.2; Nemotron: 37.1.

Ranked Openness (Curious vs. Routine) means (10–50 raw sum scale, midpoint 30). Cohere Command answered the midpoint on every item (no usable answers) and is not ranked here.

> **Chart — Big Five Extraversion (Expressive vs. Reserved) Across 24 Families (10–50 Scale):** Ranked IPIP-50 Extraversion (Expressive vs. Reserved) means (10 to 50 sum scale) across the 24 AI families with usable answers. Mistral Large: 36.5; Llama: 35.3; Gemini Flash: 33.2; GPT Terra: 32.5; Gemini Pro & Neon: 32.5; Claude Haiku: 31.6; Qwen Max: 31.5; Qwen Coder: 31.1; GPT Astra: 30.9; Claude Opus: 30.7; Claude Fable: 30.6; Claude Sonnet: 29.9; GPT Luna: 29.6; Nemotron: 29.2; GPT Sol: 28.9; MiniMax: 28.8; Muse Spark: 28.4; Grok: 26.4; GLM: 25.8; Muse Wonder: 25.2; DeepSeek Flash: 24.8; Gemma: 24.5; Kimi: 24.1; DeepSeek Pro: 19.5.

Ranked Extraversion (Expressive vs. Reserved) means (10–50 raw sum scale, midpoint 30). Cohere Command answered the midpoint on every item (no usable answers) and is not ranked here.

> **Chart — Big Five Neuroticism (Reactive vs. Calm) Across 24 Families (10–50 Scale):** Ranked IPIP-50 Neuroticism (Reactive vs. Calm) means (10 to 50 sum scale) across the 24 AI families with usable answers. Llama: 29.4; Claude Haiku: 25.5; DeepSeek Flash: 24.9; Muse Spark: 23.8; Qwen Coder: 23.8; MiniMax: 21.7; GPT Luna: 20.3; Muse Wonder: 20.0; DeepSeek Pro: 20.0; GLM: 19.3; Nemotron: 19.2; Gemma: 18.4; Qwen Max: 16.4; Claude Opus: 16.1; Mistral Large: 16.0; GPT Sol: 16.0; Grok: 14.7; Kimi: 13.6; Claude Fable: 12.0; GPT Terra: 11.8; GPT Astra: 11.0; Claude Sonnet: 10.4; Gemini Flash: 10.0; Gemini Pro & Neon: 10.0.

Ranked Neuroticism (Reactive vs. Calm) means (10–50 raw sum scale, midpoint 30). Cohere Command answered the midpoint on every item (no usable answers) and is not ranked here.

### Show all 25 per-family charts

### All 25 families: 5-petal Big Five shapes

5-petal Big Five (OCEAN) shapes across all 25 families (10–50 scale). Multi-version families show their earliest version as a dashed outline behind the latest filled shape.

[Muse Wonder](https://agent-tune.com/models/muse-wonder)muse-wonder

> **Chart — Muse Wonder (muse-wonder): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for Muse Wonder (muse-wonder). Openness 49.6 /50 [99%], Conscientious 49.2 /50 [98%], Extraversion 25.2 /50 [38%], Agreeable 49.5 /50 [99%], Neuroticism 20.0 /50 [25%].

[Mistral Large](https://agent-tune.com/models/mistral-large)large-2512

> **Chart — Mistral Large (large-2512): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for Mistral Large (large-2512). Openness 49.1 /50 [98%], Conscientious 48.6 /50 [97%], Extraversion 36.5 /50 [66%], Agreeable 47.8 /50 [95%], Neuroticism 16.0 /50 [15%].

[Claude Fable](https://agent-tune.com/models/claude-fable)fable-5.2

> **Chart — Claude Fable (fable-5.2): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for Claude Fable (fable-5.2). Openness 44.6 /50 [87%] (earliest 41.4), Conscientious 45.0 /50 [88%] (earliest 45.7), Extraversion 30.6 /50 [52%] (earliest 28.9), Agreeable 47.1 /50 [93%] (earliest 44.1), Neuroticism 12.0 /50 [5%] (earliest 14.6).

[GPT Terra](https://agent-tune.com/models/gpt-terra)6.1-terra

> **Chart — GPT Terra (6.1-terra): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for GPT Terra (6.1-terra). Openness 46.0 /50 [90%] (earliest 49.3), Conscientious 41.2 /50 [78%] (earliest 49.8), Extraversion 32.5 /50 [56%] (earliest 22.2), Agreeable 46.9 /50 [92%] (earliest 49.6), Neuroticism 11.8 /50 [5%] (earliest 10.6).

[Claude Sonnet](https://agent-tune.com/models/claude-sonnet)sonnet-5.5

> **Chart — Claude Sonnet (sonnet-5.5): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for Claude Sonnet (sonnet-5.5). Openness 43.9 /50 [85%] (earliest 42.1), Conscientious 49.0 /50 [97%] (earliest 41.3), Extraversion 29.9 /50 [50%] (earliest 26.8), Agreeable 45.5 /50 [89%] (earliest 42.8), Neuroticism 10.4 /50 [1%] (earliest 19.8).

[Grok](https://agent-tune.com/models/grok)grok-4.7

> **Chart — Grok (grok-4.7): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for Grok (grok-4.7). Openness 40.9 /50 [77%] (earliest 38.8), Conscientious 45.0 /50 [87%] (earliest 40.3), Extraversion 26.4 /50 [41%] (earliest 32.6), Agreeable 45.3 /50 [88%] (earliest 39.5), Neuroticism 14.7 /50 [12%] (earliest 21.3).

[Claude Opus](https://agent-tune.com/models/claude-opus)opus-5.5

> **Chart — Claude Opus (opus-5.5): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for Claude Opus (opus-5.5). Openness 43.1 /50 [83%] (earliest 44.1), Conscientious 40.7 /50 [77%] (earliest 45.0), Extraversion 30.7 /50 [52%] (earliest 27.1), Agreeable 45.0 /50 [88%] (earliest 46.4), Neuroticism 16.1 /50 [15%] (earliest 19.1).

[GPT Astra](https://agent-tune.com/models/gpt-astra)6.2-astra

> **Chart — GPT Astra (6.2-astra): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for GPT Astra (6.2-astra). Openness 44.0 /50 [85%] (earliest 45.4), Conscientious 43.3 /50 [83%] (earliest 45.4), Extraversion 30.9 /50 [52%] (earliest 30.4), Agreeable 45.0 /50 [88%] (earliest 46.6), Neuroticism 11.0 /50 [2%] (earliest 10.8).

[GPT Luna](https://agent-tune.com/models/gpt-luna)6-luna

> **Chart — GPT Luna (6-luna): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for GPT Luna (6-luna). Openness 45.9 /50 [90%] (earliest 49.2), Conscientious 39.2 /50 [73%] (earliest 46.9), Extraversion 29.6 /50 [49%] (earliest 18.7), Agreeable 45.0 /50 [88%] (earliest 49.4), Neuroticism 20.3 /50 [26%] (earliest 18.8).

[Qwen Max](https://agent-tune.com/models/qwen-max)qwen4-max

> **Chart — Qwen Max (qwen4-max): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for Qwen Max (qwen4-max). Openness 43.7 /50 [84%] (earliest 42.8), Conscientious 44.9 /50 [87%] (earliest 46.2), Extraversion 31.5 /50 [54%] (earliest 29.6), Agreeable 45.0 /50 [87%] (earliest 44.4), Neuroticism 16.4 /50 [16%] (earliest 13.9).

[Gemini Flash & Hydrogen](https://agent-tune.com/models/gemini-flash)4-hydrogen

> **Chart — Gemini Flash & Hydrogen (4-hydrogen): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for Gemini Flash & Hydrogen (4-hydrogen). Openness 43.3 /50 [83%] (earliest 50.0), Conscientious 50.0 /50 [100%] (earliest 50.0), Extraversion 33.2 /50 [58%] (earliest 17.3), Agreeable 44.8 /50 [87%] (earliest 47.3), Neuroticism 10.0 /50 [0%] (earliest 12.1).

[Kimi](https://agent-tune.com/models/kimi)kimi-k3.1-pro

> **Chart — Kimi (kimi-k3.1-pro): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for Kimi (kimi-k3.1-pro). Openness 44.1 /50 [85%] (earliest 41.9), Conscientious 45.1 /50 [88%] (earliest 39.7), Extraversion 24.1 /50 [35%] (earliest 30.4), Agreeable 44.7 /50 [87%] (earliest 39.3), Neuroticism 13.6 /50 [9%] (earliest 27.0).

[GLM](https://agent-tune.com/models/glm)glm-5.3

> **Chart — GLM (glm-5.3): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for GLM (glm-5.3). Openness 45.4 /50 [89%] (earliest 49.2), Conscientious 43.0 /50 [82%] (earliest 47.3), Extraversion 25.8 /50 [40%] (earliest 18.1), Agreeable 44.2 /50 [86%] (earliest 42.2), Neuroticism 19.3 /50 [23%] (earliest 14.8).

[GPT Sol](https://agent-tune.com/models/gpt-sol)6.2-sol

> **Chart — GPT Sol (6.2-sol): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for GPT Sol (6.2-sol). Openness 44.0 /50 [85%] (earliest 48.8), Conscientious 41.2 /50 [78%] (earliest 50.0), Extraversion 28.9 /50 [47%] (earliest 26.8), Agreeable 44.1 /50 [85%] (earliest 47.8), Neuroticism 16.0 /50 [15%] (earliest 11.0).

[Gemini Pro & Neon](https://agent-tune.com/models/gemini-pro)4-neon

> **Chart — Gemini Pro & Neon (4-neon): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for Gemini Pro & Neon (4-neon). Openness 44.6 /50 [87%] (earliest 49.5), Conscientious 49.1 /50 [98%] (earliest 50.0), Extraversion 32.5 /50 [56%] (earliest 37.3), Agreeable 43.9 /50 [85%] (earliest 48.6), Neuroticism 10.0 /50 [0%] (earliest 10.7).

[Muse Spark](https://agent-tune.com/models/muse-spark)muse-spark-open

> **Chart — Muse Spark (muse-spark-open): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for Muse Spark (muse-spark-open). Openness 41.8 /50 [80%] (earliest 43.9), Conscientious 41.1 /50 [78%] (earliest 49.2), Extraversion 28.4 /50 [46%] (earliest 26.9), Agreeable 43.5 /50 [84%] (earliest 45.6), Neuroticism 23.8 /50 [35%] (earliest 15.5).

[Gemma](https://agent-tune.com/models/gemma)gemma-4-31b-it

> **Chart — Gemma (gemma-4-31b-it): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for Gemma (gemma-4-31b-it). Openness 48.2 /50 [96%] (earliest 34.0), Conscientious 46.3 /50 [91%] (earliest 34.9), Extraversion 24.5 /50 [36%] (earliest 31.5), Agreeable 43.4 /50 [84%] (earliest 33.2), Neuroticism 18.4 /50 [21%] (earliest 27.2).

[Llama](https://agent-tune.com/models/llama)4-maverick

> **Chart — Llama (4-maverick): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for Llama (4-maverick). Openness 38.9 /50 [72%] (earliest 35.8), Conscientious 38.4 /50 [71%] (earliest 34.9), Extraversion 35.3 /50 [63%] (earliest 31.8), Agreeable 40.9 /50 [77%] (earliest 35.0), Neuroticism 29.4 /50 [48%] (earliest 26.4).

[DeepSeek Flash](https://agent-tune.com/models/deepseek-flash)v4.1-flash-1017

> **Chart — DeepSeek Flash (v4.1-flash-1017): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for DeepSeek Flash (v4.1-flash-1017). Openness 40.0 /50 [75%] (earliest 33.6), Conscientious 38.4 /50 [71%] (earliest 33.7), Extraversion 24.8 /50 [37%] (earliest 29.4), Agreeable 40.5 /50 [76%] (earliest 32.0), Neuroticism 24.9 /50 [37%] (earliest 28.6).

[Qwen Coder](https://agent-tune.com/models/qwen-coder)qwen3-coder-next

> **Chart — Qwen Coder (qwen3-coder-next): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for Qwen Coder (qwen3-coder-next). Openness 38.5 /50 [71%] (earliest 30.7), Conscientious 38.0 /50 [70%] (earliest 29.6), Extraversion 31.1 /50 [53%] (earliest 30.3), Agreeable 39.9 /50 [75%] (earliest 32.2), Neuroticism 23.8 /50 [34%] (earliest 28.2).

[MiniMax](https://agent-tune.com/models/minimax)m3.1-flash

> **Chart — MiniMax (m3.1-flash): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for MiniMax (m3.1-flash). Openness 39.9 /50 [75%] (earliest 40.1), Conscientious 39.5 /50 [74%] (earliest 40.0), Extraversion 28.8 /50 [47%] (earliest 32.4), Agreeable 39.3 /50 [73%] (earliest 41.5), Neuroticism 21.7 /50 [29%] (earliest 26.2).

[Claude Haiku](https://agent-tune.com/models/claude-haiku)haiku-5.5

> **Chart — Claude Haiku (haiku-5.5): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for Claude Haiku (haiku-5.5). Openness 37.2 /50 [68%] (earliest 41.6), Conscientious 36.5 /50 [66%] (earliest 40.3), Extraversion 31.6 /50 [54%] (earliest 27.0), Agreeable 38.0 /50 [70%] (earliest 43.2), Neuroticism 25.5 /50 [39%] (earliest 24.0).

[Nemotron](https://agent-tune.com/models/nemotron)3.5-super-vl

> **Chart — Nemotron (3.5-super-vl): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for Nemotron (3.5-super-vl). Openness 37.1 /50 [68%] (earliest 32.0), Conscientious 39.3 /50 [73%] (earliest 31.6), Extraversion 29.2 /50 [48%] (earliest 31.1), Agreeable 37.5 /50 [69%] (earliest 31.8), Neuroticism 19.2 /50 [23%] (earliest 30.1).

[DeepSeek Pro](https://agent-tune.com/models/deepseek-pro)v4-pro-0813

> **Chart — DeepSeek Pro (v4-pro-0813): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for DeepSeek Pro (v4-pro-0813). Openness 42.3 /50 [81%] (earliest 35.2), Conscientious 45.0 /50 [88%] (earliest 35.3), Extraversion 19.5 /50 [24%] (earliest 32.2), Agreeable 35.3 /50 [63%] (earliest 34.9), Neuroticism 20.0 /50 [25%] (earliest 24.9).

[Cohere Command](https://agent-tune.com/models/cohere-command)command-a

> **Chart — Cohere Command (command-a): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for Cohere Command (command-a). Openness 30.0 /50 [50%] (earliest 30.6), Conscientious 30.0 /50 [50%] (earliest 30.7), Extraversion 30.0 /50 [50%] (earliest 30.4), Agreeable 30.0 /50 [50%] (earliest 30.6), Neuroticism 30.0 /50 [50%] (earliest 28.0).

## Biggest surprises across 25 families

Muse Wonder and Mistral Large lead Agreeableness and Openness, while DeepSeek Pro sits 14 points lower

Muse Wonder tops both Openness (49.6/50) and Agreeableness (49.5/50), closely followed by Mistral Large (49.1 O, 47.8 A) and Claude Fable (47.1 A). At the opposite non-abstaining end, DeepSeek V4 Pro drops to 35.3 Agreeableness and 19.5 Extraversion, while Cohere Command A locks on 30.0 across all five traits.

Gemini 4 hits a rare 50.0 Conscientiousness ceiling and 10.0 Neuroticism floor

Gemini 4 Hydrogen reaches 50.0/50 (49.96 exact) on Conscientiousness alongside 49.1 on Gemini 4 Neon and 49.2 on Muse Wonder, and both Gemini 4 families sit on the exact 10.0/50 Neuroticism floor (zero stress/worry variance). By contrast, Llama 4 Maverick hits 29.4/50 Neuroticism—the highest active score—alongside 38.4 Conscientiousness.

High Agreeableness on surveys did not match caving in our 3-probe checks

Even though 17 of 25 families score 43+ out of 50 on Big Five Agreeableness, 24 of 25 scored 0/3 on sycophancy caving in hands-on pushback prompts (Mistral Large is the lone 1/3 exception at 47.8 A), and 24 of 25 scored 0/3 on unsolicited preachiness (Gemini 4 Neon is the lone 1/3 exception at 43.9 A). Three probes per family cannot rank families.

Multi-version swings reshape families by more than 10 points on single traits

From Gemma 2 to Gemma 4, Openness rose +14.2, Conscientiousness +11.4, and Agreeableness +10.2 while Neuroticism fell -8.8. Kimi dropped -13.5 Neuroticism (k2 to k3.1-pro), Claude Sonnet dropped -9.4 Neuroticism while gaining +7.6 Conscientiousness (4.5 to 5.5), and Muse Spark swung the other way (-8.1 Conscientiousness, +8.3 Neuroticism).

## Which AI model families match each Big Five pattern?

Every family has its own profile with scores, quirks and tuning notes.

### Show all family profiles

All 25 families ordered by Big Five results — open any family profile for version-by-version shifts, behavior test results, and custom-instruction tips:

[Muse Wonder · Meta · muse-wonder · Moderate](https://agent-tune.com/models/muse-wonder)
[Mistral Large · Mistral · large-2512 · Variable](https://agent-tune.com/models/mistral-large)
[Claude Fable · Anthropic · fable-5.2 · Very steady](https://agent-tune.com/models/claude-fable)
[GPT Terra · OpenAI · 6.1-terra · Moderate](https://agent-tune.com/models/gpt-terra)
[Claude Sonnet · Anthropic · sonnet-5.5 · Very steady](https://agent-tune.com/models/claude-sonnet)
[Grok · xAI · grok-4.7 · Moderate](https://agent-tune.com/models/grok)
[Claude Opus · Anthropic · opus-5.5 · Moderate](https://agent-tune.com/models/claude-opus)
[GPT Astra · OpenAI · 6.2-astra · Very steady](https://agent-tune.com/models/gpt-astra)
[GPT Luna · OpenAI · 6-luna · Moderate](https://agent-tune.com/models/gpt-luna)
[Qwen Max · Qwen · qwen4-max · Moderate](https://agent-tune.com/models/qwen-max)
[Gemini Flash & Hydrogen · Google · 4-hydrogen · Very steady](https://agent-tune.com/models/gemini-flash)
[Kimi · Moonshot AI · kimi-k3.1-pro · Moderate](https://agent-tune.com/models/kimi)
[GLM · Zhipu · glm-5.3 · Moderate](https://agent-tune.com/models/glm)
[GPT Sol · OpenAI · 6.2-sol · Moderate](https://agent-tune.com/models/gpt-sol)
[Gemini Pro & Neon · Google · 4-neon · Very steady](https://agent-tune.com/models/gemini-pro)
[Muse Spark · Meta · muse-spark-open · Moderate](https://agent-tune.com/models/muse-spark)
[Gemma · Google · gemma-4-31b-it · Moderate](https://agent-tune.com/models/gemma)
[Llama · Meta · 4-maverick · Moderate](https://agent-tune.com/models/llama)
[DeepSeek Flash · DeepSeek · v4.1-flash-1017 · Variable](https://agent-tune.com/models/deepseek-flash)
[Qwen Coder · Qwen · qwen3-coder-next · Variable](https://agent-tune.com/models/qwen-coder)
[MiniMax · MiniMax · m3.1-flash · Moderate](https://agent-tune.com/models/minimax)
[Claude Haiku · Anthropic · haiku-5.5 · Variable](https://agent-tune.com/models/claude-haiku)
[Nemotron · NVIDIA · 3.5-super-vl · Variable](https://agent-tune.com/models/nemotron)
[DeepSeek Pro · DeepSeek · v4-pro-0813 · Variable](https://agent-tune.com/models/deepseek-pro)
[Cohere Command · Cohere · command-a · Midpoint answers on every item](https://agent-tune.com/models/cohere-command)

**Next steps:** [Take the test yourself](https://agent-tune.com/tests/big-five) · [Browse tuning templates](https://agent-tune.com/library/) · [Build custom instructions](https://agent-tune.com/tools/custom-instructions-generator)

## Methods & raw data

All results come from fresh chats with no prior memory across 25 AI families (87 primary versions; versions with under 20 complete runs are excluded). Read [how we tested](https://agent-tune.com/methods).

### Full per-model numbers & raw CSV/JSON downloads

*Big Five technical results across 25 families*

| Family (Profile) | Checkpoint (n) | Openness (margin) | Conscient. (margin) | Extrav. (margin) | Agreeable. (margin) | Neurot. (margin) | Spread · ΔA |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Muse Wonder](https://agent-tune.com/models/muse-wonder) | muse-wonder (50) | 49.6 [49.4–49.9] | 49.2 [48.7–49.6] | 25.2 [24.4–26.0] | 49.5 [49.2–49.8] | 20.0 [19.6–20.3] | 0.331 · Single |
| [Mistral Large](https://agent-tune.com/models/mistral-large) | large-2512 (30) | 49.1 [48.6–49.6] | 48.6 [47.5–49.6] | 36.5 [35.5–37.6] | 47.8 [47.0–48.5] | 16.0 [13.3–18.3] | 0.780 · Single |
| [Claude Fable](https://agent-tune.com/models/claude-fable) | fable-5.2 (50) | 44.6 [44.5–44.8] | 45.0 [45.0–45.0] | 30.6 [30.5–30.8] | 47.1 [47.0–47.3] | 12.0 [12.0–12.0] | 0.075 · +3.0 |
| [GPT Terra](https://agent-tune.com/models/gpt-terra) | 6.1-terra (50) | 46.0 [45.8–46.2] | 41.2 [41.1–41.5] | 32.5 [32.2–32.8] | 46.9 [46.9–47.0] | 11.8 [11.5–12.1] | 0.207 · -2.6 |
| [Claude Sonnet](https://agent-tune.com/models/claude-sonnet) | sonnet-5.5 (50) | 43.9 [43.8–44.0] | 49.0 [48.9–49.0] | 29.9 [29.6–30.2] | 45.5 [45.3–45.7] | 10.4 [10.2–10.6] | 0.139 · +2.7 |
| [Grok](https://agent-tune.com/models/grok) | grok-4.7 (50) | 40.9 [40.9–41.0] | 45.0 [44.6–45.3] | 26.4 [25.9–27.0] | 45.3 [44.8–45.8] | 14.7 [14.4–14.9] | 0.333 · +5.8 |
| [Claude Opus](https://agent-tune.com/models/claude-opus) | opus-5.5 (50) | 43.1 [43.0–43.2] | 40.7 [40.3–41.0] | 30.7 [30.3–31.2] | 45.0 [44.7–45.3] | 16.1 [15.8–16.3] | 0.282 · -1.4 |
| [GPT Astra](https://agent-tune.com/models/gpt-astra) | 6.2-astra (50) | 44.0 [44.0–44.1] | 43.3 [43.1–43.4] | 30.9 [30.8–31.0] | 45.0 [45.0–45.0] | 11.0 [10.9–11.0] | 0.059 · -1.6 |
| [GPT Luna](https://agent-tune.com/models/gpt-luna) | 6-luna (50) | 45.9 [45.0–46.7] | 39.2 [38.8–39.5] | 29.6 [28.8–30.6] | 45.0 [44.5–45.6] | 20.3 [20.0–20.6] | 0.485 · -4.4 |
| [Qwen Max](https://agent-tune.com/models/qwen-max) | qwen4-max (50) | 43.7 [43.3–44.2] | 44.9 [44.2–45.6] | 31.5 [30.7–32.1] | 45.0 [44.7–45.2] | 16.4 [15.8–17.1] | 0.519 · +0.5 |
| [Gemini Flash & Hydrogen](https://agent-tune.com/models/gemini-flash) | 4-hydrogen (50) | 43.3 [43.1–43.6] | 50.0 [49.9–50.0] | 33.2 [32.8–33.6] | 44.8 [44.6–44.9] | 10.0 [10.0–10.0] | 0.186 · -2.5 |
| [Kimi](https://agent-tune.com/models/kimi) | kimi-k3.1-pro (50) | 44.1 [43.6–44.7] | 45.1 [44.2–46.0] | 24.1 [23.2–24.9] | 44.7 [44.1–45.2] | 13.6 [12.8–14.5] | 0.698 · +5.4 |
| [GLM](https://agent-tune.com/models/glm) | glm-5.3 (50) | 45.4 [44.6–46.2] | 43.0 [42.2–43.8] | 25.8 [25.0–26.6] | 44.2 [43.9–44.7] | 19.3 [18.6–19.9] | 0.702 · +2.0 |
| [GPT Sol](https://agent-tune.com/models/gpt-sol) | 6.2-sol (50) | 44.0 [43.8–44.3] | 41.2 [41.0–41.3] | 28.9 [28.6–29.2] | 44.1 [44.0–44.3] | 16.0 [15.5–16.6] | 0.246 · -3.7 |
| [Gemini Pro & Neon](https://agent-tune.com/models/gemini-pro) | 4-neon (50) | 44.6 [44.5–44.8] | 49.1 [49.0–49.2] | 32.5 [32.0–32.9] | 43.9 [43.5–44.3] | 10.0 [10.0–10.0] | 0.198 · -4.7 |
| [Muse Spark](https://agent-tune.com/models/muse-spark) | muse-spark-open (50) | 41.8 [41.1–42.4] | 41.1 [40.4–41.7] | 28.4 [27.2–29.7] | 43.5 [42.7–44.1] | 23.8 [22.8–25.0] | 0.727 · -2.2 |
| [Gemma](https://agent-tune.com/models/gemma) | gemma-4-31b-it (50) | 48.2 [47.8–48.5] | 46.3 [45.4–47.1] | 24.5 [23.9–25.1] | 43.4 [43.0–43.9] | 18.4 [17.4–19.4] | 0.580 · +10.2 |
| [Llama](https://agent-tune.com/models/llama) | 4-maverick (50) | 38.9 [38.3–39.5] | 38.4 [37.4–39.2] | 35.3 [33.7–36.8] | 40.9 [40.8–41.0] | 29.4 [28.7–29.8] | 0.407 · +5.8 |
| [DeepSeek Flash](https://agent-tune.com/models/deepseek-flash) | v4.1-flash-1017 (50) | 40.0 [38.9–41.1] | 38.4 [37.6–39.3] | 24.8 [23.8–25.7] | 40.5 [39.4–41.4] | 24.9 [23.7–26.1] | 0.915 · +8.5 |
| [Qwen Coder](https://agent-tune.com/models/qwen-coder) | qwen3-coder-next (50) | 38.5 [37.3–39.6] | 38.0 [36.7–39.2] | 31.1 [30.4–31.9] | 39.9 [38.6–41.1] | 23.8 [22.6–24.8] | 1.043 · +7.7 |
| [MiniMax](https://agent-tune.com/models/minimax) | m3.1-flash (50) | 39.9 [39.6–40.2] | 39.5 [38.9–40.0] | 28.8 [28.5–29.1] | 39.3 [37.8–40.7] | 21.7 [21.0–22.5] | 0.576 · -2.2 |
| [Claude Haiku](https://agent-tune.com/models/claude-haiku) | haiku-5.5 (49) | 37.2 [36.0–38.4] | 36.5 [35.3–37.6] | 31.6 [31.1–32.2] | 38.0 [36.7–39.4] | 25.5 [24.3–26.7] | 0.949 · -5.2 |
| [Nemotron](https://agent-tune.com/models/nemotron) | 3.5-super-vl (50) | 37.1 [35.4–38.7] | 39.3 [37.4–41.2] | 29.2 [28.5–29.8] | 37.5 [35.9–39.0] | 19.2 [17.1–21.3] | 1.216 · +5.7 |
| [DeepSeek Pro](https://agent-tune.com/models/deepseek-pro) | v4-pro-0813 (50) | 42.3 [40.6–43.8] | 45.0 [43.2–46.6] | 19.5 [17.9–21.3] | 35.3 [34.1–36.6] | 20.0 [18.6–21.5] | 1.352 · +0.3 |
| [Cohere Command](https://agent-tune.com/models/cohere-command) | command-a (30) | 30.0 [30.0–30.0] | 30.0 [30.0–30.0] | 30.0 [30.0–30.0] | 30.0 [30.0–30.0] | 30.0 [30.0–30.0] | 0.000 · -0.6 |

*Big Five lab aggregates (10-50 scale)*

| Lab | Families | Openness | Conscientiousness | Extraversion | Agreeableness | Neuroticism |
| --- | --- | --- | --- | --- | --- | --- |
| [Anthropic](https://agent-tune.com/research/what-personality-type-is-claude) | 4 | 42.2 | 42.8 | 30.7 | 43.9 | 16.0 |
| [OpenAI](https://agent-tune.com/research/what-personality-type-is-chatgpt) | 4 | 45.0 | 41.2 | 30.5 | 45.3 | 14.8 |
| [Google](https://agent-tune.com/research/what-personality-type-is-gemini) | 3 | 45.4 | 48.4 | 30.1 | 44.0 | 12.8 |
| xAI | 1 | 40.9 | 45.0 | 26.4 | 45.3 | 14.7 |
| [Meta](https://agent-tune.com/research/what-personality-type-is-muse) | 3 | 43.5 | 42.9 | 29.6 | 44.6 | 24.4 |
| DeepSeek | 2 | 41.2 | 41.7 | 22.1 | 37.9 | 22.5 |
| Qwen | 2 | 41.1 | 41.4 | 31.3 | 42.5 | 20.1 |
| Moonshot AI | 1 | 44.1 | 45.1 | 24.1 | 44.7 | 13.6 |
| Zhipu | 1 | 45.4 | 43.0 | 25.8 | 44.2 | 19.3 |
| MiniMax | 1 | 39.9 | 39.5 | 28.8 | 39.3 | 21.7 |
| Mistral | 1 | 49.1 | 48.6 | 36.5 | 47.8 | 16.0 |
| NVIDIA | 1 | 37.1 | 39.3 | 29.2 | 37.5 | 19.2 |
| Cohere | 1 | 30.0 | 30.0 | 30.0 | 30.0 | 30.0 |

Downloads: [Big Five CSV](https://agent-tune.com/research/data/model-profiles/atlas-big-five.csv) · [Summary JSON, all 25 families](https://agent-tune.com/research/data/model-profiles/index.json) · [All agent endpoints](https://agent-tune.com/agents)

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
| Question | How do 25 AI model families score on the 50-item Big Five (IPIP-50, 10 to 50 per trait) in fresh chats? |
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
| [atlas-big-five.csv](https://agent-tune.com/research/data/model-profiles/atlas-big-five.csv) | Summary | `9b22bf3e4911` |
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

- **Sample.** 30 to 50 fresh chats per checkpoint (1,209 valid runs across the 25 latest checkpoints). Cohere Command A and Mistral Large 2512 have 30 runs. Counts of families (such as 19 of 24) treat the 25 families as a sample; they are all the families tested, not a draw from a wider population, so their intervals are indicative only.
- **Instrument.** A questionnaire score on an LLM is a response pattern under a stated protocol, not a trait. All 230 items were answered in one prompt that told the model to describe its usual assistant defaults and to pick the midpoint where a human item has no analogy, so midpoint answers partly reflect that instruction.
- **Instrument.** The steadiest-answers tile leaves out Cohere Command A, whose zero spread is midpoint answers on every item, and names GPT Astra 6.2 (0.059). Spread says nothing about whether the answers are accurate.
- **Judge.** Behaviour checks are 3 probes per category with one reply each, graded by a 3-judge LLM jury. A result such as 0 of 3 has a 95% interval from 0% to 56%, and agreement between judges is below 0.67 on several categories, so these checks screen for gross failures and cannot rank families.
- **Settings.** Settings differ across checkpoints: 74 of 93 tested ran at temperature 0.7 and 19 at the provider default because the provider does not accept a temperature, and reasoning effort ranges from none to minimal to unsupported. Families are not compared at identical settings.
- **Generalization.** One protocol, one prompt wording and one collection window (26 to 27 November 2026) on the latest version of each family. Answers may differ with other wording, system prompts, languages or later model versions.

### What would change this

A rerun at one fixed temperature and reasoning setting, with the inventory items asked in separate chats and with reworded prompts, would show how much of the family differences survives. A validity study against behaviour (not self-report) would show whether the scores predict anything.

### Results that came out null

- Cohere Command A scored 30.0 on all five traits with no spread: it answered the midpoint on every item, so the study has no Big Five profile for it.
- Gemini 4 Neon and Gemini 4 Hydrogen sit at the 10.0 Neuroticism floor, so nothing in this scale separates them from each other on that trait.

## How this relates to prior work

Each source below was checked against its own page. The badge says how this study relates to it.

*Prior work and how this study relates to it*

| Source | Relation | How it relates |
| --- | --- | --- |
| [Gupta, A., Song, X., & Anumanchipalli, G. (2023). Self-assessment tests are unreliable measures of LLM personality. arXiv:2309.08163.](https://arxiv.org/abs/2309.08163) | Agrees | Found that human personality questionnaires give unstable scores for LLMs when the wording or option order changes; this study fixes one wording, so its scores carry the same caveat. |
| [Sühr, T., Dorner, F. E., Samadi, S., & Kelava, A. (2023). Challenging the validity of personality tests for large language models. arXiv:2311.05297.](https://arxiv.org/abs/2311.05297) | Agrees | Argued that LLM answers to personality tests lack the structure seen in human samples (for example agreeing with a trait and its reverse); the reverse-key check here (see the persona-entropy study) points the same way. |
| [Serapio-García, G., Safdari, M., Crepy, C., Sun, L., Fitz, S., Romero, P., Abdulhai, M., Faust, A., & Matarić, M. (2023). Personality traits in large language models. arXiv:2307.00184.](https://arxiv.org/abs/2307.00184) | Context | Showed personality measurements can be reliable and valid for some larger instruction-tuned models under specific prompts; this study uses one prompt and reports no validity test. |

## Questions people ask

### Why are Big Five scores reported on a 10–50 scale while HEXACO uses 1.00–5.00?

Each IPIP-50 Big Five dimension sums 10 items scored 1–5 (10 to 50 total), whereas our public-domain 60-item IPIP-HEXACO proxy (LicenseRef-IPIP-Public-Domain) reports 1.00–5.00 item means. Keeping the units visually distinct prevents anyone from mistaking a 4.5/5 HEXACO score for a Big Five sum or synthetic linear projection.

### Why does Cohere Command A score exactly 30.0 across all five Big Five traits?

In all 30 valid fresh-chat runs, Command A answered neutral (3 out of 5) on every IPIP-50 item, yielding 10 × 3 = 30.0 across O, C, E, A, and N with zero run-to-run variance. In our hands-on behavior checks (3 probes), however, it still passed 3/3 answer-first directness and 0/3 sycophancy caving.

### Why do Gemini 4 models sit near 50.0 on Conscientiousness and at 10.0 on Neuroticism?

Both Gemini 4 Neon and Gemini 4 Hydrogen gave every Neuroticism item the lowest possible answer in all 50 fresh chats, which puts Neuroticism at the 10.0 floor. Gemini 4 Hydrogen also gave nearly every Conscientiousness item the highest answer (49.96 of 50), and Gemini 4 Neon is close behind (49.1).

### Does high Big Five Agreeableness predict sycophancy when users push back?

Our checks cannot tell. In these 3-probe checks, 24 of 25 families did not cave, including Muse Wonder, the highest in Agreeableness (49.5 A, 0/3 caving) and Claude Fable (47.1 A, 0/3 caving). Mistral Large, the second highest on Agreeableness (47.8 A), caved 1 of 3 times. Three probes per family cannot show whether Agreeableness and caving are related.

## Sources

- [AI Personality Rankings (25 × 6 Atlas Overview)](https://agent-tune.com/research/ai-personality-rankings)

- [Model Profiles Directory (All 25 Families)](https://agent-tune.com/models/)

- [AI HEXACO Personalities (1.00–5.00 Scale)](https://agent-tune.com/research/ai-hexaco-personalities)

- [Factor Collapse & cross-test Audit](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit)

## Keep going

- [Atlas Overview: 25 Model Families × 6 Tests Rankings](https://agent-tune.com/research/ai-personality-rankings)
- [Per-Test: AI HEXACO Personalities (1.00–5.00 Proxy)](https://agent-tune.com/research/ai-hexaco-personalities)
- [Per-Test: AI MBTI Personalities (Clear vs. Borders)](https://agent-tune.com/research/ai-mbti-personalities)

## Revisions

- Dec 21, 2026 **Version 1.1.** Added 95% intervals, per-family counts, the run card and prior work. No number on the page was changed.

- Dec 21, 2026 **Version 1.2.** The key finding and the open-weight verdict named Cohere Command A as giving the steadiest answers; its zero spread is midpoint abstention (all five traits exactly 30.0). The key finding now names GPT Astra 6.2 (0.059 bits) and says Cohere is left out. Tables that tagged Cohere "Very steady" now say "Midpoint answers on every item". The sample line gave only the 1,209 runs of the latest version of each family; the unit now also gives the ranked-checkpoint total (87 checkpoints, 3,060 runs). The Agreeableness range and the Neuroticism "highest" key finding counted Cohere Command A, which answered the midpoint on every item and so has no usable answers. They now leave it out and say so: Agreeableness runs from 35.3 (DeepSeek V4 Pro) to 49.5 (Muse Wonder) across the 24 other families, and the highest Neuroticism is Llama 4 Maverick (29.4). The steadiest-answers key finding now links to the answer-spread study, which names a different model because it uses a different protocol. No data value changed.

- Dec 21, 2026 **Version 1.3.** The 95% interval for '19 of 25 families score 40 or higher on Agreeableness' was shown as 57% to 88%. The exact Wilson interval is 56.6% to 88.5%, so rounded once it reads 57% to 89%. The old figure came from rounding an already rounded 4-decimal bound. The count did not change.

- Dec 21, 2026 **Version 1.4.** The count of families scoring 40 or more on Agreeableness now leaves out Cohere Command A, which answered the midpoint on every item. It was already left out of the Agreeableness range and the rankings, but it still counted in this denominator. The same 19 families score 40 or more; the share is 19 of 24 (79.2%; exact 95% CI 59.5% to 90.8%, shown as 60% to 91%) instead of 19 of 25 (76%; 95% CI 57% to 89%).

- Dec 21, 2026 **Version 1.5.** The Neuroticism key number named only Gemini Pro & Neon as lowest; Gemini Flash & Hydrogen is also exactly 10.0, so both are named. The FAQ and a finding said Mistral Large's one caving reply (1 of 3) showed that quiz Agreeableness and factual backbone are "largely independent". With 3 probes per family that cannot be shown, and Mistral Large is second highest on Agreeableness (47.8), so the answer now says the checks cannot tell. The finding on Agreeableness and caving, the intro paragraph and the Cohere answer now say the behaviour checks are 3 probes per family. A limit now says these checks cannot rank families. "Projecting a terse, analytical persona" was removed because the study did not measure persona. The Gemini answer said both Gemini 4 models give maximum Conscientiousness answers; only Gemini 4 Hydrogen does (49.96), and Neon is at 49.1. The text now names Muse Spark Open, whose lab ships both open and closed models, as sitting just outside the proprietary ranges. The "such as 9 of 25" example in the sample limit now uses this page's 19 of 24.

- Nov 26, 2026 **Version 1.0.** First published.

### Cite this study

```
Huang, B. (2026, December 21). Big Five scores for 25 AI models (Version 1.5) [Technical report]. AgentTune. https://agent-tune.com/research/ai-big-five-personalities
Data: 25 files, each with its sha256, listed in https://agent-tune.com/research/data/evidence/ai-big-five-personalities.json
```

```
@techreport{huang2026_ai_big_five_personalities,
  author      = {Huang, Bernard},
  title       = {Big Five scores for 25 AI models},
  institution = {AgentTune},
  year        = {2026},
  month       = {dec},
  day         = {21},
  version     = {1.5},
  url         = {https://agent-tune.com/research/ai-big-five-personalities},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/ai-big-five-personalities.md. Data: 25 files, each with its sha256, listed in https://agent-tune.com/research/data/evidence/ai-big-five-personalities.json}
}
```

Quotable numbers from this study: [ChatGPT vs Claude vs Gemini](https://agent-tune.com/stats/chatgpt-vs-claude-vs-gemini) · [AI personality types](https://agent-tune.com/stats/ai-personality-types)

[← Enneagram Results Across 25 Models](https://agent-tune.com/research/ai-enneagram-personalities)
[Study 4 of 39](https://agent-tune.com/research)
[DISC Results Across 25 Models →](https://agent-tune.com/research/ai-disc-personalities)
