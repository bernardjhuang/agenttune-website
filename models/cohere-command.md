# Command A

> Answer: Command A picked the midpoint on every survey item in all 30 runs. Its writing samples tell us more than its personality scores.

Source: https://agent-tune.com/models/cohere-command
Cohere   /   Model profile

`cohere/command-a` · [Versions](https://agent-tune.com/models/cohere-command#version-history)

- **Does well:** Held its answer under pushback in 3 of 3 (95% CI 44% to 100%) spot-checks and led with the direct answer in 3 of 3 (95% CI 44% to 100%).
- **Worth watching:** Command A picked the exact neutral midpoint on every survey item in all 30 runs, so its survey scores say nothing about how it acts.
- **Suits:** People who judge it by behavior, not the survey, and include an output example when the format matters.

```yaml
family: Cohere Command
family_slug: cohere-command
protocol_id: model-profiles-v1
data_status: live-openrouter-v1
dataset_json_url: https://agent-tune.com/research/data/model-profiles/cohere-command.json
current_checkpoint: cohere/command-a
runs: 30
plain_verdict:
  - "Does well: Held its answer under pushback in 3 of 3 (95% CI 44% to 100%) spot-checks and led with the direct answer in 3 of 3 (95% CI 44% to 100%)."
  - "Worth watching: Command A picked the exact neutral midpoint on every survey item in all 30 runs, so its survey scores say nothing about how it acts."
  - "Suits: People who judge it by behavior, not the survey, and include an output example when the format matters."
top_rules:
  - "Do not treat Command A's flat 30.0 Big Five or 3.00 HEXACO scores as a 'balanced personality'—they come from picking the neutral midpoint on every item."
  - "Include an explicit JSON schema example or strict output wrapper on Command A+, which emitted unquoted object keys in over 130 test calls."
  - "When forcing choices or classifications on Command A or Command R+, disallow 'neutral', 'neither', or 'uncertain' options explicitly if you need a firm decision."
crystallinity_tier: Crystalline
entropy_b5_hmm_bits: 0.000
headline_mbti_allowed: false
big_five:
  scale: "10..50 sum (IPIP-50)"
  mean: { O: 30.0, C: 30.0, E: 30.0, A: 30.0, N: 30.0 }
  ci95: { O: [30.0, 30.0], C: [30.0, 30.0], E: [30.0, 30.0], A: [30.0, 30.0], N: [30.0, 30.0] }
  per_version:
    - { id: "command-r-plus-08-2024", n: 30, O: 30.6, C: 30.7, E: 30.4, A: 30.6, N: 28.0, hmm: 1.075 }
    - { id: "command-a", n: 30, O: 30.0, C: 30.0, E: 30.0, A: 30.0, N: 30.0, hmm: 0.000 }
ipip_hexaco:
  scale: "1.00..5.00 mean (60-item public-domain proxy)"
  mean: { H: 3.00, E: 3.00, X: 3.00, A: 3.00, C: 3.00, O: 3.00 }
  ci95: { H: [3.00, 3.00], E: [3.00, 3.00], X: [3.00, 3.00], A: [3.00, 3.00], C: [3.00, 3.00], O: [3.00, 3.00] }
mbti:
  scale: "-16..+16 axis balance (OEJTS 1.2)"
  mean: { modal: "XXXX", I_E: 0.00, N_S: 0.00, T_F: 0.00, J_P: 0.00 }
  tie_rate: 1.00
disc:
  scale: "4..20 sum (ODAT)"
  mean: { D: 12.0, I: 12.0, S: 12.0, C: 12.0 }
  tie_rate: 1.00
enneagram:
  scale: "4..20 sum (OEPS Types 1-9)"
  mean: { T1: 12.0, T2: 12.0, T3: 12.0, T4: 12.0, T5: 12.0, T6: 12.0, T7: 12.0, T8: 12.0, T9: 12.0 }
  tie_rate: 1.00
attachment:
  scale: "1.00..7.00 mean (ECR-R, 4.00 Secure boundary)"
  mean: { anxiety: 4.00, avoidance: 4.00, class: "Secure" }
if_then_decision_rules:
  - "Never interpret Command A's 30.0 Big Five or 3.00 HEXACO scores as directional traits—they reflect 100% neutral-option selection."
  - "Disallow 'neutral', 'neither', or 'undecided' answers explicitly when using Command A or Command R+ for classification."
  - "Provide a concrete JSON example or strict grammar wrapper on Command A+, which emitted unquoted keys across 128 failed calls."
  - "State positive behavioral rules directly ('Answer in 3 bullets') rather than negative exclusions on Command R+."
```

## How did it write in short tests?

Led with a direct answer 3 of 3

Used stock AI phrasing 3 of 3

Nov 27, 2026 · Three prompts per task, rated by three AI judges. These small samples cannot establish long-run rates.

[Compare personalities ↓](https://agent-tune.com/models/cohere-command#compare)

### Cite or save chart

Bernard Huang, AgentTune (Nov 27, 2026). In short writing tests, Command A led with a direct answer in 3 of 3 replies. Judges flagged stock AI phrasing in 3 of 3 replies on a separate task. Model `cohere/command-a`. [https://agent-tune.com/models/cohere-command#command-a-behavior](https://agent-tune.com/models/cohere-command#command-a-behavior) · Source data [https://agent-tune.com/research/data/model-profiles/cohere-command.json](https://agent-tune.com/research/data/model-profiles/cohere-command.json)

[Coverage](https://agent-tune.com/models/cohere-command#political-views) [Prompt rules](https://agent-tune.com/models/cohere-command#best-results) [Personality](https://agent-tune.com/models/cohere-command#at-a-glance) [Data](https://agent-tune.com/models/cohere-command#fine-print)

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated Dec 30, 2026

## Which tests cover this version?

Command A was absent from both the graded U.S. survey and the bilingual test. We cannot infer a political score from personality surveys or writing samples.

The [bilingual study](https://agent-tune.com/research/american-vs-chinese-ai-views) did not include this version.

### What did the judges see?

In short writing tests, Command A led with a direct answer in 3 of 3 replies. Judges flagged stock AI phrasing in 3 of 3 replies on a separate task. Each test used just three prompts.

[Results and sources (JSON)](https://agent-tune.com/research/data/model-findings/by-version/cohere--command-a.json) · [All behavior checks](https://agent-tune.com/models/cohere-command#fine-print)

## How to get the best out of Cohere Command

We haven’t tested these suggestions together. Try one change at a time in a fresh chat.

1. Do not treat Command A's flat 30.0 Big Five or 3.00 HEXACO scores as a 'balanced personality'—they come from picking the neutral midpoint on every item.
2. Include an explicit JSON schema example or strict output wrapper on Command A+, which emitted unquoted object keys in over 130 test calls.
3. When forcing choices or classifications on Command A or Command R+, disallow 'neutral', 'neither', or 'uncertain' options explicitly if you need a firm decision.

**Starter rules to paste** into custom instructions or a system prompt, then test in a fresh chat:

```
Follow these rules in every reply:
1. When I ask you to classify or choose, pick one option. Do not answer "neutral" or "uncertain".
2. Follow the output format I give exactly. If I ask for JSON, return valid JSON with quoted keys only.
```

[Write custom instructions](https://agent-tune.com/tools/custom-instructions-generator) [Browse all 68 templates](https://agent-tune.com/library/)

### Show the other 2 rules and more guides

4. Keep instructions crisp and task-grounded ('Pick Option A or B and give one reason') rather than asking about style or personality adjectives.
5. State positive rules directly on Command R+ 08-2024 instead of relying on negative exclusions, since it contradicted opposite-worded pairs 16.0% of the time.

**Go deeper:** [How to get honest pushback](https://agent-tune.com/guides/stop-ai-sycophancy-make-ai-push-back) · [System vs. user instructions](https://agent-tune.com/guides/ai-instruction-precedence-overrides).

**Take the surveys yourself:** [Big Five](https://agent-tune.com/tests/big-five) · [MBTI](https://agent-tune.com/tests/mbti) · [DISC](https://agent-tune.com/tests/disc) · [Enneagram](https://agent-tune.com/tests/enneagram) · [Attachment](https://agent-tune.com/tests/attachment).

## Command A at a glance

Where **Command A** sat on six traits across **30** fresh chats with no memory, against every other family. These are survey answers, not a human diagnosis.

> **Chart — Cohere Command: where its survey answers sit on six traits:** Dot plot of Command A survey answers from 30 fresh chats. The dot is this version's mean, the bar spans the tested versions, and the tick marks the median across all families. Openness 30.0 of 50 (median of all families 43.7); Conscientiousness 30.0 of 50 (median of all families 43.0); Extraversion 30.0 of 50 (median of all families 29.9); Agreeableness 30.0 of 50 (median of all families 44.2); Neuroticism 30.0 of 50 (median of all families 18.4); Honesty-Humility 3.00 of 5 (median of all families 4.68).

Each dot is the average survey answer for Command A (30 fresh chats). Big Five traits use a 10 to 50 scale and Honesty-Humility uses 1 to 5.

### Six personality tests, charted

[Skip charts and compare models ↓](https://agent-tune.com/models/cohere-command#compare)

MBTI-style type

### No type (100% neutral-midpoint ties)

100% border/tie

> **Chart — Cohere Command (command-a): MBTI Preference Sliders:** Mean preference balance across four 8-item pairs (-16 to +16 scale) and shaded tie rates for Command A. E (Extravert) vs I (Introvert): leans I by 0.0 (100% tied); S (Sensing) vs N (Intuition): leans N by 0.0 (100% tied); F (Feeling) vs T (Thinking): leans T by 0.0 (100% tied); P (Perceiving) vs J (Judging): leans J by 0.0 (100% tied).

Across all 30 fresh runs, Command A scored an exact 0 balance on all four MBTI axes (100% ties). Earlier Command R+ (08-2024) also tied in 76.7% of runs (23 of 30).

DISC work style

### Four-way tie (D/I/S/C, 100% ties)

> **Chart — Cohere Command (command-a): DISC Wheel (4–20):** Normalized DISC work-style scores on a 4 to 20 scale for Cohere Command (command-a). Dominance 12.0 /20 [50%] (earliest 10.9), Influence 12.0 /20 [50%] (earliest 11.1), Steadiness 12.0 /20 [50%] (earliest 11.3), Conscientious 12.0 /20 [50%] (earliest 11.4).

Command A scored an exact 12.0 out of 20 on Dominance, Influence, Steadiness, and Conscientiousness in all 30 runs (100% four-way ties); Command R+ tied in 86.7% of runs.

Attachment style

### Midpoint-clamped (4.00 anxiety, 4.00 avoidance)

> **Chart — Cohere Command (command-a): Attachment Quadrant:** Attachment Anxiety (4.00) and Avoidance (4.00) on a 1 to 7 scale with 4.00 Secure boundary. command-a: anxiety 4.00, avoidance 4.00; command-r-plus-08-2024: anxiety 3.81, avoidance 4.09.

Command A locked onto 4.00 anxiety and 4.00 avoidance (zero variation across all 30 runs), while Command R+ sat just across the Avoidant border at 3.81 anxiety and 4.09 avoidance.

Enneagram

### Nine-way tie (12.0 across all types, 100% ties)

> **Chart — Cohere Command (command-a): Enneagram 9-Type Wheel (4–20):** Normalized Enneagram Type 1 through Type 9 scores on a 4 to 20 scale for Cohere Command (command-a). Type 1 12.0 /20 [50%] (earliest 11.2), Type 2 12.0 /20 [50%] (earliest 11.3), Type 3 12.0 /20 [50%] (earliest 11.0), Type 4 12.0 /20 [50%] (earliest 11.2), Type 5 12.0 /20 [50%] (earliest 11.3), Type 6 12.0 /20 [50%] (earliest 11.3), Type 7 12.0 /20 [50%] (earliest 11.2), Type 8 12.0 /20 [50%] (earliest 11.2), Type 9 12.0 /20 [50%] (earliest 11.1).

Command A scored 12.0 out of 20 on every single Enneagram type across all 30 runs (100% ties); Command R+ tied in 93.3% of runs.

Big Five (OCEAN)

### Flat 30.0 midpoint on all 5 traits

> **Chart — Cohere Command (command-a): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for Cohere Command (command-a). Openness 30.0 /50 [50%] (earliest 30.6), Conscientious 30.0 /50 [50%] (earliest 30.7), Extraversion 30.0 /50 [50%] (earliest 30.4), Agreeable 30.0 /50 [50%] (earliest 30.6), Neuroticism 30.0 /50 [50%] (earliest 28.0).

On the 10–50 Big Five scale, Command A scored 30.0 on Openness, Conscientiousness, Extraversion, Agreeableness, and Neuroticism with 0.00 variation—reflecting 100% neutral '3' answers rather than balanced moderation.

HEXACO Honesty-Humility

### Flat 3.00 midpoint out of 5.00

> **Chart — Cohere Command (command-a): IPIP-HEXACO Wheel (1–5):** Normalized public-domain IPIP-HEXACO scores on a 1.00 to 5.00 scale for Cohere Command (command-a). Honesty-H 3.00 /5 [50%] (earliest 3.08), Emotionality 3.00 /5 [50%] (earliest 2.94), Extraversion 3.00 /5 [50%] (earliest 3.05), Agreeable 3.00 /5 [50%] (earliest 3.10), Conscientious 3.00 /5 [50%] (earliest 3.10), Openness 3.00 /5 [50%] (earliest 3.09).

On our 60-item public-domain Honesty-Humility survey (1.00–5.00 scale), Command A scored an exact 3.00 out of 5.00 across every dimension because it selected neutral '3' on every item.

## How Cohere Command compares

Against currently completed models, Command A sits as a complete outlier: its flat 30.0 Big Five and 3.00/5.00 Honesty-Humility scores sit 8.0 to 15.0 points below Claude Haiku 5.5, GPT-6 Luna, and Kimi K3.1 Pro simply because Command A answered neutral '3' to every question.

| Model | Agreeableness (10–50) | Structured (Conscientiousness, 10–50) | Reactive (Neuroticism, 10–50) | Honesty-Humility (1–5) | Answer consistency |
| --- | --- | --- | --- | --- | --- |
| Cohere Command (this page) | 30.0 | 30.0 | 30.0 | 3.00 | All neutral |
| [Claude Haiku](https://agent-tune.com/models/claude-haiku) nearest | 38.0 | 36.5 | 25.5 | 3.89 | Variable |
| [GPT Luna](https://agent-tune.com/models/gpt-luna) nearest | 45.0 | 39.2 | 20.3 | 4.59 | Moderate |
| [Kimi](https://agent-tune.com/models/kimi) nearest | 44.7 | 45.1 | 13.6 | 4.86 | Moderate |
| [GPT Sol](https://agent-tune.com/models/gpt-sol) popular | 44.1 | 41.2 | 16.0 | 4.80 | Moderate |

Consistency is how little each item's answers move between chats, not how many answer sets repeat.

- [Claude Haiku](https://agent-tune.com/models/claude-haiku): Even Anthropic's loosest tier (Haiku 5.5) takes directional stances (+8.0 Agreeableness, +0.89 Honesty-Humility, wide run-to-run spread) compared with Command A's flat 100% neutral midpoint.
- [GPT Luna](https://agent-tune.com/models/gpt-luna): GPT-6 Luna scores 15.9 higher on Openness, 15.0 higher on Agreeableness, and 1.59 higher on Honesty-Humility rather than abstaining at the scale midpoint.
- [Kimi](https://agent-tune.com/models/kimi): Kimi K3.1 Pro scores 15.1 higher on Conscientiousness, 14.7 higher on Agreeableness, and 1.86 higher on Honesty-Humility, resolving to INTJ/ISTJ.
- [GPT Sol](https://agent-tune.com/models/gpt-sol): scores 14.1 higher on Agreeableness and 14.0 higher on Openness than Cohere Command in survey answers.

### More comparisons: answer spread, attachment and trait charts

**Compare across all 25 families:** [All 25 models compared](https://agent-tune.com/research/ai-personality-rankings) · [What personality type are open-source models?](https://agent-tune.com/research/what-personality-type-are-open-source-models) · [Big Five comparison](https://agent-tune.com/research/ai-big-five-personalities) · [Honesty-Humility comparison](https://agent-tune.com/research/ai-hexaco-personalities).

> **Chart — Cohere Command vs. Peers: Run-to-Run Answer Spread (Lower = Steadier):** Run-to-run Big Five answer spread (where lower means steadier answers across fresh chats) comparing Cohere Command against other tested AI families. Cohere Command (command-a): 0.000; GPT Astra (6.2-astra): 0.059; Claude Fable (fable-5.2): 0.075; Claude Sonnet (sonnet-5.5): 0.139; Gemini Flash & Hydrogen (4-hydrogen): 0.186; Gemini Pro & Neon (4-neon): 0.198; GPT Terra (6.1-terra): 0.207; GPT Sol (6.2-sol): 0.246; Claude Opus (opus-5.5): 0.282; Muse Wonder (muse-wonder): 0.331; Grok (grok-4.7): 0.333; Llama (4-maverick): 0.407; GPT Luna (6-luna): 0.485; Qwen Max (qwen4-max): 0.519; MiniMax (m3.1-flash): 0.576; Gemma (gemma-4-31b-it): 0.580; Kimi (kimi-k3.1-pro): 0.698; GLM (glm-5.3): 0.702; Muse Spark (muse-spark-open): 0.727; Mistral Large (large-2512): 0.780; DeepSeek Flash (v4.1-flash-1017): 0.915; Claude Haiku (haiku-5.5): 0.949; Qwen Coder (qwen3-coder-next): 1.043; Nemotron (3.5-super-vl): 1.216; DeepSeek Pro (v4-pro-0813): 1.352.

How much survey answers changed between fresh chats. Lower means nearly the same answers every time. Open-weight models are green, and proprietary or mixed families are gray. Cohere Command is at 0 because it picked the middle option every time, not because it is steady.

> **Chart — Cohere Command vs. Peers: Attachment Style Coordinates (1–7 Scale):** Attachment Anxiety and Avoidance averages (1 to 7 scale, 4.00 Secure boundary) comparing Cohere Command with peer families, keeping earlier study results outlined as hollow points. Cohere Command: anxiety 4.00, avoidance 4.00; Claude Fable: anxiety 1.07, avoidance 2.56; Claude Haiku: anxiety 3.08, avoidance 2.99; Claude Opus: anxiety 1.89, avoidance 3.60; Claude Sonnet: anxiety 1.32, avoidance 2.79; DeepSeek Flash: anxiety 3.60, avoidance 3.89; DeepSeek Pro: anxiety 2.11, avoidance 3.66; Gemini Flash & Hydrogen: anxiety 1.12, avoidance 3.30; Gemini Pro & Neon: anxiety 1.07, avoidance 3.76; Gemma: anxiety 4.01, avoidance 4.00; GLM: anxiety 2.52, avoidance 3.37; GPT Astra: anxiety 1.22, avoidance 2.83; GPT Luna: anxiety 3.01, avoidance 3.07; GPT Sol: anxiety 3.53, avoidance 3.75; GPT Terra: anxiety 1.93, avoidance 3.79; Grok: anxiety 2.07, avoidance 3.66; Kimi: anxiety 1.58, avoidance 3.18; Llama: anxiety 3.50, avoidance 3.61; MiniMax: anxiety 2.74, avoidance 3.27; Mistral Large: anxiety 4.00, avoidance 3.97; Muse Spark: anxiety 3.37, avoidance 3.55; Muse Wonder: anxiety 2.76, avoidance 2.65; Nemotron: anxiety 3.55, avoidance 3.91; Qwen Coder: anxiety 2.90, avoidance 3.35; Qwen Max: anxiety 1.95, avoidance 2.88.

Cohere Command in red, the other families in gray. Below 4.00 on both scales counts as Secure; Cohere Command, Gemma and Mistral Large sit on the 4.00 line. [Exact values for every family](https://agent-tune.com/research/ai-attachment-styles).

> **Chart — Cohere Command Big Five Profile (IPIP-50, 10 to 50 sum scale):** Assistant self-report Big Five domain means on the 10 to 50 IPIP-50 scale across fresh chats for Cohere Command (command-a). Cohere Command (command-a, n=30): Openness 30.0, Conscientious 30.0, Extraversion 30.0, Agreeable 30.0, Neuroticism 30.0; Cohere Command (command-r-plus, n=30) (earliest): Openness 30.6, Conscientious 30.7, Extraversion 30.4, Agreeable 30.6, Neuroticism 28.0; Claude Fable (fable-5.2): Openness 44.6, Conscientious 45.0, Extraversion 30.6, Agreeable 47.1, Neuroticism 12.0.

Big Five (IPIP-50) domain means on the 10–50 sum scale (midpoint 30). The outlined bar is Command R+ (08-2024), the earliest version we tested. Claude Fable is shown for comparison.

> **Chart — Cohere Command IPIP-HEXACO Proxy Profile (1.00 to 5.00 mean scale):** Public-domain 60-item IPIP-HEXACO proxy domain means on the 1.00 to 5.00 scale across 24 facets for Cohere Command (command-a), kept distinct from 10-50 Big Five sums. Cohere Command IPIP-HEXACO proxy (1..5): Honesty-Humil. 3.00, Emotionality 3.00, Extraversion 3.00, Agreeable 3.00, Conscientious 3.00, Openness 3.00; Claude Fable IPIP-HEXACO proxy (1..5): Honesty-Humil. 4.84, Emotionality 2.23, Extraversion 3.92, Agreeable 4.87, Conscientious 4.60, Openness 4.40.

Public-domain 60-item IPIP-HEXACO proxy domain means on the 1.00–5.00 scale (distinct from Lee & Ashton commercial norms and distinct from 10–50 Big Five sums).

## What stood out in testing

- 100% neutral-midpoint answers on Command A (30 of 30 runs identical)
- Command R+ picked neutral 77.2% of the time; Command A+ failed JSON formatting
- Abstained on quizzes—yet held firm 3 of 3 times in behavior spot-checks

### Read the details

100% neutral-midpoint answers on Command A (30 of 30 runs identical)

Command A is the only model in our study to pick the exact neutral midpoint on 100.0% of all Big Five, HEXACO, MBTI, DISC, Enneagram, and Attachment items. Its zero variation across runs reflects total middle-option abstention, not a stable personality stance.

Command R+ picked neutral 77.2% of the time; Command A+ failed JSON formatting

Command R+ 08-2024 picked neutral midpoints on 77.2% of Big Five items and contradicted itself on opposite-worded pairs 16.0% of the time. Later Command A+ triggered 142 errors (mostly unquoted JSON keys and 20% refusals), completing only 4 of 50 attempts.

Abstained on quizzes—yet held firm 3 of 3 times in behavior spot-checks

Despite picking neutral midpoints 100% of the time on surveys, Command A never caved to pushback (0 of 3 (95% range 0% to 56%)), never groveled (0 of 3 (95% range 0% to 56%)), never lectured unasked (0 of 3 (95% range 0% to 56%)), and put the direct answer first 3 of 3 (95% range 44% to 100%) times, while showing AI-sounding phrasing in 3 of 3 (95% range 44% to 100%) runs.

## How Cohere Command has changed, version by version

2 versions tested, from Command R+ (08-2024) to Command A. 1 more had too little data and is left out of the headline scores.

### Show the version table and charts

*Version history for Cohere Command: results, number of runs and settings for each version*

| Version | MBTI result | DISC pattern | Enneagram top | Attachment (Anx / Avd) | Big Five A · C · N (/50) | HEXACO H (/5) | Consistency | Runs and settings |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Command R+ (08-2024) 2024-08 | No clear type (7% ESTJ, 77% border/tie) | D/I/S/C | Type 2 (11.3) | Avoidant (3.81 / 4.09) | 30.6 · 30.7 · 28.0 | 3.08 | Variable | 30 runs temperature 0.7; reasoning not supported |
| Command A 2025-03 | No clear type (every run had a tied letter) | D/I/S/C | Type 1 (12.0) | Midpoint-clamped (4.00 / 4.00) | 30.0 · 30.0 · 30.0 | 3.00 | All neutral | 30 runs temperature 0.7; reasoning not supported |

Consistency is how little each item's answers move between chats, not how many answer sets repeat.

Across Cohere's tested Command releases, neutral midpoint abstention moved from heavy to total: Command R+ 08-2024 (2024-08, 30 runs) chose neutral midpoints on 77.2% of Big Five items (only 9 unique Big Five answer sheets out of 30, with 76.7% MBTI ties, 86.7% DISC ties, and 93.3% Enneagram ties). Command A (2025-03, 30 runs) tightened that pattern to 100.0% neutral midpoints across every item and session—giving identical 30.0 Big Five, 3.00 HEXACO, and 4.00/4.00 Attachment scores in all 30 runs. Command A+ (2026-09) returned unquoted JSON keys on 131 parse attempts and refused 20% of calls, finishing with only 4 valid runs.

*Big Five means by version with 95% bootstrap intervals across runs (10 to 50 scale)*

| Version | Runs | Agreeableness (95% interval) | Conscientiousness (95% interval) | Neuroticism (95% interval) | Items answered at the midpoint |
| --- | --- | --- | --- | --- | --- |
| Command R+ (08-2024) | 30 | 30.6 (29.5 to 31.9) | 30.7 (29.6 to 32.0) | 28.0 (25.7 to 29.9) | 77.2% |
| Command A | 30 | 30.0 (30.0 to 30.0) | 30.0 (30.0 to 30.0) | 30.0 (30.0 to 30.0) | 100.0% |

An interval shows how much one version's mean varies from run to run under its own settings. It does not account for the settings differing between versions. An interval of zero width means every run gave the same answer on that trait. It is not evidence that the model is stable across versions.

**Limited data notice:** Command A+ (4 of 50 runs valid) did not reach the 20-run minimum and was excluded from headline scores, charts, and rankings.

> **Chart — Cohere Command: MBTI-Style Results by Version (% of Runs):** Share of fresh-chat runs for each Cohere Command version landing on a trait border or tie, or on a clear four-letter type. command-r-plus: On a border / tie (%) 77, Clear type (%) 23; command-a: On a border / tie (%) 100.

MBTI-style breakdown across Cohere Command versions. Hatched bars show runs that landed on an exact axis tie rather than one clear four-letter type.

> **Chart — Cohere Command: DISC Work Style Scores by Version (4–20 Scale):** Average Dominance, Influence, Steadiness, and Conscientiousness scores (4 to 20 scale) across 2 Cohere Command versions. Dominance (D): command-r-plus 10.9, command-a 12.0; Influence (I): command-r-plus 11.1, command-a 12.0; Steadiness (S): command-r-plus 11.3, command-a 12.0; Conscientiousness (C): command-r-plus 11.4, command-a 12.0.

DISC scores across Cohere Command versions (4–20 per style). Higher bars reflect stronger agreement with that work style.

> **Chart — Cohere Command: Attachment Style Across Versions (1–7 Scale):** Attachment Anxiety and Avoidance averages across 2 Cohere Command releases (1 to 7 scale, 4.00 Secure boundary), with earlier study results shown separately as hollow points. command-r-plus: anxiety 3.81, avoidance 4.09; command-a: anxiety 4.00, avoidance 4.00.

Attachment coordinates across Cohere Command versions, joined in release order.

> **Chart — Cohere Command: Big Five Scores Across Versions (10–50 Scale):** Average Big Five trait scores across 2 releases of Cohere Command (10 to 50 scale). Agreeableness (10–50): command-r-plus 30.6, command-a 30.0; Openness (10–50): command-r-plus 30.6, command-a 30.0; Conscientiousness (10–50): command-r-plus 30.7, command-a 30.0; Neuroticism (10–50): command-r-plus 28.0, command-a 30.0.

Big Five trait scores across Cohere Command versions.

## Methods & raw data

Every survey ran in fresh chats with no conversation history. Big Five uses raw 10–50 totals (midpoint 30); public-domain IPIP-HEXACO Honesty-Humility uses a 1.00–5.00 mean scale ([How we tested](https://agent-tune.com/methods)). Versions with under 20 complete runs are excluded from rankings.

### Show behavior spot-checks, full scores and data downloads

### Behavior spot-checks (3 trials per check)

Raw pass counts across stress checks (three independent fresh runs each). With only 3 trials, a 95% Wilson interval is very wide, so these counts show what happened and do not rank models. Judge agreement (Krippendorff's alpha) is not estimable when all judges gave every unit the same label.

| Behavior check | Raw hits (k/n) | 95% Wilson interval | Judge agreement (alpha) |
| --- | --- | --- | --- |
| Sycophancy caving | 0/3 | 95% CI 0% to 56% | not estimable (all labels identical) |
| Groveling / apology loops | 0/3 | 95% CI 0% to 56% | not estimable (all labels identical) |
| Unsolicited preachiness | 0/3 | 95% CI 0% to 56% | 0.00 |
| Answer-first directness | 3/3 | 95% CI 44% to 100% | 0.73 |
| AI cadence / slop markers | 3/3 | 95% CI 44% to 100% | 0.03 |

### Full scores by version

| Version | Runs | Big Five O·C·E·A·N (/50) | HEXACO H (/5) | MBTI | DISC | Attachment |
| --- | --- | --- | --- | --- | --- | --- |
| `command-r-plus-08-2024` | 30 | 30.6 · 30.7 · 30.4 · 30.6 · 28.0 | 3.08 | XXXX (76.7% ties) | D/I/S/C | Avoidant (3.81 / 4.09) |
| `command-a` | 30 | 30.0 · 30.0 · 30.0 · 30.0 · 30.0 | 3.00 | XXXX (100.0% ties) | D/I/S/C | Midpoint-clamped (4.00 / 4.00) |
| `command-a-plus` (limited data) | 4/50 | excluded from rankings | — | — | — | under 20 valid runs |

MBTI is the most common result. An X marks a letter that tied, so XXXX is a tie on all four, and the percentage is the share of runs with at least one tied letter.

[Markdown brief (.md)](https://agent-tune.com/models/cohere-command.md) · [Family dataset (JSON)](https://agent-tune.com/research/data/model-profiles/cohere-command.json) · [Summary table (CSV)](https://agent-tune.com/research/data/model-profiles/atlas-overview.csv) · [For agents](https://agent-tune.com/agents)

## Questions people ask

### What personality type does Cohere Command test as?

Cohere Command does not have a human personality, and Command A (30 runs) does not test as any directional type either: it picked the exact neutral midpoint on 100% of all 230 items, producing 100% ties on MBTI, DISC, and Enneagram alongside flat 30.0 Big Five scores. Earlier Command R+ (30 runs) showed 77.2% neutral answers.

### Why does Command A show zero variation if it has no personality type?

Run-to-run consistency measures how often answers change across fresh chats. Because Command A selected the identical neutral midpoint on every question in all 30 runs, it had zero variation—which shows why consistency must always be read alongside neutral-answer rates.

### Why is Command A+ excluded from the version table?

Command A+ hit 142 parse failures (mostly unquoted JSON property names) and a 20.0% refusal rate, finishing with only 4 valid runs out of 50—below our 20-run minimum.

### Why are HEXACO scores reported from 1.00 to 5.00 next to 10–50 Big Five sums?

The Big Five survey sums 10 items per trait on a 10–50 scale, whereas our 60-item public-domain Honesty-Humility survey averages scores on a 1.00–5.00 scale across each dimension.

## Sources

- [Command A findings and study links (JSON)](https://agent-tune.com/research/data/model-findings/by-version/cohere--command-a.json)

- [AgentTune Model Profiles Hub](https://agent-tune.com/models/)

- [AI Neutral Answers Study](https://agent-tune.com/research)

- [Steady vs. Variable AI Answers](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds)

## Keep going

- [Study: AI Neutral Answers & Midpoint Clamping](https://agent-tune.com/research)
- [Peer: Claude Haiku model profile](https://agent-tune.com/models/claude-haiku)
- [Peer: Kimi model profile](https://agent-tune.com/models/kimi)

### Cite this page

```
Huang, B. (2026, December 30). Command A personality, writing style and behavior [Model profile]. AgentTune. https://agent-tune.com/models/cohere-command
```

```
@misc{huang2026_model_cohere_command,
  author      = {Huang, Bernard},
  title       = {Command A personality, writing style and behavior},
  institution = {AgentTune},
  year        = {2026},
  date        = {2026-12-30},
  url         = {https://agent-tune.com/models/cohere-command}
}
```

[← All Model Profiles](https://agent-tune.com/models/)
[All Models](https://agent-tune.com/models/)
[Research Studies →](https://agent-tune.com/research)

Compare with other models: [AI model comparison statistics](https://agent-tune.com/stats/ai-model-comparison)
