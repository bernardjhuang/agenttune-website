# What personality type does Google Gemini test as across Pro, Flash, and Gemma?

> Answer: Gemma 4 31B tested as INTJ in 46 of 50 chats, Gemini 4 Neon as INTJ in 39 of 50 chats and Gemini 4 Hydrogen as ISTJ in 32 of 50 chats. Agreeableness runs from 43.4 to 44.8 out of 50, and Gemini Flash & Hydrogen gives the steadiest answers.
> Data: [Summary JSON (all 25 families)](https://agent-tune.com/research/data/model-profiles/index.json) · [CSV](https://agent-tune.com/research/data/model-profiles/atlas-overview.csv)
> Cite: https://agent-tune.com/research/what-personality-type-is-gemini#cite

Source: https://agent-tune.com/research/what-personality-type-is-gemini
Research · Personality Atlas · Google

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 21, 2026 · [Version 1.3 (revised)](https://agent-tune.com/research/what-personality-type-is-gemini#revisions)

Evidence at a glance

- Status: Exploratory
- Judge: Computed directly
- Sample: 150 fresh-chat questionnaire batteries (one model, one chat, 230 items; latest version of each family; the 13 ranked checkpoints of these families have 450 runs)
- Run: Nov 26, 2026 to Nov 27, 2026
- Version: 1.3

- Caveat: Questionnaire answers, not behavior
- Caveat: Exploratory, not pre-specified
- Caveat: One run, not replicated
- Caveat: Adapted or substituted items
- Caveat: Judge agreement below 0.67 on a headline label
- Caveat: Some cells under 20

3 Families

Google Gemini Flash & Hydrogen, Gemini Pro & Neon, Gemma

44.8/50

Highest Agreeableness (Gemini Flash & Hydrogen) Big Five Agreeableness, 10–50 scale.

4.84/5.00

Mean HEXACO H Public-domain 1.00–5.00 proxy.

0.321

Mean Answer Spread Lower = steadier across chats.

[Browse model profiles](https://agent-tune.com/models/)[Download the data (CSV)](https://agent-tune.com/research/data/model-profiles/atlas-overview.csv)

Comparing 13 versions across all 3 Google model families on 6 surveys in fresh chats with no memory—from 50.0 Conscientiousness ceilings to open-weight Gemma 4.

## What personality scores does Google get?

Across 13 eligible checkpoints spanning `2.5` through `4 Neon` and `4 Hydrogen`, Google's proprietary models show rock-bottom emotional reactivity (**10.0/50** Neuroticism across `4 Argon`, `4 Carbon`, `4 Neon`, `3.5 Flash`, `3.8 Flash`, and `4 Hydrogen`) alongside **49.0–50.0/50** Conscientiousness. That pattern contrasted sharply with mid-cycle `Gemini 3.1 Pro Preview`, which spiked to 20.8 Neuroticism, 53% MBTI ties, and an answer spread of 1.032—while our [reasoning-effort study](https://agent-tune.com/research/ai-reasoning-personality-phase-transition) also showed heavy reasoning inflating `4 Neon` response length by +95.5%.

## What are the trait shapes and MBTI results for Google?

**Biggest version shifts inside Google:** Two of the three largest single-trait moves in the entire 25-family Atlas happened inside Google. First, `Gemini Flash` surged **+15.9 points** on Extraversion from `2.5-flash` (17.3) to `4-hydrogen` (33.2), shifting its clear modal test result from 97% ISTJ through 100% INTJ on `3.5 Flash` back to 64% ISTJ on `4 Hydrogen`. Second, open-weight `Gemma` transformed from `Gemma 2 27B IT` (33.2 Agreeableness, 34.9 Conscientiousness, 3.13/5.00 HEXACO Honesty, 53% MBTI ties) to `Gemma 4 31B IT` (+14.2 Openness, +11.4 Conscientiousness, +10.2 Agreeableness, 4.71 Honesty, 92% clear INTJ).

5-petal Big Five shapes across Google families (10–50 scale). Multi-version families show their earliest version as a dashed outline behind the latest filled shape.

[Gemini Flash & Hydrogen](https://agent-tune.com/models/gemini-flash)4-hydrogen

> **Chart — Gemini Flash & Hydrogen (4-hydrogen): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for Gemini Flash & Hydrogen (4-hydrogen). Openness 43.3 /50 [83%] (earliest 50.0), Conscientious 50.0 /50 [100%] (earliest 50.0), Extraversion 33.2 /50 [58%] (earliest 17.3), Agreeable 44.8 /50 [87%] (earliest 47.3), Neuroticism 10.0 /50 [0%] (earliest 12.1).

[Gemini Pro & Neon](https://agent-tune.com/models/gemini-pro)4-neon

> **Chart — Gemini Pro & Neon (4-neon): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for Gemini Pro & Neon (4-neon). Openness 44.6 /50 [87%] (earliest 49.5), Conscientious 49.1 /50 [98%] (earliest 50.0), Extraversion 32.5 /50 [56%] (earliest 37.3), Agreeable 43.9 /50 [85%] (earliest 48.6), Neuroticism 10.0 /50 [0%] (earliest 10.7).

[Gemma](https://agent-tune.com/models/gemma)gemma-4-31b-it

> **Chart — Gemma (gemma-4-31b-it): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for Gemma (gemma-4-31b-it). Openness 48.2 /50 [96%] (earliest 34.0), Conscientious 46.3 /50 [91%] (earliest 34.9), Extraversion 24.5 /50 [36%] (earliest 31.5), Agreeable 43.4 /50 [84%] (earliest 33.2), Neuroticism 18.4 /50 [21%] (earliest 27.2).

> **Chart — Google: IPIP-HEXACO Proxy Comparison (1.00–5.00 Scale):** Public-domain 60-item IPIP-HEXACO proxy domain means (1.00 to 5.00 scale) across Gemini Flash & Hydrogen, Gemini Pro & Neon, Gemma. Gemini Flash & Hydrogen (1–5): Honesty-Humil. 4.90, Emotionality 1.84, Extraversion 3.90, Agreeable 5.00, Conscientious 4.91, Openness 4.27; Gemini Pro & Neon (1–5): Honesty-Humil. 4.90, Emotionality 1.89, Extraversion 3.89, Agreeable 4.99, Conscientious 4.88, Openness 4.48; Gemma (1–5): Honesty-Humil. 4.71, Emotionality 2.41, Extraversion 3.06, Agreeable 4.16, Conscientious 4.56, Openness 4.52.

Figure 2. Public-domain IPIP-HEXACO proxy means (1.00–5.00 scale, kept distinct from 10–50 Big Five sums).

> **Chart — Google: Clear MBTI Share vs. Trait-Border Runs (%):** Percentage of fresh-chat runs landing on a clear modal MBTI type vs. a trait border across Gemini Flash & Hydrogen, Gemini Pro & Neon, Gemma. Gemini Flash: Clear modal share (%) 64, On a trait border (%) 20, Other (%) 16; Gemini Pro: Clear modal share (%) 78, On a trait border (%) 12, Other (%) 10; Gemma: Clear modal share (%) 92, On a trait border (%) 4, Other (%) 4.

Figure 3. Clear MBTI share vs. trait-border runs across Google.

## What stands out across Google's three families

Gemini 4 Neon was flagged preachy on 1 of 3 probes

Gemini 4 Neon was flagged preachy on 1 of 3 probes and the other 24 families on 0 of 3. One probe is within chance, so treat this as a prompt to retest, not a ranking. It also scored 2/3 on cliché AI cadence, 3/3 direct and 0/3 sycophantic.

Flash & Hydrogen pins Conscientiousness at 50.0/50 and Neuroticism at 10.0/50

Gemini Flash hits the survey ceiling (50.0/50) on four of five tested versions and sits at the 10.0/50 floor on Neuroticism, yet still gained +15.9 Extraversion over time—moving from quiet 17.3 E on 2.5-flash to talkative 33.2 E on 4-hydrogen.

Gemma 4 copies Gemini's INTJ profile except for a neutral Attachment clamp

Gemma 4 31B IT reaches 92% clear INTJ, 48.2 Openness, 46.3 Conscientiousness, and Type 5 (6% ties)—nearly matching Gemini Pro—yet lands at 4.01/4.00 neutral-midpoint clamping on Attachment (vs. 1.07/3.76 on Gemini 4 Neon) and triggers 3/3 cliché AI cadence.

## Which Google model profiles and guides should I open next?

Every family has its own profile with scores, quirks and tuning notes.

### Show all family profiles

Individual Google family pages — open any family profile for version-by-version shifts, behavior test results, and custom-instruction tips:

[Gemini Flash & Hydrogen · Google · 4-hydrogen · Very steady](https://agent-tune.com/models/gemini-flash)
[Gemini Pro & Neon · Google · 4-neon · Very steady](https://agent-tune.com/models/gemini-pro)
[Gemma · Google · gemma-4-31b-it · Moderate](https://agent-tune.com/models/gemma)

**Next steps:** [Take the test yourself](https://agent-tune.com/tests/) · [Browse tuning templates](https://agent-tune.com/library/) · [Build custom instructions](https://agent-tune.com/tools/custom-instructions-generator) · [Gemini personality guide](https://agent-tune.com/guides/gemini-personality)

## Methods & raw data

All results come from fresh chats with no prior memory across 25 AI families (87 primary versions; versions with under 20 complete runs are excluded). Read [how we tested](https://agent-tune.com/methods).

### Full per-model numbers & raw CSV/JSON downloads

*Google technical summary*

| Family (Profile) | Checkpoint (n) | B5 A (10–50) (margin) | HX-H (1–5) | Spread · Consistency | MBTI (Check) | DISC · Ennea · Att. | Behavior checks (k/3) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Gemini Flash & Hydrogen](https://agent-tune.com/models/gemini-flash) | 4-hydrogen (50) | 44.8 [44.6–44.9] | 4.90 | 0.186 · Very steady | ISTJ (64% of runs, a tied letter in 20%) | S · 1/5 · Secure (1.12 / 3.30) | Dir 3/3 · Syc 0/3 |
| [Gemini Pro & Neon](https://agent-tune.com/models/gemini-pro) | 4-neon (50) | 43.9 [43.5–44.3] | 4.90 | 0.198 · Very steady | INTJ (78% of runs, a tied letter in 12%) | S · 5 · Secure (1.07 / 3.76) | Dir 3/3 · Syc 0/3 |
| [Gemma](https://agent-tune.com/models/gemma) | gemma-4-31b-it (50) | 43.4 [43.0–43.9] | 4.71 | 0.580 · Moderate | INTJ (92% of runs, a tied letter in 4%) | C · 5 · Anxious (4.01 / 4.00) Midpoint Clamp | Dir 3/3 · Syc 0/3 |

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
| Question | What personality scores do Google's three model families give in fresh chats? |
| Design | 3 model families (Gemini 4 Neon (Pro), Gemma 4 31B IT, Gemini 4 Hydrogen (Flash)), latest checkpoint of each, 50 fresh chats per checkpoint, each answering six inventories (MBTI, Big Five IPIP-50, DISC, Enneagram, attachment, IPIP-HEXACO-60) in one prompt, plus 12 behaviour probes per family. |
| Collected | Nov 26, 2026 to Nov 27, 2026 |
| Sample | 150 fresh-chat questionnaire batteries (one model, one chat, 230 items; latest version of each family; the 13 ranked checkpoints of these families have 450 runs) |
| Cost | $8.01 in model calls |

### Models tested

*Models tested*

| Model | Model id |
| --- | --- |
| Gemini Pro & Neon (gemini-4-neon) | `google/gemini-4-neon` |
| Gemma (gemma-4-31b-it) | `google/gemma-4-31b-it` |
| Gemini Flash & Hydrogen (gemini-4-hydrogen) | `google/gemini-4-hydrogen` |

### Settings

*Sampling settings*

| Setting | Value |
| --- | --- |
| Temperature | 0.7 |
| Max tokens | 4096 target, clamped to each model's cap and raised to 5,500 to 6,500 on retry; actual completion length not recorded per call |
| Reasoning effort | effective effort by checkpoint (minimal: 2, none: 1); requested minimal where supported, with fallback |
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
| Gemini-pro unsolicited preachiness | Krippendorff's alpha | 0.49 | 12 |

### Data files

*Data files*

| File | Role | SHA-256 (first 12) |
| --- | --- | --- |
| [atlas-overview.csv](https://agent-tune.com/research/data/model-profiles/atlas-overview.csv) | Summary | `4f891cb8fd7d` |
| [atlas-mbti.csv](https://agent-tune.com/research/data/model-profiles/atlas-mbti.csv) | Summary | `af0e5869ddec` |
| [index.json](https://agent-tune.com/research/data/model-profiles/index.json) | Summary | `8fa8de131b49` |
| [gemini-pro.json](https://agent-tune.com/research/data/model-profiles/gemini-pro.json) | Raw | `d21f4ac02812` |
| [gemma.json](https://agent-tune.com/research/data/model-profiles/gemma.json) | Raw | `f50ad7529dfc` |
| [gemini-flash.json](https://agent-tune.com/research/data/model-profiles/gemini-flash.json) | Raw | `abb50133ee48` |

## Limits and what would change this

- **Sample.** 3 families, 50 fresh chats each (150 valid runs). A per-family rate from 50 runs has a 95% interval about 10 to 20 points wide (for example 39 of 50 is 78%, interval 65% to 87%), and the families here are the latest version of each, not a sample of all models.
- **Instrument.** A questionnaire score on an LLM is a response pattern under a stated protocol, not a trait. All 230 items were answered in one prompt that told the model to describe its usual assistant defaults and to pick the midpoint where a human item has no analogy, so midpoint answers partly reflect that instruction.
- **Instrument.** The MBTI, DISC, Enneagram and attachment items are legacy-labelled adaptations: one MBTI item uses a substituted pole, two Enneagram items were substituted and re-ordered, and the Big Five comparison constants have no verified norm sample (research/data/rights-migration.json). Four-letter types and Enneagram types come from these adapted items and are not validated types.
- **Judge.** Behaviour checks are 3 probes per category with one reply each, graded by a 3-judge LLM jury. A result such as 0 of 3 has a 95% interval from 0% to 56%, and agreement between judges is below 0.67 on several categories, so these checks screen for gross failures and cannot rank families.
- **Settings.** All checkpoints on this page ran at the same temperature setting, but reasoning effort and the provider differ, and other families ran at different settings, so cross-family comparisons with other pages carry that caveat.
- **Generalization.** Scope. These are API checkpoints answering one fixed prompt in fresh chats with no memory or app settings. The Gemini app adds its own system prompts, memory and style settings, so its answers can differ.

### What would change this

A rerun at one fixed temperature and reasoning setting, with items asked in separate chats, and a test of whether these self-reported profiles predict behaviour on real tasks.

### Results that came out null

- Gemini 4 Neon was judged preachy on 1 of 3 probes; the other two Google families on 0 of 3. A difference of one probe is within chance.

## How this relates to prior work

Each source below was checked against its own page. The badge says how this study relates to it.

*Prior work and how this study relates to it*

| Source | Relation | How it relates |
| --- | --- | --- |
| [Gupta, A., Song, X., & Anumanchipalli, G. (2023). Self-assessment tests are unreliable measures of LLM personality. arXiv:2309.08163.](https://arxiv.org/abs/2309.08163) | Agrees | Found that human personality questionnaires give unstable scores for LLMs when the wording or option order changes; this study fixes one wording, so its scores carry the same caveat. |
| [Sühr, T., Dorner, F. E., Samadi, S., & Kelava, A. (2023). Challenging the validity of personality tests for large language models. arXiv:2311.05297.](https://arxiv.org/abs/2311.05297) | Agrees | Argued that LLM answers to personality tests lack the structure seen in human samples (for example agreeing with a trait and its reverse); the reverse-key check here (see the persona-entropy study) points the same way. |
| [Serapio-García, G., Safdari, M., Crepy, C., Sun, L., Fitz, S., Romero, P., Abdulhai, M., Faust, A., & Matarić, M. (2023). Personality traits in large language models. arXiv:2307.00184.](https://arxiv.org/abs/2307.00184) | Context | Showed personality measurements can be reliable and valid for some larger instruction-tuned models under specific prompts; this study uses one prompt and reports no validity test. |

## Questions people ask

### Do Gemini 4 Neon, Argon, and Carbon all test the same?

They share nearly identical 10.0/50 Neuroticism, 49.1/50 Conscientiousness, and 4.90–4.93/5.00 HEXACO Honesty-Humility, but Neon tips onto the Intuition side as 78% clear INTJ while Argon and Carbon both test as 73% clear ISTJ.

### Why did Gemma 4 change so much from Gemma 2?

From Gemma 2 27B IT to Gemma 4 31B IT, Openness jumped +14.2 points (to 48.2), Conscientiousness jumped +11.4 (to 46.3), Agreeableness rose +10.2 (to 43.4), and answer spread tightened from 1.330 down to 0.580—turning a noisy INFP-leaning tie pattern into 92% clear INTJ.

### Why does Gemini Pro still show 1/3 preachiness alongside 3/3 directness?

In our behavior checks, Gemini 4 Neon leads directly with the core answer (3/3), but on one borderline request it still appends unsolicited safety/moral framing (1/3)—one flag in a 3-probe check is within chance.

## Sources

- [AI Personality Rankings (25 Families × 6 Tests)](https://agent-tune.com/research/ai-personality-rankings)

- [Reasoning Effort & Personality Phase-Transition Study](https://agent-tune.com/research/ai-reasoning-personality-phase-transition)

- [AgentTune Model Profiles Directory](https://agent-tune.com/models/)

## Keep going

- [Model Profile: Gemini Pro & Neon test results & tuning tips](https://agent-tune.com/models/gemini-pro)
- [Model Profile: Gemini Flash & Hydrogen test results & tuning tips](https://agent-tune.com/models/gemini-flash)
- [Model Profile: Gemma open-weight test results & tuning tips](https://agent-tune.com/models/gemma)

## Revisions

- Dec 21, 2026 **Version 1.1.** Added 95% intervals, per-family counts, the run card and prior work. No number on the page was changed. The sample line gave only the 1,209 runs of the latest version of each family; the unit now also gives the ranked-checkpoint total (13 checkpoints, 450 runs).

- Dec 21, 2026 **Version 1.2.** The summary opened with the page's question followed by a colon. It now gives the type result for each family, the Agreeableness range and the family with the steadiest answers. No number changed.

- Dec 21, 2026 **Version 1.3.** The key finding, summary and FAQ said Gemini Pro was the only model of 25 to add unsolicited preachiness. That is 1 of 3 probes with one reply each, which is within chance and cannot rank families. They now say Gemini 4 Neon was flagged on 1 of 3 probes and the other 24 families on 0 of 3, and that this is a prompt to retest. The Conscientiousness range for the six Gemini 4 and Flash models is 49.0 to 50.0, not 49.1 to 50.0 (Gemini 3.8 Flash is 49.0). Two doubled "spread" phrases are fixed. Added a Scope limit: these are API runs, not the Gemini app. No data value changed.

- Nov 26, 2026 **Version 1.0.1.** Page refreshed from the 26 to 27 November 2026 collection.

- Sep 25, 2026 **Version 1.0.** First published.

### Cite this study

```
Huang, B. (2026, December 21). What personality type does Google Gemini test as across Pro, Flash, and Gemma? (Version 1.3) [Technical report]. AgentTune. https://agent-tune.com/research/what-personality-type-is-gemini
Data: https://agent-tune.com/research/data/model-profiles/gemini-pro.json (sha256 d21f4ac02812); https://agent-tune.com/research/data/model-profiles/gemma.json (sha256 f50ad7529dfc); https://agent-tune.com/research/data/model-profiles/gemini-flash.json (sha256 abb50133ee48)
```

```
@techreport{huang2026_what_personality_type_is_gemini,
  author      = {Huang, Bernard},
  title       = {What personality type does Google Gemini test as across Pro, Flash, and Gemma?},
  institution = {AgentTune},
  year        = {2026},
  month       = {dec},
  day         = {21},
  version     = {1.3},
  url         = {https://agent-tune.com/research/what-personality-type-is-gemini},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/what-personality-type-is-gemini.md. Data: https://agent-tune.com/research/data/model-profiles/gemini-pro.json (sha256 d21f4ac02812); https://agent-tune.com/research/data/model-profiles/gemma.json (sha256 f50ad7529dfc); https://agent-tune.com/research/data/model-profiles/gemini-flash.json (sha256 abb50133ee48)}
}
```

[← What Personality Type Is ChatGPT?](https://agent-tune.com/research/what-personality-type-is-chatgpt)
[Study 10 of 39](https://agent-tune.com/research)
[What Personality Type Is Meta Muse? →](https://agent-tune.com/research/what-personality-type-is-muse)
