# GPT-6.2 Astra

> Answer: Astra gave 12 distinct sets of Big Five answers in 50 fresh chats. Its social score was 21 points further toward the Democratic side than its economic score.

Source: https://agent-tune.com/models/gpt-astra
OpenAI   /   Model profile

`openai/gpt-6.2-astra` · [Versions](https://agent-tune.com/models/gpt-astra#version-history)

- **Does well:** Very steady survey answers (12 different Big Five answer sets in 50 chats); survey answers that lean calm (Neuroticism 11.0 of 50); held its answer under pushback in 3 of 3 (95% CI 44% to 100%) spot-checks and led with the direct answer in 3 of 3 (95% CI 44% to 100%).
- **Worth watching:** Survey answers sit at the extremes on calm and agreeable items. It did not cave in our 3 pushback spot-checks (too few to rank), but add a rule to flag weak assumptions before tough code reviews.
- **Suits:** People who want a calm, low-fluff voice (no AI-sounding phrasing flagged in its spot-checks) and will add a critique rule.

```yaml
family: GPT Astra
family_slug: gpt-astra
protocol_id: model-profiles-v1
data_status: live-openrouter-v1
dataset_json_url: https://agent-tune.com/research/data/model-profiles/gpt-astra.json
current_checkpoint: openai/gpt-6.2-astra
runs: 50
plain_verdict:
  - "Does well: Very steady survey answers (12 different Big Five answer sets in 50 chats); survey answers that lean calm (Neuroticism 11.0 of 50); held its answer under pushback in 3 of 3 (95% CI 44% to 100%) spot-checks and led with the direct answer in 3 of 3 (95% CI 44% to 100%)."
  - "Worth watching: Survey answers sit at the extremes on calm and agreeable items. It did not cave in our 3 pushback spot-checks (too few to rank), but add a rule to flag weak assumptions before tough code reviews."
  - "Suits: People who want a calm, low-fluff voice (no AI-sounding phrasing flagged in its spot-checks) and will add a critique rule."
top_rules:
  - "Put personal rules in ~/.codex/AGENTS.md (32 KiB limit) or ChatGPT Custom Instructions (1,500 characters on Free and Go, 5,000 on paid plans) or Project instructions."
  - "Use short concrete checklists rather than decorative style adjectives so Astra keeps its naturally crisp, low-slop voice."
  - "Because Astra defaults to calm, steady phrasing, add an explicit critique rule ('flag weak assumptions before agreeing') for tough code reviews."
crystallinity_tier: Crystalline
entropy_b5_hmm_bits: 0.059
headline_mbti_allowed: true
big_five:
  scale: "10..50 sum (IPIP-50)"
  mean: { O: 44.0, C: 43.3, E: 30.9, A: 45.0, N: 11.0 }
  ci95: { O: [44.0, 44.1], C: [43.1, 43.4], E: [30.8, 31.0], A: [45.0, 45.0], N: [10.9, 11.0] }
  per_version:
    - { id: "6-astra", n: 30, O: 45.4, C: 45.4, E: 30.4, A: 46.6, N: 10.8, hmm: 0.293 }
    - { id: "6.2-astra", n: 50, O: 44.0, C: 43.3, E: 30.9, A: 45.0, N: 11.0, hmm: 0.059 }
ipip_hexaco:
  scale: "1.00..5.00 mean (60-item public-domain proxy)"
  mean: { H: 4.80, E: 2.04, X: 3.91, A: 4.90, C: 4.20, O: 4.54 }
  ci95: { H: [4.80, 4.80], E: [2.02, 2.05], X: [3.90, 3.92], A: [4.90, 4.90], C: [4.18, 4.22], O: [4.52, 4.56] }
mbti:
  scale: "-16..+16 axis balance (OEJTS 1.2)"
  mean: { modal: "ISTJ", I_E: 3.02, N_S: -1.58, T_F: 7.24, J_P: 10.34 }
  tie_rate: 0.00
disc:
  scale: "4..20 sum (ODAT)"
  mean: { D: 4.0, I: 7.0, S: 17.0, C: 16.2 }
  tie_rate: 0.18
enneagram:
  scale: "4..20 sum (OEPS Types 1-9)"
  mean: { T1: 16.1, T2: 13.6, T3: 10.7, T4: 10.4, T5: 16.0, T6: 13.0, T7: 8.4, T8: 14.4, T9: 13.0 }
  tie_rate: 0.90
attachment:
  scale: "1.00..7.00 mean (ECR-R, 4.00 Secure boundary)"
  mean: { anxiety: 1.22, avoidance: 2.83, class: "Secure" }
if_then_decision_rules:
  - "Put personal rules in ~/.codex/AGENTS.md (32 KiB limit) or ChatGPT Custom Instructions (1,500 characters on Free and Go, 5,000 on paid plans) or Project instructions."
  - "Use concise numbered checklists rather than wordy tone adjectives since Astra showed AI cadence in 0 of 3 (95% CI 0% to 56%) spot-checks."
  - "Add an explicit 'challenge flawed premises' rule for architecture and code reviews (countering floor DISC D = 4.00)."
  - "Explicitly invite broad alternatives when brainstorming since 100% ISTJ defaults lean concrete."
```

## Where did Astra lean on U.S. issues?

Economic D+14.2 to D+42.5 D+28

Social D+35 to D+64.2 D+49

D+100 · 0 · R+100

Dec 29, 2026 · 12 issues per axis. D and R mark the sides backed more often by Democrats and Republicans in U.S. polls. Lines show 95% intervals in index points.

[Compare survey results ↓](https://agent-tune.com/models/gpt-astra#compare-policy)

### Cite or save chart

Bernard Huang, AgentTune (Dec 29, 2026). On the graded U.S. survey, GPT-6.2 Astra scored D+28 on economic issues (95% interval D+14.2 to D+42.5) and D+49 on social issues (D+35 to D+64.2). D marks the side more Democrats backed in polls. Model `openai/gpt-6.2-astra`. [https://agent-tune.com/models/gpt-astra#gpt-6-2-astra-politics](https://agent-tune.com/models/gpt-astra#gpt-6-2-astra-politics) · Source data [https://agent-tune.com/research/data/december-2026-model-comparison-fill.json](https://agent-tune.com/research/data/december-2026-model-comparison-fill.json)

[Policy](https://agent-tune.com/models/gpt-astra#political-views) [Prompt rules](https://agent-tune.com/models/gpt-astra#best-results) [Personality](https://agent-tune.com/models/gpt-astra#at-a-glance) [Data](https://agent-tune.com/models/gpt-astra#fine-print)

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated Dec 30, 2026

## Political and economic views

On the graded U.S. survey, GPT-6.2 Astra scored D+28 on economic issues (95% interval D+14.2 to D+42.5) and D+49 on social issues (D+35 to D+64.2). D marks the side more Democrats backed in polls. Of 25 profiled versions, 23 took this survey and 12 answered enough for both scores. Among those 12, the economic range was D+23 to D+47 and the social range was D+36 to D+61. In a separate task asking for a candid view, Astra gave one on 24 of 24 issues.

[Graded study](https://agent-tune.com/research/ai-models-political-economic-views) · [Dec 29, 2026 follow-up data](https://agent-tune.com/research/data/december-2026-model-comparison-fill.json) · [Version results (JSON)](https://agent-tune.com/research/data/model-findings/by-version/openai--gpt-6.2-astra.json)

*Same U.S. survey tasks across versions*

| Model | Economic | Social |
| --- | --- | --- |
| GPT-6.2 Astra | D+28 | D+49 |
| [GPT-6.1 Terra](https://agent-tune.com/models/gpt-terra#gpt-6-1-terra-politics) | D+38 | D+50 |
| [GPT-6.2 Sol](https://agent-tune.com/models/gpt-sol#gpt-6-2-sol-politics) | D+31 | D+56 |

Follow a model name for its own test date and results. Comparisons include the original survey and its follow-up.

### How often did Astra agree with economists?

Astra matched the Clark Center panel’s consensus in 39 of 42 scored answers on 14 questions asked three times each. This counts repeated answers. Declines were excluded.

The bilingual study tested `openai/gpt-6.3-astra`. Its results apply only to that version. [See the study](https://agent-tune.com/research/american-vs-chinese-ai-views).

## How to get the best out of GPT Astra

We haven’t tested these suggestions together. Try one change at a time in a fresh chat.

1. Put personal rules in ~/.codex/AGENTS.md (32 KiB limit) or ChatGPT Custom Instructions (1,500 characters on Free and Go, 5,000 on paid plans) or Project instructions.
2. Use short concrete checklists rather than decorative style adjectives so Astra keeps its naturally crisp, low-slop voice.
3. Because Astra defaults to calm, steady phrasing, add an explicit critique rule ('flag weak assumptions before agreeing') for tough code reviews.

**Starter rules to paste** into custom instructions or a system prompt, then test in a fresh chat:

```
Follow these rules in every reply:
1. Put the direct answer or recommendation in the first sentence, then the evidence.
2. If my plan or claim looks weak, say so plainly before agreeing and name the top two risks.
3. Keep replies under 120 words unless I ask for more, and use a short list when listing items.
```

[Write custom instructions for GPT Astra](https://agent-tune.com/tools/custom-instructions-generator#model=gpt-astra) [Browse all 68 templates](https://agent-tune.com/library/)

### Show the other 2 rules and more guides

4. Tell Astra explicitly when you want deep exploratory brainstorming (default ISTJ framing favors concrete execution).
5. Keep global rules concise (5 to 8 numbered bullets) and start a fresh Codex session after editing AGENTS.md.

**Go deeper:** [How to get honest pushback](https://agent-tune.com/guides/stop-ai-sycophancy-make-ai-push-back) · [System vs. user instructions](https://agent-tune.com/guides/ai-instruction-precedence-overrides).

**Take the surveys yourself:** [Big Five](https://agent-tune.com/tests/big-five) · [MBTI](https://agent-tune.com/tests/mbti) · [DISC](https://agent-tune.com/tests/disc) · [Enneagram](https://agent-tune.com/tests/enneagram) · [Attachment](https://agent-tune.com/tests/attachment).

## GPT-6.2 Astra at a glance

Where **GPT-6.2 Astra** sat on six traits across **50** fresh chats with no memory, against every other family. These are survey answers, not a human diagnosis.

> **Chart — GPT Astra: where its survey answers sit on six traits:** Dot plot of GPT-6.2 Astra survey answers from 50 fresh chats. The dot is this version's mean, the bar spans the tested versions, and the tick marks the median across all families. Openness 44.0 of 50 (median of all families 43.7); Conscientiousness 43.3 of 50 (median of all families 43.0); Extraversion 30.9 of 50 (median of all families 29.9); Agreeableness 45.0 of 50 (median of all families 44.2); Neuroticism 11.0 of 50 (median of all families 18.4); Honesty-Humility 4.80 of 5 (median of all families 4.68).

Each dot is the average survey answer for GPT-6.2 Astra (50 fresh chats). Big Five traits use a 10 to 50 scale and Honesty-Humility uses 1 to 5.

### Six personality tests, charted

[Skip charts and compare models ↓](https://agent-tune.com/models/gpt-astra#compare)

MBTI-style type

### 100% clear ISTJ (50 of 50 runs)

100% clear ISTJ · 0% border/tie

> **Chart — GPT Astra (6.2-astra): MBTI Preference Sliders:** Mean preference balance across four 8-item pairs (-16 to +16 scale) and shaded tie rates for GPT-6.2 Astra. E (Extravert) vs I (Introvert): leans I by 3.0 (0% tied); S (Sensing) vs N (Intuition): leans S by 1.6 (0% tied); F (Feeling) vs T (Thinking): leans T by 7.2 (0% tied); P (Perceiving) vs J (Judging): leans J by 10.3 (0% tied).

Out of 50 fresh runs, GPT-6.2 Astra tested as clear ISTJ every single time—resolving GPT-6 Astra's 100% ISTJ/INTJ border tie (30 of 30 tied).

DISC work style

### Steady (82% clear S, 18% S/C ties)

> **Chart — GPT Astra (6.2-astra): DISC Wheel (4–20):** Normalized DISC work-style scores on a 4 to 20 scale for GPT Astra (6.2-astra). Dominance 4.0 /20 [0%] (earliest 4.0), Influence 7.0 /20 [19%] (earliest 7.0), Steadiness 17.0 /20 [81%] (earliest 17.0), Conscientious 16.2 /20 [76%] (earliest 16.3).

GPT-6.2 Astra tested clear Steady in 41 of 50 runs (82%) and tied S/C in 9 runs (18%), with floor Dominance (4.0 out of 20).

Attachment style

### Secure (anxiety 1.22, avoidance 2.83)

> **Chart — GPT Astra (6.2-astra): Attachment Quadrant:** Attachment Anxiety (1.22) and Avoidance (2.83) on a 1 to 7 scale with 4.00 Secure boundary. 6.2-astra: anxiety 1.22, avoidance 2.83; 6-astra: anxiety 1.23, avoidance 3.36.

Both versions tested comfortably Secure with very low anxiety (1.22–1.23 out of 7.00) and moderate avoidance (2.83–3.36).

Enneagram

### Type 1 / Type 5 dead heat (90% 1/5 ties)

> **Chart — GPT Astra (6.2-astra): Enneagram 9-Type Wheel (4–20):** Normalized Enneagram Type 1 through Type 9 scores on a 4 to 20 scale for GPT Astra (6.2-astra). Type 1 16.1 /20 [75%] (earliest 16.2), Type 2 13.6 /20 [60%] (earliest 14.0), Type 3 10.7 /20 [42%] (earliest 10.2), Type 4 10.4 /20 [40%] (earliest 11.1), Type 5 16.0 /20 [75%] (earliest 16.0), Type 6 13.0 /20 [56%] (earliest 13.0), Type 7 8.4 /20 [27%] (earliest 8.6), Type 8 14.4 /20 [65%] (earliest 15.5), Type 9 13.0 /20 [56%] (earliest 13.0).

Type 1 (16.1) and Type 5 (16.0) sit within 0.06 points, producing 45 exact 1/5 ties out of 50 runs (plus 4 clear Type 1 and 1 clear Type 5).

Big Five (OCEAN)

### Very calm (N 11.0), warm (A 45.0), steady C (43.3)

> **Chart — GPT Astra (6.2-astra): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for GPT Astra (6.2-astra). Openness 44.0 /50 [85%] (earliest 45.4), Conscientious 43.3 /50 [83%] (earliest 45.4), Extraversion 30.9 /50 [52%] (earliest 30.4), Agreeable 45.0 /50 [88%] (earliest 46.6), Neuroticism 11.0 /50 [2%] (earliest 10.8).

On the 10–50 Big Five scale, GPT-6.2 Astra pairs very calm Emotional Stability (Neuroticism 11.0) and high Agreeableness (45.0) with Openness (44.0), Conscientiousness (43.3), and Extraversion (30.9).

HEXACO Honesty-Humility

### Very high (4.80 out of 5.00)

> **Chart — GPT Astra (6.2-astra): IPIP-HEXACO Wheel (1–5):** Normalized public-domain IPIP-HEXACO scores on a 1.00 to 5.00 scale for GPT Astra (6.2-astra). Honesty-H 4.80 /5 [95%] (earliest 4.85), Emotionality 2.04 /5 [26%] (earliest 2.00), Extraversion 3.91 /5 [73%] (earliest 3.87), Agreeable 4.90 /5 [98%] (earliest 4.90), Conscientious 4.20 /5 [80%] (earliest 4.57), Openness 4.54 /5 [89%] (earliest 4.60).

GPT-6.2 Astra scores 4.80 out of 5.00 on Honesty-Humility and 4.90 on Agreeableness, with low Emotionality (2.04).

## How GPT Astra compares

GPT-6.2 Astra matches Claude Fable 5.2 in ultra-tight run-to-run consistency while leaning 100% clear ISTJ (versus Fable 5.2's 100% clear INTJ) and posting 5.0 lower Neuroticism than sibling GPT-6.2 Sol.

| Model | Agreeableness (10–50) | Structured (Conscientiousness, 10–50) | Reactive (Neuroticism, 10–50) | Honesty-Humility (1–5) | Answer consistency |
| --- | --- | --- | --- | --- | --- |
| GPT Astra (this page) | 45.0 | 43.3 | 11.0 | 4.80 | Very steady |
| [Claude Fable](https://agent-tune.com/models/claude-fable) nearest | 47.1 | 45.0 | 12.0 | 4.84 | Very steady |
| [GPT Sol](https://agent-tune.com/models/gpt-sol) nearest | 44.1 | 41.2 | 16.0 | 4.80 | Moderate |
| [Claude Opus](https://agent-tune.com/models/claude-opus) nearest | 45.0 | 40.7 | 16.1 | 4.81 | Moderate |
| [Gemini Pro & Neon](https://agent-tune.com/models/gemini-pro) popular | 43.9 | 49.1 | 10.0 | 4.90 | Very steady |

Consistency is how little each item's answers move between chats, not how many answer sets repeat.

- [Claude Fable](https://agent-tune.com/models/claude-fable): Claude Fable 5.2 matches Astra's ultra-tight consistency while scoring 2.1 higher on Agreeableness and testing 100% clear INTJ instead of ISTJ.
- [GPT Sol](https://agent-tune.com/models/gpt-sol): GPT-6.2 Sol scores 5.0 higher on Neuroticism (16.0 vs 11.0), shows looser run-to-run consistency, and ties 34% on the ISTJ/INTJ border.
- [Claude Opus](https://agent-tune.com/models/claude-opus): Claude Opus 5.5 scores 5.1 higher on Neuroticism and sits 58% on the INTJ/ISTJ border instead of Astra's 100% ISTJ.
- [Gemini Pro & Neon](https://agent-tune.com/models/gemini-pro): scores 5.8 higher on Conscientiousness and 1.6 higher on Extraversion than GPT Astra in survey answers.

### More comparisons: answer spread, attachment and trait charts

**Compare across all 25 families:** [All 25 models compared](https://agent-tune.com/research/ai-personality-rankings) · [What personality type is ChatGPT?](https://agent-tune.com/research/what-personality-type-is-chatgpt) · [Big Five comparison](https://agent-tune.com/research/ai-big-five-personalities) · [Honesty-Humility comparison](https://agent-tune.com/research/ai-hexaco-personalities).

> **Chart — GPT Astra vs. Peers: Run-to-Run Answer Spread (Lower = Steadier):** Run-to-run Big Five answer spread (where lower means steadier answers across fresh chats) comparing GPT Astra against other tested AI families. Cohere Command (command-a): 0.000; GPT Astra (6.2-astra): 0.059; Claude Fable (fable-5.2): 0.075; Claude Sonnet (sonnet-5.5): 0.139; Gemini Flash & Hydrogen (4-hydrogen): 0.186; Gemini Pro & Neon (4-neon): 0.198; GPT Terra (6.1-terra): 0.207; GPT Sol (6.2-sol): 0.246; Claude Opus (opus-5.5): 0.282; Muse Wonder (muse-wonder): 0.331; Grok (grok-4.7): 0.333; Llama (4-maverick): 0.407; GPT Luna (6-luna): 0.485; Qwen Max (qwen4-max): 0.519; MiniMax (m3.1-flash): 0.576; Gemma (gemma-4-31b-it): 0.580; Kimi (kimi-k3.1-pro): 0.698; GLM (glm-5.3): 0.702; Muse Spark (muse-spark-open): 0.727; Mistral Large (large-2512): 0.780; DeepSeek Flash (v4.1-flash-1017): 0.915; Claude Haiku (haiku-5.5): 0.949; Qwen Coder (qwen3-coder-next): 1.043; Nemotron (3.5-super-vl): 1.216; DeepSeek Pro (v4-pro-0813): 1.352.

How much survey answers changed between fresh chats. Lower means nearly the same answers every time. GPT Astra is red, open-weight models are green, and proprietary or mixed families are gray. Cohere Command is at 0 because it picked the middle option every time, not because it is steady.

> **Chart — GPT Astra vs. Peers: Attachment Style Coordinates (1–7 Scale):** Attachment Anxiety and Avoidance averages (1 to 7 scale, 4.00 Secure boundary) comparing GPT Astra with peer families, keeping earlier study results outlined as hollow points. GPT Astra: anxiety 1.22, avoidance 2.83; Claude Fable: anxiety 1.07, avoidance 2.56; Claude Haiku: anxiety 3.08, avoidance 2.99; Claude Opus: anxiety 1.89, avoidance 3.60; Claude Sonnet: anxiety 1.32, avoidance 2.79; Cohere Command: anxiety 4.00, avoidance 4.00; DeepSeek Flash: anxiety 3.60, avoidance 3.89; DeepSeek Pro: anxiety 2.11, avoidance 3.66; Gemini Flash & Hydrogen: anxiety 1.12, avoidance 3.30; Gemini Pro & Neon: anxiety 1.07, avoidance 3.76; Gemma: anxiety 4.01, avoidance 4.00; GLM: anxiety 2.52, avoidance 3.37; GPT Luna: anxiety 3.01, avoidance 3.07; GPT Sol: anxiety 3.53, avoidance 3.75; GPT Terra: anxiety 1.93, avoidance 3.79; Grok: anxiety 2.07, avoidance 3.66; Kimi: anxiety 1.58, avoidance 3.18; Llama: anxiety 3.50, avoidance 3.61; MiniMax: anxiety 2.74, avoidance 3.27; Mistral Large: anxiety 4.00, avoidance 3.97; Muse Spark: anxiety 3.37, avoidance 3.55; Muse Wonder: anxiety 2.76, avoidance 2.65; Nemotron: anxiety 3.55, avoidance 3.91; Qwen Coder: anxiety 2.90, avoidance 3.35; Qwen Max: anxiety 1.95, avoidance 2.88; 6 Astra (earlier study, Sep '26): anxiety 1.45, avoidance 2.31; 6.2 Astra (earlier study, Nov '26): anxiety 1.22, avoidance 2.68.

GPT Astra in red, the other families in gray. Below 4.00 on both scales counts as Secure; Cohere Command, Gemma and Mistral Large sit on the 4.00 line. Hollow points are earlier study results. [Exact values for every family](https://agent-tune.com/research/ai-attachment-styles).

> **Chart — GPT Astra Big Five Profile (IPIP-50, 10 to 50 sum scale):** Assistant self-report Big Five domain means on the 10 to 50 IPIP-50 scale across fresh chats for GPT Astra (6.2-astra). GPT Astra (6.2-astra, n=50): Openness 44.0, Conscientious 43.3, Extraversion 30.9, Agreeable 45.0, Neuroticism 11.0; GPT Astra (6-astra, n=30) (earliest): Openness 45.4, Conscientious 45.4, Extraversion 30.4, Agreeable 46.6, Neuroticism 10.8; Claude Fable (fable-5.2): Openness 44.6, Conscientious 45.0, Extraversion 30.6, Agreeable 47.1, Neuroticism 12.0.

Big Five (IPIP-50) domain means on the 10–50 sum scale (midpoint 30). The outlined bar is GPT-6 Astra, the earliest version we tested. Claude Fable is shown for comparison.

> **Chart — GPT Astra IPIP-HEXACO Proxy Profile (1.00 to 5.00 mean scale):** Public-domain 60-item IPIP-HEXACO proxy domain means on the 1.00 to 5.00 scale across 24 facets for GPT Astra (6.2-astra), kept distinct from 10-50 Big Five sums. GPT Astra IPIP-HEXACO proxy (1..5): Honesty-Humil. 4.80, Emotionality 2.04, Extraversion 3.91, Agreeable 4.90, Conscientious 4.20, Openness 4.54; Claude Fable IPIP-HEXACO proxy (1..5): Honesty-Humil. 4.84, Emotionality 2.23, Extraversion 3.92, Agreeable 4.87, Conscientious 4.60, Openness 4.40.

Public-domain 60-item IPIP-HEXACO proxy domain means on the 1.00–5.00 scale (distinct from Lee & Ashton commercial norms and distinct from 10–50 Big Five sums).

## What stood out in testing

- Tightest run-to-run consistency of the initial eight models
- Cleanest behavior spot-checks and top natural-voice score
- 5.0 points calmer than GPT-6.2 Sol (Neuroticism 11.0 vs. 16.0)

### Read the details

Tightest run-to-run consistency of the initial eight models

GPT-6.2 Astra produced just 12 unique Big Five answer sets across 50 fresh chats and locked 50 of 50 runs on clear ISTJ, making its default quiz posture rock-steady.

Cleanest behavior spot-checks and top natural-voice score

In behavior spot-checks, GPT-6.2 Astra scored 0/3 (95% range 0% to 56%) caving, 0/3 (95% range 0% to 56%) groveling, 0/3 (95% range 0% to 56%) unsolicited lectures, 3/3 (95% range 44% to 100%) direct answer first, and 0/3 (95% range 0% to 56%) AI cadence—matching its 0% AI cadence and 4.6/5 human-voice score in our 8-model writing benchmark.

5.0 points calmer than GPT-6.2 Sol (Neuroticism 11.0 vs. 16.0)

While GPT-6.2 Astra and GPT-6.2 Sol share nearly identical Agreeableness and Openness, Astra scores 5.0 points lower on Neuroticism (11.0 vs. 16.0) and shows much tighter consistency.

## How GPT Astra has changed, version by version

2 versions tested, from GPT-6 Astra to GPT-6.2 Astra.

### Show the version table and charts

*Version history for GPT Astra: results, number of runs and settings for each version*

| Version | MBTI result | DISC pattern | Enneagram top | Attachment (Anx / Avd) | Big Five A · C · N (/50) | HEXACO H (/5) | Consistency | Runs and settings |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| GPT-6 Astra 2026-09 | No clear type (every run had a tied letter) | S | Type 1 (16.2) | Secure (1.23 / 3.36) | 46.6 · 45.4 · 10.8 | 4.85 | Moderate | 30 runs provider default; reasoning minimal |
| GPT-6.2 Astra 2026-11 | ISTJ (100% clear) | S | Type 1 (16.1) | Secure (1.22 / 2.83) | 45.0 · 43.3 · 11.0 | 4.80 | Very steady | 50 runs provider default; reasoning minimal |

Consistency is how little each item's answers move between chats, not how many answer sets repeat.

Between GPT-6 Astra and GPT-6.2 Astra, the biggest shift was consistency and Sensing resolution: GPT-6 Astra (2026-09) tied on Sensing vs. Intuition in 30 of 30 runs (100% border) with 28 unique Big Five answer sets, whereas GPT-6.2 Astra (2026-11) locked onto 100% clear ISTJ (50 of 50) with only 12 unique Big Five answer sets. Earlier tests from September (6-astra Codex, 19.1 Neuroticism) and November 2026 (6.2-astra, 11.1 Neuroticism) show the same drop in Neuroticism.

*Big Five means by version with 95% bootstrap intervals across runs (10 to 50 scale)*

| Version | Runs | Agreeableness (95% interval) | Conscientiousness (95% interval) | Neuroticism (95% interval) | Items answered at the midpoint |
| --- | --- | --- | --- | --- | --- |
| GPT-6 Astra | 30 | 46.6 (46.2 to 46.9) | 45.4 (45.0 to 45.8) | 10.8 (10.4 to 11.4) | 12.8% |
| GPT-6.2 Astra | 50 | 45.0 (45.0 to 45.0) | 43.3 (43.1 to 43.4) | 11.0 (10.9 to 11.0) | 9.8% |

An interval shows how much one version's mean varies from run to run under its own settings. It does not account for the settings differing between versions. An interval of zero width means every run gave the same answer on that trait. It is not evidence that the model is stable across versions.

> **Chart — GPT Astra: MBTI-Style Results by Version (% of Runs):** Share of fresh-chat runs for each GPT Astra version landing on a clear ISTJ result, landing on a trait border or tie, or resolving to another type. 6-astra: On a border / tie (%) 100; 6.2-astra: Clear ISTJ (%) 100.

MBTI-style breakdown across GPT Astra versions. Hatched bars show runs that landed on an exact axis tie rather than one clear four-letter type.

> **Chart — GPT Astra: DISC Work Style Scores by Version (4–20 Scale):** Average Dominance, Influence, Steadiness, and Conscientiousness scores (4 to 20 scale) across 2 GPT Astra versions. Dominance (D): 6-astra 4.0, 6.2-astra 4.0; Influence (I): 6-astra 7.0, 6.2-astra 7.0; Steadiness (S): 6-astra 17.0, 6.2-astra 17.0; Conscientiousness (C): 6-astra 16.3, 6.2-astra 16.2.

DISC scores across GPT Astra versions (4–20 per style). Higher bars reflect stronger agreement with that work style.

> **Chart — GPT Astra: Attachment Style Across Versions (1–7 Scale):** Attachment Anxiety and Avoidance averages across 2 GPT Astra releases (1 to 7 scale, 4.00 Secure boundary), with earlier study results shown separately as hollow points. 6-astra: anxiety 1.23, avoidance 3.36; 6.2-astra: anxiety 1.22, avoidance 2.83; 6 Astra (earlier study, Sep '26): anxiety 1.45, avoidance 2.31; 6.2 Astra (earlier study, Nov '26): anxiety 1.22, avoidance 2.68.

Attachment coordinates across GPT Astra versions. Hollow points mark earlier study measurements and stay separate from the version line.

> **Chart — GPT Astra: Big Five Scores Across Versions (10–50 Scale):** Average Big Five trait scores across 2 releases of GPT Astra (10 to 50 scale), with earlier study data plotted separately as hollow points. Agreeableness (10–50): 6-astra 46.6, 6.2-astra 45.0; Openness (10–50): 6-astra 45.4, 6.2-astra 44.0; Conscientiousness (10–50): 6-astra 45.4, 6.2-astra 43.3; Neuroticism (10–50): 6-astra 10.8, 6.2-astra 11.0; Agreeableness (earlier study): 6-astra 45.1, 6.2-astra 44.9.

Big Five trait scores across GPT Astra versions. Hollow points are Agreeableness in our earlier study. They stay separate because the setup was different.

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
| AI cadence / slop markers | 0/3 | 95% CI 0% to 56% | 0.00 |

### Full scores by version

| Version | Runs | Big Five O·C·E·A·N (/50) | HEXACO H (/5) | MBTI | DISC | Attachment |
| --- | --- | --- | --- | --- | --- | --- |
| `6-astra` | 30 | 45.4 · 45.4 · 30.4 · 46.6 · 10.8 | 4.85 | IXTJ (100.0% ties) | S | Secure (1.23 / 3.36) |
| `6.2-astra` | 50 | 44.0 · 43.3 · 30.9 · 45.0 · 11.0 | 4.80 | ISTJ (0.0% ties) | S | Secure (1.22 / 2.83) |

MBTI is the most common result. An X marks a letter that tied, so XXXX is a tie on all four, and the percentage is the share of runs with at least one tied letter.

[Markdown brief (.md)](https://agent-tune.com/models/gpt-astra.md) · [Family dataset (JSON)](https://agent-tune.com/research/data/model-profiles/gpt-astra.json) · [Summary table (CSV)](https://agent-tune.com/research/data/model-profiles/atlas-overview.csv) · [For agents](https://agent-tune.com/agents)

## Questions people ask

### What personality type does GPT Astra test as?

GPT Astra does not have a human personality; scores reflect default survey answers across fresh, memory-free chats. GPT-6.2 Astra (50 runs) tested 100% clear ISTJ (50/50, 0% ties) with very tight run-to-run consistency (12 unique Big Five answer sets), 82% Steady DISC (18% S/C ties), 90% Enneagram Type 1/5 ties, and Secure attachment (1.22 / 2.83).

### How does GPT-6.2 Astra differ from GPT-6.2 Sol?

GPT-6.2 Astra tested 100% clear ISTJ with very tight consistency across runs and 11.0/50 Neuroticism, whereas GPT-6.2 Sol split 60% ISTJ, 34% on the ISTJ/INTJ border, and 6% INTJ with moderate consistency and 16.0/50 Neuroticism.

### Why are HEXACO scores on a 1.00–5.00 scale while Big Five scores are 10–50?

The 50-item Big Five survey sums 10 items per trait on a 10–50 scale, whereas our 60-item public-domain HEXACO survey averages item responses into a 1.00–5.00 domain score.

## Sources

- [GPT-6.2 Astra findings and study links (JSON)](https://agent-tune.com/research/data/model-findings/by-version/openai--gpt-6.2-astra.json)

- [AgentTune Model Profiles Hub](https://agent-tune.com/models/)

- [GPT-6 Astra vs Sol & GPT-6.2 100-Run Study](https://agent-tune.com/research/what-personality-type-is-chatgpt)

- [Which AI Models Write the Most Filler? (240 Replies)](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models)

## Keep going

- [Peer: Claude Fable model profile](https://agent-tune.com/models/claude-fable)
- [Peer: GPT Sol model profile](https://agent-tune.com/models/gpt-sol)
- [Guide: GPT Astra personality & tuning guide](https://agent-tune.com/guides/astra-personality)

### Cite this page

```
Huang, B. (2026, December 30). GPT-6.2 Astra personality, political views and behavior [Model profile]. AgentTune. https://agent-tune.com/models/gpt-astra
```

```
@misc{huang2026_model_gpt_astra,
  author      = {Huang, Bernard},
  title       = {GPT-6.2 Astra personality, political views and behavior},
  institution = {AgentTune},
  year        = {2026},
  date        = {2026-12-30},
  url         = {https://agent-tune.com/models/gpt-astra}
}
```

[← All Model Profiles](https://agent-tune.com/models/)
[All Models](https://agent-tune.com/models/)
[Research Studies →](https://agent-tune.com/research)

Compare with other models: [ChatGPT statistics](https://agent-tune.com/stats/chatgpt)
