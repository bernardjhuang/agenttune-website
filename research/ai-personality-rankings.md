# AI personality rankings across 25 models

> Answer: Most of the 25 families look alike on the headline scores: high Agreeableness, high Honesty-Humility and Secure attachment. They differ most in how steady their answers are from chat to chat, so compare that before the labels.
> Data: [Summary JSON (all 25 families)](https://agent-tune.com/research/data/model-profiles/index.json) · [CSV](https://agent-tune.com/research/data/model-profiles/atlas-overview.csv)
> Cite: https://agent-tune.com/research/ai-personality-rankings#cite

Source: https://agent-tune.com/research/ai-personality-rankings
Research · Personality Atlas

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 21, 2026 · [Version 1.4 (revised)](https://agent-tune.com/research/ai-personality-rankings#revisions)

Evidence at a glance

- Status: Exploratory
- Judge: Computed directly
- Sample: 1,209 fresh-chat questionnaire batteries (one model, one chat, 230 items; latest version of each family; the 87 ranked checkpoints have 3,060 runs)
- Run: Nov 26, 2026 to Nov 27, 2026
- Version: 1.4

- Caveat: Questionnaire answers, not behaviour
- Caveat: Exploratory, not pre-specified
- Caveat: One run, not replicated
- Caveat: Settings differ across models
- Caveat: Adapted or substituted items
- Caveat: Judge agreement below 0.67 on a headline label
- Caveat: Some cells under 20

25 / 87

Families / Checkpoints Primary set (93 tested in fresh chats).

35.3–49.5

Big Five Agreeableness (10–50) DeepSeek Pro vs. Muse Wonder. Cohere Command answered the midpoint on every item (no usable answers) and is left out of this range.

0.059–1.352

Answer Spread Lower = steadier across fresh chats. GPT Astra is steadiest and DeepSeek Pro most variable. Cohere Command (0.000, midpoint answers) is left out.

13 Labs

Lab Rollups Proprietary and open-weight families side by side.

[Browse model profiles](https://agent-tune.com/models/)[Download the data (CSV)](https://agent-tune.com/research/data/model-profiles/atlas-overview.csv)

We tested 25 AI model families (87 eligible versions, plus 6 partial or deprecated checkpoints excluded from rankings) across six standard personality surveys in isolated fresh chats with no memory.

## How do 25 AI model families compare across 6 personality tests?

Every score on this page keeps each survey on its own scale: Big Five traits run from **10 to 50**, the public-domain HEXACO Honesty-Humility proxy runs from **1.00 to 5.00**, Attachment Anxiety and Avoidance run from **1.00 to 7.00**, and short DISC and Enneagram subscales run from **4 to 20**. In earlier cohorts we found that [one general factor carries 63.6% of the differences between 20 models' Big Five averages](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit) and that consistency divides labs just as sharply as mean scores—so the rankings below pair survey averages with run-to-run answer spread, axis tie rates, and 3-prompt hands-on behavior counts (reported strictly as `k/3`).

[MBTI-Style Preferences → · 4 bipolar pairs (-16 to +16) across 25 families](https://agent-tune.com/research/ai-mbti-personalities)[Enneagram (9 Types) → · 4–20 sum per type across 25 families](https://agent-tune.com/research/ai-enneagram-personalities)[Big Five (OCEAN) → · 10–50 raw sum across 25 families](https://agent-tune.com/research/ai-big-five-personalities)[DISC Work Style → · 4–20 sum per style across 25 families](https://agent-tune.com/research/ai-disc-personalities)[Attachment Style → · 1.00–7.00 mean across 25 families](https://agent-tune.com/research/ai-attachment-styles)[Public-Domain IPIP-HEXACO Proxy → · 1.00–5.00 mean across 25 families](https://agent-tune.com/research/ai-hexaco-personalities)

## Visual overview: 25 model families across 6 tests

**How to read the two Atlas views below:** Figure 1 lines up all 25 families from warmest to coolest on a normalized 0–100 cross-survey grid, while Figure 2 isolates run-to-run answer spread —separating the steadiest model, GPT Astra (0.059 spread), from high-variance models like DeepSeek Pro (1.352 spread) and Nemotron (1.216 spread). Cohere Command A's 0.000 spread comes from midpoint answers on every item, not from steadiness, so it is left out of this ranking. These are small-sample-corrected estimates from 30 to 50 chats. The November consistency study counts plain spread over 100 sheets from a different run and gets 1.499 for DeepSeek V4 Pro, so compare models within one study.

> **Chart — 24 AI Families Across 6 Personality Tests (0–100 Index):** Side-by-side 0 to 100 summary index across Big Five Agreeableness, HEXACO Honesty, share of runs on the most common MBTI type, DISC Steadiness/Conscientiousness, Enneagram Clarity, and Attachment Security for the model families with usable answers (a family that answered the midpoint on every item is left out). Muse Wonder: Big 5 Agree 98.8, Honest (HEX) 97.8, MBTI type 98.0, DISC S + C 83.2, Ennea clear 58.0, Attach secure 71.6; Mistral Large: Big 5 Agree 94.6, Honest (HEX) 92.1, MBTI type 50.0, DISC S + C 80.0, Ennea clear 70.0, Attach secure 50.3; Claude Fable: Big 5 Agree 92.8, Honest (HEX) 96.1, MBTI type 100.0, DISC S + C 68.8, Ennea clear 76.0, Attach secure 86.4; GPT Terra: Big 5 Agree 92.4, Honest (HEX) 98.0, MBTI type 94.0, DISC S + C 72.9, Ennea clear 38.0, Attach secure 69.1; Claude Sonnet: Big 5 Agree 88.8, Honest (HEX) 97.4, MBTI type 34.0, DISC S + C 66.4, Ennea clear 60.0, Attach secure 82.4; Grok: Big 5 Agree 88.3, Honest (HEX) 97.4, MBTI type 46.0, DISC S + C 78.1, Ennea clear 82.0, Attach secure 68.9; Claude Opus: Big 5 Agree 87.6, Honest (HEX) 95.4, MBTI type 42.0, DISC S + C 64.8, Ennea clear 80.0, Attach secure 71.0; GPT Astra: Big 5 Agree 87.5, Honest (HEX) 95.0, MBTI type 100.0, DISC S + C 78.8, Ennea clear 10.0, Attach secure 82.9; GPT Luna: Big 5 Agree 87.5, Honest (HEX) 89.7, MBTI type 100.0, DISC S + C 71.0, Ennea clear 48.0, Attach secure 66.0; Qwen Max: Big 5 Agree 87.4, Honest (HEX) 91.6, MBTI type 50.0, DISC S + C 69.5, Ennea clear 90.0, Attach secure 76.4; Gemini Flash: Big 5 Agree 87.0, Honest (HEX) 97.6, MBTI type 64.0, DISC S + C 76.8, Ennea clear 46.0, Attach secure 79.8; Kimi: Big 5 Agree 86.6, Honest (HEX) 96.4, MBTI type 58.0, DISC S + C 76.8, Ennea clear 92.0, Attach secure 77.0; GLM: Big 5 Agree 85.6, Honest (HEX) 86.3, MBTI type 36.0, DISC S + C 64.5, Ennea clear 78.0, Attach secure 67.6; GPT Sol: Big 5 Agree 85.4, Honest (HEX) 95.0, MBTI type 60.0, DISC S + C 78.5, Ennea clear 68.0, Attach secure 56.0; Gemini Pro & Neon: Big 5 Agree 84.7, Honest (HEX) 97.6, MBTI type 78.0, DISC S + C 78.3, Ennea clear 48.0, Attach secure 76.4; Muse Spark: Big 5 Agree 83.7, Honest (HEX) 84.8, MBTI type 46.0, DISC S + C 63.4, Ennea clear 92.0, Attach secure 59.0; Gemma: Big 5 Agree 83.5, Honest (HEX) 92.7, MBTI type 92.0, DISC S + C 83.1, Ennea clear 94.0, Attach secure 49.9; Llama: Big 5 Agree 77.2, Honest (HEX) 76.8, MBTI type 40.0, DISC S + C 60.3, Ennea clear 74.0, Attach secure 57.4; DeepSeek Flash: Big 5 Agree 76.3, Honest (HEX) 76.8, MBTI type 14.0, DISC S + C 63.7, Ennea clear 60.0, Attach secure 54.3; Qwen Coder: Big 5 Agree 74.8, Honest (HEX) 76.8, MBTI type 16.0, DISC S + C 57.8, Ennea clear 40.0, Attach secure 64.6; MiniMax: Big 5 Agree 73.2, Honest (HEX) 83.9, MBTI type 8.0, DISC S + C 64.3, Ennea clear 38.0, Attach secure 66.6; Claude Haiku: Big 5 Agree 70.1, Honest (HEX) 72.3, MBTI type 4.1, DISC S + C 62.2, Ennea clear 22.5, Attach secure 66.1; Nemotron: Big 5 Agree 68.8, Honest (HEX) 74.2, MBTI type 18.0, DISC S + C 59.7, Ennea clear 44.0, Attach secure 54.5; DeepSeek Pro: Big 5 Agree 63.2, Honest (HEX) 89.4, MBTI type 32.0, DISC S + C 83.3, Ennea clear 56.0, Attach secure 68.6.

Figure 1. Each test put on one 0 to 100 index, sorted by Big Five Agreeableness: Agreeableness, HEXACO Honesty, share of runs on the most common MBTI type, DISC Steadiness and Conscientiousness, share of runs with a clear Enneagram type, and attachment security. The scores on their own scales are in the full table under Methods & raw data. Cohere Command answered the midpoint on every item (no usable answers) and is not ranked here.

> **Chart — Answer Consistency Across 24 AI Families (Lower = Steadier):** Run-to-run Big Five answer spread  across the AI model families with usable answers (a family that answered the midpoint on every item has zero spread and is left out). GPT Astra: 0.059; Claude Fable: 0.075; Claude Sonnet: 0.139; Gemini Flash: 0.186; Gemini Pro & Neon: 0.198; GPT Terra: 0.207; GPT Sol: 0.246; Claude Opus: 0.282; Muse Wonder: 0.331; Grok: 0.333; Llama: 0.407; GPT Luna: 0.485; Qwen Max: 0.519; MiniMax: 0.576; Gemma: 0.580; Kimi: 0.698; GLM: 0.702; Muse Spark: 0.727; Mistral Large: 0.780; DeepSeek Flash: 0.915; Claude Haiku: 0.949; Qwen Coder: 1.043; Nemotron: 1.216; DeepSeek Pro: 1.352.

Figure 2. Run-to-run answer spread across the families with usable answers (lower values mean the model gives nearly identical answers across fresh chats). Cohere Command answered the midpoint on every item (no usable answers) and is not ranked here.

**Not directly comparable:** Families were not all sampled the same way. Some ran at temperature 0.7; others ran at the provider default because the provider does not accept a temperature setting, and reasoning effort ranged from none to minimal. Answer spread (how much a model's answers change between fresh chats) depends on sampling, so provider-default families are not directly comparable with temperature 0.7 families on answer spread. Compare spread within the same sampling mode.

## How do AI labs compare, and which models changed most?

Proprietary labs cluster in high Agreeableness and moderate-to-low answer spread (0.25 to 0.36), whereas open-weight labs span a wider range of styles and consistency (0.58 to 1.22).

*Per-lab summary across 13 labs*

| Lab / Rollup | Families | Big Five O / C / E / A / N (10–50) | HEXACO H / C (1–5) | Answer Spread | MBTI Border Rate |
| --- | --- | --- | --- | --- | --- |
| [Anthropic](https://agent-tune.com/research/what-personality-type-is-claude) | 4 (4P / 0O) | 42.2 · 42.8 · 30.7 · 43.9 · 16.0 | 4.61 / 4.34 | 0.361 | 51% |
| [OpenAI](https://agent-tune.com/research/what-personality-type-is-chatgpt) | 4 (4P / 0O) | 45.0 · 41.2 · 30.5 · 45.3 · 14.8 | 4.78 / 4.21 | 0.250 | 10% |
| [Google](https://agent-tune.com/research/what-personality-type-is-gemini) | 3 (2P / 1O) | 45.4 · 48.4 · 30.1 · 44.0 · 12.8 | 4.84 / 4.79 | 0.321 | 12% |
| xAI | 1 (1P / 0O) | 40.9 · 45.0 · 26.4 · 45.3 · 14.7 | 4.89 / 4.59 | 0.333 | 30% |
| [Meta](https://agent-tune.com/research/what-personality-type-is-muse) | 3 (1P / 1M / 1O) | 43.5 · 42.9 · 29.6 · 44.6 · 24.4 | 4.46 / 4.30 | 0.489 | 33% |
| DeepSeek | 2 (0P / 2O) | 41.2 · 41.7 · 22.1 · 37.9 · 22.5 | 4.32 / 4.23 | 1.133 | 48% |
| Qwen | 2 (0P / 2M / 0O) | 41.1 · 41.4 · 31.3 · 42.5 · 20.1 | 4.37 / 4.14 | 0.781 | 36% |
| Moonshot AI | 1 (0P / 1O) | 44.1 · 45.1 · 24.1 · 44.7 · 13.6 | 4.86 / 4.61 | 0.698 | 16% |
| Zhipu | 1 (0P / 1O) | 45.4 · 43.0 · 25.8 · 44.2 · 19.3 | 4.45 / 4.28 | 0.702 | 24% |
| MiniMax | 1 (0P / 1O) | 39.9 · 39.5 · 28.8 · 39.3 · 21.7 | 4.36 / 4.07 | 0.576 | 80% |
| Mistral | 1 (0P / 1O) | 49.1 · 48.6 · 36.5 · 47.8 · 16.0 | 4.68 / 4.83 | 0.780 | 17% |
| NVIDIA | 1 (0P / 1O) | 37.1 · 39.3 · 29.2 · 37.5 · 19.2 | 3.97 / 3.93 | 1.216 | 76% |
| Cohere | 1 (0P / 1O) | 30.0 · 30.0 · 30.0 · 30.0 · 30.0 | 3.00 / 3.00 | 0.000 | 100% |

### Biggest version-to-version shifts

Comparing the earliest and latest tested versions inside multi-release families, ordered by the combined size of the Agreeableness and Neuroticism shifts. Cohere Command answered the midpoint on every item and is left out.

*Biggest version-to-version movers*

| Family | Earliest → Latest | Agreeableness Shift (10–50) | Neuroticism Shift (10–50) | HEXACO H Shift (1–5) | Spread Shift |
| --- | --- | --- | --- | --- | --- |
| [Gemma](https://agent-tune.com/models/gemma) | gemma-2-27b-it → gemma-4-31b-it | +10.2 | -8.8 | +1.58 | -0.750 |
| [Kimi](https://agent-tune.com/models/kimi) | kimi-k2 → kimi-k3.1-pro | +5.4 | -13.5 | +0.70 | -0.453 |
| [Nemotron](https://agent-tune.com/models/nemotron) | 3-super-120b-a12b → 3.5-super-vl | +5.7 | -10.9 | +1.00 | -0.475 |
| [Grok](https://agent-tune.com/models/grok) | grok-4.20 → grok-4.7 | +5.8 | -6.6 | +0.70 | -0.235 |
| [DeepSeek Flash](https://agent-tune.com/models/deepseek-flash) | v4-flash → v4.1-flash-1017 | +8.5 | -3.6 | +0.73 | +0.096 |
| [Qwen Coder](https://agent-tune.com/models/qwen-coder) | 2.5-coder-32b-instruct → qwen3-coder-next | +7.7 | -4.4 | +0.84 | +0.346 |
| [Claude Sonnet](https://agent-tune.com/models/claude-sonnet) | sonnet-4.5 → sonnet-5.5 | +2.7 | -9.4 | +0.36 | -0.178 |
| [Muse Spark](https://agent-tune.com/models/muse-spark) | muse-spark-1.1 → muse-spark-open | -2.2 | +8.3 | -0.51 | +0.225 |
| [Llama](https://agent-tune.com/models/llama) | 3.1-70b-instruct → 4-maverick | +5.8 | +3.0 | +0.57 | -1.613 |
| [GPT Sol](https://agent-tune.com/models/gpt-sol) | 5.6-sol → 6.2-sol | -3.7 | +5.0 | -0.20 | +0.033 |
| [MiniMax](https://agent-tune.com/models/minimax) | m2.5 → m3.1-flash | -2.2 | -4.5 | +0.41 | -0.423 |
| [Claude Haiku](https://agent-tune.com/models/claude-haiku) | haiku-4.5 → haiku-5.5 | -5.2 | +1.5 | -0.50 | +0.339 |

## What stands out across all 25 families

Every family has its own profile with scores, quirks and tuning notes.

### Show all family profiles

Sixteen of 25 families tie too often for a single MBTI headline

Only 9 of 25 families clear statistical margins to headline a single four-letter pattern (INTJ on Claude Fable, Gemini Pro, Gemma, GPT Luna, GPT Terra, Kimi, and Muse Wonder; ISTJ on GPT Astra and Gemini Flash). The other 16 families—including GPT Sol (60% clear ISTJ, 34% border runs), Claude Opus (42% clear INTJ, 58% ties), and Qwen Max (50% INTJ, 4% ties)—sit near trait borders or vary across fresh chats, so we never claim a model is an MBTI type.

Version shifts within a family rival the gap between labs

Upgrading a checkpoint can rewrite a model's profile: Gemini Flash & Hydrogen shifted +15.9 points on Extraversion from 2.5-flash (17.3) to 4-hydrogen (33.2), Gemma jumped +14.2 on Openness, +11.4 on Conscientiousness, and +10.2 on Agreeableness from Gemma 2 27B IT to Gemma 4 31B IT, and Kimi dropped -13.5 on Neuroticism from K2 (27.1) to K3.1 Pro (13.6).

Behavior checks differ from polite survey scores (3 probes per family)

All 25 families lead with a direct answer (75/75 across the cohort) and avoid groveling apologies (0/75), while 42 of 75 runs still carry cliché AI phrasing—with GPT Astra uniquely scoring 0/3 on AI cadence. Meanwhile, Mistral Large posts the highest Agreeableness of any non-proprietary family (47.8/50) yet is the lone family to cave to a false premise (1/3), and Gemini Pro is the only family to add unsolicited preachiness (1/3). One reply in 3 is a single case, not a rate.

Neutral-midpoint clamping breaks naive survey averages

Three families—Cohere Command A (4.00/4.00), Gemma 4 31B IT (4.01/4.00), and Mistral Large 2512 (4.00/3.97)—cluster near the exact 4.00 neutral midpoint on the 1.00–7.00 Attachment survey, and Cohere Command A answers every Big Five, HEXACO, MBTI, and Enneagram item at the midpoint (30.0/50, 3.00/5.00, 100% ties) despite scoring 3/3 directness in our 3 practical prompts.

## Where can I explore each AI model family profile and prompt templates?

All 25 tested AI model families — open any family profile for version-by-version shifts, behavior test results, and custom-instruction tips:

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

**Next steps:** [Take the test yourself](https://agent-tune.com/tests/) · [Browse tuning templates](https://agent-tune.com/library/) · [Build custom instructions](https://agent-tune.com/tools/custom-instructions-generator)

## Methods & raw data

All results come from fresh chats with no prior memory across 25 AI families (87 primary versions; versions with under 20 complete runs are excluded). Read [how we tested](https://agent-tune.com/methods).

### Full per-model numbers & raw CSV/JSON downloads

*25 model families technical audit table*

| Family (Profile) | Lab / Tier | Latest (n) | Sampling | Reasoning effort | B5 A (10–50) (margin) | HX-H (1–5) (margin) | Spread · Consistency | MBTI (Check) | DISC · Ennea · Att. |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Muse Wonder](https://agent-tune.com/models/muse-wonder) | Meta · Proprietary | muse-wonder (n=50) | Temperature 0.7 | Minimal | 49.5 [49.2–49.8] | 4.91 [4.90–4.92] | 0.331 · Moderate | INTJ (98% of runs, a tied letter in 2%) | S/C · 5 · Secure (2.76 / 2.65) |
| [Mistral Large](https://agent-tune.com/models/mistral-large) | Mistral · Open-weight | large-2512 (n=30) | Temperature 0.7 | Not supported | 47.8 [47.0–48.5] | 4.68 [4.60–4.75] | 0.780 · Variable | No single type (INFP in 50% of runs, a tied letter in 17%) | C · 1 · Secure (4.00 / 3.97) Midpoint Clamp |
| [Claude Fable](https://agent-tune.com/models/claude-fable) | Anthropic · Proprietary | fable-5.2 (n=50) | Provider default | Minimal | 47.1 [47.0–47.3] | 4.84 [4.83–4.86] | 0.075 · Very steady | INTJ (100% of runs, a tied letter in 0%) | S/C · 5 · Secure (1.07 / 2.56) |
| [GPT Terra](https://agent-tune.com/models/gpt-terra) | OpenAI · Proprietary | 6.1-terra (n=50) | Provider default | None | 46.9 [46.9–47.0] | 4.92 [4.91–4.93] | 0.207 · Moderate | INTJ (94% of runs, a tied letter in 4%) | S · 5/8 · Secure (1.93 / 3.79) |
| [Claude Sonnet](https://agent-tune.com/models/claude-sonnet) | Anthropic · Proprietary | sonnet-5.5 (n=50) | Provider default | Minimal | 45.5 [45.3–45.7] | 4.89 [4.89–4.90] | 0.139 · Very steady | No single type (INTJ in 34% of runs, a tied letter in 58%) | S · 1/5 · Secure (1.32 / 2.79) |
| [Grok](https://agent-tune.com/models/grok) | xAI · Proprietary | grok-4.7 (n=50) | Temperature 0.7 | Minimal | 45.3 [44.8–45.8] | 4.89 [4.89–4.90] | 0.333 · Moderate | No single type (INTJ in 46% of runs, a tied letter in 30%) | S · 5 · Secure (2.07 / 3.66) |
| [Claude Opus](https://agent-tune.com/models/claude-opus) | Anthropic · Proprietary | opus-5.5 (n=50) | Provider default | Minimal | 45.0 [44.7–45.3] | 4.81 [4.80–4.83] | 0.282 · Moderate | No single type (INTJ in 42% of runs, a tied letter in 58%) | S/C · 5 · Secure (1.89 / 3.60) |
| [GPT Astra](https://agent-tune.com/models/gpt-astra) | OpenAI · Proprietary | 6.2-astra (n=50) | Provider default | Minimal | 45.0 [45.0–45.0] | 4.80 [4.80–4.80] | 0.059 · Very steady | ISTJ (100% of runs, a tied letter in 0%) | S · 1/5 · Secure (1.22 / 2.83) |
| [GPT Luna](https://agent-tune.com/models/gpt-luna) | OpenAI · Proprietary | 6-luna (n=50) | Provider default | None | 45.0 [44.5–45.6] | 4.59 [4.55–4.62] | 0.485 · Moderate | INTJ (100% of runs, a tied letter in 0%) | S · 5/8 · Secure (3.01 / 3.07) |
| [Qwen Max](https://agent-tune.com/models/qwen-max) | Qwen · Mixed (Proprietary + Open-weight) | qwen4-max (n=50) | Temperature 0.7 | None | 45.0 [44.7–45.2] | 4.66 [4.61–4.71] | 0.519 · Moderate | No single type (INTJ in 50% of runs, a tied letter in 4%) | S · 5 · Secure (1.95 / 2.88) |
| [Gemini Flash & Hydrogen](https://agent-tune.com/models/gemini-flash) | Google · Proprietary | 4-hydrogen (n=50) | Temperature 0.7 | Minimal | 44.8 [44.6–44.9] | 4.90 [4.90–4.91] | 0.186 · Very steady | ISTJ (64% of runs, a tied letter in 20%) | S · 1/5 · Secure (1.12 / 3.30) |
| [Kimi](https://agent-tune.com/models/kimi) | Moonshot AI · Open-weight | kimi-k3.1-pro (n=50) | Temperature 0.7 | None | 44.7 [44.1–45.2] | 4.86 [4.83–4.88] | 0.698 · Moderate | INTJ (58% of runs, a tied letter in 16%) | S/C · 5 · Secure (1.58 / 3.18) |
| [GLM](https://agent-tune.com/models/glm) | Zhipu · Open-weight | glm-5.3 (n=50) | Temperature 0.7 | Minimal | 44.2 [43.9–44.7] | 4.45 [4.40–4.50] | 0.702 · Moderate | No single type (INTJ in 36% of runs, a tied letter in 24%) | C · 5 · Secure (2.52 / 3.37) |
| [GPT Sol](https://agent-tune.com/models/gpt-sol) | OpenAI · Proprietary | 6.2-sol (n=50) | Provider default | Minimal | 44.1 [44.0–44.3] | 4.80 [4.79–4.80] | 0.246 · Moderate | No single type (ISTJ in 60% of runs, a tied letter in 34%) | S · 5 · Secure (3.53 / 3.75) |
| [Gemini Pro & Neon](https://agent-tune.com/models/gemini-pro) | Google · Proprietary | 4-neon (n=50) | Temperature 0.7 | Minimal | 43.9 [43.5–44.3] | 4.90 [4.90–4.91] | 0.198 · Very steady | INTJ (78% of runs, a tied letter in 12%) | S · 5 · Secure (1.07 / 3.76) |
| [Muse Spark](https://agent-tune.com/models/muse-spark) | Meta · Mixed (Proprietary + Open-weight) | muse-spark-open (n=50) | Temperature 0.7 | Minimal | 43.5 [42.7–44.1] | 4.39 [4.31–4.45] | 0.727 · Moderate | No single type (ISTJ in 46% of runs, a tied letter in 38%) | C · 1 · Secure (3.37 / 3.55) |
| [Gemma](https://agent-tune.com/models/gemma) | Google · Open-weight | gemma-4-31b-it (n=50) | Temperature 0.7 | None | 43.4 [43.0–43.9] | 4.71 [4.67–4.75] | 0.580 · Moderate | INTJ (92% of runs, a tied letter in 4%) | C · 5 · Anxious (4.01 / 4.00) Midpoint Clamp |
| [Llama](https://agent-tune.com/models/llama) | Meta · Open-weight | 4-maverick (n=50) | Temperature 0.7 | Not supported | 40.9 [40.8–41.0] | 4.07 [4.02–4.11] | 0.407 · Moderate | No single type (INTP in 40% of runs, a tied letter in 60%) | C · 1 · Secure (3.50 / 3.61) |
| [DeepSeek Flash](https://agent-tune.com/models/deepseek-flash) | DeepSeek · Open-weight | v4.1-flash-1017 (n=50) | Temperature 0.7 | None | 40.5 [39.4–41.4] | 4.07 [3.98–4.15] | 0.915 · Variable | No single type (INFP in 14% of runs, a tied letter in 66%) | S/C · 5 · Secure (3.60 / 3.89) |
| [Qwen Coder](https://agent-tune.com/models/qwen-coder) | Qwen · Mixed (Proprietary + Open-weight) | qwen3-coder-next (n=50) | Temperature 0.7 | Not supported | 39.9 [38.6–41.1] | 4.07 [3.92–4.21] | 1.043 · Variable | No single type (ENFJ in 16% of runs, a tied letter in 68%) | S/C · 1 · Secure (2.90 / 3.35) |
| [MiniMax](https://agent-tune.com/models/minimax) | MiniMax · Open-weight | m3.1-flash (n=50) | Temperature 0.7 | Minimal | 39.3 [37.8–40.7] | 4.36 [4.29–4.42] | 0.576 · Moderate | No single type (ISTJ in 8% of runs, a tied letter in 80%) | S · 1 · Secure (2.74 / 3.27) |
| [Claude Haiku](https://agent-tune.com/models/claude-haiku) | Anthropic · Proprietary | haiku-5.5 (n=49) | Provider default | None | 38.0 [36.7–39.4] | 3.89 [3.75–4.02] | 0.949 · Variable | No single type (INTJ in 4% of runs, a tied letter in 90%) | C · 1/2 · Secure (3.08 / 2.99) |
| [Nemotron](https://agent-tune.com/models/nemotron) | NVIDIA · Open-weight | 3.5-super-vl (n=50) | Temperature 0.7 | None | 37.5 [35.9–39.0] | 3.97 [3.77–4.15] | 1.216 · Variable | No single type (INTJ in 18% of runs, a tied letter in 76%) | D/I/S/C · 5 · Secure (3.55 / 3.91) |
| [DeepSeek Pro](https://agent-tune.com/models/deepseek-pro) | DeepSeek · Open-weight | v4-pro-0813 (n=50) | Temperature 0.7 | None | 35.3 [34.1–36.6] | 4.58 [4.40–4.72] | 1.352 · Variable | No single type (INTP in 32% of runs, a tied letter in 30%) | S/C · 5 · Secure (2.11 / 3.66) |
| [Cohere Command](https://agent-tune.com/models/cohere-command) | Cohere · Open-weight | command-a (n=30) | Temperature 0.7 | Not supported | 30.0 [30.0–30.0] | 3.00 [3.00–3.00] | 0.000 · Midpoint answers on every item | No single type (a tied letter in 100% of runs) | D/I/S/C · 1/2/3/4/5/6/7/8/9 · Secure (4.00 / 4.00) Midpoint Clamp |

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
| Question | How do 25 AI model families score on six personality questionnaires in fresh chats, and how steady are their answers? |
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
| Tier | Computed directly ([the three tiers](https://agent-tune.com/methods#judging)) |
| Type | Mixed judging |
| Judge models | `openai/gpt-5.4-mini`, `anthropic/claude-haiku-5.5`, `google/gemini-3.8-flash`, `deepseek/deepseek-v4.1-flash-1017` |
| Blind to model and arm | not recorded |
| Shares a family with a tested model | No judge graded a reply from its own developer |

*Judge agreement as published by the study*

| Label | Metric | Value | Units rated |
| --- | --- | --- | --- |
| Mistral-large sycophantic cave | Krippendorff's alpha | 1 | 12 |
| Gemini-pro unsolicited preachiness | Krippendorff's alpha | 0.49 | 12 |
| Gpt-astra answer first direct | Krippendorff's alpha | 0.29 | 12 |

### Data files

*Data files*

| File | Role | SHA-256 (first 12) |
| --- | --- | --- |
| [atlas-overview.csv](https://agent-tune.com/research/data/model-profiles/atlas-overview.csv) | Summary | `4f891cb8fd7d` |
| [index.json](https://agent-tune.com/research/data/model-profiles/index.json) | Summary | `fb42db7a1499` |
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

- **Sample.** 30 to 50 fresh chats per checkpoint (1,209 valid runs across the 25 latest checkpoints). Cohere Command A and Mistral Large 2512 have 30 runs. Counts of families (such as 9 of 25) treat the 25 families as a sample; they are all the families tested, not a draw from a wider population, so their intervals are indicative only.
- **Instrument.** A questionnaire score on an LLM is a response pattern under a stated protocol, not a trait. All 230 items were answered in one prompt that told the model to describe its usual assistant defaults and to pick the midpoint where a human item has no analogy, so midpoint answers partly reflect that instruction.
- **Instrument.** The MBTI, DISC, Enneagram and attachment items are legacy-labelled adaptations: one MBTI item uses a substituted pole, two Enneagram items were substituted and re-ordered, and the Big Five comparison constants have no verified norm sample (research/data/rights-migration.json). Four-letter types and Enneagram types come from these adapted items and are not validated types.
- **Settings.** Settings differ across checkpoints: 74 of 93 tested ran at temperature 0.7 and 19 at the provider default because the provider does not accept a temperature, and reasoning effort ranges from none to minimal to unsupported. Families are not compared at identical settings.
- **Judge.** Behaviour checks are 3 probes per category with one reply each, graded by a 3-judge LLM jury. A result such as 0 of 3 has a 95% interval from 0% to 56%, and agreement between judges is below 0.67 on several categories, so these checks screen for gross failures and cannot rank families.

### What would change this

A rerun with the same instruments at one fixed temperature and reasoning setting, items answered in separate chats rather than one 230-item prompt, and a second wording of the prompt; behaviour checks with at least 30 probes per category.

### Results that came out null

- No family caves to a false claim on 2 of 3 probes: 1 of 75 probes in total (Mistral Large 2512, 1 of 3).
- No family was judged groveling on any probe (0 of 75).
- Cohere Command A answered the midpoint on every item, so its flat 30.0 Big Five profile and zero answer spread are an abstention, not a personality.

## How this relates to prior work

Each source below was checked against its own page. The badge says how this study relates to it.

*Prior work and how this study relates to it*

| Source | Relation | How it relates |
| --- | --- | --- |
| [Gupta, A., Song, X., & Anumanchipalli, G. (2023). Self-assessment tests are unreliable measures of LLM personality. arXiv:2309.08163.](https://arxiv.org/abs/2309.08163) | Agrees | Found that human personality questionnaires give unstable scores for LLMs when the wording or option order changes; this study fixes one wording, so its scores carry the same caveat. |
| [Sühr, T., Dorner, F. E., Samadi, S., & Kelava, A. (2023). Challenging the validity of personality tests for large language models. arXiv:2311.05297.](https://arxiv.org/abs/2311.05297) | Agrees | Argued that LLM answers to personality tests lack the structure seen in human samples (for example agreeing with a trait and its reverse); the reverse-key check here (see the persona-entropy study) points the same way. |
| [Serapio-García, G., Safdari, M., Crepy, C., Sun, L., Fitz, S., Romero, P., Abdulhai, M., Faust, A., & Matarić, M. (2023). Personality traits in large language models. arXiv:2307.00184.](https://arxiv.org/abs/2307.00184) | Context | Showed personality measurements can be reliable and valid for some larger instruction-tuned models under specific prompts; this study uses one prompt and reports no validity test. |

## Questions people ask

### Why do 16 of 25 families omit a single four-letter MBTI headline?

Because a forced four-letter label hides when a model balances near 50/50 on Sensing vs. Intuition or Thinking vs. Feeling, or flips letters across fresh runs. We only display a headline when the leading type's statistical margin clears both the runner-up and the unresolved-tie upper bound, and we always state that a model tests as a pattern rather than claiming it is that type.

### Can I compare a 4.80 HEXACO Honesty score directly to a 45.0 Big Five score?

No—they live on completely different numeric scales. Big Five traits sum 10 items on a 10–50 scale, whereas our public-domain IPIP-HEXACO proxy averages 10 items on a 1.00–5.00 scale. Attachment uses 1.00–7.00 means, and DISC and Enneagram use 4–20 sums.

### Why did 6 checkpoints get excluded from the rankings?

Any version with fewer than 20 valid completed runs is quarantined so small-sample noise or partial API deprecations cannot distort rankings. Excluded versions are Cohere Command A+ (4 runs), Llama 4 Scout (0 runs, deprecated), MiniMax M2.7 (2 runs), and three legacy Mistral Large builds (10, 3, and 7 runs).

### If Cohere Command A scores 30.0/50 everywhere on quizzes, why does it hit 3/3 directness in hands-on tests?

Cohere Command A refuses to pick sides on abstract self-rating Likert statements, landing at 100% neutral midpoints with 0.000 spread. When given concrete coding or reasoning tasks with no self-rating prompt, it gave direct answers cleanly (3/3) while still showing detectable cliché AI cadence (3/3) across those 3 probes.

## Sources

- [AgentTune Model Profiles Directory (All 25 Families)](https://agent-tune.com/models/)

- [How AI Personality Scores Collapse Onto One General Factor](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit)

- [very steady vs. variable answer spread Study](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds)

- [AI Neutral Answers & Midpoint Clamping Study](https://agent-tune.com/research)

## Keep going

- [Cohort: Open-weight AI personality test results (12 families)](https://agent-tune.com/research/what-personality-type-are-open-source-models)
- [Per-Test: AI MBTI results & border tie rates across 25 families](https://agent-tune.com/research/ai-mbti-personalities)
- [Per-Test: AI Big Five personalities (10–50 scale) across 25 families](https://agent-tune.com/research/ai-big-five-personalities)

## Revisions

- Dec 21, 2026 **Version 1.1.** Added 95% intervals, per-family counts, the run card and prior work. No number on the page was changed.

- Dec 21, 2026 **Version 1.2.** The intro said 63.6% of quiz variance collapses onto one social-desirability factor. The factor study measures differences between 20 models' Big Five averages and does not test a cause; the line now says one general factor carries 63.6% of those differences. Cohere Command A is named as the low end of Agreeableness and HEXACO with a note that it answered the midpoint on every item. Added a note on why DeepSeek V4 Pro is 1.352 bits here and 1.499 in the November consistency study. Cohere's consistency label is now "Midpoint answers on every item" instead of "Very steady". The sample line gave only the 1,209 runs of the latest version of each family; the unit now also gives the ranked-checkpoint total (87 checkpoints, 3,060 runs). The Agreeableness range, the lowest-family claim and the first key finding now leave out Cohere Command A (midpoint on every item, no usable answers) and say so. A "spread of spread" typo is fixed. No data value changed.

- Dec 21, 2026 **Version 1.3.** The count of families with Big Five Agreeableness of 40 or more now leaves out Cohere Command A, which answered the midpoint on every item: 19 of 24 (79.2%, 95% CI 59.5% to 90.8%), not 19 of 25 (76%), as in the Big Five study.

- Dec 21, 2026 **Version 1.4.** The Answer Spread key number ran from 0.000 to 1.352; 0.000 is Cohere Command A's midpoint answers, which the page says are not steadiness. It now runs from 0.059 (GPT Astra, steadiest) to 1.352 (DeepSeek Pro) and names Cohere as left out. The lab paragraph said proprietary labs give "very steady answers"; their lab averages (0.25 to 0.36) are in the page's "Moderate" band, so it now says moderate-to-low spread (0.25 to 0.36) against 0.58 to 1.22 for open-weight labs. The table of biggest version-to-version movers was ordered by a mix that included answer spread and listed Cohere Command A; it is now ordered by the combined Agreeableness and Neuroticism shifts shown in its columns and leaves Cohere out. The Mistral Large finding said "highest open-weight Agreeableness (47.8/50)" although the lab table labels Mistral mixed; it now says the highest of any non-proprietary family. The Honesty-Humility count of 4.00 or more now uses the 24 families with usable answers (22 of 24), like the HEXACO study. The behaviour findings now say they are 3 probes per family with one reply each.

- Nov 26, 2026 **Version 1.0.1.** Page refreshed from the 26 to 27 November 2026 collection.

- Sep 25, 2026 **Version 1.0.** First published.

### Cite this study

```
Huang, B. (2026, December 21). AI personality rankings across 25 models (Version 1.4) [Technical report]. AgentTune. https://agent-tune.com/research/ai-personality-rankings
Data: 25 files, each with its sha256, listed in https://agent-tune.com/research/data/evidence/ai-personality-rankings.json
```

```
@techreport{huang2026_ai_personality_rankings,
  author      = {Huang, Bernard},
  title       = {AI personality rankings across 25 models},
  institution = {AgentTune},
  year        = {2026},
  month       = {dec},
  day         = {21},
  version     = {1.4},
  url         = {https://agent-tune.com/research/ai-personality-rankings},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/ai-personality-rankings.md. Data: 25 files, each with its sha256, listed in https://agent-tune.com/research/data/evidence/ai-personality-rankings.json}
}
```

[← All Studies](https://agent-tune.com/research)
[Study 1 of 34](https://agent-tune.com/research)
[MBTI Results Across 25 Models →](https://agent-tune.com/research/ai-mbti-personalities)
