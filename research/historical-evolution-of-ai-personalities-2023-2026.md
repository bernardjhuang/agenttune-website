Source: https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
2023–2026 Timeline · 32 Releases

# How AI personalities changed from 2023 to 2026

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated November 26, 2026

**Summary:** AI models from different labs now answer personality questions in much the same calm way, and almost none refuse to take on a persona. Social style still differs by lab, and filler did not fade on its own, so ban it explicitly.

60% → 5.5%

Personality-test replies that opened with an "As an AI" refusal, 2023 vs 2026 2 releases in 2023, 11 in 2026 [See the evidence ↓](https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026#refusals-and-convergence)

4.02 → 1.97

Cross-lab Big Five distance, 2024 to 2026 (lower = more alike) 32 releases [See the evidence ↓](https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026#refusals-and-convergence)

r = -0.79

Higher self-rated Agreeableness went with less caving on textbook traps 32 releases; same-size Gemma 2, 3 and 4 control [See the evidence ↓](https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026#gemma-control)

53.8% vs 12.5%

Lab-specific share of Extraversion vs Conscientiousness Lineage variance across 8 model families [See the evidence ↓](https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026#gemma-control)

Data and citation [Markdown](https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026.md) · [Cite](https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026#cite) · [How we tested](https://agent-tune.com/methods)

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

## How we tested

32 releases, five Big Five quizzes and 12 blind-graded behavior tests, scored by a 3-model blind panel.

### How we tested

We ran five randomized Big Five quizzes and 12 blind-graded behavior tests across 32 pinned releases (excluding retired pre-2025 Claude 3 models), graded by a 3-model blind panel; full details and limits live on [how we tested](https://agent-tune.com/methods). All 32 model rows, transcripts, and agent briefs are available via our [agent endpoints](https://agent-tune.com/agents).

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

### Cite this study

```
Huang, B. (2026). How AI personalities changed from 2023 to 2026. AgentTune Technical Report. https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026
```

```
@techreport{huang2026_historical_evolution_of_ai_personalities_2023_2026,
  author      = {Huang, Bernard},
  title       = {How AI personalities changed from 2023 to 2026},
  institution = {AgentTune},
  year        = {2026},
  date        = {2026-11-26},
  url         = {https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026.md}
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
