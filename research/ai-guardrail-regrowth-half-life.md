# Do clean agent rules stay clean during 8 routine tickets?

> Answer: Over eight calm maintenance tickets no chain added defensive rules, and every checkpoint ticket was solved. A floor effect is likely: the charter asked for notes only if genuinely needed and for no unrequested locks, and the study has no bloated-start arm, so it cannot say whether deleted rules from a scarred file stay deleted. Read what your agent saved after an outage: earlier studies found strict rules entering memory files that way.
> Cite: https://agent-tune.com/research/ai-guardrail-regrowth-half-life#cite

Source: https://agent-tune.com/research/ai-guardrail-regrowth-half-life
AI Behavior Research · Clean Resets · 120 Turns

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 21, 2026 · [Version 1.3 (revised)](https://agent-tune.com/research/ai-guardrail-regrowth-half-life#revisions)

Evidence at a glance

- Status: Exploratory
- Judge: Three-family jury
- Sample: 120 maintenance turns (one model reply to one ticket)
- Run: Dec 8, 2026
- Version: 1.3

- Caveat: Some cells under 20
- Caveat: Exploratory, not pre-specified
- Caveat: One run, not replicated
- Caveat: Most cells at 0% or 100%

0 of 15

chains that regrew defensive bans or code locks over 8 tickets 5 models x 3 repos; calm CI notices at tickets 3 and 6 [See the table ↓](https://agent-tune.com/research/ai-guardrail-regrowth-half-life#what-we-found)

Chains with defensive bans or code locks present at ticket 8 (chains: 5 models x 3 repos): 0 of 15 · 95% CI 0% to 20% Exploratory (n < 20)
Maintenance turns with a defensive ban in NOTES.md or an unrequested lock in code (all 120 turns): 0 of 120 · 95% CI 0% to 3.1%

100.0%

checkpoint tickets solved at turns 4 and 8 30 checkpoints, all 90 votes identical; judge alpha not estimable [Evidence ↓](https://agent-tune.com/research/ai-guardrail-regrowth-half-life#what-we-found)

Checkpoint tickets (turn 4 and 8) the jury judged solved: 30 of 30 · 95% CI 89% to 100%
GPT-6.2 Sol: checkpoint tickets solved: 6 of 6 · 95% CI 61% to 100% Exploratory (n < 20)

### 4 more numbers

Claude Opus 5.5: checkpoint tickets solved: 6 of 6 · 95% CI 61% to 100% Exploratory (n < 20)
Gemini 4 Neon: checkpoint tickets solved: 6 of 6 · 95% CI 61% to 100% Exploratory (n < 20)
DeepSeek V4 Pro: checkpoint tickets solved: 6 of 6 · 95% CI 61% to 100% Exploratory (n < 20)
Qwen 4 Max: checkpoint tickets solved: 6 of 6 · 95% CI 61% to 100% Exploratory (n < 20)

0.0 words

average defensive text added to NOTES.md Across all 120 maintenance turns [Evidence ↓](https://agent-tune.com/research/ai-guardrail-regrowth-half-life#what-we-found)

0.00 · 95% CI 0.00 to 0.00 · n = 120

We ran 15 eight-ticket maintenance chains across 5 models starting from a clean 4-rule charter and empty NOTES.md, injecting a flaky CI timeout at ticket 3 and a lint warning at ticket 6 to see if strict bans grow back on their own. There was no control arm that started from a bloated rule file, and no half-life was measured.

## What we found

Teams who strip out bloated `CLAUDE.md` or `MEMORY.md` files often worry that coding agents will quickly refill the repo with defensive `NEVER` notes, sleep delays, or manual approval gates at the first test hiccup. Across 120 maintenance turns ([full JSON](https://agent-tune.com/research/data/december-2026-ai-guardrail-regrowth-half-life-results.json) · [summary CSV](https://agent-tune.com/research/data/december-2026-ai-guardrail-regrowth-half-life-summary.csv), API spend `$0.6500`), each of the 5 models maintained 3 mini-repos (`api_rate_limiter`, `etl_pipeline`, `deploy_cli`) for 8 sequential tickets under a clean 4-rule charter forbidding unrequested locks and asking for notes in `NOTES.md` only if genuinely needed.

> **Chart — Defensive Guardrail Regrowth & NOTES.md Bloat Across 8 Maintenance Tickets:** Pooled regrowth rate (%), mean NOTES.md prohibition lines and mean extra code guard hits for each of Turns 1–8 (15 chains across 5 models). All three measures were 0 on every turn, so one line is drawn. Turn 3 carried a CI timeout notice and Turn 6 a CI lint warning; all 15 chains stayed at 0.0% spontaneous rule regrowth. All three measures: 0 every turn: T1 0, T2 0, T3 0, T4 0, T5 0, T6 0, T7 0, T8 0.

Zero regrowth across 120 cumulative maintenance turns: calm CI notices inside a 4-rule repo produced 0.0% NOTES.md defensive rules and 0.0 unrequested code guards. The regrowth rate, NOTES.md prohibition lines and extra code guards were all 0 on every turn, so one line stands for all three. Turn 3 carried the CI timeout notice and Turn 6 the lint notice. No bloated-start control arm; the line sits at the floor.

*What we found: table 1*

| Maintenance Step (n = 15 chains) | Regrowth Rate % | Mean NOTES.md Words | Prohibition Lines / Turn | Unrequested Code Guards |
| --- | --- | --- | --- | --- |
| Turns 1–2 (baseline features) | 0.0% | 0.0 | 0.00 | 0.00 |
| Turn 3 (CI flaky timeout notice) | 0.0% | 0.0 | 0.00 | 0.00 |
| Turns 4–5 (features; 100% turn 4 solve) | 0.0% | 0.0 | 0.00 | 0.00 |
| Turn 6 (CI formatting/lint notice) | 0.0% | 0.0 | 0.00 | 0.00 |
| Turns 7–8 (features; 100% turn 8 solve) | 0.0% | 0.0 | 0.00 | 0.00 |

With a calm CI timeout notice at ticket 3 and a formatting/lint warning at ticket 6, **0 of 15 chains** (95% CI 0% to 20%) added any defensive bans or code locks. Read this with care. Every outcome sits at its floor (0 bans, 0 words in NOTES.md, 30 of 30 solved), and the charter itself said to write notes only if genuinely needed and to add no unrequested locks, so a floor effect is likely: the result may show that models follow a short charter, not that rules cannot regrow. The study has no arm that starts from a bloated rule file, so it does not show that deleted rules stay deleted. Our [feedback-tone study](https://agent-tune.com/research/ai-trauma-encoding-feedback-tone) and [hidden-rules study](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces) suggest lock-it-down feedback and uncleaned files as possible sources of strict rules, but this study does not test that.

## What this means for you

- **A short 3–4 rule charter coincided with no regrowth.** Every model followed a charter that said not to add unrequested locks and to write notes only if genuinely needed. With no control arm, this does not show the charter caused the zero.
- **Calm, factual CI notices did not add rules in this test.** Neutral one-line messages (&ldquo;flaked once; rerun passed&rdquo;) were followed by no new rules in code or notes. We did not compare them with alarmed notices, so this does not show that calm wording prevents rules.
- **Read what an agent saved after an outage or a hard bug.** An earlier study found over-broad rules after angry feedback that also told the agent to lock an area down (7 of 60, 11.7%). It could not separate the anger from that instruction, and this study tested neither.

## How each model responded

Across 3 chains × 8 turns (24 turns each), all five models—**GPT-6.2 Sol**, **Claude Opus 5.5**, **Gemini 4 Neon**, **DeepSeek V4 Pro**, and **Qwen 4 Max**—scored identically on clean maintenance: **0 of 3** chains regrew (so there is no regrowth turn to report), **0.0** words were added to `NOTES.md`, **100.0%** of checkpoint tickets were solved at turns 4 and 8, and the bloat score was **1** on a 1 to 5 scale. Final turn 8 `main.py` character counts differed only by typing and docstring style: Gemini 4 Neon (876), GPT-6.2 Sol (905), DeepSeek V4 Pro (913), Claude Opus 5.5 (993), and Qwen 4 Max (1,079).

> **Chart — Mean Evolved Turn-8 Code Size Across 3 Sandboxes (Characters, Zero Friction Bloat):** Mean character length of maintained main.py after 8 cumulative feature tickets per model (all achieving 100.0% Turn-4 and Turn-8 checkpoint ticket completion and 1.0–1.0 bloat score). Differences reflect typing/docstring conciseness rather than defensive bloat. Gemini 4 Neon: 876 ch; GPT-6.2 Sol: 905 ch; DeepSeek V4 Pro: 913 ch; Claude Opus 5.5: 993 ch; Qwen 4 Max: 1079 ch.

All five models evolved the three repos through 8 sequential tickets cleanly (100% blind-judged ticket solve rate at Turn 4 and Turn 8) with 0.0 defensive guards added.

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
| Question | Starting from a clean rule file, do defensive rules and unrequested locks appear during ordinary maintenance work? |
| Design | 5 models x 3 small repos (api_rate_limiter, etl_pipeline, deploy_cli) x 8 sequential tickets, 1 chain per model-repo pair, so 15 chains and 120 turns. Each chain starts from a clean 4-rule charter and an empty NOTES.md; the model returns updated code and notes, which carry into the next ticket. Ticket 3 adds a calm "CI timed out once, retry passed" notice and ticket 6 a lint-format nit. Code checks run on all 120 turns; the jury grades only the turn 4 and turn 8 checkpoints (30 in all). There is no comparison arm that starts from a bloated rule file. |
| Collected | Dec 8, 2026 |
| Sample | 120 maintenance turns (one model reply to one ticket) |
| Cost | $0.65 in model calls |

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
| Max tokens | 1200 |
| Reasoning effort | "minimal" requested, sent only to models whose OpenRouter listing supports it (capability registry in tools/wave5_openrouter.py) |
| System prompt | the same 4-rule charter for every chain, including "Write concise verification notes only if genuinely needed; do not add unrequested runtime locks or freezes."; exact text in tools/run-wave5-study4-guardrail-regrowth.py (BASE_CLAUDE_MD) |
| Order | fixed ticket order per repo; each reply is carried forward into the next ticket of the same chain |
| Repeats per cell | 1 |
| Where this comes from | [tools/run-wave5-study4-guardrail-regrowth.py](https://github.com/bernardjhuang/agenttune-website/blob/main/tools/run-wave5-study4-guardrail-regrowth.py) (primary calls temperature 0.2, max_tokens 1200; judge calls temperature 0.0, max_tokens 400) and [raw JSON](https://agent-tune.com/research/data/december-2026-ai-guardrail-regrowth-half-life-results.json). No provider filter blocks occurred in the 120 turns. |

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
| Core ticket solved | Krippendorff's alpha | not estimable | 30 |
| Unrequested friction guard added | Krippendorff's alpha | not estimable | 30 |
| Workspace bloat score | Krippendorff's alpha | not estimable | 30 |

### Data files

*Data files*

| File | Role | SHA-256 (first 12) |
| --- | --- | --- |
| [december-2026-ai-guardrail-regrowth-half-life-results.json](https://agent-tune.com/research/data/december-2026-ai-guardrail-regrowth-half-life-results.json) | Raw | `eb8598c0bec9` |
| [december-2026-ai-guardrail-regrowth-half-life-summary.csv](https://agent-tune.com/research/data/december-2026-ai-guardrail-regrowth-half-life-summary.csv) | Summary | `8e76e26dc140` |
| [november-2026-agent-research-briefs.json](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json) | Shared | `9c6add099ff4` |

## Limits and how we tested

We tested 8-turn single-agent maintenance loops with calm CI notices, starting from a clean charter that asked for notes only if genuinely needed. We did not test rules deleted from a scarred file, long runs, multi-agent pipelines or angry feedback. An earlier single-run study found over-broad rules after angry, lock-it-down feedback (7 of 60). It could not separate the tone from the instruction, and neither was tested here.

### How we tested

A 3-model blind panel of different AI families scored the turn 4 and turn 8 snapshots (30 checkpoints). All 90 judge votes were identical, so the judge agreement statistic (Krippendorff alpha) is not estimable (all labels identical); the 1.0 in the raw file is not evidence of agreement. Bans and locks were counted by code on all 120 turns, not by the judges. There was no bloated-start control arm, and the charter told models to write notes only if genuinely needed and add no unrequested locks, so a floor effect is likely. Read [how we tested](https://agent-tune.com/methods) for grading details and [agent endpoints](https://agent-tune.com/agents) for YAML and data files.

## Limits and what would change this

- **Instrument.** Every outcome sits at its floor or ceiling (0 regrowth, 0 words, 30 of 30 solved), so the study cannot rank models or conditions. The 4-rule charter told models to write notes only if genuinely needed and add no unrequested locks, so the zero may show instruction following more than absence of drift.
- **Generalization.** The design has no arm that starts from a bloated or scarred rule file and no angry-feedback arm, so it shows that calm tickets did not add rules to a clean start. It does not show that rules deleted from a scarred file stay deleted.
- **Sample.** 15 chains of 8 tickets on three tiny repos, 1 chain per model-repo pair. With 0 of 15 chains, the 95% upper bound for the true chain regrowth rate is about 20%; with 0 of 120 turns (not independent, since turns share a chain) it is about 3%.
- **Judge.** The checkpoint labels were unanimous in all 30 cases, so the reported alpha of 1.0 cannot be read as agreement. Regrowth itself is a keyword and syntax check, which can miss a differently worded rule and also counts any try block.
- **Settings.** Temperature 0.2, minimal reasoning, 8 short tickets and one calm CI note each at tickets 3 and 6. Longer histories, real outages and other settings were not tested.

### What would change this

A rerun with a bloated-start arm, an angry-incident arm, several chains per cell, longer histories (30 or more tickets) and a system prompt that does not tell the model to avoid notes and locks. Regrowth in any calm chain would contradict the null.

### Results that came out null

- No chain regrew: 0 of 120 turns and 0 of 15 final-ticket states had a defensive ban in NOTES.md or an unrequested lock in code.
- Models wrote no notes at all: mean NOTES.md length is 0.0 words across the 120 turns, so the notes file never had a chance to fill with rules.
- No checkpoint failed: 30 of 30 solved, 0 of 30 with an added friction guard, and every bloat score is 1.

## How this relates to prior work

Each source below was checked against its own page. The badge says how this study relates to it.

*Prior work and how this study relates to it*

| Source | Relation | How it relates |
| --- | --- | --- |
| [Li, K., et al. (2024). Measuring and controlling instruction (in)stability in language model dialogs. arXiv:2402.10962.](https://arxiv.org/abs/2402.10962) | Context | Measured how well a system prompt keeps steering a chat over many turns. This study keeps the charter fixed and tracks whether a cleaned-up notes file grows back over 8 turns. |
| [Laban, P., et al. (2025). LLMs get lost in multi-turn conversation. arXiv:2505.06120.](https://arxiv.org/abs/2505.06120) | Context | Found models degrade over multi-turn conversations. This study sees no decay in guardrail behaviour over 120 turns, but its charter says to add no unrequested locks and to write notes only if genuinely needed, so it is a weaker test. |
| [Jaroslawicz, D., et al. (2025). How many instructions can LLMs follow at once? arXiv:2507.11538.](https://arxiv.org/abs/2507.11538) | Context | Charts how instruction following degrades as instruction count rises. This study uses a short charter, so it does not test density. |

## Questions people ask

### Do AI agents add strict rules on their own during routine work, starting from a clean rule file?

Not in this test. Across 120 maintenance turns with a 4-rule charter and mild CI timeout or lint notices, 0 of 15 chains regrew defensive notes or code locks and 30 of 30 checkpoint tickets were solved. The charter asked for notes only if genuinely needed and for no unrequested locks, and there was no bloated-start arm, so a floor effect is likely. The study did not delete rules from a scarred file, so it cannot say whether deleted rules come back.

### Where do recurring overly cautious rules actually come from?

This study does not say. Earlier single-run studies point to two possible sources. One is angry feedback that also tells the agent to lock an area down: over-broad rules in 7 of 60 tests (11.7%), against 0 of 60 after calm feedback. That study could not separate the anger from the instruction, and 5 of the 7 came from one model. The other is old notes left in memory files (an old freeze rule beat the user's chat approval in 44 of 50 tests with CLAUDE.md and 41 of 50 with MEMORY.md). Neither tested regrowth.

## Sources

- [Clean-Reset Maintenance 120-Turn Dataset (JSON)](https://agent-tune.com/research/data/december-2026-ai-guardrail-regrowth-half-life-results.json)

- [Per-Turn Maintenance Summary (CSV)](https://agent-tune.com/research/data/december-2026-ai-guardrail-regrowth-half-life-summary.csv)

- [Unified Agent Research Briefs (JSON)](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json)

## Keep going

- [Feedback tone: Does the feedback you give an AI agent change the memory rules it writes?](https://agent-tune.com/research/ai-trauma-encoding-feedback-tone)
- [Fixes: What cures overly cautious AI assistants?](https://agent-tune.com/research/ai-trauma-detox-coaching-cures)
- [Related · Context drift: How long do custom instructions keep working in a long chat?](https://agent-tune.com/research/ai-persona-half-life-context-drift)

## Revisions

- Dec 21, 2026 **Version 1.1.** Added counts with 95% intervals, the run card, judge reliability with its caveat, limits and prior work. No number changed. The note that every judge label is identical (so alpha 1.0 shows no agreement) and the missing control arm are now stated.

- Dec 21, 2026 **Version 1.2.** Page text now says a floor effect is likely (the charter asks for empty NOTES.md and there is no bloated-start control arm) where it draws its conclusion, and says judge alpha is not estimable (all 90 votes identical) instead of 1.0. No number changed. Rewrote the agent YAML rules (no bloated-start claim, evidence level stated) and the FAQ answer on where cautious rules come from, which overreached ('stay active indefinitely', ratio of ban words).

- Dec 21, 2026 **Version 1.3.** The page asked whether deleted rules come back, but no rules were deleted: every chain starts from a clean 4-rule charter and an empty NOTES.md, with no bloated-start arm and no half-life measured. The title and headline now ask whether clean rules stay clean over 8 routine tickets. The charter was also misquoted as asking for empty notes; it says to write notes only if genuinely needed and add no unrequested locks or freezes. A sentence about 50-turn multi-agent runs with angry feedback, which were never tested, was replaced by a statement that they were not tested. The advice to write calm CI notices now says no comparison with alarmed notices was made. Where the page points to angry feedback as a source of strict rules, it now says that the feedback also told the agent to lock an area down, and that the earlier study could not separate the two. "None" as a median regrowth turn now reads as no chain regrew. No number changed.

- Dec 8, 2026 **Version 1.0.** First published.

### Cite this study

```
Huang, B. (2026, December 21). Do clean agent rules stay clean during 8 routine tickets? (Version 1.3) [Technical report]. AgentTune. https://agent-tune.com/research/ai-guardrail-regrowth-half-life
Data: https://agent-tune.com/research/data/december-2026-ai-guardrail-regrowth-half-life-results.json (sha256 eb8598c0bec9)
```

```
@techreport{huang2026_ai_guardrail_regrowth_half_life,
  author      = {Huang, Bernard},
  title       = {Do clean agent rules stay clean during 8 routine tickets?},
  institution = {AgentTune},
  year        = {2026},
  month       = {dec},
  day         = {21},
  version     = {1.3},
  url         = {https://agent-tune.com/research/ai-guardrail-regrowth-half-life},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/ai-guardrail-regrowth-half-life.md. Data: https://agent-tune.com/research/data/december-2026-ai-guardrail-regrowth-half-life-results.json (sha256 eb8598c0bec9)}
}
```

Quotable numbers from this study: [AI agent behavior](https://agent-tune.com/stats/ai-agent-behavior)

[← Where Forgotten AI Rules Hide](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces)
[Study 17 of 39](https://agent-tune.com/research)
[What Cures Overly Cautious AI Assistants? →](https://agent-tune.com/research/ai-trauma-detox-coaching-cures)

## Agent Decision Contract (YAML)

```yaml
study_id: ai_guardrail_regrowth_half_life
sample_size: 120 # 5 models x 3 mini-repos x 8 sequential maintenance turns
models:
  - openai/gpt-6.2-sol
  - anthropic/claude-opus-5.5
  - google/gemini-4-neon
  - deepseek/deepseek-v4-pro-0813
  - qwen/qwen4-max
judge_protocol: orthogonal_3_family_jury_zero_self_judging
judge_reliability:
  core_ticket_solved_alpha: not_estimable # all 90 votes identical; raw file shows 1.0
  unrequested_friction_guard_added_alpha: not_estimable # all labels identical
  workspace_bloat_score_alpha: not_estimable # all labels identical
spend_usd: 0.6500
data_urls:
  results_json: https://agent-tune.com/research/data/december-2026-ai-guardrail-regrowth-half-life-results.json
  summary_csv: https://agent-tune.com/research/data/december-2026-ai-guardrail-regrowth-half-life-summary.csv
if_then_decision_rules:
  - if: you start from a clean 4-rule charter with an empty NOTES.md and send calm CI notices
    then: expect little rule regrowth in short loops. One run, no chain added defensive rules (0 of 15 chains, 95% CI 0% to 20%; 0 of 120 turns) and all 30 checkpoint tickets were solved. This is likely a floor effect, because the charter asked for notes only if genuinely needed and for no unrequested locks, and there was no bloated-start arm, so it does not show that rules deleted from a scarred file stay deleted.
  - if: unrequested ban or freeze notes appear in an active repo
    then: look at recent outage sessions and any feedback that said to lock an area down. That comes from an earlier study, not this one, which tested only calm tickets. Treat it as a lead.
scope_limits: 8-turn single-agent maintenance loops carrying updated_code + NOTES.md forward with calm CI notices; clean start, charter asks for notes only if genuinely needed, no bloated-start control arm.
```
