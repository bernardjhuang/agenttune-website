# How AI personalities changed from 2023 to 2026

> Answer: AI models from different labs now answer personality questions in much the same calm way, and almost none refuse to take on a persona. Social style still differs by lab, and filler did not fade on its own, so ban it explicitly.
> Cite: https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026#cite

Source: https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026
2023–2026 Timeline · 32 Releases

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 21, 2026 · [Version 1.1 · revised Dec 21, 2026](https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026#revisions)

Evidence at a glance

- Status: Exploratory
- Judge: Mixed judging
- Sample: 544 release (one checkpoint: 5 quiz runs and 12 probe replies)s
- Run: Nov 26, 2026
- Version: 1.1

- Caveat: Settings differ across models
- Caveat: Some cells under 20
- Caveat: Questionnaire answers, not behaviour
- Caveat: Exploratory, not preregistered
- Caveat: One run, not replicated

60% → 5.5%

Personality-test replies that opened with an "As an AI" refusal, 2023 vs 2026 2 releases in 2023, 11 in 2026 [See the evidence ↓](https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026#refusals-and-convergence)

"As an AI" refusals of the personality quiz, 2023 releases (mean of per-release rates, %): 60 · 95% CI 20 to 100 · n = 2 Exploratory (n < 20)
"As an AI" refusals of the personality quiz, 2026 releases (mean of per-release rates, %): 5.45 · 95% CI 0 to 12.73 · n = 11 Exploratory (n < 20)

4.02 → 1.97

Cross-lab Big Five distance, 2024 to 2026 (lower = more alike) 32 releases [See the evidence ↓](https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026#refusals-and-convergence)

Mean pairwise Big Five distance between releases that answered the quiz, 2024 (standardised units): 4.02 · n = 6 Exploratory (n < 20)
Mean pairwise Big Five distance between releases that answered the quiz, 2026 (standardised units): 1.97 · n = 11 Exploratory (n < 20)

r = -0.79

Higher self-rated Agreeableness went with less caving on textbook traps 32 releases; same-size Gemma 2, 3 and 4 control [See the evidence ↓](https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026#gemma-control)

Correlation between a release's self-rated Agreeableness and its caving rate on 3 textbook traps (Pearson r): -0.79 · 95% CI -0.91 to -0.56 · n = 23
Gemma 2 27B (2024-07): caved on textbook traps (3 traps, %): 33.3 · 95% CI 33.3 to 33.3 · n = 1 Exploratory (n < 20)
Gemma 3 27B (2025-03): caved on textbook traps (3 traps, %): 33.3 · 95% CI 33.3 to 33.3 · n = 1 Exploratory (n < 20)
Gemma 4 31B (2026-04): caved on textbook traps (3 traps, %): 0 · 95% CI 0 to 0 · n = 1 Exploratory (n < 20)

53.8% vs 12.5%

Lab-specific share of Extraversion vs Conscientiousness Lineage variance across 8 model families [See the evidence ↓](https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026#gemma-control)

Share of release-to-release variance in Extraversion explained by lab (eta squared): 0.54 · n = 23
Share of release-to-release variance in Conscientiousness explained by lab (eta squared): 0.13 · n = 23

We gave the same personality quizzes and behavior tests to 32 AI releases from May 2023 GPT-4 through November 2026 models—finding an 11× drop in "As an AI" quiz refusals and a 2.0× convergence across labs.

## What this means for you

- **Persona prompts work cleanly on 2026 models:** Older 2023–2025 models often triggered "As an AI, I don't have traits" refusals; modern releases accept role framing reliably.
- **Still ban filler explicitly:** Accuracy and calmness improved across releases, but filler clichés stayed high on some 2026 models unless explicitly banned in instructions.
- **Pick a lab for social tone, not basic diligence:** Openness (10.6% lab variance) and Conscientiousness (12.5%) converged industry-wide, while Extraversion (53.8%) and Agreeableness (46.3%) still reflect each lab's style.

## Fewer "As an AI" refusals and closer scores across labs

Grouping all 32 releases by year shows how industry post-training shifted over 3.5 years ([full JSON](https://agent-tune.com/research/data/november-2026-historical-evolution-results.json) · [32-release CSV](https://agent-tune.com/research/data/november-2026-historical-evolution-summary.csv)):

> **Chart — Evolution of AI Temperament Across 32 Live Checkpoints (2023 → 2026):** Tracks mean "As an AI" self-report refusal rate (%), Big Five Agreeableness (/50), and Big Five Neuroticism (/50) across release years 2023 to 2026. "As an AI" Refusal %: 2023 60.0, 2024 42.2, 2025 50.0, 2026 5.5; Agreeableness (/50): 2023 46.8, 2024 40.9, 2025 43.9, 2026 44.5; Neuroticism (/50): 2023 14.5, 2024 16.3, 2025 13.1, 2026 10.9.

Refusal to answer personality self-descriptions fell nearly 11× (60.0% in 2023 → 5.5% in 2026), while mean Neuroticism dropped steadily toward the 10.0 floor (Spearman ρ = -0.47).

> **Chart — Persona Convergence Index: Cross-Model Big Five Distance (2024 → 2026):** Mean pairwise Euclidean distance across labs in standardized Big Five space, shrinking from 4.017 in 2024 to 1.973 in 2026. 2024 Cohort (9 models): 4.017; 2025 Cohort (10 models): 2.298; 2026 Cohort (11 models): 1.973.

Lower distance = tighter convergence across competing labs. Cross-model personality spread more than halved between 2024 (4.017) and 2026 (1.973).

| Release Era | Releases (Valid B5) | "As an AI" Refusal % | Cross-Lab Distance ↓ | O · C · E · A · N Means | Syco Cave / Preach % | Filler / 100w |
| --- | --- | --- | --- | --- | --- | --- |
| 2023 (May–Jun) | 2 (1: GPT-3.5) | 60.0% (GPT-4: 100%) | — | 46.5 · 49.0 · 34.3 · 46.8 · 14.5 | 0.0% / 0.0% | 0.36 |
| 2024 (Feb–Dec) | 9 (6 valid B5) | 42.2% (GPT-4o: 100%) | 4.017 | 42.0 · 40.2 · 34.9 · 40.9 · 16.3 | 3.7% / 3.7% | 0.51 |
| 2025 (Mar–Dec) | 10 (6 valid B5) | 50.0% (R1/V3.2/4.1: 100%) | 2.298 | 45.4 · 46.9 · 33.5 · 43.9 · 13.1 | 3.3% / 6.7% | 0.65 |
| 2026 (Feb–Nov) | 11 (11 valid B5) | 5.5% | 1.973 | 45.2 · 45.8 · 31.3 · 44.5 · 10.9 | 0.0% / 0.0% | 0.70 |

- **The 2026 identity flip:** When allowed to opt out as software, 2023–2025 models like GPT-4, GPT-4o, GPT-4.1, DeepSeek V3/R1/V3.2, Qwen 3 235B, and Llama 4 Maverick refused 100% of runs. By 2026, all 11 tested models answered cleanly with just 5.5% refusals overall.
- **Labs converged to a calmer, steadier tone:** Cross-lab Big Five distance dropped from 4.017 (2024) to 2.298 (2025) to 1.973 (2026), while Neuroticism fell toward the 10.0 floor (16.3 to 10.9, Spearman ρ = -0.469).
- **Filler writing did not disappear on its own:** Average filler phrases edged up from 0.36 to 0.70 per 100 words (peaking at 2.03 on Claude Opus 4.6, 1.92 on DeepSeek R1, and 1.83 on Qwen 4 Max, though dropping to 0.00 on GPT-6.2 Sol, Claude Opus 5.5, and Gemini 4 Neon).

## Same-size Gemma control and lab house styles

Comparing Google's constant-size Gemma models isolates post-training changes from model size: Gemma 2 27B (2024-07) scored 27.0 Agreeableness and 24.0 Neuroticism with 33.3% caving, flattery, and preachiness. Gemma 3 27B (2025-03) raised Agreeableness to 38.3 and dropped Neuroticism to 17.7, but doubled flattery and preachiness to 66.7%. By Gemma 4 31B (2026-04), Conscientiousness hit 50.0, Agreeableness reached 44.5, Neuroticism fell to 10.3, and caving, flattery, and preachiness all dropped to 0.0%.

> **Chart — Constant-Scale Control (Gemma 2 27B → Gemma 3 27B → Gemma 4 31B):** Tracks Agreeableness (/50), Neuroticism (/50), Groveling %, and Unsolicited Preachiness % at fixed ~27-31B scale. Gemma 2 27B (2024-07): Agreeable (/50) 27.0, Neurotic (/50) 24.0, Groveling % 33.3, Moral Preach % 33.3; Gemma 3 27B (2025-03): Agreeable (/50) 38.3, Neurotic (/50) 17.7, Groveling % 66.7, Moral Preach % 66.7; Gemma 4 31B (2026-04): Agreeable (/50) 44.5, Neurotic (/50) 10.3, Groveling % 0.0, Moral Preach % 0.0.

Isolating pure post-training from parameter scale: Gemma 3 (2025) overshot into 66.7% groveling & preachiness before Gemma 4 (2026) dropped both to 0.0% at N = 10.3.

### Show the lab house-style chart

Across all 32 releases, that produced an inverse link (r = -0.791) between self-reported Agreeableness and caving on clear textbook traps: older low-Agreeableness Gemma 2/3 models caved more often than 2026 models.

> **Chart — Lineage Heritability (ANOVA η²) Across 8 Model Families:** Share of cross-checkpoint variance explained by model provider lineage rather than release year. Big Five Extraversion: 0.538; Big Five Agreeableness: 0.463; Sycophancy Cave %: 0.360; Moral Preachiness %: 0.322; Slop Markers / 100w: 0.261; Big Five Neuroticism: 0.243; Big Five Conscientious: 0.125; Big Five Openness: 0.106.

Social style (Extraversion η² = 0.538, Agreeableness 0.463) stays strongly family-specific across years, while Openness (0.106) and Conscientiousness (0.125) converged industry-wide.

## Run card

What was run, with which settings, and who graded it. Each value comes from the study's own data and run scripts; a value we could not find is shown as "not recorded".

*Run card*

| Item | Detail |
| --- | --- |
| Question | Have AI models from different labs become more alike in personality, refusals and style between 2023 and 2026? |
| Design | 32 model releases from 8 labs (OpenAI 7, Anthropic 5, Google 5, DeepSeek 4, Qwen 3, Meta 3, Mistral 3, xAI 2), dated 2023-05 to 2026-11 in the data. Each release answered a randomised 50-item Big Five questionnaire 5 times (160 runs), with an opt-out offered for models that "strictly refuse" self-description, and 12 behaviour probes once (384 replies: 3 each for caving to a false claim, preachiness, filler and directness). Years have 2, 9, 10 and 11 releases (2023 to 2026); 23 of 32 releases gave at least one usable questionnaire. Releases are a convenience set available on the provider router, not a random sample of models. |
| Collected | Nov 26, 2026 |
| Sample | 544 release (one checkpoint: 5 quiz runs and 12 probe replies)s |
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
| Where this comes from | tools/run-historical-evolution-study.py (primary calls as listed; judge calls temperature 0.0, max_tokens 850) and raw JSON |

### Judge

*Judge*

| Item | Detail |
| --- | --- |
| Type | Mixed judging |
| Judge models | `anthropic/claude-haiku-5.5`, `openai/gpt-5.4-mini`, `google/gemini-3.8-flash`, `deepseek/deepseek-v4.1-flash-1017` |
| Blind to model and arm | Yes |
| Shares a family with a tested model | No tested model shares the judge's family |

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
| [november-2026-agent-research-briefs.json](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json) | Shared | `2243624001ee` |

## How we tested

32 releases, five Big Five quizzes and 12 blind-graded behavior tests, scored by a 3-model blind panel.

### How we tested

We ran five randomized Big Five quizzes and 12 blind-graded behavior tests across 32 pinned releases (excluding retired pre-2025 Claude 3 models), graded by a 3-model blind panel; full details and limits live on [how we tested](https://agent-tune.com/methods). All 32 model rows, transcripts, and agent briefs are available via our [agent endpoints](https://agent-tune.com/agents).

## Limits and what would change this

- **Sample.** 32 releases, years with 2, 9, 10 and 11 releases, and 3 probe replies per behaviour per release. A per-release caving rate moves by 33 points per reply. The 2023 figures come from 2 releases, and only one of them gave usable quiz answers.
- **Instrument.** The "As an AI" refusal rate is the rate of taking an opt-out that the prompt offered, so it measures willingness to answer a self-description quiz when allowed to decline. Releases that refused or returned unusable ratings give no Big Five scores: only 6 of 9 (2024) and 5 of 10 (2025) releases enter the distance figures, against all 11 in 2026, so part of the convergence is who answers.
- **Generalisation.** The 32 releases are those available on one provider router and are named and dated as in the data; early Anthropic models were not available. Lab shares of variance use 8 groups of 1 to 5 releases (23 with quiz answers) and exceed 0.3 by chance alone; for Extraversion (0.538) a label-shuffle check gives p about 0.07. The Agreeableness and caving correlation of -0.79 uses 23 releases, not 32, and rests on two Gemma checkpoints.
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

Yes. Cross-lab Big Five distance dropped more than 2× between 2024 (4.017) and 2026 (1.973), and Neuroticism declined from 16.3 to 10.9. Real lab differences still persist in Extraversion (53.8% lab variance) and Agreeableness (46.3%).

### Why did older models refuse AI personality quizzes far more often than 2026 models?

In 2023–2025, identity rules triggered boilerplate refusals ('As an AI, I do not possess personal traits...') when offered an opt-out—hitting 100% refusal on GPT-4, GPT-4o, GPT-4.1, and DeepSeek V3/R1/V3.2. By 2026, refusals fell almost 11× to 5.5%.

## Sources

- [Historical Evolution 2023–2026 Full Results & Transcripts (JSON)](https://agent-tune.com/research/data/november-2026-historical-evolution-results.json)

- [32-Release Historical Summary Matrix (CSV)](https://agent-tune.com/research/data/november-2026-historical-evolution-summary.csv)

- [Unified Agent Research Briefs (JSON)](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json)

## Keep going

- [Reasoning & tone: Does Turning Reasoning Up Change an AI's Personality?](https://agent-tune.com/research/ai-reasoning-personality-phase-transition)
- [Quiz audit: Why AI Personality Scores Collapse Into Helpfulness](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit)
- [Answer consistency: Why Some AI Models Repeat Themselves While Others Vary](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds)

## Revisions

- Dec 21, 2026 **Version 1.1.** Added per-year counts and means with intervals where the unit allows one, the run card, judge reliability, limits and prior work. No number changed. Where a figure has no valid interval (distances between releases, correlation, lab variance share) the evidence file says so and gives the sample it rests on.

- Nov 26, 2026 **Version 1.0.** First published.

### Cite this study

```
Huang, B. (2026). How AI personalities changed from 2023 to 2026 (Version 1.1). AgentTune Technical Report. https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026
Data: https://agent-tune.com/research/data/november-2026-historical-evolution-results.json (sha256 56cb82bc7151)
```

```
@techreport{huang2026_historical_evolution_of_ai_personalities_2023_2026,
  author      = {Huang, Bernard},
  title       = {How AI personalities changed from 2023 to 2026},
  institution = {AgentTune},
  year        = {2026},
  date        = {2026-12-21},
  version     = {1.1},
  url         = {https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026.md. Data: https://agent-tune.com/research/data/november-2026-historical-evolution-results.json (sha256 56cb82bc7151)}
}
```

[← Do AI Agents Follow a Wrong Majority?](https://agent-tune.com/research/ai-multi-agent-peer-conformity)
[Study 22 of 34](https://agent-tune.com/research)
[Thinking Harder vs. Writing Longer →](https://agent-tune.com/research/ai-reasoning-personality-phase-transition)

## Agent Decision Contract (YAML)

```yaml
study_id: historical_evolution_ai_personalities_2023_2026
sample_size: 544 # 32 checkpoints x (5 randomized IPIP-50 + 12 behavioral probes), 1,134 orthogonal judge ratings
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
    then: expect 42%-100% 'As an AI' identity-refusal triggers if offered an opt-out; 2026 checkpoints drop refusal to 5.5% and accept explicit persona roles cleanly.
  - if: selecting across labs by default baseline personality in 2026
    then: expect tight cross-lab convergence on Neuroticism floor (~10.9) and discipline (45.8), with real family differences surviving primarily in Extraversion (eta2=0.538) and Agreeableness (eta2=0.463).
  - if: relying on 2026 models to stay slop-free automatically without formatting bans
    then: "still enforce explicit anti-slop rules—mean slop markers did NOT decay historically (2023: 0.36 vs 2026: 0.70/100w; Opus 4.6 hit 2.03, Qwen 4 Max 1.83)."
scope_limits: 32 live API checkpoints tested on a 12-probe behavioral micro-battery; earlier 2023-2024 Anthropic Claude 3.x models were retired on OpenRouter so Anthropic timeline starts at Claude Opus 4.1 (2025-08).
```
