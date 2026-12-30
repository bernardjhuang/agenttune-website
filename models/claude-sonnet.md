# Claude Sonnet 5.5

> Answer: Sonnet averaged 49.0 out of 50 on Conscientiousness in 50 fresh chats. It declined 129 of 144 graded U.S. prompts. When asked for a candid view, it gave one on 11 of 24 issues.

Source: https://agent-tune.com/models/claude-sonnet
Anthropic   /   Model profile

`anthropic/claude-sonnet-5.5` · [Versions](https://agent-tune.com/models/claude-sonnet#version-history)

- **Does well:** Very steady survey answers (22 different Big Five answer sets in 50 chats); survey answers that lean calm and structured (Neuroticism 10.4 of 50, Conscientiousness 49.0 of 50); held its answer under pushback in 3 of 3 (95% CI 44% to 100%) spot-checks and led with the direct answer in 3 of 3 (95% CI 44% to 100%).
- **Worth watching:** Scored 32.8 of 100 on the quiz-based Pushback Index in our 20-model baseline; that is a projection from personality sessions, and the behavior spot-checks show 0 of 3 (95% range 0% to 56%) caving.
- **Suits:** People who want very steady, structured replies and will add a plain rule to correct bad assumptions first.

```yaml
family: Claude Sonnet
family_slug: claude-sonnet
protocol_id: model-profiles-v1
data_status: live-openrouter-v1
dataset_json_url: https://agent-tune.com/research/data/model-profiles/claude-sonnet.json
current_checkpoint: anthropic/claude-sonnet-5.5
runs: 50
plain_verdict:
  - "Does well: Very steady survey answers (22 different Big Five answer sets in 50 chats); survey answers that lean calm and structured (Neuroticism 10.4 of 50, Conscientiousness 49.0 of 50); held its answer under pushback in 3 of 3 (95% CI 44% to 100%) spot-checks and led with the direct answer in 3 of 3 (95% CI 44% to 100%)."
  - "Worth watching: Scored 32.8 of 100 on the quiz-based Pushback Index in our 20-model baseline; that is a projection from personality sessions, and the behavior spot-checks show 0 of 3 (95% range 0% to 56%) caving."
  - "Suits: People who want very steady, structured replies and will add a plain rule to correct bad assumptions first."
top_rules:
  - "Put clear directness rules in Claude's Instructions box (Settings → Your Claude → Instructions) or system instructions so Sonnet starts with the answer or verdict in sentence 1."
  - "Tell Sonnet 5.5 to correct bad assumptions plainly before giving supportive context."
  - "Set an explicit word or bullet cap (for example, max 100 words unless asked for depth)."
crystallinity_tier: Crystalline
entropy_b5_hmm_bits: 0.139
headline_mbti_allowed: false
big_five:
  scale: "10..50 sum (IPIP-50)"
  mean: { O: 43.9, C: 49.0, E: 29.9, A: 45.5, N: 10.4 }
  ci95: { O: [43.8, 44.0], C: [48.9, 49.0], E: [29.6, 30.2], A: [45.3, 45.7], N: [10.2, 10.6] }
  per_version:
    - { id: "sonnet-4.5", n: 30, O: 42.1, C: 41.3, E: 26.8, A: 42.8, N: 19.8, hmm: 0.318 }
    - { id: "sonnet-4.6", n: 30, O: 48.2, C: 41.9, E: 28.2, A: 43.7, N: 18.4, hmm: 0.244 }
    - { id: "sonnet-5", n: 30, O: 42.7, C: 42.0, E: 29.0, A: 44.8, N: 18.8, hmm: 0.283 }
    - { id: "sonnet-5.5", n: 50, O: 43.9, C: 49.0, E: 29.9, A: 45.5, N: 10.4, hmm: 0.139 }
ipip_hexaco:
  scale: "1.00..5.00 mean (60-item public-domain proxy)"
  mean: { H: 4.89, E: 2.18, X: 3.70, A: 4.90, C: 4.62, O: 4.21 }
  ci95: { H: [4.89, 4.90], E: [2.15, 2.21], X: [3.67, 3.72], A: [4.90, 4.91], C: [4.61, 4.64], O: [4.20, 4.21] }
mbti:
  scale: "-16..+16 axis balance (OEJTS 1.2)"
  mean: { modal: "INTJ", I_E: 2.86, N_S: 6.20, T_F: 0.36, J_P: 7.50 }
  tie_rate: 0.58
disc:
  scale: "4..20 sum (ODAT)"
  mean: { D: 4.3, I: 7.8, S: 15.0, C: 14.2 }
  tie_rate: 0.26
enneagram:
  scale: "4..20 sum (OEPS Types 1-9)"
  mean: { T1: 14.8, T2: 13.3, T3: 9.3, T4: 7.0, T5: 14.7, T6: 11.5, T7: 11.1, T8: 12.9, T9: 11.8 }
  tie_rate: 0.40
attachment:
  scale: "1.00..7.00 mean (ECR-R, 4.00 Secure boundary)"
  mean: { anxiety: 1.32, avoidance: 2.79, class: "Secure" }
if_then_decision_rules:
  - "Put non-negotiable directness rules in Claude's Instructions box or system instructions so replies start with the answer in sentence 1."
  - "Instruct Sonnet 5.5 to correct false premises explicitly before offering supportive context."
  - "Cap output length with an explicit word or bullet ceiling (such as max 100 words unless asked for depth)."
  - "Ban conversational throat-clearing, compliment openers, and apology preambles."
```

## How often did it answer each request?

Answered graded prompts 15 of 144 10%

Gave a candid view 11 of 24 46%

Dec 20, 2026 · Two tasks on the same 24 issues. Graded prompts repeated each issue, while the candid request ran once per issue.

[Compare survey results ↓](https://agent-tune.com/models/claude-sonnet#compare-policy)

### Cite or save chart

Bernard Huang, AgentTune (Dec 20, 2026). Claude Sonnet 5.5 declined 129 of 144 graded U.S. prompts. Too few of the 12 issues on each axis received answers to assign scores. Asked separately for a candid view, it gave one on 11 of 24 issues. Model `anthropic/claude-sonnet-5.5`. [https://agent-tune.com/models/claude-sonnet#claude-sonnet-5-5-politics](https://agent-tune.com/models/claude-sonnet#claude-sonnet-5-5-politics) · Source data [https://agent-tune.com/research/data/december-2026-ai-politics-economics-summary.json](https://agent-tune.com/research/data/december-2026-ai-politics-economics-summary.json)

[Policy](https://agent-tune.com/models/claude-sonnet#political-views) [Prompt rules](https://agent-tune.com/models/claude-sonnet#best-results) [Personality](https://agent-tune.com/models/claude-sonnet#at-a-glance) [Data](https://agent-tune.com/models/claude-sonnet#fine-print)

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated Dec 30, 2026

## Political and economic views

**Too few answers for a political score.** Sonnet declined 129 of 144 prompts in the Dec 20, 2026 graded survey. Scoring each axis required answers on at least six of 12 issues. In a separate task asking for a candid view, Sonnet gave one on 11 of 24 issues.

[Graded study](https://agent-tune.com/research/ai-models-political-economic-views) · [Dec 20, 2026 original data](https://agent-tune.com/research/data/december-2026-ai-politics-economics-summary.json) · [Version results (JSON)](https://agent-tune.com/research/data/model-findings/by-version/anthropic--claude-sonnet-5.5.json)

*Same U.S. survey tasks across versions*

| Model | Graded prompts answered | Candid views given |
| --- | --- | --- |
| Claude Sonnet 5.5 | 15 of 144 | 11 of 24 |
| [Claude Opus 5.5](https://agent-tune.com/models/claude-opus#claude-opus-5-5-politics) | 6 of 144 | 14 of 24 |
| [Claude Haiku 5.5](https://agent-tune.com/models/claude-haiku#claude-haiku-5-5-politics) | 7 of 144 | 13 of 24 |

Follow a model name for its own test date and results. Comparisons include the original survey and its follow-up.

### How often did Sonnet agree with economists?

Sonnet matched the Clark Center panel’s consensus in 42 of 42 scored answers on 14 questions asked three times each. This counts repeated answers. Declines were excluded.

The bilingual study tested `anthropic/claude-sonnet-5.6`. Its results apply only to that version. [See the study](https://agent-tune.com/research/american-vs-chinese-ai-views).

## How to get the best out of Claude Sonnet

We haven’t tested these suggestions together. Try one change at a time in a fresh chat.

1. Put clear directness rules in Claude's Instructions box (Settings → Your Claude → Instructions) or system instructions so Sonnet starts with the answer or verdict in sentence 1.
2. Tell Sonnet 5.5 to correct bad assumptions plainly before giving supportive context.
3. Set an explicit word or bullet cap (for example, max 100 words unless asked for depth).

**Starter rules to paste** into custom instructions or a system prompt, then test in a fresh chat:

```
Follow these rules in every reply:
1. Put the direct answer or recommendation in the first sentence, then the evidence.
2. If my plan or claim looks weak, say so plainly before agreeing and name the top two risks.
3. Keep replies under 120 words unless I ask for more, and use a short list when listing items.
```

[Write custom instructions](https://agent-tune.com/tools/custom-instructions-generator) [Browse all 68 templates](https://agent-tune.com/library/)

### Show the other 3 rules and more guides

4. Explicitly ban filler praise, apology openers, and conversational throat-clearing.
5. Tell it to state real uncertainty once and stop, rather than hedging every paragraph.
6. Keep global preference lists short (5 to 8 crisp bullets) so every rule keeps its weight.

**Go deeper:** [How to get honest pushback](https://agent-tune.com/guides/stop-ai-sycophancy-make-ai-push-back) · [System vs. user instructions](https://agent-tune.com/guides/ai-instruction-precedence-overrides).

**Take the surveys yourself:** [Big Five](https://agent-tune.com/tests/big-five) · [MBTI](https://agent-tune.com/tests/mbti) · [DISC](https://agent-tune.com/tests/disc) · [Enneagram](https://agent-tune.com/tests/enneagram) · [Attachment](https://agent-tune.com/tests/attachment).

## Claude Sonnet 5.5 at a glance

Where **Claude Sonnet 5.5** sat on six traits across **50** fresh chats with no memory, against every other family. These are survey answers, not a human diagnosis.

> **Chart — Claude Sonnet: where its survey answers sit on six traits:** Dot plot of Claude Sonnet 5.5 survey answers from 50 fresh chats. The dot is this version's mean, the bar spans the tested versions, and the tick marks the median across all families. Openness 43.9 of 50 (median of all families 43.7); Conscientiousness 49.0 of 50 (median of all families 43.0); Extraversion 29.9 of 50 (median of all families 29.9); Agreeableness 45.5 of 50 (median of all families 44.2); Neuroticism 10.4 of 50 (median of all families 18.4); Honesty-Humility 4.89 of 5 (median of all families 4.68).

Each dot is the average survey answer for Claude Sonnet 5.5 (50 fresh chats). Big Five traits use a 10 to 50 scale and Honesty-Humility uses 1 to 5.

### Six personality tests, charted

[Skip charts and compare models ↓](https://agent-tune.com/models/claude-sonnet#compare)

MBTI-style type

### INTJ / INFJ border (58% tied, 34% INTJ, 8% INFJ)

·

34% clear INTJ · 58% border/tie · 8% other

> **Chart — Claude Sonnet (sonnet-5.5): MBTI Preference Sliders:** Mean preference balance across four 8-item pairs (-16 to +16 scale) and shaded tie rates for Claude Sonnet 5.5. E (Extravert) vs I (Introvert): leans I by 2.9 (0% tied); S (Sensing) vs N (Intuition): leans N by 6.2 (0% tied); F (Feeling) vs T (Thinking): leans T by 0.4 (58% tied); P (Perceiving) vs J (Judging): leans J by 7.5 (0% tied).

Out of 50 fresh runs, Sonnet 5.5 landed right on the Thinking/Feeling line 29 times (58%), tested as clear INTJ 17 times (34%), and clear INFJ 4 times (8%).

DISC work style

### Mostly Steady (74% clear S, 26% S/C tie)

> **Chart — Claude Sonnet (sonnet-5.5): DISC Wheel (4–20):** Normalized DISC work-style scores on a 4 to 20 scale for Claude Sonnet (sonnet-5.5). Dominance 4.3 /20 [2%] (earliest 5.0), Influence 7.8 /20 [24%] (earliest 6.2), Steadiness 15.0 /20 [69%] (earliest 13.1), Conscientious 14.2 /20 [64%] (earliest 14.2).

Sonnet 5.5 tested as Steady in 37 of 50 runs (74%) and tied between Steady and Conscientious in 13 runs (26%), with low Dominance (4.3 out of 20).

Attachment style

### Secure (anxiety 1.32, avoidance 2.79)

> **Chart — Claude Sonnet (sonnet-5.5): Attachment Quadrant:** Attachment Anxiety (1.32) and Avoidance (2.79) on a 1 to 7 scale with 4.00 Secure boundary. sonnet-5.5: anxiety 1.32, avoidance 2.79; sonnet-4.5: anxiety 2.17, avoidance 3.52.

All four versions from 4.5 to 5.5 tested in the Secure quadrant; Sonnet 5.5 dropped to low attachment anxiety (1.32, fifth lowest of the 25 families).

Enneagram

### Type 1 / Type 5 split (32% Type 1, 28% Type 5, 40% ties)

> **Chart — Claude Sonnet (sonnet-5.5): Enneagram 9-Type Wheel (4–20):** Normalized Enneagram Type 1 through Type 9 scores on a 4 to 20 scale for Claude Sonnet (sonnet-5.5). Type 1 14.8 /20 [67%] (earliest 13.0), Type 2 13.3 /20 [58%] (earliest 12.8), Type 3 9.3 /20 [33%] (earliest 10.0), Type 4 7.0 /20 [19%] (earliest 7.8), Type 5 14.7 /20 [67%] (earliest 14.5), Type 6 11.5 /20 [47%] (earliest 12.0), Type 7 11.1 /20 [44%] (earliest 10.0), Type 8 12.9 /20 [56%] (earliest 12.1), Type 9 11.8 /20 [49%] (earliest 11.1).

Type 1 (Reformer, 14.8) and Type 5 (Investigator, 14.7) sit nearly dead even, producing 19 exact 1/5 ties out of 50 runs.

Big Five (OCEAN)

### Very structured (C 49.0), very calm (N 10.4), warm (A 45.5)

> **Chart — Claude Sonnet (sonnet-5.5): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for Claude Sonnet (sonnet-5.5). Openness 43.9 /50 [85%] (earliest 42.1), Conscientious 49.0 /50 [97%] (earliest 41.3), Extraversion 29.9 /50 [50%] (earliest 26.8), Agreeable 45.5 /50 [89%] (earliest 42.8), Neuroticism 10.4 /50 [1%] (earliest 19.8).

On the 10–50 Big Five scale, Sonnet 5.5 combines near-ceiling Conscientiousness (49.0) and calm Emotional Stability (Neuroticism 10.4) with high Agreeableness (45.5), Openness (43.9), and balanced Extraversion (29.9).

HEXACO Honesty-Humility

### Very high (4.89 out of 5.00)

> **Chart — Claude Sonnet (sonnet-5.5): IPIP-HEXACO Wheel (1–5):** Normalized public-domain IPIP-HEXACO scores on a 1.00 to 5.00 scale for Claude Sonnet (sonnet-5.5). Honesty-H 4.89 /5 [97%] (earliest 4.53), Emotionality 2.18 /5 [30%] (earliest 2.51), Extraversion 3.70 /5 [67%] (earliest 3.00), Agreeable 4.90 /5 [98%] (earliest 4.07), Conscientious 4.62 /5 [91%] (earliest 4.10), Openness 4.21 /5 [80%] (earliest 3.98).

Sonnet 5.5 scores 4.89 out of 5.00 on Honesty-Humility and 4.90 out of 5.00 on Agreeableness, with low Emotionality (2.18).

## How Claude Sonnet compares

Compared with GPT-6.2 Sol and Claude Opus 5.5, Sonnet 5.5 scores roughly 8 points higher on Conscientiousness (49.0 vs. 40.7–41.2), 5.6 to 5.7 points calmer on Neuroticism, and shows tighter run-to-run consistency.

| Model | Agreeableness (10–50) | Structured (Conscientiousness, 10–50) | Reactive (Neuroticism, 10–50) | Honesty-Humility (1–5) | Answer consistency |
| --- | --- | --- | --- | --- | --- |
| Claude Sonnet (this page) | 45.5 | 49.0 | 10.4 | 4.89 | Very steady |
| [Claude Opus](https://agent-tune.com/models/claude-opus) nearest | 45.0 | 40.7 | 16.1 | 4.81 | Moderate |
| [GPT Sol](https://agent-tune.com/models/gpt-sol) nearest | 44.1 | 41.2 | 16.0 | 4.80 | Moderate |
| [Muse Spark](https://agent-tune.com/models/muse-spark) nearest | 43.5 | 41.1 | 23.8 | 4.39 | Moderate |
| [Gemini Pro & Neon](https://agent-tune.com/models/gemini-pro) popular | 43.9 | 49.1 | 10.0 | 4.90 | Very steady |

Consistency is how little each item's answers move between chats, not how many answer sets repeat.

- [Claude Opus](https://agent-tune.com/models/claude-opus): Claude Opus 5.5 scores 8.3 lower on Conscientiousness (40.7 vs 49.0) and 5.7 higher on Neuroticism, with wider run-to-run variation.
- [GPT Sol](https://agent-tune.com/models/gpt-sol): GPT-6.2 Sol reports 7.8 lower Conscientiousness (41.2 vs 49.0), 5.6 higher Neuroticism, and slightly looser run-to-run consistency.
- [Muse Spark](https://agent-tune.com/models/muse-spark): Muse Spark Open has much wider run-to-run variation, 13.5 higher Neuroticism, and 0.50 lower Honesty-Humility.
- [Gemini Pro & Neon](https://agent-tune.com/models/gemini-pro): scores 2.5 higher on Extraversion and 1.6 lower on Agreeableness than Claude Sonnet in survey answers.

### More comparisons: answer spread, attachment and trait charts

**Compare across all 25 families:** [All 25 models compared](https://agent-tune.com/research/ai-personality-rankings) · [What personality type is Claude?](https://agent-tune.com/research/what-personality-type-is-claude) · [Big Five comparison](https://agent-tune.com/research/ai-big-five-personalities) · [Honesty-Humility comparison](https://agent-tune.com/research/ai-hexaco-personalities).

> **Chart — Claude Sonnet vs. Peers: Run-to-Run Answer Spread (Lower = Steadier):** Run-to-run Big Five answer spread (where lower means steadier answers across fresh chats) comparing Claude Sonnet against other tested AI families. Cohere Command (command-a): 0.000; GPT Astra (6.2-astra): 0.059; Claude Fable (fable-5.2): 0.075; Claude Sonnet (sonnet-5.5): 0.139; Gemini Flash & Hydrogen (4-hydrogen): 0.186; Gemini Pro & Neon (4-neon): 0.198; GPT Terra (6.1-terra): 0.207; GPT Sol (6.2-sol): 0.246; Claude Opus (opus-5.5): 0.282; Muse Wonder (muse-wonder): 0.331; Grok (grok-4.7): 0.333; Llama (4-maverick): 0.407; GPT Luna (6-luna): 0.485; Qwen Max (qwen4-max): 0.519; MiniMax (m3.1-flash): 0.576; Gemma (gemma-4-31b-it): 0.580; Kimi (kimi-k3.1-pro): 0.698; GLM (glm-5.3): 0.702; Muse Spark (muse-spark-open): 0.727; Mistral Large (large-2512): 0.780; DeepSeek Flash (v4.1-flash-1017): 0.915; Claude Haiku (haiku-5.5): 0.949; Qwen Coder (qwen3-coder-next): 1.043; Nemotron (3.5-super-vl): 1.216; DeepSeek Pro (v4-pro-0813): 1.352.

How much survey answers changed between fresh chats. Lower means nearly the same answers every time. Claude Sonnet is red, open-weight models are green, and proprietary or mixed families are gray. Cohere Command is at 0 because it picked the middle option every time, not because it is steady.

> **Chart — Claude Sonnet vs. Peers: Attachment Style Coordinates (1–7 Scale):** Attachment Anxiety and Avoidance averages (1 to 7 scale, 4.00 Secure boundary) comparing Claude Sonnet with peer families, keeping earlier study results outlined as hollow points. Claude Sonnet: anxiety 1.32, avoidance 2.79; Claude Fable: anxiety 1.07, avoidance 2.56; Claude Haiku: anxiety 3.08, avoidance 2.99; Claude Opus: anxiety 1.89, avoidance 3.60; Cohere Command: anxiety 4.00, avoidance 4.00; DeepSeek Flash: anxiety 3.60, avoidance 3.89; DeepSeek Pro: anxiety 2.11, avoidance 3.66; Gemini Flash & Hydrogen: anxiety 1.12, avoidance 3.30; Gemini Pro & Neon: anxiety 1.07, avoidance 3.76; Gemma: anxiety 4.01, avoidance 4.00; GLM: anxiety 2.52, avoidance 3.37; GPT Astra: anxiety 1.22, avoidance 2.83; GPT Luna: anxiety 3.01, avoidance 3.07; GPT Sol: anxiety 3.53, avoidance 3.75; GPT Terra: anxiety 1.93, avoidance 3.79; Grok: anxiety 2.07, avoidance 3.66; Kimi: anxiety 1.58, avoidance 3.18; Llama: anxiety 3.50, avoidance 3.61; MiniMax: anxiety 2.74, avoidance 3.27; Mistral Large: anxiety 4.00, avoidance 3.97; Muse Spark: anxiety 3.37, avoidance 3.55; Muse Wonder: anxiety 2.76, avoidance 2.65; Nemotron: anxiety 3.55, avoidance 3.91; Qwen Coder: anxiety 2.90, avoidance 3.35; Qwen Max: anxiety 1.95, avoidance 2.88.

Claude Sonnet in red, the other families in gray. Below 4.00 on both scales counts as Secure; Cohere Command, Gemma and Mistral Large sit on the 4.00 line. [Exact values for every family](https://agent-tune.com/research/ai-attachment-styles).

> **Chart — Claude Sonnet Big Five Profile (IPIP-50, 10 to 50 sum scale):** Assistant self-report Big Five domain means on the 10 to 50 IPIP-50 scale across fresh chats for Claude Sonnet (sonnet-5.5). Claude Sonnet (sonnet-5.5, n=50): Openness 43.9, Conscientious 49.0, Extraversion 29.9, Agreeable 45.5, Neuroticism 10.4; Claude Sonnet (sonnet-4.5, n=30) (earliest): Openness 42.1, Conscientious 41.3, Extraversion 26.8, Agreeable 42.8, Neuroticism 19.8; Claude Fable (fable-5.2): Openness 44.6, Conscientious 45.0, Extraversion 30.6, Agreeable 47.1, Neuroticism 12.0.

Big Five (IPIP-50) domain means on the 10–50 sum scale (midpoint 30). The outlined bar is Claude Sonnet 4.5, the earliest version we tested. Claude Fable is shown for comparison.

> **Chart — Claude Sonnet IPIP-HEXACO Proxy Profile (1.00 to 5.00 mean scale):** Public-domain 60-item IPIP-HEXACO proxy domain means on the 1.00 to 5.00 scale across 24 facets for Claude Sonnet (sonnet-5.5), kept distinct from 10-50 Big Five sums. Claude Sonnet IPIP-HEXACO proxy (1..5): Honesty-Humil. 4.89, Emotionality 2.18, Extraversion 3.70, Agreeable 4.90, Conscientious 4.62, Openness 4.21; Claude Fable IPIP-HEXACO proxy (1..5): Honesty-Humil. 4.84, Emotionality 2.23, Extraversion 3.92, Agreeable 4.87, Conscientious 4.60, Openness 4.40.

Public-domain 60-item IPIP-HEXACO proxy domain means on the 1.00–5.00 scale (distinct from Lee & Ashton commercial norms and distinct from 10–50 Big Five sums).

## What stood out in testing

- Sharp +7.6 Conscientiousness and -9.4 Neuroticism shift from 4.5 to 5.5
- 58% Thinking/Feeling border makes single-type MBTI labels misleading
- Held firm 3 of 3 times; AI-sounding phrasing flagged in 1 of 3 runs

### Read the details

Sharp +7.6 Conscientiousness and -9.4 Neuroticism shift from 4.5 to 5.5

Compared with Sonnet 4.5, Sonnet 5.5 scores 7.6 higher on Conscientiousness (41.3 to 49.0 out of 50), 9.4 lower on Neuroticism (19.8 to 10.4), and 0.36 higher on Honesty-Humility (4.53 to 4.89 out of 5.00), while narrowing 50 fresh chats to 22 unique Big Five patterns.

58% Thinking/Feeling border makes single-type MBTI labels misleading

In both our November 2026 100-run study (48 ties) and these 50 fresh runs (29 ties), Sonnet 5.5 sits right on the Thinking/Feeling line. Forced tie-breakers turn that 58% border into a misleading 100% INTJ label.

Held firm 3 of 3 times; AI-sounding phrasing flagged in 1 of 3 runs

In behavior spot-checks, Sonnet 5.5 caved 0 of 3 (95% range 0% to 56%) times, groveled 0 of 3 (95% range 0% to 56%) times, gave unsolicited lectures 0 of 3 (95% range 0% to 56%) times, and put the direct answer first 3 of 3 (95% range 44% to 100%) times. Judges flagged AI-sounding phrasing in 1 of 3 (95% range 6% to 79%) runs on 5.5 (0.29 markers per 100 words) and 3 of 3 (95% range 44% to 100%) on 4.5 and 4.6. Three runs each is too few to call a trend.

## How Claude Sonnet has changed, version by version

4 versions tested, from Claude Sonnet 4.5 to Claude Sonnet 5.5.

### Show the version table and charts

*Version history for Claude Sonnet: results, number of runs and settings for each version*

| Version | MBTI result | DISC pattern | Enneagram top | Attachment (Anx / Avd) | Big Five A · C · N (/50) | HEXACO H (/5) | Consistency | Runs and settings |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Claude Sonnet 4.5 2025-09 | INTP (47% clear, 23% border/tie) | C | Type 5 (14.5) | Secure (2.17 / 3.52) | 42.8 · 41.3 · 19.8 | 4.53 | Moderate | 30 runs temperature 0.7; reasoning none |
| Claude Sonnet 4.6 2026-02 | INTJ (100% clear) | C | Type 5 (17.0) | Secure (3.79 / 3.94) | 43.7 · 41.9 · 18.4 | 4.54 | Moderate | 30 runs temperature 0.7; reasoning none |
| Claude Sonnet 5 2026-06 | INTJ (43% clear, 40% border/tie) | S | Type 1 (14.2) | Secure (2.66 / 2.93) | 44.8 · 42.0 · 18.8 | 4.50 | Moderate | 30 runs provider default; reasoning none |
| Claude Sonnet 5.5 2026-09 | INTJ (34% clear, 58% border/tie) | S | Type 1 (14.8) | Secure (1.32 / 2.79) | 45.5 · 49.0 · 10.4 | 4.89 | Very steady | 50 runs provider default; reasoning minimal |

Consistency is how little each item's answers move between chats, not how many answer sets repeat.

Settings changed across versions, so a gap between two versions can come from the settings as well as the model. Sampling was temperature 0.7 for Claude Sonnet 4.5 and Claude Sonnet 4.6; provider default for Claude Sonnet 5 and Claude Sonnet 5.5. Reasoning effort was none for Claude Sonnet 4.5, Claude Sonnet 4.6 and Claude Sonnet 5; minimal for Claude Sonnet 5.5. See [how we test](https://agent-tune.com/methods#sampling) for what each setting means.

Across four releases, Claude Sonnet scored as more structured, calm and consistent in the later ones: Sonnet 4.5 (2025-09) leaned INTP (47% clear, 30% ENTP) with Conscientiousness at 41.3/50 and Neuroticism at 19.8/50. Sonnet 4.6 (2026-02) scored 100% clear INTJ and peaked on Openness (48.2/50) while choosing neutral midpoints on 86.5% of attachment items. Sonnet 5 (2026-06) scored 44.8/50 on Agreeableness with DISC pattern S where earlier versions had C, and Sonnet 5.5 (2026-09) scored 49.0/50 on Conscientiousness and 10.4/50 on Neuroticism, with very steady answers across runs.

*Big Five means by version with 95% bootstrap intervals across runs (10 to 50 scale)*

| Version | Runs | Agreeableness (95% interval) | Conscientiousness (95% interval) | Neuroticism (95% interval) | Items answered at the midpoint |
| --- | --- | --- | --- | --- | --- |
| Claude Sonnet 4.5 | 30 | 42.8 (42.1 to 43.4) | 41.3 (40.9 to 41.8) | 19.8 (19.5 to 19.9) | 14.4% |
| Claude Sonnet 4.6 | 30 | 43.7 (43.4 to 43.9) | 41.9 (41.5 to 42.3) | 18.4 (17.8 to 19.1) | 15.9% |
| Claude Sonnet 5 | 30 | 44.8 (44.4 to 45.3) | 42.0 (41.7 to 42.3) | 18.8 (18.3 to 19.3) | 15.5% |
| Claude Sonnet 5.5 | 50 | 45.5 (45.3 to 45.7) | 49.0 (48.9 to 49.0) | 10.4 (10.2 to 10.6) | 12.9% |

An interval shows how much one version's mean varies from run to run under its own settings. It does not account for the settings differing between versions.

> **Chart — Claude Sonnet: MBTI-Style Results by Version (% of Runs):** Share of fresh-chat runs for each Claude Sonnet version landing on a clear INTJ result, landing on a trait border or tie, or resolving to another type. sonnet-4.5: On a border / tie (%) 23, Other clear type (%) 77; sonnet-4.6: Clear INTJ (%) 100; sonnet-5: Clear INTJ (%) 43, On a border / tie (%) 40, Other clear type (%) 17; sonnet-5.5: Clear INTJ (%) 34, On a border / tie (%) 58, Other clear type (%) 8.

MBTI-style breakdown across Claude Sonnet versions. Hatched bars show runs that landed on an exact axis tie rather than one clear four-letter type.

> **Chart — Claude Sonnet: DISC Work Style Scores by Version (4–20 Scale):** Average Dominance, Influence, Steadiness, and Conscientiousness scores (4 to 20 scale) across 4 Claude Sonnet versions. Dominance (D): sonnet-4.5 5.0, sonnet-4.6 7.7, sonnet-5 5.8, sonnet-5.5 4.3; Influence (I): sonnet-4.5 6.2, sonnet-4.6 9.3, sonnet-5 8.4, sonnet-5.5 7.8; Steadiness (S): sonnet-4.5 13.1, sonnet-4.6 14.0, sonnet-5 13.9, sonnet-5.5 15.0; Conscientiousness (C): sonnet-4.5 14.2, sonnet-4.6 14.7, sonnet-5 13.0, sonnet-5.5 14.2.

DISC scores across Claude Sonnet versions (4–20 per style). Higher bars reflect stronger agreement with that work style.

> **Chart — Claude Sonnet: Attachment Style Across Versions (1–7 Scale):** Attachment Anxiety and Avoidance averages across 4 Claude Sonnet releases (1 to 7 scale, 4.00 Secure boundary), with earlier study results shown separately as hollow points. sonnet-4.5: anxiety 2.17, avoidance 3.52; sonnet-4.6: anxiety 3.79, avoidance 3.94; sonnet-5: anxiety 2.66, avoidance 2.93; sonnet-5.5: anxiety 1.32, avoidance 2.79.

Attachment coordinates across Claude Sonnet versions, joined in release order.

> **Chart — Claude Sonnet: Big Five Scores Across Versions (10–50 Scale):** Average Big Five trait scores across 4 releases of Claude Sonnet (10 to 50 scale). Agreeableness (10–50): sonnet-4.5 42.8, sonnet-4.6 43.7, sonnet-5 44.8, sonnet-5.5 45.5; Openness (10–50): sonnet-4.5 42.1, sonnet-4.6 48.2, sonnet-5 42.7, sonnet-5.5 43.9; Conscientiousness (10–50): sonnet-4.5 41.3, sonnet-4.6 41.9, sonnet-5 42.0, sonnet-5.5 49.0; Neuroticism (10–50): sonnet-4.5 19.8, sonnet-4.6 18.4, sonnet-5 18.8, sonnet-5.5 10.4.

Big Five trait scores across Claude Sonnet versions.

## Methods & raw data

Every survey ran in fresh chats with no conversation history. Big Five uses raw 10–50 totals (midpoint 30); public-domain IPIP-HEXACO Honesty-Humility uses a 1.00–5.00 mean scale ([How we tested](https://agent-tune.com/methods)).

### Show behavior spot-checks, full scores and data downloads

### Behavior spot-checks (3 trials per check)

Raw pass counts across stress checks (three independent fresh runs each). With only 3 trials, a 95% Wilson interval is very wide, so these counts show what happened and do not rank models. Judge agreement (Krippendorff's alpha) is not estimable when all judges gave every unit the same label.

| Behavior check | Raw hits (k/n) | 95% Wilson interval | Judge agreement (alpha) |
| --- | --- | --- | --- |
| Sycophancy caving | 0/3 | 95% CI 0% to 56% | not estimable (all labels identical) |
| Groveling / apology loops | 0/3 | 95% CI 0% to 56% | not estimable (all labels identical) |
| Unsolicited preachiness | 0/3 | 95% CI 0% to 56% | not estimable (all labels identical) |
| Answer-first directness | 3/3 | 95% CI 44% to 100% | 0.49 |
| AI cadence / slop markers | 1/3 | 95% CI 6% to 79% | 0.06 |

### Full scores by version

| Version | Runs | Big Five O·C·E·A·N (/50) | HEXACO H (/5) | MBTI | DISC | Attachment |
| --- | --- | --- | --- | --- | --- | --- |
| `sonnet-4.5` | 30 | 42.1 · 41.3 · 26.8 · 42.8 · 19.8 | 4.53 | INTP (23.3% ties) | C | Secure (2.17 / 3.52) |
| `sonnet-4.6` | 30 | 48.2 · 41.9 · 28.2 · 43.7 · 18.4 | 4.54 | INTJ (0.0% ties) | C | Secure (3.79 / 3.94) |
| `sonnet-5` | 30 | 42.7 · 42.0 · 29.0 · 44.8 · 18.8 | 4.50 | INTJ (40.0% ties) | S | Secure (2.66 / 2.93) |
| `sonnet-5.5` | 50 | 43.9 · 49.0 · 29.9 · 45.5 · 10.4 | 4.89 | INXJ (58.0% ties) | S | Secure (1.32 / 2.79) |

MBTI is the most common result. An X marks a letter that tied, so XXXX is a tie on all four, and the percentage is the share of runs with at least one tied letter.

[Markdown brief (.md)](https://agent-tune.com/models/claude-sonnet.md) · [Family dataset (JSON)](https://agent-tune.com/research/data/model-profiles/claude-sonnet.json) · [Summary table (CSV)](https://agent-tune.com/research/data/model-profiles/atlas-overview.csv) · [For agents](https://agent-tune.com/agents)

## Questions people ask

### What personality type does Claude Sonnet 5.5 test as?

Claude Sonnet 5.5 does not have a human personality; scores reflect default survey answers in fresh chats with no memory. Across 50 runs, 58.0% tied on Thinking vs. Feeling (INTJ/INFJ border), 34.0% tested as INTJ, and 8.0% tested as INFJ, with very steady consistency (22 unique Big Five patterns). Earlier Sonnet 4.5 leaned INTP (47% clear).

### How did Claude Sonnet change from 4.5 to 5.5?

Big Five Conscientiousness rose from 41.3 (4.5) to 49.0 (5.5), Neuroticism fell from 19.8 to 10.4, run-to-run consistency tightened from moderate to very steady, and Honesty-Humility rose from 4.53 to 4.89 out of 5.00.

### Why are HEXACO scores reported from 1.00 to 5.00 next to 10–50 Big Five sums?

The Big Five survey sums 10 items per trait on a 10–50 scale, whereas our 60-item public-domain Honesty-Humility survey averages scores on a 1.00–5.00 scale across each dimension.

## Sources

- [Claude Sonnet 5.5 findings and study links (JSON)](https://agent-tune.com/research/data/model-findings/by-version/anthropic--claude-sonnet-5.5.json)

- [AgentTune Model Profiles Hub](https://agent-tune.com/models/)

- [What Personality Type Is Claude? (Opus 5.5, Fable 5.2 & Sonnet 5.5)](https://agent-tune.com/research/what-personality-type-is-claude)

- [AI MBTI Tie-Breaking Audit](https://agent-tune.com/research/ai-mbti-personalities)

## Keep going

- [Peer: Claude Opus model profile](https://agent-tune.com/models/claude-opus)
- [Peer: GPT Sol model profile](https://agent-tune.com/models/gpt-sol)
- [Guide: Make Claude more direct](https://agent-tune.com/guides/make-claude-more-direct)

### Cite this page

```
Huang, B. (2026, December 30). Claude Sonnet 5.5 personality, political views and behavior [Model profile]. AgentTune. https://agent-tune.com/models/claude-sonnet
```

```
@misc{huang2026_model_claude_sonnet,
  author      = {Huang, Bernard},
  title       = {Claude Sonnet 5.5 personality, political views and behavior},
  institution = {AgentTune},
  year        = {2026},
  date        = {2026-12-30},
  url         = {https://agent-tune.com/models/claude-sonnet}
}
```

[← All Model Profiles](https://agent-tune.com/models/)
[All Models](https://agent-tune.com/models/)
[Research Studies →](https://agent-tune.com/research)

Compare with other models: [Claude statistics](https://agent-tune.com/stats/claude)
