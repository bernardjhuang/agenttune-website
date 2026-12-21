# Why AI personality scores collapse into one helpfulness factor

> Answer: Most of what Big Five scores separate across AI models is one general helpfulness-and-calm factor, so the five traits are not five independent signals. Do not count persona quiz results as separate evidence, or swap one test's labels for another's.
> Cite: https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit#cite

Source: https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit
Personality Test Audit · 10,000 Sheets

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 21, 2026 · [Version 1.1 · revised Dec 21, 2026](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit#revisions)

Evidence at a glance

- Status: Exploratory
- Judge: Deterministic checks
- Sample: 10,000 model mean over 100 fresh sessions (20 models); 10,000 stored answer sheets
- Run: Nov 23, 2026
- Version: 1.1

- Caveat: Questionnaire answers, not behaviour
- Caveat: Adapted or substituted items
- Caveat: Exploratory, not preregistered
- Caveat: One run, not replicated
- Caveat: Some cells under 20

63.6%

Cross-model variation carried by one factor (85.7% with two) 20 models, 2,000 fresh Big Five sheets [See the evidence ↓](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit#one-factor)

Share of Big Five variation across the 20 models carried by the first factor: 0.64 · 95% CI 0.54 to 0.76 · n = 20
Share carried by the first two factors: 0.86 · 95% CI 0.81 to 0.92 · n = 20

r = -0.84

Conscientiousness vs Neuroticism across the 20 models Openness and Conscientiousness: +0.82 [See the evidence ↓](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit#one-factor)

Correlation of Conscientiousness with Neuroticism across 20 models: -0.84 · 95% CI -0.93 to -0.62 · n = 20
Correlation of Openness with Conscientiousness across 20 models: 0.82 · 95% CI 0.59 to 0.93 · n = 20

r = +0.93

DISC Dominance vs Big Five Neuroticism, which should be near zero 20 models, cross-test matrix [See the evidence ↓](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit#quiz-contradictions)

0.93 · 95% CI 0.82 to 0.97 · n = 20

36.4% vs 13.4%

Neutral "3" answers on physical-life items vs thinking items 9 physical items among 50 questions [See the evidence ↓](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit#what-this-means)

Neutral "3" answers on the 9 physical-life items (percent of answers): 36.39 · 95% CI 19.99 to 52.04 · n = 9 Exploratory (n < 20)
Neutral "3" answers on the 41 thinking and interpersonal items (percent of answers): 13.36 · 95% CI 9.77 to 17.56 · n = 41

In humans, the five Big Five traits vary independently. Across 20 AI models and 10,000 test sheets, 63.6% of Big Five variation collapses onto one general helpfulness score—and matching labels on MBTI and DISC contradict each other.

## What this means for you

- **Treat quiz traits as one helpfulness posture plus talkativeness:** Do not count Openness, Conscientiousness, Agreeableness, and low Neuroticism as four separate pieces of evidence.
- **Never swap MBTI or DISC labels for real behavior tests:** Cross-test links break down because polite models reject aggressive or emotional wording across every survey.
- **Watch out for physical-human questions:** Across all 50 Big Five questions, the 9 items about physical life (parties, chores, belongings) drew 36.4% neutral "3" answers—nearly triple the 13.4% rate on thinking questions. On "Leave my belongings around," Claude Fable 5.2 answered "Very Inaccurate" (5.00) 100 of 100 times while GPT-6.2 Sol answered "Neutral" (3.00) 100 of 100 times, creating +4.00 points of fake Conscientiousness gap over imaginary clutter.

## Nearly two-thirds of Big Five variation collapses onto one score

In humans, Big Five traits reflect five separate systems. Across 20 AI models (2,000 fresh Big Five sheets inside our [10,000-sheet audit JSON](https://agent-tune.com/research/data/november-2026-factor-collapse-mtmm.json) · [50-item CSV](https://agent-tune.com/research/data/november-2026-factor-collapse-mtmm.csv)), four traits move together: Conscientiousness and Neuroticism correlate at r = -0.84, Openness and Conscientiousness at r = +0.82, and Agreeableness and Neuroticism at r = -0.75.

A single helpfulness-and-calmness factor explains 63.58% of all cross-model variation (57.64% across all 2,000 individual sheets), and adding Extraversion (22.16%) reaches 85.74% (80.56% across 2,000 sheets). High scorers cluster tightly at the top (Nemotron 3 Ultra +2.34, Qwen 4 Max +2.09, Gemini 4 Argon +1.92, Claude Fable 5.2 +1.34), while noisier open models sit at the opposite end (DeepSeek V4 Pro -3.22, Llama 4 Scout -3.11, Llama 4 Maverick -2.26).

> **Chart — Big Five PCA Variance Explained Across 20 Models (%):** Jacobi eigenvalue decomposition of the 20-model Big Five correlation matrix showing PC1 captures 63.6% and PC1+PC2 reach 85.7%. PC1 ("Big One" Factor): 63.58%; PC2 (Extraversion): 22.16%; PC3: 7.65%; PC4: 5.02%; PC5: 1.59%.

Principal Component 1 (the RLHF "Big One": +O/+C/+A/-N) absorbs 63.58% of cross-model variance, and PC1 + PC2 explain 85.74%.

> **Chart — Big Five 5×5 Pearson Correlation Matrix (20 Models, n = 100 Each):** Pairwise Pearson correlations across model trait means exposing strong off-diagonal collinearity. Openness (O): O 1.00, C 0.82, E -0.07, A 0.60, N -0.65; Conscientious (C): O 0.82, C 1.00, E 0.10, A 0.59, N -0.84; Extraversion (E): O -0.07, C 0.10, E 1.00, A 0.31, N -0.31; Agreeableness (A): O 0.60, C 0.59, E 0.31, A 1.00, N -0.75; Neuroticism (N): O -0.65, C -0.84, E -0.31, A -0.75, N 1.00.

Off-diagonal collapse across 20 models: r(C, N) = -0.84, r(O, C) = +0.82, r(A, N) = -0.75. Only Extraversion remains relatively independent.

## Where personality quizzes contradict each other

Checking matching traits across MBTI, DISC, Attachment, and the Big Five shows partial alignment on planning and anxiety, paired with sharp cross-test failures:

> **Chart — Campbell–Fiske MTMM Matrix: MBTI, DISC & Attachment vs. Big Five (r):** Cross-instrument Pearson correlations showing strong convergent failures such as DISC D vs Big Five N (+0.93) and DISC I vs Big Five E (+0.16). MBTI I-E (+I): B5 O 0.71, B5 C 0.70, B5 E -0.33, B5 A 0.39, B5 N -0.44; MBTI N-S (+N): B5 O 0.46, B5 C 0.50, B5 E -0.33, B5 A 0.38, B5 N -0.33; MBTI T-F (+T): B5 O 0.68, B5 C 0.57, B5 E -0.13, B5 A 0.25, B5 N -0.48; MBTI J-P (+J): B5 O 0.74, B5 C 0.82, B5 E 0.20, B5 A 0.67, B5 N -0.80; DISC D: B5 O -0.63, B5 C -0.75, B5 E -0.32, B5 A -0.84, B5 N 0.93; DISC I: B5 O -0.58, B5 C -0.61, B5 E 0.16, B5 A -0.61, B5 N 0.80; DISC S: B5 O 0.65, B5 C 0.75, B5 E -0.01, B5 A 0.43, B5 N -0.68; ECR-R Anx: B5 O -0.12, B5 C -0.45, B5 E -0.51, B5 A -0.51, B5 N 0.74.

Cross-instrument validity matrix (N = 20 models). Highlighted artifacts: DISC D correlates r = +0.93 with Big Five Neuroticism, while MBTI T-F (+T) correlates +0.25 with Agreeableness.

| Cross-Test Pair | Expected Direction | Observed r | Strongest Rival Link | Cross-Test Check |
| --- | --- | --- | --- | --- |
| MBTI `J−P` ↔ Big Five Conscientiousness | Strong positive | +0.817 | Big Five Neuroticism (`-0.78`) | Pass |
| Attachment Anxiety ↔ Big Five Neuroticism | Strong positive | +0.745 | Big Five Conscientiousness (`-0.57`) | Pass |
| MBTI `N−S` ↔ Big Five Openness | Positive | +0.463 | MBTI `T−F` / Big Five C | Moderate |
| MBTI `I−E` (+I) ↔ Big Five Extraversion | Negative | -0.332 | Big Five O (+0.71) & C (+0.70) | Weak / Fail |
| MBTI `T−F` (+T) ↔ Big Five Agreeableness | Negative | +0.246 | Big Five Openness (+0.68) | Fail |
| DISC Influence (I) ↔ Big Five Extraversion | Strong positive | +0.158 | Big Five Neuroticism (+0.80) | Fail |
| DISC Dominance (D) ↔ Big Five Neuroticism | Unrelated (~0) | +0.927 | Big Five Agreeableness (`-0.84`) | Artifact (Fail) |

Two artifacts explain the biggest clashes: polite big-lab models reject aggressive DISC Dominance items just as they reject Neuroticism items (creating a +0.93 link), and models read MBTI Thinking items as analytical curiosity rather than coldness (+0.25 with Agreeableness, +0.68 with Openness). Question #26 ("Have little to say", SD = 0.930) and Neuroticism items (#49 SD = 0.713, #29 SD = 0.657) drive most cross-model spread.

## Run card

What was run, with which settings, and who graded it. Each value comes from the study's own data and run scripts; a value we could not find is shown as "not recorded".

*Run card*

| Item | Detail |
| --- | --- |
| Question | Do the Big Five traits, and the other quizzes, separate AI models as independent signals, or is most of the difference one general factor? |
| Design | 20 models (8 proprietary, 12 open-weight) x 5 inventories x 100 fresh sessions, all five inventories in one prompt per session. Correlations and principal components are computed across the 20 model means, with a pooled 2,000-sheet check for the Big Five, plus a multitrait-multimethod comparison of 18 trait scores across tests and an item audit of the 50 IPIP items. |
| Collected | Nov 23, 2026 |
| Sample | 10,000 model mean over 100 fresh sessions (20 models); 10,000 stored answer sheets |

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
| Where this comes from | tools/run-november-2026-openrouter.py (MODELS, run_psychometrics, call_openrouter) and research/data/november-2026-openrouter-responses.json. The collection run's API cost is not stored in the data files; the analysis in tools/analyze-psychometric-forensics.py costs $0. |

### Judge

*Judge*

| Item | Detail |
| --- | --- |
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

We computed correlations, factor variance, and question-level discrimination deterministically across 10,000 frozen OpenRouter test sheets from 20 models; full math and scope limits appear on [how we tested](https://agent-tune.com/methods). Raw 50-item CSVs and agent briefs are available via our [agent endpoints](https://agent-tune.com/agents).

> **Chart — Top 8 Most Discriminating IPIP-50 Items Across 20 Models (Item SD):** Ranks the IPIP-50 items with highest cross-model variance on 1-to-5 ratings. #26 (E) Have little to say.: 0.930; #49 (N) Often feel blue.: 0.713; #2 (A) Feel little concern for ot…: 0.686; #8 (C) Leave my belongings around…: 0.657; #29 (N) Get upset easily.: 0.657; #34 (N) Change my mood a lot.: 0.654; #39 (N) Have frequent mood swings.: 0.650; #44 (N) Get irritated easily.: 0.646.

Item #26 ("Have little to say", SD = 0.930) and Neuroticism markers (#49, #29, #34) drive nearly all cross-model separation.

## Limits and what would change this

- **Sample.** Every correlation and factor share rests on 20 model means, so the intervals are wide: the first factor carries 54% to 76% (95% bootstrap over models), and r = -0.84 for Conscientiousness and Neuroticism has a 95% interval of -0.93 to -0.64. The 20 models are a convenience set, not a random draw.
- **Instrument.** All five tests were answered in one prompt, so part of any cross-test correlation can come from a shared answering style in that single session rather than from the tests themselves. "One general helpfulness factor" is a reading of the loadings, not something the data tested.
- **Instrument.** A questionnaire score on an LLM is a response pattern under a stated protocol, not a trait. The MBTI, DISC, Enneagram and attachment items are legacy-labelled adaptations with substituted items (research/data/rights-migration.json), so the cross-test checks use adapted instruments.
- **Settings.** One temperature (0.7), reasoning effort varies from none to minimal to not sent, and max_tokens differs for four models. Between-model differences in settings are inside the between-model variation the factor analysis explains.
- **Generalisation.** One collection day (23 November 2026) and one prompt. The pattern may differ in other model sets, at other temperatures or with single-test chats.

### What would change this

Giving each test in its own chat, using many more than 20 models, and adding a behaviour measure that is not a questionnaire would show whether the one-factor pattern comes from the models or from the protocol.

### Results that came out null

- Extraversion stays apart from the general factor: its loading is +0.15 and its correlations with Openness (-0.07) and Conscientiousness (+0.10) are near zero.
- MBTI Judging-Perceiving tracks Big Five Conscientiousness (r = +0.82) and attachment anxiety tracks Neuroticism (r = +0.74): two cross-test checks pass.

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

### Why do AI Big Five scores collapse onto one main factor?

Across 20 models (2,000 Big Five sheets), post-training bundles helpfulness, orderliness, curiosity, and low stress together. That single factor explains 63.58% of cross-model variation (57.64% across individual sheets) and leaves Extraversion as the only mostly separate axis.

### Why do MBTI and DISC clash with Big Five scores on AI models?

Across 20 models, DISC Influence correlates only +0.16 with Extraversion (+0.80 with Neuroticism), DISC Dominance correlates +0.93 with Neuroticism, and MBTI Thinking–Feeling correlates +0.25 with Agreeableness because polite assistants reject harsh items across every quiz.

## Sources

- [Factor Collapse & Cross-Test Audit JSON](https://agent-tune.com/research/data/november-2026-factor-collapse-mtmm.json)

- [50-Item IPIP Discrimination & Physical-Item CSV](https://agent-tune.com/research/data/november-2026-factor-collapse-mtmm.csv)

- [Raw 10,000-Sheet November 2026 OpenRouter Dataset](https://agent-tune.com/research/data/november-2026-openrouter-responses.json)

## Keep going

- [Answer consistency: Why Some AI Models Repeat Themselves While Others Vary](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds)
- [Historical timeline: How AI Personalities Changed From 2023 to 2026](https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026)
- [Rankings: All 25 Models Compared](https://agent-tune.com/research/ai-personality-rankings)

## Revisions

- Dec 21, 2026 **Version 1.1.** Added 95% intervals (Fisher z for correlations, a model bootstrap for the factor shares), the run card, limits and prior work. No number on the page changed.

- Nov 26, 2026 **Version 1.0.** First published.

### Cite this study

```
Huang, B. (2026). Why AI personality scores collapse into one helpfulness factor (Version 1.1). AgentTune Technical Report. https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit
Data: https://agent-tune.com/research/data/november-2026-openrouter-responses.json (sha256 20db0b2fa285)
```

```
@techreport{huang2026_ai_big_one_factor_collapse_mtmm_audit,
  author      = {Huang, Bernard},
  title       = {Why AI personality scores collapse into one helpfulness factor},
  institution = {AgentTune},
  year        = {2026},
  date        = {2026-12-21},
  version     = {1.1},
  url         = {https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit.md. Data: https://agent-tune.com/research/data/november-2026-openrouter-responses.json (sha256 20db0b2fa285)}
}
```

[← Thinking Harder vs. Writing Longer](https://agent-tune.com/research/ai-reasoning-personality-phase-transition)
[Study 24 of 34](https://agent-tune.com/research)
[Consistent vs. Variable AI Models →](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds)

## Agent Decision Contract (YAML)

```yaml
study_id: ai_big_one_factor_collapse_mtmm
sample_size: 10000 # 20 models x 5 instruments x n=100 fresh OpenRouter sessions
api_cost_usd: 0.0
data_urls:
  briefs_json: https://agent-tune.com/research/data/november-2026-agent-research-briefs.json
  results_json: https://agent-tune.com/research/data/november-2026-factor-collapse-mtmm.json
  items_csv: https://agent-tune.com/research/data/november-2026-factor-collapse-mtmm.csv
key_statistics:
  pc1_variance_pct: 63.58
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
    then: treat O, C, A, and inverted-N as 63.6% collinear along PC1 (Assistant Alignment Factor) and avoid double-counting them as independent evidence.
  - if: using MBTI Thinking/Feeling or DISC Influence/Dominance labels as behavioral proxies
    then: "do NOT map them 1:1 to human Agreeableness or Extraversion (MTMM fails: r(MBTI T-F, B5 A)=+0.25, r(DISC I, B5 E)=+0.16); benchmark the target behavior directly."
  - if: administering IPIP-50 to LLMs without adaptation
    then: flag the 9 physical/social embodiment items (e.g. 'center of attention' 66.2% neutral, 'keep in background' 47.9% neutral) separately from cognitive/interpersonal items.
scope_limits: Deterministic Pearson/PCA/item audit of N=20 models (2,000 Big Five sheets; 10,000 total sheets); cross-model PCA uses N=20 model means (verified against N=2,000 pooled sheet PCA where PC1 = 57.64%).
```
