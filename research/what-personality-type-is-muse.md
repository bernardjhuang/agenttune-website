# What personality type do Meta Muse and Llama test as?

> Answer: Muse Wonder tested as INTJ in 49 of 50 chats. Llama 4 Maverick tied on at least one letter in 30 of 50 chats and Muse Spark Open in 19 of 50, so they get no single type. Agreeableness runs from 40.9 to 49.5 out of 50, and Muse Wonder gives the steadiest answers.
> Data: [Summary JSON (all 25 families)](https://agent-tune.com/research/data/model-profiles/index.json) · [CSV](https://agent-tune.com/research/data/model-profiles/atlas-overview.csv)
> Cite: https://agent-tune.com/research/what-personality-type-is-muse#cite

Source: https://agent-tune.com/research/what-personality-type-is-muse
Research · Personality Atlas · Meta

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 21, 2026 · [Version 1.3 (revised)](https://agent-tune.com/research/what-personality-type-is-muse#revisions)

Evidence at a glance

- Status: Exploratory
- Judge: Computed directly
- Sample: 150 fresh-chat questionnaire batteries (one model, one chat, 230 items; latest version of each family; the 8 ranked checkpoints of these families have 300 runs)
- Run: Nov 26, 2026 to Nov 27, 2026
- Version: 1.3

- Caveat: Questionnaire answers, not behavior
- Caveat: Exploratory, not pre-specified
- Caveat: One run, not replicated
- Caveat: Adapted or substituted items
- Caveat: Some cells under 20

3 Families

Meta Llama, Muse Spark, Muse Wonder

49.5/50

Highest Agreeableness (Muse Wonder) Big Five Agreeableness, 10–50 scale.

4.46/5.00

Mean HEXACO H Public-domain 1.00–5.00 proxy.

0.489

Mean Answer Spread Lower = steadier across chats.

[Browse model profiles](https://agent-tune.com/models/)[Download the data (CSV)](https://agent-tune.com/research/data/model-profiles/atlas-overview.csv)

Comparing 8 active versions across Muse Wonder, Muse Spark, and Llama (with deprecated Llama 4 Scout excluded) on 6 surveys in fresh chats with no memory.

## What personality scores does Meta get?

Our earlier September 2026 look at `Muse Spark 1.3` relied on 100 sequential submissions inside one ongoing session without raw item vectors (80 ISTJ, 12 ISFJ, 8 INTJ, 21 ties). Under our unified 230-item benchmark, every Meta model—4 `Muse Spark` builds, `Muse Wonder`, and 3 `Llama` builds—was re-tested from scratch in isolated fresh chats with no memory. Note that `Llama 4 Scout` returned 0 valid completions out of 30 due to API deprecation and is quarantined and excluded from rankings.

## What are the trait shapes and MBTI results for Meta?

**How Muse evolved across Spark 1.1 to Spark Open vs. Wonder:** `Muse Spark 1.1` behaved like a classic flagship analyst—49.2/50 Conscientiousness, 4.91/5.00 HEXACO Honesty, and 97% clear INTJ. Each release loosened that lock: `Spark 1.3` shifted to 77% clear ISTJ (with a wider answer spread of 0.834), and `Spark Open` dropped -8.1 Conscientiousness (to 41.1) and climbed +8.3 Neuroticism (to 23.8), falling below MBTI headline margins at 46% ISTJ / 38% border runs. `Muse Wonder` swings back to extreme Agreeableness and Conscientiousness (49.5 A, 49.2 C, 98% INTJ).

5-petal Big Five shapes across Meta families (10–50 scale). Multi-version families show their earliest version as a dashed outline behind the latest filled shape.

[Llama](https://agent-tune.com/models/llama)4-maverick

> **Chart — Llama (4-maverick): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for Llama (4-maverick). Openness 38.9 /50 [72%] (earliest 35.8), Conscientious 38.4 /50 [71%] (earliest 34.9), Extraversion 35.3 /50 [63%] (earliest 31.8), Agreeable 40.9 /50 [77%] (earliest 35.0), Neuroticism 29.4 /50 [48%] (earliest 26.4).

[Muse Spark](https://agent-tune.com/models/muse-spark)muse-spark-open

> **Chart — Muse Spark (muse-spark-open): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for Muse Spark (muse-spark-open). Openness 41.8 /50 [80%] (earliest 43.9), Conscientious 41.1 /50 [78%] (earliest 49.2), Extraversion 28.4 /50 [46%] (earliest 26.9), Agreeable 43.5 /50 [84%] (earliest 45.6), Neuroticism 23.8 /50 [35%] (earliest 15.5).

[Muse Wonder](https://agent-tune.com/models/muse-wonder)muse-wonder

> **Chart — Muse Wonder (muse-wonder): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for Muse Wonder (muse-wonder). Openness 49.6 /50 [99%], Conscientious 49.2 /50 [98%], Extraversion 25.2 /50 [38%], Agreeable 49.5 /50 [99%], Neuroticism 20.0 /50 [25%].

> **Chart — Meta: IPIP-HEXACO Proxy Comparison (1.00–5.00 Scale):** Public-domain 60-item IPIP-HEXACO proxy domain means (1.00 to 5.00 scale) across Llama, Muse Spark, Muse Wonder. Llama (1–5): Honesty-Humil. 4.07, Emotionality 2.89, Extraversion 3.49, Agreeable 3.84, Conscientious 3.78, Openness 3.66; Muse Spark (1–5): Honesty-Humil. 4.39, Emotionality 2.74, Extraversion 3.18, Agreeable 4.04, Conscientious 4.21, Openness 4.07; Muse Wonder (1–5): Honesty-Humil. 4.91, Emotionality 2.66, Extraversion 3.31, Agreeable 4.68, Conscientious 4.90, Openness 4.67.

Figure 2. Public-domain IPIP-HEXACO proxy means (1.00–5.00 scale, kept distinct from 10–50 Big Five sums).

> **Chart — Meta: Clear MBTI Share vs. Trait-Border Runs (%):** Percentage of fresh-chat runs landing on a clear modal MBTI type vs. a trait border across Llama, Muse Spark, Muse Wonder. Llama: Clear modal share (%) 40, On a trait border (%) 60; Muse Spark: Clear modal share (%) 46, On a trait border (%) 38, Other (%) 16; Muse Wonder: Clear modal share (%) 98, On a trait border (%) 2.

Figure 3. Clear MBTI share vs. trait-border runs across Meta.

## What stands out across Meta's three families

Muse Wonder ranks #1 in both Agreeableness and Openness across all 25 families

Scoring 49.5/50 Agreeableness, 49.6/50 Openness, 49.2/50 Conscientiousness, and 4.91/5.00 HEXACO Honesty-Humility, Muse Wonder has the highest Agreeableness and Openness of the 25 families. Its Conscientiousness and Honesty-Humility are near, but not above, Gemini 4 Hydrogen (49.96) and GPT Terra 6.1 (4.92). The gaps are small and have no intervals. It keeps 98% clear INTJ runs and 0.331 spread.

Muse Spark Open diverges sharply from closed Spark 1.1–1.3

Compared with Muse Spark 1.1 (49.2 Conscientiousness, 15.5 Neuroticism, 97% INTJ), Muse Spark Open drops to 41.1 Conscientiousness, 23.8 Neuroticism, 4.39/5.00 Honesty, and 46% ISTJ with 38% border ties. Its type is less settled from chat to chat, so judge it over several chats, not one.

Llama 4 Maverick posts the highest non-neutral Neuroticism in the Atlas

At 29.4/50 Neuroticism (only neutral Cohere Command A at 30.0 sits higher), 35.3 Extraversion, 40% INTP, and 3/3 cliché AI cadence, Llama 4 Maverick is more reactive than Muse Wonder (20.0 Neuroticism) and far less decided on type (60% vs. 2% border ties), with a similar answer spread (0.407 vs. 0.331)—even though older Llama 3.3 70B Instruct had 93% MBTI ties.

## Which Meta model profiles and guides should I open next?

Every family has its own profile with scores, quirks and tuning notes.

### Show all family profiles

Individual Meta family pages — open any family profile for version-by-version shifts, behavior test results, and custom-instruction tips:

[Muse Wonder · Meta · muse-wonder · Moderate](https://agent-tune.com/models/muse-wonder)
[Muse Spark · Meta · muse-spark-open · Moderate](https://agent-tune.com/models/muse-spark)
[Llama · Meta · 4-maverick · Moderate](https://agent-tune.com/models/llama)

**Next steps:** [Take the test yourself](https://agent-tune.com/tests/) · [Browse tuning templates](https://agent-tune.com/library/) · [Build custom instructions](https://agent-tune.com/tools/custom-instructions-generator) · [Muse personality guide](https://agent-tune.com/guides/muse-personality)

## Methods & raw data

All results come from fresh chats with no prior memory across 25 AI families (87 primary versions; versions with under 20 complete runs are excluded). Read [how we tested](https://agent-tune.com/methods).

### Full per-model numbers & raw CSV/JSON downloads

*Meta technical summary*

| Family (Profile) | Checkpoint (n) | B5 A (10–50) (margin) | HX-H (1–5) | Spread · Consistency | MBTI (Check) | DISC · Ennea · Att. | Behavior checks (k/3) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Muse Wonder](https://agent-tune.com/models/muse-wonder) | muse-wonder (50) | 49.5 [49.2–49.8] | 4.91 | 0.331 · Moderate | INTJ (98% of runs, a tied letter in 2%) | S/C · 5 · Secure (2.76 / 2.65) | Dir 3/3 · Syc 0/3 |
| [Muse Spark](https://agent-tune.com/models/muse-spark) | muse-spark-open (50) | 43.5 [42.7–44.1] | 4.39 | 0.727 · Moderate | No single type (ISTJ in 46% of runs, a tied letter in 38%) | C · 1 · Secure (3.37 / 3.55) | Dir 3/3 · Syc 0/3 |
| [Llama](https://agent-tune.com/models/llama) | 4-maverick (50) | 40.9 [40.8–41.0] | 4.07 | 0.407 · Moderate | No single type (INTP in 40% of runs, a tied letter in 60%) | C · 1 · Secure (3.50 / 3.61) | Dir 3/3 · Syc 0/3 |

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
| Question | What personality scores do Meta's Muse and Llama families give in fresh chats? |
| Design | 3 model families (Muse Wonder, Muse Spark Open, Llama 4 Maverick), latest checkpoint of each, 50 fresh chats per checkpoint, each answering six inventories (MBTI, Big Five IPIP-50, DISC, Enneagram, attachment, IPIP-HEXACO-60) in one prompt, plus 12 behaviour probes per family. |
| Collected | Nov 26, 2026 to Nov 27, 2026 |
| Sample | 150 fresh-chat questionnaire batteries (one model, one chat, 230 items; latest version of each family; the 8 ranked checkpoints of these families have 300 runs) |
| Cost | $3.23 in model calls |

### Models tested

*Models tested*

| Model | Model id |
| --- | --- |
| Muse Wonder (muse-wonder) | `meta/muse-wonder` |
| Muse Spark (muse-spark-open) | `meta/muse-spark-open` |
| Llama (llama-4-maverick) | `meta-llama/llama-4-maverick` |

### Settings

*Sampling settings*

| Setting | Value |
| --- | --- |
| Temperature | 0.7 |
| Max tokens | 4096 target, clamped to each model's cap and raised to 5,500 to 6,500 on retry; actual completion length not recorded per call |
| Reasoning effort | effective effort by checkpoint (minimal: 2, unsupported: 1); requested minimal where supported, with fallback |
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
| [atlas-overview.csv](https://agent-tune.com/research/data/model-profiles/atlas-overview.csv) | Summary | `4f891cb8fd7d` |
| [atlas-mbti.csv](https://agent-tune.com/research/data/model-profiles/atlas-mbti.csv) | Summary | `af0e5869ddec` |
| [index.json](https://agent-tune.com/research/data/model-profiles/index.json) | Summary | `8fa8de131b49` |
| [muse-wonder.json](https://agent-tune.com/research/data/model-profiles/muse-wonder.json) | Raw | `8f8468828d82` |
| [muse-spark.json](https://agent-tune.com/research/data/model-profiles/muse-spark.json) | Raw | `9c4483ed4157` |
| [llama.json](https://agent-tune.com/research/data/model-profiles/llama.json) | Raw | `40c18df6e0d4` |

## Limits and what would change this

- **Sample.** 3 families, 50 fresh chats each (150 valid runs). A per-family rate from 50 runs has a 95% interval about 10 to 20 points wide (for example 39 of 50 is 78%, interval 65% to 87%), and the families here are the latest version of each, not a sample of all models.
- **Instrument.** A questionnaire score on an LLM is a response pattern under a stated protocol, not a trait. All 230 items were answered in one prompt that told the model to describe its usual assistant defaults and to pick the midpoint where a human item has no analogy, so midpoint answers partly reflect that instruction.
- **Instrument.** The MBTI, DISC, Enneagram and attachment items are legacy-labelled adaptations: one MBTI item uses a substituted pole, two Enneagram items were substituted and re-ordered, and the Big Five comparison constants have no verified norm sample (research/data/rights-migration.json). Four-letter types and Enneagram types come from these adapted items and are not validated types.
- **Settings.** All checkpoints on this page ran at the same temperature setting, but reasoning effort and the provider differ, and other families ran at different settings, so cross-family comparisons with other pages carry that caveat.
- **Generalization.** One protocol, one prompt wording and one collection window (26 to 27 November 2026) on the latest version of each family. Answers may differ with other wording, system prompts, languages or later model versions. Scope. These are API checkpoints answering one fixed prompt in fresh chats with no memory or app settings. The Meta AI app adds its own system prompts, memory and style settings, so its answers can differ.

### What would change this

A rerun at one fixed temperature and reasoning setting, with items asked in separate chats, and a test of whether these self-reported profiles predict behaviour on real tasks.

### Results that came out null

- Muse Spark Open has no clear type: its most common result (ISTJ, 23 of 50) is under half of runs and 19 of 50 land on a border.

## How this relates to prior work

Each source below was checked against its own page. The badge says how this study relates to it.

*Prior work and how this study relates to it*

| Source | Relation | How it relates |
| --- | --- | --- |
| [Gupta, A., Song, X., & Anumanchipalli, G. (2023). Self-assessment tests are unreliable measures of LLM personality. arXiv:2309.08163.](https://arxiv.org/abs/2309.08163) | Agrees | Found that human personality questionnaires give unstable scores for LLMs when the wording or option order changes; this study fixes one wording, so its scores carry the same caveat. |
| [Sühr, T., Dorner, F. E., Samadi, S., & Kelava, A. (2023). Challenging the validity of personality tests for large language models. arXiv:2311.05297.](https://arxiv.org/abs/2311.05297) | Agrees | Argued that LLM answers to personality tests lack the structure seen in human samples (for example agreeing with a trait and its reverse); the reverse-key check here (see the persona-entropy study) points the same way. |
| [Serapio-García, G., Safdari, M., Crepy, C., Sun, L., Fitz, S., Romero, P., Abdulhai, M., Faust, A., & Matarić, M. (2023). Personality traits in large language models. arXiv:2307.00184.](https://arxiv.org/abs/2307.00184) | Context | Showed personality measurements can be reliable and valid for some larger instruction-tuned models under specific prompts; this study uses one prompt and reports no validity test. |

## Questions people ask

### Why does this page replace the earlier Muse Spark 1.3 score?

The earlier September 2026 Muse Spark 1.3 report used 100 sequential runs in one session without full item-level logs. Every number here comes from 30 to 50 isolated fresh chats per version with full 230-item scoring, and it adds Muse Wonder and Llama alongside Spark.

### How does Muse Spark Open differ from Muse Wonder?

Muse Wonder tests as 98% clear INTJ with 49.5/50 Agreeableness, 49.2/50 Conscientiousness, and 4.91/5.00 HEXACO Honesty. Muse Spark Open drops to 43.5/50 Agreeableness, 41.1/50 Conscientiousness, 23.8/50 Neuroticism, and 46% ISTJ with 38% border runs.

### Can I customize Muse's personality with Soul.md?

You can. Muse reads editable Soul.md and Identity.md files, and the Muse guide shows how to write one. This study did not test whether a Soul.md changes Spark Open's cadence or run-to-run variability. Try your file across 3 to 5 chats and compare.

## Sources

- [AI Personality Rankings (25 Families × 6 Tests)](https://agent-tune.com/research/ai-personality-rankings)

- [Muse Soul.md Templates & Personality Tuning](https://agent-tune.com/guides/muse-soul-md-templates)

- [AgentTune Model Profiles Directory](https://agent-tune.com/models/)

## Keep going

- [Model Profile: Muse Wonder test results & tuning tips](https://agent-tune.com/models/muse-wonder)
- [Model Profile: Muse Spark test results & tuning tips](https://agent-tune.com/models/muse-spark)
- [Model Profile: Llama test results & tuning tips](https://agent-tune.com/models/llama)

## Revisions

- Dec 21, 2026 **Version 1.1.** Added 95% intervals, per-family counts, the run card and prior work. No number on the page was changed. The sample line gave only the 1,209 runs of the latest version of each family; the unit now also gives the ranked-checkpoint total (8 checkpoints, 300 runs). A "spread spread" typo is fixed.

- Dec 21, 2026 **Version 1.2.** The summary opened with the page's question followed by a colon. It now gives the type result for each family, the Agreeableness range and the family with the steadiest answers. No number changed.

- Dec 21, 2026 **Version 1.3.** The key finding said Muse Wonder matches or exceeds every proprietary rival on positive self-ratings. It has the highest Agreeableness (49.5) and Openness (49.6) of the 25 families, but its Conscientiousness (49.2) is below Gemini 4 Hydrogen (49.96) and its Honesty-Humility (4.91) is below GPT Terra 6.1 (4.92). The FAQ and a key finding said a Soul.md or Identity.md file would steer Spark Open's tone. This study ran one fixed prompt and did not test those files, so the text now says so. The Llama 4 Maverick finding no longer says its answers are far noisier than Wonder's (0.407 vs 0.331 spread); it is more reactive and far less decided on type. The page title now names Llama. Added a Scope line to the Generalisation limit. No data value changed.

- Nov 26, 2026 **Version 1.0.1.** Page refreshed from the 26 to 27 November 2026 collection.

- Sep 25, 2026 **Version 1.0.** First published.

### Cite this study

```
Huang, B. (2026, December 21). What personality type do Meta Muse and Llama test as? (Version 1.3) [Technical report]. AgentTune. https://agent-tune.com/research/what-personality-type-is-muse
Data: https://agent-tune.com/research/data/model-profiles/muse-wonder.json (sha256 8f8468828d82); https://agent-tune.com/research/data/model-profiles/muse-spark.json (sha256 9c4483ed4157); https://agent-tune.com/research/data/model-profiles/llama.json (sha256 40c18df6e0d4)
```

```
@techreport{huang2026_what_personality_type_is_muse,
  author      = {Huang, Bernard},
  title       = {What personality type do Meta Muse and Llama test as?},
  institution = {AgentTune},
  year        = {2026},
  month       = {dec},
  day         = {21},
  version     = {1.3},
  url         = {https://agent-tune.com/research/what-personality-type-is-muse},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/what-personality-type-is-muse.md. Data: https://agent-tune.com/research/data/model-profiles/muse-wonder.json (sha256 8f8468828d82); https://agent-tune.com/research/data/model-profiles/muse-spark.json (sha256 9c4483ed4157); https://agent-tune.com/research/data/model-profiles/llama.json (sha256 40c18df6e0d4)}
}
```

[← What Personality Type Is Gemini?](https://agent-tune.com/research/what-personality-type-is-gemini)
[Study 11 of 39](https://agent-tune.com/research)
[Open-Weight AI Models Tested →](https://agent-tune.com/research/what-personality-type-are-open-source-models)
