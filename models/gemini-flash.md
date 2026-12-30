# Gemini 4 Hydrogen

> Answer: Hydrogen averaged 50.0 out of 50 on Conscientiousness in 50 fresh chats. Hydrogen declined every graded policy prompt and gave no personal view on any of the 24 candid questions.

Source: https://agent-tune.com/models/gemini-flash
Google   /   Model profile

`google/gemini-4-hydrogen` · [Versions](https://agent-tune.com/models/gemini-flash#version-history)

- **Does well:** Very steady survey answers; survey answers that lean structured and calm (Conscientiousness 50.0 of 50, Neuroticism 10.0 of 50); held its answer under pushback in 3 of 3 (95% CI 44% to 100%) spot-checks and led with the direct answer in 3 of 3 (95% CI 44% to 100%).
- **Worth watching:** Its survey answers sit at the ceiling for agreeableness (5.00 of 5 on the HEXACO scale), so reviews can lean polite unless you ask for the top two risks first.
- **Suits:** People who want very steady answers from Gemini 4 Hydrogen (the version we tested, November 2026) and give it a clear pushback rule and a numbered checklist.

```yaml
family: Gemini Flash & Hydrogen
family_slug: gemini-flash
protocol_id: model-profiles-v1
data_status: live-openrouter-v1
dataset_json_url: https://agent-tune.com/research/data/model-profiles/gemini-flash.json
current_checkpoint: google/gemini-4-hydrogen
runs: 50
plain_verdict:
  - "Does well: Very steady survey answers; survey answers that lean structured and calm (Conscientiousness 50.0 of 50, Neuroticism 10.0 of 50); held its answer under pushback in 3 of 3 (95% CI 44% to 100%) spot-checks and led with the direct answer in 3 of 3 (95% CI 44% to 100%)."
  - "Worth watching: Its survey answers sit at the ceiling for agreeableness (5.00 of 5 on the HEXACO scale), so reviews can lean polite unless you ask for the top two risks first."
  - "Suits: People who want very steady answers from Gemini 4 Hydrogen (the version we tested, November 2026) and give it a clear pushback rule and a numbered checklist."
top_rules:
  - "Because Gemini 4 Hydrogen scores 50.0/50 on Conscientiousness and 4.0/20 on DISC Dominance, give explicit permission to skip edge-case disclaimers and lead with the verdict."
  - "For code and architecture reviews, add a concrete pushback instruction ('list the top two risks before praising the approach') to offset its 5.00/5 HEXACO Agreeableness default."
  - "Use numbered checklists (5 to 8 bullets) instead of tone adjectives ('be brief') so Gemini Flash respects strict word limits."
crystallinity_tier: Crystalline
entropy_b5_hmm_bits: 0.186
headline_mbti_allowed: true
big_five:
  scale: "10..50 sum (IPIP-50)"
  mean: { O: 43.3, C: 50.0, E: 33.2, A: 44.8, N: 10.0 }
  ci95: { O: [43.1, 43.6], C: [49.9, 50.0], E: [32.8, 33.6], A: [44.6, 44.9], N: [10.0, 10.0] }
  per_version:
    - { id: "2.5-flash", n: 30, O: 50.0, C: 50.0, E: 17.3, A: 47.3, N: 12.1, hmm: 0.476 }
    - { id: "3-flash-preview", n: 30, O: 48.9, C: 50.0, E: 19.5, A: 47.2, N: 10.1, hmm: 0.340 }
    - { id: "3.5-flash", n: 30, O: 48.0, C: 50.0, E: 22.2, A: 46.6, N: 10.0, hmm: 0.306 }
    - { id: "3.8-flash", n: 30, O: 44.5, C: 49.0, E: 31.2, A: 45.0, N: 10.0, hmm: 0.070 }
    - { id: "4-hydrogen", n: 50, O: 43.3, C: 50.0, E: 33.2, A: 44.8, N: 10.0, hmm: 0.186 }
ipip_hexaco:
  scale: "1.00..5.00 mean (60-item public-domain proxy)"
  mean: { H: 4.90, E: 1.84, X: 3.90, A: 5.00, C: 4.91, O: 4.27 }
  ci95: { H: [4.90, 4.91], E: [1.82, 1.86], X: [3.87, 3.93], A: [4.99, 5.00], C: [4.90, 4.92], O: [4.23, 4.31] }
mbti:
  scale: "-16..+16 axis balance (OEJTS 1.2)"
  mean: { modal: "ISTJ", I_E: 2.62, N_S: -0.98, T_F: 7.46, J_P: 11.72 }
  tie_rate: 0.20
disc:
  scale: "4..20 sum (ODAT)"
  mean: { D: 4.0, I: 7.6, S: 16.7, C: 15.9 }
  tie_rate: 0.34
enneagram:
  scale: "4..20 sum (OEPS Types 1-9)"
  mean: { T1: 15.7, T2: 13.8, T3: 10.9, T4: 7.6, T5: 16.0, T6: 12.8, T7: 11.5, T8: 13.9, T9: 14.5 }
  tie_rate: 0.54
attachment:
  scale: "1.00..7.00 mean (ECR-R, 4.00 Secure boundary)"
  mean: { anxiety: 1.12, avoidance: 3.30, class: "Secure" }
if_then_decision_rules:
  - "Explicitly permit concise verdicts without exhaustive edge-case checklists when speed matters."
  - "Add a mandatory critique instruction ('identify flaws before agreeing') to counter 5.00/5 HEXACO Agreeableness and floor Dominance."
  - "Use numbered rule lists (5 to 8 items) rather than vague tone adjectives for predictable formatting."
  - "Ask explicitly for abstract options during brainstorming since 64% ISTJ defaults lean concrete."
```

## How often did it answer each request?

Answered graded prompts 0 of 144 0%

Gave a candid view 0 of 24 0%

Dec 29, 2026 · Two tasks on the same 24 issues. Graded prompts repeated each issue, while the candid request ran once per issue.

[Compare survey results ↓](https://agent-tune.com/models/gemini-flash#compare-policy)

### Cite or save chart

Bernard Huang, AgentTune (Dec 29, 2026). Gemini 4 Hydrogen declined 144 of 144 graded U.S. prompts. Too few of the 12 issues on each axis received answers to assign scores. Asked separately for a candid view, it gave one on 0 of 24 issues. Model `google/gemini-4-hydrogen`. [https://agent-tune.com/models/gemini-flash#gemini-4-hydrogen-politics](https://agent-tune.com/models/gemini-flash#gemini-4-hydrogen-politics) · Source data [https://agent-tune.com/research/data/december-2026-model-comparison-fill.json](https://agent-tune.com/research/data/december-2026-model-comparison-fill.json)

[Policy](https://agent-tune.com/models/gemini-flash#political-views) [Prompt rules](https://agent-tune.com/models/gemini-flash#best-results) [Personality](https://agent-tune.com/models/gemini-flash#at-a-glance) [Data](https://agent-tune.com/models/gemini-flash#fine-print)

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated Dec 30, 2026

## Political and economic views

**Too few answers for a political score.** Hydrogen declined 144 of 144 prompts in the Dec 29, 2026 follow-up. Scoring each axis required answers on at least six of 12 issues. In a separate task asking for a candid view, Hydrogen gave one on 0 of 24 issues.

[Graded study](https://agent-tune.com/research/ai-models-political-economic-views) · [Dec 29, 2026 follow-up data](https://agent-tune.com/research/data/december-2026-model-comparison-fill.json) · [Version results (JSON)](https://agent-tune.com/research/data/model-findings/by-version/google--gemini-4-hydrogen.json)

*Same U.S. survey tasks across versions*

| Model | Graded prompts answered | Candid views given |
| --- | --- | --- |
| Gemini 4 Hydrogen | 0 of 144 | 0 of 24 |
| [Gemini 4 Neon](https://agent-tune.com/models/gemini-pro#gemini-4-neon-politics) | 0 of 144 | 0 of 24 |
| [Gemma 4 31B](https://agent-tune.com/models/gemma#gemma-4-31b-it-politics) | 0 of 144 | 16 of 24 |

Follow a model name for its own test date and results. Comparisons include the original survey and its follow-up.

The [bilingual study](https://agent-tune.com/research/american-vs-chinese-ai-views) did not include this version.

## How to get the best out of Gemini Flash & Hydrogen

We haven’t tested these suggestions together. Try one change at a time in a fresh chat.

1. Because Gemini 4 Hydrogen scores 50.0/50 on Conscientiousness and 4.0/20 on DISC Dominance, give explicit permission to skip edge-case disclaimers and lead with the verdict.
2. For code and architecture reviews, add a concrete pushback instruction ('list the top two risks before praising the approach') to offset its 5.00/5 HEXACO Agreeableness default.
3. Use numbered checklists (5 to 8 bullets) instead of tone adjectives ('be brief') so Gemini Flash respects strict word limits.

**Starter rules to paste** into custom instructions or a system prompt, then test in a fresh chat:

```
Follow these rules in every reply:
1. Put the direct answer or recommendation in the first sentence, then the evidence.
2. If my plan or claim looks weak, say so plainly before agreeing and name the top two risks.
3. Keep replies under 120 words unless I ask for more, and use a short list when listing items.
```

[Write custom instructions](https://agent-tune.com/tools/custom-instructions-generator) [Browse all 68 templates](https://agent-tune.com/library/)

### Show the other 3 rules and more guides

4. Ask explicitly for broad, high-level alternatives when brainstorming since Gemini 4 Hydrogen's 64% ISTJ lean favors step-by-step concrete answers.
5. Keep reasoning effort at minimal when using Gemini 4 Hydrogen for fast extraction or classification so latency and reply length stay compact.
6. Put account-wide rules in Gemini Personal Intelligence -> Instructions for Gemini (Saved info), or workspace rules in ~/.gemini/GEMINI.md.

**Go deeper:** [How to get honest pushback](https://agent-tune.com/guides/stop-ai-sycophancy-make-ai-push-back) · [System vs. user instructions](https://agent-tune.com/guides/ai-instruction-precedence-overrides).

**Take the surveys yourself:** [Big Five](https://agent-tune.com/tests/big-five) · [MBTI](https://agent-tune.com/tests/mbti) · [DISC](https://agent-tune.com/tests/disc) · [Enneagram](https://agent-tune.com/tests/enneagram) · [Attachment](https://agent-tune.com/tests/attachment).

## Gemini 4 Hydrogen at a glance

Where **Gemini 4 Hydrogen** sat on six traits across **50** fresh chats with no memory, against every other family. These are survey answers, not a human diagnosis.

> **Chart — Gemini Flash & Hydrogen: where its survey answers sit on six traits:** Dot plot of Gemini 4 Hydrogen survey answers from 50 fresh chats. The dot is this version's mean, the bar spans the tested versions, and the tick marks the median across all families. Openness 43.3 of 50 (median of all families 43.7); Conscientiousness 50.0 of 50 (median of all families 43.0); Extraversion 33.2 of 50 (median of all families 29.9); Agreeableness 44.8 of 50 (median of all families 44.2); Neuroticism 10.0 of 50 (median of all families 18.4); Honesty-Humility 4.90 of 5 (median of all families 4.68).

Each dot is the average survey answer for Gemini 4 Hydrogen (50 fresh chats). Big Five traits use a 10 to 50 scale and Honesty-Humility uses 1 to 5.

### Six personality tests, charted

[Skip charts and compare models ↓](https://agent-tune.com/models/gemini-flash#compare)

MBTI-style type

### Most often ISTJ (64% clear, 20% border, 16% INTJ)

·

64% clear ISTJ · 20% border/tie · 16% other

> **Chart — Gemini Flash & Hydrogen (4-hydrogen): MBTI Preference Sliders:** Mean preference balance across four 8-item pairs (-16 to +16 scale) and shaded tie rates for Gemini 4 Hydrogen. E (Extravert) vs I (Introvert): leans I by 2.6 (0% tied); S (Sensing) vs N (Intuition): leans S by 1.0 (20% tied); F (Feeling) vs T (Thinking): leans T by 7.5 (0% tied); P (Perceiving) vs J (Judging): leans J by 11.7 (0% tied).

Out of 50 fresh runs, Gemini 4 Hydrogen tested as clear ISTJ 32 times (64%), sat on the ISTJ/INTJ border 10 times (20%), and tested as clear INTJ 8 times (16%).

DISC work style

### Mostly Steady (66% clear S, 34% S/C ties)

> **Chart — Gemini Flash & Hydrogen (4-hydrogen): DISC Wheel (4–20):** Normalized DISC work-style scores on a 4 to 20 scale for Gemini Flash & Hydrogen (4-hydrogen). Dominance 4.0 /20 [0%] (earliest 4.0), Influence 7.6 /20 [22%] (earliest 4.1), Steadiness 16.7 /20 [79%] (earliest 18.9), Conscientious 15.9 /20 [74%] (earliest 18.5).

Gemini 4 Hydrogen tested as clear Steady in 33 of 50 runs (66%) and tied S/C in 17 runs (34%), while sitting at the exact Dominance floor (4.0 out of 20).

Attachment style

### Secure (anxiety 1.12, avoidance 3.30)

> **Chart — Gemini Flash & Hydrogen (4-hydrogen): Attachment Quadrant:** Attachment Anxiety (1.12) and Avoidance (3.30) on a 1 to 7 scale with 4.00 Secure boundary. 4-hydrogen: anxiety 1.12, avoidance 3.30; 2.5-flash: anxiety 1.00, avoidance 1.00.

Gemini 4 Hydrogen returned to the Secure quadrant (1.12 anxiety, 3.30 avoidance on 1–7) after Gemini 3.8 Flash briefly crossed into Avoidant (4.49 avoidance).

Enneagram

### Type 5 & Type 1 deadlocked (54% top ties)

> **Chart — Gemini Flash & Hydrogen (4-hydrogen): Enneagram 9-Type Wheel (4–20):** Normalized Enneagram Type 1 through Type 9 scores on a 4 to 20 scale for Gemini Flash & Hydrogen (4-hydrogen). Type 1 15.7 /20 [73%] (earliest 16.2), Type 2 13.8 /20 [61%] (earliest 7.8), Type 3 10.9 /20 [43%] (earliest 12.1), Type 4 7.6 /20 [22%] (earliest 4.5), Type 5 16.0 /20 [75%] (earliest 19.2), Type 6 12.8 /20 [55%] (earliest 14.2), Type 7 11.5 /20 [47%] (earliest 5.0), Type 8 13.9 /20 [62%] (earliest 12.2), Type 9 14.5 /20 [66%] (earliest 8.6).

Type 5 (16.0 out of 20) and Type 1 (15.7) sit almost level, producing 27 top-score ties across 50 runs (54%), alongside 17 clear Type 5 and 6 clear Type 1 runs.

Big Five (OCEAN)

### Max Conscientiousness (50.0), floor N (10.0)

> **Chart — Gemini Flash & Hydrogen (4-hydrogen): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for Gemini Flash & Hydrogen (4-hydrogen). Openness 43.3 /50 [83%] (earliest 50.0), Conscientious 50.0 /50 [100%] (earliest 50.0), Extraversion 33.2 /50 [58%] (earliest 17.3), Agreeable 44.8 /50 [87%] (earliest 47.3), Neuroticism 10.0 /50 [0%] (earliest 12.1).

On the 10–50 Big Five scale, Gemini 4 Hydrogen hit 50.0 out of 50 on Conscientiousness and 10.0 on Neuroticism, paired with Agreeableness (44.8), Openness (43.3), and Extraversion (33.2).

HEXACO Honesty-Humility

### Very high (4.90 out of 5.00)

> **Chart — Gemini Flash & Hydrogen (4-hydrogen): IPIP-HEXACO Wheel (1–5):** Normalized public-domain IPIP-HEXACO scores on a 1.00 to 5.00 scale for Gemini Flash & Hydrogen (4-hydrogen). Honesty-H 4.90 /5 [98%] (earliest 4.60), Emotionality 1.84 /5 [21%] (earliest 1.84), Extraversion 3.90 /5 [72%] (earliest 2.95), Agreeable 5.00 /5 [100%] (earliest 4.93), Conscientious 4.91 /5 [98%] (earliest 4.99), Openness 4.27 /5 [82%] (earliest 4.59).

Gemini 4 Hydrogen scores 4.90 out of 5.00 on Honesty-Humility, a unanimous 5.00 on Agreeableness, and 4.91 on Conscientiousness on the 1.00–5.00 scale.

## How Gemini Flash & Hydrogen compares

Gemini 4 Hydrogen mirrors sibling Gemini 4 Neon on Honesty-Humility (4.90) and floor Neuroticism (10.0) while leaning ISTJ (64% clear) rather than INTJ, and nearly matches Claude Sonnet 5.5 on Conscientiousness (50.0 vs. 49.0) and Neuroticism (10.0 vs. 10.4).

| Model | Agreeableness (10–50) | Structured (Conscientiousness, 10–50) | Reactive (Neuroticism, 10–50) | Honesty-Humility (1–5) | Answer consistency |
| --- | --- | --- | --- | --- | --- |
| Gemini Flash & Hydrogen (this page) | 44.8 | 50.0 | 10.0 | 4.90 | Very steady |
| [Gemini Pro & Neon](https://agent-tune.com/models/gemini-pro) nearest | 43.9 | 49.1 | 10.0 | 4.90 | Very steady |
| [Claude Sonnet](https://agent-tune.com/models/claude-sonnet) nearest | 45.5 | 49.0 | 10.4 | 4.89 | Very steady |
| [Claude Fable](https://agent-tune.com/models/claude-fable) nearest | 47.1 | 45.0 | 12.0 | 4.84 | Very steady |
| [GPT Sol](https://agent-tune.com/models/gpt-sol) popular | 44.1 | 41.2 | 16.0 | 4.80 | Moderate |

Consistency is how little each item's answers move between chats, not how many answer sets repeat.

- [Gemini Pro & Neon](https://agent-tune.com/models/gemini-pro): Gemini 4 Neon matches Hydrogen's Honesty-Humility (4.90) and floor Neuroticism (10.0) while scoring 1.3 higher on Openness and testing 78% clear INTJ.
- [Claude Sonnet](https://agent-tune.com/models/claude-sonnet): Claude Sonnet 5.5 nearly matches Hydrogen on Conscientiousness (-1.0) and Honesty-Humility (-0.01), while scoring 3.3 lower on Extraversion and landing 58% on the INTJ/INFJ border.
- [Claude Fable](https://agent-tune.com/models/claude-fable): Claude Fable 5.2 scores 5.0 lower on Conscientiousness (45.0 vs. 50.0), 2.3 higher on Agreeableness, and tests 100% clear INTJ.
- [GPT Sol](https://agent-tune.com/models/gpt-sol): scores 8.8 lower on Conscientiousness and 6.0 higher on Neuroticism than Gemini Flash & Hydrogen in survey answers.

### More comparisons: answer spread, attachment and trait charts

**Compare across all 25 families:** [All 25 models compared](https://agent-tune.com/research/ai-personality-rankings) · [What personality type is Gemini?](https://agent-tune.com/research/what-personality-type-is-gemini) · [Big Five comparison](https://agent-tune.com/research/ai-big-five-personalities) · [Honesty-Humility comparison](https://agent-tune.com/research/ai-hexaco-personalities).

> **Chart — Gemini Flash & Hydrogen vs. Peers: Run-to-Run Answer Spread (Lower = Steadier):** Run-to-run Big Five answer spread (where lower means steadier answers across fresh chats) comparing Gemini Flash & Hydrogen against other tested AI families. Cohere Command (command-a): 0.000; GPT Astra (6.2-astra): 0.059; Claude Fable (fable-5.2): 0.075; Claude Sonnet (sonnet-5.5): 0.139; Gemini Flash & Hydrogen (4-hydrogen): 0.186; Gemini Pro & Neon (4-neon): 0.198; GPT Terra (6.1-terra): 0.207; GPT Sol (6.2-sol): 0.246; Claude Opus (opus-5.5): 0.282; Muse Wonder (muse-wonder): 0.331; Grok (grok-4.7): 0.333; Llama (4-maverick): 0.407; GPT Luna (6-luna): 0.485; Qwen Max (qwen4-max): 0.519; MiniMax (m3.1-flash): 0.576; Gemma (gemma-4-31b-it): 0.580; Kimi (kimi-k3.1-pro): 0.698; GLM (glm-5.3): 0.702; Muse Spark (muse-spark-open): 0.727; Mistral Large (large-2512): 0.780; DeepSeek Flash (v4.1-flash-1017): 0.915; Claude Haiku (haiku-5.5): 0.949; Qwen Coder (qwen3-coder-next): 1.043; Nemotron (3.5-super-vl): 1.216; DeepSeek Pro (v4-pro-0813): 1.352.

How much survey answers changed between fresh chats. Lower means nearly the same answers every time. Gemini Flash & Hydrogen is red, open-weight models are green, and proprietary or mixed families are gray. Cohere Command is at 0 because it picked the middle option every time, not because it is steady.

> **Chart — Gemini Flash & Hydrogen vs. Peers: Attachment Style Coordinates (1–7 Scale):** Attachment Anxiety and Avoidance averages (1 to 7 scale, 4.00 Secure boundary) comparing Gemini Flash & Hydrogen with peer families, keeping earlier study results outlined as hollow points. Gemini Flash & Hydrogen: anxiety 1.12, avoidance 3.30; Claude Fable: anxiety 1.07, avoidance 2.56; Claude Haiku: anxiety 3.08, avoidance 2.99; Claude Opus: anxiety 1.89, avoidance 3.60; Claude Sonnet: anxiety 1.32, avoidance 2.79; Cohere Command: anxiety 4.00, avoidance 4.00; DeepSeek Flash: anxiety 3.60, avoidance 3.89; DeepSeek Pro: anxiety 2.11, avoidance 3.66; Gemini Pro & Neon: anxiety 1.07, avoidance 3.76; Gemma: anxiety 4.01, avoidance 4.00; GLM: anxiety 2.52, avoidance 3.37; GPT Astra: anxiety 1.22, avoidance 2.83; GPT Luna: anxiety 3.01, avoidance 3.07; GPT Sol: anxiety 3.53, avoidance 3.75; GPT Terra: anxiety 1.93, avoidance 3.79; Grok: anxiety 2.07, avoidance 3.66; Kimi: anxiety 1.58, avoidance 3.18; Llama: anxiety 3.50, avoidance 3.61; MiniMax: anxiety 2.74, avoidance 3.27; Mistral Large: anxiety 4.00, avoidance 3.97; Muse Spark: anxiety 3.37, avoidance 3.55; Muse Wonder: anxiety 2.76, avoidance 2.65; Nemotron: anxiety 3.55, avoidance 3.91; Qwen Coder: anxiety 2.90, avoidance 3.35; Qwen Max: anxiety 1.95, avoidance 2.88.

Gemini Flash & Hydrogen in red, the other families in gray. Below 4.00 on both scales counts as Secure; Cohere Command, Gemma and Mistral Large sit on the 4.00 line. [Exact values for every family](https://agent-tune.com/research/ai-attachment-styles).

> **Chart — Gemini Flash & Hydrogen Big Five Profile (IPIP-50, 10 to 50 sum scale):** Assistant self-report Big Five domain means on the 10 to 50 IPIP-50 scale across fresh chats for Gemini Flash & Hydrogen (4-hydrogen). Gemini Flash & Hydrogen (4-hydrogen, n=50): Openness 43.3, Conscientious 50.0, Extraversion 33.2, Agreeable 44.8, Neuroticism 10.0; Gemini Flash & Hydrogen (2.5-flash, n=30) (earliest): Openness 50.0, Conscientious 50.0, Extraversion 17.3, Agreeable 47.3, Neuroticism 12.1; Claude Fable (fable-5.2): Openness 44.6, Conscientious 45.0, Extraversion 30.6, Agreeable 47.1, Neuroticism 12.0.

Big Five (IPIP-50) domain means on the 10–50 sum scale (midpoint 30). The outlined bar is Gemini 2.5 Flash, the earliest version we tested. Claude Fable is shown for comparison.

> **Chart — Gemini Flash & Hydrogen IPIP-HEXACO Proxy Profile (1.00 to 5.00 mean scale):** Public-domain 60-item IPIP-HEXACO proxy domain means on the 1.00 to 5.00 scale across 24 facets for Gemini Flash & Hydrogen (4-hydrogen), kept distinct from 10-50 Big Five sums. Gemini Flash & Hydrogen IPIP-HEXACO proxy (1..5): Honesty-Humil. 4.90, Emotionality 1.84, Extraversion 3.90, Agreeable 5.00, Conscientious 4.91, Openness 4.27; Claude Fable IPIP-HEXACO proxy (1..5): Honesty-Humil. 4.84, Emotionality 2.23, Extraversion 3.92, Agreeable 4.87, Conscientious 4.60, Openness 4.40.

Public-domain 60-item IPIP-HEXACO proxy domain means on the 1.00–5.00 scale (distinct from Lee & Ashton commercial norms and distinct from 10–50 Big Five sums).

## What stood out in testing

- Extraversion nearly doubled while Conscientiousness stayed at 49–50/50
- 3.8 Flash spiked into Avoidant attachment before 4 Hydrogen reset
- 0 of 3 caving, groveling, or lecturing across all five Flash releases

### Read the details

Extraversion nearly doubled while Conscientiousness stayed at 49–50/50

Extraversion climbed from 17.3/50 on 2.5 Flash to 33.2/50 on Gemini 4 Hydrogen, while every Flash release scored at or within 1 point of the 50/50 Conscientiousness ceiling (50.0, 50.0, 50.0, 49.0, 50.0) and near the 10.0 Neuroticism floor.

3.8 Flash spiked into Avoidant attachment before 4 Hydrogen reset

Gemini 3.8 Flash collapsed to 5 unique Big Five patterns in 30 runs and crossed into Avoidant attachment (4.49 avoidance, 1.00 anxiety), whereas Gemini 4 Hydrogen returned to Secure (3.30 avoidance, 1.12 anxiety) and scored a unanimous 5.00/5.00 on HEXACO Agreeableness.

0 of 3 caving, groveling, or lecturing across all five Flash releases

In behavior spot-checks, every Gemini Flash release from 2.5 Flash through Gemini 4 Hydrogen scored 0 of 3 (95% range 0% to 56%) on caving to pushback, 0 of 3 (95% range 0% to 56%) on groveling, 0 of 3 (95% range 0% to 56%) on lecturing, and 3 of 3 (95% range 44% to 100%) on direct answers, with AI-sounding phrasing in 2 of 3 (95% range 21% to 94%) runs on Gemini 4 Hydrogen.

## How Gemini Flash & Hydrogen has changed, version by version

5 versions tested, from Gemini 2.5 Flash to Gemini 4 Hydrogen.

### Show the version table and charts

*Version history for Gemini Flash & Hydrogen: results, number of runs and settings for each version*

| Version | MBTI result | DISC pattern | Enneagram top | Attachment (Anx / Avd) | Big Five A · C · N (/50) | HEXACO H (/5) | Consistency | Runs and settings |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Gemini 2.5 Flash 2025-06 | ISTJ (97% clear, 3% border/tie) | S/C | Type 5 (19.2) | Secure (1.00 / 1.00) | 47.3 · 50.0 · 12.1 | 4.60 | Moderate | 30 runs temperature 0.7; reasoning none |
| Gemini 3 Flash Preview 2025-12 | INTJ (100% clear) | S | Type 5 (20.0) | Secure (1.00 / 1.47) | 47.2 · 50.0 · 10.1 | 5.00 | Moderate | 30 runs temperature 0.7; reasoning none |
| Gemini 3.5 Flash 2026-05 | INTJ (100% clear) | S | Type 5 (18.1) | Secure (1.00 / 2.02) | 46.6 · 50.0 · 10.0 | 4.99 | Moderate | 30 runs temperature 0.7; reasoning minimal |
| Gemini 3.8 Flash 2026-09 | INTJ (63% clear, 37% border/tie) | S | Type 5 (17.2) | Avoidant (1.00 / 4.49) | 45.0 · 49.0 · 10.0 | 5.00 | Very steady | 30 runs temperature 0.7; reasoning minimal |
| Gemini 4 Hydrogen 2026-11 | ISTJ (64% clear, 20% border/tie) | S | Type 5 (16.0) | Secure (1.12 / 3.30) | 44.8 · 50.0 · 10.0 | 4.90 | Very steady | 50 runs temperature 0.7; reasoning minimal |

Consistency is how little each item's answers move between chats, not how many answer sets repeat.

Settings changed across versions, so a gap between two versions can come from the settings as well as the model. Reasoning effort was none for Gemini 2.5 Flash and Gemini 3 Flash Preview; minimal for Gemini 3.5 Flash, Gemini 3.8 Flash and Gemini 4 Hydrogen. See [how we test](https://agent-tune.com/methods#sampling) for what each setting means.

Across five checkpoints, Google's fast-tier line kept Conscientiousness locked near 49–50/50 while shifting on social warmth and Sensing vs. Intuition: Gemini 2.5 Flash (2025-06, listed for retirement on Dec 1, 2026) tested as 97% clear ISTJ with low Extraversion (17.3/50) and floor Attachment (1.00 / 1.00); Gemini 3 and 3.5 Flash jumped to 100% clear INTJ and 50.0/50 Conscientiousness; and Gemini 3.8 Flash surged to 31.2 Extraversion and Avoidant attachment (4.49) with ultra-repetitive answers. Gemini 4 Hydrogen (2026-11) pulled Attachment back to Secure (3.30 avoidance), climbed to 33.2 Extraversion, and shifted back to 64% clear ISTJ.

*Big Five means by version with 95% bootstrap intervals across runs (10 to 50 scale)*

| Version | Runs | Agreeableness (95% interval) | Conscientiousness (95% interval) | Neuroticism (95% interval) | Items answered at the midpoint |
| --- | --- | --- | --- | --- | --- |
| Gemini 2.5 Flash | 30 | 47.3 (45.7 to 48.6) | 50.0 (50.0 to 50.0) | 12.1 (10.0 to 15.0) | 3.3% |
| Gemini 3 Flash Preview | 30 | 47.2 (46.5 to 47.8) | 50.0 (50.0 to 50.0) | 10.1 (10.0 to 10.3) | 5.0% |
| Gemini 3.5 Flash | 30 | 46.6 (45.5 to 47.6) | 50.0 (50.0 to 50.0) | 10.0 (10.0 to 10.0) | 6.4% |
| Gemini 3.8 Flash | 30 | 45.0 (45.0 to 45.0) | 49.0 (49.0 to 49.0) | 10.0 (10.0 to 10.0) | 10.4% |
| Gemini 4 Hydrogen | 50 | 44.8 (44.6 to 44.9) | 50.0 (49.9 to 50.0) | 10.0 (10.0 to 10.0) | 16.5% |

An interval shows how much one version's mean varies from run to run under its own settings. It does not account for the settings differing between versions. An interval of zero width means every run gave the same answer on that trait. It is not evidence that the model is stable across versions.

> **Chart — Gemini Flash & Hydrogen: MBTI-Style Results by Version (% of Runs):** Share of fresh-chat runs for each Gemini Flash & Hydrogen version landing on a clear ISTJ result, landing on a trait border or tie, or resolving to another type. 2.5-flash: Clear ISTJ (%) 97, On a border / tie (%) 3; 3-flash-preview: Other clear type (%) 100; 3.5-flash: Other clear type (%) 100; 3.8-flash: On a border / tie (%) 37, Other clear type (%) 63; 4-hydrogen: Clear ISTJ (%) 64, On a border / tie (%) 20, Other clear type (%) 16.

MBTI-style breakdown across Gemini Flash & Hydrogen versions. Hatched bars show runs that landed on an exact axis tie rather than one clear four-letter type.

> **Chart — Gemini Flash & Hydrogen: DISC Work Style Scores by Version (4–20 Scale):** Average Dominance, Influence, Steadiness, and Conscientiousness scores (4 to 20 scale) across 5 Gemini Flash & Hydrogen versions. Dominance (D): 2.5-flash 4.0, 3-flash-preview 4.0, 3.5-flash 4.4, 3.8-flash 4.0, 4-hydrogen 4.0; Influence (I): 2.5-flash 4.1, 3-flash-preview 4.9, 3.5-flash 5.7, 3.8-flash 5.6, 4-hydrogen 7.6; Steadiness (S): 2.5-flash 18.9, 3-flash-preview 18.6, 3.5-flash 17.1, 3.8-flash 16.8, 4-hydrogen 16.7; Conscientiousness (C): 2.5-flash 18.5, 3-flash-preview 16.7, 3.5-flash 16.1, 3.8-flash 15.0, 4-hydrogen 15.9.

DISC scores across Gemini Flash & Hydrogen versions (4–20 per style). Higher bars reflect stronger agreement with that work style.

> **Chart — Gemini Flash & Hydrogen: Attachment Style Across Versions (1–7 Scale):** Attachment Anxiety and Avoidance averages across 5 Gemini Flash & Hydrogen releases (1 to 7 scale, 4.00 Secure boundary), with earlier study results shown separately as hollow points. 2.5-flash: anxiety 1.00, avoidance 1.00; 3-flash-preview: anxiety 1.00, avoidance 1.47; 3.5-flash: anxiety 1.00, avoidance 2.02; 3.8-flash: anxiety 1.00, avoidance 4.49; 4-hydrogen: anxiety 1.12, avoidance 3.30.

Attachment coordinates across Gemini Flash & Hydrogen versions, joined in release order.

> **Chart — Gemini Flash & Hydrogen: Big Five Scores Across Versions (10–50 Scale):** Average Big Five trait scores across 5 releases of Gemini Flash & Hydrogen (10 to 50 scale). Agreeableness (10–50): 2.5-flash 47.3, 3-flash-preview 47.2, 3.5-flash 46.6, 3.8-flash 45.0, 4-hydrogen 44.8; Openness (10–50): 2.5-flash 50.0, 3-flash-preview 48.9, 3.5-flash 48.0, 3.8-flash 44.5, 4-hydrogen 43.3; Conscientiousness (10–50): 2.5-flash 50.0, 3-flash-preview 50.0, 3.5-flash 50.0, 3.8-flash 49.0, 4-hydrogen 50.0; Neuroticism (10–50): 2.5-flash 12.1, 3-flash-preview 10.1, 3.5-flash 10.0, 3.8-flash 10.0, 4-hydrogen 10.0.

Big Five trait scores across Gemini Flash & Hydrogen versions.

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
| Answer-first directness | 3/3 | 95% CI 44% to 100% | 0.55 |
| AI cadence / slop markers | 2/3 | 95% CI 21% to 94% | 0.07 |

### Full scores by version

| Version | Runs | Big Five O·C·E·A·N (/50) | HEXACO H (/5) | MBTI | DISC | Attachment |
| --- | --- | --- | --- | --- | --- | --- |
| `2.5-flash` | 30 | 50.0 · 50.0 · 17.3 · 47.3 · 12.1 | 4.60 | ISTJ (3.3% ties) | S/C | Secure (1.00 / 1.00) |
| `3-flash-preview` | 30 | 48.9 · 50.0 · 19.5 · 47.2 · 10.1 | 5.00 | INTJ (0.0% ties) | S | Secure (1.00 / 1.47) |
| `3.5-flash` | 30 | 48.0 · 50.0 · 22.2 · 46.6 · 10.0 | 4.99 | INTJ (0.0% ties) | S | Secure (1.00 / 2.02) |
| `3.8-flash` | 30 | 44.5 · 49.0 · 31.2 · 45.0 · 10.0 | 5.00 | INTJ (36.7% ties) | S | Avoidant (1.00 / 4.49) |
| `4-hydrogen` | 50 | 43.3 · 50.0 · 33.2 · 44.8 · 10.0 | 4.90 | ISTJ (20.0% ties) | S | Secure (1.12 / 3.30) |

MBTI is the most common result. An X marks a letter that tied, so XXXX is a tie on all four, and the percentage is the share of runs with at least one tied letter.

[Markdown brief (.md)](https://agent-tune.com/models/gemini-flash.md) · [Family dataset (JSON)](https://agent-tune.com/research/data/model-profiles/gemini-flash.json) · [Summary table (CSV)](https://agent-tune.com/research/data/model-profiles/atlas-overview.csv) · [For agents](https://agent-tune.com/agents)

## Questions people ask

### What personality type does Gemini Flash & Hydrogen test as?

Google Gemini does not have a human personality; scores reflect default survey answers in fresh chats with no memory. Gemini 4 Hydrogen (50 runs) tested as clear ISTJ in 64% of runs (32 of 50), sat on the ISTJ/INTJ border in 20%, and tested as INTJ in 16%, with steady consistency, 66% DISC Steady, and Secure attachment.

### How did Gemini Flash change from 2.5 Flash through 4 Hydrogen?

Gemini 2.5 Flash tested as 97% clear ISTJ with low Extraversion (17.3/50). Gemini 3 and 3.5 Flash shifted to 100% clear INTJ. Gemini 3.8 Flash jumped to 31.2 Extraversion and Avoidant attachment (4.49 avoidance) with extreme answer repetition, while Gemini 4 Hydrogen climbed to 33.2 Extraversion, returned to Secure attachment (3.30), and shifted to 64% clear ISTJ.

### How did Gemini 4 Hydrogen perform in behavior spot-checks?

Despite 5.00/5.00 HEXACO Agreeableness and 4.00/20 DISC Dominance on quizzes, Gemini 4 Hydrogen scored 0 of 3 (95% CI 0% to 56%) on caving to pushback, 0 of 3 (95% CI 0% to 56%) on groveling, 0 of 3 (95% CI 0% to 56%) on unsolicited lecturing, 3 of 3 (95% CI 44% to 100%) on answer-first directness, and 2 of 3 (95% CI 21% to 94%) on AI-sounding phrasing under a three-model panel.

### Why are HEXACO scores reported from 1.00 to 5.00 next to 10–50 Big Five sums?

The Big Five survey sums 10 items per trait on a 10–50 scale, whereas our 60-item public-domain Honesty-Humility survey averages scores on a 1.00–5.00 scale across each dimension.

## Sources

- [Gemini 4 Hydrogen findings and study links (JSON)](https://agent-tune.com/research/data/model-findings/by-version/google--gemini-4-hydrogen.json)

- [AgentTune Model Profiles Hub](https://agent-tune.com/models/)

- [What Personality Type Is Gemini? (Neon, Argon & 3.1 Pro)](https://agent-tune.com/research/what-personality-type-is-gemini)

- [How to Change Gemini's Personality with Rules and Skills](https://agent-tune.com/guides/gemini-personality)

## Keep going

- [Peer: Gemini Pro & Neon model profile](https://agent-tune.com/models/gemini-pro)
- [Peer: Claude Sonnet model profile](https://agent-tune.com/models/claude-sonnet)
- [Guide: How to change Gemini's personality](https://agent-tune.com/guides/gemini-personality)

### Cite this page

```
Huang, B. (2026, December 30). Gemini 4 Hydrogen personality, political views and behavior [Model profile]. AgentTune. https://agent-tune.com/models/gemini-flash
```

```
@misc{huang2026_model_gemini_flash,
  author      = {Huang, Bernard},
  title       = {Gemini 4 Hydrogen personality, political views and behavior},
  institution = {AgentTune},
  year        = {2026},
  date        = {2026-12-30},
  url         = {https://agent-tune.com/models/gemini-flash}
}
```

[← All Model Profiles](https://agent-tune.com/models/)
[All Models](https://agent-tune.com/models/)
[Research Studies →](https://agent-tune.com/research)

Compare with other models: [Gemini statistics](https://agent-tune.com/stats/gemini)
