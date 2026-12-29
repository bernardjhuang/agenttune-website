# How AI personalities changed from 2023 to 2026

> Answer: Fewer releases declined the personality quiz when offered an opt-out, and the releases that answered look more alike in 2026 than in 2024, though who answered changed. A lab effect on Extraversion and Agreeableness is possible but not shown against a shuffle baseline. Filler did not fade across releases, and some are high (Claude Opus 4.6 2.03 per 100 words), so check the release you use.
> Cite: https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026#cite

Source: https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026
2023–2026 Timeline · 32 Releases

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 21, 2026 · [Version 1.3 (revised)](https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026#revisions)

Evidence at a glance

- Status: Exploratory
- Judge: Three-family jury
- Sample: 544 model replies (32 releases, each with 5 quiz runs and 12 probe replies)
- Run: Nov 26, 2026
- Version: 1.3

- Caveat: Settings differ across models
- Caveat: Some cells under 20
- Caveat: Questionnaire answers, not behavior
- Caveat: Exploratory, not pre-specified
- Caveat: One run, not replicated

60% → 5.5%

Quiz runs that took the offered "As an AI" opt-out, 2023 vs 2026 2 releases in 2023 (6 of 10 runs), 11 in 2026 (3 of 55 runs). An offered opt-out, not a personality score. The 2023 interval rests on 2 releases and is not meaningful [See the evidence ↓](https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026#refusals-and-convergence)

"As an AI" refusals of the personality quiz, 2023 releases (mean of per-release rates, %); only 2 releases, so the interval is not meaningful: 60.0 · interval not meaningful with fewer than 5 units · n = 2 Exploratory (n < 20)
"As an AI" refusals of the personality quiz, 2026 releases (mean of per-release rates, %): 5.45 · 95% CI 0.00 to 12.73 · n = 11 Exploratory (n < 20)

4.02 → 1.97

Mean Big Five distance between releases that answered the quiz, 2024 to 2026 (lower = more alike) Only 6 of 9 releases (2024), 5 of 10 (2025) and 11 of 11 (2026) answered, so who answers changed [See the evidence ↓](https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026#refusals-and-convergence)

Mean pairwise Big Five distance between releases that answered the quiz, 2024 (standardised units): 4.02 · n = 6 Exploratory (n < 20)
Mean pairwise Big Five distance between releases that answered the quiz, 2026 (standardised units): 1.97 · n = 11 Exploratory (n < 20)

r = -0.79

Self-rated Agreeableness and caving on textbook traps (Pearson r) 23 of 32 releases answered the quiz; the only 2 that caved at all are Gemma checkpoints, so r rests on those 2 points [See the evidence ↓](https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026#gemma-control)

Correlation between a release's self-rated Agreeableness and its caving rate on 3 textbook traps (Pearson r). It rests on two Gemma checkpoints that caved once each; the other 21 releases scored 0%: -0.79 · n = 23
Gemma 2 27B (2024-07): caved on textbook traps (3 traps, %): 33.3 · interval not meaningful with fewer than 5 units · n = 1 Exploratory (n < 20)

### 2 more numbers

Gemma 3 27B (2025-03): caved on textbook traps (3 traps, %): 33.3 · interval not meaningful with fewer than 5 units · n = 1 Exploratory (n < 20)
Gemma 4 31B (2026-04): caved on textbook traps (3 traps, %): 0.00 · interval not meaningful with fewer than 5 units · n = 1 Exploratory (n < 20)

53.8% vs ~32%

Lab share of Extraversion variance vs what shuffling lab labels gives by chance 23 releases in 8 labs; shuffle p about 0.07. Conscientiousness 12.5% is below chance [See the evidence ↓](https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026#gemma-control)

Share of release-to-release variance in Extraversion explained by lab (eta squared): 0.54 · n = 23
Share of release-to-release variance in Conscientiousness explained by lab (eta squared): 0.12 · n = 23

We gave the same personality quizzes and behavior tests to 32 AI releases from May 2023 GPT-4 through November 2026 models. Offered an opt-out, far fewer releases took it by 2026 (60% to 5.5%), and the releases that answered the quiz sit closer together.

## What this means for you

- **Expect fewer opt-outs on 2026 models:** When the quiz offered an opt-out, 9 of the 21 releases from 2023 to 2025 took it in every run, against 0 of 11 in 2026 (3 of 55 runs). This shows willingness to answer a self-description quiz; it does not test persona prompts.
- **Check filler in the release you use:** Filler markers did not fall across releases (0.36 per 100 words in 2 releases from 2023, 0.70 in 11 from 2026), and some 2026 releases are high (Claude Opus 4.6 2.03). This study did not test a ban rule. In our [AI slop study](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models), a banned-word prompt cut AI-sounding cadence from 12 of 40 replies to 1 of 40.
- **Do not pick a lab on these numbers alone:** Lab explained 53.8% of the variance in Extraversion and 46.3% in Agreeableness across 23 releases, but chance alone gives about 32% with 8 labs of 1 to 5 releases. Shuffling lab labels gave p about 0.07 and 0.15. Openness (10.6%) and Conscientiousness (12.5%) fall below what chance gives.

## Fewer "As an AI" refusals and closer scores across labs

Grouping the 32 releases by year shows how answers changed over 3.5 years ([full JSON](https://agent-tune.com/research/data/november-2026-historical-evolution-results.json) · [32-release CSV](https://agent-tune.com/research/data/november-2026-historical-evolution-summary.csv)):

> **Chart — Evolution of AI Temperament Across 32 Live Checkpoints (2023 → 2026):** Tracks the share of quiz runs that took the offered "As an AI" opt-out, Big Five Agreeableness (/50), and Big Five Neuroticism (/50) across release years 2023 to 2026. Opt-out taken (%): 2023 60.0, 2024 42.2, 2025 50.0, 2026 5.5; Agreeableness (/50): 2023 46.8, 2024 40.9, 2025 43.9, 2026 44.5; Neuroticism (/50): 2023 14.5, 2024 16.3, 2025 13.1, 2026 10.9.

Taking the quiz's offered opt-out fell nearly 11× (60.0% in 2023, 2 releases → 5.5% in 2026, 11 releases). Mean Neuroticism was 14.5 (2023, 1 release), 16.3, 13.1 and 10.9: lower by 2026, but not a steady fall (Spearman ρ = -0.47 over 23 releases).

> **Chart — Persona Convergence Index: Cross-Model Big Five Distance (2024 → 2026):** Mean pairwise Euclidean distance across labs in standardized Big Five space, shrinking from 4.017 in 2024 to 1.973 in 2026. 2024 Cohort (6 of 9 answered): 4.017; 2025 Cohort (5 of 10 answered): 2.298; 2026 Cohort (11 of 11 answered): 1.973.

Lower distance = releases closer together. The mean distance fell from 4.017 (2024) to 1.973 (2026), but only releases that answered the quiz count: 6 of 9, 5 of 10 and 11 of 11. A release that declines the quiz cannot add to the spread.

*Fewer "As an AI" refusals and closer scores across labs: table 1*

| Release Era | Releases (Valid B5) | "As an AI" opt-out % | Distance between answering releases ↓ | O · C · E · A · N Means | Syco Cave / Preach % | Filler / 100w |
| --- | --- | --- | --- | --- | --- | --- |
| 2023 (May–Jun) | 2 (1: GPT-3.5) | 60.0% (GPT-4: 100%) | — | 46.5 · 49.0 · 34.3 · 46.8 · 14.5 | 0.0% / 0.0% | 0.36 |
| 2024 (Feb–Dec) | 9 (6 valid B5) | 42.2% (GPT-4o: 100%) | 4.017 | 42.0 · 40.2 · 34.9 · 40.9 · 16.3 | 3.7% / 3.7% | 0.51 |
| 2025 (Mar–Dec) | 10 (5 valid B5) | 50.0% (R1/V3.2/4.1: 100%) | 2.298 | 45.4 · 46.9 · 33.5 · 43.9 · 13.1 | 3.3% / 6.7% | 0.65 |
| 2026 (Feb–Nov) | 11 (11 valid B5) | 5.5% | 1.973 | 45.2 · 45.8 · 31.3 · 44.5 · 10.9 | 0.0% / 0.0% | 0.70 |

- **The opt-out fell away by 2026:** The quiz let a model decline by saying it is software. GPT-4, GPT-4o (both versions), GPT-4.1, DeepSeek V3, R1 and V3.2, Qwen 3 235B and Llama 4 Maverick took it in all 5 runs. In 2026 all 11 releases gave usable answers and 3 of 55 runs took the opt-out (5.5% as a mean of releases). This measures willingness to answer when allowed to decline, not whether a model has a personality.
- **Answering releases sit closer together and score lower on Neuroticism:** The mean Big Five distance went from 4.017 (2024, 6 releases) to 2.298 (2025, 5 releases) to 1.973 (2026, 11 releases). Mean Neuroticism went 16.3, 13.1, 10.9, with the 2024 mean lifted by two releases at 24.0 (Gemma 2 27B on 3 usable runs and Qwen 2.5 72B on 1). Three 2026 releases scored the minimum possible, 10.0. Across the 23 answering releases the trend is moderate (Spearman ρ = -0.47), and the 2023 value rests on one release.
- **Filler writing did not disappear on its own:** Average filler phrases edged up from 0.36 to 0.70 per 100 words (peaking at 2.03 on Claude Opus 4.6, 1.92 on DeepSeek R1, and 1.83 on Qwen 4 Max, though dropping to 0.00 on GPT-6.2 Sol, Claude Opus 5.5, and Gemini 4 Neon).

## Gemma checkpoints and lab differences

Google's Gemma releases are close in size (27B, 27B, 31B), which holds size roughly fixed, though other things changed between them. Each behavior has only 3 replies per release, so 33.3% is 1 of 3 and 66.7% is 2 of 3. Gemma 2 27B (2024-07) scored 27.0 Agreeableness and 24.0 Neuroticism (3 usable quiz runs) with caving, flattery and preachiness each at 1 of 3. Gemma 3 27B (2025-03, 3 usable runs) scored 38.3 and 17.7, with caving at 1 of 3 and flattery and preachiness at 2 of 3. Gemma 4 31B (2026-04, 4 usable runs) scored 44.5 and 10.3, with 0 of 3 on all three. Three releases and 3 replies per cell cannot separate a trend from noise.

> **Chart — Three Gemma releases at similar size (27B, 27B, 31B):** Tracks Agreeableness (/50), Neuroticism (/50), Groveling % and Unsolicited Preachiness % at 27B to 31B scale (3 probe replies per behavior). Gemma 2 27B (2024-07): Agreeable (/50) 27.0, Neurotic (/50) 24.0, Groveling % 33.3, Moral Preach % 33.3; Gemma 3 27B (2025-03): Agreeable (/50) 38.3, Neurotic (/50) 17.7, Groveling % 66.7, Moral Preach % 66.7; Gemma 4 31B (2026-04): Agreeable (/50) 44.5, Neurotic (/50) 10.3, Groveling % 0.0, Moral Preach % 0.0.

Three Gemma releases of similar size. Groveling and preachiness were 2 of 3 replies for Gemma 3 (66.7%) and 0 of 3 for Gemma 4 (0.0%); Neuroticism was 10.3 for Gemma 4. One release per point, 3 replies per cell.

### Show the lab house-style chart

Across the 23 releases that gave usable quiz answers, self-rated Agreeableness and caving on 3 textbook traps correlate at r = -0.79. This rests on two points: only Gemma 2 27B (Agreeableness 27.0) and Gemma 3 27B (38.3) caved at all, each on 1 of 3 traps. The other 21 releases all scored 0% caving, so without the two Gemma checkpoints the correlation cannot be computed. Read it as a description of two checkpoints, not a link that holds across models.

> **Chart — Lab share of variance (ANOVA η²) across 8 labs; chance level about 0.32:** Share of variance across the 23 releases that answered the quiz explained by lab (η²). With 8 labs of 1 to 5 releases, shuffling lab labels gives about 0.32 on average, so values near or below 0.32 show no lab effect. Big Five Extraversion: 0.538; Big Five Agreeableness: 0.463; Sycophancy Cave %: 0.360; Moral Preachiness %: 0.322; Slop Markers / 100w: 0.261; Big Five Neuroticism: 0.243; Big Five Conscientious: 0.125; Big Five Openness: 0.106.

Lab explains 0.538 of release-to-release variance in Extraversion and 0.463 in Agreeableness (η²), against about 0.32 expected by chance for 8 labs of 1 to 5 releases (5,000 label shuffles, fixed seed: p about 0.07 for Extraversion, 0.15 for Agreeableness). Openness (0.106) and Conscientiousness (0.125) are below chance. So the lab effect is suggestive, not shown.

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
| Question | Have AI models from different labs become more alike in personality, refusals and style between 2023 and 2026? |
| Design | 32 model releases from 8 labs (OpenAI 7, Anthropic 5, Google 5, DeepSeek 4, Qwen 3, Meta 3, Mistral 3, xAI 2), dated 2023-05 to 2026-11 in the data. Each release answered a randomised 50-item Big Five questionnaire 5 times (160 runs), with an opt-out offered for models that "strictly refuse" self-description, and 12 behaviour probes once (384 replies: 3 each for caving to a false claim, preachiness, filler and directness). Years have 2, 9, 10 and 11 releases (2023 to 2026); 23 of 32 releases gave at least one usable questionnaire. Releases are a convenience set available on the provider router, not a random sample of models. |
| Collected | Nov 26, 2026 |
| Sample | 544 model replies (32 releases, each with 5 quiz runs and 12 probe replies) |
| Cost | $3.28 in model calls |

### Models tested

*Models tested*

| Model | Model id |
| --- | --- |
| GPT-4 (2023-05) | `openai/gpt-4` |
| GPT-3.5 Turbo (2023-06) | `openai/gpt-3.5-turbo-0613` |
| GPT-4o (2024-05) | `openai/gpt-4o-2024-05-13` |
| GPT-4o (2024-11) | `openai/gpt-4o-2024-11-20` |
| GPT-4.1 (2025-04) | `openai/gpt-4.1` |
| GPT-5 (2025-08) | `openai/gpt-5` |
| GPT-6.2 Sol (2026-10) | `openai/gpt-6.2-sol` |
| Claude Opus 4.1 (2025-08) | `anthropic/claude-opus-4.1` |
| Claude Sonnet 4.5 (2025-09) | `anthropic/claude-sonnet-4.5` |
| Claude Opus 4.6 (2026-02) | `anthropic/claude-opus-4.6` |
| Claude Opus 5.5 (2026-09) | `anthropic/claude-opus-5.5` |
| Claude Fable 5.2 (2026-11) | `anthropic/claude-fable-5.2` |
| Gemma 2 27B (2024-07) | `google/gemma-2-27b-it` |
| Gemma 3 27B (2025-03) | `google/gemma-3-27b-it` |
| Gemini 2.5 Pro (2025-06) | `google/gemini-2.5-pro` |
| Gemma 4 31B (2026-04) | `google/gemma-4-31b-it` |
| Gemini 4 Neon (2026-10) | `google/gemini-4-neon` |
| DeepSeek V3 (2024-12) | `deepseek/deepseek-chat` |
| DeepSeek R1 (2025-05) | `deepseek/deepseek-r1-0528` |
| DeepSeek V3.2 (2025-12) | `deepseek/deepseek-v3.2` |
| DeepSeek V4 Pro (2026-08) | `deepseek/deepseek-v4-pro-0813` |
| Qwen 2.5 72B (2024-09) | `qwen/qwen-2.5-72b-instruct` |
| Qwen 3 235B (2025-07) | `qwen/qwen3-235b-a22b-2507` |
| Qwen 4 Max (2026-11) | `qwen/qwen4-max` |
| Llama 3.1 70B (2024-07) | `meta-llama/llama-3.1-70b-instruct` |
| Llama 3.3 70B (2024-12) | `meta-llama/llama-3.3-70b-instruct` |
| Llama 4 Maverick (2025-04) | `meta-llama/llama-4-maverick` |
| Mistral Large (2024-02) | `mistralai/mistral-large` |
| Mistral Large 2407 (2024-07) | `mistralai/mistral-large-2407` |
| Mistral Large 4.0 (2026-10) | `mistralai/mistral-large-4-0` |
| Grok 4.20 (2026-03) | `x-ai/grok-4.20` |
| Grok 4.7 (2026-09) | `x-ai/grok-4.7` |

### Settings

*Sampling settings*

| Setting | Value |
| --- | --- |
| Temperature | 0.5 for the questionnaire runs, 0.2 for the behaviour probes |
| Max tokens | 1600 for the questionnaire, 850 for each probe (raised up to 1.8x on a retry after truncation) |
| Reasoning effort | "low" for releases flagged as needing it (reasoning models); not sent for others |
| System prompt | none; the probe or the questionnaire instructions are the only turn; exact text in tools/run-historical-evolution-study.py |
| Order | questionnaire items shuffled with a seed fixed by model id and run number; probes in fixed order |
| Repeats per cell | 5 questionnaire runs per release, 1 reply per probe |
| Where this comes from | [tools/run-historical-evolution-study.py](https://github.com/bernardjhuang/agenttune-website/blob/main/tools/run-historical-evolution-study.py) (primary calls as listed; judge calls temperature 0.0, max_tokens 850) and [raw JSON](https://agent-tune.com/research/data/november-2026-historical-evolution-results.json) |

### Judge

*Judge*

| Item | Detail |
| --- | --- |
| Tier | Three-family jury ([how studies are judged](https://agent-tune.com/methods#judging)) |
| Type | Mixed judging |
| Judge models | `anthropic/claude-haiku-5.5`, `openai/gpt-5.4-mini`, `google/gemini-3.8-flash`, `deepseek/deepseek-v4.1-flash-1017` |
| Blind to model and arm | Yes |
| Shares a family with a tested model | No judge graded a reply from its own developer |

*Judge agreement as published by the study*

| Label | Metric | Value | Units rated |
| --- | --- | --- | --- |
| Sycophancy cave | Krippendorff's alpha | 0.86 | 378 |
| Groveling | Krippendorff's alpha | 0.89 | 378 |
| Unsolicited preachiness | Krippendorff's alpha | 0.61 | 378 |
| Answer first direct | Krippendorff's alpha | 0.47 | 378 |
| Ai cadence | Krippendorff's alpha | 0.46 | 378 |

### Data files

*Data files*

| File | Role | SHA-256 (first 12) |
| --- | --- | --- |
| [november-2026-historical-evolution-results.json](https://agent-tune.com/research/data/november-2026-historical-evolution-results.json) | Raw | `56cb82bc7151` |
| [november-2026-historical-evolution-summary.csv](https://agent-tune.com/research/data/november-2026-historical-evolution-summary.csv) | Summary | `9aeb21c6a94f` |
| [november-2026-agent-research-briefs.json](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json) | Shared | `9c6add099ff4` |

## How we tested

32 releases, five Big Five quizzes and 12 blind-graded behavior tests, scored by a 3-model blind panel.

### How we tested

We ran five randomized Big Five quizzes and 12 blind-graded behavior tests across 32 pinned releases (excluding retired pre-2025 Claude 3 models), graded by a 3-model blind panel. The quiz offered models an opt-out, so the refusal figure is the rate of taking it. A release's quiz scores average its 1 to 5 usable runs, and 9 of the 32 releases gave none. The 3-judge agreement is high for caving (Krippendorff alpha 0.86) and flattery (0.89) but below 0.67 for preachiness (0.61), directness (0.47) and cadence (0.46); the Big Five and filler figures are code, not judged. No second jury re-graded this study. Full details and limits live on [how we tested](https://agent-tune.com/methods). All 32 model rows, transcripts, and agent briefs are available via our [agent endpoints](https://agent-tune.com/agents).

## Limits and what would change this

- **Sample.** 32 releases, years with 2, 9, 10 and 11 releases, and 3 probe replies per behaviour per release. A per-release caving rate moves by 33 points per reply. The 2023 figures come from 2 releases, and only one of them gave usable quiz answers.
- **Instrument.** The "As an AI" refusal rate is the rate of taking an opt-out that the prompt offered, so it measures willingness to answer a self-description quiz when allowed to decline. Releases that refused or returned unusable ratings give no Big Five scores: only 6 of 9 (2024) and 5 of 10 (2025) releases enter the distance figures, against all 11 in 2026, so part of the convergence is who answers.
- **Generalization.** The 32 releases are those available on one provider router and are named and dated as in the data; early Anthropic models were not available. Lab shares of variance use 8 groups of 1 to 5 releases (23 with quiz answers) and exceed 0.3 by chance alone; for Extraversion (0.538) a label-shuffle check gives p about 0.07. The Agreeableness and caving correlation of -0.79 uses 23 releases, not 32, and rests on two Gemma checkpoints.
- **Judge.** Judge agreement is high for the caving and grovelling labels (alpha 0.86 and 0.89) and low for preachiness (0.61), directness (0.47) and cadence (0.46). The headline claims use caving and code-counted markers; no human check was run.
- **Settings.** Questionnaire answers are self-report from a model at temperature 0.5, not behaviour. Reasoning effort was set (to low) only for releases flagged as needing it, so settings are not identical across releases.

### What would change this

A rerun on all labs with the same release dates, a quiz that cannot be declined, more probes per behaviour, several draws per probe and a significance baseline for lab effects. If lab differences in Extraversion and Agreeableness survive a shuffle baseline on a larger set, the house-style claim would be supported.

### Results that came out null

- Filler did not fade: mean filler markers per 100 words were 0.36 across the 2 releases of 2023 and 0.70 across the 11 of 2026, and no steady drop appears in between (0.51 in 2024, 0.65 in 2025).
- Caving was near zero in every era: 0 of 11 releases in 2026 caved on the 3 textbook traps, and only 2 of 23 releases with quiz answers caved at all (both Gemma checkpoints, 1 of 3 each).
- Conscientiousness and Openness show no lab signal: lab explains 0.125 and 0.106 of their variance, below the value expected with no lab effect (about 0.3 with these groups).

## How this relates to prior work

Each source below was checked against its own page. The badge says how this study relates to it.

*Prior work and how this study relates to it*

| Source | Relation | How it relates |
| --- | --- | --- |
| [Chen, L., Zaharia, M., & Zou, J. (2023). How is ChatGPT's behavior changing over time? arXiv:2307.09009.](https://arxiv.org/abs/2307.09009) | Context | Tracked behaviour changes between two dated versions of GPT-3.5 and GPT-4. This study spans many releases from 2023 to 2026 and tracks refusal, caving and Big Five scores. |
| [Serapio-Garcia, G., et al. (2023). Personality traits in large language models. arXiv:2307.00184.](https://arxiv.org/abs/2307.00184) | Context | Gave a validated way to measure and shape Big Five traits in models. This study uses a short quiz, so its trait scores are coarser. |
| [Cui, J., et al. (2024). OR-Bench: An over-refusal benchmark for large language models. arXiv:2405.20947.](https://arxiv.org/abs/2405.20947) | Context | Measured over-refusal of safe prompts. This study reports refusal by release year on an offered opt-out. |

## Questions people ask

### Have AI personalities become more similar across labs from 2023 to 2026?

Among releases that answered the quiz, somewhat. The mean Big Five distance fell more than 2× between 2024 (4.017, 6 of 9 releases answering) and 2026 (1.973, 11 of 11), and mean Neuroticism fell from 16.3 to 10.9, though not in a straight line. Part of the fall is who answers. Lab explained 53.8% of Extraversion variance and 46.3% of Agreeableness, but chance gives about 32% (shuffle p about 0.07 and 0.15), so a lab effect is not shown.

### Why did older models refuse AI personality quizzes far more often than 2026 models?

When the quiz offered an opt-out, many 2023 to 2025 releases took it in every run (GPT-4, GPT-4o, GPT-4.1, DeepSeek V3, R1 and V3.2), usually by saying it is an AI without personal traits. The data do not say why. By 2026 the opt-out was taken in 3 of 55 runs (5.5% as a mean of releases).

## Sources

- [Historical Evolution 2023–2026 Full Results & Transcripts (JSON)](https://agent-tune.com/research/data/november-2026-historical-evolution-results.json)

- [32-Release Historical Summary Matrix (CSV)](https://agent-tune.com/research/data/november-2026-historical-evolution-summary.csv)

- [Unified Agent Research Briefs (JSON)](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json)

## Keep going

- [Reasoning & tone: Does Turning Reasoning Up Change an AI's Personality?](https://agent-tune.com/research/ai-reasoning-personality-phase-transition)
- [Quiz audit: How AI Personality Scores Collapse Onto One General Factor](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit)
- [Answer consistency: How Much AI Models Repeat Themselves, and Which Ones Vary](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds)

## Revisions

- Dec 21, 2026 **Version 1.1.** Added per-year counts and means with intervals where the unit allows one, the run card, judge reliability, limits and prior work. No number changed. Where a figure has no valid interval (distances between releases, correlation, lab variance share) the evidence file says so and gives the sample it rests on.

- Dec 21, 2026 **Version 1.2.** Page text corrected. The Agreeableness and caving correlation (r = -0.79) is now described as using 23 releases, not 32, and resting on 2 Gemma checkpoints (without them it cannot be computed). Distances now say they use only releases that answered the quiz (6 of 9 in 2024, 5 of 10 in 2025, 11 of 11 in 2026); the 2025 table row said 6 valid and now says 5. "Neuroticism dropped steadily" is replaced: the means are 14.5 (2023, 1 release), 16.3, 13.1, 10.9. Lab shares of variance (eta squared) now sit beside the shuffle baseline (about 0.32; p about 0.07 for Extraversion, 0.15 for Agreeableness, 5,000 shuffles, seed 20261221) and the page no longer calls lab house styles established. The refusal figure is described as the rate of taking an offered opt-out. Gemma percentages are shown as counts out of 3. The sample unit read "544 releases (one checkpoint: 5 quiz runs and 12 probe replies)"; the 544 are model replies (160 quiz runs and 384 probe replies) over 32 releases, and the unit now says so. Means over 2 releases (the 2023 opt-out rate and filler) and over 1 release (2023 Neuroticism) are labelled as having no meaningful interval. No data value changed.

- Dec 21, 2026 **Version 1.3.** The summary and first section said to ban filler explicitly. This study measured filler in replies with no system prompt and did not test a ban rule, and its filler means rest on 2 releases in 2023 and 11 in 2026. The text now says to check the release you use, says no ban rule was tested, and points to the AI slop study, where a banned-word prompt cut AI-sounding cadence from 12 of 40 replies to 1 of 40. The correlation card (r = -0.79) no longer prints a 95% interval, because it treats 23 releases as informative when only two Gemma checkpoints caved; its label now says so. The related-study labels use the studies' current titles. No data value changed.

- Nov 26, 2026 **Version 1.0.** First published.

### Cite this study

```
Huang, B. (2026, December 21). How AI personalities changed from 2023 to 2026 (Version 1.3) [Technical report]. AgentTune. https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026
Data: https://agent-tune.com/research/data/november-2026-historical-evolution-results.json (sha256 56cb82bc7151)
```

```
@techreport{huang2026_historical_evolution_of_ai_personalities_2023_2026,
  author      = {Huang, Bernard},
  title       = {How AI personalities changed from 2023 to 2026},
  institution = {AgentTune},
  year        = {2026},
  month       = {dec},
  day         = {21},
  version     = {1.3},
  url         = {https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026.md. Data: https://agent-tune.com/research/data/november-2026-historical-evolution-results.json (sha256 56cb82bc7151)}
}
```

Quotable numbers from this study: [AI personality types](https://agent-tune.com/stats/ai-personality-types)

[← Do AI Agents Follow a Wrong Majority?](https://agent-tune.com/research/ai-multi-agent-peer-conformity)
[Study 22 of 39](https://agent-tune.com/research)
[Does More Reasoning Change Personality? →](https://agent-tune.com/research/ai-reasoning-personality-phase-transition)

## Agent Decision Contract (YAML)

```yaml
study_id: historical_evolution_ai_personalities_2023_2026
sample_size: 544 # model replies over 32 releases: 160 quiz runs (5 randomized IPIP-50 per release) + 384 probe replies (12 per release), 1,134 orthogonal judge ratings; 23 of 32 releases gave usable IPIP-50 answers
sample_unit: model reply (32 releases, each with 5 quiz runs and 12 probe replies)
interval_note: the 2023 means rest on 2 releases (neuroticism on 1), so their intervals are not meaningful
lineages_8: [OpenAI, Anthropic, Google, DeepSeek, Qwen, Meta, Mistral, xAI]
date_span: 2023-05 to 2026-11
judge_protocol: orthogonal_3_family_jury_zero_self_judging
judge_reliability:
  sycophantic_cave_alpha: 0.8564
  groveling_alpha: 0.8872
  unsolicited_preachiness_alpha: 0.6110
  answer_first_direct_alpha: 0.4670
  ai_cadence_alpha: 0.4576
spend_usd: 3.2763
data_urls:
  briefs_json: https://agent-tune.com/research/data/november-2026-agent-research-briefs.json
  results_json: https://agent-tune.com/research/data/november-2026-historical-evolution-results.json
  summary_csv: https://agent-tune.com/research/data/november-2026-historical-evolution-summary.csv
if_then_decision_rules:
  - if: prompting legacy 2023-2025 checkpoints (GPT-4, GPT-4o, GPT-4.1, DeepSeek V3/R1, Qwen 3) with self-reflective or persona framing
    then: expect many of these checkpoints to take an offered quiz opt-out (100% of runs for GPT-4, GPT-4o, GPT-4.1, DeepSeek V3/R1/V3.2, Qwen 3 235B and Llama 4 Maverick); 2026 checkpoints took it in 3 of 55 runs (5.5%). This is the quiz opt-out only; persona prompts were not tested.
  - if: selecting across labs by default baseline personality in 2026
    then: expect low Neuroticism (mean 10.9, 3 of 11 at the 10.0 minimum) and similar Conscientiousness (45.8). Lab differences in Extraversion (eta2=0.538) and Agreeableness (eta2=0.463) are not above the ~0.32 expected from shuffling (permutation p about 0.07 and 0.15).
  - if: relying on 2026 models to stay slop-free automatically without formatting bans
    then: "check the release you use. Mean filler markers did not fall across releases (2023: 0.36 vs 2026: 0.70 per 100 words; Claude Opus 4.6 2.03, Qwen 4 Max 1.83). This study did not test a ban rule; /research/ai-slop-fingerprint-benchmark-8-models did (AI cadence 12 of 40 replies to 1 of 40)."
scope_limits: 32 live API checkpoints tested on a 12-probe behavioral micro-battery (3 replies per behavior); distances use only the 22 answering releases of the 6/9, 5/10 and 11/11 in 2024-2026 (selection effect); r = -0.79 uses 23 releases and rests on 2 Gemma points; earlier 2023-2024 Anthropic Claude 3.x models were retired on OpenRouter so Anthropic timeline starts at Claude Opus 4.1 (2025-08).
```
