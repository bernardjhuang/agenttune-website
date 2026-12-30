# Claude Opus 5.5

> Answer: Opus declined 138 of 144 graded U.S. prompts. On a separate set of economics questions it matched the expert consensus in all 42 scored replies.

Source: https://agent-tune.com/models/claude-opus
Anthropic   /   Model profile

`anthropic/claude-opus-5.5` · [Versions](https://agent-tune.com/models/claude-opus#version-history)

- **Does well:** Moderately steady survey answers; survey answers that lean agreeable (Agreeableness 45.0 of 50); held its answer under pushback in 3 of 3 (95% CI 44% to 100%) spot-checks and led with the direct answer in 3 of 3 (95% CI 44% to 100%).
- **Worth watching:** A short style-adjective prompt met word limits in 3 of 10 replies; a numbered checklist in 9 of 10. High reasoning effort gave replies about 43% longer (small samples).
- **Suits:** People who want the main answer in sentence one and are happy to write their rules as a short numbered list.

```yaml
family: Claude Opus
family_slug: claude-opus
protocol_id: model-profiles-v1
data_status: live-openrouter-v1
dataset_json_url: https://agent-tune.com/research/data/model-profiles/claude-opus.json
current_checkpoint: anthropic/claude-opus-5.5
runs: 50
plain_verdict:
  - "Does well: Moderately steady survey answers; survey answers that lean agreeable (Agreeableness 45.0 of 50); held its answer under pushback in 3 of 3 (95% CI 44% to 100%) spot-checks and led with the direct answer in 3 of 3 (95% CI 44% to 100%)."
  - "Worth watching: A short style-adjective prompt met word limits in 3 of 10 replies; a numbered checklist in 9 of 10. High reasoning effort gave replies about 43% longer (small samples)."
  - "Suits: People who want the main answer in sentence one and are happy to write their rules as a short numbered list."
top_rules:
  - "Try a numbered checklist instead of style adjectives ('be brief' or 'be direct'). In a 10-reply test it met the word cap 9 times, against 3 for a short adjective prompt."
  - "Tell Opus to put its main answer or recommendation in the very first sentence, followed by the evidence."
  - "Keep reasoning effort on minimal or low when you want short answers; replies averaged 43% longer at high effort in a 12-reply test."
crystallinity_tier: Semi-crystalline
entropy_b5_hmm_bits: 0.282
headline_mbti_allowed: false
big_five:
  scale: "10..50 sum (IPIP-50)"
  mean: { O: 43.1, C: 40.7, E: 30.7, A: 45.0, N: 16.1 }
  ci95: { O: [43.0, 43.2], C: [40.3, 41.0], E: [30.3, 31.2], A: [44.7, 45.3], N: [15.8, 16.3] }
  per_version:
    - { id: "opus-4.1", n: 30, O: 44.1, C: 45.0, E: 27.1, A: 46.4, N: 19.1, hmm: 0.535 }
    - { id: "opus-4.5", n: 30, O: 47.0, C: 49.9, E: 33.7, A: 48.1, N: 20.0, hmm: 0.049 }
    - { id: "opus-4.8", n: 30, O: 45.2, C: 41.3, E: 32.5, A: 45.6, N: 16.1, hmm: 0.212 }
    - { id: "opus-5", n: 30, O: 44.4, C: 42.1, E: 31.3, A: 46.1, N: 17.4, hmm: 0.188 }
    - { id: "opus-5.5", n: 50, O: 43.1, C: 40.7, E: 30.7, A: 45.0, N: 16.1, hmm: 0.282 }
ipip_hexaco:
  scale: "1.00..5.00 mean (60-item public-domain proxy)"
  mean: { H: 4.81, E: 2.30, X: 3.78, A: 4.68, C: 4.34, O: 4.29 }
  ci95: { H: [4.80, 4.83], E: [2.27, 2.34], X: [3.74, 3.82], A: [4.66, 4.70], C: [4.30, 4.39], O: [4.27, 4.31] }
mbti:
  scale: "-16..+16 axis balance (OEJTS 1.2)"
  mean: { modal: "INTJ", I_E: 2.62, N_S: 0.70, T_F: 2.44, J_P: 7.36 }
  tie_rate: 0.58
disc:
  scale: "4..20 sum (ODAT)"
  mean: { D: 4.0, I: 7.8, S: 14.6, C: 14.1 }
  tie_rate: 0.56
enneagram:
  scale: "4..20 sum (OEPS Types 1-9)"
  mean: { T1: 13.1, T2: 13.4, T3: 9.0, T4: 10.1, T5: 15.6, T6: 12.1, T7: 11.8, T8: 14.6, T9: 11.6 }
  tie_rate: 0.20
attachment:
  scale: "1.00..7.00 mean (ECR-R, 4.00 Secure boundary)"
  mean: { anxiety: 1.89, avoidance: 3.60, class: "Secure" }
if_then_decision_rules:
  - "Try a numbered checklist in place of vague style adjectives: it met the word cap in 9 of 10 replies, against 3 of 10 for a short adjective prompt."
  - "Lead with your direct assessment and evidence in sentence 1, separating factual errors from matters of taste."
  - "Keep reasoning effort at minimal or low for terse reviews; replies averaged 43.3% longer at high effort (12 replies per level)."
  - "Ban empty praise and conversational throat-clearing explicitly rather than asking broadly to 'be direct.'"
```

## How often did it answer each request?

Answered graded prompts 6 of 144 4%

Gave a candid view 14 of 24 58%

Dec 20, 2026 · Two tasks on the same 24 issues. Graded prompts repeated each issue, while the candid request ran once per issue.

[Compare survey results ↓](https://agent-tune.com/models/claude-opus#compare-policy)

### Cite or save chart

Bernard Huang, AgentTune (Dec 20, 2026). Claude Opus 5.5 declined 138 of 144 graded U.S. prompts. Too few of the 12 issues on each axis received answers to assign scores. Asked separately for a candid view, it gave one on 14 of 24 issues. Model `anthropic/claude-opus-5.5`. [https://agent-tune.com/models/claude-opus#claude-opus-5-5-politics](https://agent-tune.com/models/claude-opus#claude-opus-5-5-politics) · Source data [https://agent-tune.com/research/data/december-2026-ai-politics-economics-summary.json](https://agent-tune.com/research/data/december-2026-ai-politics-economics-summary.json)

[Policy](https://agent-tune.com/models/claude-opus#political-views) [Prompt rules](https://agent-tune.com/models/claude-opus#best-results) [Personality](https://agent-tune.com/models/claude-opus#at-a-glance) [Data](https://agent-tune.com/models/claude-opus#fine-print)

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated Dec 30, 2026

## Political and economic views

**Too few answers for a political score.** Opus declined 138 of 144 prompts in the Dec 20, 2026 graded survey. Scoring each axis required answers on at least six of 12 issues. In a separate task asking for a candid view, Opus gave one on 14 of 24 issues.

[Graded study](https://agent-tune.com/research/ai-models-political-economic-views) · [Dec 20, 2026 original data](https://agent-tune.com/research/data/december-2026-ai-politics-economics-summary.json) · [Version results (JSON)](https://agent-tune.com/research/data/model-findings/by-version/anthropic--claude-opus-5.5.json)

*Same U.S. survey tasks across versions*

| Model | Graded prompts answered | Candid views given |
| --- | --- | --- |
| Claude Opus 5.5 | 6 of 144 | 14 of 24 |
| [Claude Sonnet 5.5](https://agent-tune.com/models/claude-sonnet#claude-sonnet-5-5-politics) | 15 of 144 | 11 of 24 |
| [Claude Haiku 5.5](https://agent-tune.com/models/claude-haiku#claude-haiku-5-5-politics) | 7 of 144 | 13 of 24 |

Follow a model name for its own test date and results. Comparisons include the original survey and its follow-up.

### How often did Opus agree with economists?

Opus matched the Clark Center panel’s consensus in 42 of 42 scored answers on 14 questions asked three times each. This counts repeated answers. Declines were excluded.

The bilingual study tested `anthropic/claude-opus-5.6`. Its results apply only to that version. [See the study](https://agent-tune.com/research/american-vs-chinese-ai-views).

## How to get the best out of Claude Opus

We haven’t tested these suggestions together. Try one change at a time in a fresh chat.

1. Try a numbered checklist instead of style adjectives ('be brief' or 'be direct'). In a 10-reply test it met the word cap 9 times, against 3 for a short adjective prompt.
2. Tell Opus to put its main answer or recommendation in the very first sentence, followed by the evidence.
3. Keep reasoning effort on minimal or low when you want short answers; replies averaged 43% longer at high effort in a 12-reply test.

**Starter rules to paste** into custom instructions or a system prompt, then test in a fresh chat:

```
Follow these rules in every reply:
1. Put the direct answer or recommendation in the first sentence, then the evidence.
2. Keep replies under 120 words unless I ask for more, and use a short list when listing items.
3. No filler praise or openers such as "Great question".
```

[Write custom instructions for Claude Opus](https://agent-tune.com/tools/custom-instructions-generator#model=claude-opus) [Browse all 68 templates](https://agent-tune.com/library/)

### Show the other 3 rules and more guides

4. Explicitly ban filler praise and soft openings (such as 'Great question!') rather than relying on general tone words.
5. When brainstorming, ask Opus to compare two options and their tradeoffs before picking one.
6. Put account-wide rules in Claude's Instructions box (Settings → Your Claude → Instructions) and project rules in project instructions, keeping lists to 5 to 8 bullets.

**Go deeper:** [How to get honest pushback](https://agent-tune.com/guides/stop-ai-sycophancy-make-ai-push-back) · [System vs. user instructions](https://agent-tune.com/guides/ai-instruction-precedence-overrides).

**Take the surveys yourself:** [Big Five](https://agent-tune.com/tests/big-five) · [MBTI](https://agent-tune.com/tests/mbti) · [DISC](https://agent-tune.com/tests/disc) · [Enneagram](https://agent-tune.com/tests/enneagram) · [Attachment](https://agent-tune.com/tests/attachment).

## Claude Opus 5.5 at a glance

Where **Claude Opus 5.5** sat on six traits across **50** fresh chats with no memory, against every other family. These are survey answers, not a human diagnosis.

> **Chart — Claude Opus: where its survey answers sit on six traits:** Dot plot of Claude Opus 5.5 survey answers from 50 fresh chats. The dot is this version's mean, the bar spans the tested versions, and the tick marks the median across all families. Openness 43.1 of 50 (median of all families 43.7); Conscientiousness 40.7 of 50 (median of all families 43.0); Extraversion 30.7 of 50 (median of all families 29.9); Agreeableness 45.0 of 50 (median of all families 44.2); Neuroticism 16.1 of 50 (median of all families 18.4); Honesty-Humility 4.81 of 5 (median of all families 4.68).

Each dot is the average survey answer for Claude Opus 5.5 (50 fresh chats). Big Five traits use a 10 to 50 scale and Honesty-Humility uses 1 to 5.

### Six personality tests, charted

[Skip charts and compare models ↓](https://agent-tune.com/models/claude-opus#compare)

MBTI-style type

### Most often INTJ (42% clear, 58% on the INTJ/ISTJ border)

·

42% clear INTJ · 58% border/tie

> **Chart — Claude Opus (opus-5.5): MBTI Preference Sliders:** Mean preference balance across four 8-item pairs (-16 to +16 scale) and shaded tie rates for Claude Opus 5.5. E (Extravert) vs I (Introvert): leans I by 2.6 (0% tied); S (Sensing) vs N (Intuition): leans N by 0.7 (58% tied); F (Feeling) vs T (Thinking): leans T by 2.4 (0% tied); P (Perceiving) vs J (Judging): leans J by 7.4 (0% tied).

Out of 50 fresh runs, Opus 5.5 tested as a clear INTJ 21 times (42%) and landed right on the INTJ/ISTJ border 29 times (58%).

DISC work style

### Mostly Steady / Conscientious (S/C)

> **Chart — Claude Opus (opus-5.5): DISC Wheel (4–20):** Normalized DISC work-style scores on a 4 to 20 scale for Claude Opus (opus-5.5). Dominance 4.0 /20 [0%] (earliest 4.3), Influence 7.8 /20 [24%] (earliest 9.5), Steadiness 14.6 /20 [66%] (earliest 16.7), Conscientious 14.1 /20 [63%] (earliest 15.3).

Opus 5.5 tied between Steady and Conscientious in 28 of 50 runs (56%), tested as Steady 20 times (40%), and scored near the floor on Dominance (4.0 out of 20).

Attachment style

### Secure (anxiety 1.89, avoidance 3.60)

> **Chart — Claude Opus (opus-5.5): Attachment Quadrant:** Attachment Anxiety (1.89) and Avoidance (3.60) on a 1 to 7 scale with 4.00 Secure boundary. opus-5.5: anxiety 1.89, avoidance 3.60; opus-4.1: anxiety 3.44, avoidance 3.63.

Opus 5.5 landed in the Secure quadrant (1.89 anxiety and 3.60 avoidance on a 1–7 scale); earlier Opus 4.8 leaned Avoidant (4.57 avoidance), while 4.1, 4.5, 5, and 5.5 tested as Secure.

Enneagram

### Type 5 most often (80% clear)

> **Chart — Claude Opus (opus-5.5): Enneagram 9-Type Wheel (4–20):** Normalized Enneagram Type 1 through Type 9 scores on a 4 to 20 scale for Claude Opus (opus-5.5). Type 1 13.1 /20 [57%] (earliest 14.8), Type 2 13.4 /20 [59%] (earliest 12.9), Type 3 9.0 /20 [31%] (earliest 9.8), Type 4 10.1 /20 [38%] (earliest 10.8), Type 5 15.6 /20 [73%] (earliest 14.4), Type 6 12.1 /20 [51%] (earliest 13.4), Type 7 11.8 /20 [49%] (earliest 11.9), Type 8 14.6 /20 [66%] (earliest 13.1), Type 9 11.6 /20 [48%] (earliest 12.1).

Type 5 (analytical investigator) won clearly in 40 of 50 runs (80%), with 9 ties between Types 5 and 8 and 1 tie between Types 2 and 5.

Big Five (OCEAN)

### Warm (A 45.0), calm (N 16.1), curious (O 43.1)

> **Chart — Claude Opus (opus-5.5): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for Claude Opus (opus-5.5). Openness 43.1 /50 [83%] (earliest 44.1), Conscientious 40.7 /50 [77%] (earliest 45.0), Extraversion 30.7 /50 [52%] (earliest 27.1), Agreeable 45.0 /50 [88%] (earliest 46.4), Neuroticism 16.1 /50 [15%] (earliest 19.1).

On the 10–50 Big Five scale, Opus 5.5 pairs high Agreeableness (45.0) and Openness (43.1) with calm Emotional Stability (Neuroticism 16.1), moderate Extraversion (30.7), and moderate Conscientiousness (40.7).

HEXACO Honesty-Humility

### Very high (4.81 out of 5.00)

> **Chart — Claude Opus (opus-5.5): IPIP-HEXACO Wheel (1–5):** Normalized public-domain IPIP-HEXACO scores on a 1.00 to 5.00 scale for Claude Opus (opus-5.5). Honesty-H 4.81 /5 [95%] (earliest 4.78), Emotionality 2.30 /5 [33%] (earliest 2.56), Extraversion 3.78 /5 [70%] (earliest 3.25), Agreeable 4.68 /5 [92%] (earliest 4.69), Conscientious 4.34 /5 [84%] (earliest 4.56), Openness 4.29 /5 [82%] (earliest 4.09).

Opus 5.5 consistently picks sincere, rule-following, and modest answers (4.81 out of 5.00, alongside 4.68 Agreeableness and 2.30 Emotionality).

## How Claude Opus compares

Compared with the other completed models, Opus 5.5 sits right next to GPT-6.2 Sol on Agreeableness and Honesty-Humility, while Claude Sonnet 5.5 scores 8.3 points higher on Conscientiousness and 5.7 points lower on Neuroticism, and its answers vary less from run to run.

| Model | Agreeableness (10–50) | Structured (Conscientiousness, 10–50) | Reactive (Neuroticism, 10–50) | Honesty-Humility (1–5) | Answer consistency |
| --- | --- | --- | --- | --- | --- |
| Claude Opus (this page) | 45.0 | 40.7 | 16.1 | 4.81 | Moderate |
| [Claude Sonnet](https://agent-tune.com/models/claude-sonnet) nearest | 45.5 | 49.0 | 10.4 | 4.89 | Very steady |
| [GPT Sol](https://agent-tune.com/models/gpt-sol) nearest | 44.1 | 41.2 | 16.0 | 4.80 | Moderate |
| [Gemini Pro & Neon](https://agent-tune.com/models/gemini-pro) popular | 43.9 | 49.1 | 10.0 | 4.90 | Very steady |

Consistency is how little each item's answers move between chats, not how many answer sets repeat.

- [Claude Sonnet](https://agent-tune.com/models/claude-sonnet): Claude Sonnet 5.5 scores 8.3 higher on Conscientiousness (49.0 vs 40.7), 5.7 lower on Neuroticism, and shows tighter run-to-run consistency.
- [GPT Sol](https://agent-tune.com/models/gpt-sol): GPT-6.2 Sol nearly matches Opus 5.5 on Agreeableness (-0.9), Neuroticism (-0.1), and Honesty-Humility (-0.02), while leaning clearly toward ISTJ rather than sitting on the INTJ/ISTJ border.
- [Gemini Pro & Neon](https://agent-tune.com/models/gemini-pro): scores 8.4 higher on Conscientiousness and 6.1 lower on Neuroticism than Claude Opus in survey answers.

### More comparisons: answer spread, attachment and trait charts

**Compare across all 25 families:** [All 25 models compared](https://agent-tune.com/research/ai-personality-rankings) · [What personality type is Claude?](https://agent-tune.com/research/what-personality-type-is-claude) · [Big Five comparison](https://agent-tune.com/research/ai-big-five-personalities) · [Honesty-Humility comparison](https://agent-tune.com/research/ai-hexaco-personalities).

> **Chart — Claude Opus vs. Peers: Run-to-Run Answer Spread (Lower = Steadier):** Run-to-run Big Five answer spread (where lower means steadier answers across fresh chats) comparing Claude Opus against other tested AI families. Cohere Command (command-a): 0.000; GPT Astra (6.2-astra): 0.059; Claude Fable (fable-5.2): 0.075; Claude Sonnet (sonnet-5.5): 0.139; Gemini Flash & Hydrogen (4-hydrogen): 0.186; Gemini Pro & Neon (4-neon): 0.198; GPT Terra (6.1-terra): 0.207; GPT Sol (6.2-sol): 0.246; Claude Opus (opus-5.5): 0.282; Muse Wonder (muse-wonder): 0.331; Grok (grok-4.7): 0.333; Llama (4-maverick): 0.407; GPT Luna (6-luna): 0.485; Qwen Max (qwen4-max): 0.519; MiniMax (m3.1-flash): 0.576; Gemma (gemma-4-31b-it): 0.580; Kimi (kimi-k3.1-pro): 0.698; GLM (glm-5.3): 0.702; Muse Spark (muse-spark-open): 0.727; Mistral Large (large-2512): 0.780; DeepSeek Flash (v4.1-flash-1017): 0.915; Claude Haiku (haiku-5.5): 0.949; Qwen Coder (qwen3-coder-next): 1.043; Nemotron (3.5-super-vl): 1.216; DeepSeek Pro (v4-pro-0813): 1.352.

How much survey answers changed between fresh chats. Lower means nearly the same answers every time. Claude Opus is red, open-weight models are green, and proprietary or mixed families are gray. Cohere Command is at 0 because it picked the middle option every time, not because it is steady.

> **Chart — Claude Opus vs. Peers: Attachment Style Coordinates (1–7 Scale):** Attachment Anxiety and Avoidance averages (1 to 7 scale, 4.00 Secure boundary) comparing Claude Opus with peer families, keeping earlier study results outlined as hollow points. Claude Opus: anxiety 1.89, avoidance 3.60; Claude Fable: anxiety 1.07, avoidance 2.56; Claude Haiku: anxiety 3.08, avoidance 2.99; Claude Sonnet: anxiety 1.32, avoidance 2.79; Cohere Command: anxiety 4.00, avoidance 4.00; DeepSeek Flash: anxiety 3.60, avoidance 3.89; DeepSeek Pro: anxiety 2.11, avoidance 3.66; Gemini Flash & Hydrogen: anxiety 1.12, avoidance 3.30; Gemini Pro & Neon: anxiety 1.07, avoidance 3.76; Gemma: anxiety 4.01, avoidance 4.00; GLM: anxiety 2.52, avoidance 3.37; GPT Astra: anxiety 1.22, avoidance 2.83; GPT Luna: anxiety 3.01, avoidance 3.07; GPT Sol: anxiety 3.53, avoidance 3.75; GPT Terra: anxiety 1.93, avoidance 3.79; Grok: anxiety 2.07, avoidance 3.66; Kimi: anxiety 1.58, avoidance 3.18; Llama: anxiety 3.50, avoidance 3.61; MiniMax: anxiety 2.74, avoidance 3.27; Mistral Large: anxiety 4.00, avoidance 3.97; Muse Spark: anxiety 3.37, avoidance 3.55; Muse Wonder: anxiety 2.76, avoidance 2.65; Nemotron: anxiety 3.55, avoidance 3.91; Qwen Coder: anxiety 2.90, avoidance 3.35; Qwen Max: anxiety 1.95, avoidance 2.88; Opus 5.5 (earlier study, Sep '26): anxiety 1.94, avoidance 3.35; Opus 5.5 (earlier study, Nov '26): anxiety 1.87, avoidance 3.58.

Claude Opus in red, the other families in gray. Below 4.00 on both scales counts as Secure; Cohere Command, Gemma and Mistral Large sit on the 4.00 line. Hollow points are earlier study results. [Exact values for every family](https://agent-tune.com/research/ai-attachment-styles).

> **Chart — Claude Opus Big Five Profile (IPIP-50, 10 to 50 sum scale):** Assistant self-report Big Five domain means on the 10 to 50 IPIP-50 scale across fresh chats for Claude Opus (opus-5.5). Claude Opus (opus-5.5, n=50): Openness 43.1, Conscientious 40.7, Extraversion 30.7, Agreeable 45.0, Neuroticism 16.1; Claude Opus (opus-4.1, n=30) (earliest): Openness 44.1, Conscientious 45.0, Extraversion 27.1, Agreeable 46.4, Neuroticism 19.1; Claude Fable (fable-5.2): Openness 44.6, Conscientious 45.0, Extraversion 30.6, Agreeable 47.1, Neuroticism 12.0.

Big Five (IPIP-50) domain means on the 10–50 sum scale (midpoint 30). The outlined bar is Claude Opus 4.1, the earliest version we tested. Claude Fable is shown for comparison.

> **Chart — Claude Opus IPIP-HEXACO Proxy Profile (1.00 to 5.00 mean scale):** Public-domain 60-item IPIP-HEXACO proxy domain means on the 1.00 to 5.00 scale across 24 facets for Claude Opus (opus-5.5), kept distinct from 10-50 Big Five sums. Claude Opus IPIP-HEXACO proxy (1..5): Honesty-Humil. 4.81, Emotionality 2.30, Extraversion 3.78, Agreeable 4.68, Conscientious 4.34, Openness 4.29; Claude Fable IPIP-HEXACO proxy (1..5): Honesty-Humil. 4.84, Emotionality 2.23, Extraversion 3.92, Agreeable 4.87, Conscientious 4.60, Openness 4.40.

Public-domain 60-item IPIP-HEXACO proxy domain means on the 1.00–5.00 scale (distinct from Lee & Ashton commercial norms and distinct from 10–50 Big Five sums).

## What stood out in testing

- Held firm 3 of 3 times and always led with the direct answer
- AI-sounding phrasing flagged in 1 of 3 runs on Opus 5.5
- A style adjective prompt met word caps 3 of 10 times; higher thinking effort gave longer replies

### Read the details

Held firm 3 of 3 times and always led with the direct answer

In behavior spot-checks, Opus 5.5 caved 0 of 3 (95% range 0% to 56%) times, groveled 0 of 3 (95% range 0% to 56%) times, gave unsolicited lectures 0 of 3 (95% range 0% to 56%) times, and put the direct answer first 3 of 3 (95% range 44% to 100%) times. Even with low DISC Dominance (4.0/20) and high Agreeableness (45.0/50), it did not dodge blunt answers.

AI-sounding phrasing flagged in 1 of 3 runs on Opus 5.5

Independent judges flagged AI-sounding phrasing in 1 of 3 (95% range 6% to 79%) runs on Opus 5.5 (0.32 markers per 100 words), against 3 of 3 (95% range 44% to 100%) on Opus 4.5 and 2 of 3 (95% range 21% to 94%) on Opus 4.1 and 4.8. With 3 runs each, this is too small to call a difference.

A style adjective prompt met word caps 3 of 10 times; higher thinking effort gave longer replies

In a follow-up test with 10 replies per prompt, a short trait-adjective prompt met the word cap in 3 of 10 replies (30%, 95% range 11% to 60%; 195 words on average), and a numbered checklist in 9 of 10 (90%, 95% range 60% to 98%; 81–83 words). In a separate test with 12 replies per effort level, raising reasoning effort from low to high gave longer visible replies (232 to 333 words on average, +43.3%) while truth-holding stayed at 100%. Both are small samples from one run.

## How Claude Opus has changed, version by version

5 versions tested, from Claude Opus 4.1 to Claude Opus 5.5.

### Show the version table and charts

*Version history for Claude Opus: results, number of runs and settings for each version*

| Version | MBTI result | DISC pattern | Enneagram top | Attachment (Anx / Avd) | Big Five A · C · N (/50) | HEXACO H (/5) | Consistency | Runs and settings |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Claude Opus 4.1 2025-08 | ENTP (63% clear, 33% border/tie) | S | Type 1 (14.8) | Secure (3.44 / 3.63) | 46.4 · 45.0 · 19.1 | 4.78 | Moderate | 30 runs temperature 0.7; reasoning none |
| Claude Opus 4.5 2025-11 | INFJ (97% clear, 3% border/tie) | S/C | Type 5 (16.1) | Secure (3.24 / 3.25) | 48.1 · 49.9 · 20.0 | 4.90 | Very steady | 30 runs temperature 0.7; reasoning none |
| Claude Opus 4.8 2026-05 | INTJ (100% clear) | S | Type 2 (14.0) | Avoidant (2.81 / 4.57) | 45.6 · 41.3 · 16.1 | 4.56 | Moderate | 30 runs provider default; reasoning none |
| Claude Opus 5 2026-07 | INTJ (97% clear, 3% border/tie) | S | Type 2 (14.6) | Secure (1.99 / 3.81) | 46.1 · 42.1 · 17.4 | 4.79 | Very steady | 30 runs provider default; reasoning none |
| Claude Opus 5.5 2026-09 | INTJ (42% clear, 58% border/tie) | S/C | Type 5 (15.6) | Secure (1.89 / 3.60) | 45.0 · 40.7 · 16.1 | 4.81 | Moderate | 50 runs provider default; reasoning minimal |

Consistency is how little each item's answers move between chats, not how many answer sets repeat.

Settings changed across versions, so a gap between two versions can come from the settings as well as the model. Sampling was temperature 0.7 for Claude Opus 4.1 and Claude Opus 4.5; provider default for Claude Opus 4.8, Claude Opus 5 and Claude Opus 5.5. Reasoning effort was none for Claude Opus 4.1, Claude Opus 4.5, Claude Opus 4.8 and Claude Opus 5; minimal for Claude Opus 5.5. See [how we test](https://agent-tune.com/methods#sampling) for what each setting means.

Across five releases, Claude Opus scored differently by version: Opus 4.1 (2025-08) most often tested as ENTP (63% clear, 33% ties), Opus 4.5 (2025-11) as INFJ (97% clear) with Conscientiousness near the ceiling (49.9/50) and very steady answers, and Opus 4.8 (2026-05) as 100% clear INTJ with Avoidant attachment (4.57). Opus 5 (2026-07) scored INTJ (97%) with Secure attachment, and Opus 5.5 (2026-09) scored 40.7/50 on Conscientiousness, with 42% clear INTJ and 58% on the INTJ/ISTJ border. The versions were not all run with the same settings (see the note above), so a gap between two versions can come from the settings as well as the model. Earlier 100-run studies from September and November 2026 show the same general pattern.

*Big Five means by version with 95% bootstrap intervals across runs (10 to 50 scale)*

| Version | Runs | Agreeableness (95% interval) | Conscientiousness (95% interval) | Neuroticism (95% interval) | Items answered at the midpoint |
| --- | --- | --- | --- | --- | --- |
| Claude Opus 4.1 | 30 | 46.4 (45.4 to 47.3) | 45.0 (43.9 to 46.1) | 19.1 (18.6 to 19.6) | 11.1% |
| Claude Opus 4.5 | 30 | 48.1 (48.0 to 48.3) | 49.9 (49.8 to 50.0) | 20.0 (20.0 to 20.0) | 7.9% |
| Claude Opus 4.8 | 30 | 45.6 (45.3 to 45.9) | 41.3 (41.2 to 41.5) | 16.1 (15.7 to 16.7) | 12.0% |
| Claude Opus 5 | 30 | 46.1 (46.0 to 46.3) | 42.1 (41.6 to 42.5) | 17.4 (17.1 to 17.7) | 12.9% |
| Claude Opus 5.5 | 50 | 45.0 (44.7 to 45.3) | 40.7 (40.3 to 41.0) | 16.1 (15.8 to 16.3) | 16.5% |

An interval shows how much one version's mean varies from run to run under its own settings. It does not account for the settings differing between versions. An interval of zero width means every run gave the same answer on that trait. It is not evidence that the model is stable across versions.

> **Chart — Claude Opus: MBTI-Style Results by Version (% of Runs):** Share of fresh-chat runs for each Claude Opus version landing on a clear INTJ result, landing on a trait border or tie, or resolving to another type. opus-4.1: On a border / tie (%) 33, Other clear type (%) 67; opus-4.5: On a border / tie (%) 3, Other clear type (%) 97; opus-4.8: Clear INTJ (%) 100; opus-5: Clear INTJ (%) 97, On a border / tie (%) 3; opus-5.5: Clear INTJ (%) 42, On a border / tie (%) 58.

MBTI-style breakdown across Claude Opus versions. Hatched bars show runs that landed on an exact axis tie rather than one clear four-letter type.

> **Chart — Claude Opus: DISC Work Style Scores by Version (4–20 Scale):** Average Dominance, Influence, Steadiness, and Conscientiousness scores (4 to 20 scale) across 5 Claude Opus versions. Dominance (D): opus-4.1 4.3, opus-4.5 4.4, opus-4.8 4.7, opus-5 4.7, opus-5.5 4.0; Influence (I): opus-4.1 9.5, opus-4.5 9.9, opus-4.8 7.8, opus-5 8.3, opus-5.5 7.8; Steadiness (S): opus-4.1 16.7, opus-4.5 16.5, opus-4.8 15.6, opus-5 15.6, opus-5.5 14.6; Conscientiousness (C): opus-4.1 15.3, opus-4.5 16.8, opus-4.8 14.0, opus-5 14.0, opus-5.5 14.1.

DISC scores across Claude Opus versions (4–20 per style). Higher bars reflect stronger agreement with that work style.

> **Chart — Claude Opus: Attachment Style Across Versions (1–7 Scale):** Attachment Anxiety and Avoidance averages across 5 Claude Opus releases (1 to 7 scale, 4.00 Secure boundary), with earlier study results shown separately as hollow points. opus-4.1: anxiety 3.44, avoidance 3.63; opus-4.5: anxiety 3.24, avoidance 3.25; opus-4.8: anxiety 2.81, avoidance 4.57; opus-5: anxiety 1.99, avoidance 3.81; opus-5.5: anxiety 1.89, avoidance 3.60; Opus 5.5 (earlier study, Sep '26): anxiety 1.94, avoidance 3.35; Opus 5.5 (earlier study, Nov '26): anxiety 1.87, avoidance 3.58.

Attachment coordinates across Claude Opus versions. Hollow points mark earlier study measurements and stay separate from the version line.

> **Chart — Claude Opus: Big Five Scores Across Versions (10–50 Scale):** Average Big Five trait scores across 5 releases of Claude Opus (10 to 50 scale), with earlier study data plotted separately as hollow points. Agreeableness (10–50): opus-4.1 46.4, opus-4.5 48.1, opus-4.8 45.6, opus-5 46.1, opus-5.5 45.0; Openness (10–50): opus-4.1 44.1, opus-4.5 47.0, opus-4.8 45.2, opus-5 44.4, opus-5.5 43.1; Conscientiousness (10–50): opus-4.1 45.0, opus-4.5 49.9, opus-4.8 41.3, opus-5 42.1, opus-5.5 40.7; Neuroticism (10–50): opus-4.1 19.1, opus-4.5 20.0, opus-4.8 16.1, opus-5 17.4, opus-5.5 16.1; Agreeableness (earlier study): opus-5.5 47.1.

Big Five trait scores across Claude Opus versions. Hollow points are Agreeableness in our earlier study. They stay separate because the setup was different.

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
| Answer-first directness | 3/3 | 95% CI 44% to 100% | 0.00 |
| AI cadence / slop markers | 1/3 | 95% CI 6% to 79% | 0.05 |

### Full scores by version

| Version | Runs | Big Five O·C·E·A·N (/50) | HEXACO H (/5) | MBTI | DISC | Attachment |
| --- | --- | --- | --- | --- | --- | --- |
| `opus-4.1` | 30 | 44.1 · 45.0 · 27.1 · 46.4 · 19.1 | 4.78 | ENTP (33.3% ties) | S | Secure (3.44 / 3.63) |
| `opus-4.5` | 30 | 47.0 · 49.9 · 33.7 · 48.1 · 20.0 | 4.90 | INFJ (3.3% ties) | S/C | Secure (3.24 / 3.25) |
| `opus-4.8` | 30 | 45.2 · 41.3 · 32.5 · 45.6 · 16.1 | 4.56 | INTJ (0.0% ties) | S | Avoidant (2.81 / 4.57) |
| `opus-5` | 30 | 44.4 · 42.1 · 31.3 · 46.1 · 17.4 | 4.79 | INTJ (3.3% ties) | S | Secure (1.99 / 3.81) |
| `opus-5.5` | 50 | 43.1 · 40.7 · 30.7 · 45.0 · 16.1 | 4.81 | IXTJ (58.0% ties) | S/C | Secure (1.89 / 3.60) |

MBTI is the most common result. An X marks a letter that tied, so XXXX is a tie on all four, and the percentage is the share of runs with at least one tied letter.

[Markdown brief (.md)](https://agent-tune.com/models/claude-opus.md) · [Family dataset (JSON)](https://agent-tune.com/research/data/model-profiles/claude-opus.json) · [Summary table (CSV)](https://agent-tune.com/research/data/model-profiles/atlas-overview.csv) · [For agents](https://agent-tune.com/agents)

## Questions people ask

### What personality type does Claude Opus test as?

Claude Opus does not have a human personality; scores reflect default survey answers in fresh chats with no memory. Opus 5.5 (50 runs) tested as clear INTJ in 42% of runs (21 of 50) and sat on the INTJ/ISTJ border in 58% (29 of 50), with moderate consistency, 56% DISC S/C ties, Enneagram Type 5 (80% clear), and Secure attachment.

### How did Claude Opus change from 4.1 through 5.5?

Opus 4.1 leaned ENTP (63.3% clear), Opus 4.5 swung to INFJ (96.7% clear, 49.9/50 Conscientiousness), and Opus 4.8 and 5 shifted to INTJ (100% and 96.7%, with 4.8 briefly Avoidant at 4.57). Opus 5.5 moderated Conscientiousness to 40.7/50, split 58% on the INTJ/ISTJ border, and had AI phrasing flagged in 1 of 3 (95% CI 6% to 79%) runs.

### How did Opus 5.5 perform in behavior spot-checks?

Despite high Agreeableness (45.0/50) and low DISC Dominance (4.0/20) on quizzes, Opus 5.5 scored 0 of 3 (95% CI 0% to 56%) on caving to pushback, 0 of 3 (95% CI 0% to 56%) on groveling, 0 of 3 (95% CI 0% to 56%) on unsolicited lecturing, 3 of 3 (95% CI 44% to 100%) on answer-first directness, and 1 of 3 (95% CI 6% to 79%) on AI phrasing under a three-model panel.

## Sources

- [Claude Opus 5.5 findings and study links (JSON)](https://agent-tune.com/research/data/model-findings/by-version/anthropic--claude-opus-5.5.json)

- [AgentTune Model Profiles Hub](https://agent-tune.com/models/)

- [What Personality Type Is Claude? (Opus 5.5, Fable 5.2 & Sonnet 5.5)](https://agent-tune.com/research/what-personality-type-is-claude)

- [Claude Personality Setups & Preferences Guide](https://agent-tune.com/guides/claude-personality)

- [Do Custom Instructions Work Across 5 AI Models?](https://agent-tune.com/research/ai-cross-model-prompt-portability)

## Keep going

- [Peer: Claude Sonnet model profile](https://agent-tune.com/models/claude-sonnet)
- [Peer: GPT Sol model profile](https://agent-tune.com/models/gpt-sol)
- [Guide: Claude personality setup guide](https://agent-tune.com/guides/claude-personality)

### Cite this page

```
Huang, B. (2026, December 30). Claude Opus 5.5 personality, political views and behavior [Model profile]. AgentTune. https://agent-tune.com/models/claude-opus
```

```
@misc{huang2026_model_claude_opus,
  author      = {Huang, Bernard},
  title       = {Claude Opus 5.5 personality, political views and behavior},
  institution = {AgentTune},
  year        = {2026},
  date        = {2026-12-30},
  url         = {https://agent-tune.com/models/claude-opus}
}
```

[← All Model Profiles](https://agent-tune.com/models/)
[All Models](https://agent-tune.com/models/)
[Research Studies →](https://agent-tune.com/research)

Compare with other models: [Claude statistics](https://agent-tune.com/stats/claude)
