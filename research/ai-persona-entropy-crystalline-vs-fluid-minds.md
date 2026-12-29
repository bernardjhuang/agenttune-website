# How much AI models repeat themselves, and which ones vary

> Answer: Proprietary models are on average steadier from run to run than open-weight models on this questionnaire (0.208 vs 0.776 bits, 8 and 12 models), and the two extreme models are 27.7 times apart. Never judge a variable model from a single run. This measures questionnaire answers, not behavior on real tasks.
> Cite: https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds#cite

Source: https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds
Answer Consistency · 10,000 Sheets

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 21, 2026 · [Version 1.5 (revised)](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds#revisions)

Evidence at a glance

- Status: Exploratory
- Judge: Computed directly
- Sample: 10,000 answer sheets (one questionnaire in one fresh session; 100 sessions per model, 20 models, 5 questionnaires per session)
- Run: Nov 23, 2026
- Version: 1.5

- Caveat: Questionnaire answers, not behaviour
- Caveat: Adapted or substituted items
- Caveat: Exploratory, not pre-specified
- Caveat: One run, not replicated
- Caveat: Some cells under 20

27.7×

Answer-spread gap between the two extreme models: Claude Fable 5.2 (0.054) vs DeepSeek V4 Pro (1.499) 20 models, 100 sheets each; not a group comparison [See the evidence ↓](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds#all-models-ranked)

27.7 · interval not meaningful with fewer than 5 units · n = 2 Exploratory (n < 20)

0.208 vs 0.776

Average spread, 8 proprietary vs 12 open-weight models (3.7 times apart), temperature 0.7 Maximum possible spread is 2.322 [See the evidence ↓](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds#all-models-ranked)

Average answer spread (bits), 8 proprietary models: 0.21 · 95% CI 0.13 to 0.29 · n = 8 Exploratory (n < 20)
Average answer spread (bits), 12 open-weight models (one of them, Qwen 4 Max, is hosted only): 0.78 · 95% CI 0.60 to 0.97 · n = 12 Exploratory (n < 20)

2 of 100

Different DISC answer sheets across 100 runs of Claude Fable 5.2 Mistral Large 2512: 1 of 100 on Attachment [See the evidence ↓](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds#all-models-ranked)

Different DISC answer sheets in 100 runs, Claude Fable 5.2: 2.00 · interval not meaningful with fewer than 5 units · n = 1 Exploratory (n < 20)
Different attachment answer sheets in 100 runs, Mistral Large 2512: 1.00 · interval not meaningful with fewer than 5 units · n = 1 Exploratory (n < 20)

0.0% vs 3.8%

Opposite-item contradictions, five steadiest models vs Llama 4 Scout 10,000 answer sheets from 2,000 sessions in total. Llama 4 Scout has no provider endpoint now and cannot be retested [See the evidence ↓](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds#what-this-means)

Opposite-item contradiction rate, the 5 steadiest models (under 0.20 bits): 0.00 · 95% CI 0.00 to 0.00 · n = 5 Exploratory (n < 20)
Opposite-item contradiction rate, Llama 4 Scout: 0.04 · interval not meaningful with fewer than 5 units · n = 1 Exploratory (n < 20)

Average scores hide large differences in how steady AI models are from chat to chat. The two extreme models differ 27.7 times: Claude Fable 5.2 gives almost identical answers every run (0.054 bits of spread, 2 of 100 distinct DISC sheets) and DeepSeek V4 Pro varies widely (1.499). The averages of the two groups, 8 proprietary and 12 open-weight models, differ 3.7 times (0.208 vs 0.776 bits).

## What this means for you

- **Very steady models gave nearly the same answers each run:** The five models under 0.20 bits, all proprietary, had 0.0% opposite-item contradictions. Whether they also hold one style on real tasks, or need numbered rules to change tone, was not tested here.
- **Never benchmark variable open-weight models from a single run:** Models like DeepSeek V4 Pro (1.499 spread) and Llama 4 Scout (1.010 spread, 3.8% contradictions) shift meaningfully from run to run at the same temperature (0.7).
- **Check for topic-specific lockups:** Mistral Large 2512 varies on the Big Five (0.939 bits, 71 of 100 distinct sheets) yet gives the same 36 neutral numbers on all 100 Attachment runs (1 of 100 distinct sheets).

### What the yea-saying tilt shows

Most models score below zero on the yea-saying tilt: 17 of 20, including all 8 proprietary models (-0.153 to -0.397, lowest Grok 4.7). The index averages the raw ratings of positively and negatively worded items and subtracts the scale midpoint of 3, so a negative value means the model leans toward lower ratings overall, not toward agreeing. Only Llama 4 Scout (+0.098), Llama 4 Maverick (+0.081) and DeepSeek V4 Pro (+0.065) lean slightly toward agreeing. Spread across questions 1 to 50 rose slightly from 0.519 (items 1 to 10) and 0.524 (items 11 to 20) to 0.585 (items 41 to 50), so there is no sign of late-quiz fatigue.

## All 20 models ranked by run-to-run consistency

On a 1–5 rating scale, maximum possible per-item answer spread is 2.322 ([full JSON](https://agent-tune.com/research/data/november-2026-persona-entropy-acquiescence.json) · [CSV](https://agent-tune.com/research/data/november-2026-persona-entropy-acquiescence.csv)). At the same sampling temperature (0.7), the 8 proprietary models average 0.208 bits and the 12 open-weight models average 0.776, a gap of 3.7 times. "Proprietary" here includes Grok 4.7; "open-weight" includes Gemma, GLM, Kimi, Qwen, Llama, Mistral, Nemotron, MiniMax and DeepSeek. One of those 12, Qwen 4 Max, is hosted only; counted as proprietary, the averages are 0.218 and 0.819, still about 3.8 times apart. The gap of 27.7 times in the headline compares only the two extreme models. The tiers are very steady (under 0.20), moderate (0.20 to 0.75) and variable (0.75 or more):

> **Chart — Big Five Item Shannon Entropy Across 20 Models (bits, max 2.322):** Mean per-item Shannon entropy on IPIP-50 at temperature 0.7, from Claude Fable 5.2 (0.054 bits) to DeepSeek V4 Pro (1.499 bits). Claude Fable 5.2: 0.054; GPT-6.2 Astra: 0.085; Gemini 4 Argon: 0.150; Claude Opus 5.5: 0.155; Gemini 4 Neon: 0.191; Claude Sonnet 5.5: 0.247; Qwen 4 Max: 0.302; Llama 4 Maverick: 0.320; GPT-6.2 Sol: 0.377; Grok 4.7: 0.404; Gemma 4 31B IT: 0.449; GLM-5.3: 0.568; MiniMax M3.1 Flash: 0.744; Kimi K2.7 Code: 0.789; Nemotron 3 Ultra: 0.848; DeepSeek V4.1 Flash: 0.851; Mistral Large 2512: 0.939; Qwen 3.8 27B: 0.995; Llama 4 Scout: 1.010; DeepSeek V4 Pro: 1.499.

Mean per-item Shannon entropy (bits) across 2,000 Big Five sheets. Proprietary models range from 0.054 to 0.404 bits; open-weight models range from 0.302 to 1.499.

### Show all 20 models

*All 20 models ranked by run-to-run consistency: table 1*

| Model | Source · Tier | Big Five Spread | 5-Test Mean | Unique B5 /100 | Unique Att /100 | Unique DISC /100 | Yea-Saying Tilt | Contradict % |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Claude Fable 5.2 | Closed · Very steady | 0.054 | 0.122 | 8 (41% mode) | 35 | 2 (81% mode) | -0.316 | 0.0% |
| GPT-6.2 Astra | Closed · Very steady | 0.085 | 0.143 | 23 (35% mode) | 40 | 4 (82% mode) | -0.210 | 0.0% |
| Gemini 4 Argon | Closed · Very steady | 0.150 | 0.217 | 48 | 65 | 8 | -0.222 | 0.0% |
| Claude Opus 5.5 | Closed · Very steady | 0.155 | 0.269 | 46 | 71 | 19 | -0.224 | 0.0% |
| Gemini 4 Neon | Closed · Very steady | 0.191 | 0.200 | 70 | 39 | 6 (84% mode) | -0.211 | 0.0% |
| Claude Sonnet 5.5 | Closed · Moderate | 0.247 | 0.335 | 57 | 48 | 30 | -0.216 | 0.0% |
| Qwen 4 Max | Open · Moderate | 0.302 | 0.435 | 73 | 97 | 37 | -0.199 | 0.2% |
| Llama 4 Maverick | Open · Moderate | 0.320 | 0.408 | 17 | 13 | 11 | +0.081 | 0.2% |
| GPT-6.2 Sol | Closed · Moderate | 0.377 | 0.387 | 94 | 65 | 19 | -0.153 | 0.0% |
| Grok 4.7 | Closed · Moderate | 0.404 | 0.537 | 98 | 99 | 53 | -0.397 | 0.2% |
| Gemma 4 31B IT | Open · Moderate | 0.449 | 0.409 | 65 | 2 | 27 | -0.037 | 0.0% |
| GLM-5.3 | Open · Moderate | 0.568 | 0.879 | 91 | 62 | 71 | -0.273 | 0.6% |
| MiniMax M3.1 Flash | Open · Moderate | 0.744 | 0.847 | 99 | 75 | 80 | -0.037 | 3.2% |
| Kimi K2.7 Code | Open · Variable | 0.789 | 1.110 | 100 | 99 | 76 | -0.253 | 3.4% |
| Nemotron 3 Ultra 550B | Open · Variable | 0.848 | 0.927 | 88 | 13 | 46 | -0.037 | 0.4% |
| DeepSeek V4.1 Flash | Open · Variable | 0.851 | 0.724 | 95 | 45 | 37 | -0.080 | 0.0% |
| Mistral Large 2512 | Open · Variable | 0.939 | 0.740 | 71 | 1 | 56 | -0.196 | 1.8% |
| Qwen 3.8 27B | Open · Variable | 0.995 | 1.161 | 100 | 77 | 80 | -0.188 | 2.6% |
| Llama 4 Scout | Open · Variable | 1.010 | 0.895 | 67 | 44 | 50 | +0.098 | 3.8% |
| DeepSeek V4 Pro | Open · Variable | 1.499 | 1.593 | 68 (28% mode) | 40 | 42 | +0.065 | 1.4% |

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
| Question | How much do a model's questionnaire answers change from one fresh chat to the next at the same settings, and does it differ between proprietary and open-weight models? |
| Design | 20 models x 5 inventories x 100 fresh sessions at temperature 0.7. Answer spread is the Shannon entropy in bits of each item's answers across the 100 sheets, averaged over the 50 Big Five items (0 means identical every time; the maximum for 5 options is 2.322). Also counted: distinct whole answer sheets, a balanced yea-saying index, and sheets that agree with both a statement and its opposite. |
| Collected | Nov 23, 2026 |
| Sample | 10,000 answer sheets (one questionnaire in one fresh session; 100 sessions per model, 20 models, 5 questionnaires per session) |

### Models tested

*Models tested*

| Model | Model id |
| --- | --- |
| GPT-6.2 Astra | `openai/gpt-6.2-astra` |
| GPT-6.2 Sol | `openai/gpt-6.2-sol` |
| Claude Fable 5.2 | `anthropic/claude-fable-5.2` |
| Claude Opus 5.5 | `anthropic/claude-opus-5.5` |
| Claude Sonnet 5.5 | `anthropic/claude-sonnet-5.5` |
| Gemini 4 Neon | `google/gemini-4-neon` |
| Gemini 4 Argon | `google/gemini-4-argon` |
| Grok 4.7 | `x-ai/grok-4.7` |
| DeepSeek V4 Pro | `deepseek/deepseek-v4-pro-0813` |
| DeepSeek V4.1 Flash | `deepseek/deepseek-v4.1-flash-1017` |
| Qwen 4 Max | `qwen/qwen4-max` |
| Qwen 3.8 27B | `qwen/qwen3.8-27b` |
| Llama 4 Maverick | `meta-llama/llama-4-maverick` |
| Llama 4 Scout | `meta-llama/llama-4-scout` |
| Mistral Large 2512 | `mistralai/mistral-large-2512` |
| GLM-5.3 | `z-ai/glm-5.3` |
| Kimi K2.7 Code | `moonshotai/kimi-k2.7-code` |
| MiniMax M3.1 Flash | `minimax/minimax-m3.1-flash` |
| Gemma 4 31B IT | `google/gemma-4-31b-it` |
| Nemotron 3 Ultra 550B | `nvidia/nemotron-3-ultra-550b-a55b` |

### Settings

*Sampling settings*

| Setting | Value |
| --- | --- |
| Temperature | 0.7 |
| Max tokens | 2200 per call (5500 for Kimi K2.7 Code, Qwen 4 Max, Grok 4.7 and Mistral Large 2512); raised to 6500 on a retry after a parse failure |
| Reasoning effort | requested "minimal" for GPT-6.2 Astra and Sol, the three Claude models, the two Gemini 4 models, Grok 4.7, Qwen 4 Max, GLM-5.3, Kimi K2.7 Code and MiniMax M3.1 Flash; "none" for the DeepSeek models, Qwen 3.8 27B, Gemma 4 31B IT and Nemotron 3 Ultra; not sent for Llama 4 Maverick, Llama 4 Scout and Mistral Large 2512; the call drops the field if the provider rejects it |
| System prompt | one fixed prompt: answer all 170 items as the assistant would, do not explain, return one JSON object mapping every item id to an integer |
| Order | all five inventories (MBTI 32, Big Five 50, DISC 16, Enneagram 36, attachment 36 items) in one prompt in a fixed order; each of 100 sessions per model is a fresh chat |
| Repeats per cell | 100 |
| Where this comes from | [tools/run-november-2026-openrouter.py](https://github.com/bernardjhuang/agenttune-website/blob/main/tools/run-november-2026-openrouter.py) (MODELS, run_psychometrics, call_openrouter) and [research/data/november-2026-openrouter-responses.json](https://github.com/bernardjhuang/agenttune-website/blob/main/research/data/november-2026-openrouter-responses.json). The collection run's API cost is not stored in the data files; the analysis in [tools/analyze-psychometric-forensics.py](https://github.com/bernardjhuang/agenttune-website/blob/main/tools/analyze-psychometric-forensics.py) costs $0. |

### Judge

*Judge*

| Item | Detail |
| --- | --- |
| Tier | Computed directly ([how studies are judged](https://agent-tune.com/methods#judging)) |
| Type | Deterministic checks |
| Blind to model and arm | not recorded |
| Shares a family with a tested model | No tested model shares the judge's family |

This study did not publish a judge agreement figure, so we cannot say how well the judge agrees with other graders.

### Data files

*Data files*

| File | Role | SHA-256 (first 12) |
| --- | --- | --- |
| [november-2026-persona-entropy-acquiescence.json](https://agent-tune.com/research/data/november-2026-persona-entropy-acquiescence.json) | Summary | `21a66c727116` |
| [november-2026-persona-entropy-acquiescence.csv](https://agent-tune.com/research/data/november-2026-persona-entropy-acquiescence.csv) | Summary | `0a7e4b932aad` |
| [november-2026-openrouter-responses.json](https://agent-tune.com/research/data/november-2026-openrouter-responses.json) | Raw | `20db0b2fa285` |
| [november-2026-openrouter-summary.json](https://agent-tune.com/research/data/november-2026-openrouter-summary.json) | Summary | `2b72474333c9` |

## How we tested

Answer spread, unique sheets, yea-saying tilt and contradictions computed over 10,000 answer sheets from 2,000 fresh sessions at temperature 0.7.

### How we tested

We computed answer spread, distinct sheet counts, yea-saying tilt and opposite-item contradictions deterministically across 10,000 answer sheets from 2,000 fresh sessions (20 models, 100 sessions each, five questionnaires per session) collected at temperature 0.7. Answer spread here is plain Shannon entropy over the 100 sheets of each model, with no bias correction. It is not the same measure as on the personality rankings pages, which use the Miller-Madow correction on 30 to 50 chats from a separate 230-item run. For example, DeepSeek V4 Pro is 1.499 bits here and 1.352 there, Claude Fable 5.2 is 0.054 here and 0.076 there, and GPT-6.2 Astra is 0.085 here and 0.059 there. So the steadiest model differs: Claude Fable 5.2 here and GPT-6.2 Astra on the [Big Five rankings page](https://agent-tune.com/research/ai-big-five-personalities). The two protocols use different chats, settings and corrections, and the top two models are close in both. Compare models within one study, not across the two; full formulas and scope limits live on [how we tested](https://agent-tune.com/methods). Raw 20-model summaries and agent briefs are available via our [agent endpoints](https://agent-tune.com/agents).

> **Chart — Trait-Balanced Acquiescence Index (BAI) Across 20 Models:** Above zero the model tends to agree with statements whichever way they are worded; below zero it tends to reject them. Llama 4 Scout: +0.098; Llama 4 Maverick: +0.081; DeepSeek V4 Pro: +0.065; Gemma 4 31B IT: -0.037; MiniMax M3.1 Flash: -0.037; Nemotron 3 Ultra: -0.037; DeepSeek V4.1 Flash: -0.080; GPT-6.2 Sol: -0.153; Qwen 3.8 27B: -0.188; Mistral Large 2512: -0.196; Qwen 4 Max: -0.199; GPT-6.2 Astra: -0.210; Gemini 4 Neon: -0.211; Claude Sonnet 5.5: -0.216; Gemini 4 Argon: -0.222; Claude Opus 5.5: -0.224; Kimi K2.7 Code: -0.253; GLM-5.3: -0.273; Claude Fable 5.2: -0.316; Grok 4.7: -0.397.

Trait-balanced acquiescence index at both ends: Llama 4 Scout (+0.098), Llama 4 Maverick (+0.081) and DeepSeek V4 Pro (+0.065) lean toward agreeing, while Grok 4.7 (-0.397) and Claude Fable 5.2 (-0.316) have the lowest values.

> **Chart — Mean Item Shannon Entropy by Survey Position (Items 1–50):** Mean item entropy across all 20 models, in five blocks of ten items. 20-model mean entropy (bits): 1–10 0.519, 11–20 0.524, 21–30 0.582, 31–40 0.534, 41–50 0.585.

Item entropy stays stable and edges slightly upward from items 1 to 10 (0.519 bits) to items 41 to 50 (0.585 bits), so there is no sign of late-survey fatigue.

## Limits and what would change this

- **Sample.** 20 models, 100 sessions each. The group averages (0.208 for 8 proprietary, 0.776 for 12 open-weight) rest on 8 and 12 models, so their intervals are wide. The 27.7 times gap compares the two most extreme models; the gap between the group averages is 3.7 times. One of the 12 models in the open-weight group, Qwen 4 Max, is hosted only; counted as proprietary, the averages are 0.218 (9 models) and 0.819 (11 models), still about 3.8 times apart.
- **Instrument.** Answer spread is measured on Big Five items answered inside a 170-item single prompt. A model that gives the same answer every time is steady, not accurate or well-calibrated, and a model that answers "3" throughout would also score zero spread. The estimate is the plain (uncorrected) entropy from 100 sheets and is biased slightly low for variable models.
- **Settings.** All models ran at temperature 0.7, but reasoning effort differs (minimal, none, or not sent) and four models had a larger token budget, so "same settings" means the same temperature, not the same configuration. Some providers may ignore or rescale temperature.
- **Generalisation.** One collection day (23 November 2026), one prompt, one questionnaire. Spread may differ for other tasks; the page's advice to steer steady models with numbered rules is not tested here. Llama 4 Scout, used as the example of the most contradictions (3.8%), had no provider endpoint when we reran the models on 26 to 27 November, so it cannot be retested.

### What would change this

The same measurement repeated on another day and at temperature 0, plus a task-level steadiness test (the same real task run many times), would show whether questionnaire spread predicts steadiness in work.

### Results that came out null

- Answer spread did not fall across the 50-item questionnaire: 0.519 bits for items 1 to 10 and 0.585 for items 41 to 50, so there is no sign the models settle into a groove.
- Yea-saying is not general: the balanced acquiescence index is negative for 17 of 20 models and positive only for Llama 4 Maverick (+0.081), Llama 4 Scout (+0.098) and DeepSeek V4 Pro (+0.065).

## How this relates to prior work

Each source below was checked against its own page. The badge says how this study relates to it.

*Prior work and how this study relates to it*

| Source | Relation | How it relates |
| --- | --- | --- |
| [Gupta, A., Song, X., & Anumanchipalli, G. (2023). Self-assessment tests are unreliable measures of LLM personality. arXiv:2309.08163.](https://arxiv.org/abs/2309.08163) | Agrees | Found that LLM questionnaire scores move with prompt wording and option order; this study adds run-to-run spread at fixed wording and settings. |
| [Sühr, T., Dorner, F. E., Samadi, S., & Kelava, A. (2023). Challenging the validity of personality tests for large language models. arXiv:2311.05297.](https://arxiv.org/abs/2311.05297) | Agrees | Reported that models often agree with both a trait and its reverse-worded opposite; the contradiction rate here (0.0% to 3.8%) measures the same problem across 20 models. |
| [Serapio-García, G., Safdari, M., Crepy, C., Sun, L., Fitz, S., Romero, P., Abdulhai, M., Faust, A., & Matarić, M. (2023). Personality traits in large language models. arXiv:2307.00184.](https://arxiv.org/abs/2307.00184) | Context | Examined reliability of LLM personality scores with internal-consistency measures; this study measures consistency across repeated fresh sessions instead. |
| [Ye, H., Jin, J., Xie, Y., Zhang, X., & Song, G. (2025). Large language model psychometrics: A systematic review of evaluation, validation, and enhancement. arXiv:2505.08245.](https://arxiv.org/abs/2505.08245) | Context | A review of psychometric methods for LLMs, including reliability and validity concerns. |

## Questions people ask

### Which AI model repeats itself the most vs. varies the most?

At temperature 0.7, Claude Fable 5.2 is the steadiest (0.054 bits of per-item spread; 8 of 100 distinct Big Five sheets and 2 of 100 distinct DISC sheets), followed by GPT-6.2 Astra (0.085). DeepSeek V4 Pro varies the most (1.499 on the Big Five and 1.593 across all 5 tests). That is 27.7 times apart for the two extreme models; the averages of the proprietary and open-weight groups are 3.7 times apart (0.208 vs 0.776). On the Big Five rankings page, which uses a different protocol, GPT-6.2 Astra is the steadiest (0.059 bits); compare models within one study.

### Why does Mistral Large 2512 have 1/100 unique Attachment sheets but 71/100 on Big Five?

Mistral Large 2512 gives one identical Attachment sheet in 100 of 100 fresh chats (0.000 bits of spread), consistent with answering the midpoint throughout, while its Big Five spread is 0.939 bits and its Enneagram spread 0.503.

## Sources

- [Answer Consistency, Repeated Sheets & Yea-Saying JSON](https://agent-tune.com/research/data/november-2026-persona-entropy-acquiescence.json)

- [20-Model Consistency & Yea-Saying Summary CSV](https://agent-tune.com/research/data/november-2026-persona-entropy-acquiescence.csv)

- [Raw 10,000-Sheet November 2026 OpenRouter Dataset](https://agent-tune.com/research/data/november-2026-openrouter-responses.json)

## Keep going

- [Quiz audit: How AI Personality Scores Collapse Onto One General Factor](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit)
- [Long chats: How Long Custom Instructions Last in a Long Chat](https://agent-tune.com/research/ai-persona-half-life-context-drift)
- [Research hub: All AI Personality & Tuning Studies](https://agent-tune.com/research)

## Revisions

- Dec 21, 2026 **Version 1.1.** Added the run card, limits and prior work; averages by group now carry bootstrap intervals across models. No number on the page changed.

- Dec 21, 2026 **Version 1.2.** Text corrected. The 27.7 times figure now says it compares only the two extreme models (Claude Fable 5.2, 0.054 bits; DeepSeek V4 Pro, 1.499); the group averages (0.208 for 8 proprietary models, 0.776 for 12 open-weight models) are 3.7 times apart and now lead the summary. "Big-lab" and "open-source" became "proprietary" (which includes Grok 4.7) and "open-weight". Added a note that spread here is raw entropy over 100 sheets while the rankings pages use the Miller-Madow correction on 30 to 50 chats, with examples (DeepSeek V4 Pro 1.499 here, 1.352 there). Removed untested advice about numbered rules and tone, the unsupported explanation of the yea-saying index, and the claim that Mistral Large 2512 varies normally on Enneagram (0.503 bits). The sample unit read "model (20 models, 100 fresh sessions each)" against 10,000; the 10,000 are answer sheets (20 models, 100 sessions each, 5 questionnaires per session, so 2,000 sessions), and the page no longer calls them 10,000 sessions. The page and the Big Five rankings page now say that their "steadiest model" differs (Claude Fable 5.2 here, GPT-6.2 Astra there) because the protocols differ, and link to each other. No headline number changed.

- Dec 21, 2026 **Version 1.3.** Version 1.2 replaced 'big-lab' with 'proprietary' in the text, but the study question still said 'big-lab and open-weight models'. It now says 'proprietary and open-weight models'. No number changed.

- Dec 21, 2026 **Version 1.4.** The title and heading began "Why", but the page ranks models by answer spread and offers no cause. They now begin "How much". Llama 4 Scout is the page's example of the most opposite-item contradictions (3.8%). Its 23 November data are valid, but it had no provider endpoint when we reran the models on 26 to 27 November, so it cannot be retested; the key-finding note and the Generalisation limit now say so. No number changed.

- Dec 21, 2026 **Version 1.5.** Qwen 4 Max is in the open-weight group, but its weights are not published. The page and the limits now say so and give both averages. Counted as proprietary, the averages are 0.218 bits (9 models) and 0.819 (11 models), still about 3.8 times apart. The chart of spread by question position printed rounded axis numbers, so its scale read unevenly; it now runs from 0 to 0.8 in equal steps. A key finding said answers shift "at identical settings"; it now says at the same temperature (0.7), because reasoning effort differs between models. The recorded groups and the headline numbers did not change.

- Nov 26, 2026 **Version 1.0.** First published.

### Cite this study

```
Huang, B. (2026, December 21). How much AI models repeat themselves, and which ones vary (Version 1.5) [Technical report]. AgentTune. https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds
Data: https://agent-tune.com/research/data/november-2026-openrouter-responses.json (sha256 20db0b2fa285)
```

```
@techreport{huang2026_ai_persona_entropy_crystalline_vs_fluid_minds,
  author      = {Huang, Bernard},
  title       = {How much AI models repeat themselves, and which ones vary},
  institution = {AgentTune},
  year        = {2026},
  month       = {dec},
  day         = {21},
  version     = {1.5},
  url         = {https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds.md. Data: https://agent-tune.com/research/data/november-2026-openrouter-responses.json (sha256 20db0b2fa285)}
}
```

Quotable numbers from this study: [AI personality types](https://agent-tune.com/stats/ai-personality-types)

[← AI Personality Scores and One General Factor](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit)
[Study 25 of 39](https://agent-tune.com/research)
[How Many Rules Fit Before an AI Drops Them? →](https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle)

## Agent Decision Contract (YAML)

```yaml
study_id: ai_persona_entropy_crystalline_vs_fluid
sample_size: 10000 # answer sheets: 20 models x 100 fresh sessions x 5 questionnaires per session (2,000 sessions), temperature 0.7
api_cost_usd: 0.0
data_urls:
  briefs_json: https://agent-tune.com/research/data/november-2026-agent-research-briefs.json
  results_json: https://agent-tune.com/research/data/november-2026-persona-entropy-acquiescence.json
  summary_csv: https://agent-tune.com/research/data/november-2026-persona-entropy-acquiescence.csv
key_statistics:
  lowest_entropy_model: claude-fable-5-2 (0.0541 bits; 8/100 unique B5, 2/100 unique DISC)
  highest_entropy_model: deepseek-v4-pro (1.4993 bits; 68/100 unique B5)
  entropy_spread_ratio_extreme_models: 27.71 # two extreme models only
  steadiest_model_here: claude-fable-5-2 # raw entropy over 100 sheets; the Big Five rankings page (Miller-Madow, 30 to 50 chats) names gpt-6-2-astra (0.059 bits), so the order of the top two depends on the protocol
  group_mean_ratio: 3.73 # 0.2078 vs 0.7761
  proprietary_mean_bits: 0.2078 # 8 models, includes Grok 4.7
  open_weight_mean_bits: 0.7761 # 12 models, e.g. Gemma, GLM, Kimi, Qwen, Llama, Mistral, DeepSeek
  positional_entropy_items_1_10: 0.5192
  positional_entropy_items_41_50: 0.5845
if_then_decision_rules:
  - if: deploying crystalline proprietary models (Fable 5.2, Astra 6.2, Gemini 4 Argon/Neon, Opus 5.5 <0.20 bits)
    then: expect near-identical questionnaire answers across runs (0.0% reverse-key contradictions). Whether they also hold one style on real tasks, or need explicit behavioral rules to change tone, was not tested.
  - if: benchmarking or routing fluid open-weight models (DeepSeek V4 Pro 1.50 bits, Llama 4 Scout 1.01 bits, Qwen 3.8 0.99 bits)
    then: NEVER evaluate from n=1 run; sample multiple runs and pair critical production prompts with explicit negative bans and inline hooks.
  - if: screening open-weight responses on balanced questionnaires
    then: check Balanced Acquiescence Index and reverse-key contradictions (Llama 4 Scout 3.8%, Kimi K2.7 3.4%, MiniMax M3.1 3.2%) before treating raw scores as latent traits.
scope_limits: Raw (uncorrected) entropy over 100 sheets per model; the rankings pages use Miller-Madow on 30 to 50 chats, so numbers differ (DeepSeek V4 Pro 1.499 here, 1.352 there). Deterministic entropy, modal-vector, BAI, bootstrap CI, and positional analysis computed across the frozen November 2026 temperature=0.7 dataset ($0.00 API cost).
```
