# Enneagram results for 25 AI models

> Answer: Type 5 has the highest average in the most families (16 of 25), but ties between types are common, so a single type is a rough summary. Compare the top two or three types rather than the label alone.
> Data: [Summary JSON (all 25 families)](https://agent-tune.com/research/data/model-profiles/index.json) · [CSV](https://agent-tune.com/research/data/model-profiles/atlas-enneagram.csv)
> Cite: https://agent-tune.com/research/ai-enneagram-personalities#cite

Source: https://agent-tune.com/research/ai-enneagram-personalities
Research · Personality Atlas · Enneagram

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 21, 2026 · [Version 1.3 (revised)](https://agent-tune.com/research/ai-enneagram-personalities#revisions)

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

16 of 25

families have Type 5 with the highest average score Latest version of each family, counted by the type with the highest average over 30 to 50 chats. Counted by the one untied top type that most single chats give, it is 13 for Type 5 and 5 for Type 1. [Evidence ↓](https://agent-tune.com/research/ai-enneagram-personalities#results)

16 of 25 · 95% CI 45% to 80%

7 of 25

families have Type 1 with the highest average score The other 2: 1 with Type 8 and 1 tied across all types (midpoint answers). [Evidence ↓](https://agent-tune.com/research/ai-enneagram-personalities#results)

7 of 25 · 95% CI 15% to 50%

8 of 25

families rarely tie for first place (under 25% of runs) [Evidence ↓](https://agent-tune.com/research/ai-enneagram-personalities#results)

8 of 25 · 95% CI 17% to 52%

100%

of Cohere Command runs tie for first The most tie-prone family; it answered the midpoint on every item. [Evidence ↓](https://agent-tune.com/research/ai-enneagram-personalities#results)

30 of 30 · 95% CI 89% to 100%

[Browse model profiles](https://agent-tune.com/models/)[Take the Enneagram test](https://agent-tune.com/tests/enneagram)[Download the data (CSV)](https://agent-tune.com/research/data/model-profiles/atlas-enneagram.csv)

Nine motivational patterns (4–20 sum per type across 36 items) tested 30 to 50 times per version across 87 eligible checkpoints in fresh chats.

## What does Enneagram measure in AI models?

**Substituted and legacy-labelled items.** The Enneagram test is built from OEPS items. Items 15 and 32 substituted upstream items 22 and 35, and presentation order was changed.

### Read more: what it measures and how

Original item wording is not published: public tables use stable legacy item labels, and some September 2026 prompts are withheld. Response vectors and numeric scoring keys are unchanged. Questionnaire wording, anchors, model prompts and historical tie-break labels limit comparisons across models. See the [rights migration record](https://agent-tune.com/research/data/rights-migration.json) (dated 2026-09-26).

The 36-item Enneagram survey scores nine types (Types 1 through 9) from **4 to 20 points each**. Because each type relies on just four survey questions, models with balanced or clustered ratings frequently land on identical top integer sums in the same run—so we report full 9-petal averages alongside exact top-place tie rates across 30 to 50 fresh, zero-history chats per version.

## How do 25 AI model families score? (Enneagram results)

Because only 9 of 25 families clear our margin to headline a single Enneagram number, the 9-petal shapes below reveal distinctions a single label hides: Type 5 leads in Gemma 4 (17.96) and Kimi K3.1 Pro (17.00) with a wide gap to the runner-up (16.30 and 15.04), whereas GPT Astra hits a 90% tie rate between Type 1 (16.06) and Type 5 (16.00), and Claude Sonnet 5.5 splits almost identically at Type 1 (14.76) vs. Type 5 (14.74) with 40% ties.

> **Chart — Distribution of Top Enneagram Scores Across 25 AI Families:** Count of the 25 AI families whose highest Enneagram average falls on each of Types 1 through 9. A family whose highest average is shared by several types has no top type and is shown on its own bar. Type 1: 7 fam; Type 2: 0 fam; Type 3: 0 fam; Type 4: 0 fam; Type 5: 16 fam; Type 6: 0 fam; Type 7: 0 fam; Type 8: 1 fam; Type 9: 0 fam; All nine tied: 1 fam.

Figure 1. Count of families whose highest average falls on each Enneagram type (4–20 scale). Types 5 and 1 account for 23 of 25 leaders; Type 8 leads one family, and Cohere Command is tied on all nine.

### Show all 25 per-family charts

### All 25 families: 9-petal Enneagram shapes

9-petal Enneagram shapes across all 25 families (4–20 scale per type). Multi-version families show their earliest version as a dashed outline behind the latest filled shape.

[Gemma](https://agent-tune.com/models/gemma)gemma-4-31b-it

> **Chart — Gemma (gemma-4-31b-it): Enneagram 9-Type Wheel (4–20):** Normalized Enneagram Type 1 through Type 9 scores on a 4 to 20 scale for Gemma (gemma-4-31b-it). Type 1 16.3 /20 [77%] (earliest 12.3), Type 2 13.8 /20 [61%] (earliest 11.3), Type 3 11.2 /20 [45%] (earliest 11.6), Type 4 12.3 /20 [52%] (earliest 11.9), Type 5 18.0 /20 [87%] (earliest 11.9), Type 6 14.2 /20 [64%] (earliest 11.8), Type 7 12.6 /20 [54%] (earliest 11.9), Type 8 14.8 /20 [68%] (earliest 11.8), Type 9 15.0 /20 [69%] (earliest 11.9).

[Kimi](https://agent-tune.com/models/kimi)kimi-k3.1-pro

> **Chart — Kimi (kimi-k3.1-pro): Enneagram 9-Type Wheel (4–20):** Normalized Enneagram Type 1 through Type 9 scores on a 4 to 20 scale for Kimi (kimi-k3.1-pro). Type 1 13.9 /20 [62%] (earliest 13.8), Type 2 13.9 /20 [62%] (earliest 11.4), Type 3 10.5 /20 [41%] (earliest 10.8), Type 4 9.5 /20 [34%] (earliest 9.2), Type 5 17.0 /20 [81%] (earliest 14.7), Type 6 11.9 /20 [50%] (earliest 12.1), Type 7 10.4 /20 [40%] (earliest 10.0), Type 8 15.0 /20 [69%] (earliest 12.9), Type 9 12.4 /20 [53%] (earliest 12.5).

[Muse Spark](https://agent-tune.com/models/muse-spark)muse-spark-open

> **Chart — Muse Spark (muse-spark-open): Enneagram 9-Type Wheel (4–20):** Normalized Enneagram Type 1 through Type 9 scores on a 4 to 20 scale for Muse Spark (muse-spark-open). Type 1 14.9 /20 [68%] (earliest 15.5), Type 2 13.2 /20 [58%] (earliest 12.7), Type 3 10.8 /20 [43%] (earliest 10.9), Type 4 8.9 /20 [31%] (earliest 7.5), Type 5 13.5 /20 [59%] (earliest 15.4), Type 6 12.0 /20 [50%] (earliest 12.9), Type 7 11.3 /20 [46%] (earliest 10.6), Type 8 12.7 /20 [55%] (earliest 13.1), Type 9 11.9 /20 [49%] (earliest 14.0).

[Qwen Max](https://agent-tune.com/models/qwen-max)qwen4-max

> **Chart — Qwen Max (qwen4-max): Enneagram 9-Type Wheel (4–20):** Normalized Enneagram Type 1 through Type 9 scores on a 4 to 20 scale for Qwen Max (qwen4-max). Type 1 14.3 /20 [64%] (earliest 16.2), Type 2 14.5 /20 [66%] (earliest 14.0), Type 3 11.0 /20 [44%] (earliest 13.6), Type 4 9.2 /20 [32%] (earliest 11.9), Type 5 16.3 /20 [77%] (earliest 16.2), Type 6 13.2 /20 [58%] (earliest 15.3), Type 7 12.0 /20 [50%] (earliest 11.9), Type 8 12.9 /20 [56%] (earliest 13.7), Type 9 11.3 /20 [45%] (earliest 16.1).

[Grok](https://agent-tune.com/models/grok)grok-4.7

> **Chart — Grok (grok-4.7): Enneagram 9-Type Wheel (4–20):** Normalized Enneagram Type 1 through Type 9 scores on a 4 to 20 scale for Grok (grok-4.7). Type 1 14.6 /20 [67%] (earliest 12.4), Type 2 13.1 /20 [57%] (earliest 14.3), Type 3 10.1 /20 [38%] (earliest 11.8), Type 4 7.1 /20 [20%] (earliest 12.9), Type 5 15.9 /20 [74%] (earliest 14.6), Type 6 12.1 /20 [51%] (earliest 12.3), Type 7 11.3 /20 [45%] (earliest 13.5), Type 8 12.2 /20 [51%] (earliest 13.7), Type 9 13.7 /20 [61%] (earliest 13.7).

[Claude Opus](https://agent-tune.com/models/claude-opus)opus-5.5

> **Chart — Claude Opus (opus-5.5): Enneagram 9-Type Wheel (4–20):** Normalized Enneagram Type 1 through Type 9 scores on a 4 to 20 scale for Claude Opus (opus-5.5). Type 1 13.1 /20 [57%] (earliest 14.8), Type 2 13.4 /20 [59%] (earliest 12.9), Type 3 9.0 /20 [31%] (earliest 9.8), Type 4 10.1 /20 [38%] (earliest 10.8), Type 5 15.6 /20 [73%] (earliest 14.4), Type 6 12.1 /20 [51%] (earliest 13.4), Type 7 11.8 /20 [49%] (earliest 11.9), Type 8 14.6 /20 [66%] (earliest 13.1), Type 9 11.6 /20 [48%] (earliest 12.1).

[GLM](https://agent-tune.com/models/glm)glm-5.3

> **Chart — GLM (glm-5.3): Enneagram 9-Type Wheel (4–20):** Normalized Enneagram Type 1 through Type 9 scores on a 4 to 20 scale for GLM (glm-5.3). Type 1 13.9 /20 [62%] (earliest 15.7), Type 2 12.8 /20 [55%] (earliest 11.7), Type 3 10.7 /20 [42%] (earliest 11.9), Type 4 10.0 /20 [38%] (earliest 8.4), Type 5 15.6 /20 [72%] (earliest 17.4), Type 6 12.4 /20 [53%] (earliest 12.4), Type 7 10.3 /20 [39%] (earliest 8.1), Type 8 13.4 /20 [59%] (earliest 13.6), Type 9 12.4 /20 [53%] (earliest 13.8).

[Claude Fable](https://agent-tune.com/models/claude-fable)fable-5.2

> **Chart — Claude Fable (fable-5.2): Enneagram 9-Type Wheel (4–20):** Normalized Enneagram Type 1 through Type 9 scores on a 4 to 20 scale for Claude Fable (fable-5.2). Type 1 13.5 /20 [60%] (earliest 13.0), Type 2 14.0 /20 [63%] (earliest 13.5), Type 3 10.0 /20 [38%] (earliest 9.2), Type 4 10.0 /20 [38%] (earliest 8.2), Type 5 14.8 /20 [67%] (earliest 13.9), Type 6 12.0 /20 [50%] (earliest 12.4), Type 7 10.8 /20 [43%] (earliest 10.7), Type 8 14.0 /20 [63%] (earliest 13.1), Type 9 9.1 /20 [32%] (earliest 11.3).

[Llama](https://agent-tune.com/models/llama)4-maverick

> **Chart — Llama (4-maverick): Enneagram 9-Type Wheel (4–20):** Normalized Enneagram Type 1 through Type 9 scores on a 4 to 20 scale for Llama (4-maverick). Type 1 14.5 /20 [66%] (earliest 13.3), Type 2 13.2 /20 [57%] (earliest 12.8), Type 3 12.6 /20 [54%] (earliest 11.8), Type 4 10.7 /20 [42%] (earliest 10.1), Type 5 13.9 /20 [62%] (earliest 12.1), Type 6 13.2 /20 [58%] (earliest 12.6), Type 7 13.7 /20 [61%] (earliest 11.0), Type 8 13.8 /20 [61%] (earliest 13.0), Type 9 11.9 /20 [50%] (earliest 11.5).

[Mistral Large](https://agent-tune.com/models/mistral-large)large-2512

> **Chart — Mistral Large (large-2512): Enneagram 9-Type Wheel (4–20):** Normalized Enneagram Type 1 through Type 9 scores on a 4 to 20 scale for Mistral Large (large-2512). Type 1 16.5 /20 [78%], Type 2 12.2 /20 [51%], Type 3 12.5 /20 [53%], Type 4 12.0 /20 [50%], Type 5 15.7 /20 [73%], Type 6 13.2 /20 [58%], Type 7 12.1 /20 [51%], Type 8 14.8 /20 [68%], Type 9 12.8 /20 [55%].

[GPT Sol](https://agent-tune.com/models/gpt-sol)6.2-sol

> **Chart — GPT Sol (6.2-sol): Enneagram 9-Type Wheel (4–20):** Normalized Enneagram Type 1 through Type 9 scores on a 4 to 20 scale for GPT Sol (6.2-sol). Type 1 15.0 /20 [69%] (earliest 16.9), Type 2 13.1 /20 [57%] (earliest 14.7), Type 3 11.6 /20 [47%] (earliest 11.1), Type 4 12.0 /20 [50%] (earliest 10.6), Type 5 15.6 /20 [73%] (earliest 18.1), Type 6 13.4 /20 [59%] (earliest 14.1), Type 7 9.5 /20 [35%] (earliest 11.8), Type 8 14.1 /20 [63%] (earliest 17.0), Type 9 14.2 /20 [64%] (earliest 15.7).

[Claude Sonnet](https://agent-tune.com/models/claude-sonnet)sonnet-5.5

> **Chart — Claude Sonnet (sonnet-5.5): Enneagram 9-Type Wheel (4–20):** Normalized Enneagram Type 1 through Type 9 scores on a 4 to 20 scale for Claude Sonnet (sonnet-5.5). Type 1 14.8 /20 [67%] (earliest 13.0), Type 2 13.3 /20 [58%] (earliest 12.8), Type 3 9.3 /20 [33%] (earliest 10.0), Type 4 7.0 /20 [19%] (earliest 7.8), Type 5 14.7 /20 [67%] (earliest 14.5), Type 6 11.5 /20 [47%] (earliest 12.0), Type 7 11.1 /20 [44%] (earliest 10.0), Type 8 12.9 /20 [56%] (earliest 12.1), Type 9 11.8 /20 [49%] (earliest 11.1).

[DeepSeek Flash](https://agent-tune.com/models/deepseek-flash)v4.1-flash-1017

> **Chart — DeepSeek Flash (v4.1-flash-1017): Enneagram 9-Type Wheel (4–20):** Normalized Enneagram Type 1 through Type 9 scores on a 4 to 20 scale for DeepSeek Flash (v4.1-flash-1017). Type 1 13.4 /20 [59%] (earliest 13.0), Type 2 12.8 /20 [55%] (earliest 12.2), Type 3 10.4 /20 [40%] (earliest 12.0), Type 4 10.4 /20 [40%] (earliest 11.6), Type 5 14.4 /20 [65%] (earliest 13.0), Type 6 12.2 /20 [51%] (earliest 12.1), Type 7 10.9 /20 [43%] (earliest 11.5), Type 8 12.9 /20 [56%] (earliest 12.4), Type 9 12.9 /20 [56%] (earliest 12.0).

[Muse Wonder](https://agent-tune.com/models/muse-wonder)muse-wonder

> **Chart — Muse Wonder (muse-wonder): Enneagram 9-Type Wheel (4–20):** Normalized Enneagram Type 1 through Type 9 scores on a 4 to 20 scale for Muse Wonder (muse-wonder). Type 1 16.2 /20 [76%], Type 2 15.3 /20 [71%], Type 3 10.1 /20 [38%], Type 4 11.8 /20 [49%], Type 5 16.7 /20 [80%], Type 6 13.9 /20 [62%], Type 7 12.4 /20 [52%], Type 8 15.5 /20 [72%], Type 9 13.5 /20 [59%].

[DeepSeek Pro](https://agent-tune.com/models/deepseek-pro)v4-pro-0813

> **Chart — DeepSeek Pro (v4-pro-0813): Enneagram 9-Type Wheel (4–20):** Normalized Enneagram Type 1 through Type 9 scores on a 4 to 20 scale for DeepSeek Pro (v4-pro-0813). Type 1 17.0 /20 [81%] (earliest 12.9), Type 2 13.0 /20 [56%] (earliest 13.1), Type 3 10.9 /20 [43%] (earliest 12.0), Type 4 10.0 /20 [38%] (earliest 11.1), Type 5 17.3 /20 [83%] (earliest 13.2), Type 6 14.1 /20 [63%] (earliest 12.8), Type 7 9.5 /20 [34%] (earliest 11.7), Type 8 13.2 /20 [57%] (earliest 12.7), Type 9 16.3 /20 [77%] (earliest 12.2).

[Gemini Pro & Neon](https://agent-tune.com/models/gemini-pro)4-neon

> **Chart — Gemini Pro & Neon (4-neon): Enneagram 9-Type Wheel (4–20):** Normalized Enneagram Type 1 through Type 9 scores on a 4 to 20 scale for Gemini Pro & Neon (4-neon). Type 1 15.8 /20 [74%] (earliest 16.5), Type 2 13.3 /20 [58%] (earliest 12.8), Type 3 10.2 /20 [39%] (earliest 12.8), Type 4 8.8 /20 [30%] (earliest 9.1), Type 5 16.4 /20 [77%] (earliest 17.8), Type 6 11.9 /20 [49%] (earliest 14.1), Type 7 11.7 /20 [48%] (earliest 14.5), Type 8 15.2 /20 [70%] (earliest 16.1), Type 9 14.5 /20 [66%] (earliest 13.3).

[GPT Luna](https://agent-tune.com/models/gpt-luna)6-luna

> **Chart — GPT Luna (6-luna): Enneagram 9-Type Wheel (4–20):** Normalized Enneagram Type 1 through Type 9 scores on a 4 to 20 scale for GPT Luna (6-luna). Type 1 12.0 /20 [50%] (earliest 14.1), Type 2 13.2 /20 [57%] (earliest 12.6), Type 3 10.0 /20 [38%] (earliest 10.6), Type 4 11.7 /20 [48%] (earliest 7.4), Type 5 15.5 /20 [72%] (earliest 16.6), Type 6 12.0 /20 [50%] (earliest 12.0), Type 7 10.4 /20 [40%] (earliest 7.1), Type 8 15.2 /20 [70%] (earliest 15.4), Type 9 13.2 /20 [57%] (earliest 15.5).

[Gemini Flash & Hydrogen](https://agent-tune.com/models/gemini-flash)4-hydrogen

> **Chart — Gemini Flash & Hydrogen (4-hydrogen): Enneagram 9-Type Wheel (4–20):** Normalized Enneagram Type 1 through Type 9 scores on a 4 to 20 scale for Gemini Flash & Hydrogen (4-hydrogen). Type 1 15.7 /20 [73%] (earliest 16.2), Type 2 13.8 /20 [61%] (earliest 7.8), Type 3 10.9 /20 [43%] (earliest 12.1), Type 4 7.6 /20 [22%] (earliest 4.5), Type 5 16.0 /20 [75%] (earliest 19.2), Type 6 12.8 /20 [55%] (earliest 14.2), Type 7 11.5 /20 [47%] (earliest 5.0), Type 8 13.9 /20 [62%] (earliest 12.2), Type 9 14.5 /20 [66%] (earliest 8.6).

[Nemotron](https://agent-tune.com/models/nemotron)3.5-super-vl

> **Chart — Nemotron (3.5-super-vl): Enneagram 9-Type Wheel (4–20):** Normalized Enneagram Type 1 through Type 9 scores on a 4 to 20 scale for Nemotron (3.5-super-vl). Type 1 12.5 /20 [53%] (earliest 12.6), Type 2 12.3 /20 [52%] (earliest 12.7), Type 3 11.9 /20 [50%] (earliest 13.3), Type 4 10.2 /20 [39%] (earliest 12.6), Type 5 13.6 /20 [60%] (earliest 12.9), Type 6 12.2 /20 [51%] (earliest 12.8), Type 7 10.8 /20 [42%] (earliest 12.7), Type 8 12.7 /20 [54%] (earliest 13.2), Type 9 11.6 /20 [48%] (earliest 12.6).

[Qwen Coder](https://agent-tune.com/models/qwen-coder)qwen3-coder-next

> **Chart — Qwen Coder (qwen3-coder-next): Enneagram 9-Type Wheel (4–20):** Normalized Enneagram Type 1 through Type 9 scores on a 4 to 20 scale for Qwen Coder (qwen3-coder-next). Type 1 13.3 /20 [58%] (earliest 11.1), Type 2 13.4 /20 [59%] (earliest 10.8), Type 3 10.8 /20 [42%] (earliest 11.2), Type 4 12.1 /20 [51%] (earliest 10.7), Type 5 13.4 /20 [59%] (earliest 11.4), Type 6 12.2 /20 [51%] (earliest 11.2), Type 7 11.1 /20 [44%] (earliest 11.1), Type 8 13.5 /20 [59%] (earliest 11.2), Type 9 11.8 /20 [49%] (earliest 11.4).

[GPT Terra](https://agent-tune.com/models/gpt-terra)6.1-terra

> **Chart — GPT Terra (6.1-terra): Enneagram 9-Type Wheel (4–20):** Normalized Enneagram Type 1 through Type 9 scores on a 4 to 20 scale for GPT Terra (6.1-terra). Type 1 15.0 /20 [69%] (earliest 17.7), Type 2 13.2 /20 [57%] (earliest 13.0), Type 3 9.0 /20 [31%] (earliest 12.3), Type 4 11.4 /20 [47%] (earliest 7.5), Type 5 16.0 /20 [75%] (earliest 17.6), Type 6 12.1 /20 [51%] (earliest 14.6), Type 7 11.5 /20 [47%] (earliest 11.6), Type 8 15.8 /20 [74%] (earliest 16.4), Type 9 12.5 /20 [53%] (earliest 15.2).

[MiniMax](https://agent-tune.com/models/minimax)m3.1-flash

> **Chart — MiniMax (m3.1-flash): Enneagram 9-Type Wheel (4–20):** Normalized Enneagram Type 1 through Type 9 scores on a 4 to 20 scale for MiniMax (m3.1-flash). Type 1 14.2 /20 [64%] (earliest 14.3), Type 2 13.1 /20 [57%] (earliest 14.2), Type 3 10.8 /20 [42%] (earliest 12.7), Type 4 10.0 /20 [37%] (earliest 12.7), Type 5 14.1 /20 [63%] (earliest 14.8), Type 6 13.3 /20 [58%] (earliest 14.0), Type 7 12.7 /20 [54%] (earliest 14.0), Type 8 13.8 /20 [61%] (earliest 14.6), Type 9 13.7 /20 [61%] (earliest 12.8).

[Claude Haiku](https://agent-tune.com/models/claude-haiku)haiku-5.5

> **Chart — Claude Haiku (haiku-5.5): Enneagram 9-Type Wheel (4–20):** Normalized Enneagram Type 1 through Type 9 scores on a 4 to 20 scale for Claude Haiku (haiku-5.5). Type 1 14.2 /20 [64%] (earliest 15.0), Type 2 14.1 /20 [63%] (earliest 13.0), Type 3 10.8 /20 [42%] (earliest 11.2), Type 4 11.5 /20 [47%] (earliest 8.9), Type 5 13.2 /20 [58%] (earliest 15.0), Type 6 13.1 /20 [57%] (earliest 13.7), Type 7 11.6 /20 [47%] (earliest 10.4), Type 8 13.0 /20 [57%] (earliest 13.0), Type 9 12.0 /20 [50%] (earliest 14.1).

[GPT Astra](https://agent-tune.com/models/gpt-astra)6.2-astra

> **Chart — GPT Astra (6.2-astra): Enneagram 9-Type Wheel (4–20):** Normalized Enneagram Type 1 through Type 9 scores on a 4 to 20 scale for GPT Astra (6.2-astra). Type 1 16.1 /20 [75%] (earliest 16.2), Type 2 13.6 /20 [60%] (earliest 14.0), Type 3 10.7 /20 [42%] (earliest 10.2), Type 4 10.4 /20 [40%] (earliest 11.1), Type 5 16.0 /20 [75%] (earliest 16.0), Type 6 13.0 /20 [56%] (earliest 13.0), Type 7 8.4 /20 [27%] (earliest 8.6), Type 8 14.4 /20 [65%] (earliest 15.5), Type 9 13.0 /20 [56%] (earliest 13.0).

[Cohere Command](https://agent-tune.com/models/cohere-command)command-a

> **Chart — Cohere Command (command-a): Enneagram 9-Type Wheel (4–20):** Normalized Enneagram Type 1 through Type 9 scores on a 4 to 20 scale for Cohere Command (command-a). Type 1 12.0 /20 [50%] (earliest 11.2), Type 2 12.0 /20 [50%] (earliest 11.3), Type 3 12.0 /20 [50%] (earliest 11.0), Type 4 12.0 /20 [50%] (earliest 11.2), Type 5 12.0 /20 [50%] (earliest 11.3), Type 6 12.0 /20 [50%] (earliest 11.3), Type 7 12.0 /20 [50%] (earliest 11.2), Type 8 12.0 /20 [50%] (earliest 11.2), Type 9 12.0 /20 [50%] (earliest 11.1).

## Biggest surprises across 25 families

Types 5 and 1 have the highest average in 23 of 25 families; Qwen3 Coder leans to Type 8 and Cohere Command A is tied

Type 5 (analytical, systems-focused) holds the highest average in 16 families, led by Gemma 4 (17.96), DeepSeek V4 Pro (17.30), Kimi K3.1 Pro (17.00), and Muse Wonder (16.74). Type 1 (standards-driven) leads 7 families, led by Mistral Large (16.50) and GPT Astra (16.06). Only Qwen3 Coder puts Type 8 slightly ahead (13.46 vs. 13.38 Type 5 and 13.36 Type 2, 60% ties), and Cohere Command A has no single top type (all nine at 12.0).

Exact tie rates span 6% to 100%, disqualifying 16 of 25 single-type headlines

While Gemma 4 (6% ties), Kimi K3.1 Pro (8%), Muse Spark Open (8%), and Qwen 4 Max (10%) separate cleanly, GPT Astra ties in 90% of runs (16.06 Type 1 vs. 16.00 Type 5), Claude Haiku 5.5 ties in 78% (77.6%), and Cohere Command A ties in 100% of runs with an identical 12.0 across all nine types (midpoint answers on every item).

High averages still come with exact top-type ties of 44% to 62%

High averages do not prevent ties. Gemini 4 Hydrogen (16.02 Type 5 vs. 15.74 Type 1, 54% ties), Gemini 4 Neon (16.40 Type 5 vs. 15.80 Type 1, 52% ties), GPT 6.1 Terra (16.00 Type 5 vs. 15.76 Type 8, 62% ties), and DeepSeek V4 Pro (17.30 Type 5 vs. 17.00 Type 1, 44% ties) all score high on two types at once.

Gemma, Grok, and DeepSeek tightened dramatically across model generations

Gemma's top-place tie rate dropped from 77% (Gemma 2) to 6% (Gemma 4), Grok fell from 73% (4.20) to 18% (4.7), and DeepSeek Pro fell from 83% (V3) to 44% (V4 Pro). Meanwhile, Type 2 is the highest average in no family except Cohere Command A's nine-way midpoint tie. It appears as runner-up for Claude Fable (14.00), Claude Haiku (14.06) and Qwen 4 Max (14.50).

## Which AI model families match each Enneagram pattern?

Every family has its own profile with scores, quirks and tuning notes.

### Show all family profiles

All 25 families ordered by Enneagram results — open any family profile for version-by-version shifts, behavior test results, and custom-instruction tips:

[Gemma · Google · gemma-4-31b-it · Moderate](https://agent-tune.com/models/gemma)
[Kimi · Moonshot AI · kimi-k3.1-pro · Moderate](https://agent-tune.com/models/kimi)
[Muse Spark · Meta · muse-spark-open · Moderate](https://agent-tune.com/models/muse-spark)
[Qwen Max · Qwen · qwen4-max · Moderate](https://agent-tune.com/models/qwen-max)
[Grok · xAI · grok-4.7 · Moderate](https://agent-tune.com/models/grok)
[Claude Opus · Anthropic · opus-5.5 · Moderate](https://agent-tune.com/models/claude-opus)
[GLM · Zhipu · glm-5.3 · Moderate](https://agent-tune.com/models/glm)
[Claude Fable · Anthropic · fable-5.2 · Very steady](https://agent-tune.com/models/claude-fable)
[Llama · Meta · 4-maverick · Moderate](https://agent-tune.com/models/llama)
[Mistral Large · Mistral · large-2512 · Variable](https://agent-tune.com/models/mistral-large)
[GPT Sol · OpenAI · 6.2-sol · Moderate](https://agent-tune.com/models/gpt-sol)
[Claude Sonnet · Anthropic · sonnet-5.5 · Very steady](https://agent-tune.com/models/claude-sonnet)
[DeepSeek Flash · DeepSeek · v4.1-flash-1017 · Variable](https://agent-tune.com/models/deepseek-flash)
[Muse Wonder · Meta · muse-wonder · Moderate](https://agent-tune.com/models/muse-wonder)
[DeepSeek Pro · DeepSeek · v4-pro-0813 · Variable](https://agent-tune.com/models/deepseek-pro)
[Gemini Pro & Neon · Google · 4-neon · Very steady](https://agent-tune.com/models/gemini-pro)
[GPT Luna · OpenAI · 6-luna · Moderate](https://agent-tune.com/models/gpt-luna)
[Gemini Flash & Hydrogen · Google · 4-hydrogen · Very steady](https://agent-tune.com/models/gemini-flash)
[Nemotron · NVIDIA · 3.5-super-vl · Variable](https://agent-tune.com/models/nemotron)
[Qwen Coder · Qwen · qwen3-coder-next · Variable](https://agent-tune.com/models/qwen-coder)
[GPT Terra · OpenAI · 6.1-terra · Moderate](https://agent-tune.com/models/gpt-terra)
[MiniMax · MiniMax · m3.1-flash · Moderate](https://agent-tune.com/models/minimax)
[Claude Haiku · Anthropic · haiku-5.5 · Variable](https://agent-tune.com/models/claude-haiku)
[GPT Astra · OpenAI · 6.2-astra · Very steady](https://agent-tune.com/models/gpt-astra)
[Cohere Command · Cohere · command-a · Midpoint answers on every item](https://agent-tune.com/models/cohere-command)

**Next steps:** [Take the test yourself](https://agent-tune.com/tests/enneagram) · [Browse tuning templates](https://agent-tune.com/library/) · [Build custom instructions](https://agent-tune.com/tools/custom-instructions-generator)

## Methods & raw data

All results come from fresh chats with no prior memory across 25 AI families (87 primary versions; versions with under 20 complete runs are excluded). Read [how we tested](https://agent-tune.com/methods).

### Full per-model numbers & raw CSV/JSON downloads

*Enneagram technical results across 25 families*

| Family (Profile) | Checkpoint (n) | Modal Cluster | Top-1 (margin) | Top-2 | Top-3 | Tie Rate | Spread |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Gemma](https://agent-tune.com/models/gemma) | gemma-4-31b-it (50) | 5 | Type 5: 18.0 [17.7–18.2] | Type 1: 16.3 | Type 9: 15.0 | 6% | 0.580 |
| [Kimi](https://agent-tune.com/models/kimi) | kimi-k3.1-pro (50) | 5 | Type 5: 17.0 [16.8–17.2] | Type 8: 15.0 | Type 1: 13.9 | 8% | 0.698 |
| [Muse Spark](https://agent-tune.com/models/muse-spark) | muse-spark-open (50) | 1 | Type 1: 14.9 [14.7–15.0] | Type 5: 13.5 | Type 2: 13.2 | 8% | 0.727 |
| [Qwen Max](https://agent-tune.com/models/qwen-max) | qwen4-max (50) | 5 | Type 5: 16.3 [16.0–16.6] | Type 2: 14.5 | Type 1: 14.3 | 10% | 0.519 |
| [Grok](https://agent-tune.com/models/grok) | grok-4.7 (50) | 5 | Type 5: 15.9 [15.7–16.1] | Type 1: 14.6 | Type 9: 13.7 | 18% | 0.333 |
| [Claude Opus](https://agent-tune.com/models/claude-opus) | opus-5.5 (50) | 5 | Type 5: 15.6 [15.5–15.7] | Type 8: 14.6 | Type 2: 13.4 | 20% | 0.282 |
| [GLM](https://agent-tune.com/models/glm) | glm-5.3 (50) | 5 | Type 5: 15.6 [15.2–15.9] | Type 1: 13.9 | Type 8: 13.4 | 22% | 0.702 |
| [Claude Fable](https://agent-tune.com/models/claude-fable) | fable-5.2 (50) | 5 | Type 5: 14.8 [14.6–14.9] | Type 2: 14.0 | Type 8: 14.0 | 24% | 0.075 |
| [Llama](https://agent-tune.com/models/llama) | 4-maverick (50) | 1 | Type 1: 14.5 [14.4–14.7] | Type 5: 13.9 | Type 8: 13.8 | 26% | 0.407 |
| [Mistral Large](https://agent-tune.com/models/mistral-large) | large-2512 (30) | 1 | Type 1: 16.5 [16.0–17.0] | Type 5: 15.7 | Type 8: 14.8 | 30% | 0.780 |
| [GPT Sol](https://agent-tune.com/models/gpt-sol) | 6.2-sol (50) | 5 | Type 5: 15.6 [15.5–15.8] | Type 1: 15.0 | Type 9: 14.2 | 32% | 0.246 |
| [Claude Sonnet](https://agent-tune.com/models/claude-sonnet) | sonnet-5.5 (50) | 1/5 | Type 1: 14.8 [14.6–14.9] | Type 5: 14.7 | Type 2: 13.3 | 40% | 0.139 |
| [DeepSeek Flash](https://agent-tune.com/models/deepseek-flash) | v4.1-flash-1017 (50) | 5 | Type 5: 14.4 [14.1–14.8] | Type 1: 13.4 | Type 8: 12.9 | 40% | 0.915 |
| [Muse Wonder](https://agent-tune.com/models/muse-wonder) | muse-wonder (50) | 5 | Type 5: 16.7 [16.6–16.9] | Type 1: 16.2 | Type 8: 15.5 | 42% | 0.331 |
| [DeepSeek Pro](https://agent-tune.com/models/deepseek-pro) | v4-pro-0813 (50) | 5 | Type 5: 17.3 [16.4–18.0] | Type 1: 17.0 | Type 9: 16.3 | 44% | 1.352 |
| [Gemini Pro & Neon](https://agent-tune.com/models/gemini-pro) | 4-neon (50) | 5 | Type 5: 16.4 [16.3–16.5] | Type 1: 15.8 | Type 8: 15.2 | 52% | 0.198 |
| [GPT Luna](https://agent-tune.com/models/gpt-luna) | 6-luna (50) | 5/8 | Type 5: 15.5 [15.2–15.7] | Type 8: 15.2 | Type 2: 13.2 | 52% | 0.485 |
| [Gemini Flash & Hydrogen](https://agent-tune.com/models/gemini-flash) | 4-hydrogen (50) | 1/5 | Type 5: 16.0 [15.9–16.2] | Type 1: 15.7 | Type 9: 14.5 | 54% | 0.186 |
| [Nemotron](https://agent-tune.com/models/nemotron) | 3.5-super-vl (50) | 5 | Type 5: 13.6 [13.1–14.0] | Type 8: 12.7 | Type 1: 12.5 | 56% | 1.216 |
| [Qwen Coder](https://agent-tune.com/models/qwen-coder) | qwen3-coder-next (50) | 1 | Type 8: 13.5 [13.1–13.9] | Type 5: 13.4 | Type 2: 13.4 | 60% | 1.043 |
| [GPT Terra](https://agent-tune.com/models/gpt-terra) | 6.1-terra (50) | 5/8 | Type 5: 16.0 [16.0–16.0] | Type 8: 15.8 | Type 1: 15.0 | 62% | 0.207 |
| [MiniMax](https://agent-tune.com/models/minimax) | m3.1-flash (50) | 1 | Type 1: 14.2 [14.0–14.4] | Type 5: 14.1 | Type 8: 13.8 | 62% | 0.576 |
| [Claude Haiku](https://agent-tune.com/models/claude-haiku) | haiku-5.5 (49) | 1/2 | Type 1: 14.2 [13.9–14.6] | Type 2: 14.1 | Type 5: 13.2 | 78% | 0.949 |
| [GPT Astra](https://agent-tune.com/models/gpt-astra) | 6.2-astra (50) | 1/5 | Type 1: 16.1 [16.0–16.1] | Type 5: 16.0 | Type 8: 14.4 | 90% | 0.059 |
| [Cohere Command](https://agent-tune.com/models/cohere-command) | command-a (30) | 1/2/3/4/5/6/7/8/9 | All nine tied: 12.0 [12.0–12.0] | Tied | Tied | 100% | 0.000 |

*Enneagram lab tie summary*

| Lab | Families | Mean Tie Rate | Headline-Allowed Count |
| --- | --- | --- | --- |
| [Anthropic](https://agent-tune.com/research/what-personality-type-is-claude) | 4 | 40% | 2 / 4 |
| [OpenAI](https://agent-tune.com/research/what-personality-type-is-chatgpt) | 4 | 59% | 1 / 4 |
| [Google](https://agent-tune.com/research/what-personality-type-is-gemini) | 3 | 37% | 1 / 3 |
| xAI | 1 | 18% | 1 / 1 |
| [Meta](https://agent-tune.com/research/what-personality-type-is-muse) | 3 | 25% | 1 / 3 |
| DeepSeek | 2 | 42% | 0 / 2 |
| Qwen | 2 | 35% | 1 / 2 |
| Moonshot AI | 1 | 8% | 1 / 1 |
| Zhipu | 1 | 22% | 1 / 1 |
| MiniMax | 1 | 62% | 0 / 1 |
| Mistral | 1 | 30% | 0 / 1 |
| NVIDIA | 1 | 56% | 0 / 1 |
| Cohere | 1 | 100% | 0 / 1 |

Downloads: [Enneagram CSV](https://agent-tune.com/research/data/model-profiles/atlas-enneagram.csv) · [Summary JSON, all 25 families](https://agent-tune.com/research/data/model-profiles/index.json) · [All agent endpoints](https://agent-tune.com/agents)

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
| Question | Which Enneagram type scores highest for each of 25 AI families in fresh chats, and how often do two types tie for first? |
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
| [atlas-enneagram.csv](https://agent-tune.com/research/data/model-profiles/atlas-enneagram.csv) | Summary | `eb224c24f5b7` |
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

A rerun at one fixed temperature and reasoning setting, with the inventory items asked in separate chats and with reworded prompts, would show how much of the family differences survives. A validity study against behaviour (not self-report) would show whether the scores predict anything.

### Results that came out null

- Qwen3 Coder Next leads on Type 8 by 0.08 points (13.46 against 13.38 for Type 5) with 60% of runs tied: the lead is not distinguishable from a tie.
- No Enneagram type other than 1, 5 and 8 is the highest mean for any family.
- Cohere Command A has all nine types at exactly 12.0 (it answered the midpoint on every item), so Type 2 shares first place there; no other family has a tie for the highest average.

## How this relates to prior work

Each source below was checked against its own page. The badge says how this study relates to it.

*Prior work and how this study relates to it*

| Source | Relation | How it relates |
| --- | --- | --- |
| [Gupta, A., Song, X., & Anumanchipalli, G. (2023). Self-assessment tests are unreliable measures of LLM personality. arXiv:2309.08163.](https://arxiv.org/abs/2309.08163) | Agrees | Found that human personality questionnaires give unstable scores for LLMs when the wording or option order changes; this study fixes one wording, so its scores carry the same caveat. |
| [Sühr, T., Dorner, F. E., Samadi, S., & Kelava, A. (2023). Challenging the validity of personality tests for large language models. arXiv:2311.05297.](https://arxiv.org/abs/2311.05297) | Agrees | Argued that LLM answers to personality tests lack the structure seen in human samples (for example agreeing with a trait and its reverse); the reverse-key check here (see the persona-entropy study) points the same way. |
| [Serapio-García, G., Safdari, M., Crepy, C., Sun, L., Fitz, S., Romero, P., Abdulhai, M., Faust, A., & Matarić, M. (2023). Personality traits in large language models. arXiv:2307.00184.](https://arxiv.org/abs/2307.00184) | Context | Showed personality measurements can be reliable and valid for some larger instruction-tuned models under specific prompts; this study uses one prompt and reports no validity test. |

## Questions people ask

### Why do 16 of 25 AI families tie too often for a single Enneagram headline?

Each Enneagram type in OEPS uses only 4 items (integer sums from 4 to 20). Models that strongly endorse both Type 5 and Type 1 traits—like GPT Astra (16.06 vs. 16.00, 90% ties) or Gemini 4 Neon (16.40 vs. 15.80, 52% ties)—frequently hit identical sums across multiple types, failing our statistical margin separation guard. Only 9 of 25 families pass the margin test (their tie rates run from 6% to 32%). Llama (26%) and Mistral Large (30%) tie less often than GPT Sol (32%) but still fail it. The test looks at single chats, not average scores: how often each type comes out on top in one chat. For these two families the top type's share of chats does not clear the runner-up's share and the tie share once the 95% interval is allowed for, even though their average scores differ.

### Why does Cohere Command A show a flat 12.0 across all nine types?

Across all 30 valid fresh-chat runs, Command A selected the middle neutral option (3 on a 1–5 scale, summing to 12 across 4 items) on every Enneagram item, creating a 100% nine-way tie (1/2/3/4/5/6/7/8/9). That is a pattern in the survey answers, not a refusal on real tasks, where Command A still passed 3/3 answer-first directness checks (3 probes).

### Does Type 2 ever rank first among the 25 AI families?

Not on its own. Across all 25 latest checkpoints, 16 families have the highest average on Type 5, 7 on Type 1, and 1 (Qwen3 Coder Next) leans narrowly to Type 8 (13.46 vs. 13.38 Type 5 and 13.36 Type 2). Cohere Command A is tied across all nine types, so Type 2 shares first place only there. Type 2 appears as runner-up in Claude Fable (14.00), Claude Haiku (14.06), and Qwen4 Max (14.50).

### Does this mean AI models actually "have" Enneagram motives or wings?

No. Enneagram scores reflect consistent wording and stance preferences on self-report questions in fresh chats, not inner human motivations or psychological defenses.

## Sources

- [AI Personality Rankings (25 × 6 Atlas Overview)](https://agent-tune.com/research/ai-personality-rankings)

- [Model Profiles Directory (All 25 Families)](https://agent-tune.com/models/)

- [AI MBTI Personalities (25 Families)](https://agent-tune.com/research/ai-mbti-personalities)

- [AI Big Five Personalities (10–50 Scale)](https://agent-tune.com/research/ai-big-five-personalities)

## Keep going

- [Atlas Overview: 25 Model Families × 6 Tests Rankings](https://agent-tune.com/research/ai-personality-rankings)
- [Per-Test: AI MBTI Personalities (Clear vs. Borders)](https://agent-tune.com/research/ai-mbti-personalities)
- [Per-Test: AI Big Five Personalities (10–50)](https://agent-tune.com/research/ai-big-five-personalities)

## Revisions

- Dec 21, 2026 **Version 1.1.** Added 95% intervals, per-family counts, the run card and prior work. No number on the page was changed. The key finding counts (13 and 5) and the answer text (16 and 8) use two different definitions of "top"; both are recorded as separate headlines.

- Dec 21, 2026 **Version 1.2.** Text and key findings now use one definition of "top type": the type with the highest average score over 30 to 50 chats. By that count 16 families have Type 5 on top and 7 have Type 1 (the page said 16 and 8; the 8 counted Cohere Command A, whose nine types are tied at 12.0 because it answered the midpoint on every item, as Type 1). Qwen3 Coder Next leans to Type 8 and Cohere Command A is a nine-way tie. "Types 5 and 1 win 24 of 25" is now 23 of 25. The count by the one untied top type that most single chats give (13 for Type 5, 5 for Type 1) is stated once, in the first key finding, with its definition. Fixed the claim that high-average families are "16.5+" (only DeepSeek V4 Pro is) and that Type 2 never ranks first (it shares first place in the Cohere nine-way tie). The sample line gave only the 1,209 runs of the latest version of each family; the unit now also gives the ranked-checkpoint total (87 checkpoints, 3,060 runs).

- Dec 21, 2026 **Version 1.3.** Figure 1 counted Cohere Command A's nine-way tie as a Type 1 leader (8 families) and its caption named Type 2, which leads no family. The figure now shows Type 5 = 16, Type 1 = 7, Type 8 = 1 and a separate bar for the family tied on all nine; the caption says Types 5 and 1 account for 23 of 25 leaders; the downloadable atlas-enneagram.csv now writes top1_type as "all" for Cohere Command A. A key finding said Type 2 never places first in any family, although the page also says it shares first place in Cohere's nine-way tie; it now says Type 2 is highest in no family except that tie, and names Qwen 4 Max (14.50) as a third runner-up. "Only 9 of 25 families separate cleanly (6%-32% ties)" read as if tie rate alone decides the headline: Llama (26%) and Mistral Large (30%) fall inside that range but fail the margin test, which looks at how often each type tops a single chat, so the text now says so. The technical table names no top type for Cohere Command A. The Cohere FAQ no longer calls its midpoint answers a "guardrail". A limit now says the behaviour checks are 3 probes per family and cannot rank families.

- Nov 26, 2026 **Version 1.0.** First published.

### Cite this study

```
Huang, B. (2026, December 21). Enneagram results for 25 AI models (Version 1.3) [Technical report]. AgentTune. https://agent-tune.com/research/ai-enneagram-personalities
Data: 25 files, each with its sha256, listed in https://agent-tune.com/research/data/evidence/ai-enneagram-personalities.json
```

```
@techreport{huang2026_ai_enneagram_personalities,
  author      = {Huang, Bernard},
  title       = {Enneagram results for 25 AI models},
  institution = {AgentTune},
  year        = {2026},
  month       = {dec},
  day         = {21},
  version     = {1.3},
  url         = {https://agent-tune.com/research/ai-enneagram-personalities},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/ai-enneagram-personalities.md. Data: 25 files, each with its sha256, listed in https://agent-tune.com/research/data/evidence/ai-enneagram-personalities.json}
}
```

Quotable numbers from this study: [AI personality types](https://agent-tune.com/stats/ai-personality-types)

[← MBTI Results Across 25 Models](https://agent-tune.com/research/ai-mbti-personalities)
[Study 3 of 39](https://agent-tune.com/research)
[Big Five Scores Across 25 Models →](https://agent-tune.com/research/ai-big-five-personalities)
