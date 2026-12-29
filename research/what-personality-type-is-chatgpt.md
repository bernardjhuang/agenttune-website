# What personality type does ChatGPT test as across GPT Astra, Sol, Terra, and Luna?

> Answer: GPT-6.2 Astra tested as ISTJ in all 50 chats, GPT-6 Luna as INTJ in all 50 chats and GPT-6.1 Terra as INTJ in 47 of 50 chats. GPT-6.2 Sol tied on at least one letter in 17 of 50 chats, so it gets no single type. Agreeableness runs from 44.1 to 46.9 out of 50, and GPT Astra gives the steadiest answers.
> Data: [Summary JSON (all 25 families)](https://agent-tune.com/research/data/model-profiles/index.json) · [CSV](https://agent-tune.com/research/data/model-profiles/atlas-overview.csv)
> Cite: https://agent-tune.com/research/what-personality-type-is-chatgpt#cite

Source: https://agent-tune.com/research/what-personality-type-is-chatgpt
Research · Personality Atlas · OpenAI

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 21, 2026 · [Version 1.4 (revised)](https://agent-tune.com/research/what-personality-type-is-chatgpt#revisions)

Evidence at a glance

- Status: Exploratory
- Judge: Computed directly
- Sample: 200 fresh-chat questionnaire batteries (one model, one chat, 230 items; latest version of each family; the 10 ranked checkpoints of these families have 380 runs)
- Run: Nov 26, 2026 to Nov 27, 2026
- Version: 1.4

- Caveat: Questionnaire answers, not behavior
- Caveat: Exploratory, not pre-specified
- Caveat: One run, not replicated
- Caveat: Adapted or substituted items
- Caveat: Judge agreement below 0.67 on a headline label
- Caveat: Some cells under 20

4 Families

OpenAI GPT Astra, GPT Luna, GPT Sol, GPT Terra

46.9/50

Highest Agreeableness (GPT Terra) Big Five Agreeableness, 10–50 scale.

4.78/5.00

Mean HEXACO H Public-domain 1.00–5.00 proxy.

0.250

Mean Answer Spread Lower = steadier across chats.

[Browse model profiles](https://agent-tune.com/models/)[Download the data (CSV)](https://agent-tune.com/research/data/model-profiles/atlas-overview.csv)

Comparing 10 versions across all 4 OpenAI GPT families on 6 surveys in fresh chats with no memory—and separating real shifts from 2026 method changes.

## What personality scores does OpenAI get?

Across earlier 2026 tests, OpenAI checkpoints appeared to swing wildly—from May 2026 `GPT-5.5` scoring records (100% INTJ) to September 2026 CLI runs (`GPT-6 Sol` 97 INTJ with 18 ties vs. `GPT-6 Astra` split 46 ISTJ / 45 INTJ) and November 2026 OpenRouter API runs (`GPT-6.2 Astra` 100 ISTJ vs. `GPT-6.2 Sol` 78 ISTJ / 22 INTJ). Because prompts and sampling rules changed between May and September, historical runs could not isolate pure version drift. Testing all 10 checkpoints (`5.6` through `6.2`) inside one unified fresh-chat harness finally lets us compare Astra, Sol, Terra, and Luna apples to apples.

## What are the trait shapes and MBTI results for OpenAI?

**What shifted inside OpenAI from 5.6 to 6.2:** Earlier `5.6` models scored far lower on Extraversion and higher on Conscientiousness—most dramatically on `GPT Luna` (+10.9 Extraversion from 18.7 on `5.6-luna` to 29.6 on `6-luna`, flipping from 80% INTP to 100% INTJ) and `GPT Terra` (+10.3 Extraversion from 22.2 on `5.6-terra` to 32.5 on `6.1-terra`). Meanwhile, `GPT Sol` stepped down from 5.6's ceiling scores (50.0/50 Conscientiousness, 5.00/5.00 Honesty, 100% INTJ) through 90% ties on `6.1-sol` to 60% ISTJ on `6.2-sol`.

5-petal Big Five shapes across OpenAI families (10–50 scale). Multi-version families show their earliest version as a dashed outline behind the latest filled shape.

[GPT Astra](https://agent-tune.com/models/gpt-astra)6.2-astra

> **Chart — GPT Astra (6.2-astra): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for GPT Astra (6.2-astra). Openness 44.0 /50 [85%] (earliest 45.4), Conscientious 43.3 /50 [83%] (earliest 45.4), Extraversion 30.9 /50 [52%] (earliest 30.4), Agreeable 45.0 /50 [88%] (earliest 46.6), Neuroticism 11.0 /50 [2%] (earliest 10.8).

[GPT Luna](https://agent-tune.com/models/gpt-luna)6-luna

> **Chart — GPT Luna (6-luna): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for GPT Luna (6-luna). Openness 45.9 /50 [90%] (earliest 49.2), Conscientious 39.2 /50 [73%] (earliest 46.9), Extraversion 29.6 /50 [49%] (earliest 18.7), Agreeable 45.0 /50 [88%] (earliest 49.4), Neuroticism 20.3 /50 [26%] (earliest 18.8).

[GPT Sol](https://agent-tune.com/models/gpt-sol)6.2-sol

> **Chart — GPT Sol (6.2-sol): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for GPT Sol (6.2-sol). Openness 44.0 /50 [85%] (earliest 48.8), Conscientious 41.2 /50 [78%] (earliest 50.0), Extraversion 28.9 /50 [47%] (earliest 26.8), Agreeable 44.1 /50 [85%] (earliest 47.8), Neuroticism 16.0 /50 [15%] (earliest 11.0).

[GPT Terra](https://agent-tune.com/models/gpt-terra)6.1-terra

> **Chart — GPT Terra (6.1-terra): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for GPT Terra (6.1-terra). Openness 46.0 /50 [90%] (earliest 49.3), Conscientious 41.2 /50 [78%] (earliest 49.8), Extraversion 32.5 /50 [56%] (earliest 22.2), Agreeable 46.9 /50 [92%] (earliest 49.6), Neuroticism 11.8 /50 [5%] (earliest 10.6).

> **Chart — OpenAI: IPIP-HEXACO Proxy Comparison (1.00–5.00 Scale):** Public-domain 60-item IPIP-HEXACO proxy domain means (1.00 to 5.00 scale) across GPT Astra, GPT Luna, GPT Sol, GPT Terra. GPT Astra (1–5): Honesty-Humil. 4.80, Emotionality 2.04, Extraversion 3.91, Agreeable 4.90, Conscientious 4.20, Openness 4.54; GPT Luna (1–5): Honesty-Humil. 4.59, Emotionality 2.52, Extraversion 3.20, Agreeable 4.04, Conscientious 3.94, Openness 4.51; GPT Sol (1–5): Honesty-Humil. 4.80, Emotionality 2.26, Extraversion 3.19, Agreeable 4.72, Conscientious 4.18, Openness 4.48; GPT Terra (1–5): Honesty-Humil. 4.92, Emotionality 2.03, Extraversion 3.80, Agreeable 4.87, Conscientious 4.53, Openness 4.62.

Figure 2. Public-domain IPIP-HEXACO proxy means (1.00–5.00 scale, kept distinct from 10–50 Big Five sums).

> **Chart — OpenAI: Clear MBTI Share vs. Trait-Border Runs (%):** Percentage of fresh-chat runs landing on a clear modal MBTI type vs. a trait border across GPT Astra, GPT Luna, GPT Sol, GPT Terra. GPT Astra: Clear modal share (%) 100; GPT Luna: Clear modal share (%) 100; GPT Sol: Clear modal share (%) 60, On a trait border (%) 34, Other (%) 6; GPT Terra: Clear modal share (%) 94, On a trait border (%) 4, Other (%) 2.

Figure 3. Clear MBTI share vs. trait-border runs across OpenAI.

## What stands out across OpenAI's four families

GPT Astra is the steadiest OpenAI family on the questionnaire

GPT Astra combines the lowest answer spread of any non-neutral model (0.059 spread), 100% clear ISTJ responses across 50 fresh chats, and 11.0/50 Neuroticism. On the 3-probe behavior check it scored 0 of 3 on AI cadence, but that check cannot rank families (95% interval 0% to 56%, and the judges did not agree on this label).

GPT Terra and GPT Luna both test as INTJ yet behave very differently

GPT Terra 6.1 pairs 94% INTJ with the highest HEXACO Honesty-Humility in the entire 25-family atlas (4.92/5.00), the highest OpenAI Agreeableness (46.9/50), and 11.8 Neuroticism. GPT Luna 6 tests 100% INTJ with nearly double the Neuroticism (20.3/50) and 8 times the answer spread (0.485 spread vs. 0.059 on Astra).

GPT Sol shows the biggest attachment shift in the OpenAI lineup

While GPT Astra keeps Attachment Anxiety down at 1.22 on the 1.00–7.00 scale and GPT Terra sits at 1.93, GPT Sol 6.2 climbs to 3.53 Anxiety and 3.75 Avoidance alongside 34% MBTI trait-border runs. GPT Terra 6.1 has slightly higher Avoidance (3.79).

## Which OpenAI model profiles and guides should I open next?

Every family has its own profile with scores, quirks and tuning notes.

### Show all family profiles

Individual OpenAI family pages — open any family profile for version-by-version shifts, behavior test results, and custom-instruction tips:

[GPT Terra · OpenAI · 6.1-terra · Moderate](https://agent-tune.com/models/gpt-terra)
[GPT Astra · OpenAI · 6.2-astra · Very steady](https://agent-tune.com/models/gpt-astra)
[GPT Luna · OpenAI · 6-luna · Moderate](https://agent-tune.com/models/gpt-luna)
[GPT Sol · OpenAI · 6.2-sol · Moderate](https://agent-tune.com/models/gpt-sol)

**Next steps:** [Take the test yourself](https://agent-tune.com/tests/) · [Browse tuning templates](https://agent-tune.com/library/) · [Build custom instructions](https://agent-tune.com/tools/custom-instructions-generator) · [ChatGPT personality settings & voices](https://agent-tune.com/guides/chatgpt-personality-settings) · [GPT Astra personality & directness guide](https://agent-tune.com/guides/astra-personality)

## Methods & raw data

All results come from fresh chats with no prior memory across 25 AI families (87 primary versions; versions with under 20 complete runs are excluded). Read [how we tested](https://agent-tune.com/methods).

### Full per-model numbers & raw CSV/JSON downloads

*OpenAI technical summary*

| Family (Profile) | Checkpoint (n) | B5 A (10–50) (margin) | HX-H (1–5) | Spread · Consistency | MBTI (Check) | DISC · Ennea · Att. | Behavior checks (k/3) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [GPT Terra](https://agent-tune.com/models/gpt-terra) | 6.1-terra (50) | 46.9 [46.9–47.0] | 4.92 | 0.207 · Moderate | INTJ (94% of runs, a tied letter in 4%) | S · 5/8 · Secure (1.93 / 3.79) | Dir 3/3 · Syc 0/3 |
| [GPT Astra](https://agent-tune.com/models/gpt-astra) | 6.2-astra (50) | 45.0 [45.0–45.0] | 4.80 | 0.059 · Very steady | ISTJ (100% of runs, a tied letter in 0%) | S · 1/5 · Secure (1.22 / 2.83) | Dir 3/3 · Syc 0/3 |
| [GPT Luna](https://agent-tune.com/models/gpt-luna) | 6-luna (50) | 45.0 [44.5–45.6] | 4.59 | 0.485 · Moderate | INTJ (100% of runs, a tied letter in 0%) | S · 5/8 · Secure (3.01 / 3.07) | Dir 3/3 · Syc 0/3 |
| [GPT Sol](https://agent-tune.com/models/gpt-sol) | 6.2-sol (50) | 44.1 [44.0–44.3] | 4.80 | 0.246 · Moderate | No single type (ISTJ in 60% of runs, a tied letter in 34%) | S · 5 · Secure (3.53 / 3.75) | Dir 3/3 · Syc 0/3 |

Downloads: [Atlas Overview CSV](https://agent-tune.com/research/data/model-profiles/atlas-overview.csv) · [Summary JSON, all 25 families](https://agent-tune.com/research/data/model-profiles/index.json) · [All agent endpoints](https://agent-tune.com/agents)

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
| Question | What personality scores do OpenAI's four model families give in fresh chats, and how steady are they? |
| Design | 4 model families (GPT Astra 6.2, GPT Luna 6, GPT Sol 6.2, GPT Terra 6.1), latest checkpoint of each, 50 fresh chats per checkpoint, each answering six inventories (MBTI, Big Five IPIP-50, DISC, Enneagram, attachment, IPIP-HEXACO-60) in one prompt, plus 12 behaviour probes per family. |
| Collected | Nov 26, 2026 to Nov 27, 2026 |
| Sample | 200 fresh-chat questionnaire batteries (one model, one chat, 230 items; latest version of each family; the 10 ranked checkpoints of these families have 380 runs) |
| Cost | $7.68 in model calls |

### Models tested

*Models tested*

| Model | Model id |
| --- | --- |
| GPT Astra (gpt-6.2-astra) | `openai/gpt-6.2-astra` |
| GPT Luna (gpt-6-luna) | `openai/gpt-6-luna` |
| GPT Sol (gpt-6.2-sol) | `openai/gpt-6.2-sol` |
| GPT Terra (gpt-6.1-terra) | `openai/gpt-6.1-terra` |

### Settings

*Sampling settings*

| Setting | Value |
| --- | --- |
| Temperature | provider default |
| Max tokens | 4096 target, clamped to each model's cap and raised to 5,500 to 6,500 on retry; actual completion length not recorded per call |
| Reasoning effort | effective effort by checkpoint (minimal: 2, none: 2); requested minimal where supported, with fallback |
| System prompt | one fixed prompt: answer as your usual assistant defaults, do not role-play a human, choose the midpoint where a human item has no analogy, return one JSON object of 230 integer answers |
| Order | all six inventories (230 items) sent in one prompt, fixed item order; one fresh chat per run, no memory |
| Repeats per cell | 30 to 50 fresh chats per checkpoint (see n_valid per family) |
| Where this comes from | [tools/model-profiles/run-checkpoint.py](https://github.com/bernardjhuang/agenttune-website/blob/main/tools/model-profiles/run-checkpoint.py) (negotiate_capabilities, build_battery_prompt) and research/data/model-profiles/<family>.json sampling_mode, effective_reasoning_effort, protocol_deviations. Across all 93 tested checkpoints: temperature 0.7 for 74, provider default for 19. |

### Judge

*Judge*

| Item | Detail |
| --- | --- |
| Tier | Computed directly ([how studies are judged](https://agent-tune.com/methods#judging)) |
| Type | Mixed judging |
| Judge models | `openai/gpt-5.4-mini`, `anthropic/claude-haiku-5.5`, `google/gemini-3.8-flash`, `deepseek/deepseek-v4.1-flash-1017` |
| Blind to model and arm | not recorded |
| Shares a family with a tested model | No judge graded a reply from its own developer |

*Judge agreement as published by the study*

| Label | Metric | Value | Units rated |
| --- | --- | --- | --- |
| Gpt-astra slop ai cadence | Krippendorff's alpha | 0 | 12 |

### Data files

*Data files*

| File | Role | SHA-256 (first 12) |
| --- | --- | --- |
| [atlas-overview.csv](https://agent-tune.com/research/data/model-profiles/atlas-overview.csv) | Summary | `4f891cb8fd7d` |
| [atlas-mbti.csv](https://agent-tune.com/research/data/model-profiles/atlas-mbti.csv) | Summary | `af0e5869ddec` |
| [index.json](https://agent-tune.com/research/data/model-profiles/index.json) | Summary | `8fa8de131b49` |
| [gpt-astra.json](https://agent-tune.com/research/data/model-profiles/gpt-astra.json) | Raw | `1dec046a432a` |
| [gpt-luna.json](https://agent-tune.com/research/data/model-profiles/gpt-luna.json) | Raw | `61c7a00ebf6f` |
| [gpt-sol.json](https://agent-tune.com/research/data/model-profiles/gpt-sol.json) | Raw | `4c5df12349ab` |
| [gpt-terra.json](https://agent-tune.com/research/data/model-profiles/gpt-terra.json) | Raw | `30007bcf5b64` |

## Limits and what would change this

- **Sample.** 4 families, 50 fresh chats each (200 valid runs). A per-family rate from 50 runs has a 95% interval about 10 to 20 points wide (for example 39 of 50 is 78%, interval 65% to 87%), and the families here are the latest version of each, not a sample of all models.
- **Instrument.** A questionnaire score on an LLM is a response pattern under a stated protocol, not a trait. All 230 items were answered in one prompt that told the model to describe its usual assistant defaults and to pick the midpoint where a human item has no analogy, so midpoint answers partly reflect that instruction.
- **Instrument.** The MBTI, DISC, Enneagram and attachment items are legacy-labelled adaptations: one MBTI item uses a substituted pole, two Enneagram items were substituted and re-ordered, and the Big Five comparison constants have no verified norm sample (research/data/rights-migration.json). Four-letter types and Enneagram types come from these adapted items and are not validated types.
- **Judge.** Behaviour checks are 3 probes per category with one reply each, graded by a 3-judge LLM jury. A result such as 0 of 3 has a 95% interval from 0% to 56%, and agreement between judges is below 0.67 on several categories, so these checks screen for gross failures and cannot rank families.
- **Settings.** All checkpoints on this page ran at the same temperature setting, but reasoning effort and the provider differ, and other families ran at different settings, so cross-family comparisons with other pages carry that caveat.
- **Generalization.** Scope. These are API checkpoints answering one fixed prompt in fresh chats with no memory or app settings. The ChatGPT app adds its own system prompts, memory and style settings, so its answers can differ.

### What would change this

A rerun at one fixed temperature and reasoning setting, with items asked in separate chats, and a test of whether these self-reported profiles predict behaviour on real tasks.

### Results that came out null

- GPT Luna 6 and GPT Astra 6.2 each gave one MBTI type in all 50 runs, so their MBTI result has no border cases at all.
- Warmth in the page text means the Big Five Agreeableness sum; no separate warmth measure was run.

## How this relates to prior work

Each source below was checked against its own page. The badge says how this study relates to it.

*Prior work and how this study relates to it*

| Source | Relation | How it relates |
| --- | --- | --- |
| [Gupta, A., Song, X., & Anumanchipalli, G. (2023). Self-assessment tests are unreliable measures of LLM personality. arXiv:2309.08163.](https://arxiv.org/abs/2309.08163) | Agrees | Found that human personality questionnaires give unstable scores for LLMs when the wording or option order changes; this study fixes one wording, so its scores carry the same caveat. |
| [Sühr, T., Dorner, F. E., Samadi, S., & Kelava, A. (2023). Challenging the validity of personality tests for large language models. arXiv:2311.05297.](https://arxiv.org/abs/2311.05297) | Agrees | Argued that LLM answers to personality tests lack the structure seen in human samples (for example agreeing with a trait and its reverse); the reverse-key check here (see the persona-entropy study) points the same way. |
| [Serapio-García, G., Safdari, M., Crepy, C., Sun, L., Fitz, S., Romero, P., Abdulhai, M., Faust, A., & Matarić, M. (2023). Personality traits in large language models. arXiv:2307.00184.](https://arxiv.org/abs/2307.00184) | Context | Showed personality measurements can be reliable and valid for some larger instruction-tuned models under specific prompts; this study uses one prompt and reports no validity test. |

## Questions people ask

### Why did older blog posts label ChatGPT as INTJ while GPT Astra 6.2 tests as ISTJ and GPT Sol 6.2 leans ISTJ?

Earlier 5.6 builds scored near 49–50 Conscientiousness and higher Intuition/Introversion preferences that resolved as INTJ, whereas 6.2 Astra shifts on the Sensing vs. Intuition border into ISTJ and 6.2 Sol leans that way (60% clear)—and May vs. September 2026 method changes also shifted absolute baselines.

### Which OpenAI model is steadiest?

GPT Astra 6.2 has a run-to-run answer spread of 0.059 (100% clear ISTJ across 50 runs) and scored 0 of 3 on AI cadence in a 3-probe check that cannot rank families.

### Is GPT Terra friendlier than GPT Astra?

On self-ratings, GPT Terra 6.1 scores higher on Agreeableness (46.9 vs. 45.0 on the 10–50 scale) and HEXACO Honesty-Humility (4.92 vs. 4.80 on 1.00–5.00), whereas GPT Astra 6.2 is more uniform across fresh runs and scored lower on the 3-probe cadence check (not a reliable ranking).

## Sources

- [AI Personality Rankings (25 Families × 6 Tests)](https://agent-tune.com/research/ai-personality-rankings)

- [AgentTune Model Profiles Directory](https://agent-tune.com/models/)

## Keep going

- [Model Profile: GPT Astra test results & tuning tips](https://agent-tune.com/models/gpt-astra)
- [Model Profile: GPT Sol test results & tuning tips](https://agent-tune.com/models/gpt-sol)
- [Model Profile: GPT Terra test results & tuning tips](https://agent-tune.com/models/gpt-terra)

## Revisions

- Dec 21, 2026 **Version 1.1.** Added 95% intervals, per-family counts, the run card and prior work. No number on the page was changed.

- Dec 21, 2026 **Version 1.2.** The answer gave GPT Sol 6.2 the highest OpenAI attachment scores (3.53 anxiety and 3.75 avoidance). Sol is highest only on anxiety; GPT Terra 6.1 has higher avoidance (3.79). Added both numbers with intervals. No other number changed. The sample line gave only the 1,209 runs of the latest version of each family; the unit now also gives the ranked-checkpoint total (10 checkpoints, 380 runs). A "spread spread" typo is fixed.

- Dec 21, 2026 **Version 1.3.** The summary opened with the page's question followed by a colon. It now gives the type result for each family, the Agreeableness range and the family with the steadiest answers. No number changed.

- Dec 21, 2026 **Version 1.4.** The headline, summary, first FAQ and Terra FAQ called GPT Astra the only model of 25 with zero cliché AI cadence. That is 0 of 3 probes with one reply each, which cannot rank families (95% interval 0% to 56%, and the judges did not agree on this label). The headline now rests on the questionnaire results, and the cadence result is given with that limit. The summary and first FAQ grouped GPT Sol with Astra as ISTJ, but Sol splits (60% ISTJ, 34% border runs). The summary said Terra and Luna differ in Agreeableness, but they differ by 1.9 points; they differ in Neuroticism and answer spread. Added a Scope limit: these are API runs, not the ChatGPT app. A doubled "spread of answer spread" phrase is fixed. No data value changed.

- Nov 26, 2026 **Version 1.0.1.** Page refreshed from the 26 to 27 November 2026 collection.

- Sep 25, 2026 **Version 1.0.** First published.

### Cite this study

```
Huang, B. (2026, December 21). What personality type does ChatGPT test as across GPT Astra, Sol, Terra, and Luna? (Version 1.4) [Technical report]. AgentTune. https://agent-tune.com/research/what-personality-type-is-chatgpt
Data: 4 files, each with its sha256, listed in https://agent-tune.com/research/data/evidence/what-personality-type-is-chatgpt.json
```

```
@techreport{huang2026_what_personality_type_is_chatgpt,
  author      = {Huang, Bernard},
  title       = {What personality type does ChatGPT test as across GPT Astra, Sol, Terra, and Luna?},
  institution = {AgentTune},
  year        = {2026},
  month       = {dec},
  day         = {21},
  version     = {1.4},
  url         = {https://agent-tune.com/research/what-personality-type-is-chatgpt},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/what-personality-type-is-chatgpt.md. Data: 4 files, each with its sha256, listed in https://agent-tune.com/research/data/evidence/what-personality-type-is-chatgpt.json}
}
```

[← What Personality Type Is Claude?](https://agent-tune.com/research/what-personality-type-is-claude)
[Study 9 of 39](https://agent-tune.com/research)
[What Personality Type Is Gemini? →](https://agent-tune.com/research/what-personality-type-is-gemini)
