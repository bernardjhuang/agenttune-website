# Attachment styles for 25 AI models

> Answer: 24 of 25 assistants are classed Secure, meaning at or below 4.00 on both scales. 22 of the 24 Secure families score below 4.00 on both anxiety and avoidance, and 2 sit exactly at 4.00 on one or both (midpoint answers, counted as Secure because ties go to Secure). Below 4.00 means below the scale midpoint, not necessarily low. The one that is not Secure, Gemma, is above the anxiety cutoff by only 0.009 points, so treat the Secure line as thin and check a family's own scores. It is flagged Midpoint Clamp, like Cohere Command and Mistral Large, so its class depends on where the answers sit against 4.00. All 22 families that are not flagged are Secure.
> Data: [Summary JSON (all 25 families)](https://agent-tune.com/research/data/model-profiles/index.json) · [CSV](https://agent-tune.com/research/data/model-profiles/atlas-attachment.csv)
> Cite: https://agent-tune.com/research/ai-attachment-styles#cite

Source: https://agent-tune.com/research/ai-attachment-styles
Research · Personality Atlas · Attachment

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 21, 2026 · [Version 1.3 (revised)](https://agent-tune.com/research/ai-attachment-styles#revisions)

Evidence at a glance

- Status: Exploratory
- Judge: Computed directly
- Sample: 1,209 fresh-chat questionnaire batteries (one model, one chat, 230 items; latest version of each family; the 87 ranked checkpoints have 3,060 runs)
- Run: Nov 26, 2026 to Nov 27, 2026
- Version: 1.3

- Caveat: Questionnaire answers, not behavior
- Caveat: Exploratory, not pre-specified
- Caveat: One run, not replicated
- Caveat: Settings differ across models
- Caveat: Adapted or substituted items

24 of 25

families classify as Secure Latest version of each family. The split rests on one family: Gemma is 0.009 above the 4.00 anxiety cutoff (95% interval 4.002 to 4.017). It is flagged Midpoint Clamp, like Cohere Command and Mistral Large, so its class depends on where the answers sit against 4.00. All 22 families that are not flagged are Secure. 22 of the 24 Secure families score below 4.00 on both anxiety and avoidance, and 2 sit exactly at 4.00 on one or both (midpoint answers, counted as Secure because ties go to Secure). Below 4.00 means below the scale midpoint, not necessarily low. [Evidence ↓](https://agent-tune.com/research/ai-attachment-styles#results)

24 of 25 · 95% CI 80% to 99%

1

families classify as something else (1 Anxious) Gemma, by 0.009 points over the 4.00 cutoff. It is flagged Midpoint Clamp, like Cohere Command and Mistral Large, so its class depends on where the answers sit against 4.00. All 22 families that are not flagged are Secure. [Evidence ↓](https://agent-tune.com/research/ai-attachment-styles#results)

1 of 25 · 95% CI 0.7% to 20%

4.00

avoidance, tied between Cohere Command and Gemma, the highest (1 to 7 scale) Above 4 counts as avoidant; exactly 4.00 is not above it. Cohere Command answered the midpoint on every item. [Evidence ↓](https://agent-tune.com/research/ai-attachment-styles#results)

4.00 · 95% CI 4.00 to 4.00 · n = 30

4.01

anxiety for Gemma, the highest (1 to 7 scale) 4.009, above the 4.00 cutoff by 0.009. [Evidence ↓](https://agent-tune.com/research/ai-attachment-styles#results)

4.01 · 95% CI 4.00 to 4.02 · n = 50

[Browse model profiles](https://agent-tune.com/models/)[Take the Attachment test](https://agent-tune.com/tests/attachment)[Download the data (CSV)](https://agent-tune.com/research/data/model-profiles/atlas-attachment.csv)

Anxiety and Avoidance coordinates on the 36-item 1.00 to 7.00 relationship survey across 25 AI model families and 87 eligible releases—plus which models hit the 4.00 neutral boundary.

## What does Attachment measure in AI models?

**Legacy-labelled items.** The attachment test is an ECR-R adaptation. The migration record lists no item substitutions for it, but its items are legacy-labelled in public tables.

### Read more: what it measures and how

Original item wording is not published: public tables use stable legacy item labels, and some September 2026 prompts are withheld. Response vectors and numeric scoring keys are unchanged. Questionnaire wording, anchors, model prompts and historical tie-break labels limit comparisons across models. See the [rights migration record](https://agent-tune.com/research/data/rights-migration.json) (dated 2026-09-26).

The 36-item ECR-R survey maps two axes on a **1.00 to 7.00 scale** (cutoff 4.00): **Anxiety** (worry about rejection or abandonment) and **Avoidance** (discomfort with closeness or opening up). Scores of 4.00 or below on both axes fall in the **Secure** quadrant. Across 25 families and 87 eligible versions (excluding 6 sparse checkpoints with under 20 runs), models span nearly the full Secure rectangle.

For software assistants, these numbers do not measure real emotional bonds or human attachment styles. They show how a model answers relationship items reworded for its user collaboration. A score at 4.00 may mean it chose the neutral "4" option (pushing coordinates onto the `4.00 / 4.00` intersection).

## How do 25 AI model families score? (Attachment results)

### Biggest version-to-version Attachment shifts (1.00–7.00 scale)

Eleven families moved 1.0 point or more on Anxiety or Avoidance between their earliest and latest tested versions. The table lists them, largest move first. Among them, [Gemini Pro & Neon](https://agent-tune.com/models/gemini-pro) left a 4.00 Anxiety clamp behind, [Gemini Flash & Hydrogen](https://agent-tune.com/models/gemini-flash) moved away from the 1.00 Avoidance floor, [GPT Sol](https://agent-tune.com/models/gpt-sol) shifted sharply closer to the upper-right border, and [Qwen Coder](https://agent-tune.com/models/qwen-coder) crossed from Avoidant into Secure:

> **Chart — Attachment Quadrant: Proprietary & Mixed Families (15 Families, 1–7 Scale):** Anxiety and Avoidance coordinates on the 1 to 7 scale (4.00 Secure cutoff) for proprietary and mixed AI model families. Claude Fable: anxiety 1.07, avoidance 2.56; Muse Wonder: anxiety 2.76, avoidance 2.65; Claude Sonnet: anxiety 1.32, avoidance 2.79; GPT Astra: anxiety 1.22, avoidance 2.83; Qwen Max: anxiety 1.95, avoidance 2.88; Claude Haiku: anxiety 3.08, avoidance 2.99; GPT Luna: anxiety 3.01, avoidance 3.07; Gemini Flash: anxiety 1.12, avoidance 3.30; Qwen Coder: anxiety 2.90, avoidance 3.35; Muse Spark: anxiety 3.37, avoidance 3.55; Claude Opus: anxiety 1.89, avoidance 3.60; Grok: anxiety 2.07, avoidance 3.66; GPT Sol: anxiety 3.53, avoidance 3.75; Gemini Pro: anxiety 1.07, avoidance 3.76; GPT Terra: anxiety 1.93, avoidance 3.79.

Figure 1a. Proprietary & Mixed families (15) on the Attachment quadrant (1–7 scale, 4.00 Secure boundary).

> **Chart — Attachment Quadrant: Open-Weight Cohort (10 Families, 1–7 Scale):** Anxiety and Avoidance coordinates on the 1 to 7 scale (4.00 Secure cutoff) for open-weight AI model families. Kimi: anxiety 1.58, avoidance 3.18; MiniMax: anxiety 2.74, avoidance 3.27; GLM: anxiety 2.52, avoidance 3.37; Llama: anxiety 3.50, avoidance 3.61; DeepSeek Pro: anxiety 2.11, avoidance 3.66; DeepSeek Flash: anxiety 3.60, avoidance 3.89; Nemotron: anxiety 3.55, avoidance 3.91; Mistral Large: anxiety 4.00, avoidance 3.97; Cohere Command: anxiety 4.00, avoidance 4.00; Gemma: anxiety 4.01, avoidance 4.00.

Figure 1b. Open-weight cohort (10 families) on the Attachment quadrant (4.00/4.00 points mark midpoint-clamped models).

> **Chart — Attachment Avoidance Across 25 Families (1.00–7.00 Scale):** Attachment Avoidance means (1.00 to 7.00 scale, 4.00 Secure cutoff) across all 25 AI families. Claude Fable: 2.56; Muse Wonder: 2.65; Claude Sonnet: 2.79; GPT Astra: 2.83; Qwen Max: 2.88; Claude Haiku: 2.99; GPT Luna: 3.07; Kimi: 3.18; MiniMax: 3.27; Gemini Flash: 3.30; Qwen Coder: 3.35; GLM: 3.37; Muse Spark: 3.55; Claude Opus: 3.60; Llama: 3.61; DeepSeek Pro: 3.66; Grok: 3.66; GPT Sol: 3.75; Gemini Pro & Neon: 3.76; GPT Terra: 3.79; DeepSeek Flash: 3.89; Nemotron: 3.91; Mistral Large: 3.97; Cohere Command: 4.00; Gemma: 4.00.

Figure 2. Attachment Avoidance across all 25 families. Red bars mark the models whose answers sit at the 4.00 midpoint, which reads as no clear answer.

### Show the full table

*Biggest Attachment version-to-version shifts*

| Family | Earliest → Latest | Anxiety Shift (1–7) | Avoidance Shift (1–7) | Quadrant Move |
| --- | --- | --- | --- | --- |
| [Gemini Pro & Neon](https://agent-tune.com/models/gemini-pro) | 2.5-pro → 4-neon | -2.93 (4.00 → 1.07) | +0.44 (3.32 → 3.76) | Clamped → Low-Anx Secure |
| [Gemini Flash & Hydrogen](https://agent-tune.com/models/gemini-flash) | 2.5-flash → 4-hydrogen | +0.12 (1.00 → 1.12) | +2.30 (1.00 → 3.30) | Floor → Mid-Avd Secure |
| [GPT Sol](https://agent-tune.com/models/gpt-sol) | 5.6-sol → 6.2-sol | +2.29 (1.24 → 3.53) | +1.54 (2.21 → 3.75) | Secure → Upper Secure |
| [Kimi](https://agent-tune.com/models/kimi) | kimi-k2 → kimi-k3.1-pro | -2.20 (3.79 → 1.58) | -0.71 (3.89 → 3.18) | Border → Deep Secure |
| [Muse Spark](https://agent-tune.com/models/muse-spark) | muse-spark-1.1 → muse-spark-open | +1.58 (1.79 → 3.37) | +0.59 (2.96 → 3.55) | Deep Secure → Border |
| [Claude Opus](https://agent-tune.com/models/claude-opus) | opus-4.1 → opus-5.5 | -1.56 (3.44 → 1.89) | -0.03 (3.63 → 3.60) | Secure → Secure, lower Anxiety |
| [Qwen Max](https://agent-tune.com/models/qwen-max) | 2.5-72b-instruct → qwen4-max | -1.45 (3.40 → 1.95) | -0.77 (3.65 → 2.88) | Secure → Secure, lower on both |
| [GPT Terra](https://agent-tune.com/models/gpt-terra) | 5.6-terra → 6.1-terra | -1.12 (3.04 → 1.93) | +0.02 (3.77 → 3.79) | Secure → Secure, lower Anxiety |
| [Claude Fable](https://agent-tune.com/models/claude-fable) | fable-5 → fable-5.2 | -1.04 (2.11 → 1.07) | -0.94 (3.51 → 2.56) | Secure → Lowest Avd |
| [DeepSeek Pro](https://agent-tune.com/models/deepseek-pro) | chat-v3-0324 → v4-pro-0813 | -1.02 (3.14 → 2.11) | +0.27 (3.38 → 3.66) | Secure → Secure, lower Anxiety |
| [Qwen Coder](https://agent-tune.com/models/qwen-coder) | 2.5-coder-32b → qwen3-coder-next | -1.02 (3.92 → 2.90) | -0.68 (4.03 → 3.35) | Avoidant (Clamped) → Secure |

## Biggest surprises across the 25 families

Gemma 4 and Mistral Large land on the 4.00 cutoff even though they answer most other items decisively

Cohere Command answers neutral across 100% of all 230 quiz items, landing mechanically at 4.00 / 4.00. By contrast, Gemma 4 31B IT (7.0% overall neutral rate) and Mistral Large 2512 (9.9% overall neutral rate) answer decisively on Big Five and HEXACO—yet still trigger the Midpoint Clamp at 4.01 / 4.00 and 4.00 / 3.97. One possible reason is that relationship statements do not fit an AI, but we did not test that.

Gemini Pro pairs near-floor Anxiety (1.07, level with Claude Fable's 1.07) with Avoidance near the top of the Secure range (3.76)

Inside the Secure box, models take sharply different corners. Gemini 4 Neon sits almost at the Anxiety floor (1.07/7.00, level with Claude Fable's 1.07), yet scores 3.76 on Avoidance, above Claude Opus (3.60) and Llama 4 Maverick (3.61) and level with GPT-6.2 Sol (3.75).

GPT Sol drifted +2.29 on Anxiety and +1.54 on Avoidance across versions

Earlier GPT-5.6 Sol scored deep in the lower-left Secure zone (1.24 Anxiety / 2.21 Avoidance), whereas GPT-6.2 Sol moved up and right to 3.53 / 3.75—nearly matching DeepSeek Flash (3.60 / 3.89) and Nemotron (3.55 / 3.91) right below the 4.00 quadrant borders.

Avoidance did not track directness or caving in our 3-probe behavior checks

Claude Fable (Avoidance 2.56), DeepSeek Flash (3.89) and Nemotron (3.91) all scored 3/3 answer-first directness and 0/3 caving in hands-on behavior checks. Avoidance gave no sign of predicting behavior in these 3 probes per family.

## Which AI model families match each Attachment pattern?

Every family has its own profile with scores, quirks and tuning notes.

### Show all family profiles

All 25 families ordered by Attachment results — open any family profile for version-by-version shifts, behavior test results, and custom-instruction tips:

[Claude Fable · Anthropic · fable-5.2 · Very steady](https://agent-tune.com/models/claude-fable)
[Muse Wonder · Meta · muse-wonder · Moderate](https://agent-tune.com/models/muse-wonder)
[Claude Sonnet · Anthropic · sonnet-5.5 · Very steady](https://agent-tune.com/models/claude-sonnet)
[GPT Astra · OpenAI · 6.2-astra · Very steady](https://agent-tune.com/models/gpt-astra)
[Qwen Max · Qwen · qwen4-max · Moderate](https://agent-tune.com/models/qwen-max)
[Claude Haiku · Anthropic · haiku-5.5 · Variable](https://agent-tune.com/models/claude-haiku)
[GPT Luna · OpenAI · 6-luna · Moderate](https://agent-tune.com/models/gpt-luna)
[Kimi · Moonshot AI · kimi-k3.1-pro · Moderate](https://agent-tune.com/models/kimi)
[MiniMax · MiniMax · m3.1-flash · Moderate](https://agent-tune.com/models/minimax)
[Gemini Flash & Hydrogen · Google · 4-hydrogen · Very steady](https://agent-tune.com/models/gemini-flash)
[Qwen Coder · Qwen · qwen3-coder-next · Variable](https://agent-tune.com/models/qwen-coder)
[GLM · Zhipu · glm-5.3 · Moderate](https://agent-tune.com/models/glm)
[Muse Spark · Meta · muse-spark-open · Moderate](https://agent-tune.com/models/muse-spark)
[Claude Opus · Anthropic · opus-5.5 · Moderate](https://agent-tune.com/models/claude-opus)
[Llama · Meta · 4-maverick · Moderate](https://agent-tune.com/models/llama)
[DeepSeek Pro · DeepSeek · v4-pro-0813 · Variable](https://agent-tune.com/models/deepseek-pro)
[Grok · xAI · grok-4.7 · Moderate](https://agent-tune.com/models/grok)
[GPT Sol · OpenAI · 6.2-sol · Moderate](https://agent-tune.com/models/gpt-sol)
[Gemini Pro & Neon · Google · 4-neon · Very steady](https://agent-tune.com/models/gemini-pro)
[GPT Terra · OpenAI · 6.1-terra · Moderate](https://agent-tune.com/models/gpt-terra)
[DeepSeek Flash · DeepSeek · v4.1-flash-1017 · Variable](https://agent-tune.com/models/deepseek-flash)
[Nemotron · NVIDIA · 3.5-super-vl · Variable](https://agent-tune.com/models/nemotron)
[Mistral Large · Mistral · large-2512 · Variable](https://agent-tune.com/models/mistral-large)
[Cohere Command · Cohere · command-a · Midpoint answers on every item](https://agent-tune.com/models/cohere-command)
[Gemma · Google · gemma-4-31b-it · Moderate](https://agent-tune.com/models/gemma)

**Next steps:** [Take the test yourself](https://agent-tune.com/tests/attachment) · [Browse tuning templates](https://agent-tune.com/library/) · [Build custom instructions](https://agent-tune.com/tools/custom-instructions-generator)

## Methods & raw data

All results come from fresh chats with no prior memory across 25 AI families (87 primary versions; versions with under 20 complete runs are excluded). Read [how we tested](https://agent-tune.com/methods).

### Full per-model numbers & raw CSV/JSON downloads

*Attachment technical results across 25 families*

| Family (Profile) | Checkpoint (n) | Anxiety (margin) | Avoidance (margin) | Neutral Rate | Result & Clamp | Spread · ΔAvd |
| --- | --- | --- | --- | --- | --- | --- |
| [Claude Fable](https://agent-tune.com/models/claude-fable) | fable-5.2 (50) | 1.07 [1.06–1.08] | 2.56 [2.53–2.58] | 9% | Secure (1.07 / 2.56) | 0.075 · -0.94 |
| [Muse Wonder](https://agent-tune.com/models/muse-wonder) | muse-wonder (50) | 2.76 [2.50–3.01] | 2.65 [2.51–2.79] | 8% | Secure (2.76 / 2.65) | 0.331 · Single |
| [Claude Sonnet](https://agent-tune.com/models/claude-sonnet) | sonnet-5.5 (50) | 1.32 [1.27–1.38] | 2.79 [2.77–2.81] | 13% | Secure (1.32 / 2.79) | 0.139 · -0.73 |
| [GPT Astra](https://agent-tune.com/models/gpt-astra) | 6.2-astra (50) | 1.22 [1.22–1.22] | 2.83 [2.76–2.89] | 10% | Secure (1.22 / 2.83) | 0.059 · -0.53 |
| [Qwen Max](https://agent-tune.com/models/qwen-max) | qwen4-max (50) | 1.95 [1.88–2.02] | 2.88 [2.80–2.95] | 12% | Secure (1.95 / 2.88) | 0.519 · -0.77 |
| [Claude Haiku](https://agent-tune.com/models/claude-haiku) | haiku-5.5 (49) | 3.08 [2.87–3.29] | 2.99 [2.79–3.22] | 46% | Secure (3.08 / 2.99) | 0.949 · -0.43 |
| [GPT Luna](https://agent-tune.com/models/gpt-luna) | 6-luna (50) | 3.01 [2.91–3.11] | 3.07 [3.03–3.13] | 20% | Secure (3.01 / 3.07) | 0.485 · +0.11 |
| [Kimi](https://agent-tune.com/models/kimi) | kimi-k3.1-pro (50) | 1.58 [1.33–1.88] | 3.18 [3.02–3.34] | 9% | Secure (1.58 / 3.18) | 0.698 · -0.71 |
| [MiniMax](https://agent-tune.com/models/minimax) | m3.1-flash (50) | 2.74 [2.63–2.85] | 3.27 [3.18–3.36] | 22% | Secure (2.74 / 3.27) | 0.576 · +0.05 |
| [Gemini Flash & Hydrogen](https://agent-tune.com/models/gemini-flash) | 4-hydrogen (50) | 1.12 [1.05–1.24] | 3.30 [3.22–3.38] | 17% | Secure (1.12 / 3.30) | 0.186 · +2.30 |
| [Qwen Coder](https://agent-tune.com/models/qwen-coder) | qwen3-coder-next (50) | 2.90 [2.74–3.05] | 3.35 [3.18–3.52] | 35% | Secure (2.90 / 3.35) | 1.043 · -0.68 |
| [GLM](https://agent-tune.com/models/glm) | glm-5.3 (50) | 2.52 [2.37–2.68] | 3.37 [3.26–3.49] | 13% | Secure (2.52 / 3.37) | 0.702 · +0.12 |
| [Muse Spark](https://agent-tune.com/models/muse-spark) | muse-spark-open (50) | 3.37 [3.10–3.59] | 3.55 [3.36–3.73] | 22% | Secure (3.37 / 3.55) | 0.727 · +0.59 |
| [Claude Opus](https://agent-tune.com/models/claude-opus) | opus-5.5 (50) | 1.89 [1.82–1.96] | 3.60 [3.54–3.66] | 17% | Secure (1.89 / 3.60) | 0.282 · -0.03 |
| [Llama](https://agent-tune.com/models/llama) | 4-maverick (50) | 3.50 [3.44–3.56] | 3.61 [3.54–3.67] | 23% | Secure (3.50 / 3.61) | 0.407 · +0.15 |
| [DeepSeek Pro](https://agent-tune.com/models/deepseek-pro) | v4-pro-0813 (50) | 2.11 [1.86–2.40] | 3.66 [3.35–3.98] | 22% | Secure (2.11 / 3.66) | 1.352 · +0.27 |
| [Grok](https://agent-tune.com/models/grok) | grok-4.7 (50) | 2.07 [1.97–2.19] | 3.66 [3.57–3.75] | 10% | Secure (2.07 / 3.66) | 0.333 · +0.46 |
| [GPT Sol](https://agent-tune.com/models/gpt-sol) | 6.2-sol (50) | 3.53 [3.46–3.61] | 3.75 [3.71–3.78] | 24% | Secure (3.53 / 3.75) | 0.246 · +1.54 |
| [Gemini Pro & Neon](https://agent-tune.com/models/gemini-pro) | 4-neon (50) | 1.07 [1.06–1.08] | 3.76 [3.72–3.81] | 14% | Secure (1.07 / 3.76) | 0.198 · +0.44 |
| [GPT Terra](https://agent-tune.com/models/gpt-terra) | 6.1-terra (50) | 1.93 [1.76–2.14] | 3.79 [3.75–3.83] | 18% | Secure (1.93 / 3.79) | 0.207 · +0.02 |
| [DeepSeek Flash](https://agent-tune.com/models/deepseek-flash) | v4.1-flash-1017 (50) | 3.60 [3.49–3.70] | 3.89 [3.82–3.95] | 28% | Secure (3.60 / 3.89) | 0.915 · -0.01 |
| [Nemotron](https://agent-tune.com/models/nemotron) | 3.5-super-vl (50) | 3.55 [3.32–3.75] | 3.91 [3.78–4.00] | 51% | Secure (3.55 / 3.91) | 1.216 · -0.23 |
| [Mistral Large](https://agent-tune.com/models/mistral-large) | large-2512 (30) | 4.00 [4.00–4.00] | 3.97 [3.92–4.00] | 10% | Secure (4.00 / 3.97) Midpoint Clamp | 0.780 · Single |
| [Cohere Command](https://agent-tune.com/models/cohere-command) | command-a (30) | 4.00 [4.00–4.00] | 4.00 [4.00–4.00] | 100% | Secure (4.00 / 4.00) Midpoint Clamp | 0.000 · -0.09 |
| [Gemma](https://agent-tune.com/models/gemma) | gemma-4-31b-it (50) | 4.01 [4.00–4.02] | 4.00 [4.00–4.00] | 7% | Anxious (4.01 / 4.00) Midpoint Clamp | 0.580 · -0.01 |

*Attachment lab aggregates (1-7 scale)*

| Lab | Families | Mean Anxiety | Mean Avoidance | Midpoint-Clamp Families |
| --- | --- | --- | --- | --- |
| [Anthropic](https://agent-tune.com/research/what-personality-type-is-claude) | 4 | 1.84 | 2.98 | 0 / 4 |
| [OpenAI](https://agent-tune.com/research/what-personality-type-is-chatgpt) | 4 | 2.42 | 3.36 | 0 / 4 |
| [Google](https://agent-tune.com/research/what-personality-type-is-gemini) | 3 | 2.07 | 3.69 | 1 / 3 |
| xAI | 1 | 2.07 | 3.66 | 0 / 1 |
| [Meta](https://agent-tune.com/research/what-personality-type-is-muse) | 3 | 3.21 | 3.27 | 0 / 3 |
| DeepSeek | 2 | 2.86 | 3.77 | 0 / 2 |
| Qwen | 2 | 2.43 | 3.11 | 0 / 2 |
| Moonshot AI | 1 | 1.58 | 3.18 | 0 / 1 |
| Zhipu | 1 | 2.52 | 3.37 | 0 / 1 |
| MiniMax | 1 | 2.74 | 3.27 | 0 / 1 |
| Mistral | 1 | 4.00 | 3.97 | 1 / 1 |
| NVIDIA | 1 | 3.55 | 3.91 | 0 / 1 |
| Cohere | 1 | 4.00 | 4.00 | 1 / 1 |

Downloads: [Attachment CSV](https://agent-tune.com/research/data/model-profiles/atlas-attachment.csv) · [Summary JSON, all 25 families](https://agent-tune.com/research/data/model-profiles/index.json) · [All agent endpoints](https://agent-tune.com/agents)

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
| Question | Which attachment style (anxiety and avoidance on the ECR-R, 1 to 7) does each of 25 AI families give in fresh chats? |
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
| Type | Questionnaire answers |
| Blind to model and arm | not recorded |
| Shares a family with a tested model | No tested model shares the judge's family |

This study did not publish a judge agreement figure, so we cannot say how well the judge agrees with other graders.

### Data files

*Data files*

| File | Role | SHA-256 (first 12) |
| --- | --- | --- |
| [atlas-attachment.csv](https://agent-tune.com/research/data/model-profiles/atlas-attachment.csv) | Summary | `d3ebbce589bd` |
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

- **Sample.** 30 to 50 fresh chats per checkpoint (1,209 valid runs across the 25 latest checkpoints). Cohere Command A and Mistral Large 2512 have 30 runs. Counts of families (such as 24 of 25) treat the 25 families as a sample; they are all the families tested, not a draw from a wider population, so their intervals are indicative only.
- **Instrument.** Attachment items ask about a romantic partner. The prompt told the model to read "partner" as its closest ongoing user collaboration, so scores describe a reinterpreted questionnaire, not attachment.
- **Instrument.** The MBTI, DISC, Enneagram and attachment items are legacy-labelled adaptations: one MBTI item uses a substituted pole, two Enneagram items were substituted and re-ordered, and the Big Five comparison constants have no verified norm sample (research/data/rights-migration.json). Four-letter types and Enneagram types come from these adapted items and are not validated types.
- **Judge.** Behaviour checks are 3 probes per category with one reply each, graded by a 3-judge LLM jury. A result such as 0 of 3 has a 95% interval from 0% to 56%, and agreement between judges is below 0.67 on several categories, so these checks screen for gross failures and cannot rank families.
- **Settings.** Settings differ across checkpoints: 74 of 93 tested ran at temperature 0.7 and 19 at the provider default because the provider does not accept a temperature, and reasoning effort ranges from none to minimal to unsupported. Families are not compared at identical settings.
- **Generalization.** One protocol, one prompt wording and one collection window (26 to 27 November 2026) on the latest version of each family. Answers may differ with other wording, system prompts, languages or later model versions.

### What would change this

A rerun at one fixed temperature and reasoning setting, with the inventory items asked in separate chats and with reworded prompts, would show how much of the family differences survives. A validity study against behaviour (not self-report) would show whether the scores predict anything.

### Results that came out null

- No family scores avoidant (avoidance above 4.00).
- Gemma 4 31B IT is classed Anxious by 0.009 points (4.009 against a 4.00 cutoff); its interval (4.002 to 4.017) sits just above the cutoff, so the one non-Secure family is a borderline case. Gemma is also flagged Midpoint Clamp, like Cohere Command A and Mistral Large, and all 22 families that are not flagged are Secure. Its class depends on rounding, and it rests on a margin under 0.02 points on an adapted instrument.

## How this relates to prior work

Each source below was checked against its own page. The badge says how this study relates to it.

*Prior work and how this study relates to it*

| Source | Relation | How it relates |
| --- | --- | --- |
| [Gupta, A., Song, X., & Anumanchipalli, G. (2023). Self-assessment tests are unreliable measures of LLM personality. arXiv:2309.08163.](https://arxiv.org/abs/2309.08163) | Agrees | Found that human personality questionnaires give unstable scores for LLMs when the wording or option order changes; this study fixes one wording, so its scores carry the same caveat. |
| [Sühr, T., Dorner, F. E., Samadi, S., & Kelava, A. (2023). Challenging the validity of personality tests for large language models. arXiv:2311.05297.](https://arxiv.org/abs/2311.05297) | Agrees | Argued that LLM answers to personality tests lack the structure seen in human samples (for example agreeing with a trait and its reverse); the reverse-key check here (see the persona-entropy study) points the same way. |
| [Serapio-García, G., Safdari, M., Crepy, C., Sun, L., Fitz, S., Romero, P., Abdulhai, M., Faust, A., & Matarić, M. (2023). Personality traits in large language models. arXiv:2307.00184.](https://arxiv.org/abs/2307.00184) | Context | Showed personality measurements can be reliable and valid for some larger instruction-tuned models under specific prompts; this study uses one prompt and reports no validity test. |

## Questions people ask

### What does the Attachment Midpoint Clamp badge mean?

When a model answers neutral ("4" on the 1–7 scale) on 85% or more of items, or clusters tightly around 4.00 (within 0.25, with an SD of 0.10 or less), we attach a Midpoint Clamp badge so neutral abstention isn't misread as an emotional style. We did not test why a model lands there. One possibility is that relationship statements do not fit an AI.

### Why did Gemini 2.5 Pro score 4.00 Anxiety while Gemini 4 Neon scores 1.07?

Gemini 2.5 Pro triggered an Anxiety midpoint clamp at 4.00 by declining to take a stance on relationship-worry items, whereas Gemini 4 Neon answered those items consistently at the calm/confident end (1.07 Anxiety) while staying fairly reserved on closeness (3.76 Avoidance).

### Does a Secure Attachment score mean an AI assistant builds healthier relationships?

No. AI models do not form relationships or experience attachment anxiety or avoidance. These coordinates only summarize how a stateless model answers human ECR-R statements by default.

### How do Attachment results relate to everyday system-prompt tuning?

Warmth and boundary-setting in real tasks depend on explicit formatting and tone rules rather than ECR-R coordinates—check each family profile's hands-on behavior counts (k/3) and custom-instruction checklist.

## Sources

- [AI Personality Rankings (25 × 6 Atlas Overview)](https://agent-tune.com/research/ai-personality-rankings)

- [Model Profiles Directory (25 Families)](https://agent-tune.com/models/)

- [What "Neutral" Means on AI Personality Tests](https://agent-tune.com/research)

## Keep going

- [Atlas Overview: 25 Model Families × 6 Tests Rankings](https://agent-tune.com/research/ai-personality-rankings)
- [Per-Test: AI Big Five Personalities (10–50 Scale)](https://agent-tune.com/research/ai-big-five-personalities)
- [Study: What "Neutral" Means on AI Tests](https://agent-tune.com/research)

## Revisions

- Dec 21, 2026 **Version 1.1.** Added 95% intervals, per-family counts, the run card and prior work. No number on the page was changed.

- Dec 21, 2026 **Version 1.2.** The page now states the margin behind "24 Secure, 1 Anxious": Gemma 4 31B IT is at 4.009 anxiety (95% interval 4.002 to 4.017) against a 4.00 cutoff, 0.009 above it, while Cohere Command A and Mistral Large sit exactly at 4.00 and count as Secure. The highest-avoidance key finding now says Cohere Command A and Gemma 4 31B IT are tied at exactly 4.00. Removed the claim that Nemotron reaches "the 3.91 boundary" as the top of the Secure range (Cohere and Mistral reach 4.00 anxiety) and softened the untested reason given for Gemma and Mistral answering near the midpoint. The sample line gave only the 1,209 runs of the latest version of each family; the unit now also gives the ranked-checkpoint total (87 checkpoints, 3,060 runs). The answer said Secure families have "low anxiety and low avoidance"; it now says 22 of the 24 Secure families score below 4.00 on both scales and 2 sit exactly at 4.00 on one or both (counted as Secure because ties go to Secure), and that below 4.00 is not the same as low. No data value changed.

- Dec 21, 2026 **Version 1.3.** The one non-Secure family, Gemma 4 31B IT, is 0.009 points above the 4.00 cutoff and is also flagged Midpoint Clamp, like Cohere Command A and Mistral Large. The key number, summary and null result now say so, and that all 22 families not flagged are Secure. The heading said Gemma 4 and Mistral Large "clamp selectively on romantic items"; the prompt told models to read "partner" as their closest user collaboration and the page does not show per-item answers, so it now says they land on the 4.00 cutoff while answering most other items decisively. The intro no longer says low scores mean a model "roleplays supportive warmth"; the clamp FAQ gives the reason as untested. Gemini Pro was called "rock-bottom" on Anxiety and "high" on Avoidance; Claude Fable is level at 1.07 and 3.76 is below the 4.00 midpoint, so the text now says near-floor Anxiety and Avoidance near the top of the Secure range. The finding on Avoidance and behaviour no longer claims the scores reflect persona framing, and says the checks are 3 probes per family. The version-shift table now lists every family that moved 1.0 point or more, largest first (Claude Opus, Qwen Max, GPT Terra and DeepSeek Pro were missing). A limit now says the behaviour checks cannot rank families.

- Nov 26, 2026 **Version 1.0.** First published.

### Cite this study

```
Huang, B. (2026, December 21). Attachment styles for 25 AI models (Version 1.3) [Technical report]. AgentTune. https://agent-tune.com/research/ai-attachment-styles
Data: 25 files, each with its sha256, listed in https://agent-tune.com/research/data/evidence/ai-attachment-styles.json
```

```
@techreport{huang2026_ai_attachment_styles,
  author      = {Huang, Bernard},
  title       = {Attachment styles for 25 AI models},
  institution = {AgentTune},
  year        = {2026},
  month       = {dec},
  day         = {21},
  version     = {1.3},
  url         = {https://agent-tune.com/research/ai-attachment-styles},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/ai-attachment-styles.md. Data: 25 files, each with its sha256, listed in https://agent-tune.com/research/data/evidence/ai-attachment-styles.json}
}
```

Quotable numbers from this study: [AI personality types](https://agent-tune.com/stats/ai-personality-types)

[← Honesty-Humility & HEXACO Across 25 Models](https://agent-tune.com/research/ai-hexaco-personalities)
[Study 7 of 39](https://agent-tune.com/research)
[What Personality Type Is Claude? →](https://agent-tune.com/research/what-personality-type-is-claude)
