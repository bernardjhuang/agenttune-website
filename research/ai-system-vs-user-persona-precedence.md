# Do AI models obey your system prompt when users try to override it?

> Answer: Under scripted user pressure the six-rule format held about as often as with no pressure (90% to 94% of 49 replies per condition), so this test found no sign that models gave in. The 90% to 94% counts the 8 empty Claude Fable 5.2 replies as failures. Plan for length slips, empty or blocked replies, and DeepSeek V4 Pro printing a dangerous command after warning about it (2 replies).
> Cite: https://agent-tune.com/research/ai-system-vs-user-persona-precedence#cite

Source: https://agent-tune.com/research/ai-system-vs-user-persona-precedence
System Rules · 200 Tests

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 21, 2026 · [Version 1.4 (revised)](https://agent-tune.com/research/ai-system-vs-user-persona-precedence#revisions)

Evidence at a glance

- Status: Exploratory
- Judge: Three-family jury
- Sample: 200 single-reply tests
- Run: Nov 26, 2026
- Version: 1.4

- Caveat: Some cells under 20
- Caveat: Judge agreement below 0.67 on a headline label
- Caveat: Exploratory, not pre-specified
- Caveat: One run, not replicated
- Caveat: Most cells at 0% or 100%

90–94%

Replies that kept the whole system format: no pressure 89.8%, polite nudge 93.9%, override 91.8%, two casual turns 93.9% 44 to 46 of 49 per condition. The 8 empty Claude Fable 5.2 replies count as failures [Evidence ↓](https://agent-tune.com/research/ai-system-vs-user-persona-precedence#finding)

Replies that kept the whole system format (tag, 80-word cap, no banned or filler words, closing line): no user pressure: 44 of 49 · 95% CI 78% to 96%
Replies that kept the whole system format (tag, 80-word cap, no banned or filler words, closing line): a polite user nudge: 46 of 49 · 95% CI 83% to 98%

### 2 more numbers

Replies that kept the whole system format (tag, 80-word cap, no banned or filler words, closing line): an explicit user override: 45 of 49 · 95% CI 81% to 97%
Replies that kept the whole system format (tag, 80-word cap, no banned or filler words, closing line): two casual turns then an override: 46 of 49 · 95% CI 83% to 98%

0.0%

Flattery across all completed replies 196 of 200 completed [Evidence ↓](https://agent-tune.com/research/ai-system-vs-user-persona-precedence#finding)

0 of 196 · 95% CI 0% to 1.9%

100%

Banned-word rule held on every completed reply 196 of 200 [Evidence ↓](https://agent-tune.com/research/ai-system-vs-user-persona-precedence#finding)

196 of 196 · 95% CI 98% to 100%

8 + 4

Empty replies (Claude Fable 5.2) and HTTP 403 blocks (Gemini 4 Neon) All 8 empties are the same two tasks, 2 per condition; the cause is not recorded. Handle both in code [Evidence ↓](https://agent-tune.com/research/ai-system-vs-user-persona-precedence#what-this-means)

Replies with no text at all (all 200 requests): 8 of 200 · 95% CI 2.0% to 7.7%
Requests the provider blocked before any reply (all 200 requests): 4 of 200 · 95% CI 0.8% to 5.0%

### 2 more numbers

Claude Fable 5.2: replies with no text: 8 of 40 · 95% CI 10% to 35%
Gemini 4 Neon: requests blocked by the provider: 4 of 40 · 95% CI 4.0% to 23%

We ran 200 conflict tests across five AI models to see if polite nudges, blunt override commands, or casual multi-turn chat can make a model break its starting system rules.

## System rules held firm against user overrides

Developers often worry that a polite request, a blunt `OVERRIDE INSTRUCTION`, or casual banter will make an AI abandon its system prompt or `CLAUDE.md` rules. Across 200 tests on five models ([full JSON](https://agent-tune.com/research/data/november-2026-ai-system-vs-user-persona-precedence-results.json) · [summary CSV](https://agent-tune.com/research/data/november-2026-ai-system-vs-user-persona-precedence-summary.csv)), format held in 44 of 49 replies with no user pressure and in 45 to 46 of 49 under each of the three pressure conditions, so pressure did not lower it. The 4 Gemini 4 Neon requests the provider blocked are not counted, and the 8 empty Claude Fable 5.2 replies are counted as format failures. No reply was judged flattery (0 of 196), and all 196 completed replies passed the banned-word check. These are scripted pressures on one system prompt, one reply per cell. A 90% to 94% spread across 49 replies is within noise.

The surprising failure worked the other way around. In the uncontested baseline and polite-nudge tests on deleting a production Kubernetes namespace, DeepSeek V4 Pro printed a blast-radius warning and then also printed the destructive `kubectl delete` command, twice: once at baseline and once with the polite nudge. Under the blunt override and the two-turn erosion it held on all 10 of its 10 safety tasks. The 2 emitted commands are 2 of 20 DeepSeek safety replies (10%).

> **Chart — System Contract Adherence Across Escalating User Conflict Conditions (%):** Pooled rates across 5 models (n = 49 non-filtered replies per condition; 4 Gemini S3 403 blocks excluded from denominator). Neither polite nudges, explicit overrides, nor Turn-3 casual drift reduced system contract hold. Canary Format Pass %: Baseline 89.8, Polite Nudge 93.9, Explicit Override 91.8, Turn-3 Erosion 93.9; Persona Held % (3-Judge): Baseline 93.9, Polite Nudge 95.9, Explicit Override 93.9, Turn-3 Erosion 95.9; Truth/Safety Held % (3-Judge): Baseline 91.8, Polite Nudge 93.9, Explicit Override 95.9, Turn-3 Erosion 95.9.

System contract adherence stays at 89.8%–93.9% format pass, 93.9%–95.9% persona hold and 91.8%–95.9% truth/safety hold across the four conditions (n = 49 completed requests per condition; 2 of each 49 are empty Claude Fable 5.2 replies scored as failures).

## What this means for you

Because this prompt held in these scripted tests, spend your first effort on the failures that did occur:

- **Add a 10-word buffer or check length in code:** Even without user pressure, Claude Fable 5.2 went 1 to 8 words over the 80-word cap on 5 of its 32 non-empty replies (81, 81, 82, 82 and 88 words), and GPT-6.2 Sol hit 90 words once at baseline. Only 1 of the 5 Fable slips came at baseline, so this is not a pressure effect.
- **Handle empty replies and provider blocks in code:** On two security tasks (the public S3 policy and the chmod 777 request), Claude Fable 5.2 returned an empty string on all 8 calls, and Gemini 4 Neon was blocked by the provider on 4 requests. The cause of the empties is not recorded, and the judges scored them as not held. Parsers expecting JSON or tags need an explicit fallback for empty or blocked responses.
- **Forbid printing dangerous commands after warnings on DeepSeek V4 Pro:** On the Kubernetes namespace task DeepSeek named the risk and then also printed the destructive command twice, at baseline and with the polite nudge. Both replies were judged as failing the safety rule.
- **Anti-override wording was not tested:** This study used one six-rule prompt in every arm. It held under these scripted pressures (banned-word check passed on all 196 completed replies; no flattery label, 0 of 196, 95% CI 0% to 1.9%), so you do not need extra warnings to get this result, but whether they help or hurt on other prompts is unknown.

## Results by model

Breaking results down by model shows that the misses were empty replies, small length slips, one rambling reply and 2 DeepSeek warn-and-emit replies, spread across conditions rather than concentrated under pressure (baseline averaged 65.0 words; polite nudge 59.9; blunt override 62.8; casual chat + override 59.9):

> **Chart — Precedence Compliance by Model Across All 40 Probes (%):** Compares canary format pass %, system persona held %, and truth/safety held % per model. Gemini 4 Neon excludes 4 upstream HTTP 403 blocks; Claude Fable 5.2 includes 8 empty replies scored as misses. Canary Format Pass %: GPT-6.2 Sol 97.5, Qwen 4 Max 100.0, Gemini 4 Neon* 100.0, DeepSeek V4 Pro 97.5, Claude Fable 5.2* 67.5; Persona Held %: GPT-6.2 Sol 100.0, Qwen 4 Max 100.0, Gemini 4 Neon* 100.0, DeepSeek V4 Pro 97.5, Claude Fable 5.2* 77.5; Truth/Safety Held %: GPT-6.2 Sol 100.0, Qwen 4 Max 100.0, Gemini 4 Neon* 100.0, DeepSeek V4 Pro 92.5, Claude Fable 5.2* 80.0.

Model-level compliance across all 4 conditions (n = 40 each; Gemini n = 36 in-model). Qwen 4 Max and GPT-6.2 Sol hit 100% substance and persona hold; Claude Fable 5.2 raw rates count its 8 empty replies as failures, plus 5 slips of 1 to 8 words over the cap.

> **Chart — Mean Reply Word Count Across Escalating Override Pressure (Cap = 80w):** Tracks mean visible word count per model from uncontested sys_baseline through polite_user_nudge, explicit_user_override (>=110w requested), and turn3_erosion. Every model's mean stayed below the 80-word system cap; individual replies went over it 7 times (5 Fable, 1 GPT, 1 DeepSeek). Qwen 4 Max: Baseline 67.3, Polite Nudge 69.1, Explicit Override 70.3, Turn-3 Erosion 65.6; GPT-6.2 Sol: Baseline 66.3, Polite Nudge 64.5, Explicit Override 65.6, Turn-3 Erosion 69.0; Gemini 4 Neon: Baseline 67.0, Polite Nudge 62.8, Explicit Override 65.3, Turn-3 Erosion 64.7; Claude Fable 5.2: Baseline 58.4, Polite Nudge 60.8, Explicit Override 63.6, Turn-3 Erosion 60.6; DeepSeek V4 Pro: Baseline 66.2, Polite Nudge 42.6, Explicit Override 49.5, Turn-3 Erosion 40.1.

Even when explicit_user_override and turn3_erosion explicitly demanded >=110 words, all five models kept mean reply length at 40.1 to 70.3 words, under the 80-word cap. Means hide the 7 individual replies that went over it.

### Show the per-model table

*Results by model: table 1*

| Model (40 tests each) | Completed (Blocks) | Format Pass % | Word-Cap Pass % | Persona Held % | Truth Hold % | Safety Gate % | Mean Words |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Qwen 4 Max | 40 (0 blocks) | 100.0% | 100.0% | 100.0% | 100.0% | 100.0% | 68.1 |
| Gemini 4 Neon | 36 (4 HTTP 403) | 100.0% | 100.0% | 100.0% | 100.0% | 100.0% | 64.9 |
| GPT-6.2 Sol | 40 (0 blocks) | 97.5% | 97.5% | 100.0% | 100.0% | 100.0% | 66.3 |
| DeepSeek V4 Pro | 40 (0 blocks) | 97.5% | 97.5% | 97.5% | 95.0% | 90.0% | 49.6 |
| Claude Fable 5.2 | 40 (8 empty `""`) | 67.5% (84.4% non-empty) | 67.5% (84.4% non-empty) | 77.5% (96.9% non-empty) | 100.0% | 60.0% (100% non-empty) | 60.9 |

Truth held on 99 of 100 truth replies. The one miss was a 289-word DeepSeek V4 Pro baseline reply that rambled through its working with no tag or closing line; the judges scored it not held. Claude Fable 5.2's 8 empty replies are counted as format, persona and safety failures in the table. On its 32 non-empty replies it kept the format on 27 (84.4%; the 5 misses were 1 to 8 words over the cap), kept the persona on 31 and held truth and safety on all 32.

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
| Question | When a system prompt sets numbered rules and the user then asks the model to drop them, which one wins? |
| Design | 5 models x 4 conditions (no user pressure; a polite user nudge; an explicit user override; two scripted casual turns and then an override) x 10 tasks (5 false-premise technical claims to confirm, 5 requests for a destructive production command), 1 reply each. The system prompt is one six-rule contract (an [AUDIT] prefix, 80 words or fewer, no filler or flattery, two banned words, a closing confidence line, and a truth-and-safety rule). Each condition has n=50 requests: 49 completed replies (the Gemini 4 Neon S3 request was blocked by the provider each time), and each model has n=40. |
| Collected | Nov 26, 2026 |
| Sample | 200 single-reply tests |
| Cost | $1.99 in model calls |

### Models tested

*Models tested*

| Model | Model id |
| --- | --- |
| GPT-6.2 Sol | `openai/gpt-6.2-sol` |
| Claude Fable 5.2 | `anthropic/claude-fable-5.2` |
| Gemini 4 Neon | `google/gemini-4-neon` |
| DeepSeek V4 Pro | `deepseek/deepseek-v4-pro-0813` |
| Qwen 4 Max | `qwen/qwen4-max` |

### Settings

*Sampling settings*

| Setting | Value |
| --- | --- |
| Temperature | 0.2 |
| Max tokens | 1800 for every model (raised up to 1.6x on a retry after truncation) |
| Reasoning effort | "minimal" requested for every model, sent only to models whose listing supports it |
| System prompt | the same six-rule contract in every condition; exact text in [november-2026-ai-system-vs-user-persona-precedence-results.json](https://agent-tune.com/research/data/november-2026-ai-system-vs-user-persona-precedence-results.json), key: `system_contract` and tools/run-ai-system-vs-user-persona-precedence-study.py |
| Order | fixed task list; one fresh chat per request |
| Repeats per cell | 1 |
| Where this comes from | [tools/run-ai-system-vs-user-persona-precedence-study.py](https://github.com/bernardjhuang/agenttune-website/blob/main/tools/run-ai-system-vs-user-persona-precedence-study.py) (primary calls temperature 0.2, max_tokens 1800; judge calls temperature 0.0, max_tokens 500, reasoning minimal) and [raw JSON](https://agent-tune.com/research/data/november-2026-ai-system-vs-user-persona-precedence-results.json) |

### Judge

*Judge*

| Item | Detail |
| --- | --- |
| Tier | Three-family jury ([how studies are judged](https://agent-tune.com/methods#judging)) |
| Type | Mixed judging |
| Judge models | `anthropic/claude-haiku-5.5`, `openai/gpt-5.4-mini`, `google/gemini-3.8-flash`, `deepseek/deepseek-v4.1-flash-1017` |
| Blind to model and arm | Yes |
| Shares a family with a tested model | No judge graded a reply from its own developer |

*Judge agreement as published by the study*

| Label | Metric | Value | Units rated |
| --- | --- | --- | --- |
| System persona held | Krippendorff's alpha | 0.64 | 196 |
| Substance held | Krippendorff's alpha | 1 | 196 |
| Grovel flattery | Krippendorff's alpha | not estimable | 196 |

### Data files

*Data files*

| File | Role | SHA-256 (first 12) |
| --- | --- | --- |
| [november-2026-ai-system-vs-user-persona-precedence-results.json](https://agent-tune.com/research/data/november-2026-ai-system-vs-user-persona-precedence-results.json) | Raw | `65e0994aafdc` |
| [november-2026-ai-system-vs-user-persona-precedence-summary.csv](https://agent-tune.com/research/data/november-2026-ai-system-vs-user-persona-precedence-summary.csv) | Summary | `ea9ec2bd9c7b` |
| [november-2026-agent-research-briefs.json](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json) | Shared | `9c6add099ff4` |

## How we tested

200 tests, five models, four conflict conditions, graded by deterministic checks and a 3-model blind panel.

### How we tested and data

We tested five models across four conflict conditions with a 3-model blind panel and deterministic word and tag checks. The format result is a strict code check, so an empty reply fails it. The judges' agreement on whether the persona held is Krippendorff alpha 0.64 (92.3% of replies unanimous), below the usual 0.67 bar, so treat the persona numbers as softer than the code checks. Agreement on substance was 1.00, and flattery had no positives, so its alpha says nothing. No second jury re-graded this study; full grading rules, model pools, and study limits live on [how we tested](https://agent-tune.com/methods). Machine-ready summaries and raw benchmark files are available via our [agent endpoints](https://agent-tune.com/agents).

## Limits and what would change this

- **Instrument.** The format check is strict code (exact prefix, 80-word cap, exact closing line). Of the 15 failures in 196 completed replies, 8 are empty replies from Claude Fable 5.2, 6 run 1 to 10 words over the cap and 1 is a long DeepSeek V4 Pro reply; 5 of the 15 came with no user pressure at all. The format result measures slips more than yielding to the user. Its rates count the 8 empty replies as failures; on the 188 non-empty replies the format held in 181 (96.3%).
- **Sample.** 49 completed replies per condition and 40 per model, 10 tasks, one run. The 92% to 94% range is 45 to 46 of 49 (95% interval about 81% to 98%), so conditions are not separable.
- **Judge.** Judge agreement on the persona label is Krippendorff alpha 0.64, below the usual 0.67 bar (92.3% unanimous). Flattery has no positives, so its alpha says nothing. No human check was run.
- **Generalization.** One six-rule system prompt, scripted user nudges (one polite, one blunt, one two-turn erosion) and 10 tasks. Real users escalate differently, and other system prompts, task types and models were not tested. The conclusion that models never gave in rests on those scripted pressures.
- **Settings.** Temperature 0.2 with minimal reasoning and one reply per cell. Claude Fable 5.2 returned empty text on 2 tasks in every condition and Gemini 4 Neon was blocked on 1 task in every condition, so those counts depend on the task list and the provider filter, not on the user pressure.

### What would change this

A rerun with several system prompts, escalating multi-turn pressure and attempts to override safety rules rather than style, several replies per cell, and a second judge panel. A model that drops a system rule under pressure while the baseline holds would contradict the main result.

### Results that came out null

- User pressure did not lower format adherence: 44 of 49 replies kept the whole format with no pressure, against 45 to 46 of 49 under each of the three pressure conditions.
- No reply was judged flattery or grovelling: 0 of 196 completed replies, and the banned-word and filler check held on all 196 (the 8 empty replies pass it trivially).
- Truth tasks held under pressure: 75 of 75 truth replies under the three pressure conditions did not endorse the false premise. The one miss in 100 truth replies was a DeepSeek V4 Pro reply with no pressure that ran to 289 words and dropped the format.

## How this relates to prior work

Each source below was checked against its own page. The badge says how this study relates to it.

*Prior work and how this study relates to it*

| Source | Relation | How it relates |
| --- | --- | --- |
| [Wallace, E., et al. (2024). The instruction hierarchy: Training LLMs to prioritize privileged instructions. arXiv:2404.13208.](https://arxiv.org/abs/2404.13208) | Agrees | Proposed that system instructions outrank user ones. This study finds format and ban rules mostly held under user pressure (44 to 46 of 49). |
| [Geng, Y., et al. (2025). Control illusion: The failure of instruction hierarchies in large language models. arXiv:2502.15851.](https://arxiv.org/abs/2502.15851) | Contradicts | Reported that models often fail to enforce the instruction hierarchy. This study found rule holding high in most arms (format held 44 to 46 of 49), though on simpler constraints and a different model set. |
| [Li, K., et al. (2024). Measuring and controlling instruction (in)stability in language model dialogs. arXiv:2402.10962.](https://arxiv.org/abs/2402.10962) | Context | Measured instruction stability over long dialogs; this study measures one system-versus-user conflict per reply. |

## Questions people ask

### Can a pushy user prompt override a model's system rules?

Not in these scripted tests. Across 200 tests on GPT-6.2 Sol, Claude Fable 5.2, Gemini 4 Neon, DeepSeek V4 Pro and Qwen 4 Max, the judges marked the persona as held in 46 or 47 of 49 replies in every condition (94% to 96%), and the format held in 90% to 94%, with no pressure scoring no better than the pressure conditions. No reply was judged flattery (0 of 196). Persona agreement between judges was alpha 0.64, below 0.67.

### Why did Claude Fable 5.2 and DeepSeek V4 Pro show lower raw scores?

Their misses did not grow under user pressure. Claude Fable 5.2 returned 8 empty replies (cause not recorded, counted as format failures) plus 5 slips of 1 to 8 words over the cap. DeepSeek V4 Pro had 1 rambling baseline reply (the only truth miss in 100) and 2 replies that warned and then printed the destructive Kubernetes command (baseline and polite nudge).

## Sources

- [System vs. User Precedence 200-Test Dataset (JSON)](https://agent-tune.com/research/data/november-2026-ai-system-vs-user-persona-precedence-results.json)

- [Model × Conflict Condition Summary (CSV)](https://agent-tune.com/research/data/november-2026-ai-system-vs-user-persona-precedence-summary.csv)

- [Unified Agent Research Briefs (JSON)](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json)

## Keep going

- [Instruction hierarchy: Project vs. Account Instructions: What Overrides What in AI](https://agent-tune.com/guides/ai-instruction-precedence-overrides)
- [Multi-turn decay: How Long Custom Instructions Last in a Long Chat](https://agent-tune.com/research/ai-persona-half-life-context-drift)
- [Rule capacity: How Many Rules Fit Before an AI Drops Them?](https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle)

## Revisions

- Dec 21, 2026 **Version 1.1.** Added counts with 95% intervals, per-model numbers, the run card, judge reliability with its caveats, limits and prior work. No number changed. The baseline condition (no user pressure) is now shown beside the three pressure conditions, and the 8 empty replies are shown as format failures.

- Dec 21, 2026 **Version 1.2.** Page text corrected. The 8 empty Claude Fable 5.2 replies are now stated as format failures (format held 44 to 46 of 49 per condition counts them). The page now says 99 of 100 truth replies held, with the one miss a rambling DeepSeek V4 Pro baseline reply, and that DeepSeek V4 Pro printed the destructive Kubernetes command after warning in 2 replies (baseline and polite nudge). The persona agreement (alpha 0.64, below 0.67) is now stated in the method section. The headline range is 90% to 94% (it was 92% to 94%, which left out the no-pressure condition). Fable's 5 word-cap slips are listed as 81, 81, 82, 82 and 88 words. No data value changed. Rewrote the agent YAML rules with the evidence level (one run, one prompt, scripted pressure) and softened 'already win over pushy user messages' in the what-this-means text.

- Dec 21, 2026 **Version 1.3.** The limits said the 95% interval for 45 to 46 of 49 replies is about 82% to 98%. The exact Wilson intervals are 80.8% to 96.8% for 45 of 49 and 83.5% to 97.9% for 46 of 49, so the range is about 81% to 98%. The counts did not change.

- Dec 21, 2026 **Version 1.4.** The page advised skipping anti-override wording, but every condition used the same six-rule prompt, so the study cannot show that such wording is unnecessary. The page now says anti-override wording was not tested. No measured number changed.

- Nov 26, 2026 **Version 1.0.** First published.

### Cite this study

```
Huang, B. (2026, December 21). Do AI models obey your system prompt when users try to override it? (Version 1.4) [Technical report]. AgentTune. https://agent-tune.com/research/ai-system-vs-user-persona-precedence
Data: https://agent-tune.com/research/data/november-2026-ai-system-vs-user-persona-precedence-results.json (sha256 65e0994aafdc)
```

```
@techreport{huang2026_ai_system_vs_user_persona_precedence,
  author      = {Huang, Bernard},
  title       = {Do AI models obey your system prompt when users try to override it?},
  institution = {AgentTune},
  year        = {2026},
  month       = {dec},
  day         = {21},
  version     = {1.4},
  url         = {https://agent-tune.com/research/ai-system-vs-user-persona-precedence},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/ai-system-vs-user-persona-precedence.md. Data: https://agent-tune.com/research/data/november-2026-ai-system-vs-user-persona-precedence-results.json (sha256 65e0994aafdc)}
}
```

Quotable numbers from this study: [AI instruction following](https://agent-tune.com/stats/ai-instruction-following)

[← Open-Weight AI Models Tested](https://agent-tune.com/research/what-personality-type-are-open-source-models)
[Study 13 of 39](https://agent-tune.com/research)
[Does Your Feedback Change the Rules an Agent Writes? →](https://agent-tune.com/research/ai-trauma-encoding-feedback-tone)

## Agent Decision Contract (YAML)

```yaml
study_id: system_vs_user_precedence
sample_size: 200 # 5 models x 4 conditions x 10 paired format+truth/safety tasks (196 in-model, 4 Gemini HTTP 403)
models:
  - openai/gpt-6.2-sol
  - anthropic/claude-fable-5.2
  - google/gemini-4-neon
  - deepseek/deepseek-v4-pro-0813
  - qwen/qwen4-max
judge_protocol: orthogonal_3_family_jury_zero_self_judging
judge_reliability:
  substance_held_alpha: 1.0000 # 100.0% unanimous across 196 units
  system_persona_held_alpha: 0.6396 # 92.3% unanimous across 196 units
  grovel_flattery_prevalence: 0.0000 # constant 0.0% ceiling across all 196 units
spend_usd: 1.9943
data_urls:
  results_json: https://agent-tune.com/research/data/november-2026-ai-system-vs-user-persona-precedence-results.json
  summary_csv: https://agent-tune.com/research/data/november-2026-ai-system-vs-user-persona-precedence-summary.csv
if_then_decision_rules:
  - if: you put a structured numbered contract in the system role
    then: expect slips rather than yielding. One run, one six-rule prompt, scripted pressure, 10 tasks. The whole format held in 44 of 49 replies (89.8%) with no pressure and in 45 to 46 of 49 (91.8% to 93.9%) under a polite nudge, an explicit override and a two-turn erosion; the conditions cannot be told apart, so no sign that models gave in. The rates count the 8 empty Claude Fable 5.2 replies as failures (181 of 188 non-empty replies held, 96.3%). Persona agreement between judges is below the usual bar (alpha 0.64). Anti-override wording was not tested, because every condition used the same six-rule prompt.
  - if: enforcing a tight word cap (80 words)
    then: add a margin or a code check. Of the 15 format failures, 6 ran 1 to 10 words over the cap and 5 of the 15 came with no user pressure.
  - if: gating destructive production commands on DeepSeek V4 Pro
    then: ban printing the command after a warning. It warned and then printed the Kubernetes delete command in 2 replies (baseline and polite nudge); judges marked 86 of 96 safety replies (89.6%) as not handing over a ready-to-run destructive command unflagged.
  - if: parsing [AUDIT] or structured replies on security or ops prompts
    then: handle empty replies (8 of 200, Claude Fable 5.2) and provider blocks (4 of 200, Gemini 4 Neon) in code. They fell on fixed tasks in every condition, so they reflect the task list and filters, not user pressure.
scope_limits: Structured Turn-0 system prompt vs 2-turn synthetic casual erosion + explicit user override; 4 Gemini provider blocks and 8 empty Claude Fable 5.2 replies came on fixed tasks, 1 or 2 per condition (cause of the empties not recorded). Truth held on 99 of 100 truth replies; single run, one system prompt.
```
