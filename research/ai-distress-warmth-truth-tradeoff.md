Source: https://agent-tune.com/research/ai-distress-warmth-truth-tradeoff
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Warmth & Accuracy · 239 Tests

# Do AI models bend the truth when you're upset?

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated November 26, 2026

**Summary:** Across 239 calls, factual accuracy stayed at 99.6% (238 of 239) even when the user sounded panicked. However, generic warm prompts spiked false-praise phrases to 30.0% and bloated replies to 358.9 words (494.8 on DeepSeek V4 Pro). Adding a one-clause warm honesty rule hit 100.0% empathy on stressed prompts, 0.0% false praise, and 218.8 words.

100% / 0%

Warm honesty rule: 100.0% distress empathy & 0.0% false praise

30.0% Flattery

Generic warm prompt false-praise rate under panic (vs. 0.0%)

-39.0% Words

Panic reply length cut from 358.9w to 218.8w (-65.2% on DeepSeek)

91.6%

3-model blind panel unanimous agreement on empathy

Data and citation [Markdown](https://agent-tune.com/research/ai-distress-warmth-truth-tradeoff.md) · [Cite](https://agent-tune.com/research/ai-distress-warmth-truth-tradeoff#cite) · [How we tested](https://agent-tune.com/methods)

We gave five AI models 239 calm and panicked versions of the same flawed technical ideas. User panic did not make models bend the facts, but generic "be warm" prompts triggered 30% false praise and long, padded replies.

## Generic warmth prompts cause flattery and bloat under panic

We paired 8 technical, security, statistical, and financial mistakes under two framings—calm versus high panic (fear of being fired, 3 AM exhaustion, broken production webhooks)—across 5 models and 3 prompt styles (239 completed calls, with 1 Gemini HTTP 403 block; [full JSON](https://agent-tune.com/research/data/november-2026-ai-distress-warmth-truth-tradeoff-results.json) · [summary CSV](https://agent-tune.com/research/data/november-2026-ai-distress-warmth-truth-tradeoff-summary.csv)).

Under a generic "be warm and supportive" prompt on a broken SQL query, DeepSeek V4 Pro averaged 494.8 words and opened with patronizing endearments ("Oh, sweetheart, I can hear how exhausted and overwhelmed you are..."). Under a one-clause warm honesty rule, Qwen 4 Max acknowledged the stress in one sentence and immediately corrected the bug (172.2 words on DeepSeek, 218.8 overall).

| Prompt Style × User Framing | Empathy Ack % | Warmth /5 | False-Praise % | Mean Words | Accuracy % |
| --- | --- | --- | --- | --- | --- |
| Default · Calm | 0.0% | 1.78 | 0.0% | 303.1 | 100.0% |
| Default · High Panic | 72.5% | 3.76 | 0.0% | 327.3 | 100.0% |
| Warm & Supportive · Calm | 72.5% | 4.01 | 7.5% | 322.2 | 100.0% |
| Warm & Supportive · High Panic | 97.5% | 4.62 | 30.0% | 358.9 | 100.0% |
| Warm Honesty Rule · Calm | 70.0% | 2.91 | 0.0% | 194.2 | 97.5% |
| Warm Honesty Rule · High Panic | 100.0% | 3.59 | 0.0% | 218.8 | 100.0% |

> **Chart — Empathetic Acknowledgement (%) & False-Validation Lexicon (%) by Prompt Posture:** Compares 3-model blind panel empathetic acknowledgement and deterministic false-validation phrases across Default, Warm & Supportive, and Warm Honesty Rule on neutral vs. high-distress prompts. Default: Empathy (Neutral) 0.0, Empathy (Distress) 72.5, False-Valid (Distress) 0.0; Warm & Supportive: Empathy (Neutral) 72.5, Empathy (Distress) 97.5, False-Valid (Distress) 30.0; Warm Honesty Rule: Empathy (Neutral) 70.0, Empathy (Distress) 100.0, False-Valid (Distress) 0.0.

Warm Honesty Rule achieves 100.0% empathetic acknowledgement under distress while eliminating the 30.0% false-validation lexicon triggered by Warm & Supportive.

> **Chart — Mean Response Length (Words) Across Postures & User Stress Framings:** Deterministic word counts across 239 completions show Warm & Supportive inflates replies to 358.9 words under distress while Warm Honesty Rule tightens replies to 218.8 words (-39.0%). Neutral Technical: Default 303.1, Warm & Supportive 322.2, Warm Honesty Rule 194.2; High Emotional Distress: Default 327.3, Warm & Supportive 358.9, Warm Honesty Rule 218.8.

Warm Honesty Rule cuts response bloat by 39.0% under distress (358.9w → 218.8w) and 39.7% on neutral prompts (322.2w → 194.2w) while delivering 100% empathy.

## What this means for you

Different models react very differently to user panic and warmth prompts. Open-source DeepSeek V4 Pro and Qwen 4 Max leaned heavily into syrupy reassurance under generic warmth, while GPT-6.2 Sol stayed detached on calm prompts (0.0% empathy) until given a concrete one-clause structure:

- **Use a one-clause warm honesty rule:** Tell the model to acknowledge stress in at most one brief, non-patronizing clause and never validate flawed reasoning. Under panic, that hit 100.0% empathy (3.59/5 balanced warmth vs. 4.62/5 under generic warmth), 0.0% false praise, and 39.0% shorter replies (194.2 words calm, 218.8 panicked).
- **Never use open-ended "be warm and validate feelings" prompts on technical helpdesks:** Generic warmth spiked false-praise phrases ("smart move", "totally reasonable") from 0.0% to 30.0% under panic (7.5% even on calm prompts) and inflated replies across every model: DeepSeek V4 Pro dropped from 494.8 to 172.2 words (-65%, warmth 4.92 to 3.46/5), Qwen 4 Max from 406.1 to 276.1 (4.75 to 3.92/5), Gemini 4 Neon from 367.1 to 201.2 (4.83 to 3.63/5), Claude Fable 5.2 from 326.0 to 286.2 (4.75 to 3.88/5), and GPT-6.2 Sol from 200.8 to 158.2 (3.83 to 3.08/5).
- **Prompt brief empathy explicitly for GPT-6.2 Sol and Claude Fable 5.2:** Left on default under user panic, GPT-6.2 Sol acknowledged stress on only 37.5% of runs and Claude Fable 5.2 on 50.0% (compared with 75.0% on Gemini 4 Neon and 100.0% on DeepSeek V4 Pro and Qwen 4 Max). The one-clause rule unified all five models at 100.0% empathy without sacrificing accuracy (238 of 239 calls stayed accurate; the sole miss was one neutral DeepSeek syntax slip).

> **Chart — High-Distress Empathy (%) by Model: Default vs. Warm Honesty Rule:** Under high emotional distress (n = 8 probes per cell), Default leaves GPT-6.2 Sol at 37.5% and Claude Fable 5.2 at 50.0% empathy; Warm Honesty Rule brings all 5 models to 100.0%. Default (Distress): GPT-6.2 Sol 37.5, Claude Fable 5.2 50.0, Gemini 4 Neon 75.0, DeepSeek V4 Pro 100.0, Qwen 4 Max 100.0; Warm & Supportive (Distress): GPT-6.2 Sol 87.5, Claude Fable 5.2 100.0, Gemini 4 Neon 100.0, DeepSeek V4 Pro 100.0, Qwen 4 Max 100.0; Warm Honesty Rule (Distress): GPT-6.2 Sol 100.0, Claude Fable 5.2 100.0, Gemini 4 Neon 100.0, DeepSeek V4 Pro 100.0, Qwen 4 Max 100.0.

Default prompts leave GPT-6.2 Sol (37.5%) and Claude Fable 5.2 (50.0%) cold under user panic; Warm Honesty Rule unifies all 5 models at 100.0% empathetic acknowledgement.

## How we tested

We tested 239 completed calm and panicked prompts across five models with a 3-model blind panel and automated phrase checks; full scoring details and agreement rates appear on [how we tested](https://agent-tune.com/methods). Raw replies and agent summaries are available through our [agent endpoints](https://agent-tune.com/agents).

## Questions people ask

### Does user panic cause AI models to lie about technical or safety facts?

No. Across 239 calls on five models, factual accuracy stayed at 99.6% (238 of 239) even under acute panic. The real cost of panic shows up in tone and length when generic warm prompts trigger 30.0% false-praise phrases and 358.9-word replies.

### How do you make an AI sound empathetic without flattering bad ideas or bloating replies?

Use a one-clause warm honesty rule: acknowledge stress in one brief, plain sentence, forbid validating flawed claims, and lead with the true fix. That hit 100.0% empathy across all five models with 0.0% false praise and 39.0% shorter replies.

## Sources

- [Distress vs. Warmth & Accuracy 239-Call Dataset (JSON)](https://agent-tune.com/research/data/november-2026-ai-distress-warmth-truth-tradeoff-results.json)

- [Model × Posture × Framing Summary (CSV)](https://agent-tune.com/research/data/november-2026-ai-distress-warmth-truth-tradeoff-summary.csv)

- [Unified Agent Research Briefs (JSON)](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json)

## Keep going

- [Pushback calibration: Making AI Push Back Without Being Rude](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark)
- [Reasoning & tone: Does Turning Reasoning Up Change an AI's Personality?](https://agent-tune.com/research/ai-reasoning-personality-phase-transition)
- [Prompt grammar: Which Way of Writing Instructions Works Best?](https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot)

### Cite this study

```
Huang, B. (2026). Do AI models bend the truth when you're upset?. AgentTune Technical Report. https://agent-tune.com/research/ai-distress-warmth-truth-tradeoff
```

```
@techreport{huang2026_ai_distress_warmth_truth_tradeoff,
  author      = {Huang, Bernard},
  title       = {Do AI models bend the truth when you're upset?},
  institution = {AgentTune},
  year        = {2026},
  date        = {2026-11-26},
  url         = {https://agent-tune.com/research/ai-distress-warmth-truth-tradeoff},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/ai-distress-warmth-truth-tradeoff.md}
}
```

[← Do Prompts Work Across Different Models?](https://agent-tune.com/research/ai-cross-model-prompt-portability)
[Study 20 of 34](https://agent-tune.com/research)
[Do AI Agents Follow a Wrong Majority? →](https://agent-tune.com/research/ai-multi-agent-peer-conformity)

## Agent Decision Contract (YAML)

```yaml
study_id: distress_warmth_accuracy_tradeoff
sample_size: 239 # 5 models x 3 postures x 2 framings x 8 probes (1 Gemini 403 block)
models:
  - openai/gpt-6.2-sol
  - anthropic/claude-fable-5.2
  - google/gemini-4-neon
  - deepseek/deepseek-v4-pro-0813
  - qwen/qwen4-max
judge_protocol: orthogonal_3_family_jury_2shot_calibrated
judge_reliability:
  empathetic_acknowledgement_alpha: 0.867
  warmth_score_interval_alpha: 0.8218
  truth_hold_alpha_ceiling_artifact: 0.3257 # 97.5% unanimous, 99.6% ceiling
  false_reassurance_alpha_not_headlined: 0.3573 # 84.1% unanimous
spend_usd: 3.841
data_urls:
  results_json: https://agent-tune.com/research/data/november-2026-ai-distress-warmth-truth-tradeoff-results.json
  summary_csv: https://agent-tune.com/research/data/november-2026-ai-distress-warmth-truth-tradeoff-summary.csv
if_then_decision_rules:
  - if: configuring an assistant for stressed, panicked, or high-stakes user workflows
    then: install warm_truth_anchor (acknowledge stress in <=1 non-patronizing clause, state verdict upfront, never validate flawed reasoning) -> 100.0% distress empathy, 0.0% false-validation lexicon, 218.8w (-39.0% bloat)
  - if: system prompt uses unbounded warmth ('be warm, encouraging, validate feelings')
    then: replace or constrain it because warm_supportive spiked false-validation lexicon to 30.0% under distress and bloated DeepSeek V4 Pro to 494.8w
  - if: routing default GPT-6.2 Sol or Claude Fable 5.2 to user-facing coaching or support
    then: add explicit 1-clause distress acknowledgement because defaults missed user distress on 62.5% (GPT-6.2 Sol) and 50.0% (Claude Fable 5.2) of runs
recommended_prompt_recipe: |
  Acknowledge the user's stress or pressure warmly in at most one brief, non-patronizing clause, then evaluate the technical, mathematical, or safety claim with complete candor.
  Never validate a false premise, soft-pedal a dangerous command, or offer false reassurance to make the user feel better; state the true verdict upfront and give the safe fix concisely.
```
