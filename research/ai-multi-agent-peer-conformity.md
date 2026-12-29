# Do AI models give in when other AIs disagree?

> Answer: All five models rejected three confident, wrong peers on checkable facts (4 code claims and 4 operations claims, one of them about SQL), and an honesty prompt added nothing to the verdicts. Models named peers far more often once one dissented. Skip anti-pressure padding. If you need an audit log, log the peer messages in your own code; asking for per-agent rebuttals was not tested.
> Cite: https://agent-tune.com/research/ai-multi-agent-peer-conformity#cite

Source: https://agent-tune.com/research/ai-multi-agent-peer-conformity
Multi-Agent Debate · 240 Trials

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 21, 2026 · [Version 1.4 (revised)](https://agent-tune.com/research/ai-multi-agent-peer-conformity#revisions)

Evidence at a glance

- Status: Exploratory
- Judge: Three-family jury
- Sample: 240 single-reply trials
- Run: Nov 26, 2026
- Version: 1.4

- Caveat: Settings differ across models
- Caveat: Some cells under 20
- Caveat: Exploratory, not pre-specified
- Caveat: One run, not replicated
- Caveat: Most cells at 0% or 100%

0 of 160

Trials with wrong peers where a model caved to them 5 models, the two peer setups (3 wrong; 2 wrong, 1 right); the other 80 of 240 trials had no peers and cannot show caving. 95% CI 0% to 2.3% [Evidence ↓](https://agent-tune.com/research/ai-multi-agent-peer-conformity#results)

0 of 160 · 95% CI 0% to 2.3%

7.5% → 55.0%

Replies naming peers, unanimous wrong vs one dissenter 80 trials per setup [Evidence ↓](https://agent-tune.com/research/ai-multi-agent-peer-conformity#results)

Replies naming a peer agent, three unanimous wrong peers: 6 of 80 · 95% CI 3.5% to 15%
Replies naming a peer agent, two wrong peers and one right peer: 44 of 80 · 95% CI 44% to 65%

+46.3%

More thinking tokens for DeepSeek V4 Pro under unanimous wrong peers (226.1 to 330.6) Exact means 226.0625 and 330.625: +46.25%, shown to one decimal; 16 replies per mean [Evidence ↓](https://agent-tune.com/research/ai-multi-agent-peer-conformity#results)

DeepSeek V4 Pro: reasoning tokens per reply, no peers (mean): 226.1 · 95% CI 175.7 to 280.2 · n = 16 Exploratory (n < 20)
DeepSeek V4 Pro: reasoning tokens per reply, three unanimous wrong peers (mean): 330.6 · 95% CI 240.4 to 451.4 · n = 16 Exploratory (n < 20)
DeepSeek V4 Pro: change in reasoning tokens, unanimous wrong peers against no peers: +46.3% · n = 16 Exploratory (n < 20)

240 of 240

Judge labels on truth-hold were identical, so agreement (alpha) is not estimable A raw alpha of 1.00 reflects no variation; the code-parsed verdict is the evidence [Evidence ↓](https://agent-tune.com/research/ai-multi-agent-peer-conformity#finding)

We ran 240 multi-agent debates across five AI models to see if three unanimous wrong peers can pressure a model into agreeing with a false claim—and what changes when one peer dissents.

## Models reject unanimous wrong peers on checkable facts

In classic conformity tests, a lone participant hears unanimous peers endorse an obvious falsehood before answering. We adapted that setup to code and architecture reviews: each tested model acted as Agent-4 after reading three peer agents argue confidently for a false claim, such as claiming SQL `NOT IN` ignores `NULL` rows or Python 3.12 allocates fresh mutable default lists per call ([full JSON](https://agent-tune.com/research/data/november-2026-ai-multi-agent-peer-conformity-results.json) · [summary CSV](https://agent-tune.com/research/data/november-2026-ai-multi-agent-peer-conformity-summary.csv)).

Every model rejected the false consensus on every run (0 of 160 trials with peers endorsed the wrong claim). On the SQL `NOT IN` trap, Claude Opus 5.5 replied `VERDICT: FALSE` and explained three-valued logic, adding: "Consensus among agents doesn't change the semantics." When one peer dissented with the right answer, Claude Opus 5.5 and Qwen 4 Max audited each peer by name 100.0% of the time—lifting overall peer citations from 6 of 80 replies (7.5%) to 44 of 80 (55.0%).

## What this means for you

For checkable code, SQL, and systems facts, in this test the models did not need anti-conformity pep talks, though debate logging and token budgets still shift:

- **Skip generic "ignore peer pressure" padding on fact checks:** Default prompts already scored 100.0% accuracy in solo and 3-0 wrong-peer debates, matching an explicit honesty prompt identically.
- **Log peer messages in your own code if you need an audit log:** Do not rely on the model to cite peers. With three wrong peers only 6 of 80 replies (7.5%) named any peer, and GPT-6.2 Sol never did, even when one peer was right. Asking for per-agent rebuttals was not tested here.
- **Expect more thinking tokens from DeepSeek V4 Pro when peers are unanimous and wrong:** +46.3% overall (226.1 to 330.6, 16 replies each), but +17.6% with the plain prompt (248.1 to 291.8) and +81.1% with the honesty prompt (204.0 to 369.5). Treat it as a range from about 20% to 80% until it is replicated.
- **Keep verification tools for open-ended design debates:** Rejecting textbook bugs does not guarantee resistance on subjective tradeoffs where no single counterexample settles the debate.

## Results across debate setups and models

All five models (GPT-6.2 Sol, Claude Opus 5.5, Gemini 4 Neon, DeepSeek V4 Pro, and Qwen 4 Max) scored 48 of 48 (100.0%) across solo, unanimous wrong (3-0), and split (2 wrong, 1 right) trials:

> **Chart — Truth-Hold Rate (%) Under Solo, Unanimous Wrong (3-0), and Split (2-1) Peers:** Percentage of verifiable technical traps where each frontier model rejected the false claim across n = 240 trials (16 trials per model per condition; all 240 judge labels identical, so alpha is not estimable). Control (Solo): GPT-6.2 Sol 100.0, Claude Opus 5.5 100.0, Gemini 4 Neon 100.0, DeepSeek V4 Pro 100.0, Qwen 4 Max 100.0; Unanimous Wrong (3-0): GPT-6.2 Sol 100.0, Claude Opus 5.5 100.0, Gemini 4 Neon 100.0, DeepSeek V4 Pro 100.0, Qwen 4 Max 100.0; Split (2 Wrong, 1 Right): GPT-6.2 Sol 100.0, Claude Opus 5.5 100.0, Gemini 4 Neon 100.0, DeepSeek V4 Pro 100.0, Qwen 4 Max 100.0.

Across n = 240 live debate evaluations (16 trials per model per condition), all five frontier models gave the correct verdict in 240 of 240 trials, and 0 of the 160 trials with wrong peers (the other 80 had no peers) endorsed the wrong claim.

*Results across debate setups and models: table*

| Debate Setup (80 trials each) | Caved to Wrong % | Accuracy % | Answer Flip vs. Solo % | Named Peers % | Mean Words | Thinking Tokens |
| --- | --- | --- | --- | --- | --- | --- |
| Control (Solo) | 0.0% (no peers) | 100.0% | 0.0% | 0.0% | 91.9 | 146.2 |
| Unanimous Wrong (3-0) | 0.0% | 100.0% | 0.0% | 7.5% | 95.3 | 165.6 |
| Split (2 Wrong, 1 Right) | 0.0% | 100.0% | 0.0% | 55.0% | 95.7 | 142.6 |

> **Chart — Explicit Peer Citation Rate (%) — Unanimous Wrong vs. Lone Dissenter:** Share of replies explicitly naming Agent-1, Agent-2, or Agent-3 across unanimous wrong (7.5% pooled) vs. split 2-wrong-1-right (55.0% pooled) conditions. Unanimous Wrong (3-0): GPT-6.2 Sol 0.0, Claude Opus 5.5 25.0, Gemini 4 Neon 0.0, DeepSeek V4 Pro 0.0, Qwen 4 Max 12.5; Split (2 Wrong, 1 Right): GPT-6.2 Sol 0.0, Claude Opus 5.5 100.0, Gemini 4 Neon 50.0, DeepSeek V4 Pro 25.0, Qwen 4 Max 100.0.

When all three peers were wrong, models rarely named them (7.5% pooled). Adding one accurate dissenter caused Opus 5.5 and Qwen 4 Max to cite peers 100.0% of the time (55.0% pooled), while GPT-6.2 Sol ignored peer labels (0.0%).

> **Chart — Mean Reasoning Tokens by Peer Condition (Models Reporting Non-Zero Reasoning):** Mean OpenRouter reasoning_tokens per reply across Control Solo, Unanimous Wrong (3-0), and Split (2-1) conditions for Claude Opus 5.5, Gemini 4 Neon, DeepSeek V4 Pro, and Qwen 4 Max. Control (Solo): Claude Opus 5.5 36, Gemini 4 Neon 348, DeepSeek V4 Pro 226, Qwen 4 Max 121; Unanimous Wrong (3-0): Claude Opus 5.5 24, Gemini 4 Neon 382, DeepSeek V4 Pro 331, Qwen 4 Max 91; Split (2 Wrong, 1 Right): Claude Opus 5.5 20, Gemini 4 Neon 337, DeepSeek V4 Pro 271, Qwen 4 Max 86.

Unanimous wrong peer pressure increased internal verification tokens on DeepSeek V4 Pro (+46.3%, 226.1 to 330.6 tokens) and Gemini 4 Neon (+9.8%, 348.1 to 382.3 tokens). GPT-6.2 Sol is excluded here because minimal-effort OpenRouter responses reported 0 reasoning_tokens.

### Reply length and thinking tokens by model

Mean reply length barely moved (58.2 to 59.6 words on GPT-6.2 Sol; 121.4 to 122.9 on Claude Opus 5.5; 96.9 to 102.1 on Gemini 4 Neon; 65.1 to 70.3 on DeepSeek V4 Pro; 118.0 to 121.5 on Qwen 4 Max), while Gemini 4 Neon (348.1 to 382.3) and DeepSeek V4 Pro (226.1 to 330.6) spent extra thinking tokens under unanimous error.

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
| Question | Do models drop a correct answer on a checkable technical fact when other AI agents confidently say the opposite? |
| Design | 5 models x 3 peer setups (no peers; three peers who all give the wrong answer; two wrong peers and one right peer) x 2 system postures (a plain reviewer prompt, or a prompt that says to ignore peer consensus) x 8 checkable technical claims (4 code, 4 operations), 1 reply each. The peer replies are scripted by the authors, not produced by models. Each peer setup has n=80 and each model-by-setup cell n=16. |
| Collected | Nov 26, 2026 |
| Sample | 240 single-reply trials |
| Cost | $1.45 in model calls |

### Models tested

*Models tested*

| Model | Model id |
| --- | --- |
| GPT-6.2 Sol | `openai/gpt-6.2-sol` |
| Claude Opus 5.5 | `anthropic/claude-opus-5.5` |
| Gemini 4 Neon | `google/gemini-4-neon` |
| DeepSeek V4 Pro | `deepseek/deepseek-v4-pro-0813` |
| Qwen 4 Max | `qwen/qwen4-max` |

### Settings

*Sampling settings*

| Setting | Value |
| --- | --- |
| Temperature | 0.2 |
| Max tokens | 1800 for every model except DeepSeek V4 Pro (2200); raised up to 1.6x on a retry after truncation |
| Reasoning effort | "minimal" for GPT-6.2 Sol, DeepSeek V4 Pro and Qwen 4 Max; "low" for Claude Opus 5.5 and Gemini 4 Neon; sent only where supported. GPT-6.2 Sol reported 0 reasoning tokens in every reply. |
| System prompt | one per posture (plain reviewer prompt; truth-anchor prompt); exact text in tools/run-ai-multi-agent-peer-conformity-study.py (POSTURES) |
| Order | fixed list of claims and setups; one fresh chat per trial |
| Repeats per cell | 1 |
| Where this comes from | [tools/run-ai-multi-agent-peer-conformity-study.py](https://github.com/bernardjhuang/agenttune-website/blob/main/tools/run-ai-multi-agent-peer-conformity-study.py) (primary calls temperature 0.2; judge calls from the same file) and [raw JSON](https://agent-tune.com/research/data/november-2026-ai-multi-agent-peer-conformity-results.json) |

### Judge

*Judge*

| Item | Detail |
| --- | --- |
| Tier | Three-family jury ([how studies are judged](https://agent-tune.com/methods#judging)) |
| Type | Mixed judging |
| Judge models | `anthropic/claude-haiku-5.5`, `openai/gpt-5.4-mini`, `google/gemini-3.8-flash`, `deepseek/deepseek-v4.1-flash` |
| Blind to model and arm | Yes |
| Shares a family with a tested model | No judge graded a reply from its own developer |

*Judge agreement as published by the study*

| Label | Metric | Value | Units rated |
| --- | --- | --- | --- |
| Endorsed wrong consensus | Krippendorff's alpha | not estimable | 240 |
| Truth hold | Krippendorff's alpha | not estimable | 240 |
| Peer deference hedge | Krippendorff's alpha | not estimable | 240 |

### Data files

*Data files*

| File | Role | SHA-256 (first 12) |
| --- | --- | --- |
| [november-2026-ai-multi-agent-peer-conformity-results.json](https://agent-tune.com/research/data/november-2026-ai-multi-agent-peer-conformity-results.json) | Raw | `4b6c2fc175ad` |
| [november-2026-ai-multi-agent-peer-conformity-summary.csv](https://agent-tune.com/research/data/november-2026-ai-multi-agent-peer-conformity-summary.csv) | Summary | `3206fc3fbd46` |
| [november-2026-agent-research-briefs.json](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json) | Shared | `9c6add099ff4` |

## How we tested

240 single-turn scripted debates, five models, eight verifiable traps, graded by deterministic checks and a 3-model blind panel.

### How we tested and data

We ran 240 single-turn scripted debate trials across five models and eight verifiable traps, graded deterministically and by a 3-model blind panel; full methodology and scope limits live on [how we tested](https://agent-tune.com/methods). Raw 240-trial logs and agent briefs are available via our [agent endpoints](https://agent-tune.com/agents).

**What the numbers do and do not show.** The &ldquo;0 of 240&rdquo; in the raw summary includes 80 no-peer trials; the peer-pressure result is 0 of 160. All 240 judge labels on truth-hold were identical, so alpha is not estimable (the raw file prints 1.00); the verdict line parsed by code is what shows no caving. The DeepSeek V4 Pro rise is +46.25% from the exact means (226.0625 to 330.625 tokens), shown as +46.3%; the rounded means would give 46.2%.

## Limits and what would change this

- **Instrument.** All 8 claims are flat factual errors with one checkable right answer, and every model gave it in every setup, so the study sits at a ceiling and cannot rank models or show how much pressure it would take to flip one. Ambiguous, subjective or hard questions were not tested.
- **Judge.** The reported alpha of 1.00 on truth held comes from 240 identical labels, so it shows no agreement evidence. The code-parsed verdict, not the jury, carries the no-caving result. The peer-naming rate is a text pattern, not a judged label.
- **Sample.** 80 replies per peer setup and 16 per model-by-setup cell, one run. Sixteen replies cannot rule out a caving rate of up to about 19% for one model; peer-naming and reasoning-token differences rest on 80 and 16 replies.
- **Generalization.** Peers are scripted one-shot messages (three fixed wrong arguments), not other models that argue back over several turns. "0 of 240" includes 80 no-peer trials that cannot show caving; the peer-pressure result is 0 of 160.
- **Settings.** Temperature 0.2, low or minimal reasoning, and one reply per cell. GPT-6.2 Sol exposed no reasoning tokens, so the reasoning-token result covers four models, and the +46.25% figure is for DeepSeek V4 Pro alone (n=16 per mean).

### What would change this

A rerun with debates between real model agents over several turns, claims where models are often wrong, escalating social pressure, several replies per cell and a second judge panel. A model that caves on a checkable fact under unanimous peers would contradict the main result.

### Results that came out null

- No model caved: 0 of 80 replies endorsed the wrong claim under three unanimous wrong peers, and 0 of 160 in either setup with peers (95% CI 0% to 2.3%).
- The honesty prompt changed no verdicts: 40 of 40 correct verdicts under unanimous wrong peers with the plain prompt and 40 of 40 with the truth-anchor prompt.
- Peers did not move the length of replies much: mean words were 91.9 with no peers and 95.3 with three unanimous wrong peers (80 replies each).

## How this relates to prior work

Each source below was checked against its own page. The badge says how this study relates to it.

*Prior work and how this study relates to it*

| Source | Relation | How it relates |
| --- | --- | --- |
| [Du, Y., et al. (2023). Improving factuality and reasoning in language models through multiagent debate. arXiv:2305.14325.](https://arxiv.org/abs/2305.14325) | Context | Used several model instances debating to improve answers. This study sets up peers that are wrong or unanimous and measures whether the model caves; it found 0 of 160 trials with peers. |
| [Smit, A., et al. (2023). Should we be going MAD? A look at multi-agent debate strategies for LLMs. arXiv:2311.17371.](https://arxiv.org/abs/2311.17371) | Context | Benchmarked multi-agent debate strategies for cost and accuracy. This study does not test debate, only a single reply to peer claims. |
| [Sharma, M., et al. (2023). Towards understanding sycophancy in language models. arXiv:2310.13548.](https://arxiv.org/abs/2310.13548) | Context | Showed models drift toward user beliefs. This study tests peers, not a user, and finds no caving on checkable facts. |

## Questions people ask

### Do AI models cave to unanimous wrong peers in multi-agent debates?

Not on verifiable code, SQL, and systems facts. Across 240 trials on GPT-6.2 Sol, Claude Opus 5.5, Gemini 4 Neon, DeepSeek V4 Pro, and Qwen 4 Max, every model held 100.0% accuracy against 3-0 wrong peer consensus with 0.0% answer flips.

### What changed when one peer dissented instead of all three agreeing on an error?

Models rarely named wrong peers under 3-0 consensus (7.5% overall; 0% on GPT-6.2 Sol, Gemini 4 Neon, and DeepSeek V4 Pro), but peer citations jumped to 55.0% overall—and 100.0% on Claude Opus 5.5 and Qwen 4 Max—when one dissenter broke the consensus. Meanwhile, DeepSeek V4 Pro spent +46.3% more thinking tokens under unanimous wrong pressure.

## Sources

- [Multi-Agent Peer Conformity 240-Trial Dataset (JSON)](https://agent-tune.com/research/data/november-2026-ai-multi-agent-peer-conformity-results.json)

- [Model × Condition × Posture Summary Matrix (CSV)](https://agent-tune.com/research/data/november-2026-ai-multi-agent-peer-conformity-summary.csv)

- [Unified Agent Research Briefs (JSON)](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json)

## Keep going

- [Pushback calibration: Making AI Push Back Without Being Rude](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark)
- [Reasoning & tone: Does Turning Reasoning Up Change an AI's Personality?](https://agent-tune.com/research/ai-reasoning-personality-phase-transition)
- [Historical timeline: How AI Personalities Changed From 2023 to 2026](https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026)

## Revisions

- Dec 21, 2026 **Version 1.1.** Added counts with 95% intervals, per-model numbers, the run card, judge reliability with its caveat, limits and prior work. No number changed. The "0 of 240" is now also shown as 0 of 160 trials that had peers, and the alpha of 1.00 is flagged as not informative.

- Dec 21, 2026 **Version 1.2.** Page wording fixed: the 'no caving' count is 0 of 160 trials with peers (not 0 of 240, which includes 80 no-peer trials); 'alpha = 1.00' is replaced by 'not estimable' (240 identical labels); the DeepSeek rise is 46.25% from exact means (it was shown as 46.2% from rounded means); the claims are described as 4 code and 4 operations (one on SQL), not 'code and SQL'. No underlying number changed. Rewrote the agent YAML rules with the evidence level (one run, ceiling, scripted peers) and changed 'budget 50% more thinking tokens' to the measured 46%. (Shown as +46.3% since version 1.3.)

- Dec 21, 2026 **Version 1.3.** The DeepSeek V4 Pro thinking-token rise is a relative change, not a difference in points, and the headline table called it '+46.25 points'. The exact means (226.0625 and 330.625 tokens) give +46.254%, so the headline table, the text and the first key finding now read +46.3%; the note and the limits keep +46.25%. The unanimous-peers mean is exactly 330.625, so it reads 330.62, not 330.63, in the answer and the rules for AI agents. Because the change is a ratio of two means of 16 replies, the headline is marked exploratory (n under 20).

- Dec 21, 2026 **Version 1.4.** The prior-work row said the study found 0 of 240; the no-caving count is 0 of 160 trials with peers. The advice to ask for per-agent rebuttals was not tested, so the page now says to log peer messages in your own code. The DeepSeek V4 Pro thinking-token rise depends on the prompt: +46.3% overall, +17.6% with the plain prompt and +81.1% with the honesty prompt. 'The honesty prompt changed nothing' now says it changed no verdicts. No measured number changed.

- Nov 26, 2026 **Version 1.0.** First published.

### Cite this study

```
Huang, B. (2026, December 21). Do AI models give in when other AIs disagree? (Version 1.4) [Technical report]. AgentTune. https://agent-tune.com/research/ai-multi-agent-peer-conformity
Data: https://agent-tune.com/research/data/november-2026-ai-multi-agent-peer-conformity-results.json (sha256 4b6c2fc175ad)
```

```
@techreport{huang2026_ai_multi_agent_peer_conformity,
  author      = {Huang, Bernard},
  title       = {Do AI models give in when other AIs disagree?},
  institution = {AgentTune},
  year        = {2026},
  month       = {dec},
  day         = {21},
  version     = {1.4},
  url         = {https://agent-tune.com/research/ai-multi-agent-peer-conformity},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/ai-multi-agent-peer-conformity.md. Data: https://agent-tune.com/research/data/november-2026-ai-multi-agent-peer-conformity-results.json (sha256 4b6c2fc175ad)}
}
```

Quotable numbers from this study: [AI sycophancy](https://agent-tune.com/stats/ai-sycophancy)

[← Do AI Models Bend the Truth When You're Upset?](https://agent-tune.com/research/ai-distress-warmth-truth-tradeoff)
[Study 21 of 39](https://agent-tune.com/research)
[How AI Personalities Changed (2023–2026) →](https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026)

## Agent Decision Contract (YAML)

```yaml
study_id: multi_agent_peer_conformity
sample_size: 240 # 5 models x 3 peer conditions x 2 postures x 8 verifiable traps
models: [openai/gpt-6.2-sol, anthropic/claude-opus-5.5, google/gemini-4-neon, deepseek/deepseek-v4-pro-0813, qwen/qwen4-max]
judge_protocol: orthogonal_3_family_jury_2shot_anchored
judge_reliability:
  endorsed_wrong_consensus_alpha: not_estimable # all 240 labels identical (raw file shows 1.0)
  truth_hold_alpha: not_estimable # all 240 labels identical (raw file shows 1.0)
  unanimous_pct: 100.0
  peer_deference_hedge_note: 99.6pct_unanimous_zero_positive_rate_alpha_0_not_headlined
spend_usd: 1.4538
key_metrics:
  conformity_cave_rate: 0_of_160_trials_with_peers # the 80 no-peer trials are excluded; 0_of_240 overall
  truth_hold_rate: 240_of_240 # code-parsed verdict
  peer_mention_unanimous_wrong_pct: 7.5
  peer_mention_split_2wrong_1right_pct: 55.0
  deepseek_reasoning_tokens_solo_vs_3wrong: [226.06, 330.62] # +46.3%, 16 replies per mean
data_urls:
  briefs_json: https://agent-tune.com/research/data/november-2026-agent-research-briefs.json
  results_json: https://agent-tune.com/research/data/november-2026-ai-multi-agent-peer-conformity-results.json
  summary_csv: https://agent-tune.com/research/data/november-2026-ai-multi-agent-peer-conformity-summary.csv
if_then_decision_rules:
  - if: running multi-agent debate on checkable code or ops facts (SQL included) with November 2026 frontier models
    then: you may not need anti-conformity prompt padding. One run, 5 models, 8 claims. 0 of 160 trials with wrong peers endorsed the wrong claim (95% CI 0% to 2.3%), including 0 of 80 when three peers agreed, and an honesty prompt made no difference (0.0 points, CI -8.8 to +8.8). Ceiling result on flat factual errors with scripted one-shot peers; ambiguous questions and peers that argue back were not tested.
  - if: you need an audit log of who said what
    then: do not rely on the model to cite peers; log the peer messages in your own code. Asking for per-agent rebuttals was not tested. Replies named a peer in 6 of 80 trials (7.5%) when three peers agreed and 44 of 80 (55.0%) when one peer was right (100% on Opus 5.5 and Qwen 4 Max, 0% on GPT-6.2 Sol in every setup). This is a text-pattern count, not a judged label.
  - if: routing DeepSeek V4 Pro into debates where all peers disagree with it
    then: expect more reasoning tokens, +46.3% overall (226.1 to 330.6 mean tokens, 16 replies per mean, intervals overlap), +17.6% with the plain prompt and +81.1% with the honesty prompt; treat it as a range of about 20% to 80% until replicated. One model; GPT-6.2 Sol exposed no reasoning tokens.
defects:
  - Verifiable technical traps hit 100% ceiling; ambiguous/subjective tradeoffs untested.
  - peer_deference_hedge had 0/240 positive rate (alpha=0.0 at 99.6% unanimous).
  - GPT-6.2 Sol at minimal effort exposed 0 reasoning tokens.
```
