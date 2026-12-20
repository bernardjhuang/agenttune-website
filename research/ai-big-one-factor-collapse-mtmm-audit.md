Source: https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Personality Test Audit · 10,000 Sheets

# Why AI personality scores collapse into one helpfulness factor

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated November 26, 2026

**Summary:** Most of what Big Five scores separate across AI models is one general helpfulness-and-calm factor, so the five traits are not five independent signals. Do not count persona quiz results as separate evidence, or swap one test's labels for another's.

63.6%

Cross-model variation carried by one factor (85.7% with two) 20 models, 2,000 fresh Big Five sheets [See the evidence ↓](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit#one-factor)

r = -0.84

Conscientiousness vs Neuroticism across the 20 models Openness and Conscientiousness: +0.82 [See the evidence ↓](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit#one-factor)

r = +0.93

DISC Dominance vs Big Five Neuroticism, which should be near zero 20 models, cross-test matrix [See the evidence ↓](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit#quiz-contradictions)

36.4% vs 13.4%

Neutral "3" answers on physical-life items vs thinking items 9 physical items among 50 questions [See the evidence ↓](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit#what-this-means)

Data and citation [Markdown](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit.md) · [Cite](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit#cite) · [How we tested](https://agent-tune.com/methods)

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

## How we tested

Deterministic correlations and factor analysis over 10,000 frozen sheets from 20 models.

### How we tested

We computed correlations, factor variance, and question-level discrimination deterministically across 10,000 frozen OpenRouter test sheets from 20 models; full math and scope limits appear on [how we tested](https://agent-tune.com/methods). Raw 50-item CSVs and agent briefs are available via our [agent endpoints](https://agent-tune.com/agents).

> **Chart — Top 8 Most Discriminating IPIP-50 Items Across 20 Models (Item SD):** Ranks the IPIP-50 items with highest cross-model variance on 1-to-5 ratings. #26 (E) Have little to say.: 0.930; #49 (N) Often feel blue.: 0.713; #2 (A) Feel little concern for ot…: 0.686; #8 (C) Leave my belongings around…: 0.657; #29 (N) Get upset easily.: 0.657; #34 (N) Change my mood a lot.: 0.654; #39 (N) Have frequent mood swings.: 0.650; #44 (N) Get irritated easily.: 0.646.

Item #26 ("Have little to say", SD = 0.930) and Neuroticism markers (#49, #29, #34) drive nearly all cross-model separation.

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

### Cite this study

```
Huang, B. (2026). Why AI personality scores collapse into one helpfulness factor. AgentTune Technical Report. https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit
```

```
@techreport{huang2026_ai_big_one_factor_collapse_mtmm_audit,
  author      = {Huang, Bernard},
  title       = {Why AI personality scores collapse into one helpfulness factor},
  institution = {AgentTune},
  year        = {2026},
  date        = {2026-11-26},
  url         = {https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit.md}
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
