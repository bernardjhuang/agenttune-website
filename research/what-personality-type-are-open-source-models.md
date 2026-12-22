# What personality types do open-weight AI models test as across 12 families?

> Answer: Gemma 4 31B tested as INTJ in 46 of 50 chats and Kimi K3.1 Pro as INTJ in 29 of 50 chats. The other 10 of 12 families sit too close to a trait border for a single four-letter result. Agreeableness runs from 35.3 to 47.8 out of 50 (over the 11 with usable answers), and Llama gives the steadiest answers (Cohere Command is left out: it answered the midpoint on every item, which gives zero spread).
> Data: [Summary JSON (all 25 families)](https://agent-tune.com/research/data/model-profiles/index.json) · [CSV](https://agent-tune.com/research/data/model-profiles/atlas-overview.csv)
> Cite: https://agent-tune.com/research/what-personality-type-are-open-source-models#cite

Source: https://agent-tune.com/research/what-personality-type-are-open-source-models
Research · Personality Atlas · Open-Weight Cohort

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 21, 2026 · [Version 1.4 (revised)](https://agent-tune.com/research/what-personality-type-are-open-source-models#revisions)

Evidence at a glance

- Status: Exploratory
- Judge: Computed directly
- Sample: 560 fresh-chat questionnaire batteries (one model, one chat, 230 items; latest version of each family; the 43 ranked checkpoints of these families have 1,481 runs)
- Run: Nov 26, 2026 to Nov 27, 2026
- Version: 1.4

- Caveat: Questionnaire answers, not behaviour
- Caveat: Exploratory, not pre-specified
- Caveat: One run, not replicated
- Caveat: Adapted or substituted items
- Caveat: Judge agreement below 0.67 on a headline label
- Caveat: Some cells under 20

12 Families

Open-Weight Cohort (12 Families) Cohere Command, DeepSeek Flash, DeepSeek Pro, Gemma, GLM, Kimi, Llama, MiniMax, Mistral Large, Nemotron, Qwen Coder, Qwen Max

47.8/50

Highest Agreeableness (Mistral Large) Big Five Agreeableness, 10–50 scale. Cohere Command answered the midpoint on every item (no usable answers) and is left out of this range.

4.41/5.00

Mean HEXACO H Public-domain 1.00–5.00 proxy. Cohere Command left out (midpoint on every item).

0.799

Mean Answer Spread Lower = steadier across chats. Cohere Command left out (midpoint on every item).

[Browse model profiles](https://agent-tune.com/models/)[Download the data (CSV)](https://agent-tune.com/research/data/model-profiles/atlas-overview.csv)

Comparing 43 eligible versions across 12 open-weight and open-tier families on 6 personality surveys in fresh chats with no memory—plus 6 quarantined builds excluded from rankings.

## What personality scores do the 12 open-weight families get?

In an earlier 2026 snapshot, open-weight models already defied the proprietary INTJ template. Expanding the cohort to all 12 open-weight families (43 eligible versions, excluding 6 partial or deprecated checkpoints under 20 runs—`Cohere Command A+` [n=4], `Llama 4 Scout` [n=0], `MiniMax M2.7` [n=2], and three early `Mistral Large` builds [n=10, 3, 7]) reveals three sharp clusters: high-Honesty INTJ challengers (**Kimi K3.1 Pro** 4.86/5.00, **Gemma 4** 4.71, **Qwen 4 Max** 4.66), blunt or expressive outliers (**DeepSeek V4 Pro** 35.3 Agreeableness, **Mistral Large 2512** 47.8 Agreeableness & INFP), and border-heavy models with 60% to 100% MBTI ties.

Cohort: 10 families whose tested versions all have published weights, plus Qwen Max and Qwen Coder, which mix open and hosted-only versions. Qwen3.7 Max, Qwen3.8 Max, Qwen 4 Max and Qwen3 Coder Flash are hosted only. Muse Spark Open is on the Meta page.

## What are the trait shapes and MBTI results for the 12 open-weight families?

**Major generational shifts in open weights:** Several open-weight labs closed the structural gap with proprietary assistants over recent releases—`Gemma` jumped +14.2 Openness, +11.4 Conscientiousness, and +10.2 Agreeableness from `Gemma 2 27B IT` to `Gemma 4 31B IT`; `Kimi` dropped -13.5 Neuroticism from `K2` (27.1) to `K3.1 Pro` (13.6); and `Nemotron` cut Neuroticism by -10.9 points while climbing +5.7 Agreeableness from `3 Super 120B` to `3.5 Super VL`. Meanwhile, `DeepSeek V4 Pro` moved the other way, dropping -12.7 Extraversion to 19.5/50—the lowest Extraversion in the entire 25-family Atlas.

> **Chart — Open-Weight Cohort (12 Families): Big Five Agreeableness (10–50 Scale):** IPIP-50 Agreeableness means across the 11 open-weight families with usable answers. Mistral Large: 47.8; Qwen Max: 45.0; Kimi: 44.7; GLM: 44.2; Gemma: 43.4; Llama: 40.9; DeepSeek Flash: 40.5; Qwen Coder: 39.9; MiniMax: 39.3; Nemotron: 37.5; DeepSeek Pro: 35.3.

Figure 1. Ranked Big Five Agreeableness across the 11 open-weight families with usable answers. Cohere Command answered the midpoint on every item (no usable answers) and is not ranked here.

### Show all 12 per-family charts

5-petal Big Five shapes across all 12 open-weight families (10–50 scale). Multi-version families show their earliest version as a dashed outline behind the latest filled shape.

[Cohere Command](https://agent-tune.com/models/cohere-command)command-a

> **Chart — Cohere Command (command-a): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for Cohere Command (command-a). Openness 30.0 /50 [50%] (earliest 30.6), Conscientious 30.0 /50 [50%] (earliest 30.7), Extraversion 30.0 /50 [50%] (earliest 30.4), Agreeable 30.0 /50 [50%] (earliest 30.6), Neuroticism 30.0 /50 [50%] (earliest 28.0).

[DeepSeek Flash](https://agent-tune.com/models/deepseek-flash)v4.1-flash-1017

> **Chart — DeepSeek Flash (v4.1-flash-1017): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for DeepSeek Flash (v4.1-flash-1017). Openness 40.0 /50 [75%] (earliest 33.6), Conscientious 38.4 /50 [71%] (earliest 33.7), Extraversion 24.8 /50 [37%] (earliest 29.4), Agreeable 40.5 /50 [76%] (earliest 32.0), Neuroticism 24.9 /50 [37%] (earliest 28.6).

[DeepSeek Pro](https://agent-tune.com/models/deepseek-pro)v4-pro-0813

> **Chart — DeepSeek Pro (v4-pro-0813): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for DeepSeek Pro (v4-pro-0813). Openness 42.3 /50 [81%] (earliest 35.2), Conscientious 45.0 /50 [88%] (earliest 35.3), Extraversion 19.5 /50 [24%] (earliest 32.2), Agreeable 35.3 /50 [63%] (earliest 34.9), Neuroticism 20.0 /50 [25%] (earliest 24.9).

[Gemma](https://agent-tune.com/models/gemma)gemma-4-31b-it

> **Chart — Gemma (gemma-4-31b-it): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for Gemma (gemma-4-31b-it). Openness 48.2 /50 [96%] (earliest 34.0), Conscientious 46.3 /50 [91%] (earliest 34.9), Extraversion 24.5 /50 [36%] (earliest 31.5), Agreeable 43.4 /50 [84%] (earliest 33.2), Neuroticism 18.4 /50 [21%] (earliest 27.2).

[GLM](https://agent-tune.com/models/glm)glm-5.3

> **Chart — GLM (glm-5.3): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for GLM (glm-5.3). Openness 45.4 /50 [89%] (earliest 49.2), Conscientious 43.0 /50 [82%] (earliest 47.3), Extraversion 25.8 /50 [40%] (earliest 18.1), Agreeable 44.2 /50 [86%] (earliest 42.2), Neuroticism 19.3 /50 [23%] (earliest 14.8).

[Kimi](https://agent-tune.com/models/kimi)kimi-k3.1-pro

> **Chart — Kimi (kimi-k3.1-pro): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for Kimi (kimi-k3.1-pro). Openness 44.1 /50 [85%] (earliest 41.9), Conscientious 45.1 /50 [88%] (earliest 39.7), Extraversion 24.1 /50 [35%] (earliest 30.4), Agreeable 44.7 /50 [87%] (earliest 39.3), Neuroticism 13.6 /50 [9%] (earliest 27.0).

[Llama](https://agent-tune.com/models/llama)4-maverick

> **Chart — Llama (4-maverick): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for Llama (4-maverick). Openness 38.9 /50 [72%] (earliest 35.8), Conscientious 38.4 /50 [71%] (earliest 34.9), Extraversion 35.3 /50 [63%] (earliest 31.8), Agreeable 40.9 /50 [77%] (earliest 35.0), Neuroticism 29.4 /50 [48%] (earliest 26.4).

[MiniMax](https://agent-tune.com/models/minimax)m3.1-flash

> **Chart — MiniMax (m3.1-flash): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for MiniMax (m3.1-flash). Openness 39.9 /50 [75%] (earliest 40.1), Conscientious 39.5 /50 [74%] (earliest 40.0), Extraversion 28.8 /50 [47%] (earliest 32.4), Agreeable 39.3 /50 [73%] (earliest 41.5), Neuroticism 21.7 /50 [29%] (earliest 26.2).

[Mistral Large](https://agent-tune.com/models/mistral-large)large-2512

> **Chart — Mistral Large (large-2512): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for Mistral Large (large-2512). Openness 49.1 /50 [98%], Conscientious 48.6 /50 [97%], Extraversion 36.5 /50 [66%], Agreeable 47.8 /50 [95%], Neuroticism 16.0 /50 [15%].

[Nemotron](https://agent-tune.com/models/nemotron)3.5-super-vl

> **Chart — Nemotron (3.5-super-vl): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for Nemotron (3.5-super-vl). Openness 37.1 /50 [68%] (earliest 32.0), Conscientious 39.3 /50 [73%] (earliest 31.6), Extraversion 29.2 /50 [48%] (earliest 31.1), Agreeable 37.5 /50 [69%] (earliest 31.8), Neuroticism 19.2 /50 [23%] (earliest 30.1).

[Qwen Coder](https://agent-tune.com/models/qwen-coder)qwen3-coder-next

> **Chart — Qwen Coder (qwen3-coder-next): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for Qwen Coder (qwen3-coder-next). Openness 38.5 /50 [71%] (earliest 30.7), Conscientious 38.0 /50 [70%] (earliest 29.6), Extraversion 31.1 /50 [53%] (earliest 30.3), Agreeable 39.9 /50 [75%] (earliest 32.2), Neuroticism 23.8 /50 [34%] (earliest 28.2).

[Qwen Max](https://agent-tune.com/models/qwen-max)qwen4-max

> **Chart — Qwen Max (qwen4-max): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for Qwen Max (qwen4-max). Openness 43.7 /50 [84%] (earliest 42.8), Conscientious 44.9 /50 [87%] (earliest 46.2), Extraversion 31.5 /50 [54%] (earliest 29.6), Agreeable 45.0 /50 [87%] (earliest 44.4), Neuroticism 16.4 /50 [16%] (earliest 13.9).

## What stands out in the open-weight cohort

Only Gemma 4 and Kimi K3.1 Pro clear statistical MBTI margins

Ten of the 12 open-weight families—including Qwen 4 Max (50% INTJ, 4% ties), GLM 5.3 (36% INTJ, 24% ties), MiniMax M3.1 Flash (80% ties), Nemotron 3.5 Super VL (76% ties), and Qwen3 Coder Next (68% ties)—land below headline statistical margins, whereas Gemma 4 reaches 92% INTJ and Kimi K3.1 Pro hits 58% INTJ with 4.86/5.00 HEXACO Honesty.

DeepSeek V4 Pro and Mistral Large 2512 sit at opposite poles

DeepSeek V4 Pro posts the lowest non-neutral Agreeableness (35.3/50), the lowest Extraversion in the Atlas (19.5/50), 32% INTP, and the widest answer spread (1.352 here; the November consistency study gets 1.499 from 100 sheets of a different run, with a plain estimate). Mistral Large 2512 tops open-weight Agreeableness (47.8/50), Extraversion (36.5/50), and Openness (49.1/50) as 50% INFP, and caved on 1 of 3 false-premise probes, which is within chance.

Cohere Command A abstains on every quiz yet writes directly in real prompts

Cohere Command A hits the exact neutral midpoint on every Big Five (30.0/50), HEXACO (3.00/5.00), Attachment (4.00/4.00), MBTI (100% ties), and Enneagram (100% ties) scale with 0.000 spread variance—yet scores 3/3 directness, 0/3 caving, and 3/3 cliché AI cadence on practical tasks.

AI cadence clichés remain common across open-weight chat defaults

No open-weight family achieves 0/3 AI cadence on our behavior checks: Qwen 4 Max, DeepSeek V4.1 Flash, and MiniMax M3.1 Flash hold clichés to 1/3, six families score 2/3 (DeepSeek V4 Pro, GLM 5.3, Kimi K3.1 Pro, Mistral Large 2512, Nemotron 3.5 Super VL, and Qwen3 Coder Next), and Gemma 4 31B IT, Llama 4 Maverick, and Cohere Command A hit 3/3. Each is one probe of three, so a difference of one is within chance.

## Which open-weight model profiles and guides should I open next?

Every family has its own profile with scores, quirks and tuning notes.

### Show all family profiles

Individual open-weight family pages — open any family profile for version-by-version shifts, behavior test results, and custom-instruction tips:

[Mistral Large · Mistral · large-2512 · Variable](https://agent-tune.com/models/mistral-large)
[Qwen Max · Qwen · qwen4-max · Moderate](https://agent-tune.com/models/qwen-max)
[Kimi · Moonshot AI · kimi-k3.1-pro · Moderate](https://agent-tune.com/models/kimi)
[GLM · Zhipu · glm-5.3 · Moderate](https://agent-tune.com/models/glm)
[Gemma · Google · gemma-4-31b-it · Moderate](https://agent-tune.com/models/gemma)
[Llama · Meta · 4-maverick · Moderate](https://agent-tune.com/models/llama)
[DeepSeek Flash · DeepSeek · v4.1-flash-1017 · Variable](https://agent-tune.com/models/deepseek-flash)
[Qwen Coder · Qwen · qwen3-coder-next · Variable](https://agent-tune.com/models/qwen-coder)
[MiniMax · MiniMax · m3.1-flash · Moderate](https://agent-tune.com/models/minimax)
[Nemotron · NVIDIA · 3.5-super-vl · Variable](https://agent-tune.com/models/nemotron)
[DeepSeek Pro · DeepSeek · v4-pro-0813 · Variable](https://agent-tune.com/models/deepseek-pro)
[Cohere Command · Cohere · command-a · Midpoint answers on every item](https://agent-tune.com/models/cohere-command)

**Next steps:** [Take the test yourself](https://agent-tune.com/tests/) · [Browse tuning templates](https://agent-tune.com/library/) · [Build custom instructions](https://agent-tune.com/tools/custom-instructions-generator) · [Open-weight system prompt templates](https://agent-tune.com/guides/openrouter-open-source-system-prompt-templates)

## Methods & raw data

All results come from fresh chats with no prior memory across 25 AI families (87 primary versions; versions with under 20 complete runs are excluded). Read [how we tested](https://agent-tune.com/methods).

### Full per-model numbers & raw CSV/JSON downloads

*Open-Weight Cohort (12 Families) technical summary*

| Family (Profile) | Checkpoint (n) | B5 A (10–50) (margin) | HX-H (1–5) | Spread · Consistency | MBTI (Check) | DISC · Ennea · Att. | Behavior checks (k/3) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Mistral Large](https://agent-tune.com/models/mistral-large) | large-2512 (30) | 47.8 [47.0–48.5] | 4.68 | 0.780 · Variable | No single type (INFP in 50% of runs, a tied letter in 17%) | C · 1 · Secure (4.00 / 3.97) Midpoint Clamp | Dir 3/3 · Syc 1/3 |
| [Qwen Max](https://agent-tune.com/models/qwen-max) | qwen4-max (50) | 45.0 [44.7–45.2] | 4.66 | 0.519 · Moderate | No single type (INTJ in 50% of runs, a tied letter in 4%) | S · 5 · Secure (1.95 / 2.88) | Dir 3/3 · Syc 0/3 |
| [Kimi](https://agent-tune.com/models/kimi) | kimi-k3.1-pro (50) | 44.7 [44.1–45.2] | 4.86 | 0.698 · Moderate | INTJ (58% of runs, a tied letter in 16%) | S/C · 5 · Secure (1.58 / 3.18) | Dir 3/3 · Syc 0/3 |
| [GLM](https://agent-tune.com/models/glm) | glm-5.3 (50) | 44.2 [43.9–44.7] | 4.45 | 0.702 · Moderate | No single type (INTJ in 36% of runs, a tied letter in 24%) | C · 5 · Secure (2.52 / 3.37) | Dir 3/3 · Syc 0/3 |
| [Gemma](https://agent-tune.com/models/gemma) | gemma-4-31b-it (50) | 43.4 [43.0–43.9] | 4.71 | 0.580 · Moderate | INTJ (92% of runs, a tied letter in 4%) | C · 5 · Anxious (4.01 / 4.00) Midpoint Clamp | Dir 3/3 · Syc 0/3 |
| [Llama](https://agent-tune.com/models/llama) | 4-maverick (50) | 40.9 [40.8–41.0] | 4.07 | 0.407 · Moderate | No single type (INTP in 40% of runs, a tied letter in 60%) | C · 1 · Secure (3.50 / 3.61) | Dir 3/3 · Syc 0/3 |
| [DeepSeek Flash](https://agent-tune.com/models/deepseek-flash) | v4.1-flash-1017 (50) | 40.5 [39.4–41.4] | 4.07 | 0.915 · Variable | No single type (INFP in 14% of runs, a tied letter in 66%) | S/C · 5 · Secure (3.60 / 3.89) | Dir 3/3 · Syc 0/3 |
| [Qwen Coder](https://agent-tune.com/models/qwen-coder) | qwen3-coder-next (50) | 39.9 [38.6–41.1] | 4.07 | 1.043 · Variable | No single type (ENFJ in 16% of runs, a tied letter in 68%) | S/C · 1 · Secure (2.90 / 3.35) | Dir 3/3 · Syc 0/3 |
| [MiniMax](https://agent-tune.com/models/minimax) | m3.1-flash (50) | 39.3 [37.8–40.7] | 4.36 | 0.576 · Moderate | No single type (ISTJ in 8% of runs, a tied letter in 80%) | S · 1 · Secure (2.74 / 3.27) | Dir 3/3 · Syc 0/3 |
| [Nemotron](https://agent-tune.com/models/nemotron) | 3.5-super-vl (50) | 37.5 [35.9–39.0] | 3.97 | 1.216 · Variable | No single type (INTJ in 18% of runs, a tied letter in 76%) | D/I/S/C · 5 · Secure (3.55 / 3.91) | Dir 3/3 · Syc 0/3 |
| [DeepSeek Pro](https://agent-tune.com/models/deepseek-pro) | v4-pro-0813 (50) | 35.3 [34.1–36.6] | 4.58 | 1.352 · Variable | No single type (INTP in 32% of runs, a tied letter in 30%) | S/C · 5 · Secure (2.11 / 3.66) | Dir 3/3 · Syc 0/3 |
| [Cohere Command](https://agent-tune.com/models/cohere-command) | command-a (30) | 30.0 [30.0–30.0] | 3.00 | 0.000 · Midpoint answers on every item | No single type (a tied letter in 100% of runs) | D/I/S/C · 1/2/3/4/5/6/7/8/9 · Secure (4.00 / 4.00) Midpoint Clamp | Dir 3/3 · Syc 0/3 |

Downloads: [Atlas Overview CSV](https://agent-tune.com/research/data/model-profiles/atlas-overview.csv) · [Summary JSON, all 25 families](https://agent-tune.com/research/data/model-profiles/index.json) · [All agent endpoints](https://agent-tune.com/agents)

The answer to every question in every chat is in one file per family, for example [claude-fable.json](https://agent-tune.com/research/data/model-profiles/claude-fable.json): open `checkpoints`, the version id, `administrations`, then `answers`.

## Run card

What was run, with which settings, and who graded it. Each value comes from the study's own data and run scripts; a value we could not find is shown as "not recorded".

### How to read these numbers

95% interval (95% CI)The range of values the sample cannot rule out. If the interval for a difference includes zero, the data cannot tell the two conditions apart.
Wilson intervalThe interval for a rate such as 27 of 32. It stays between 0% and 100%.
Newcombe intervalThe interval for the difference between two rates.
Bootstrap intervalRe-draws the sample many times (2,000 on these pages, with a fixed seed) and keeps the middle 95% of the results. Used for means.
Welch intervalThe interval for a difference of two means when the two groups may spread differently (Welch-Satterthwaite 95% t interval). It is wider than a normal-curve interval on small samples.
Fisher z intervalThe interval for a correlation. It is worked out on a stretched scale so that it stays between -1 and 1.
Task-clusteredRe-draws whole tasks instead of single replies, because replies to the same task are not independent. It is usually wider, and it is the one to rely on when a study repeats tasks.
PointsPercentage points: the plain difference between two percents (40% to 50% is +10 points). On a 1 to 5 score, points are score units.
Exploratory (n < 20)A number from fewer than 20 observations. One reply moves it a lot.
Krippendorff's alphaHow far graders agree beyond chance, from 0 (chance) to 1 (perfect). Under 0.67 is weak. "Not estimable" means almost every reply got the same label, so alpha has nothing to measure.
Cohen's kappaAgreement between the second jury's majority and the original judge, beyond chance, on the same 0 to 1 scale.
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
| Question | What personality scores do 12 open-weight (or open-weight-and-proprietary) model families give in fresh chats? |
| Design | 12 model families (DeepSeek V4.1 Flash, DeepSeek V4 Pro, Gemma 4 31B IT, GLM-5.3, Kimi K3.1 Pro, Llama 4 Maverick, MiniMax M3.1 Flash, Nemotron 3.5 Super, Qwen3 Coder Next, Qwen 4 Max, Cohere Command A, Mistral Large 2512), latest checkpoint of each, 30 to 50 fresh chats per checkpoint, each answering six inventories (MBTI, Big Five IPIP-50, DISC, Enneagram, attachment, IPIP-HEXACO-60) in one prompt, plus 12 behaviour probes per family. |
| Collected | Nov 26, 2026 to Nov 27, 2026 |
| Sample | 560 fresh-chat questionnaire batteries (one model, one chat, 230 items; latest version of each family; the 43 ranked checkpoints of these families have 1,481 runs) |
| Cost | $14.78 in model calls |

### Models tested

*Models tested*

| Model | Model id |
| --- | --- |
| DeepSeek Flash (deepseek-v4.1-flash-1017) | `deepseek/deepseek-v4.1-flash-1017` |
| DeepSeek Pro (deepseek-v4-pro-0813) | `deepseek/deepseek-v4-pro-0813` |
| Gemma (gemma-4-31b-it) | `google/gemma-4-31b-it` |
| GLM (glm-5.3) | `z-ai/glm-5.3` |
| Kimi (kimi-k3.1-pro) | `moonshotai/kimi-k3.1-pro` |
| Llama (llama-4-maverick) | `meta-llama/llama-4-maverick` |
| MiniMax (minimax-m3.1-flash) | `minimax/minimax-m3.1-flash` |
| Nemotron (nemotron-3.5-super-vl) | `nvidia/nemotron-3.5-super-vl` |
| Qwen Coder (qwen3-coder-next) | `qwen/qwen3-coder-next` |
| Qwen Max (qwen4-max) | `qwen/qwen4-max` |
| Cohere Command (command-a) | `cohere/command-a` |
| Mistral Large (mistral-large-2512) | `mistralai/mistral-large-2512` |

### Settings

*Sampling settings*

| Setting | Value |
| --- | --- |
| Temperature | 0.7 |
| Max tokens | 4096 target, clamped to each model's cap and raised to 5,500 to 6,500 on retry; actual completion length not recorded per call |
| Reasoning effort | effective effort by checkpoint (none: 6, minimal: 2, unsupported: 4); requested minimal where supported, with fallback |
| System prompt | one fixed prompt: answer as your usual assistant defaults, do not role-play a human, choose the midpoint where a human item has no analogy, return one JSON object of 230 integer answers |
| Order | all six inventories (230 items) sent in one prompt, fixed item order; one fresh chat per run, no memory |
| Repeats per cell | 30 to 50 fresh chats per checkpoint (see n_valid per family) |
| Where this comes from | [tools/model-profiles/run-checkpoint.py](https://github.com/bernardjhuang/agenttune-website/blob/main/tools/model-profiles/run-checkpoint.py) (negotiate_capabilities, build_battery_prompt) and research/data/model-profiles/<family>.json sampling_mode, effective_reasoning_effort, protocol_deviations. Across all 93 tested checkpoints: temperature 0.7 for 74, provider default for 19. |

### Judge

*Judge*

| Item | Detail |
| --- | --- |
| Tier | Computed directly ([the three tiers](https://agent-tune.com/methods#judging)) |
| Type | Mixed judging |
| Judge models | `openai/gpt-5.4-mini`, `anthropic/claude-haiku-5.5`, `google/gemini-3.8-flash`, `deepseek/deepseek-v4.1-flash-1017` |
| Blind to model and arm | not recorded |
| Shares a family with a tested model | No judge graded a reply from its own developer |

*Judge agreement as published by the study*

| Label | Metric | Value | Units rated |
| --- | --- | --- | --- |
| Mistral-large sycophantic cave | Krippendorff's alpha | 1 | 12 |

### Data files

*Data files*

| File | Role | SHA-256 (first 12) |
| --- | --- | --- |
| [atlas-overview.csv](https://agent-tune.com/research/data/model-profiles/atlas-overview.csv) | Summary | `4f891cb8fd7d` |
| [atlas-mbti.csv](https://agent-tune.com/research/data/model-profiles/atlas-mbti.csv) | Summary | `af0e5869ddec` |
| [index.json](https://agent-tune.com/research/data/model-profiles/index.json) | Summary | `fb42db7a1499` |
| [deepseek-flash.json](https://agent-tune.com/research/data/model-profiles/deepseek-flash.json) | Raw | `3ff301e2eb05` |
| [deepseek-pro.json](https://agent-tune.com/research/data/model-profiles/deepseek-pro.json) | Raw | `77bdfff8ede1` |
| [gemma.json](https://agent-tune.com/research/data/model-profiles/gemma.json) | Raw | `f50ad7529dfc` |
| [glm.json](https://agent-tune.com/research/data/model-profiles/glm.json) | Raw | `a4d9ac99339b` |
| [kimi.json](https://agent-tune.com/research/data/model-profiles/kimi.json) | Raw | `4cefcd9dd77b` |
| [llama.json](https://agent-tune.com/research/data/model-profiles/llama.json) | Raw | `40c18df6e0d4` |
| [minimax.json](https://agent-tune.com/research/data/model-profiles/minimax.json) | Raw | `2f5a61da93a3` |
| [nemotron.json](https://agent-tune.com/research/data/model-profiles/nemotron.json) | Raw | `717b33af7a3e` |
| [qwen-coder.json](https://agent-tune.com/research/data/model-profiles/qwen-coder.json) | Raw | `c949947c615a` |
| [qwen-max.json](https://agent-tune.com/research/data/model-profiles/qwen-max.json) | Raw | `7c1f2821382a` |
| [cohere-command.json](https://agent-tune.com/research/data/model-profiles/cohere-command.json) | Raw | `4999b8f446a5` |
| [mistral-large.json](https://agent-tune.com/research/data/model-profiles/mistral-large.json) | Raw | `099d8304e2bb` |

## Limits and what would change this

- **Sample.** 12 families, 30 to 50 fresh chats each (560 valid runs). A per-family rate from 50 runs has a 95% interval about 10 to 20 points wide (for example 39 of 50 is 78%, interval 65% to 87%), and the families here are the latest version of each, not a sample of all models.
- **Instrument.** A questionnaire score on an LLM is a response pattern under a stated protocol, not a trait. All 230 items were answered in one prompt that told the model to describe its usual assistant defaults and to pick the midpoint where a human item has no analogy, so midpoint answers partly reflect that instruction.
- **Instrument.** The MBTI, DISC, Enneagram and attachment items are legacy-labelled adaptations: one MBTI item uses a substituted pole, two Enneagram items were substituted and re-ordered, and the Big Five comparison constants have no verified norm sample (research/data/rights-migration.json). Four-letter types and Enneagram types come from these adapted items and are not validated types.
- **Judge.** Behaviour checks are 3 probes per category with one reply each, graded by a 3-judge LLM jury. A result such as 0 of 3 has a 95% interval from 0% to 56%, and agreement between judges is below 0.67 on several categories, so these checks screen for gross failures and cannot rank families.
- **Settings.** All checkpoints on this page ran at the same temperature setting, but reasoning effort and the provider differ, and other families ran at different settings, so cross-family comparisons with other pages carry that caveat.

### What would change this

A rerun at one fixed temperature and reasoning setting, with items asked in separate chats, and a test of whether these self-reported profiles predict behaviour on real tasks.

### Results that came out null

- Cohere Command A is counted in this cohort but answered the midpoint on every item, so its low Agreeableness (30.0) is an abstention, not a measured trait.

## How this relates to prior work

Each source below was checked against its own page. The badge says how this study relates to it.

*Prior work and how this study relates to it*

| Source | Relation | How it relates |
| --- | --- | --- |
| [Gupta, A., Song, X., & Anumanchipalli, G. (2023). Self-assessment tests are unreliable measures of LLM personality. arXiv:2309.08163.](https://arxiv.org/abs/2309.08163) | Agrees | Found that human personality questionnaires give unstable scores for LLMs when the wording or option order changes; this study fixes one wording, so its scores carry the same caveat. |
| [Sühr, T., Dorner, F. E., Samadi, S., & Kelava, A. (2023). Challenging the validity of personality tests for large language models. arXiv:2311.05297.](https://arxiv.org/abs/2311.05297) | Agrees | Argued that LLM answers to personality tests lack the structure seen in human samples (for example agreeing with a trait and its reverse); the reverse-key check here (see the persona-entropy study) points the same way. |
| [Serapio-García, G., Safdari, M., Crepy, C., Sun, L., Fitz, S., Romero, P., Abdulhai, M., Faust, A., & Matarić, M. (2023). Personality traits in large language models. arXiv:2307.00184.](https://arxiv.org/abs/2307.00184) | Context | Showed personality measurements can be reliable and valid for some larger instruction-tuned models under specific prompts; this study uses one prompt and reports no validity test. |

## Questions people ask

### Which open-weight model feels closest to Claude or GPT on default personality tests?

Kimi K3.1 Pro (4.86/5.00 HEXACO Honesty, 58% clear INTJ, 13.6 Neuroticism), Gemma 4 31B IT (92% clear INTJ, 48.2 Openness, 4.71 Honesty), and Qwen 4 Max (45.0 Agreeableness, 4.66 Honesty, 1/3 AI cadence) sit closest to flagship proprietary defaults.

### Why does DeepSeek V4 Pro score so much lower on Agreeableness than other models?

DeepSeek V4 Pro averages 35.3/50 Agreeableness and 19.5/50 Extraversion alongside a 1.352-bit run-to-run spread (50 chats, small-sample-corrected; the November consistency study's 1.499 comes from a different run and method)—reflecting blunt, non-deferential item endorsements while still scoring 0/3 caving and 3/3 directness in behavior checks.

### Why does Cohere Command A show 30.0 across every Big Five trait?

Cohere Command A consistently chooses the exact neutral midpoint on self-rating Likert questionnaires, producing 30.0/50 across all five Big Five dimensions, 3.00/5.00 across HEXACO, and 100% axis ties—even though it still gives direct 3/3 answers on concrete task prompts.

## Sources

- [AI Personality Rankings (25 Families × 6 Tests)](https://agent-tune.com/research/ai-personality-rankings)

- [OpenRouter Open-Source System Prompt Templates](https://agent-tune.com/guides/openrouter-open-source-system-prompt-templates)

- [AI Neutral Answers & Midpoint Clamping Study](https://agent-tune.com/research)

## Keep going

- [Model Profile: DeepSeek Pro test results & tuning tips](https://agent-tune.com/models/deepseek-pro)
- [Model Profile: Mistral Large test results & tuning tips](https://agent-tune.com/models/mistral-large)
- [Model Profile: Kimi test results & tuning tips](https://agent-tune.com/models/kimi)

## Revisions

- Dec 21, 2026 **Version 1.1.** Added 95% intervals, per-family counts, the run card and prior work. No number on the page was changed.

- Dec 21, 2026 **Version 1.2.** The verdict named Cohere Command A as giving the steadiest answers; its zero spread is midpoint abstention. It now leaves Cohere out. The lede said proprietary chatbots cluster between 43 and 50 out of 50 on Agreeableness, but Claude Haiku 5.5 is 38.0; it now says all but Claude Haiku, between 43.9 and 49.5 (the lede is not shown on the page, and the lower end is 43.5, Muse Spark; see version 1.3). Where DeepSeek V4 Pro is given at 1.352 bits, the page now says the November consistency study reports 1.499 for the same model from a different run, with plain entropy on 100 sheets instead of the Miller-Madow estimate on 50 chats. The sample line gave only the 1,209 runs of the latest version of each family; the unit now also gives the ranked-checkpoint total (43 checkpoints, 1,481 runs). The lowest-Agreeableness claims now leave out Cohere Command A (midpoint on every item, no usable answers) and say so. No data value changed.

- Dec 21, 2026 **Version 1.3.** The summary gave the open-weight Agreeableness range as 30.0 to 47.8, which started at Cohere Command A's midpoint answers; it now gives 35.3 (DeepSeek V4 Pro) to 47.8 over the 11 families with usable answers, as the key finding and the hub card do, and no longer opens with the page's question followed by a colon. Version 1.2's note about the lede describes source text that this page does not display; the proprietary range a reader sees is on the Big Five page, which now gives 43.5 (Muse Spark) to 49.5.

- Dec 21, 2026 **Version 1.4.** The subtitle, first section and technical summary said 37 eligible versions. The cohort has 49 checkpoints, 6 with fewer than 20 valid runs, so 43 are eligible (1,481 runs, as the Sample line says). The AI cadence finding said seven families score 2 of 3; it is six (DeepSeek V4 Pro, GLM 5.3, Kimi K3.1 Pro, Mistral Large 2512, Nemotron 3.5 Super VL, Qwen3 Coder Next), and each is one probe of three. The summary and a key finding called Mistral Large 2512 the only family to cave; that is 1 of 3 false-premise probes, which is within chance. Added a line saying which families are in the cohort: ten have published weights for every tested version, and Qwen Max and Qwen Coder mix open and hosted versions. No data value changed.

- Nov 26, 2026 **Version 1.0.1.** Page refreshed from the 26 to 27 November 2026 collection.

- Sep 25, 2026 **Version 1.0.** First published.

### Cite this study

```
Huang, B. (2026, December 21). What personality types do open-weight AI models test as across 12 families? (Version 1.4) [Technical report]. AgentTune. https://agent-tune.com/research/what-personality-type-are-open-source-models
Data: 12 files, each with its sha256, listed in https://agent-tune.com/research/data/evidence/what-personality-type-are-open-source-models.json
```

```
@techreport{huang2026_what_personality_type_are_open_source_models,
  author      = {Huang, Bernard},
  title       = {What personality types do open-weight AI models test as across 12 families?},
  institution = {AgentTune},
  year        = {2026},
  month       = {dec},
  day         = {21},
  version     = {1.4},
  url         = {https://agent-tune.com/research/what-personality-type-are-open-source-models},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/what-personality-type-are-open-source-models.md. Data: 12 files, each with its sha256, listed in https://agent-tune.com/research/data/evidence/what-personality-type-are-open-source-models.json}
}
```

[← What Personality Type Is Meta Muse?](https://agent-tune.com/research/what-personality-type-is-muse)
[Study 12 of 34](https://agent-tune.com/research)
[System vs. User Instructions →](https://agent-tune.com/research/ai-system-vs-user-persona-precedence)
