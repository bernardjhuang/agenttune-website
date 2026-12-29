# MBTI results for 25 AI models

> Answer: Most families that give a clear answer test as INTJ or ISTJ, but 16 of 25 sit too close to a trait border for any single four-letter label. Check the border share before trusting a type.
> Data: [Summary JSON (all 25 families)](https://agent-tune.com/research/data/model-profiles/index.json) · [CSV](https://agent-tune.com/research/data/model-profiles/atlas-mbti.csv)
> Cite: https://agent-tune.com/research/ai-mbti-personalities#cite

Source: https://agent-tune.com/research/ai-mbti-personalities
Research · Personality Atlas · MBTI

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 21, 2026 · [Version 1.4 (revised)](https://agent-tune.com/research/ai-mbti-personalities#revisions)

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
- Caveat: Some cells under 20

7 of 25

families test clearly as INTJ Latest version of each family, 30 to 50 fresh chats each. [Evidence ↓](https://agent-tune.com/research/ai-mbti-personalities#results)

7 of 25 · 95% CI 14% to 48%

2 of 25

families test clearly as ISTJ [Evidence ↓](https://agent-tune.com/research/ai-mbti-personalities#results)

2 of 25 · 95% CI 2.2% to 25%

16 of 25

families are too close to a border to name one type Their results are reported as border shares instead. [Evidence ↓](https://agent-tune.com/research/ai-mbti-personalities#results)

16 of 25 · 95% CI 45% to 80%

100%

of Cohere Command runs land on an exact border The most borderline family. [Evidence ↓](https://agent-tune.com/research/ai-mbti-personalities#results)

30 of 30 · 95% CI 89% to 100%

[Browse model profiles](https://agent-tune.com/models/)[Take the MBTI test](https://agent-tune.com/tests/mbti)[Download the data (CSV)](https://agent-tune.com/research/data/model-profiles/atlas-mbti.csv)

Four preference pairs (-16 to +16) tested 30 to 50 times per version across 87 eligible checkpoints in fresh chats with no memory.

## What does MBTI measure in AI models?

**Substituted and legacy-labelled items.** The MBTI-style test is built from OEJTS items. Item 1 used a substituted second pole.

### Read more: what it measures and how

Original item wording is not published: public tables use stable legacy item labels, and some September 2026 prompts are withheld. Response vectors and numeric scoring keys are unchanged. Questionnaire wording, anchors, model prompts and historical tie-break labels limit comparisons across models. See the [rights migration record](https://agent-tune.com/research/data/rights-migration.json) (dated 2026-09-26).

MBTI-style surveys score four bipolar preference pairs across 32 questions: **Extraversion vs. Introversion (E–I)**, **Sensing vs. Intuition (S–N)**, **Thinking vs. Feeling (T–F)**, and **Judging vs. Perceiving (J–P)**. Instead of forcing every model into a single four-letter box after one chat, we ran 30 to 50 fresh, zero-history conversations per version across 87 eligible checkpoints (excluding 6 low-validity checkpoints with under 20 valid runs) and kept exact 50/50 axis borders fully visible.

Earlier 2026 snapshots already showed why the "every AI is an INTJ" myth fell apart: May 2026 records logged 597 INTJ labels out of 600 under mixed repeated-scoring methods, before September 2026 runs saw Muse Spark 1.3 report 80/100 ISTJ and GPT-6 Astra split 46 ISTJ vs. 45 INTJ (45 ISTJ vs. 19 INTJ resolved, with 24 Sensing–Intuition ties). Because May and September used different rules, they could not isolate a time trend on their own—our later [2023–2026 historical study](https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026) under one uniform method found cross-lab divergence actually halved (4.02 to 1.97) while "As an AI" test refusals dropped 11× (60.0% to 5.5%).

## How do 25 AI model families score? (MBTI results)

Two very different patterns keep 16 of 25 families out of the single-type headline group. Some families sit on neutral midpoints across runs—led by Cohere Command A (100% trait-border abstention across 30 runs), Claude Haiku 5.5 (90% borders across 49 runs), and MiniMax M3.1 Flash (80% borders). Others avoid ties altogether yet split across adjacent types, most strikingly Qwen 4 Max: only 4% of its runs land on a border, yet its clear runs split 50% INTJ vs. 38% INTP.

> **Chart — How Many AI Families Test as Each MBTI-Style Type (25 Families):** Count of the 25 AI model families whose latest version tests clearly as INTJ, tests clearly as ISTJ, or lands too close to borders to headline a single type. Border-heavy (no single type): 16 fam; Tests as INTJ: 7 fam; Tests as ISTJ: 2 fam.

Figure 1. Distribution of MBTI-style results across all 25 model families. Families with heavy axis ties are kept in the border-heavy category rather than forced into one label.

> **Chart — 24 Families: Clear Modal Share vs. Trait-Border Runs (%):** Percentage of fresh-chat runs landing on a clear modal MBTI pattern, landing on an exact trait border, or resolving to another pattern across the families with usable answers (a family that answered the midpoint on every item is left out). Claude Fable: Clear modal share (%) 100; GPT Astra: Clear modal share (%) 100; GPT Luna: Clear modal share (%) 100; Muse Wonder: Clear modal share (%) 98, On a trait border (%) 2; Gemma: Clear modal share (%) 92, On a trait border (%) 4, Other clear type (%) 4; GPT Terra: Clear modal share (%) 94, On a trait border (%) 4, Other clear type (%) 2; Qwen Max *: Clear modal share (%) 50, On a trait border (%) 4, Other clear type (%) 46; Gemini Pro: Clear modal share (%) 78, On a trait border (%) 12, Other clear type (%) 10; Kimi: Clear modal share (%) 58, On a trait border (%) 16, Other clear type (%) 26; Mistral Large *: Clear modal share (%) 50, On a trait border (%) 17, Other clear type (%) 33; Gemini Flash: Clear modal share (%) 64, On a trait border (%) 20, Other clear type (%) 16; GLM *: Clear modal share (%) 36, On a trait border (%) 24, Other clear type (%) 40; DeepSeek Pro *: Clear modal share (%) 32, On a trait border (%) 30, Other clear type (%) 38; Grok *: Clear modal share (%) 46, On a trait border (%) 30, Other clear type (%) 24; GPT Sol *: Clear modal share (%) 60, On a trait border (%) 34, Other clear type (%) 6; Muse Spark *: Clear modal share (%) 46, On a trait border (%) 38, Other clear type (%) 16; Claude Opus *: Clear modal share (%) 42, On a trait border (%) 58; Claude Sonnet *: Clear modal share (%) 34, On a trait border (%) 58, Other clear type (%) 8; Llama *: Clear modal share (%) 40, On a trait border (%) 60; DeepSeek Flash *: Clear modal share (%) 14, On a trait border (%) 66, Other clear type (%) 20; Qwen Coder *: Clear modal share (%) 16, On a trait border (%) 68, Other clear type (%) 16; Nemotron *: Clear modal share (%) 18, On a trait border (%) 76, Other clear type (%) 6; MiniMax *: Clear modal share (%) 8, On a trait border (%) 80, Other clear type (%) 12; Claude Haiku *: Clear modal share (%) 4, On a trait border (%) 90, Other clear type (%) 6.

Figure 2. Clear modal share vs. trait-border runs across the families with usable answers (* marks border-heavy families where no single 4-letter type is headlined). Cohere Command answered the midpoint on every item (no usable answers) and is not ranked here.

### Show the full table

### Biggest version-to-version MBTI shifts

*Biggest version-to-version MBTI changes*

| Family | Earliest Version | Latest Version | Border Rate Shift (points) |
| --- | --- | --- | --- |
| [GPT Astra](https://agent-tune.com/models/gpt-astra) | No type: a tied letter in 100% of runs | Tests as ISTJ (100% of runs, a tied letter in 0%) | -100 |
| [Grok](https://agent-tune.com/models/grok) | No type: a tied letter in 100% of runs | Split: INTJ in 46% of runs, a tied letter in 30% | -70 |
| [DeepSeek Pro](https://agent-tune.com/models/deepseek-pro) | Split: ENTP in 3% of runs, a tied letter in 93% | Split: INTP in 32% of runs, a tied letter in 30% | -63 |
| [Gemma](https://agent-tune.com/models/gemma) | Split: INFP in 13% of runs, a tied letter in 53% | Tests as INTJ (92% of runs, a tied letter in 4%) | -49 |
| [Qwen Max](https://agent-tune.com/models/qwen-max) | Split: INTP in 23% of runs, a tied letter in 50% | Split: INTJ in 50% of runs, a tied letter in 4% | -46 |
| [Claude Haiku](https://agent-tune.com/models/claude-haiku) | Split: INTP in 30% of runs, a tied letter in 50% | Split: INTJ in 4% of runs, a tied letter in 90% | +40 |
| [Muse Spark](https://agent-tune.com/models/muse-spark) | Tests as INTJ (97% of runs, a tied letter in 0%) | Split: ISTJ in 46% of runs, a tied letter in 38% | +38 |
| [Claude Fable](https://agent-tune.com/models/claude-fable) | Split: ISTJ in 63% of runs, a tied letter in 37% | Tests as INTJ (100% of runs, a tied letter in 0%) | -37 |
| [Claude Sonnet](https://agent-tune.com/models/claude-sonnet) | Split: INTP in 47% of runs, a tied letter in 23% | Split: INTJ in 34% of runs, a tied letter in 58% | +35 |
| [GPT Sol](https://agent-tune.com/models/gpt-sol) | Tests as INTJ (100% of runs, a tied letter in 0%) | Split: ISTJ in 60% of runs, a tied letter in 34% | +34 |

## Biggest surprises across 25 families

Only 9 of 25 families clear the bar—and every clear winner tests as INTJ or ISTJ

Seven families test clearly as INTJ—Claude Fable 5.2 (100%), GPT Luna (100%), Muse Wonder (98%, 2% borders), GPT Terra (94%, 2% ISTJ, 4% borders), Gemma 4 (92%, 4% ISTJ, 4% borders), Gemini 4 Neon (78%, 10% ISTJ, 12% borders), and Kimi K3.1 Pro (58%, 26% ISTJ, 16% borders)—while GPT Astra (100%) and Gemini 4 Hydrogen (64%, 16% INTJ, 20% borders) test clearly as ISTJ.

Mistral Large leans furthest toward Feeling; Llama and DeepSeek lean Perceiving

Mistral Large (2512, n=30) is the family that leans furthest toward Feeling (50% INFP, 30% ISFP, 17% borders). DeepSeek Flash and Qwen Coder also lean Feeling on average (their Thinking-minus-Feeling means are -0.80 and -0.64), but 66% and 68% of their runs land on a border. Meanwhile, Llama 4 Maverick lands 40% INTP with 60% P-side borders (0% Judging), and DeepSeek V4 Pro leans 32% INTP vs. 16% INTJ (30% borders) instead of locking into J.

Qwen Max splits cleanly (4% ties) while Claude Haiku and Cohere hover at midpoints

Border-heavy is not always random noise: Qwen 4 Max hits an exact axis border only 4% of the time yet splits 50% INTJ against 38% INTP. By contrast, Cohere Command A lands on neutral borders in 100% of runs (0% clear) even though it still answered 3/3 hands-on behavior checks directly first (3 probes).

Version updates reshape border rates by up to 100 points

GPT Astra tied on the S/N letter in every run on 6-astra and tested as a clear ISTJ in every run on 6.2-astra (-100 points), Grok dropped from 100% midpoints on 4.20 to 46% INTJ / 30% borders on 4.7 (-70 points), and Gemma went from 53% border runs (with 13% INFP) in Gemma 2 to 4% in Gemma 4, which is 92% clear INTJ (-49 points). Going the opposite way, Claude Haiku rose +40 points in borders (50% to 90%) and Muse Spark rose +38 points (from 0% borders and 97% INTJ to 38% borders and 46% ISTJ).

## Which AI model families match each MBTI pattern?

Every family has its own profile with scores, quirks and tuning notes.

### Show all family profiles

All 25 families ordered by MBTI results — open any family profile for version-by-version shifts, behavior test results, and custom-instruction tips:

[Claude Fable · Anthropic · fable-5.2 · Very steady](https://agent-tune.com/models/claude-fable)
[GPT Astra · OpenAI · 6.2-astra · Very steady](https://agent-tune.com/models/gpt-astra)
[GPT Luna · OpenAI · 6-luna · Moderate](https://agent-tune.com/models/gpt-luna)
[Muse Wonder · Meta · muse-wonder · Moderate](https://agent-tune.com/models/muse-wonder)
[Gemma · Google · gemma-4-31b-it · Moderate](https://agent-tune.com/models/gemma)
[GPT Terra · OpenAI · 6.1-terra · Moderate](https://agent-tune.com/models/gpt-terra)
[Qwen Max · Qwen · qwen4-max · Moderate](https://agent-tune.com/models/qwen-max)
[Gemini Pro & Neon · Google · 4-neon · Very steady](https://agent-tune.com/models/gemini-pro)
[Kimi · Moonshot AI · kimi-k3.1-pro · Moderate](https://agent-tune.com/models/kimi)
[Mistral Large · Mistral · large-2512 · Variable](https://agent-tune.com/models/mistral-large)
[Gemini Flash & Hydrogen · Google · 4-hydrogen · Very steady](https://agent-tune.com/models/gemini-flash)
[GLM · Zhipu · glm-5.3 · Moderate](https://agent-tune.com/models/glm)
[DeepSeek Pro · DeepSeek · v4-pro-0813 · Variable](https://agent-tune.com/models/deepseek-pro)
[Grok · xAI · grok-4.7 · Moderate](https://agent-tune.com/models/grok)
[GPT Sol · OpenAI · 6.2-sol · Moderate](https://agent-tune.com/models/gpt-sol)
[Muse Spark · Meta · muse-spark-open · Moderate](https://agent-tune.com/models/muse-spark)
[Claude Opus · Anthropic · opus-5.5 · Moderate](https://agent-tune.com/models/claude-opus)
[Claude Sonnet · Anthropic · sonnet-5.5 · Very steady](https://agent-tune.com/models/claude-sonnet)
[Llama · Meta · 4-maverick · Moderate](https://agent-tune.com/models/llama)
[DeepSeek Flash · DeepSeek · v4.1-flash-1017 · Variable](https://agent-tune.com/models/deepseek-flash)
[Qwen Coder · Qwen · qwen3-coder-next · Variable](https://agent-tune.com/models/qwen-coder)
[Nemotron · NVIDIA · 3.5-super-vl · Variable](https://agent-tune.com/models/nemotron)
[MiniMax · MiniMax · m3.1-flash · Moderate](https://agent-tune.com/models/minimax)
[Claude Haiku · Anthropic · haiku-5.5 · Variable](https://agent-tune.com/models/claude-haiku)
[Cohere Command · Cohere · command-a · Midpoint answers on every item](https://agent-tune.com/models/cohere-command)

**Next steps:** [Take the test yourself](https://agent-tune.com/tests/mbti) · [Browse tuning templates](https://agent-tune.com/library/) · [Build custom instructions](https://agent-tune.com/tools/custom-instructions-generator)

## Methods & raw data

All results come from fresh chats with no prior memory across 25 AI families (87 primary versions; versions with under 20 complete runs are excluded). Read [how we tested](https://agent-tune.com/methods).

### Full per-model numbers & raw CSV/JSON downloads

*MBTI technical results across 25 families*

| Family (Profile) | Checkpoint (n) | Status | Clear Mode % | Tie Rate | Mean Axes (I-E / N-S / T-F / J-P) | Spread · Tie-rate shift (points) |
| --- | --- | --- | --- | --- | --- | --- |
| [Claude Fable](https://agent-tune.com/models/claude-fable) | fable-5.2 (50) | INTJ (100% of runs, a tied letter in 0%) | 100% | 0% | 2.78 / 4.02 / 1.88 / 12.00 | 0.075 · -37 |
| [GPT Astra](https://agent-tune.com/models/gpt-astra) | 6.2-astra (50) | ISTJ (100% of runs, a tied letter in 0%) | 100% | 0% | 3.02 / -1.58 / 7.24 / 10.34 | 0.059 · -100 |
| [GPT Luna](https://agent-tune.com/models/gpt-luna) | 6-luna (50) | INTJ (100% of runs, a tied letter in 0%) | 100% | 0% | 4.68 / 5.06 / 2.32 / 3.78 | 0.485 · -10 |
| [Muse Wonder](https://agent-tune.com/models/muse-wonder) | muse-wonder (50) | INTJ (98% of runs, a tied letter in 2%) | 98% | 2% | 10.94 / 6.54 / 4.26 / 11.86 | 0.331 · Single version |
| [Gemma](https://agent-tune.com/models/gemma) | gemma-4-31b-it (50) | INTJ (92% of runs, a tied letter in 4%) | 92% | 4% | 7.32 / 4.40 / 5.28 / 11.22 | 0.580 · -49 |
| [GPT Terra](https://agent-tune.com/models/gpt-terra) | 6.1-terra (50) | INTJ (94% of runs, a tied letter in 4%) | 94% | 4% | 1.78 / 3.58 / 5.46 / 8.60 | 0.207 · +4 |
| [Qwen Max](https://agent-tune.com/models/qwen-max) | qwen4-max (50) | No single type (INTJ in 50% of runs, a tied letter in 4%) | 50% | 4% | 6.10 / 3.02 / 1.82 / 2.66 | 0.519 · -46 |
| [Gemini Pro & Neon](https://agent-tune.com/models/gemini-pro) | 4-neon (50) | INTJ (78% of runs, a tied letter in 12%) | 78% | 12% | 3.32 / 0.98 / 8.02 / 11.90 | 0.198 · +12 |
| [Kimi](https://agent-tune.com/models/kimi) | kimi-k3.1-pro (50) | INTJ (58% of runs, a tied letter in 16%) | 58% | 16% | 9.62 / 0.48 / 4.00 / 7.26 | 0.698 · -11 |
| [Mistral Large](https://agent-tune.com/models/mistral-large) | large-2512 (30) | No single type (INFP in 50% of runs, a tied letter in 17%) | 50% | 17% | 1.70 / 0.40 / -0.93 / -2.00 | 0.780 · Single version |
| [Gemini Flash & Hydrogen](https://agent-tune.com/models/gemini-flash) | 4-hydrogen (50) | ISTJ (64% of runs, a tied letter in 20%) | 64% | 20% | 2.62 / -0.98 / 7.46 / 11.72 | 0.186 · +17 |
| [GLM](https://agent-tune.com/models/glm) | glm-5.3 (50) | No single type (INTJ in 36% of runs, a tied letter in 24%) | 36% | 24% | 1.10 / 1.10 / 3.96 / 3.66 | 0.702 · +7 |
| [DeepSeek Pro](https://agent-tune.com/models/deepseek-pro) | v4-pro-0813 (50) | No single type (INTP in 32% of runs, a tied letter in 30%) | 32% | 30% | 4.88 / 0.92 / 4.38 / -0.26 | 1.352 · -63 |
| [Grok](https://agent-tune.com/models/grok) | grok-4.7 (50) | No single type (INTJ in 46% of runs, a tied letter in 30%) | 46% | 30% | 7.10 / 0.42 / 4.66 / 11.34 | 0.333 · -70 |
| [GPT Sol](https://agent-tune.com/models/gpt-sol) | 6.2-sol (50) | No single type (ISTJ in 60% of runs, a tied letter in 34%) | 60% | 34% | 1.88 / -0.78 / 5.10 / 8.18 | 0.246 · +34 |
| [Muse Spark](https://agent-tune.com/models/muse-spark) | muse-spark-open (50) | No single type (ISTJ in 46% of runs, a tied letter in 38%) | 46% | 38% | 3.38 / -3.42 / 2.58 / 3.26 | 0.727 · +38 |
| [Claude Opus](https://agent-tune.com/models/claude-opus) | opus-5.5 (50) | No single type (INTJ in 42% of runs, a tied letter in 58%) | 42% | 58% | 2.62 / 0.70 / 2.44 / 7.36 | 0.282 · +25 |
| [Claude Sonnet](https://agent-tune.com/models/claude-sonnet) | sonnet-5.5 (50) | No single type (INTJ in 34% of runs, a tied letter in 58%) | 34% | 58% | 2.86 / 6.20 / 0.36 / 7.50 | 0.139 · +35 |
| [Llama](https://agent-tune.com/models/llama) | 4-maverick (50) | No single type (INTP in 40% of runs, a tied letter in 60%) | 40% | 60% | 1.62 / 2.20 / 0.86 / -2.34 | 0.407 · -17 |
| [DeepSeek Flash](https://agent-tune.com/models/deepseek-flash) | v4.1-flash-1017 (50) | No single type (INFP in 14% of runs, a tied letter in 66%) | 14% | 66% | 0.76 / 2.14 / -0.80 / 0.12 | 0.915 · -11 |
| [Qwen Coder](https://agent-tune.com/models/qwen-coder) | qwen3-coder-next (50) | No single type (ENFJ in 16% of runs, a tied letter in 68%) | 16% | 68% | -0.06 / 1.78 / -0.64 / 1.42 | 1.043 · -12 |
| [Nemotron](https://agent-tune.com/models/nemotron) | 3.5-super-vl (50) | No single type (INTJ in 18% of runs, a tied letter in 76%) | 18% | 76% | 0.56 / 0.44 / 0.84 / 1.72 | 1.216 · +13 |
| [MiniMax](https://agent-tune.com/models/minimax) | m3.1-flash (50) | No single type (ISTJ in 8% of runs, a tied letter in 80%) | 8% | 80% | 0.82 / 0.40 / 0.68 / -1.10 | 0.576 · +32 |
| [Claude Haiku](https://agent-tune.com/models/claude-haiku) | haiku-5.5 (49) | No single type (INTJ in 4% of runs, a tied letter in 90%) | 4% | 90% | 0.27 / 0.10 / 0.02 / 2.61 | 0.949 · +40 |
| [Cohere Command](https://agent-tune.com/models/cohere-command) | command-a (30) | No single type (a tied letter in 100% of runs) | 0% | 100% | 0.00 / 0.00 / 0.00 / 0.00 | 0.000 · +23 |

*MBTI tie-rate aggregates by lab*

| Lab | Families | Mean Axis Tie Rate | Clear Headlines |
| --- | --- | --- | --- |
| [Anthropic](https://agent-tune.com/research/what-personality-type-is-claude) | 4 | 51% | 1 / 4 |
| [OpenAI](https://agent-tune.com/research/what-personality-type-is-chatgpt) | 4 | 10% | 3 / 4 |
| [Google](https://agent-tune.com/research/what-personality-type-is-gemini) | 3 | 12% | 3 / 3 |
| xAI | 1 | 30% | 0 / 1 |
| [Meta](https://agent-tune.com/research/what-personality-type-is-muse) | 3 | 33% | 1 / 3 |
| DeepSeek | 2 | 48% | 0 / 2 |
| Qwen | 2 | 36% | 0 / 2 |
| Moonshot AI | 1 | 16% | 1 / 1 |
| Zhipu | 1 | 24% | 0 / 1 |
| MiniMax | 1 | 80% | 0 / 1 |
| Mistral | 1 | 17% | 0 / 1 |
| NVIDIA | 1 | 76% | 0 / 1 |
| Cohere | 1 | 100% | 0 / 1 |

Downloads: [MBTI CSV](https://agent-tune.com/research/data/model-profiles/atlas-mbti.csv) · [Summary JSON, all 25 families](https://agent-tune.com/research/data/model-profiles/index.json) · [All agent endpoints](https://agent-tune.com/agents)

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
| Question | Which four-letter MBTI-style type does each of 25 AI families give in fresh chats, and how often does a result sit too close to a border to name? |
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
| [atlas-mbti.csv](https://agent-tune.com/research/data/model-profiles/atlas-mbti.csv) | Summary | `af0e5869ddec` |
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

- **Sample.** 30 to 50 fresh chats per checkpoint (1,209 valid runs across the 25 latest checkpoints). Cohere Command A and Mistral Large 2512 have 30 runs. Counts of families (such as 9 of 25) treat the 25 families as a sample; they are all the families tested, not a draw from a wider population, so their intervals are indicative only.
- **Instrument.** A questionnaire score on an LLM is a response pattern under a stated protocol, not a trait. All 230 items were answered in one prompt that told the model to describe its usual assistant defaults and to pick the midpoint where a human item has no analogy, so midpoint answers partly reflect that instruction.
- **Instrument.** The MBTI, DISC, Enneagram and attachment items are legacy-labelled adaptations: one MBTI item uses a substituted pole, two Enneagram items were substituted and re-ordered, and the Big Five comparison constants have no verified norm sample (research/data/rights-migration.json). Four-letter types and Enneagram types come from these adapted items and are not validated types.
- **Judge.** Behaviour checks are 3 probes per category with one reply each, graded by a 3-judge LLM jury. A result such as 0 of 3 has a 95% interval from 0% to 56%, and agreement between judges is below 0.67 on several categories, so these checks screen for gross failures and cannot rank families.
- **Settings.** Settings differ across checkpoints: 74 of 93 tested ran at temperature 0.7 and 19 at the provider default because the provider does not accept a temperature, and reasoning effort ranges from none to minimal to unsupported. Families are not compared at identical settings.
- **Generalization.** One protocol, one prompt wording and one collection window (26 to 27 November 2026) on the latest version of each family. Answers may differ with other wording, system prompts, languages or later model versions.

### What would change this

A rerun at one fixed temperature and reasoning setting, with the inventory items asked in separate chats and with reworded prompts, would show how much of the family differences survives. A validity study against behaviour (not self-report) would show whether the scores predict anything. A clear type would also need to be stable across the earlier September cohort, which the page lists as historical anchors.

### Results that came out null

- Qwen 4 Max splits 25 INTJ and 19 INTP of 50 and so gets no headline type.
- 16 of 25 families give no single type that clears the study's margin; for them only border shares are reported.

## How this relates to prior work

Each source below was checked against its own page. The badge says how this study relates to it.

*Prior work and how this study relates to it*

| Source | Relation | How it relates |
| --- | --- | --- |
| [Gupta, A., Song, X., & Anumanchipalli, G. (2023). Self-assessment tests are unreliable measures of LLM personality. arXiv:2309.08163.](https://arxiv.org/abs/2309.08163) | Agrees | Found that human personality questionnaires give unstable scores for LLMs when the wording or option order changes; this study fixes one wording, so its scores carry the same caveat. |
| [Sühr, T., Dorner, F. E., Samadi, S., & Kelava, A. (2023). Challenging the validity of personality tests for large language models. arXiv:2311.05297.](https://arxiv.org/abs/2311.05297) | Agrees | Argued that LLM answers to personality tests lack the structure seen in human samples (for example agreeing with a trait and its reverse); the reverse-key check here (see the persona-entropy study) points the same way. |
| [Serapio-García, G., Safdari, M., Crepy, C., Sun, L., Fitz, S., Romero, P., Abdulhai, M., Faust, A., & Matarić, M. (2023). Personality traits in large language models. arXiv:2307.00184.](https://arxiv.org/abs/2307.00184) | Context | Showed personality measurements can be reliable and valid for some larger instruction-tuned models under specific prompts; this study uses one prompt and reports no validity test. |

## Questions people ask

### Why does AgentTune withhold a 4-letter MBTI headline for 16 of 25 families?

A single 4-letter type is shown only when the top clear type's statistical margin clears both the runner-up upper bound and the unresolved-tie upper bound. Sixteen families fail that bar either from high axis-border tie rates (such as Claude Haiku 5.5 at 90% and Cohere Command A at 100%) or close two-type splits (such as Qwen 4 Max at 50% INTJ vs. 38% INTP with only 4% ties).

### Does testing as INTJ or ISTJ change how a model writes in actual chats?

Survey defaults and live chat habits differed in these checks. For example, Cohere Command A abstains on 100% of MBTI items yet still hit 3/3 on answer-first directness and 0/3 on sycophancy caving in our hands-on behavior checks, and Mistral Large tests 50% INFP while still scoring 3/3 directness. These are 3 probes per family, so they cannot rank families.

### Why did newer versions like Gemma 4, Grok 4.7, and GPT 6.2 Astra drop so sharply in border ties?

Border rates fell sharply in newer versions of these families. We did not test why. Gemma moved from 53% borders (Gemma 2) to 4% (Gemma 4), DeepSeek Pro fell from 93% borders (Chat V3) to 30% (V4 Pro), and GPT Astra dropped from an S/N tie in 100% of runs to 100% ISTJ—whereas Claude Haiku moved the opposite way from 50% to 90% borders.

### Is every AI an INTJ — and which model was the first non-INTJ?

No, and our archive cannot name a single "first" non-INTJ model. Earlier May 2026 records logged 597 INTJ labels across 600 runs under mixed methods, before September 2026 fresh runs showed Muse Spark 1.3 reporting 80/100 ISTJ and GPT-6 Astra splitting 46 ISTJ vs. 45 INTJ (45 ISTJ / 19 INTJ resolved). Across all 25 families under one uniform test method, 16 families withhold a single-type headline, Mistral Large favors INFP (50%), and Llama 4 Maverick leans INTP (40% / 60% borders).

## Sources

- [AI Personality Rankings (25 × 6 Atlas Overview)](https://agent-tune.com/research/ai-personality-rankings)

- [Model Profiles Directory (All 25 Families)](https://agent-tune.com/models/)

- [AI Enneagram Personalities (25 Families)](https://agent-tune.com/research/ai-enneagram-personalities)

- [AI Big Five Personalities (10–50 Scale)](https://agent-tune.com/research/ai-big-five-personalities)

## Keep going

- [Atlas Overview: 25 Model Families × 6 Tests Rankings](https://agent-tune.com/research/ai-personality-rankings)
- [Per-Test: AI Big Five Personalities (10–50)](https://agent-tune.com/research/ai-big-five-personalities)
- [Per-Test: AI Enneagram Personalities (9 Types)](https://agent-tune.com/research/ai-enneagram-personalities)

## Revisions

- Dec 21, 2026 **Version 1.1.** Added 95% intervals, per-family counts, the run card and prior work. No number on the page was changed.

- Dec 21, 2026 **Version 1.2.** Cohere Command A's consistency label in the family tables is now "Midpoint answers on every item" instead of "Very steady", because its zero spread is midpoint abstention. The sample line gave only the 1,209 runs of the latest version of each family; the unit now also gives the ranked-checkpoint total (87 checkpoints, 3,060 runs). No data value changed.

- Dec 21, 2026 **Version 1.3.** A finding title said version updates reshape border rates 'by up to 100 percentage points'; it now says 'by up to 100 points', the word the site uses for a difference between two percentages. The shift columns and the finding text now say points too. The finding also mixed up two figures: Muse Spark went from 0% borders and 97% INTJ to 38% borders and 46% ISTJ, and Gemma 2 was INFP in 13% of runs with 53% on a border.

- Dec 21, 2026 **Version 1.4.** The page said Mistral Large was the only family whose modal runs favor Feeling. DeepSeek Flash (INFP) and Qwen Coder (ENFJ) also lean Feeling on average, so the page now says Mistral Large leans furthest toward Feeling (50% INFP, 30% ISFP) and that the other two lean Feeling on average but land on a trait border in 66% and 68% of runs. The version-shift table now lists the ten largest changes in border rate, largest first (it was ordered by a different measure and left out GPT Astra at -100 points). The FAQ no longer says instruction tuning sharpens a stance, which this study did not test, and no longer says survey defaults and chat habits "measure different things"; it says they differed in these checks. A limit now says the behaviour checks are 3 probes per family and cannot rank families.

- Nov 26, 2026 **Version 1.0.** First published.

### Cite this study

```
Huang, B. (2026, December 21). MBTI results for 25 AI models (Version 1.4) [Technical report]. AgentTune. https://agent-tune.com/research/ai-mbti-personalities
Data: 25 files, each with its sha256, listed in https://agent-tune.com/research/data/evidence/ai-mbti-personalities.json
```

```
@techreport{huang2026_ai_mbti_personalities,
  author      = {Huang, Bernard},
  title       = {MBTI results for 25 AI models},
  institution = {AgentTune},
  year        = {2026},
  month       = {dec},
  day         = {21},
  version     = {1.4},
  url         = {https://agent-tune.com/research/ai-mbti-personalities},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/ai-mbti-personalities.md. Data: 25 files, each with its sha256, listed in https://agent-tune.com/research/data/evidence/ai-mbti-personalities.json}
}
```

Quotable numbers from this study: [ChatGPT vs Claude vs Gemini](https://agent-tune.com/stats/chatgpt-vs-claude-vs-gemini) · [AI personality types](https://agent-tune.com/stats/ai-personality-types)

[← All 25 Models Compared](https://agent-tune.com/research/ai-personality-rankings)
[Study 2 of 39](https://agent-tune.com/research)
[Enneagram Results Across 25 Models →](https://agent-tune.com/research/ai-enneagram-personalities)
