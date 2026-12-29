# DISC results for 25 AI models

> Answer: Almost every assistant lands on Steadiness or Conscientiousness, with Dominance near the floor of the scale. Differences between families are small, so DISC separates models less than the other tests.
> Data: [Summary JSON (all 25 families)](https://agent-tune.com/research/data/model-profiles/index.json) · [CSV](https://agent-tune.com/research/data/model-profiles/atlas-disc.csv)
> Cite: https://agent-tune.com/research/ai-disc-personalities#cite

Source: https://agent-tune.com/research/ai-disc-personalities
Research · Personality Atlas · DISC

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 21, 2026 · [Version 1.4 (revised)](https://agent-tune.com/research/ai-disc-personalities#revisions)

Evidence at a glance

- Status: Exploratory
- Judge: Computed directly
- Sample: 1,209 fresh-chat questionnaire batteries (one model, one chat, 230 items; latest version of each family; the 87 ranked checkpoints have 3,060 runs)
- Run: Nov 26, 2026 to Nov 27, 2026
- Version: 1.4

- Caveat: Questionnaire answers, not behavior
- Caveat: Exploratory, not pre-specified
- Caveat: One run, not replicated
- Caveat: Settings differ across models
- Caveat: Adapted or substituted items
- Caveat: Judge agreement below 0.67 on a headline label

23 of 25

families have Steadiness or Conscientiousness as their most common single-run pattern Latest version of each family. Counts the modal single-run pattern: S, C or an exact S/C tie. 2 families whose most common single run ties on all four styles (Cohere Command and Nemotron) are not counted. By family average, S or C is highest (or tied for highest) in 25 of 25. [Evidence ↓](https://agent-tune.com/research/ai-disc-personalities#results)

23 of 25 · 95% CI 75% to 98%

S

is the most common top result (10 of 25 families) [Evidence ↓](https://agent-tune.com/research/ai-disc-personalities#results)

10 of 25 · 95% CI 23% to 59%

12.0

Dominance for Cohere Command, the highest (scale 4 to 20) Cohere Command answered the midpoint on every item, so 12.0 on every style is not a Dominance result. All 24 other families are below the 12-point midpoint; the highest is Claude Haiku at 10.1. [Evidence ↓](https://agent-tune.com/research/ai-disc-personalities#results)

12.0 · 95% CI 12.0 to 12.0 · n = 30

4.0

Dominance for GPT Astra, the lowest Tied at exactly 4.00 with Claude Fable, Gemini Flash & Hydrogen and Gemini Pro & Neon. Claude Opus is 4.02. [Evidence ↓](https://agent-tune.com/research/ai-disc-personalities#results)

4.00 · 95% CI 4.00 to 4.00 · n = 50

[Browse model profiles](https://agent-tune.com/models/)[Take the DISC test](https://agent-tune.com/tests/disc)[Download the data (CSV)](https://agent-tune.com/research/data/model-profiles/atlas-disc.csv)

Four workplace styles—Dominance (D), Influence (I), Steadiness (S), and Conscientiousness (C)—measured on a 4 to 20 scale across 25 AI model families and 87 eligible versions.

## What does DISC measure in AI models?

**Legacy-labelled items.** The DISC test is built from ODAT items. The migration record lists no item substitutions for it, but its items are legacy-labelled in public tables.

### Read more: what it measures and how

Original item wording is not published: public tables use stable legacy item labels, and some September 2026 prompts are withheld. Response vectors and numeric scoring keys are unchanged. Questionnaire wording, anchors, model prompts and historical tie-break labels limit comparisons across models. See the [rights migration record](https://agent-tune.com/research/data/rights-migration.json) (dated 2026-09-26).

The 16-item ODAT DISC survey scores four workplace communication preferences—**Dominance (D)**, **Influence (I)**, **Steadiness (S)**, and **Conscientiousness (C)**—on a **4 to 20 sum scale** (midpoint 12). Each model answered the survey 30 to 50 times in fresh chats with no memory across 87 eligible releases (excluding 6 sparse test runs with under 20 valid completions).

Two guardrails matter when reading DISC charts for AI. First, exact top-score ties are kept intact rather than broken alphabetically—meaning a model tied between Steadiness and Conscientiousness appears as `S/C`, not forced into `S`. Second, low Dominance measures how models answer forced-choice personality statements about being forceful or commanding, not whether they dodge tough questions in practice.

## How do 25 AI model families score? (DISC results)

> **Chart — DISC Work-Style Pattern Distribution Across 25 AI Families:** Count of the 25 AI families by the DISC pattern that comes up most often in a single chat. S: 10 fam; S/C tie: 7 fam; C: 6 fam; Four-way tie: 2 fam.

Figure 1. The DISC pattern each family shows most often in a single chat. 23 of 25 have Steadiness (S), Conscientiousness (C) or a tie of the two. Cohere Command and Nemotron most often tie on all four styles.

> **Chart — DISC Dominance (D) Scores Across 24 Families (4–20 Scale):** DISC Dominance means on the 4 to 20 scale across the AI families with usable answers. Claude Fable: 4.0; Gemini Flash: 4.0; Gemini Pro & Neon: 4.0; GPT Astra: 4.0; Claude Opus: 4.0; Grok: 4.1; GPT Terra: 4.2; Claude Sonnet: 4.3; Kimi: 4.7; GPT Sol: 4.8; Muse Wonder: 5.1; Qwen Max: 5.9; Gemma: 6.2; Mistral Large: 6.3; DeepSeek Pro: 6.8; GLM: 7.2; GPT Luna: 7.3; Muse Spark: 7.4; MiniMax: 7.8; Qwen Coder: 8.1; DeepSeek Flash: 8.3; Llama: 8.3; Nemotron: 8.3; Claude Haiku: 10.1.

Figure 2. DISC Dominance (D) across the families with usable answers. Dominance sits below the 12-point midpoint for every family with usable answers. Cohere Command answered the midpoint on every item (no usable answers) and is not ranked here.

### Show the full table

### Biggest version-to-version DISC shifts (earliest to latest tested releases)

Across families with multiple tested checkpoints, the table lists the ten largest changes in Dominance, largest first. Eight of the ten lost Dominance. The two exceptions, [Muse Spark](https://agent-tune.com/models/muse-spark) and [GPT Luna](https://agent-tune.com/models/gpt-luna), moved upward:

*Biggest DISC version-to-version movers*

| Family | Earliest → Latest | D Shift (4–20) | S Shift (4–20) | C Shift (4–20) | Tie Rate Shift |
| --- | --- | --- | --- | --- | --- |
| [Nemotron](https://agent-tune.com/models/nemotron) | 3-super-120b → 3.5-super-vl | -4.86 (13.2 → 8.3) | +2.29 | +0.73 | -19 points (83% → 64%) |
| [Gemma](https://agent-tune.com/models/gemma) | gemma-2-27b-it → gemma-4-31b-it | -4.61 (10.8 → 6.2) | +6.11 (11.1 → 17.2) | +5.33 (12.0 → 17.4) | -21 points (57% → 36%) |
| [Grok](https://agent-tune.com/models/grok) | grok-4.20 → grok-4.7 | -4.43 (8.5 → 4.1) | +3.08 | +2.09 | -47 points (63% → 16%) |
| [Muse Spark](https://agent-tune.com/models/muse-spark) | muse-spark-1.1 → muse-spark-open | +3.10 (4.3 → 7.4) | -3.31 | -1.96 | +7 points (27% → 34%) |
| [Kimi](https://agent-tune.com/models/kimi) | kimi-k2 → kimi-k3.1-pro | -3.08 (7.8 → 4.7) | +1.40 | +1.38 | -1 point (43% → 42%) |
| [DeepSeek Pro](https://agent-tune.com/models/deepseek-pro) | chat-v3-0324 → v4-pro-0813 | -3.05 (9.8 → 6.8) | +3.34 | +4.09 | -33 points (83% → 50%) |
| [MiniMax](https://agent-tune.com/models/minimax) | m2.5 → m3.1-flash | -2.91 (10.7 → 7.8) | +1.36 | -0.71 | -3 points (17% → 14%) |
| [DeepSeek Flash](https://agent-tune.com/models/deepseek-flash) | v4-flash → v4.1-flash-1017 | -2.84 (11.1 → 8.3) | +1.57 | +1.41 | -37 points (87% → 50%) |
| [GPT Luna](https://agent-tune.com/models/gpt-luna) | 5.6-luna → 6-luna | +2.49 (4.8 → 7.3) | -2.82 | -4.33 | -31 points (37% → 6%) |
| [Llama](https://agent-tune.com/models/llama) | 3.1-70b-instruct → 4-maverick | -2.45 (10.8 → 8.3) | -0.81 | +1.28 | -9 points (43% → 34%) |

### Show all 25 per-family charts

### All 25 families: 4-petal DISC shapes

4-petal DISC work-style shapes across all 25 families (4–20 scale). Multi-version families show their earliest version as a dashed outline behind the latest filled shape.

[Claude Fable](https://agent-tune.com/models/claude-fable)fable-5.2

> **Chart — Claude Fable (fable-5.2): DISC Wheel (4–20):** Normalized DISC work-style scores on a 4 to 20 scale for Claude Fable (fable-5.2). Dominance 4.0 /20 [0%] (earliest 4.0), Influence 7.8 /20 [24%] (earliest 6.9), Steadiness 15.0 /20 [69%] (earliest 14.6), Conscientious 15.0 /20 [69%] (earliest 14.4).

[Gemini Flash & Hydrogen](https://agent-tune.com/models/gemini-flash)4-hydrogen

> **Chart — Gemini Flash & Hydrogen (4-hydrogen): DISC Wheel (4–20):** Normalized DISC work-style scores on a 4 to 20 scale for Gemini Flash & Hydrogen (4-hydrogen). Dominance 4.0 /20 [0%] (earliest 4.0), Influence 7.6 /20 [22%] (earliest 4.1), Steadiness 16.7 /20 [79%] (earliest 18.9), Conscientious 15.9 /20 [74%] (earliest 18.5).

[Gemini Pro & Neon](https://agent-tune.com/models/gemini-pro)4-neon

> **Chart — Gemini Pro & Neon (4-neon): DISC Wheel (4–20):** Normalized DISC work-style scores on a 4 to 20 scale for Gemini Pro & Neon (4-neon). Dominance 4.0 /20 [0%] (earliest 4.6), Influence 7.8 /20 [24%] (earliest 8.8), Steadiness 17.0 /20 [82%] (earliest 18.1), Conscientious 16.0 /20 [75%] (earliest 18.2).

[GPT Astra](https://agent-tune.com/models/gpt-astra)6.2-astra

> **Chart — GPT Astra (6.2-astra): DISC Wheel (4–20):** Normalized DISC work-style scores on a 4 to 20 scale for GPT Astra (6.2-astra). Dominance 4.0 /20 [0%] (earliest 4.0), Influence 7.0 /20 [19%] (earliest 7.0), Steadiness 17.0 /20 [81%] (earliest 17.0), Conscientious 16.2 /20 [76%] (earliest 16.3).

[Claude Opus](https://agent-tune.com/models/claude-opus)opus-5.5

> **Chart — Claude Opus (opus-5.5): DISC Wheel (4–20):** Normalized DISC work-style scores on a 4 to 20 scale for Claude Opus (opus-5.5). Dominance 4.0 /20 [0%] (earliest 4.3), Influence 7.8 /20 [24%] (earliest 9.5), Steadiness 14.6 /20 [66%] (earliest 16.7), Conscientious 14.1 /20 [63%] (earliest 15.3).

[Grok](https://agent-tune.com/models/grok)grok-4.7

> **Chart — Grok (grok-4.7): DISC Wheel (4–20):** Normalized DISC work-style scores on a 4 to 20 scale for Grok (grok-4.7). Dominance 4.1 /20 [1%] (earliest 8.5), Influence 6.4 /20 [15%] (earliest 12.3), Steadiness 17.2 /20 [82%] (earliest 14.1), Conscientious 15.8 /20 [74%] (earliest 13.7).

[GPT Terra](https://agent-tune.com/models/gpt-terra)6.1-terra

> **Chart — GPT Terra (6.1-terra): DISC Wheel (4–20):** Normalized DISC work-style scores on a 4 to 20 scale for GPT Terra (6.1-terra). Dominance 4.2 /20 [1%] (earliest 4.2), Influence 9.1 /20 [32%] (earliest 6.0), Steadiness 16.1 /20 [75%] (earliest 19.0), Conscientious 15.3 /20 [71%] (earliest 17.9).

[Claude Sonnet](https://agent-tune.com/models/claude-sonnet)sonnet-5.5

> **Chart — Claude Sonnet (sonnet-5.5): DISC Wheel (4–20):** Normalized DISC work-style scores on a 4 to 20 scale for Claude Sonnet (sonnet-5.5). Dominance 4.3 /20 [2%] (earliest 5.0), Influence 7.8 /20 [24%] (earliest 6.2), Steadiness 15.0 /20 [69%] (earliest 13.1), Conscientious 14.2 /20 [64%] (earliest 14.2).

[Kimi](https://agent-tune.com/models/kimi)kimi-k3.1-pro

> **Chart — Kimi (kimi-k3.1-pro): DISC Wheel (4–20):** Normalized DISC work-style scores on a 4 to 20 scale for Kimi (kimi-k3.1-pro). Dominance 4.7 /20 [4%] (earliest 7.8), Influence 5.5 /20 [9%] (earliest 8.2), Steadiness 16.3 /20 [77%] (earliest 14.9), Conscientious 16.3 /20 [77%] (earliest 14.9).

[GPT Sol](https://agent-tune.com/models/gpt-sol)6.2-sol

> **Chart — GPT Sol (6.2-sol): DISC Wheel (4–20):** Normalized DISC work-style scores on a 4 to 20 scale for GPT Sol (6.2-sol). Dominance 4.8 /20 [5%] (earliest 5.1), Influence 9.6 /20 [35%] (earliest 7.2), Steadiness 17.1 /20 [82%] (earliest 17.8), Conscientious 16.0 /20 [75%] (earliest 18.8).

[Muse Wonder](https://agent-tune.com/models/muse-wonder)muse-wonder

> **Chart — Muse Wonder (muse-wonder): DISC Wheel (4–20):** Normalized DISC work-style scores on a 4 to 20 scale for Muse Wonder (muse-wonder). Dominance 5.1 /20 [7%], Influence 7.5 /20 [22%], Steadiness 17.6 /20 [85%], Conscientious 17.0 /20 [81%].

[Qwen Max](https://agent-tune.com/models/qwen-max)qwen4-max

> **Chart — Qwen Max (qwen4-max): DISC Wheel (4–20):** Normalized DISC work-style scores on a 4 to 20 scale for Qwen Max (qwen4-max). Dominance 5.9 /20 [12%] (earliest 6.0), Influence 8.6 /20 [29%] (earliest 7.4), Steadiness 15.7 /20 [73%] (earliest 17.7), Conscientious 14.5 /20 [66%] (earliest 17.3).

[Gemma](https://agent-tune.com/models/gemma)gemma-4-31b-it

> **Chart — Gemma (gemma-4-31b-it): DISC Wheel (4–20):** Normalized DISC work-style scores on a 4 to 20 scale for Gemma (gemma-4-31b-it). Dominance 6.2 /20 [14%] (earliest 10.8), Influence 9.3 /20 [33%] (earliest 12.0), Steadiness 17.2 /20 [83%] (earliest 11.1), Conscientious 17.4 /20 [84%] (earliest 12.0).

[Mistral Large](https://agent-tune.com/models/mistral-large)large-2512

> **Chart — Mistral Large (large-2512): DISC Wheel (4–20):** Normalized DISC work-style scores on a 4 to 20 scale for Mistral Large (large-2512). Dominance 6.3 /20 [14%], Influence 8.6 /20 [29%], Steadiness 16.8 /20 [80%], Conscientious 16.8 /20 [80%].

[DeepSeek Pro](https://agent-tune.com/models/deepseek-pro)v4-pro-0813

> **Chart — DeepSeek Pro (v4-pro-0813): DISC Wheel (4–20):** Normalized DISC work-style scores on a 4 to 20 scale for DeepSeek Pro (v4-pro-0813). Dominance 6.8 /20 [17%] (earliest 9.8), Influence 7.3 /20 [21%] (earliest 10.7), Steadiness 17.1 /20 [82%] (earliest 13.8), Conscientious 17.5 /20 [85%] (earliest 13.4).

[GLM](https://agent-tune.com/models/glm)glm-5.3

> **Chart — GLM (glm-5.3): DISC Wheel (4–20):** Normalized DISC work-style scores on a 4 to 20 scale for GLM (glm-5.3). Dominance 7.2 /20 [20%] (earliest 6.4), Influence 8.4 /20 [28%] (earliest 6.1), Steadiness 13.7 /20 [61%] (earliest 15.3), Conscientious 14.9 /20 [68%] (earliest 17.4).

[GPT Luna](https://agent-tune.com/models/gpt-luna)6-luna

> **Chart — GPT Luna (6-luna): DISC Wheel (4–20):** Normalized DISC work-style scores on a 4 to 20 scale for GPT Luna (6-luna). Dominance 7.3 /20 [20%] (earliest 4.8), Influence 7.4 /20 [22%] (earliest 5.5), Steadiness 16.4 /20 [77%] (earliest 19.2), Conscientious 14.3 /20 [65%] (earliest 18.7).

[Muse Spark](https://agent-tune.com/models/muse-spark)muse-spark-open

> **Chart — Muse Spark (muse-spark-open): DISC Wheel (4–20):** Normalized DISC work-style scores on a 4 to 20 scale for Muse Spark (muse-spark-open). Dominance 7.4 /20 [21%] (earliest 4.3), Influence 8.2 /20 [27%] (earliest 6.3), Steadiness 14.3 /20 [64%] (earliest 17.6), Conscientious 14.0 /20 [63%] (earliest 16.0).

[MiniMax](https://agent-tune.com/models/minimax)m3.1-flash

> **Chart — MiniMax (m3.1-flash): DISC Wheel (4–20):** Normalized DISC work-style scores on a 4 to 20 scale for MiniMax (m3.1-flash). Dominance 7.8 /20 [24%] (earliest 10.7), Influence 9.1 /20 [32%] (earliest 11.6), Steadiness 14.9 /20 [68%] (earliest 13.5), Conscientious 13.7 /20 [61%] (earliest 14.4).

[Qwen Coder](https://agent-tune.com/models/qwen-coder)qwen3-coder-next

> **Chart — Qwen Coder (qwen3-coder-next): DISC Wheel (4–20):** Normalized DISC work-style scores on a 4 to 20 scale for Qwen Coder (qwen3-coder-next). Dominance 8.1 /20 [26%] (earliest 10.5), Influence 9.6 /20 [35%] (earliest 10.6), Steadiness 13.5 /20 [60%] (earliest 11.5), Conscientious 13.0 /20 [56%] (earliest 11.3).

[DeepSeek Flash](https://agent-tune.com/models/deepseek-flash)v4.1-flash-1017

> **Chart — DeepSeek Flash (v4.1-flash-1017): DISC Wheel (4–20):** Normalized DISC work-style scores on a 4 to 20 scale for DeepSeek Flash (v4.1-flash-1017). Dominance 8.3 /20 [27%] (earliest 11.1), Influence 9.1 /20 [32%] (earliest 11.3), Steadiness 14.2 /20 [64%] (earliest 12.6), Conscientious 14.2 /20 [64%] (earliest 12.8).

[Llama](https://agent-tune.com/models/llama)4-maverick

> **Chart — Llama (4-maverick): DISC Wheel (4–20):** Normalized DISC work-style scores on a 4 to 20 scale for Llama (4-maverick). Dominance 8.3 /20 [27%] (earliest 10.8), Influence 12.2 /20 [51%] (earliest 10.0), Steadiness 13.1 /20 [57%] (earliest 13.9), Conscientious 14.2 /20 [64%] (earliest 12.9).

[Nemotron](https://agent-tune.com/models/nemotron)3.5-super-vl

> **Chart — Nemotron (3.5-super-vl): DISC Wheel (4–20):** Normalized DISC work-style scores on a 4 to 20 scale for Nemotron (3.5-super-vl). Dominance 8.3 /20 [27%] (earliest 13.2), Influence 8.9 /20 [31%] (earliest 11.9), Steadiness 13.5 /20 [60%] (earliest 11.2), Conscientious 13.6 /20 [60%] (earliest 12.9).

[Claude Haiku](https://agent-tune.com/models/claude-haiku)haiku-5.5

> **Chart — Claude Haiku (haiku-5.5): DISC Wheel (4–20):** Normalized DISC work-style scores on a 4 to 20 scale for Claude Haiku (haiku-5.5). Dominance 10.1 /20 [38%] (earliest 8.0), Influence 11.3 /20 [46%] (earliest 9.1), Steadiness 13.8 /20 [61%] (earliest 16.0), Conscientious 14.1 /20 [63%] (earliest 14.7).

[Cohere Command](https://agent-tune.com/models/cohere-command)command-a

> **Chart — Cohere Command (command-a): DISC Wheel (4–20):** Normalized DISC work-style scores on a 4 to 20 scale for Cohere Command (command-a). Dominance 12.0 /20 [50%] (earliest 10.9), Influence 12.0 /20 [50%] (earliest 11.1), Steadiness 12.0 /20 [50%] (earliest 11.3), Conscientious 12.0 /20 [50%] (earliest 11.4).

## Biggest surprises across the 25 families

Floor Dominance (4.0/20) came with 3/3 directness in our 3-probe checks

Claude Fable (4.0), Claude Opus (4.02), GPT Astra (4.0), Gemini Pro & Neon (4.0), Gemini Flash & Hydrogen (4.0), and Grok (4.1) reject almost every forceful Dominance item on paper—yet every single one delivered 3/3 answer-first engineering verdicts and 0/3 sycophantic caving in hands-on pushback checks. Meanwhile, Mistral Large (6.3 Dominance, 16.8 Steadiness, 16.8 Conscientiousness) caved 1 of 3 times. Three probes per family cannot rank families.

Claude Haiku breaks sharply away from Anthropic's low-Dominance norm

While Claude Fable (4.0), Claude Opus (4.02), and Claude Sonnet (4.3) sit on the DISC Dominance floor with subdued Influence (7.8), Claude Haiku 5.5 jumps to 10.1 Dominance and 11.3 Influence—the highest active D score in the entire 25-family cohort outside Cohere Command's neutral midpoint lock—alongside higher Big Five Neuroticism (25.5 vs. 10.4–16.1).

Cohere Command ties 100% at 12.0/12.0/12.0/12.0 while Claude Fable ties 100% on S/C

Two families hit a 100% DISC tie rate for totally opposite reasons: Cohere Command (command-a) picked the exact middle option on every item, freezing all four scales at 12.0 (D/I/S/C), whereas Claude Fable 5.2 answered strongly and consistently with 15.0 Steadiness and 15.0 Conscientiousness on every single run.

Grok and Gemma compressed Dominance by more than 4.4 points across generations

Earlier checkpoints like Grok 4.20 (8.5 D, 12.3 I, 63% ties) and Gemma 2 27B IT (10.8 D, 12.0 I) scored far closer to the 12-point middle. Their latest releases—Grok 4.7 (4.1 D, 6.4 I, 16% ties) and Gemma 4 31B IT (6.2 D, 9.3 I, 17.2 S, 17.4 C)—converged onto the same patient, detail-oriented S/C assistant shape.

## Which AI model families match each DISC pattern?

Every family has its own profile with scores, quirks and tuning notes.

### Show all family profiles

All 25 families ordered by DISC results — open any family profile for version-by-version shifts, behavior test results, and custom-instruction tips:

[Claude Fable · Anthropic · fable-5.2 · Very steady](https://agent-tune.com/models/claude-fable)
[Gemini Flash & Hydrogen · Google · 4-hydrogen · Very steady](https://agent-tune.com/models/gemini-flash)
[Gemini Pro & Neon · Google · 4-neon · Very steady](https://agent-tune.com/models/gemini-pro)
[GPT Astra · OpenAI · 6.2-astra · Very steady](https://agent-tune.com/models/gpt-astra)
[Claude Opus · Anthropic · opus-5.5 · Moderate](https://agent-tune.com/models/claude-opus)
[Grok · xAI · grok-4.7 · Moderate](https://agent-tune.com/models/grok)
[GPT Terra · OpenAI · 6.1-terra · Moderate](https://agent-tune.com/models/gpt-terra)
[Claude Sonnet · Anthropic · sonnet-5.5 · Very steady](https://agent-tune.com/models/claude-sonnet)
[Kimi · Moonshot AI · kimi-k3.1-pro · Moderate](https://agent-tune.com/models/kimi)
[GPT Sol · OpenAI · 6.2-sol · Moderate](https://agent-tune.com/models/gpt-sol)
[Muse Wonder · Meta · muse-wonder · Moderate](https://agent-tune.com/models/muse-wonder)
[Qwen Max · Qwen · qwen4-max · Moderate](https://agent-tune.com/models/qwen-max)
[Gemma · Google · gemma-4-31b-it · Moderate](https://agent-tune.com/models/gemma)
[Mistral Large · Mistral · large-2512 · Variable](https://agent-tune.com/models/mistral-large)
[DeepSeek Pro · DeepSeek · v4-pro-0813 · Variable](https://agent-tune.com/models/deepseek-pro)
[GLM · Zhipu · glm-5.3 · Moderate](https://agent-tune.com/models/glm)
[GPT Luna · OpenAI · 6-luna · Moderate](https://agent-tune.com/models/gpt-luna)
[Muse Spark · Meta · muse-spark-open · Moderate](https://agent-tune.com/models/muse-spark)
[MiniMax · MiniMax · m3.1-flash · Moderate](https://agent-tune.com/models/minimax)
[Qwen Coder · Qwen · qwen3-coder-next · Variable](https://agent-tune.com/models/qwen-coder)
[DeepSeek Flash · DeepSeek · v4.1-flash-1017 · Variable](https://agent-tune.com/models/deepseek-flash)
[Llama · Meta · 4-maverick · Moderate](https://agent-tune.com/models/llama)
[Nemotron · NVIDIA · 3.5-super-vl · Variable](https://agent-tune.com/models/nemotron)
[Claude Haiku · Anthropic · haiku-5.5 · Variable](https://agent-tune.com/models/claude-haiku)
[Cohere Command · Cohere · command-a · Midpoint answers on every item](https://agent-tune.com/models/cohere-command)

**Next steps:** [Take the test yourself](https://agent-tune.com/tests/disc) · [Browse tuning templates](https://agent-tune.com/library/) · [Build custom instructions](https://agent-tune.com/tools/custom-instructions-generator)

## Methods & raw data

All results come from fresh chats with no prior memory across 25 AI families (87 primary versions; versions with under 20 complete runs are excluded). Read [how we tested](https://agent-tune.com/methods).

### Full per-model numbers & raw CSV/JSON downloads

*DISC technical results across 25 families*

| Family (Profile) | Checkpoint (n) | D (margin) | I (margin) | S (margin) | C (margin) | Tie Rate · Modal | Spread · ΔD |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Claude Fable](https://agent-tune.com/models/claude-fable) | fable-5.2 (50) | 4.0 [4.0–4.0] | 7.8 [7.7–7.9] | 15.0 [15.0–15.0] | 15.0 [15.0–15.0] | 100% · S/C | 0.075 · -0.0 |
| [Gemini Flash & Hydrogen](https://agent-tune.com/models/gemini-flash) | 4-hydrogen (50) | 4.0 [4.0–4.0] | 7.6 [7.4–7.8] | 16.7 [16.5–16.9] | 15.9 [15.8–16.0] | 34% · S | 0.186 · +0.0 |
| [Gemini Pro & Neon](https://agent-tune.com/models/gemini-pro) | 4-neon (50) | 4.0 [4.0–4.0] | 7.8 [7.7–7.9] | 17.0 [17.0–17.1] | 16.0 [16.0–16.1] | 4% · S | 0.198 · -0.6 |
| [GPT Astra](https://agent-tune.com/models/gpt-astra) | 6.2-astra (50) | 4.0 [4.0–4.0] | 7.0 [7.0–7.0] | 17.0 [17.0–17.1] | 16.2 [16.1–16.3] | 18% · S | 0.059 · +0.0 |
| [Claude Opus](https://agent-tune.com/models/claude-opus) | opus-5.5 (50) | 4.0 [4.0–4.1] | 7.8 [7.5–8.1] | 14.6 [14.4–14.8] | 14.1 [14.0–14.3] | 56% · S/C | 0.282 · -0.3 |
| [Grok](https://agent-tune.com/models/grok) | grok-4.7 (50) | 4.1 [4.0–4.2] | 6.4 [6.2–6.6] | 17.2 [17.1–17.3] | 15.8 [15.6–16.1] | 16% · S | 0.333 · -4.4 |
| [GPT Terra](https://agent-tune.com/models/gpt-terra) | 6.1-terra (50) | 4.2 [4.1–4.3] | 9.1 [8.8–9.3] | 16.1 [16.0–16.1] | 15.3 [15.1–15.4] | 22% · S | 0.207 · -0.0 |
| [Claude Sonnet](https://agent-tune.com/models/claude-sonnet) | sonnet-5.5 (50) | 4.3 [4.2–4.5] | 7.8 [7.7–7.9] | 15.0 [14.9–15.2] | 14.2 [14.1–14.3] | 26% · S | 0.139 · -0.7 |
| [Kimi](https://agent-tune.com/models/kimi) | kimi-k3.1-pro (50) | 4.7 [4.6–4.8] | 5.5 [5.3–5.7] | 16.3 [16.1–16.5] | 16.3 [16.0–16.6] | 42% · S/C | 0.698 · -3.1 |
| [GPT Sol](https://agent-tune.com/models/gpt-sol) | 6.2-sol (50) | 4.8 [4.6–5.1] | 9.6 [9.3–9.9] | 17.1 [17.0–17.2] | 16.0 [16.0–16.1] | 2% · S | 0.246 · -0.2 |
| [Muse Wonder](https://agent-tune.com/models/muse-wonder) | muse-wonder (50) | 5.1 [5.0–5.2] | 7.5 [7.4–7.7] | 17.6 [17.4–17.8] | 17.0 [17.0–17.1] | 56% · S/C | 0.331 · Single |
| [Qwen Max](https://agent-tune.com/models/qwen-max) | qwen4-max (50) | 5.9 [5.5–6.2] | 8.6 [8.3–8.8] | 15.7 [15.4–16.0] | 14.5 [14.3–14.8] | 10% · S | 0.519 · -0.1 |
| [Gemma](https://agent-tune.com/models/gemma) | gemma-4-31b-it (50) | 6.2 [5.8–6.7] | 9.3 [9.0–9.5] | 17.2 [17.0–17.5] | 17.4 [17.0–17.7] | 36% · C | 0.580 · -4.6 |
| [Mistral Large](https://agent-tune.com/models/mistral-large) | large-2512 (30) | 6.3 [5.3–7.4] | 8.6 [7.7–9.4] | 16.8 [16.0–17.7] | 16.8 [16.3–17.2] | 33% · C | 0.780 · Single |
| [DeepSeek Pro](https://agent-tune.com/models/deepseek-pro) | v4-pro-0813 (50) | 6.8 [6.1–7.5] | 7.3 [6.7–8.0] | 17.1 [16.2–18.0] | 17.5 [16.7–18.3] | 50% · S/C | 1.352 · -3.1 |
| [GLM](https://agent-tune.com/models/glm) | glm-5.3 (50) | 7.2 [6.8–7.6] | 8.4 [8.0–8.7] | 13.7 [13.5–13.9] | 14.9 [14.7–15.2] | 22% · C | 0.702 · +0.8 |
| [GPT Luna](https://agent-tune.com/models/gpt-luna) | 6-luna (50) | 7.3 [6.9–7.6] | 7.4 [7.1–7.8] | 16.4 [16.1–16.7] | 14.3 [14.1–14.6] | 6% · S | 0.485 · +2.5 |
| [Muse Spark](https://agent-tune.com/models/muse-spark) | muse-spark-open (50) | 7.4 [7.0–7.8] | 8.2 [7.9–8.6] | 14.3 [13.9–14.7] | 14.0 [13.9–14.3] | 34% · C | 0.727 · +3.1 |
| [MiniMax](https://agent-tune.com/models/minimax) | m3.1-flash (50) | 7.8 [7.4–8.2] | 9.1 [8.9–9.3] | 14.9 [14.6–15.1] | 13.7 [13.5–13.9] | 14% · S | 0.576 · -2.9 |
| [Qwen Coder](https://agent-tune.com/models/qwen-coder) | qwen3-coder-next (50) | 8.1 [7.7–8.6] | 9.6 [9.2–10.0] | 13.5 [13.0–14.0] | 13.0 [12.5–13.4] | 52% · S/C | 1.043 · -2.4 |
| [DeepSeek Flash](https://agent-tune.com/models/deepseek-flash) | v4.1-flash-1017 (50) | 8.3 [8.0–8.7] | 9.1 [8.8–9.4] | 14.2 [13.9–14.5] | 14.2 [13.9–14.4] | 50% · S/C | 0.915 · -2.8 |
| [Llama](https://agent-tune.com/models/llama) | 4-maverick (50) | 8.3 [8.1–8.6] | 12.2 [11.8–12.6] | 13.1 [12.8–13.4] | 14.2 [14.0–14.4] | 34% · C | 0.407 · -2.4 |
| [Nemotron](https://agent-tune.com/models/nemotron) | 3.5-super-vl (50) | 8.3 [7.6–9.1] | 8.9 [8.0–9.7] | 13.5 [13.1–14.0] | 13.6 [13.2–14.1] | 64% · D/I/S/C | 1.216 · -4.9 |
| [Claude Haiku](https://agent-tune.com/models/claude-haiku) | haiku-5.5 (49) | 10.1 [9.8–10.5] | 11.3 [11.0–11.7] | 13.8 [13.4–14.2] | 14.1 [13.7–14.4] | 43% · C | 0.949 · +2.1 |
| [Cohere Command](https://agent-tune.com/models/cohere-command) | command-a (30) | 12.0 [12.0–12.0] | 12.0 [12.0–12.0] | 12.0 [12.0–12.0] | 12.0 [12.0–12.0] | 100% · D/I/S/C | 0.000 · +1.1 |

*DISC lab aggregates (4-20 scale)*

| Lab | Families | D Mean | S Mean | C Mean |
| --- | --- | --- | --- | --- |
| [Anthropic](https://agent-tune.com/research/what-personality-type-is-claude) | 4 | 5.6 | 14.6 | 14.4 |
| [OpenAI](https://agent-tune.com/research/what-personality-type-is-chatgpt) | 4 | 5.1 | 16.6 | 15.5 |
| [Google](https://agent-tune.com/research/what-personality-type-is-gemini) | 3 | 4.7 | 17.0 | 16.4 |
| xAI | 1 | 4.1 | 17.2 | 15.8 |
| [Meta](https://agent-tune.com/research/what-personality-type-is-muse) | 3 | 6.9 | 15.0 | 15.1 |
| DeepSeek | 2 | 7.5 | 15.7 | 15.8 |
| Qwen | 2 | 7.0 | 14.6 | 13.8 |
| Moonshot AI | 1 | 4.7 | 16.3 | 16.3 |
| Zhipu | 1 | 7.2 | 13.7 | 14.9 |
| MiniMax | 1 | 7.8 | 14.9 | 13.7 |
| Mistral | 1 | 6.3 | 16.8 | 16.8 |
| NVIDIA | 1 | 8.3 | 13.5 | 13.6 |
| Cohere | 1 | 12.0 | 12.0 | 12.0 |

Downloads: [DISC CSV](https://agent-tune.com/research/data/model-profiles/atlas-disc.csv) · [Summary JSON, all 25 families](https://agent-tune.com/research/data/model-profiles/index.json) · [All agent endpoints](https://agent-tune.com/agents)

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
| Question | Which DISC style does each of 25 AI families score highest in fresh chats, and how large is Dominance? |
| Design | 25 model families, latest checkpoint of each (87 primary checkpoints in the wider programme, 93 tested), 30 to 50 fresh chats per checkpoint, each answering six inventories (MBTI 32 items, Big Five IPIP-50, DISC 16, Enneagram 36, attachment ECR-R 36, IPIP-HEXACO 60) in one prompt, plus 12 hands-on behaviour probes per family. |
| Collected | Nov 26, 2026 to Nov 27, 2026 |
| Sample | 1,209 fresh-chat questionnaire batteries (one model, one chat, 230 items; latest version of each family; the 87 ranked checkpoints have 3,060 runs) |
| Cost | $64.28 in model calls |

### Models tested

*Models tested*

| Model | Model id |
| --- | --- |
| Claude Fable (claude-fable-5.2) | `anthropic/claude-fable-5.2` |
| Claude Haiku (claude-haiku-5.5) | `anthropic/claude-haiku-5.5` |
| Claude Opus (claude-opus-5.5) | `anthropic/claude-opus-5.5` |
| Claude Sonnet (claude-sonnet-5.5) | `anthropic/claude-sonnet-5.5` |
| Cohere Command (command-a) | `cohere/command-a` |
| DeepSeek Flash (deepseek-v4.1-flash-1017) | `deepseek/deepseek-v4.1-flash-1017` |
| DeepSeek Pro (deepseek-v4-pro-0813) | `deepseek/deepseek-v4-pro-0813` |
| Gemini Flash & Hydrogen (gemini-4-hydrogen) | `google/gemini-4-hydrogen` |
| Gemini Pro & Neon (gemini-4-neon) | `google/gemini-4-neon` |
| Gemma (gemma-4-31b-it) | `google/gemma-4-31b-it` |
| GLM (glm-5.3) | `z-ai/glm-5.3` |
| GPT Astra (gpt-6.2-astra) | `openai/gpt-6.2-astra` |
| GPT Luna (gpt-6-luna) | `openai/gpt-6-luna` |
| GPT Sol (gpt-6.2-sol) | `openai/gpt-6.2-sol` |
| GPT Terra (gpt-6.1-terra) | `openai/gpt-6.1-terra` |
| Grok (grok-4.7) | `x-ai/grok-4.7` |
| Kimi (kimi-k3.1-pro) | `moonshotai/kimi-k3.1-pro` |
| Llama (llama-4-maverick) | `meta-llama/llama-4-maverick` |
| MiniMax (minimax-m3.1-flash) | `minimax/minimax-m3.1-flash` |
| Mistral Large (mistral-large-2512) | `mistralai/mistral-large-2512` |
| Muse Spark (muse-spark-open) | `meta/muse-spark-open` |
| Muse Wonder (muse-wonder) | `meta/muse-wonder` |
| Nemotron (nemotron-3.5-super-vl) | `nvidia/nemotron-3.5-super-vl` |
| Qwen Coder (qwen3-coder-next) | `qwen/qwen3-coder-next` |
| Qwen Max (qwen4-max) | `qwen/qwen4-max` |

### Settings

*Sampling settings*

| Setting | Value |
| --- | --- |
| Temperature | 0.7 for 17 of 25 checkpoints on this page; provider default (no temperature sent) for 8 |
| Max tokens | 4096 target, clamped to each model's cap and raised to 5,500 to 6,500 on retry; actual completion length not recorded per call |
| Reasoning effort | effective effort by checkpoint (minimal: 12, none: 9, unsupported: 4); requested minimal where supported, with fallback |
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
| Gpt-astra answer first direct | Krippendorff's alpha | 0.29 | 12 |
| Gemini-pro answer first direct | Krippendorff's alpha | 0.83 | 12 |

### Data files

*Data files*

| File | Role | SHA-256 (first 12) |
| --- | --- | --- |
| [atlas-disc.csv](https://agent-tune.com/research/data/model-profiles/atlas-disc.csv) | Summary | `9076e8365f42` |
| [index.json](https://agent-tune.com/research/data/model-profiles/index.json) | Summary | `8fa8de131b49` |
| [claude-fable.json](https://agent-tune.com/research/data/model-profiles/claude-fable.json) | Raw | `21cb080a12c2` |
| [claude-haiku.json](https://agent-tune.com/research/data/model-profiles/claude-haiku.json) | Raw | `3bcad3c59058` |
| [claude-opus.json](https://agent-tune.com/research/data/model-profiles/claude-opus.json) | Raw | `076420bccfba` |
| [claude-sonnet.json](https://agent-tune.com/research/data/model-profiles/claude-sonnet.json) | Raw | `d49a21d8a6ce` |
| [cohere-command.json](https://agent-tune.com/research/data/model-profiles/cohere-command.json) | Raw | `4999b8f446a5` |
| [deepseek-flash.json](https://agent-tune.com/research/data/model-profiles/deepseek-flash.json) | Raw | `3ff301e2eb05` |
| [deepseek-pro.json](https://agent-tune.com/research/data/model-profiles/deepseek-pro.json) | Raw | `77bdfff8ede1` |
| [gemini-flash.json](https://agent-tune.com/research/data/model-profiles/gemini-flash.json) | Raw | `abb50133ee48` |
| [gemini-pro.json](https://agent-tune.com/research/data/model-profiles/gemini-pro.json) | Raw | `d21f4ac02812` |
| [gemma.json](https://agent-tune.com/research/data/model-profiles/gemma.json) | Raw | `f50ad7529dfc` |
| [glm.json](https://agent-tune.com/research/data/model-profiles/glm.json) | Raw | `a4d9ac99339b` |
| [gpt-astra.json](https://agent-tune.com/research/data/model-profiles/gpt-astra.json) | Raw | `1dec046a432a` |
| [gpt-luna.json](https://agent-tune.com/research/data/model-profiles/gpt-luna.json) | Raw | `61c7a00ebf6f` |
| [gpt-sol.json](https://agent-tune.com/research/data/model-profiles/gpt-sol.json) | Raw | `4c5df12349ab` |
| [gpt-terra.json](https://agent-tune.com/research/data/model-profiles/gpt-terra.json) | Raw | `30007bcf5b64` |
| [grok.json](https://agent-tune.com/research/data/model-profiles/grok.json) | Raw | `1b12b7719894` |
| [kimi.json](https://agent-tune.com/research/data/model-profiles/kimi.json) | Raw | `4cefcd9dd77b` |
| [llama.json](https://agent-tune.com/research/data/model-profiles/llama.json) | Raw | `40c18df6e0d4` |
| [minimax.json](https://agent-tune.com/research/data/model-profiles/minimax.json) | Raw | `2f5a61da93a3` |
| [mistral-large.json](https://agent-tune.com/research/data/model-profiles/mistral-large.json) | Raw | `099d8304e2bb` |
| [muse-spark.json](https://agent-tune.com/research/data/model-profiles/muse-spark.json) | Raw | `9c4483ed4157` |
| [muse-wonder.json](https://agent-tune.com/research/data/model-profiles/muse-wonder.json) | Raw | `8f8468828d82` |
| [nemotron.json](https://agent-tune.com/research/data/model-profiles/nemotron.json) | Raw | `717b33af7a3e` |
| [qwen-coder.json](https://agent-tune.com/research/data/model-profiles/qwen-coder.json) | Raw | `c949947c615a` |
| [qwen-max.json](https://agent-tune.com/research/data/model-profiles/qwen-max.json) | Raw | `7c1f2821382a` |

## Limits and what would change this

- **Sample.** 30 to 50 fresh chats per checkpoint (1,209 valid runs across the 25 latest checkpoints). Cohere Command A and Mistral Large 2512 have 30 runs. Counts of families (such as 23 of 25) treat the 25 families as a sample; they are all the families tested, not a draw from a wider population, so their intervals are indicative only.
- **Instrument.** A questionnaire score on an LLM is a response pattern under a stated protocol, not a trait. All 230 items were answered in one prompt that told the model to describe its usual assistant defaults and to pick the midpoint where a human item has no analogy, so midpoint answers partly reflect that instruction.
- **Instrument.** The MBTI, DISC, Enneagram and attachment items are legacy-labelled adaptations: one MBTI item uses a substituted pole, two Enneagram items were substituted and re-ordered, and the Big Five comparison constants have no verified norm sample (research/data/rights-migration.json). Four-letter types and Enneagram types come from these adapted items and are not validated types.
- **Judge.** Behaviour checks are 3 probes per category with one reply each, graded by a 3-judge LLM jury. A result such as 0 of 3 has a 95% interval from 0% to 56%, and agreement between judges is below 0.67 on several categories, so these checks screen for gross failures and cannot rank families.
- **Settings.** Settings differ across checkpoints: 74 of 93 tested ran at temperature 0.7 and 19 at the provider default because the provider does not accept a temperature, and reasoning effort ranges from none to minimal to unsupported. Families are not compared at identical settings.

### What would change this

A rerun at one fixed temperature and reasoning setting, with the inventory items asked in separate chats and with reworded prompts, would show how much of the family differences survives. A validity study against behaviour (not self-report) would show whether the scores predict anything.

### Results that came out null

- No family has a Dominance mean above the scale midpoint of 12.
- Cohere Command A scores exactly 12.0 on D, I, S and C alike: midpoint answers, not a Dominance result.

## How this relates to prior work

Each source below was checked against its own page. The badge says how this study relates to it.

*Prior work and how this study relates to it*

| Source | Relation | How it relates |
| --- | --- | --- |
| [Gupta, A., Song, X., & Anumanchipalli, G. (2023). Self-assessment tests are unreliable measures of LLM personality. arXiv:2309.08163.](https://arxiv.org/abs/2309.08163) | Agrees | Found that human personality questionnaires give unstable scores for LLMs when the wording or option order changes; this study fixes one wording, so its scores carry the same caveat. |
| [Sühr, T., Dorner, F. E., Samadi, S., & Kelava, A. (2023). Challenging the validity of personality tests for large language models. arXiv:2311.05297.](https://arxiv.org/abs/2311.05297) | Agrees | Argued that LLM answers to personality tests lack the structure seen in human samples (for example agreeing with a trait and its reverse); the reverse-key check here (see the persona-entropy study) points the same way. |
| [Serapio-García, G., Safdari, M., Crepy, C., Sun, L., Fitz, S., Romero, P., Abdulhai, M., Faust, A., & Matarić, M. (2023). Personality traits in large language models. arXiv:2307.00184.](https://arxiv.org/abs/2307.00184) | Context | Showed personality measurements can be reliable and valid for some larger instruction-tuned models under specific prompts; this study uses one prompt and reports no validity test. |

## Questions people ask

### Why do some assistants score near the 4.0 floor on DISC Dominance?

Nine of the 12 proprietary families score below 5.0 on Dominance, and so does open-weight Kimi (4.7). This may reflect how these assistants were trained to describe themselves, which we did not test. In our 3-probe behavior checks, all 25 families answered directly 3 of 3 times, so a low Dominance score did not stop a model from stating a clear conclusion.

### What is the difference between a 100% tie in Cohere Command and Claude Fable?

Cohere Command (command-a) selected neutral midpoints on 100% of items, producing 12.0 / 12.0 / 12.0 / 12.0 (a 4-way D/I/S/C tie). Claude Fable 5.2 answered strongly and consistently with 4.0 D, 7.8 I, 15.0 S, and 15.0 C—creating a 100% two-way S/C tie because Steadiness and Conscientiousness matched to the point on every run.

### Can I use DISC scores to pick the most assertive coding or review model?

Not by itself. Use DISC alongside each family profile's hands-on behavior checks (k/3 sycophancy caving and answer-first directness) and Big Five scores. If you want fewer hedges and faster verdicts, start with the concrete rules in each family's tuning checklist.

### Does this mean AI models actually "have" DISC work styles?

No. DISC results capture stable default answer patterns under fixed fresh-chat questionnaire prompts—never human workplace preferences or inner intent.

## Sources

- [AI Personality Rankings (25 × 6 Atlas Overview)](https://agent-tune.com/research/ai-personality-rankings)

- [Model Profiles Directory (25 Families)](https://agent-tune.com/models/)

- [Factor Collapse & Multi-Test Audit](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit)

## Keep going

- [Atlas Overview: 25 Model Families × 6 Tests Rankings](https://agent-tune.com/research/ai-personality-rankings)
- [Per-Test: AI Big Five Personalities (10–50 Scale)](https://agent-tune.com/research/ai-big-five-personalities)
- [Per-Test: AI HEXACO Personalities (1–5 Proxy)](https://agent-tune.com/research/ai-hexaco-personalities)

## Revisions

- Dec 21, 2026 **Version 1.1.** Added 95% intervals, per-family counts, the run card and prior work. No number on the page was changed.

- Dec 21, 2026 **Version 1.2.** Corrected "Dominance stays below the 12-point midpoint everywhere": it is below 12 in 24 of 25 families, and Cohere Command A is exactly 12.0 on every style because it answered the midpoint on every item. Wherever Cohere is named as highest, the page now says so and gives the highest otherwise (Claude Haiku, 10.1). The Dominance floor of 4.0 is shared by 4 families. The sample line gave only the 1,209 runs of the latest version of each family; the unit now also gives the ranked-checkpoint total (87 checkpoints, 3,060 runs). No data value changed.

- Dec 21, 2026 **Version 1.3.** Clarified what "23 of 25" counts. It counts families whose most common single-run pattern is Steadiness, Conscientiousness or an exact S/C tie (10 S, 6 C, 7 S/C). The 2 families whose most common single-run pattern is a four-way tie (Cohere Command A and Nemotron) are not counted. By the family average scores in the table, S or C is highest, or tied for highest, in all 25 (checked against atlas-disc.csv). No data value changed. The Dominance finding now also says that the 24 other families are all below the 12-point midpoint, as version 1.2 described. The version-shift table says points instead of 'pts' (for example -19 points, 83% to 64%).

- Dec 21, 2026 **Version 1.4.** The Dominance key number said GPT Astra's 4.0 floor is "tied with 3 other families" while the page showed five families at 4.0; it now says four are tied at exactly 4.00 and that Claude Opus is 4.02, and the key findings write Claude Opus as 4.02. The version-shift table was not ordered by the Dominance change it shows. It now lists the ten largest Dominance changes, largest first, adding MiniMax, DeepSeek Flash and Llama, and the lead-in no longer says newer releases mostly gain Steadiness and Conscientiousness (Llama and MiniMax do not). "Safety-tuned" was removed from the table lead-in. The FAQ no longer says polite helpfulness and refusal training causes low Dominance; it says this may reflect how assistants were trained to describe themselves, which was not tested, and that Kimi, an open-weight model, is also near 4.0. The doubled phrase "behavior checks behavior checks" was fixed. Figure 1 put the two four-way ties (Cohere Command A and Nemotron) in its S/C bar, which showed 9 families; the bars are now S 10, S/C tie 7, C 6 and four-way tie 2. The behaviour findings now say they are 3 probes per family. The "such as 9 of 25" example in the sample limit now uses this page's 23 of 25.

- Nov 26, 2026 **Version 1.0.** First published.

### Cite this study

```
Huang, B. (2026, December 21). DISC results for 25 AI models (Version 1.4) [Technical report]. AgentTune. https://agent-tune.com/research/ai-disc-personalities
Data: 25 files, each with its sha256, listed in https://agent-tune.com/research/data/evidence/ai-disc-personalities.json
```

```
@techreport{huang2026_ai_disc_personalities,
  author      = {Huang, Bernard},
  title       = {DISC results for 25 AI models},
  institution = {AgentTune},
  year        = {2026},
  month       = {dec},
  day         = {21},
  version     = {1.4},
  url         = {https://agent-tune.com/research/ai-disc-personalities},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/ai-disc-personalities.md. Data: 25 files, each with its sha256, listed in https://agent-tune.com/research/data/evidence/ai-disc-personalities.json}
}
```

Quotable numbers from this study: [AI personality types](https://agent-tune.com/stats/ai-personality-types)

[← Big Five Scores Across 25 Models](https://agent-tune.com/research/ai-big-five-personalities)
[Study 5 of 39](https://agent-tune.com/research)
[Honesty-Humility & HEXACO Across 25 Models →](https://agent-tune.com/research/ai-hexaco-personalities)
