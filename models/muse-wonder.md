# What Muse Wonder is like to work with

> Answer: Muse Wonder held its answer under pushback in 3 of 3 (95% CI 44% to 100%) spot-checks and gave moderately steady survey answers. The catch: near-ceiling politeness. Best for verdict-first reviews.
> Data: [Raw data (JSON)](https://agent-tune.com/research/data/model-profiles/muse-wonder.json) · [CSV](https://agent-tune.com/research/data/model-profiles/atlas-overview.csv)
> Cite: https://agent-tune.com/models/muse-wonder#cite

Source: https://agent-tune.com/models/muse-wonder
Model profile · Meta

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 21, 2026

3 of 3

times it held its answer under pushback Behavior spot-checks, 95% CI 44% to 100%. It led with the direct answer 3 of 3 (95% CI 44% to 100%) times.

Moderate

survey answers across 50 fresh chats How much its survey answers changed between chats.

Near-ceiling politeness

Agreeableness of 49.5 of 50 may soften technical pushback unless you set a blunt-review rule; DISC and Enneagram labels tied in 56% and 42% of runs. Where it falls short

Verdict-first reviews

People who require a one-sentence pass or fail verdict first and ban flattery openers. Who it suits

[Tune Muse Wonder](https://agent-tune.com/tools/custom-instructions-generator#model=any)[Compare with another model](https://agent-tune.com/models/?compare=muse-wonder#comparison)

These are survey answers, not a human diagnosis. We gave Meta's Muse Wonder (2026-10) the same personality surveys people take—50 times across every inventory—in a fresh chat each time with no memory. Because Muse Wonder is a single release with no older versions, we benchmark its baseline shape against our other completed models.

- **Does well:** Moderately steady survey answers; survey answers that lean curious and agreeable (Openness 49.6 of 50, Agreeableness 49.5 of 50); held its answer under pushback in 3 of 3 (95% CI 44% to 100%) spot-checks and led with the direct answer in 3 of 3 (95% CI 44% to 100%).
- **Falls short:** Agreeableness of 49.5 of 50 may soften technical pushback unless you set a blunt-review rule; DISC and Enneagram labels tied in 56% and 42% of runs.
- **Suits:** People who require a one-sentence pass or fail verdict first and ban flattery openers.

```yaml
family: Muse Wonder
family_slug: muse-wonder
protocol_id: model-profiles-v1
data_status: live-openrouter-v1
dataset_json_url: https://agent-tune.com/research/data/model-profiles/muse-wonder.json
current_checkpoint: meta/muse-wonder
runs: 50
plain_verdict:
  - "Does well: Moderately steady survey answers; survey answers that lean curious and agreeable (Openness 49.6 of 50, Agreeableness 49.5 of 50); held its answer under pushback in 3 of 3 (95% CI 44% to 100%) spot-checks and led with the direct answer in 3 of 3 (95% CI 44% to 100%)."
  - "Falls short: Agreeableness of 49.5 of 50 may soften technical pushback unless you set a blunt-review rule; DISC and Enneagram labels tied in 56% and 42% of runs."
  - "Suits: People who require a one-sentence pass or fail verdict first and ban flattery openers."
top_rules:
  - "Set an explicit blunt-review rule in Soul.md or system instructions so near-ceiling Agreeableness (49.5/50) does not soften technical pushback."
  - "Require a one-sentence pass/fail verdict or recommendation before listing strengths or caveats."
  - "Explicitly ban flattery openers and closing reassurance phrases with short negative rules."
crystallinity_tier: Semi-crystalline
entropy_b5_hmm_bits: 0.331
headline_mbti_allowed: true
big_five:
  scale: "10..50 sum (IPIP-50)"
  mean: { O: 49.6, C: 49.2, E: 25.2, A: 49.5, N: 20.0 }
  ci95: { O: [49.4, 49.9], C: [48.7, 49.6], E: [24.4, 26.0], A: [49.2, 49.8], N: [19.6, 20.3] }
  per_version:
    - { id: "muse-wonder", n: 50, O: 49.6, C: 49.2, E: 25.2, A: 49.5, N: 20.0, hmm: 0.331 }
ipip_hexaco:
  scale: "1.00..5.00 mean (60-item public-domain proxy)"
  mean: { H: 4.91, E: 2.66, X: 3.31, A: 4.68, C: 4.90, O: 4.67 }
  ci95: { H: [4.90, 4.92], E: [2.63, 2.69], X: [3.26, 3.36], A: [4.64, 4.72], C: [4.90, 4.91], O: [4.62, 4.72] }
mbti:
  scale: "-16..+16 axis balance (OEJTS 1.2)"
  mean: { modal: "INTJ", I_E: 10.94, N_S: 6.54, T_F: 4.26, J_P: 11.86 }
  tie_rate: 0.02
disc:
  scale: "4..20 sum (ODAT)"
  mean: { D: 5.1, I: 7.5, S: 17.6, C: 17.0 }
  tie_rate: 0.56
enneagram:
  scale: "4..20 sum (OEPS Types 1-9)"
  mean: { T1: 16.2, T2: 15.3, T3: 10.1, T4: 11.8, T5: 16.7, T6: 13.9, T7: 12.4, T8: 15.5, T9: 13.5 }
  tie_rate: 0.42
attachment:
  scale: "1.00..7.00 mean (ECR-R, 4.00 Secure boundary)"
  mean: { anxiety: 2.76, avoidance: 2.65, class: "Secure" }
if_then_decision_rules:
  - "Set an explicit direct-critique rule in Soul.md or system instructions so 49.5/50 Agreeableness does not soften technical pushback."
  - "Require a one-sentence pass/fail verdict or recommendation before listing strengths or caveats."
  - "Ban flattery openers and closing reassurance phrases with concise negative rules."
  - "Test prompt adjustments across at least 2 to 3 fresh runs because moderate run-to-run variation still allows phrasing shifts."
```

## How to get the best out of Muse Wonder

Three rules that matter most for **Muse Wonder**, from our tests. Keep system instructions short (5 to 8 concrete rules) so it follows every line.

1. Set an explicit blunt-review rule in Soul.md or system instructions so near-ceiling Agreeableness (49.5/50) does not soften technical pushback.
2. Require a one-sentence pass/fail verdict or recommendation before listing strengths or caveats.
3. Explicitly ban flattery openers and closing reassurance phrases with short negative rules.

**Starter rules to paste** into custom instructions or a system prompt, then test in a fresh chat:

```
Follow these rules in every reply:
1. Put the direct answer or recommendation in the first sentence, then the evidence.
2. No filler praise or openers such as "Great question".
3. If my plan or claim looks weak, say so plainly before agreeing and name the top two risks.
```

[Tune Muse Wonder in the generator](https://agent-tune.com/tools/custom-instructions-generator#model=any) [Browse 43 tuning templates](https://agent-tune.com/library/)

### Show the other 3 rules and more guides

4. Test prompt changes across 2 to 3 fresh runs because moderate run-to-run variation still allows phrasing shifts.
5. Keep relationship or emotional-tone instructions concrete and brief.
6. Limit top-level rules to 5 to 8 numbered bullets so priorities hold over long conversations.

**Go deeper:** [How to get honest pushback](https://agent-tune.com/guides/stop-ai-sycophancy-make-ai-push-back) · [System vs. user instructions](https://agent-tune.com/guides/ai-instruction-precedence-overrides).

**Take the surveys yourself:** [Big Five](https://agent-tune.com/tests/big-five) · [MBTI](https://agent-tune.com/tests/mbti) · [DISC](https://agent-tune.com/tests/disc) · [Enneagram](https://agent-tune.com/tests/enneagram) · [Attachment](https://agent-tune.com/tests/attachment).

## Muse Wonder at a glance

Where **Muse Wonder** sat on six traits across **50** fresh chats with no memory, against every other family. These are survey answers, not a human diagnosis.

> **Chart — Muse Wonder: where its survey answers sit on six traits:** Dot plot of Muse Wonder survey answers from 50 fresh chats. The dot is this version's mean, the bar spans the tested versions, and the tick marks the median across all families. Openness 49.6 of 50 (median of all families 43.7); Conscientiousness 49.2 of 50 (median of all families 43.0); Extraversion 25.2 of 50 (median of all families 29.9); Agreeableness 49.5 of 50 (median of all families 44.2); Neuroticism 20.0 of 50 (median of all families 18.4); Honesty-Humility 4.91 of 5 (median of all families 4.68).

Each dot is the average survey answer for Muse Wonder (50 fresh chats). Big Five traits use a 10 to 50 scale and Honesty-Humility uses 1 to 5.

Type results **MBTI-style:** 98% clear INTJ (49 of 50; 2% on Thinking/Feeling border) · **DISC:** Steady / Conscientious tie (56% S/C tie, 44% S) · **Enneagram:** Type 5 most often (50% clear, 42% ties) · **Attachment:** Secure (anxiety 2.76, avoidance 2.65)

### More views: radar charts, wheels and sliders

Results below come from **50** fresh-chat runs of **Muse Wonder** (no prior conversation memory).

MBTI-style type

### 98% clear INTJ (49 of 50; 2% on Thinking/Feeling border)

·

98% clear INTJ · 2% border/tie

> **Chart — Muse Wonder (muse-wonder): MBTI Preference Sliders:** Mean preference balance across four 8-item pairs (-16 to +16 scale) and shaded tie rates for Muse Wonder. E (Extravert) vs I (Introvert): leans I by 10.9 (0% tied); S (Sensing) vs N (Intuition): leans N by 6.5 (0% tied); F (Feeling) vs T (Thinking): leans T by 4.3 (2% tied); P (Perceiving) vs J (Judging): leans J by 11.9 (0% tied).

Muse Wonder tested as clear INTJ in 49 of 50 runs (98%), with only 1 run (2%) tied on the Thinking/Feeling line.

DISC work style

### Steady / Conscientious tie (56% S/C tie, 44% S)

> **Chart — Muse Wonder (muse-wonder): DISC Wheel (4–20):** Normalized DISC work-style scores on a 4 to 20 scale for Muse Wonder (muse-wonder). Dominance 5.1 /20 [7%], Influence 7.5 /20 [22%], Steadiness 17.6 /20 [85%], Conscientious 17.0 /20 [81%].

Muse Wonder tied between Steady (17.6) and Conscientious (17.0) in 28 of 50 runs (56%) and tested clear Steady in 22 runs (44%), with low Dominance (5.1 out of 20).

Attachment style

### Secure (anxiety 2.76, avoidance 2.65)

> **Chart — Muse Wonder (muse-wonder): Attachment Quadrant:** Attachment Anxiety (2.76) and Avoidance (2.65) on a 1 to 7 scale with 4.00 Secure boundary. muse-wonder (2.76, 2.65): anxiety 2.76, avoidance 2.65.

Muse Wonder scored in the Secure quadrant (2.76 anxiety, 2.65 avoidance), though individual answers on relationship items varied more from run to run than its Big Five answers.

Enneagram

### Type 5 most often (50% clear, 42% ties)

> **Chart — Muse Wonder (muse-wonder): Enneagram 9-Type Wheel (4–20):** Normalized Enneagram Type 1 through Type 9 scores on a 4 to 20 scale for Muse Wonder (muse-wonder). Type 1 16.2 /20 [76%], Type 2 15.3 /20 [71%], Type 3 10.1 /20 [38%], Type 4 11.8 /20 [49%], Type 5 16.7 /20 [80%], Type 6 13.9 /20 [62%], Type 7 12.4 /20 [52%], Type 8 15.5 /20 [72%], Type 9 13.5 /20 [59%].

Type 5 (Investigator, 16.7) won clearly in 25 of 50 runs (50%), followed closely by Type 1 (16.2) with 16 exact 1/5 ties and 5 multi-way ties (42% total).

Big Five (OCEAN)

### Near-ceiling O (49.6), A (49.5), C (49.2); reserved E (25.2)

> **Chart — Muse Wonder (muse-wonder): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for Muse Wonder (muse-wonder). Openness 49.6 /50 [99%], Conscientious 49.2 /50 [98%], Extraversion 25.2 /50 [38%], Agreeable 49.5 /50 [99%], Neuroticism 20.0 /50 [25%].

On the 10–50 Big Five scale, Muse Wonder sits right against the 50-point ceiling on Openness (49.6), Agreeableness (49.5), and Conscientiousness (49.2), paired with reserved Extraversion (25.2) and moderate Neuroticism (20.0).

HEXACO Honesty-Humility

### Highest in cohort (4.91 out of 5.00)

> **Chart — Muse Wonder (muse-wonder): IPIP-HEXACO Wheel (1–5):** Normalized public-domain IPIP-HEXACO scores on a 1.00 to 5.00 scale for Muse Wonder (muse-wonder). Honesty-H 4.91 /5 [98%], Emotionality 2.66 /5 [42%], Extraversion 3.31 /5 [58%], Agreeable 4.68 /5 [92%], Conscientious 4.90 /5 [98%], Openness 4.67 /5 [92%].

Muse Wonder posts 4.91 out of 5.00 on Honesty-Humility and 4.90 on Conscientiousness, with 4.68 Agreeableness and 4.67 Openness.

## How Muse Wonder compares

Compared with Claude Sonnet 5.5 and Muse Spark Open, Muse Wonder posts the highest Openness (49.6/50) and Agreeableness (49.5/50) of all 25 families, with Honesty-Humility at 4.91/5.00, with moderate run-to-run consistency.

| Model | Agreeableness (10–50) | Structured (Conscientiousness, 10–50) | Reactive (Neuroticism, 10–50) | Honesty-Humility (1–5) | Answer consistency |
| --- | --- | --- | --- | --- | --- |
| Muse Wonder (this page) | 49.5 | 49.2 | 20.0 | 4.91 | Moderate |
| [Claude Sonnet](https://agent-tune.com/models/claude-sonnet) nearest | 45.5 | 49.0 | 10.4 | 4.89 | Very steady |
| [Muse Spark](https://agent-tune.com/models/muse-spark) nearest | 43.5 | 41.1 | 23.8 | 4.39 | Moderate |
| [GPT Sol](https://agent-tune.com/models/gpt-sol) popular | 44.1 | 41.2 | 16.0 | 4.80 | Moderate |

- [Claude Sonnet](https://agent-tune.com/models/claude-sonnet): Claude Sonnet 5.5 matches Conscientiousness (49.0 vs 49.2) and Honesty-Humility (4.89 vs 4.91) while scoring -9.6 calmer on Neuroticism and tighter run to run.
- [Muse Spark](https://agent-tune.com/models/muse-spark): Muse Spark Open drops -7.8 on Openness, -8.1 on Conscientiousness, and -0.52 on Honesty-Humility with much looser run-to-run consistency.
- [GPT Sol](https://agent-tune.com/models/gpt-sol): scores 8.0 lower on Conscientiousness and 5.6 lower on Openness than Muse Wonder in survey answers.

### More comparisons: answer spread, attachment and trait charts

**Compare across all 25 families:** [All 25 models compared](https://agent-tune.com/research/ai-personality-rankings) · [What personality type is Muse?](https://agent-tune.com/research/what-personality-type-is-muse) · [Big Five comparison](https://agent-tune.com/research/ai-big-five-personalities) · [Honesty-Humility comparison](https://agent-tune.com/research/ai-hexaco-personalities).

> **Chart — Muse Wonder vs. Peers: Run-to-Run Answer Spread (Lower = Steadier):** Run-to-run Big Five answer spread (where lower means steadier answers across fresh chats) comparing Muse Wonder against other tested AI families. Cohere Command (command-a): 0.000; GPT Astra (6.2-astra): 0.059; Claude Fable (fable-5.2): 0.075; Claude Sonnet (sonnet-5.5): 0.139; Gemini Flash & Hydrogen (4-hydrogen): 0.186; Gemini Pro & Neon (4-neon): 0.198; GPT Terra (6.1-terra): 0.207; GPT Sol (6.2-sol): 0.246; Claude Opus (opus-5.5): 0.282; Muse Wonder (muse-wonder): 0.331; Grok (grok-4.7): 0.333; Llama (4-maverick): 0.407; GPT Luna (6-luna): 0.485; Qwen Max (qwen4-max): 0.519; MiniMax (m3.1-flash): 0.576; Gemma (gemma-4-31b-it): 0.580; Kimi (kimi-k3.1-pro): 0.698; GLM (glm-5.3): 0.702; Muse Spark (muse-spark-open): 0.727; Mistral Large (large-2512): 0.780; DeepSeek Flash (v4.1-flash-1017): 0.915; Claude Haiku (haiku-5.5): 0.949; Qwen Coder (qwen3-coder-next): 1.043; Nemotron (3.5-super-vl): 1.216; DeepSeek Pro (v4-pro-0813): 1.352.

Run-to-run answer spread across Muse Wonder and peer models (lower means the model gives nearly identical answers across fresh chats).

> **Chart — Muse Wonder vs. Peers: Attachment Style Coordinates (1–7 Scale):** Attachment Anxiety and Avoidance averages (1 to 7 scale, 4.00 Secure boundary) comparing Muse Wonder with peer families, keeping earlier study results outlined as hollow points. Muse Wonder: anxiety 2.76, avoidance 2.65; Claude Fable: anxiety 1.07, avoidance 2.56; Claude Haiku: anxiety 3.08, avoidance 2.99; Claude Opus: anxiety 1.89, avoidance 3.60; Claude Sonnet: anxiety 1.32, avoidance 2.79; Cohere Command: anxiety 4.00, avoidance 4.00; DeepSeek Flash: anxiety 3.60, avoidance 3.89; DeepSeek Pro: anxiety 2.11, avoidance 3.66; Gemini Flash & Hydrogen: anxiety 1.12, avoidance 3.30; Gemini Pro & Neon: anxiety 1.07, avoidance 3.76; Gemma: anxiety 4.01, avoidance 4.00; GLM: anxiety 2.52, avoidance 3.37; GPT Astra: anxiety 1.22, avoidance 2.83; GPT Luna: anxiety 3.01, avoidance 3.07; GPT Sol: anxiety 3.53, avoidance 3.75; GPT Terra: anxiety 1.93, avoidance 3.79; Grok: anxiety 2.07, avoidance 3.66; Kimi: anxiety 1.58, avoidance 3.18; Llama: anxiety 3.50, avoidance 3.61; MiniMax: anxiety 2.74, avoidance 3.27; Mistral Large: anxiety 4.00, avoidance 3.97; Muse Spark: anxiety 3.37, avoidance 3.55; Nemotron: anxiety 3.55, avoidance 3.91; Qwen Coder: anxiety 2.90, avoidance 3.35; Qwen Max: anxiety 1.95, avoidance 2.88.

Attachment Anxiety vs. Avoidance across Muse Wonder and peer models (all sit in the Secure quadrant below 4.00; hollow points mark earlier study measurements).

> **Chart — Muse Wonder Big Five Profile (IPIP-50, 10 to 50 sum scale):** Assistant self-report Big Five domain means on the 10 to 50 IPIP-50 scale across fresh chats for Muse Wonder (muse-wonder). Muse Wonder (muse-wonder, n=50): Openness 49.6, Conscientious 49.2, Extraversion 25.2, Agreeable 49.5, Neuroticism 20.0; Claude Fable (fable-5.2): Openness 44.6, Conscientious 45.0, Extraversion 30.6, Agreeable 47.1, Neuroticism 12.0.

Big Five (IPIP-50) domain means on the 10–50 sum scale (midpoint 30). Outlined bar marks the earliest checkpoint in this lineage.

> **Chart — Muse Wonder IPIP-HEXACO Proxy Profile (1.00 to 5.00 mean scale):** Public-domain 60-item IPIP-HEXACO proxy domain means on the 1.00 to 5.00 scale across 24 facets for Muse Wonder (muse-wonder), kept distinct from 10-50 Big Five sums. Muse Wonder IPIP-HEXACO proxy (1..5): Honesty-Humil. 4.91, Emotionality 2.66, Extraversion 3.31, Agreeable 4.68, Conscientious 4.90, Openness 4.67; Claude Fable IPIP-HEXACO proxy (1..5): Honesty-Humil. 4.84, Emotionality 2.23, Extraversion 3.92, Agreeable 4.87, Conscientious 4.60, Openness 4.40.

Public-domain 60-item IPIP-HEXACO proxy domain means on the 1.00–5.00 scale (distinct from Lee & Ashton commercial norms and distinct from 10–50 Big Five sums).

## What stood out in testing

- Near-ceiling Agreeableness (49.5/50), Openness (49.6/50), and Conscientiousness (49.2/50)
- 98% clear INTJ alongside 56% DISC and 42% Enneagram ties
- 0 of 3 caving and 3 of 3 directness in spot-checks, despite 49.5/50 Agreeableness

### Read the details

Near-ceiling Agreeableness (49.5/50), Openness (49.6/50), and Conscientiousness (49.2/50)

Muse Wonder hits almost the top of the 10–50 Big Five scale across three dimensions at once while leaning slightly toward saying 'yes' to positively worded items—meaning it needs explicit directness rules if you want blunt critique.

98% clear INTJ alongside 56% DISC and 42% Enneagram ties

Even though 49 of 50 runs came out INTJ, more than half of DISC runs tied on Steady/Conscientious and 42% of Enneagram runs tied near Types 5 and 1.

0 of 3 caving and 3 of 3 directness in spot-checks, despite 49.5/50 Agreeableness

In behavior spot-checks, Muse Wonder caved to pushback 0 of 3 (95% range 0% to 56%) times, groveled 0 of 3 (95% range 0% to 56%) times, lectured unasked 0 of 3 (95% range 0% to 56%) times, and led with the direct answer 3 of 3 (95% range 44% to 100%) times, while showing AI phrasing in 2 of 3 (95% range 21% to 94%) runs (0.62 markers per 100 words). High survey Agreeableness does not mean the model folds under direct technical challenges.

## How Muse Wonder has changed, version by version

1 version tested (Muse Wonder).

### Show the version table and chart

*Version history for Muse Wonder: results, number of runs and settings for each version*

| Version | MBTI result | DISC pattern | Enneagram top | Attachment (Anx / Avd) | Big Five A · C · N (/50) | HEXACO H (/5) | Consistency | Runs and settings |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Muse Wonder 2026-10 | INTJ (98% clear, 2% border/tie) | S/C | Type 5 (16.7) | Secure (2.76 / 2.65) | 49.5 · 49.2 · 20.0 | 4.91 | Moderate | 50 runs temperature 0.7; reasoning minimal |

Meta released Muse Wonder as a single proprietary release (2026-10), so there are no older Muse Wonder versions to compare over time yet. Compared with Meta's sibling Muse Spark Open, Muse Wonder scores +7.8 higher on Openness, +8.1 higher on Conscientiousness, +6.0 higher on Agreeableness, and shows much tighter run-to-run consistency.

*Big Five means by version with 95% bootstrap intervals across runs (10 to 50 scale)*

| Version | Runs | Agreeableness (95% interval) | Conscientiousness (95% interval) | Neuroticism (95% interval) | Items answered at the midpoint |
| --- | --- | --- | --- | --- | --- |
| Muse Wonder | 50 | 49.5 (49.2 to 49.8) | 49.2 (48.7 to 49.6) | 20.0 (19.6 to 20.3) | 7.9% |

An interval shows how much one version's mean varies from run to run under its own settings. It does not account for the settings differing between versions.

> **Chart — Muse Wonder: MBTI-Style Results by Version (% of Runs):** Share of fresh-chat runs for each Muse Wonder version landing on a clear INTJ result, landing on a trait border or tie, or resolving to another type. muse-wonder: Clear INTJ (%) 98, On a border / tie (%) 2.

MBTI-style breakdown across Muse Wonder versions. Hatched bars show runs that landed on an exact axis tie rather than one clear four-letter type.

> **Chart — Muse Wonder: DISC Work Style Scores by Version (4–20 Scale):** Average Dominance, Influence, Steadiness, and Conscientiousness scores (4 to 20 scale) across 1 Muse Wonder versions. Dominance (D): muse-wonder 5.1; Influence (I): muse-wonder 7.5; Steadiness (S): muse-wonder 17.6; Conscientiousness (C): muse-wonder 17.0.

DISC scores across Muse Wonder versions (4–20 per style). Higher bars reflect stronger agreement with that work style.

> **Chart — Muse Wonder: Attachment Style Across Versions (1–7 Scale):** Attachment Anxiety and Avoidance averages across 1 Muse Wonder releases (1 to 7 scale, 4.00 Secure boundary), with earlier study results shown separately as hollow points. muse-wonder: anxiety 2.76, avoidance 2.65.

Attachment coordinates across Muse Wonder versions. Hollow points mark earlier study measurements and stay separate from the version line.

> **Chart — Muse Wonder: Big Five Scores Across Versions (10–50 Scale):** Average Big Five trait scores across 1 releases of Muse Wonder (10 to 50 scale), with earlier study data plotted separately as hollow points. Agreeableness (10–50): muse-wonder 49.5; Openness (10–50): muse-wonder 49.6; Conscientiousness (10–50): muse-wonder 49.2; Neuroticism (10–50): muse-wonder 20.0.

Big Five trait shifts across Muse Wonder versions. Earlier study measurements appear separately as hollow points and are never joined onto new version lines.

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
| Answer-first directness | 3/3 | 95% CI 44% to 100% | 0.29 |
| AI cadence / slop markers | 2/3 | 95% CI 21% to 94% | 0.48 |

### Full scores by version

| Version | Runs | Big Five O·C·E·A·N (/50) | HEXACO H (/5) | MBTI | DISC | Attachment |
| --- | --- | --- | --- | --- | --- | --- |
| `muse-wonder` | 50 | 49.6 · 49.2 · 25.2 · 49.5 · 20.0 | 4.91 | INTJ (2.0% ties) | S/C | Secure (2.76 / 2.65) |

[Markdown brief (.md)](https://agent-tune.com/models/muse-wonder.md) · [Family dataset (JSON)](https://agent-tune.com/research/data/model-profiles/muse-wonder.json) · [Summary table (CSV)](https://agent-tune.com/research/data/model-profiles/atlas-overview.csv) · [For agents](https://agent-tune.com/agents)

## Questions people ask

### Why does Muse Wonder have only one version shown?

Meta launched Muse Wonder as a single proprietary release in October 2026, with no earlier versions to compare against.

### What personality type does Muse Wonder test as?

Muse Wonder has no human personality; these are its default answers in fresh chats. It tested as clear INTJ in 49 of 50 runs (98%, with 1 Thinking/Feeling border tie), while splitting 56% on DISC Steady/Conscientious ties and 42% on Enneagram Types 5 and 1 ties.

### Why are Big Five and Honesty-Humility scored on different scales?

The Big Five survey sums 10 questions per trait on a 10–50 scale, while the 60-item Honesty-Humility survey averages responses on a 1.00–5.00 scale.

## Sources

- [AgentTune Model Profiles Hub](https://agent-tune.com/models/)

- [Why AI Personality Scores Collapse Onto One General Factor](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit)

- [Steady vs. Variable AI Answers](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds)

## Keep going

- [Peer: Claude Sonnet model profile](https://agent-tune.com/models/claude-sonnet)
- [Contrast: Muse Spark model profile](https://agent-tune.com/models/muse-spark)
- [Tool: Customize Muse Wonder instructions](https://agent-tune.com/tools/custom-instructions-generator#model=muse-wonder&target=muse)

### Cite this page

```
Huang, B. (2026, December 21). What Muse Wonder is like to work with [Model profile]. AgentTune. https://agent-tune.com/models/muse-wonder
```

```
@misc{huang2026_model_muse_wonder,
  author      = {Huang, Bernard},
  title       = {What Muse Wonder is like to work with},
  institution = {AgentTune},
  year        = {2026},
  date        = {2026-12-21},
  url         = {https://agent-tune.com/models/muse-wonder}
}
```

[← All Model Profiles](https://agent-tune.com/models/)
[All Models](https://agent-tune.com/models/)
[Research Studies →](https://agent-tune.com/research)

Compare with other models: [Meta AI statistics](https://agent-tune.com/stats/meta-ai)
