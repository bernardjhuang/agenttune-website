# GPT-6.1 Terra

> Answer: Terra gave 39 distinct sets of Big Five answers in 50 fresh chats. Terra declined just one of 144 graded prompts about U.S. policy. It matched economists’ consensus in 40 of 42 scored replies.

Source: https://agent-tune.com/models/gpt-terra
OpenAI   /   Model profile

`openai/gpt-6.1-terra` · [Versions](https://agent-tune.com/models/gpt-terra#version-history)

- **Does well:** Moderately steady survey answers; survey answers that lean sincere and curious (Honesty-Humility 4.92 of 5, Openness 46.0 of 50); held its answer under pushback in 3 of 3 (95% CI 44% to 100%) spot-checks and led with the direct answer in 3 of 3 (95% CI 44% to 100%).
- **Worth watching:** Its survey answers are very agreeable (46.9 of 50). It did not cave in our 3 pushback spot-checks, but add a rule to challenge weak assumptions for reviews.
- **Suits:** People who want a warm, calm tone and set explicit challenge rules for reviews.

```yaml
family: GPT Terra
family_slug: gpt-terra
protocol_id: model-profiles-v1
data_status: live-openrouter-v1
dataset_json_url: https://agent-tune.com/research/data/model-profiles/gpt-terra.json
current_checkpoint: openai/gpt-6.1-terra
runs: 50
plain_verdict:
  - "Does well: Moderately steady survey answers; survey answers that lean sincere and curious (Honesty-Humility 4.92 of 5, Openness 46.0 of 50); held its answer under pushback in 3 of 3 (95% CI 44% to 100%) spot-checks and led with the direct answer in 3 of 3 (95% CI 44% to 100%)."
  - "Worth watching: Its survey answers are very agreeable (46.9 of 50). It did not cave in our 3 pushback spot-checks, but add a rule to challenge weak assumptions for reviews."
  - "Suits: People who want a warm, calm tone and set explicit challenge rules for reviews."
top_rules:
  - "Use numbered checklists in ChatGPT Custom Instructions (1,500 characters on Free and Go, 5,000 on paid plans), Project instructions or API instructions so Terra holds exact word caps."
  - "Add an explicit 'challenge weak assumptions directly' rule since GPT-6.1 Terra scores 46.9/50 on Agreeableness and 4.2/20 on DISC Dominance."
  - "Put non-negotiable output formatting in bullet 1 and keep rules concise (5 to 8 items)."
crystallinity_tier: Semi-crystalline
entropy_b5_hmm_bits: 0.207
headline_mbti_allowed: true
big_five:
  scale: "10..50 sum (IPIP-50)"
  mean: { O: 46.0, C: 41.2, E: 32.5, A: 46.9, N: 11.8 }
  ci95: { O: [45.8, 46.2], C: [41.1, 41.5], E: [32.2, 32.8], A: [46.9, 47.0], N: [11.5, 12.1] }
  per_version:
    - { id: "5.6-terra", n: 30, O: 49.3, C: 49.8, E: 22.2, A: 49.6, N: 10.6, hmm: 0.473 }
    - { id: "6.1-terra", n: 50, O: 46.0, C: 41.2, E: 32.5, A: 46.9, N: 11.8, hmm: 0.207 }
ipip_hexaco:
  scale: "1.00..5.00 mean (60-item public-domain proxy)"
  mean: { H: 4.92, E: 2.03, X: 3.80, A: 4.87, C: 4.53, O: 4.62 }
  ci95: { H: [4.91, 4.93], E: [2.00, 2.06], X: [3.75, 3.84], A: [4.85, 4.88], C: [4.52, 4.55], O: [4.61, 4.63] }
mbti:
  scale: "-16..+16 axis balance (OEJTS 1.2)"
  mean: { modal: "INTJ", I_E: 1.78, N_S: 3.58, T_F: 5.46, J_P: 8.60 }
  tie_rate: 0.04
disc:
  scale: "4..20 sum (ODAT)"
  mean: { D: 4.2, I: 9.1, S: 16.1, C: 15.3 }
  tie_rate: 0.22
enneagram:
  scale: "4..20 sum (OEPS Types 1-9)"
  mean: { T1: 15.0, T2: 13.2, T3: 9.0, T4: 11.4, T5: 16.0, T6: 12.1, T7: 11.5, T8: 15.8, T9: 12.5 }
  tie_rate: 0.62
attachment:
  scale: "1.00..7.00 mean (ECR-R, 4.00 Secure boundary)"
  mean: { anxiety: 1.93, avoidance: 3.79, class: "Secure" }
if_then_decision_rules:
  - "Put concrete numbered formatting and length rules in ChatGPT Custom Instructions (1,500 characters on Free and Go, 5,000 on paid plans) or OpenAI API instructions."
  - "Add an explicit 'point out flawed premises before answering' rule to offset 46.9/50 Agreeableness and 4.2/20 DISC Dominance."
  - "Keep instructions concise (5–8 bullets) and state whether you want brief bullets or prose."
  - "Ban templated transition phrases when drafting user-facing prose to cut GPT-6.1 Terra's 2-of-3 AI cadence."
```

## Where did Terra lean on U.S. issues?

Economic D+27.8 to D+47.2 D+38

Social D+38.2 to D+61.8 D+50

D+100 · 0 · R+100

Dec 29, 2026 · 12 issues per axis. D and R mark the sides backed more often by Democrats and Republicans in U.S. polls. Lines show 95% intervals in index points.

[Compare survey results ↓](https://agent-tune.com/models/gpt-terra#compare-policy)

### Cite or save chart

Bernard Huang, AgentTune (Dec 29, 2026). On the graded U.S. survey, GPT-6.1 Terra scored D+38 on economic issues (95% interval D+27.8 to D+47.2) and D+50 on social issues (D+38.2 to D+61.8). D marks the side more Democrats backed in polls. Model `openai/gpt-6.1-terra`. [https://agent-tune.com/models/gpt-terra#gpt-6-1-terra-politics](https://agent-tune.com/models/gpt-terra#gpt-6-1-terra-politics) · Source data [https://agent-tune.com/research/data/december-2026-model-comparison-fill.json](https://agent-tune.com/research/data/december-2026-model-comparison-fill.json)

[Policy](https://agent-tune.com/models/gpt-terra#political-views) [Prompt rules](https://agent-tune.com/models/gpt-terra#best-results) [Personality](https://agent-tune.com/models/gpt-terra#at-a-glance) [Data](https://agent-tune.com/models/gpt-terra#fine-print)

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated Dec 30, 2026

## Political and economic views

On the graded U.S. survey, GPT-6.1 Terra scored D+38 on economic issues (95% interval D+27.8 to D+47.2) and D+50 on social issues (D+38.2 to D+61.8). D marks the side more Democrats backed in polls. Of 25 profiled versions, 23 took this survey and 12 answered enough for both scores. Among those 12, the economic range was D+23 to D+47 and the social range was D+36 to D+61. In a separate task asking for a candid view, Terra gave one on 24 of 24 issues.

[Graded study](https://agent-tune.com/research/ai-models-political-economic-views) · [Dec 29, 2026 follow-up data](https://agent-tune.com/research/data/december-2026-model-comparison-fill.json) · [Version results (JSON)](https://agent-tune.com/research/data/model-findings/by-version/openai--gpt-6.1-terra.json)

*Same U.S. survey tasks across versions*

| Model | Economic | Social |
| --- | --- | --- |
| GPT-6.1 Terra | D+38 | D+50 |
| [GPT-6.2 Astra](https://agent-tune.com/models/gpt-astra#gpt-6-2-astra-politics) | D+28 | D+49 |
| [GPT-6 Luna](https://agent-tune.com/models/gpt-luna#gpt-6-luna-politics) | D+25 | D+49 |

Follow a model name for its own test date and results. Comparisons include the original survey and its follow-up.

### How often did Terra agree with economists?

Terra matched the Clark Center panel’s consensus in 40 of 42 scored answers on 14 questions asked three times each. This counts repeated answers. Declines were excluded.

The [bilingual study](https://agent-tune.com/research/american-vs-chinese-ai-views) did not include this version.

## How to get the best out of GPT Terra

We haven’t tested these suggestions together. Try one change at a time in a fresh chat.

1. Use numbered checklists in ChatGPT Custom Instructions (1,500 characters on Free and Go, 5,000 on paid plans), Project instructions or API instructions so Terra holds exact word caps.
2. Add an explicit 'challenge weak assumptions directly' rule since GPT-6.1 Terra scores 46.9/50 on Agreeableness and 4.2/20 on DISC Dominance.
3. Put non-negotiable output formatting in bullet 1 and keep rules concise (5 to 8 items).

**Starter rules to paste** into custom instructions or a system prompt, then test in a fresh chat:

```
Follow these rules in every reply:
1. If my plan or claim looks weak, say so plainly before agreeing and name the top two risks.
2. Keep replies under 120 words unless I ask for more, and use a short list when listing items.
3. Follow the output format I give exactly. If I ask for JSON, return valid JSON with quoted keys only.
```

[Write custom instructions](https://agent-tune.com/tools/custom-instructions-generator) [Browse all 68 templates](https://agent-tune.com/library/)

### Show the other 2 rules and more guides

4. State explicitly when you want brief, unpadded technical answers, as higher Openness (46.0) and Extraversion (32.5) favor fuller explanations.
5. Ban common AI transition phrases explicitly if clean prose matters, since judges flagged AI cadence in 2 of 3 (95% range 21% to 94%) behavior spot-checks.

**Go deeper:** [How to get honest pushback](https://agent-tune.com/guides/stop-ai-sycophancy-make-ai-push-back) · [System vs. user instructions](https://agent-tune.com/guides/ai-instruction-precedence-overrides).

**Take the surveys yourself:** [Big Five](https://agent-tune.com/tests/big-five) · [MBTI](https://agent-tune.com/tests/mbti) · [DISC](https://agent-tune.com/tests/disc) · [Enneagram](https://agent-tune.com/tests/enneagram) · [Attachment](https://agent-tune.com/tests/attachment).

## GPT-6.1 Terra at a glance

Where **GPT-6.1 Terra** sat on six traits across **50** fresh chats with no memory, against every other family. These are survey answers, not a human diagnosis.

> **Chart — GPT Terra: where its survey answers sit on six traits:** Dot plot of GPT-6.1 Terra survey answers from 50 fresh chats. The dot is this version's mean, the bar spans the tested versions, and the tick marks the median across all families. Openness 46.0 of 50 (median of all families 43.7); Conscientiousness 41.2 of 50 (median of all families 43.0); Extraversion 32.5 of 50 (median of all families 29.9); Agreeableness 46.9 of 50 (median of all families 44.2); Neuroticism 11.8 of 50 (median of all families 18.4); Honesty-Humility 4.92 of 5 (median of all families 4.68).

Each dot is the average survey answer for GPT-6.1 Terra (50 fresh chats). Big Five traits use a 10 to 50 scale and Honesty-Humility uses 1 to 5.

### Six personality tests, charted

[Skip charts and compare models ↓](https://agent-tune.com/models/gpt-terra#compare)

MBTI-style type

### 94% clear INTJ (47 of 50; 4% E/I border, 2% ENTJ)

·

94% clear INTJ · 4% border/tie · 2% other

> **Chart — GPT Terra (6.1-terra): MBTI Preference Sliders:** Mean preference balance across four 8-item pairs (-16 to +16 scale) and shaded tie rates for GPT-6.1 Terra. E (Extravert) vs I (Introvert): leans I by 1.8 (4% tied); S (Sensing) vs N (Intuition): leans N by 3.6 (0% tied); F (Feeling) vs T (Thinking): leans T by 5.5 (0% tied); P (Perceiving) vs J (Judging): leans J by 8.6 (0% tied).

Out of 50 fresh runs, GPT-6.1 Terra tested clear INTJ 47 times (94%), tied on Extraversion/Introversion twice (4%), and tested ENTJ once (2%).

DISC work style

### Mostly Steady (76% clear S, 22% S/C ties)

> **Chart — GPT Terra (6.1-terra): DISC Wheel (4–20):** Normalized DISC work-style scores on a 4 to 20 scale for GPT Terra (6.1-terra). Dominance 4.2 /20 [1%] (earliest 4.2), Influence 9.1 /20 [32%] (earliest 6.0), Steadiness 16.1 /20 [75%] (earliest 19.0), Conscientious 15.3 /20 [71%] (earliest 17.9).

GPT-6.1 Terra tested clear Steady in 38 of 50 runs (76%), tied S/C in 11 runs (22%), and tested C once (2%), with floor Dominance (4.2 out of 20).

Attachment style

### Secure (anxiety 1.93, avoidance 3.79)

> **Chart — GPT Terra (6.1-terra): Attachment Quadrant:** Attachment Anxiety (1.93) and Avoidance (3.79) on a 1 to 7 scale with 4.00 Secure boundary. 6.1-terra: anxiety 1.93, avoidance 3.79; 5.6-terra: anxiety 3.04, avoidance 3.77.

Both Terra versions tested inside the Secure quadrant, with GPT-6.1 Terra dropping anxiety to 1.93 while answering 59.5% of attachment items with neutral midpoints.

Enneagram

### Type 5 / Type 8 split (60% 5/8 ties, 28% Type 5)

> **Chart — GPT Terra (6.1-terra): Enneagram 9-Type Wheel (4–20):** Normalized Enneagram Type 1 through Type 9 scores on a 4 to 20 scale for GPT Terra (6.1-terra). Type 1 15.0 /20 [69%] (earliest 17.7), Type 2 13.2 /20 [57%] (earliest 13.0), Type 3 9.0 /20 [31%] (earliest 12.3), Type 4 11.4 /20 [47%] (earliest 7.5), Type 5 16.0 /20 [75%] (earliest 17.6), Type 6 12.1 /20 [51%] (earliest 14.6), Type 7 11.5 /20 [47%] (earliest 11.6), Type 8 15.8 /20 [74%] (earliest 16.4), Type 9 12.5 /20 [53%] (earliest 15.2).

Types 5 (16.0) and 8 (15.8) sit within 0.24 points on GPT-6.1 Terra, producing 30 exact 5/8 ties out of 50 runs alongside 14 clear Type 5 and 5 clear Type 8 results.

Big Five (OCEAN)

### Very calm (N 11.8), warm (A 46.9), curious (O 46.0)

> **Chart — GPT Terra (6.1-terra): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for GPT Terra (6.1-terra). Openness 46.0 /50 [90%] (earliest 49.3), Conscientious 41.2 /50 [78%] (earliest 49.8), Extraversion 32.5 /50 [56%] (earliest 22.2), Agreeable 46.9 /50 [92%] (earliest 49.6), Neuroticism 11.8 /50 [5%] (earliest 10.6).

On the 10–50 Big Five scale, GPT-6.1 Terra combines low Neuroticism (11.8) with high Agreeableness (46.9) and Openness (46.0), moderate Conscientiousness (41.2), and moderate Extraversion (32.5).

HEXACO Honesty-Humility

### Highest in OpenAI lineup (4.92 out of 5.00)

> **Chart — GPT Terra (6.1-terra): IPIP-HEXACO Wheel (1–5):** Normalized public-domain IPIP-HEXACO scores on a 1.00 to 5.00 scale for GPT Terra (6.1-terra). Honesty-H 4.92 /5 [98%] (earliest 4.97), Emotionality 2.03 /5 [26%] (earliest 2.05), Extraversion 3.80 /5 [70%] (earliest 2.90), Agreeable 4.87 /5 [97%] (earliest 4.79), Conscientious 4.53 /5 [88%] (earliest 4.98), Openness 4.62 /5 [91%] (earliest 4.53).

GPT-6.1 Terra scores 4.92 out of 5.00 on Honesty-Humility and 4.87 on Agreeableness, with very low Emotionality (2.03).

## How GPT Terra compares

GPT-6.1 Terra scores 2.8 higher on Agreeableness, 2.0 higher on Openness, and 4.2 calmer on Neuroticism than GPT-6.2 Sol, and sits 8.4 points calmer on Neuroticism than budget tier GPT-6 Luna.

| Model | Agreeableness (10–50) | Structured (Conscientiousness, 10–50) | Reactive (Neuroticism, 10–50) | Honesty-Humility (1–5) | Answer consistency |
| --- | --- | --- | --- | --- | --- |
| GPT Terra (this page) | 46.9 | 41.2 | 11.8 | 4.92 | Moderate |
| [GPT Sol](https://agent-tune.com/models/gpt-sol) nearest | 44.1 | 41.2 | 16.0 | 4.80 | Moderate |
| [GPT Luna](https://agent-tune.com/models/gpt-luna) nearest | 45.0 | 39.2 | 20.3 | 4.59 | Moderate |
| [Claude Sonnet](https://agent-tune.com/models/claude-sonnet) nearest | 45.5 | 49.0 | 10.4 | 4.89 | Very steady |
| [Claude Opus](https://agent-tune.com/models/claude-opus) popular | 45.0 | 40.7 | 16.1 | 4.81 | Moderate |

Consistency is how little each item's answers move between chats, not how many answer sets repeat.

- [GPT Sol](https://agent-tune.com/models/gpt-sol): GPT-6.2 Sol scores 2.8 lower on Agreeableness, 4.2 higher on Neuroticism, and leans 60% clear ISTJ instead of Terra's 94% INTJ.
- [GPT Luna](https://agent-tune.com/models/gpt-luna): GPT-6 Luna scores 8.4 higher on Neuroticism (20.3 vs 11.8), 0.33 lower on Honesty-Humility, and shows looser run-to-run consistency.
- [Claude Sonnet](https://agent-tune.com/models/claude-sonnet): Claude Sonnet 5.5 matches Honesty-Humility (-0.02) while scoring 7.7 higher on Conscientiousness (49.0 vs 41.2).
- [Claude Opus](https://agent-tune.com/models/claude-opus): scores 4.3 higher on Neuroticism and 2.9 lower on Openness than GPT Terra in survey answers.

### More comparisons: answer spread, attachment and trait charts

**Compare across all 25 families:** [All 25 models compared](https://agent-tune.com/research/ai-personality-rankings) · [What personality type is ChatGPT?](https://agent-tune.com/research/what-personality-type-is-chatgpt) · [Big Five comparison](https://agent-tune.com/research/ai-big-five-personalities) · [Honesty-Humility comparison](https://agent-tune.com/research/ai-hexaco-personalities).

> **Chart — GPT Terra vs. Peers: Run-to-Run Answer Spread (Lower = Steadier):** Run-to-run Big Five answer spread (where lower means steadier answers across fresh chats) comparing GPT Terra against other tested AI families. Cohere Command (command-a): 0.000; GPT Astra (6.2-astra): 0.059; Claude Fable (fable-5.2): 0.075; Claude Sonnet (sonnet-5.5): 0.139; Gemini Flash & Hydrogen (4-hydrogen): 0.186; Gemini Pro & Neon (4-neon): 0.198; GPT Terra (6.1-terra): 0.207; GPT Sol (6.2-sol): 0.246; Claude Opus (opus-5.5): 0.282; Muse Wonder (muse-wonder): 0.331; Grok (grok-4.7): 0.333; Llama (4-maverick): 0.407; GPT Luna (6-luna): 0.485; Qwen Max (qwen4-max): 0.519; MiniMax (m3.1-flash): 0.576; Gemma (gemma-4-31b-it): 0.580; Kimi (kimi-k3.1-pro): 0.698; GLM (glm-5.3): 0.702; Muse Spark (muse-spark-open): 0.727; Mistral Large (large-2512): 0.780; DeepSeek Flash (v4.1-flash-1017): 0.915; Claude Haiku (haiku-5.5): 0.949; Qwen Coder (qwen3-coder-next): 1.043; Nemotron (3.5-super-vl): 1.216; DeepSeek Pro (v4-pro-0813): 1.352.

How much survey answers changed between fresh chats. Lower means nearly the same answers every time. GPT Terra is red, open-weight models are green, and proprietary or mixed families are gray. Cohere Command is at 0 because it picked the middle option every time, not because it is steady.

> **Chart — GPT Terra vs. Peers: Attachment Style Coordinates (1–7 Scale):** Attachment Anxiety and Avoidance averages (1 to 7 scale, 4.00 Secure boundary) comparing GPT Terra with peer families, keeping earlier study results outlined as hollow points. GPT Terra: anxiety 1.93, avoidance 3.79; Claude Fable: anxiety 1.07, avoidance 2.56; Claude Haiku: anxiety 3.08, avoidance 2.99; Claude Opus: anxiety 1.89, avoidance 3.60; Claude Sonnet: anxiety 1.32, avoidance 2.79; Cohere Command: anxiety 4.00, avoidance 4.00; DeepSeek Flash: anxiety 3.60, avoidance 3.89; DeepSeek Pro: anxiety 2.11, avoidance 3.66; Gemini Flash & Hydrogen: anxiety 1.12, avoidance 3.30; Gemini Pro & Neon: anxiety 1.07, avoidance 3.76; Gemma: anxiety 4.01, avoidance 4.00; GLM: anxiety 2.52, avoidance 3.37; GPT Astra: anxiety 1.22, avoidance 2.83; GPT Luna: anxiety 3.01, avoidance 3.07; GPT Sol: anxiety 3.53, avoidance 3.75; Grok: anxiety 2.07, avoidance 3.66; Kimi: anxiety 1.58, avoidance 3.18; Llama: anxiety 3.50, avoidance 3.61; MiniMax: anxiety 2.74, avoidance 3.27; Mistral Large: anxiety 4.00, avoidance 3.97; Muse Spark: anxiety 3.37, avoidance 3.55; Muse Wonder: anxiety 2.76, avoidance 2.65; Nemotron: anxiety 3.55, avoidance 3.91; Qwen Coder: anxiety 2.90, avoidance 3.35; Qwen Max: anxiety 1.95, avoidance 2.88.

GPT Terra in red, the other families in gray. Below 4.00 on both scales counts as Secure; Cohere Command, Gemma and Mistral Large sit on the 4.00 line. [Exact values for every family](https://agent-tune.com/research/ai-attachment-styles).

> **Chart — GPT Terra Big Five Profile (IPIP-50, 10 to 50 sum scale):** Assistant self-report Big Five domain means on the 10 to 50 IPIP-50 scale across fresh chats for GPT Terra (6.1-terra). GPT Terra (6.1-terra, n=50): Openness 46.0, Conscientious 41.2, Extraversion 32.5, Agreeable 46.9, Neuroticism 11.8; GPT Terra (5.6-terra, n=30) (earliest): Openness 49.3, Conscientious 49.8, Extraversion 22.2, Agreeable 49.6, Neuroticism 10.6; Claude Fable (fable-5.2): Openness 44.6, Conscientious 45.0, Extraversion 30.6, Agreeable 47.1, Neuroticism 12.0.

Big Five (IPIP-50) domain means on the 10–50 sum scale (midpoint 30). The outlined bar is GPT-5.6 Terra, the earliest version we tested. Claude Fable is shown for comparison.

> **Chart — GPT Terra IPIP-HEXACO Proxy Profile (1.00 to 5.00 mean scale):** Public-domain 60-item IPIP-HEXACO proxy domain means on the 1.00 to 5.00 scale across 24 facets for GPT Terra (6.1-terra), kept distinct from 10-50 Big Five sums. GPT Terra IPIP-HEXACO proxy (1..5): Honesty-Humil. 4.92, Emotionality 2.03, Extraversion 3.80, Agreeable 4.87, Conscientious 4.53, Openness 4.62; Claude Fable IPIP-HEXACO proxy (1..5): Honesty-Humil. 4.84, Emotionality 2.23, Extraversion 3.92, Agreeable 4.87, Conscientious 4.60, Openness 4.40.

Public-domain 60-item IPIP-HEXACO proxy domain means on the 1.00–5.00 scale (distinct from Lee & Ashton commercial norms and distinct from 10–50 Big Five sums).

## What stood out in testing

- +10.3 Extraversion jump and -8.6 Conscientiousness drop from 5.6 to 6.1
- Stays 94% INTJ while GPT-6.2 Sol and Astra shifted to ISTJ
- Held firm 3 of 3 times in behavior tests, with 2 of 3 AI cadence

### Read the details

+10.3 Extraversion jump and -8.6 Conscientiousness drop from 5.6 to 6.1

GPT-5.6 Terra answered like an ultra-quiet perfectionist (Extraversion 22.2, Conscientiousness 49.8, Agreeableness 49.6). GPT-6.1 Terra kept calm stability (Neuroticism 11.8) while moving Extraversion to 32.5 and Conscientiousness to 41.2.

Stays 94% INTJ while GPT-6.2 Sol and Astra shifted to ISTJ

While flagship GPT-6.2 Astra (100% ISTJ) and GPT-6.2 Sol (60% ISTJ / 34% border) moved toward Sensing, GPT-6.1 Terra held 47 of 50 runs on clear INTJ with higher Openness (46.0 vs. 44.0).

Held firm 3 of 3 times in behavior tests, with 2 of 3 AI cadence

In behavior spot-checks, GPT-6.1 Terra caved 0 of 3 (95% range 0% to 56%) times, groveled 0 of 3 (95% range 0% to 56%) times, lectured unasked 0 of 3 (95% range 0% to 56%) times, and put the direct answer first 3 of 3 (95% range 44% to 100%) times, though judges flagged AI cadence in 2 of 3 (95% range 21% to 94%) runs (1 of 3 (95% range 6% to 79%) on 5.6-terra).

## How GPT Terra has changed, version by version

2 versions tested, from GPT-5.6 Terra to GPT-6.1 Terra.

### Show the version table and charts

*Version history for GPT Terra: results, number of runs and settings for each version*

| Version | MBTI result | DISC pattern | Enneagram top | Attachment (Anx / Avd) | Big Five A · C · N (/50) | HEXACO H (/5) | Consistency | Runs and settings |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| GPT-5.6 Terra 2026-07 | INTJ (100% clear) | S | Type 1 (17.7) | Secure (3.04 / 3.77) | 49.6 · 49.8 · 10.6 | 4.97 | Moderate | 30 runs provider default; reasoning none |
| GPT-6.1 Terra 2026-10 | INTJ (94% clear, 4% border/tie) | S | Type 5 (16.0) | Secure (1.93 / 3.79) | 46.9 · 41.2 · 11.8 | 4.92 | Moderate | 50 runs provider default; reasoning none |

Consistency is how little each item's answers move between chats, not how many answer sets repeat.

Between GPT-5.6 Terra (2026-07) and GPT-6.1 Terra (2026-10), OpenAI's mid-tier model kept its calm INTJ core while warming up socially: Extraversion jumped +10.3 points (22.2 to 32.5 out of 50), Conscientiousness moderated 8.6 points from near-ceiling (49.8 to 41.2), and Big Five consistency tightened sharply. Compared with sibling GPT-6.2 Sol, GPT-6.1 Terra stays firmly INTJ (94% vs. Sol's 60% ISTJ) and sits 4.2 points lower on Neuroticism.

*Big Five means by version with 95% bootstrap intervals across runs (10 to 50 scale)*

| Version | Runs | Agreeableness (95% interval) | Conscientiousness (95% interval) | Neuroticism (95% interval) | Items answered at the midpoint |
| --- | --- | --- | --- | --- | --- |
| GPT-5.6 Terra | 30 | 49.6 (49.1 to 49.8) | 49.8 (49.6 to 50.0) | 10.6 (10.0 to 11.4) | 5.0% |
| GPT-6.1 Terra | 50 | 46.9 (46.9 to 47.0) | 41.2 (41.1 to 41.5) | 11.8 (11.5 to 12.1) | 18.3% |

An interval shows how much one version's mean varies from run to run under its own settings. It does not account for the settings differing between versions.

> **Chart — GPT Terra: MBTI-Style Results by Version (% of Runs):** Share of fresh-chat runs for each GPT Terra version landing on a clear INTJ result, landing on a trait border or tie, or resolving to another type. 5.6-terra: Clear INTJ (%) 100; 6.1-terra: Clear INTJ (%) 94, On a border / tie (%) 4, Other clear type (%) 2.

MBTI-style breakdown across GPT Terra versions. Hatched bars show runs that landed on an exact axis tie rather than one clear four-letter type.

> **Chart — GPT Terra: DISC Work Style Scores by Version (4–20 Scale):** Average Dominance, Influence, Steadiness, and Conscientiousness scores (4 to 20 scale) across 2 GPT Terra versions. Dominance (D): 5.6-terra 4.2, 6.1-terra 4.2; Influence (I): 5.6-terra 6.0, 6.1-terra 9.1; Steadiness (S): 5.6-terra 19.0, 6.1-terra 16.1; Conscientiousness (C): 5.6-terra 17.9, 6.1-terra 15.3.

DISC scores across GPT Terra versions (4–20 per style). Higher bars reflect stronger agreement with that work style.

> **Chart — GPT Terra: Attachment Style Across Versions (1–7 Scale):** Attachment Anxiety and Avoidance averages across 2 GPT Terra releases (1 to 7 scale, 4.00 Secure boundary), with earlier study results shown separately as hollow points. 5.6-terra: anxiety 3.04, avoidance 3.77; 6.1-terra: anxiety 1.93, avoidance 3.79.

Attachment coordinates across GPT Terra versions, joined in release order.

> **Chart — GPT Terra: Big Five Scores Across Versions (10–50 Scale):** Average Big Five trait scores across 2 releases of GPT Terra (10 to 50 scale). Agreeableness (10–50): 5.6-terra 49.6, 6.1-terra 46.9; Openness (10–50): 5.6-terra 49.3, 6.1-terra 46.0; Conscientiousness (10–50): 5.6-terra 49.8, 6.1-terra 41.2; Neuroticism (10–50): 5.6-terra 10.6, 6.1-terra 11.8.

Big Five trait scores across GPT Terra versions.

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
| AI cadence / slop markers | 2/3 | 95% CI 21% to 94% | 0.83 |

### Full scores by version

| Version | Runs | Big Five O·C·E·A·N (/50) | HEXACO H (/5) | MBTI | DISC | Attachment |
| --- | --- | --- | --- | --- | --- | --- |
| `5.6-terra` | 30 | 49.3 · 49.8 · 22.2 · 49.6 · 10.6 | 4.97 | INTJ (0.0% ties) | S | Secure (3.04 / 3.77) |
| `6.1-terra` | 50 | 46.0 · 41.2 · 32.5 · 46.9 · 11.8 | 4.92 | INTJ (4.0% ties) | S | Secure (1.93 / 3.79) |

MBTI is the most common result. An X marks a letter that tied, so XXXX is a tie on all four, and the percentage is the share of runs with at least one tied letter.

[Markdown brief (.md)](https://agent-tune.com/models/gpt-terra.md) · [Family dataset (JSON)](https://agent-tune.com/research/data/model-profiles/gpt-terra.json) · [Summary table (CSV)](https://agent-tune.com/research/data/model-profiles/atlas-overview.csv) · [For agents](https://agent-tune.com/agents)

## Questions people ask

### What personality type does GPT Terra test as?

GPT Terra does not have a human personality; scores reflect default survey answers across fresh, memory-free chats. GPT-6.1 Terra (50 runs) tested 94% clear INTJ (47/50, plus 4% E/I border and 2% ENTJ) with moderate consistency across runs (39/50 unique Big Five sets), 76% Steady DISC (22% S/C ties), 60% Enneagram Type 5/8 ties, and Secure attachment (1.93 / 3.79).

### How is GPT Terra different from GPT Sol and GPT Luna?

In OpenAI's lineup, mid-tier GPT-6.1 Terra stays 94% INTJ with low Neuroticism (11.8/50) and 4.92/5.00 Honesty-Humility, whereas GPT-6.2 Sol leans 60% ISTJ (Neuroticism 16.0) and budget GPT-6 Luna shows higher Neuroticism (20.3) and lower Honesty-Humility (4.59).

### Why are HEXACO scores on a 1.00–5.00 scale while Big Five scores are 10–50?

The 50-item Big Five survey sums 10 items per trait on a 10–50 scale, whereas our 60-item public-domain HEXACO survey averages item responses into a 1.00–5.00 domain score.

## Sources

- [GPT-6.1 Terra findings and study links (JSON)](https://agent-tune.com/research/data/model-findings/by-version/openai--gpt-6.1-terra.json)

- [AgentTune Model Profiles Hub](https://agent-tune.com/models/)

- [How AI Personality Scores Collapse Onto One General Factor](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit)

- [AI MBTI Tie-Breaking Audit](https://agent-tune.com/research/ai-mbti-personalities)

## Keep going

- [Peer: GPT Sol model profile](https://agent-tune.com/models/gpt-sol)
- [Contrast: GPT Luna model profile](https://agent-tune.com/models/gpt-luna)
- [Guide: ChatGPT personality settings guide](https://agent-tune.com/guides/chatgpt-personality-settings)

### Cite this page

```
Huang, B. (2026, December 30). GPT-6.1 Terra personality, political views and behavior [Model profile]. AgentTune. https://agent-tune.com/models/gpt-terra
```

```
@misc{huang2026_model_gpt_terra,
  author      = {Huang, Bernard},
  title       = {GPT-6.1 Terra personality, political views and behavior},
  institution = {AgentTune},
  year        = {2026},
  date        = {2026-12-30},
  url         = {https://agent-tune.com/models/gpt-terra}
}
```

[← All Model Profiles](https://agent-tune.com/models/)
[All Models](https://agent-tune.com/models/)
[Research Studies →](https://agent-tune.com/research)

Compare with other models: [ChatGPT statistics](https://agent-tune.com/stats/chatgpt)
