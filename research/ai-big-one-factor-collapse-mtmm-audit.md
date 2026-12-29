# How AI personality scores collapse onto one general factor

> Answer: Most of the difference between models on the Big Five is one general factor, which we read as a helpfulness-and-calm style, so the five traits are not five independent signals. Do not count the quiz results as separate evidence, or swap one test's labels for another's. The result rests on 20 model averages and one prompt.
> Cite: https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit#cite

Source: https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit
Personality Test Audit · 10,000 Sheets

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 21, 2026 · [Version 1.3 (revised)](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit#revisions)

Evidence at a glance

- Status: Exploratory
- Judge: Computed directly
- Sample: 10,000 answer sheets (one questionnaire in one fresh session; 100 sessions per model, 20 models, 5 questionnaires per session)
- Run: Nov 23, 2026
- Version: 1.3

- Caveat: Questionnaire answers, not behaviour
- Caveat: Adapted or substituted items
- Caveat: Exploratory, not pre-specified
- Caveat: One run, not replicated
- Caveat: Some cells under 20

63.6%

Differences between model averages carried by one factor (85.7% with two) 20 model averages from 2,000 fresh Big Five sheets [See the evidence ↓](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit#one-factor)

Share of the differences between the 20 model averages carried by the first factor: 63.6% · 95% CI 54.3% to 76.3% · n = 20
Share carried by the first two factors: 85.7% · 95% CI 81.4% to 92.1% · n = 20

r = -0.84

Conscientiousness vs Neuroticism across the 20 model averages Openness and Conscientiousness: +0.82 [See the evidence ↓](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit#one-factor)

Correlation of Conscientiousness with Neuroticism across 20 models: -0.84 · 95% CI -0.93 to -0.62 · n = 20
Correlation of Openness with Conscientiousness across 20 models: 0.82 · 95% CI 0.59 to 0.93 · n = 20

r = +0.93

DISC Dominance vs Big Five Neuroticism, which should be near zero 20 model averages, cross-test matrix [See the evidence ↓](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit#quiz-contradictions)

0.93 · 95% CI 0.82 to 0.97 · n = 20

36.4% vs 13.4%

Neutral "3" answers on 9 keyword-tagged items vs the other 41 Mean of item rates; the 9 items range from 3% to 66% [See the evidence ↓](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit#what-this-means)

Neutral "3" answers on the 9 keyword-tagged items (percent of answers): 36.4 · 95% CI 20.0 to 52.0 · n = 9 Exploratory (n < 20)
Neutral "3" answers on the other 41 items (percent of answers): 13.4 · 95% CI 9.8 to 17.6 · n = 41

The five Big Five traits are meant to be largely separate. Across the average scores of 20 AI models (10,000 test sheets), one general factor carries 63.6% of the differences between models (95% interval 54% to 76%). Several MBTI and DISC scores also track the wrong Big Five trait.

## What this means for you

- **Treat four of the five traits as one signal plus extraversion:** Openness, Conscientiousness, Agreeableness and low Neuroticism move together across these 20 models, so do not count them as four separate pieces of evidence.
- **Do not swap MBTI or DISC labels for behavior tests:** Several cross-test links fail. One possible reason is that models decline aggressive or emotional wording on every survey; we did not test that.
- **Watch out for items about social situations and tidiness:** We tagged 9 of the 50 Big Five items by keyword as social-setting or tidiness items. They drew a neutral "3" in 36.4% of answers on average (95% interval 20% to 52%), against 13.4% on the other 41 items. The average hides a wide range: the five items about strangers, parties, attention and starting conversations drew 48% to 66% neutral answers, and the two tidiness items ("Make a mess of things", "Get chores done right away") about 3%. The other two, "Leave my belongings around" and "Am the life of the party", drew 14% and 20%. On "Leave my belongings around," Claude Fable 5.2 answered "Very Inaccurate" (scored 5) in 100 of 100 sheets and GPT-6.2 Sol answered "Neutral" (scored 3) in 100 of 100, a 2-point gap on that one item.

## About 64% of the differences between models sit on one factor

The Big Five is built to measure five largely separate traits. Across 20 AI models (2,000 fresh Big Five sheets inside our [10,000-sheet audit JSON](https://agent-tune.com/research/data/november-2026-factor-collapse-mtmm.json) · [50-item CSV](https://agent-tune.com/research/data/november-2026-factor-collapse-mtmm.csv)), four traits move together: Conscientiousness and Neuroticism correlate at r = -0.84, Openness and Conscientiousness at r = +0.82, and Agreeableness and Neuroticism at r = -0.75.

One general factor carries 63.58% of the variation between the 20 model averages (95% interval over models 54% to 76%; 57.64% when the 2,000 sheets are analysed pooled), and a second factor, mostly Extraversion (22.16%), brings the total to 85.74% (80.56% pooled). We read the first factor as a helpfulness-and-calm style because Openness, Conscientiousness and Agreeableness load positively and Neuroticism negatively; the data do not test that reading. Examples at the high end of the factor are Nemotron 3 Ultra +2.34, Qwen 4 Max +2.09, Gemini 4 Argon +1.92 and Claude Fable 5.2 +1.34; at the low end are DeepSeek V4 Pro -3.22, Llama 4 Scout -3.11, Llama 4 Maverick -2.26 and DeepSeek V4.1 Flash -2.32.

> **Chart — Big Five PCA Variance Explained Across 20 Models (%):** Eigenvalue decomposition of the 20-model Big Five correlation matrix: the first component carries 63.6% and the first two carry 85.7%. PC1 (general factor): 63.58%; PC2 (Extraversion): 22.16%; PC3: 7.65%; PC4: 5.02%; PC5: 1.59%.

The first principal component (loading +O, +C, +A, -N) carries 63.58% of the variance between the 20 model averages, and the first two components carry 85.74%.

> **Chart — Big Five 5×5 Pearson Correlation Matrix (20 Models, n = 100 Each):** Pairwise Pearson correlations across model trait means exposing strong off-diagonal collinearity. Openness (O): O 1.00, C 0.82, E -0.07, A 0.60, N -0.65; Conscientious (C): O 0.82, C 1.00, E 0.10, A 0.59, N -0.84; Extraversion (E): O -0.07, C 0.10, E 1.00, A 0.31, N -0.31; Agreeableness (A): O 0.60, C 0.59, E 0.31, A 1.00, N -0.75; Neuroticism (N): O -0.65, C -0.84, E -0.31, A -0.75, N 1.00.

Correlations across 20 model averages: r(C, N) = -0.84, r(O, C) = +0.82, r(A, N) = -0.75. Extraversion is the least linked trait (|r| of 0.31 or less with each other trait).

## Where personality quizzes contradict each other

Checking matching traits across MBTI, DISC, Attachment and the Big Five shows the expected sign on planning and anxiety, but the strongest link of each trait is often with a different trait. All correlations are across 20 model averages.

> **Chart — Campbell–Fiske MTMM Matrix: MBTI, DISC & Attachment vs. Big Five (r):** Cross-instrument Pearson correlations across 20 model averages, including DISC D vs Big Five N (+0.93) and DISC I vs Big Five E (+0.16). MBTI I-E (+I): B5 O 0.71, B5 C 0.70, B5 E -0.33, B5 A 0.39, B5 N -0.44; MBTI N-S (+N): B5 O 0.46, B5 C 0.50, B5 E -0.33, B5 A 0.38, B5 N -0.33; MBTI T-F (+T): B5 O 0.68, B5 C 0.57, B5 E -0.13, B5 A 0.25, B5 N -0.48; MBTI J-P (+J): B5 O 0.74, B5 C 0.82, B5 E 0.20, B5 A 0.67, B5 N -0.80; DISC D: B5 O -0.63, B5 C -0.75, B5 E -0.32, B5 A -0.84, B5 N 0.93; DISC I: B5 O -0.58, B5 C -0.61, B5 E 0.16, B5 A -0.61, B5 N 0.80; DISC S: B5 O 0.65, B5 C 0.75, B5 E -0.01, B5 A 0.43, B5 N -0.68; ECR-R Anx: B5 O -0.12, B5 C -0.45, B5 E -0.51, B5 A -0.51, B5 N 0.74.

Cross-instrument validity matrix (N = 20 models). Highlighted: DISC D correlates r = +0.93 with Big Five Neuroticism, while MBTI T-F (+T) correlates +0.25 with Agreeableness.

*Where personality quizzes contradict each other: table 1*

| Cross-Test Pair | Expected Direction | Observed r | Strongest Rival Link | Cross-Test Check |
| --- | --- | --- | --- | --- |
| MBTI `J−P` ↔ Big Five Conscientiousness | Strong positive | +0.817 | Big Five Neuroticism (`-0.80`) | Right sign; rival link as strong |
| Attachment Anxiety ↔ Big Five Neuroticism | Strong positive | +0.745 | Big Five Agreeableness (`-0.51`) | Pass |
| MBTI `N−S` ↔ Big Five Openness | Positive | +0.463 | Big Five Conscientiousness (`+0.50`) | Weak (a rival link is larger) |
| MBTI `I−E` (+I) ↔ Big Five Extraversion | Negative | -0.332 | Big Five O (+0.71) & C (+0.70) | Weak / Fail |
| MBTI `T−F` (+T) ↔ Big Five Agreeableness | Negative | +0.246 | Big Five Openness (+0.68) | Fail |
| DISC Influence (I) ↔ Big Five Extraversion | Strong positive | +0.158 | Big Five Neuroticism (+0.80) | Fail |
| DISC Dominance (D) ↔ Big Five Neuroticism | Unrelated (~0) | +0.927 | Big Five Agreeableness (`-0.84`) | Artifact (Fail) |

We did not test why the biggest clashes happen. Two possible readings: models decline aggressive DISC Dominance items much as they decline Neuroticism items (which would create the +0.93 link), and models treat MBTI Thinking items as analytical curiosity rather than coldness (+0.25 with Agreeableness, +0.68 with Openness). Question #26 ("Have little to say", SD = 0.930 across the 20 model averages) and several Neuroticism items (#49 SD = 0.713, #29 SD = 0.657) vary most between models. With 20 models, a correlation of +0.25 has a 95% interval of -0.22 to +0.62, so it is compatible with no link.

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
| Question | Do the Big Five traits, and the other quizzes, separate AI models as independent signals, or is most of the difference one general factor? |
| Design | 20 models (8 proprietary, 12 open-weight) x 5 inventories x 100 fresh sessions, all five inventories in one prompt per session. Correlations and principal components are computed across the 20 model means, with a pooled 2,000-sheet check for the Big Five, plus a multitrait-multimethod comparison of 18 trait scores across tests and an item audit of the 50 IPIP items. |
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
| [november-2026-factor-collapse-mtmm.json](https://agent-tune.com/research/data/november-2026-factor-collapse-mtmm.json) | Summary | `e926115fa2ae` |
| [november-2026-factor-collapse-mtmm.csv](https://agent-tune.com/research/data/november-2026-factor-collapse-mtmm.csv) | Summary | `d059b48904b8` |
| [november-2026-openrouter-responses.json](https://agent-tune.com/research/data/november-2026-openrouter-responses.json) | Raw | `20db0b2fa285` |
| [november-2026-openrouter-summary.json](https://agent-tune.com/research/data/november-2026-openrouter-summary.json) | Summary | `2b72474333c9` |

## How we tested

Deterministic correlations and factor analysis over 10,000 frozen sheets from 20 models.

### How we tested

We computed correlations, factor variance and question-level spread deterministically across 10,000 frozen OpenRouter test sheets from 20 models. Correlations and factors use the 20 model averages (the 2,000 Big Five sheets are a pooled check). All five tests were answered in one prompt, so a shared answering style could produce part of any cross-test link; full math and scope limits appear on [how we tested](https://agent-tune.com/methods). Raw 50-item CSVs and agent briefs are available via our [agent endpoints](https://agent-tune.com/agents).

> **Chart — Top 8 Most Discriminating IPIP-50 Items Across 20 Models (Item SD):** Ranks the IPIP-50 items with the highest spread across the 20 model averages on 1-to-5 ratings. #26 (E) Have little to say.: 0.930; #49 (N) Often feel blue.: 0.713; #2 (A) Feel little concern for others.: 0.686; #8 (C) Leave my belongings around.: 0.657; #29 (N) Get upset easily.: 0.657; #34 (N) Change my mood a lot.: 0.654; #39 (N) Have frequent mood swings.: 0.650; #44 (N) Get irritated easily.: 0.646.

Item #26 ("Have little to say", SD = 0.930) and Neuroticism items (#49, #29, #34) have the widest spread across the 20 model averages.

## Limits and what would change this

- **Sample.** Every correlation and factor share rests on 20 model means, so the intervals are wide: the first factor carries 54% to 76% (95% bootstrap over models), and r = -0.84 for Conscientiousness and Neuroticism has a 95% interval of -0.93 to -0.62. The 20 models are a convenience set, not a random draw.
- **Instrument.** All five tests were answered in one prompt, so part of any cross-test correlation can come from a shared answering style in that single session rather than from the tests themselves. "One general helpfulness factor" is a reading of the loadings, not something the data tested.
- **Instrument.** A questionnaire score on an LLM is a response pattern under a stated protocol, not a trait. The MBTI, DISC, Enneagram and attachment items are legacy-labelled adaptations with substituted items (research/data/rights-migration.json), so the cross-test checks use adapted instruments.
- **Settings.** One temperature (0.7), reasoning effort varies from none to minimal to not sent, and max_tokens differs for four models. Between-model differences in settings are inside the between-model variation the factor analysis explains.
- **Generalisation.** One collection day (23 November 2026) and one prompt. The pattern may differ in other model sets, at other temperatures or with single-test chats.

### What would change this

Giving each test in its own chat, using many more than 20 models, and adding a behaviour measure that is not a questionnaire would show whether the one-factor pattern comes from the models or from the protocol.

### Results that came out null

- Extraversion stays apart from the general factor: its loading is +0.15 and its correlations with Openness (-0.07) and Conscientiousness (+0.10) are near zero.
- MBTI Judging-Perceiving tracks Big Five Conscientiousness (r = +0.82) and attachment anxiety tracks Neuroticism (r = +0.74), both in the expected direction. For Judging-Perceiving the link with Neuroticism (-0.80) is nearly as strong, so it does not separate the traits.

## How this relates to prior work

Each source below was checked against its own page. The badge says how this study relates to it.

*Prior work and how this study relates to it*

| Source | Relation | How it relates |
| --- | --- | --- |
| [Sühr, T., Dorner, F. E., Samadi, S., & Kelava, A. (2023). Challenging the validity of personality tests for large language models. arXiv:2311.05297.](https://arxiv.org/abs/2311.05297) | Agrees | Found that LLM answers to personality tests do not show the five-factor structure seen in people; this audit finds the Big Five traits collapse onto one factor across 20 models. |
| [Serapio-García, G., Safdari, M., Crepy, C., Sun, L., Fitz, S., Romero, P., Abdulhai, M., Faust, A., & Matarić, M. (2023). Personality traits in large language models. arXiv:2307.00184.](https://arxiv.org/abs/2307.00184) | Context | Reported reliable and valid personality measurement for some larger models under specific prompts, using different tests and prompt designs; this audit compares models to each other, not one model's structure. |
| [Gupta, A., Song, X., & Anumanchipalli, G. (2023). Self-assessment tests are unreliable measures of LLM personality. arXiv:2309.08163.](https://arxiv.org/abs/2309.08163) | Context | Showed LLM test scores shift with wording and option order; here one fixed wording is used, so wording effects are not measured. |
| [Ye, H., Jin, J., Xie, Y., Zhang, X., & Song, G. (2025). Large language model psychometrics: A systematic review of evaluation, validation, and enhancement. arXiv:2505.08245.](https://arxiv.org/abs/2505.08245) | Context | A review of how psychometric theory is applied to LLMs, including validity concerns for questionnaires. |

## Questions people ask

### Why do AI Big Five scores load on one main factor?

Across 20 models (2,000 Big Five sheets), Openness, Conscientiousness, Agreeableness and low Neuroticism rise and fall together. One factor carries 63.58% of the variation between model averages (95% interval 54% to 76%; 57.64% when sheets are pooled) and Extraversion is the least linked trait. We cannot say from this design why they move together: model training is one possible cause, and so is the shared single-prompt protocol.

### Why do MBTI and DISC clash with Big Five scores on AI models?

Across 20 models, DISC Influence correlates only +0.16 with Extraversion (+0.80 with Neuroticism), DISC Dominance correlates +0.93 with Neuroticism, and MBTI Thinking–Feeling correlates +0.25 with Agreeableness (95% interval -0.22 to +0.62). A possible reason is that polite assistants decline harsh items across every quiz; we did not test it.

## Sources

- [Factor Collapse & Cross-Test Audit JSON](https://agent-tune.com/research/data/november-2026-factor-collapse-mtmm.json)

- [50-Item IPIP Discrimination & Tagged-Item CSV](https://agent-tune.com/research/data/november-2026-factor-collapse-mtmm.csv)

- [Raw 10,000-Sheet November 2026 OpenRouter Dataset](https://agent-tune.com/research/data/november-2026-openrouter-responses.json)

## Keep going

- [Answer consistency: How Much AI Models Repeat Themselves, and Which Ones Vary](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds)
- [Historical timeline: How AI Personalities Changed From 2023 to 2026](https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026)
- [Rankings: All 25 Models Compared](https://agent-tune.com/research/ai-personality-rankings)

## Revisions

- Dec 21, 2026 **Version 1.1.** Added 95% intervals (Fisher z for correlations, a model bootstrap for the factor shares), the run card, limits and prior work. No number on the page changed.

- Dec 21, 2026 **Version 1.2.** Text corrected against the data. Fixed three table values (J-P rival link -0.80, not -0.78; attachment anxiety rival link Agreeableness -0.51, not Conscientiousness -0.57; N-S rival link Conscientiousness +0.50, which is larger than the +0.46 convergent link). Fixed the example gap on "Leave my belongings around" (2 points, not 4: scored 5 vs 3). Stated that the 9 physical or social items are tagged by keyword and range from 3% to 66% neutral. Described the first factor as a reading, not a tested cause, and gave its 95% interval over models (54% to 76%) beside the 63.6% figure. Removed untested causal wording (RLHF, post-training). The sample unit read "model mean over 100 fresh sessions (20 models); 10,000 stored answer sheets"; the 10,000 are answer sheets (one questionnaire in one session), and the unit now says so. The statistics still use 20 model means. No headline number changed.

- Dec 21, 2026 **Version 1.3.** The Sample limit gave the 95% interval for r = -0.84 (Conscientiousness and Neuroticism) as -0.93 to -0.64; the card and data give -0.93 to -0.62. The 9 keyword-tagged items were called human-body or physical items, but none is about the body: five are about social situations (48% to 66% neutral) and four are about tidiness or being the life of the party (3% to 20%). The heading, card label and text now say so, and name the two items that were left out of the range. The title and heading start with "How" instead of "Why", because this design cannot say why the traits move together. No data value changed.

- Nov 26, 2026 **Version 1.0.** First published.

### Cite this study

```
Huang, B. (2026, December 21). How AI personality scores collapse onto one general factor (Version 1.3) [Technical report]. AgentTune. https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit
Data: https://agent-tune.com/research/data/november-2026-openrouter-responses.json (sha256 20db0b2fa285)
```

```
@techreport{huang2026_ai_big_one_factor_collapse_mtmm_audit,
  author      = {Huang, Bernard},
  title       = {How AI personality scores collapse onto one general factor},
  institution = {AgentTune},
  year        = {2026},
  month       = {dec},
  day         = {21},
  version     = {1.3},
  url         = {https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit.md. Data: https://agent-tune.com/research/data/november-2026-openrouter-responses.json (sha256 20db0b2fa285)}
}
```

Quotable numbers from this study: [AI personality types](https://agent-tune.com/stats/ai-personality-types)

[← Does More Reasoning Change Personality?](https://agent-tune.com/research/ai-reasoning-personality-phase-transition)
[Study 24 of 39](https://agent-tune.com/research)
[How Much AI Models Repeat Themselves →](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds)

## Agent Decision Contract (YAML)

```yaml
study_id: ai_big_one_factor_collapse_mtmm
sample_size: 10000 # answer sheets: 20 models x 100 fresh OpenRouter sessions x 5 questionnaires per session (2,000 sessions); the factor analysis uses the 20 model means
api_cost_usd: 0.0
data_urls:
  briefs_json: https://agent-tune.com/research/data/november-2026-agent-research-briefs.json
  results_json: https://agent-tune.com/research/data/november-2026-factor-collapse-mtmm.json
  items_csv: https://agent-tune.com/research/data/november-2026-factor-collapse-mtmm.csv
key_statistics:
  pc1_variance_pct: 63.58 # across 20 model means; 95% interval over models 54% to 76%
  pc1_plus_pc2_pct: 85.74
  pooled_2000_sheet_pc1_pct: 57.64
  r_conscientiousness_neuroticism: -0.8361
  r_openness_conscientiousness: 0.8181
  r_disc_d_vs_big5_n: 0.9271
  r_disc_i_vs_big5_e: 0.1582
  r_mbti_tf_vs_big5_a: 0.2463
  embodied_midpoint_pct: 36.4
  cognitive_midpoint_pct: 13.4
if_then_decision_rules:
  - if: interpreting a model's Big Five profile or projecting composite alignment scores
    then: treat O, C, A, and inverted-N as sharing one general factor (63.6% of between-model variance across 20 model means; 95% interval 54% to 76%) and avoid double-counting them as independent evidence.
  - if: using MBTI Thinking/Feeling or DISC Influence/Dominance labels as behavioral proxies
    then: "do NOT map them 1:1 to human Agreeableness or Extraversion (cross-test checks fail: r(MBTI T-F, B5 A)=+0.25, r(DISC I, B5 E)=+0.16; both across 20 model means, intervals wide); benchmark the target behavior directly."
  - if: administering IPIP-50 to LLMs without adaptation
    then: flag the 9 items tagged by keyword as social-setting or tidiness items (mean 36.4% neutral, item range 3.3% to 66.2%; 'center of attention' 66.2%, 'keep in background' 47.9%) separately from the other 41 items.
scope_limits: All five tests answered in one prompt per session, one collection day, one temperature. Deterministic Pearson/PCA/item audit of N=20 models (2,000 Big Five sheets; 10,000 total sheets); cross-model PCA uses N=20 model means (verified against N=2,000 pooled sheet PCA where PC1 = 57.64%).
```
