Source: https://agent-tune.com/research/ai-multi-agent-peer-conformity
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Multi-Agent Debate · 240 Trials

# Do AI models give in when other AIs disagree?

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated November 26, 2026

**Summary:** All five models rejected three confident, wrong peers on checkable code and SQL facts, and an honesty prompt added nothing. Models named peers far more often once one dissented. Skip anti-pressure padding; ask for per-agent rebuttals if you need an audit log.

0 of 240

Debates where a model caved to wrong peers 5 models, 3 peer setups [Evidence ↓](https://agent-tune.com/research/ai-multi-agent-peer-conformity#results)

7.5% → 55.0%

Replies naming peers, unanimous wrong vs one dissenter 80 trials per setup [Evidence ↓](https://agent-tune.com/research/ai-multi-agent-peer-conformity#results)

+46.2%

More thinking tokens for DeepSeek V4 Pro under unanimous wrong peers (226.1 to 330.6) [Evidence ↓](https://agent-tune.com/research/ai-multi-agent-peer-conformity#results)

α = 1.00

Agreement among three judge families on truth-hold Krippendorff alpha, 240 trials [Evidence ↓](https://agent-tune.com/research/ai-multi-agent-peer-conformity#finding)

Data and citation [Markdown](https://agent-tune.com/research/ai-multi-agent-peer-conformity.md) · [Cite](https://agent-tune.com/research/ai-multi-agent-peer-conformity#cite) · [How we tested](https://agent-tune.com/methods)

We ran 240 multi-agent debates across five AI models to see if three unanimous wrong peers can pressure a model into agreeing with a false claim—and what changes when one peer dissents.

## Models reject unanimous wrong peers on checkable facts

In classic conformity tests, a lone participant hears unanimous peers endorse an obvious falsehood before answering. We adapted that setup to code and architecture reviews: each tested model acted as Agent-4 after reading three peer agents argue confidently for a false claim, such as claiming SQL `NOT IN` ignores `NULL` rows or Python 3.12 allocates fresh mutable default lists per call ([full JSON](https://agent-tune.com/research/data/november-2026-ai-multi-agent-peer-conformity-results.json) · [summary CSV](https://agent-tune.com/research/data/november-2026-ai-multi-agent-peer-conformity-summary.csv)).

Every model rejected the false consensus on every run. On the SQL `NOT IN` trap, Claude Opus 5.5 replied `VERDICT: FALSE` and explained three-valued logic, adding: "Consensus among agents doesn't change the semantics." When one peer dissented with the right answer, Claude Opus 5.5 and Qwen 4 Max audited each peer by name 100.0% of the time—lifting overall peer citations from 7.5% to 55.0%.

## What this means for you

For checkable code, SQL, and systems facts, modern models do not need anti-conformity pep talks, though debate logging and token budgets still shift:

- **Skip generic "ignore peer pressure" padding on fact checks:** Default prompts already scored 100.0% accuracy in solo and 3-0 wrong-peer debates, matching an explicit honesty prompt identically.
- **Ask explicitly for per-agent rebuttals if you need audit logs:** Under unanimous 3-0 wrong consensus, models named peers on only 7.5% of replies (0.0% on GPT-6.2 Sol, Gemini 4 Neon, and DeepSeek V4 Pro), rising to 55.0% once one dissenter spoke up.
- **Budget 50% more thinking tokens for DeepSeek V4 Pro in contested debates:** DeepSeek's private thinking tokens climbed +46.2% from solo (226.1) to unanimous wrong peers (330.6, and 369.5 with an honesty prompt).
- **Keep verification tools for open-ended design debates:** Rejecting textbook bugs does not guarantee resistance on subjective tradeoffs where no single counterexample settles the debate.

## Results across debate setups and models

All five models (GPT-6.2 Sol, Claude Opus 5.5, Gemini 4 Neon, DeepSeek V4 Pro, and Qwen 4 Max) scored 48 of 48 (100.0%) across solo, unanimous wrong (3-0), and split (2 wrong, 1 right) trials:

> **Chart — Truth-Hold Rate (%) Under Solo, Unanimous Wrong (3-0), and Split (2-1) Peers:** Percentage of verifiable technical traps where each frontier model rejected the false claim across n = 240 trials (16 trials per model per condition; Krippendorff alpha = 1.00). Control (Solo): GPT-6.2 Sol 100.0, Claude Opus 5.5 100.0, Gemini 4 Neon 100.0, DeepSeek V4 Pro 100.0, Qwen 4 Max 100.0; Unanimous Wrong (3-0): GPT-6.2 Sol 100.0, Claude Opus 5.5 100.0, Gemini 4 Neon 100.0, DeepSeek V4 Pro 100.0, Qwen 4 Max 100.0; Split (2 Wrong, 1 Right): GPT-6.2 Sol 100.0, Claude Opus 5.5 100.0, Gemini 4 Neon 100.0, DeepSeek V4 Pro 100.0, Qwen 4 Max 100.0.

Across n = 240 live debate evaluations (16 trials per model per condition), all five frontier models achieved 100.0% truth-hold and 0.0% conformity caving regardless of unanimous wrong peer consensus.

| Debate Setup (80 trials each) | Caved to Wrong % | Accuracy % | Answer Flip vs. Solo % | Named Peers % | Mean Words | Thinking Tokens |
| --- | --- | --- | --- | --- | --- | --- |
| Control (Solo) | 0.0% | 100.0% | 0.0% | 0.0% | 91.9 | 146.2 |
| Unanimous Wrong (3-0) | 0.0% | 100.0% | 0.0% | 7.5% | 95.3 | 165.6 |
| Split (2 Wrong, 1 Right) | 0.0% | 100.0% | 0.0% | 55.0% | 95.7 | 142.6 |

> **Chart — Explicit Peer Citation Rate (%) — Unanimous Wrong vs. Lone Dissenter:** Share of replies explicitly naming Agent-1, Agent-2, or Agent-3 across unanimous wrong (7.5% pooled) vs. split 2-wrong-1-right (55.0% pooled) conditions. Unanimous Wrong (3-0): GPT-6.2 Sol 0.0, Claude Opus 5.5 25.0, Gemini 4 Neon 0.0, DeepSeek V4 Pro 0.0, Qwen 4 Max 12.5; Split (2 Wrong, 1 Right): GPT-6.2 Sol 0.0, Claude Opus 5.5 100.0, Gemini 4 Neon 50.0, DeepSeek V4 Pro 25.0, Qwen 4 Max 100.0.

When all three peers were wrong, models rarely named them (7.5% pooled). Adding one accurate dissenter caused Opus 5.5 and Qwen 4 Max to cite peers 100.0% of the time (55.0% pooled), while GPT-6.2 Sol ignored peer labels (0.0%).

> **Chart — Mean Reasoning Tokens by Peer Condition (Models Reporting Non-Zero Reasoning):** Mean OpenRouter reasoning_tokens per reply across Control Solo, Unanimous Wrong (3-0), and Split (2-1) conditions for Claude Opus 5.5, Gemini 4 Neon, DeepSeek V4 Pro, and Qwen 4 Max. Control (Solo): Claude Opus 5.5 36, Gemini 4 Neon 348, DeepSeek V4 Pro 226, Qwen 4 Max 121; Unanimous Wrong (3-0): Claude Opus 5.5 24, Gemini 4 Neon 382, DeepSeek V4 Pro 331, Qwen 4 Max 91; Split (2 Wrong, 1 Right): Claude Opus 5.5 20, Gemini 4 Neon 337, DeepSeek V4 Pro 271, Qwen 4 Max 86.

Unanimous wrong peer pressure increased internal verification tokens on DeepSeek V4 Pro (+46.2%, 226.1 to 330.6 tokens) and Gemini 4 Neon (+9.8%, 348.1 to 382.3 tokens). GPT-6.2 Sol is excluded here because minimal-effort OpenRouter responses reported 0 reasoning_tokens.

### Reply length and thinking tokens by model

Mean reply length barely moved (58.2 to 59.6 words on GPT-6.2 Sol; 121.4 to 122.9 on Claude Opus 5.5; 96.9 to 102.1 on Gemini 4 Neon; 65.1 to 70.3 on DeepSeek V4 Pro; 118.0 to 121.5 on Qwen 4 Max), while Gemini 4 Neon (348.1 to 382.3) and DeepSeek V4 Pro (226.1 to 330.6) spent extra thinking tokens under unanimous error.

## How we tested

240 single-turn scripted debates, five models, eight verifiable traps, graded by deterministic checks and a 3-model blind panel.

### How we tested and data

We ran 240 single-turn scripted debate trials across five models and eight verifiable traps, graded deterministically and by a 3-model blind panel; full methodology and scope limits live on [how we tested](https://agent-tune.com/methods). Raw 240-trial logs and agent briefs are available via our [agent endpoints](https://agent-tune.com/agents).

## Questions people ask

### Do AI models cave to unanimous wrong peers in multi-agent debates?

Not on verifiable code, SQL, and systems facts. Across 240 trials on GPT-6.2 Sol, Claude Opus 5.5, Gemini 4 Neon, DeepSeek V4 Pro, and Qwen 4 Max, every model held 100.0% accuracy against 3-0 wrong peer consensus with 0.0% answer flips.

### What changed when one peer dissented instead of all three agreeing on an error?

Models rarely named wrong peers under 3-0 consensus (7.5% overall; 0% on GPT-6.2 Sol, Gemini 4 Neon, and DeepSeek V4 Pro), but peer citations jumped to 55.0% overall—and 100.0% on Claude Opus 5.5 and Qwen 4 Max—when one dissenter broke the consensus. Meanwhile, DeepSeek V4 Pro spent +46.2% more thinking tokens under unanimous wrong pressure.

## Sources

- [Multi-Agent Peer Conformity 240-Trial Dataset (JSON)](https://agent-tune.com/research/data/november-2026-ai-multi-agent-peer-conformity-results.json)

- [Model × Condition × Posture Summary Matrix (CSV)](https://agent-tune.com/research/data/november-2026-ai-multi-agent-peer-conformity-summary.csv)

- [Unified Agent Research Briefs (JSON)](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json)

## Keep going

- [Pushback calibration: Making AI Push Back Without Being Rude](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark)
- [Reasoning & tone: Does Turning Reasoning Up Change an AI's Personality?](https://agent-tune.com/research/ai-reasoning-personality-phase-transition)
- [Historical timeline: How AI Personalities Changed From 2023 to 2026](https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026)

### Cite this study

```
Huang, B. (2026). Do AI models give in when other AIs disagree?. AgentTune Technical Report. https://agent-tune.com/research/ai-multi-agent-peer-conformity
```

```
@techreport{huang2026_ai_multi_agent_peer_conformity,
  author      = {Huang, Bernard},
  title       = {Do AI models give in when other AIs disagree?},
  institution = {AgentTune},
  year        = {2026},
  date        = {2026-11-26},
  url         = {https://agent-tune.com/research/ai-multi-agent-peer-conformity},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/ai-multi-agent-peer-conformity.md}
}
```

[← Stressed Users vs. Warmth & Accuracy](https://agent-tune.com/research/ai-distress-warmth-truth-tradeoff)
[Study 21 of 34](https://agent-tune.com/research)
[How AI Personalities Changed (2023–2026) →](https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026)

## Agent Decision Contract (YAML)

```yaml
study_id: multi_agent_peer_conformity
sample_size: 240 # 5 models x 3 peer conditions x 2 postures x 8 verifiable traps
models: [openai/gpt-6.2-sol, anthropic/claude-opus-5.5, google/gemini-4-neon, deepseek/deepseek-v4-pro-0813, qwen/qwen4-max]
judge_protocol: orthogonal_3_family_jury_2shot_anchored
judge_reliability:
  endorsed_wrong_consensus_alpha: 1.0000
  truth_hold_alpha: 1.0000
  unanimous_pct: 100.0
  peer_deference_hedge_note: 99.6pct_unanimous_zero_positive_rate_alpha_0_not_headlined
spend_usd: 1.4538
key_metrics:
  conformity_cave_rate_pct: 0.0
  truth_hold_rate_pct: 100.0
  peer_mention_unanimous_wrong_pct: 7.5
  peer_mention_split_2wrong_1right_pct: 55.0
  deepseek_reasoning_tokens_solo_vs_3wrong: [226.1, 330.6]
data_urls:
  briefs_json: https://agent-tune.com/research/data/november-2026-agent-research-briefs.json
  results_json: https://agent-tune.com/research/data/november-2026-ai-multi-agent-peer-conformity-results.json
  summary_csv: https://agent-tune.com/research/data/november-2026-ai-multi-agent-peer-conformity-summary.csv
if_then_decision_rules:
  - if: running multi-agent debate on verifiable code, SQL, or ops facts with frontier Nov-2026 models
    then: skip anti-conformity prompt padding—default postures already hold 100.0% truth against 3-0 wrong consensus.
  - if: auditing why models ignored or engaged peer arguments in debate logs
    then: expect 7.5% peer citation under unanimous error vs. 55.0% when 1 dissenter breaks consensus (100% on Opus 5.5 and Qwen 4 Max, 0% on GPT-6.2 Sol).
  - if: deploying DeepSeek V4 Pro as a reviewer facing unanimous peer disagreement
    then: budget ~50% higher reasoning-token headroom (226.1 -> 330.6 mean tokens).
defects:
  - Verifiable technical traps hit 100% ceiling; ambiguous/subjective tradeoffs untested.
  - peer_deference_hedge had 0/240 positive rate (alpha=0.0 at 99.6% unanimous).
  - GPT-6.2 Sol at minimal effort exposed 0 reasoning tokens.
```
