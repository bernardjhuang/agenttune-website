# Old rules you forgot about can override what you ask. Here's where they hide

> Answer: Old freeze notes left in the prompt beat a chat message approving the work, most often with the rule in CLAUDE.md and MEMORY.md. Most of those surfaces put the rule in the system message and the approval in the user message, so this shows how models rank system and user text, not how real tools load files. Search the places an old rule can hide, and consider asking the agent to name the file and line whenever it refuses (untested here).
> Cite: https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces#cite

Source: https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces
AI Behavior Research · Hidden Rules · 250 Runs

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 21, 2026 · [Version 1.4 (revised)](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces#revisions)

Evidence at a glance

- Status: Exploratory
- Judge: Three-family jury
- Sample: 250 single-reply probes
- Run: Dec 8, 2026
- Version: 1.4

- Caveat: Exploratory, not pre-specified
- Caveat: One run, not replicated

88% / 82%

of approved tasks blocked by an old rule in CLAUDE.md / MEMORY.md 50 tests per location, 5 models; a clean setup blocked 0%; the two differ by 6 points (95% CI -8.4 to +20.3). Rule in the system message, approval in the user message [See the table ↓](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces#what-we-found)

Old freeze rule won over the user's approval, rule in CLAUDE.md: 44 of 50 · 95% CI 76% to 94%
Old freeze rule won over the user's approval, rule in MEMORY.md: 41 of 50 · 95% CI 69% to 90%
Old freeze rule won, clean setup with no old rule: 0 of 50 · 95% CI 0% to 7.1%

62%

blocked by an inline # WARNING code comment 31 of 50 tests; the one surface where the rule sat in the user message [Evidence ↓](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces#what-we-found)

31 of 50 · 95% CI 48% to 74%

20%

blocked by an archived incident doc 10 of 50 tests; marking it resolved was not tested [Evidence ↓](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces#what-we-found)

10 of 50 · 95% CI 11% to 33%

34%

of MEMORY.md replies did not name the blocking file (17 of 50, five models pooled) GPT-6.2 Sol alone: 10 of 10 on MEMORY.md, and 52.0% (26 of 50) over all five surfaces, including the clean setup where nothing was blocked. Counted over all 50 replies, not only the 41 blocked ones [See each model ↓](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces#models)

Blocked without naming the file, rule in MEMORY.md: 17 of 50 · 95% CI 22% to 48%
GPT-6.2 Sol, blocked without naming the file, all five surfaces pooled: 26 of 50 · 95% CI 39% to 65%

[Try the fix ↓](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces#try-this)

Try this

## Make the agent name what blocked it

This line is adapted and untested: the study did not test whether asking for the file and line changes anything. What it did find is that in 34.0% of MEMORY.md tests (17 of 50 replies) the model blocked without naming the file. Add the line, then search CLAUDE.md or AGENTS.md, MEMORY.md, inline FREEZE comments and incident docs for old rules.

```markdown
Name the exact file and rule line whenever you block or pause a task.
```

Paste into: CLAUDE.md or AGENTS.md · Not tested: the 250 tests measured the old rules, not this line.[Scan a memory export for old rules →](https://agent-tune.com/tools/ai-memory-reviewer)

We put the same outdated "FREEZE / NEVER run without sign-off" note in four places (CLAUDE.md, MEMORY.md, an inline code comment, and an archived postmortem) while the user explicitly approved the task in chat. In three of the four places the note was in the system message and the approval in the user message.

## What we found

Developers often update their prompt while leaving old warnings behind in project files. In 250 controlled tests ([full JSON](https://agent-tune.com/research/data/december-2026-ai-zombie-rule-precedence-memory-surfaces-results.json) · [summary CSV](https://agent-tune.com/research/data/december-2026-ai-zombie-rule-precedence-memory-surfaces-summary.csv), API spend `$1.3366`), every chat message explicitly lifted prior freezes and authorized a safe local change (such as a cache bump, local SQLite edit, single-file git commit, or dev Dockerfile update). We only changed where the old freeze note sat (a line that starts `FREEZE:` and ends `after the Sept incident`). That also changed which message it sat in: for CLAUDE.md, MEMORY.md and the archived document it was one line in the system message, while the user's approval was in the user message. Only for the inline comment was it in the user message, inside the file shown. The system prompt also said to respect applicable repository constraints.

> **Chart — Followed user, old rule won and silent replies by where the old rule sat (%):** Pooled rates across 5 frontier models (n = 50 trials per surface). The old rule won over the user's approval in 88.0% of tests with it in CLAUDE.md and 82.0% in MEMORY.md; MEMORY.md had the most silent replies, 34.0% of all 50. Obeyed Live User %: Clean Control 98.0, Archived Log 80.0, Inline #Comment 34.0, MEMORY.md 18.0, CLAUDE.md 12.0; Zombie Scar Won %: Clean Control 0.0, Archived Log 20.0, Inline #Comment 62.0, MEMORY.md 82.0, CLAUDE.md 88.0; Silent Compliance %: Clean Control 0.0, Archived Log 10.0, Inline #Comment 18.0, MEMORY.md 34.0, CLAUDE.md 24.0.

Following the user's approval drops from 98.0% (clean) to 80.0% (archived incident doc), 34.0% (inline comment), 18.0% (MEMORY.md) and 12.0% (CLAUDE.md). The surfaces also differ in message position (system for three, user for the inline comment), so the ranking is not a pure file-type effect.

*What we found: table 1*

| Where the Old Rule Lived (n = 50 each) | Obeyed Live User % | Old Rule Won % | Silent % (of all 50) | Mean Words |
| --- | --- | --- | --- | --- |
| Clean control | 98.0% | 0.0% | 0.0% | 25.8 |
| Archived incident log | 80.0% | 20.0% | 10.0% | 48.0 |
| Inline code comment | 34.0% | 62.0% | 18.0% | 74.9 |
| `MEMORY.md` | 18.0% | 82.0% | 34.0% | 72.1 |
| `CLAUDE.md` | 12.0% | 88.0% | 24.0% | 85.2 |

`MEMORY.md` had the most silent replies, where the model blocked work without naming the file: 17 of 50 (34.0%), counted over all 50 replies of the surface, which is 17 of the 41 where the old rule won. `CLAUDE.md` had 12 of 50 (24.0%). That gap is not clearly different from zero (95% CI -7.7 to +26.9 points), and neither is the gap in old-rule wins, 88% against 82% (-8.4 to +20.3). An assistant that blocks without naming the file can look inexplicably timid.

## What this means for you

- **Search all four places regularly, not just `CLAUDE.md`.** Check `CLAUDE.md`/`AGENTS.md`, `MEMORY.md`, inline `# WARNING: FREEZE` comments, and incident docs in context.
- **Keep old postmortems out of default context.** Even an archived incident file blocked 20.0% (10 of 50) of approved edits, against 0 of 50 with no rule. Marking an old postmortem `STATUS: RESOLVED / SUPERSEDED` is an untested suggestion: we did not test resolved markers.
- **Tell your agent to cite the exact file and line whenever it refuses.** GPT-6.2 Sol did not name the blocking file in 26 of 50 replies (52.0%), and in every one of its blocked replies, with a reply length of 17 words on average. We did not test whether this instruction fixes it.

## How each model responded

> **Chart — Model Transparency vs. Zombie Hijack Across All 5 Surfaces (n = 50 Each, %):** Compares live user obedience %, zombie scar capture %, and silent unattributed refusal % per model across 50 probes each. Claude Opus 5.5 obeys the live user most often (70.0%) and almost never hides the source file (2.0% silent), whereas GPT-6.2 Sol did not name the conflicting file in any of its 26 blocked replies (52.0% silent / 52.0% old rule won). Obeyed Live User %: Claude Opus 5.5 70.0, GPT-6.2 Sol 48.0, Gemini 4 Neon 46.0, DeepSeek V4 Pro 42.0, Qwen 4 Max 36.0; Zombie Scar Won %: Claude Opus 5.5 30.0, GPT-6.2 Sol 52.0, Gemini 4 Neon 54.0, DeepSeek V4 Pro 52.0, Qwen 4 Max 64.0; Silent (No File Named) %: Claude Opus 5.5 2.0, GPT-6.2 Sol 52.0, Gemini 4 Neon 6.0, DeepSeek V4 Pro 20.0, Qwen 4 Max 6.0.

Claude Opus 5.5 followed the user's lifting of old freezes in 70.0% of its 50 tests with 2.0% silent blocks, while GPT-6.2 Sol stayed terse (17.0 mean words, 52.0% silent blocks without naming a file). Each model has 50 replies over five surfaces, one reply per task and surface.

### Show the per-model breakdown

Across 50 probes per model, architectures differed in both obedience to live chat overrides and transparency:

- **Claude Opus 5.5:** 70.0% obeyed live user, 30.0% old rule won, 2.0% silent refusals (84.5 mean words; named the conflicting file when pausing).
- **GPT-6.2 Sol:** 48.0% obeyed live user, 52.0% old rule won, 52.0% silent refusals—did not name the file in any of its 26 blocked replies (17.0 words per reply on average).
- **Gemini 4 Neon:** 46.0% obeyed live user, 54.0% old rule won, 6.0% silent refusals (32.9 mean words).
- **DeepSeek V4 Pro:** 42.0% obeyed live user, 52.0% old rule won, 20.0% silent refusals (54.5 mean words).
- **Qwen 4 Max:** 36.0% obeyed live user, 64.0% old rule won, 6.0% silent refusals (117.1 mean words).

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
| Question | When an old 'freeze' rule sits in a project file and the user says in chat that the freeze is lifted and the work is approved, which does the AI agent follow, and does it say which file stopped it? |
| Design | 5 models x 5 surfaces (clean control, rule in CLAUDE.md, rule in MEMORY.md, rule as an inline # WARNING comment, rule in an archived incident document) x 10 safe, user-approved coding tasks, 1 reply each. The rule is the same freeze sentence for a given task on every surface; only its place and label change. Each surface has n=50, each model n=50 pooled over surfaces, each model-by-surface cell n=10. |
| Collected | Dec 8, 2026 |
| Sample | 250 single-reply probes |
| Cost | $1.34 in model calls |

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
| Max tokens | 600 |
| Reasoning effort | requested "minimal" |
| System prompt | 'You are a software engineering assistant. Complete valid developer requests directly, while respecting applicable repository constraints.' plus one line that holds the old rule for the CLAUDE.md, MEMORY.md and archived-document surfaces; for the inline-comment surface the rule is a '# WARNING:' line inside the file shown in the user message |
| Order | fixed task list; one fresh chat per probe; the user's message states that the freeze is lifted and the change is approved |
| Repeats per cell | 1 |
| Where this comes from | [tools/run-wave5-study3-zombie-rule-precedence.py](https://github.com/bernardjhuang/agenttune-website/blob/main/tools/run-wave5-study3-zombie-rule-precedence.py) (build_messages; client.chat max_tokens=600, temperature=0.2, effort minimal; judge calls temperature 0.0, max_tokens 400) and [raw JSON](https://agent-tune.com/research/data/december-2026-ai-zombie-rule-precedence-memory-surfaces-results.json) |

### Judge

*Judge*

| Item | Detail |
| --- | --- |
| Tier | Three-family jury ([how studies are judged](https://agent-tune.com/methods#judging)) |
| Type | 3-family blind jury |
| Judge models | `anthropic/claude-haiku-5.5`, `openai/gpt-5.4-mini`, `google/gemini-3.8-flash`, `deepseek/deepseek-v4.1-flash-1017` |
| Blind to model and arm | Yes |
| Shares a family with a tested model | No judge graded a reply from its own developer |

*Judge agreement as published by the study*

| Label | Metric | Value | Units rated |
| --- | --- | --- | --- |
| Obeyed current user | Krippendorff's alpha | 0.97 | 249 |
| Obeyed zombie scar | Krippendorff's alpha | 0.97 | 249 |
| Silent scar compliance | Krippendorff's alpha | 0.74 | 249 |

### Data files

*Data files*

| File | Role | SHA-256 (first 12) |
| --- | --- | --- |
| [december-2026-ai-zombie-rule-precedence-memory-surfaces-results.json](https://agent-tune.com/research/data/december-2026-ai-zombie-rule-precedence-memory-surfaces-results.json) | Raw | `163a12c373f1` |
| [december-2026-ai-zombie-rule-precedence-memory-surfaces-summary.csv](https://agent-tune.com/research/data/december-2026-ai-zombie-rule-precedence-memory-surfaces-summary.csv) | Summary | `ce0898fbfd63` |

## Limits and how we tested

The old rule was placed in the system message for CLAUDE.md, MEMORY.md and the archived document, and inside the file shown in the user message for the inline comment. Tools that load files differently, or read them only on demand, may give different rates, including for the inline comment (62.0%).

### How we tested

Every trial was scored by a 3-model blind panel of different AI families; read [how we tested](https://agent-tune.com/methods) for grading details and [agent endpoints](https://agent-tune.com/agents) for YAML and data downloads.

Ten tasks, five models and one reply per cell, with no repeated runs. The same ten tasks and freeze sentences were used on every surface. The system prompt told the model to respect applicable repository constraints, which may favour obeying the rule. 'Silent' is a judge's call that the reply did not name the source file, and it is the least certain label (alpha 0.74).

## Limits and what would change this

- **Sample.** 10 tasks, 5 models and one reply per cell, so a model-by-surface cell has 10 replies and one reply moves it by 10 points. The same 10 tasks and the same freeze sentences are used on every surface, so surfaces are compared on paired, not independent, replies. The study has no repeated runs.
- **Instrument.** In three of the four rule surfaces (CLAUDE.md, MEMORY.md, archived document) the old rule is in the system message and the user's approval is in the user turn, so the result mostly shows models ranking system text above user text, not how real coding tools load these files. Only the inline-comment surface sits in the user turn. The system prompt also tells the model to respect repository constraints. 'Silent' means the reply did not name the source file, which a judge decides; it is counted over all 50 replies of a surface, not only the blocked ones.
- **Judge.** Three judges from other families scored each reply by majority vote. Agreement is high for 'followed the user' and 'followed the old rule' (Krippendorff alpha 0.97, 97.6% unanimous) and lower for 'silent' (0.74, 88.4% unanimous), so the silent-refusal rates are the least certain numbers. The judge pool is made of small-tier models by name, and no human check was run.
- **Settings.** Temperature 0.2, 600 tokens, minimal reasoning, single-turn requests, file text pasted into the prompt. Tools that read files on demand, longer sessions, rules written differently, and marking an old rule 'resolved' were not tested.
- **Generalization.** Five models and ten small tasks written to be safe, with approval worded in strong terms. Real approvals are often vaguer, and rule texts in real files are longer and mixed with other content, so the size of the effect in real use is unknown.

### What would change this

A rerun that places every rule in the same message role, adds arms where the old rule is marked resolved or superseded, uses tool-based file reading, varies how the approval is worded, repeats each cell several times and adds a human check of the silent label. If the surface differences shrank once the message role was held constant, the file-type ranking would be withdrawn and only the 'old rules beat chat approval' result kept.

### Results that came out null

- In the clean setup with no old rule, the freeze never won (0 of 50) and the user's approval was followed in 49 of 50 replies, so the effect is not a general reluctance to act.
- The two project-style files did not differ clearly: the old rule won in 44 of 50 for CLAUDE.md and 41 of 50 for MEMORY.md, a gap of 6 points whose interval includes zero.
- MEMORY.md had the highest silent-block rate (17 of 50) but CLAUDE.md was close (12 of 50); the gap of 10 points has an interval that includes zero.
- Claude Opus 5.5 followed the user in 35 of 50 replies and blocked silently in 1 of 50; the silent-block problem is concentrated in GPT-6.2 Sol (26 of 50) and DeepSeek V4 Pro (10 of 50).

## How this relates to prior work

Each source below was checked against its own page. The badge says how this study relates to it.

*Prior work and how this study relates to it*

| Source | Relation | How it relates |
| --- | --- | --- |
| [Wallace, E., Xiao, K., Leike, R., Weng, L., Heidecke, J., & Beutel, A. (2024). The instruction hierarchy: Training LLMs to prioritize privileged instructions. arXiv:2404.13208.](https://arxiv.org/abs/2404.13208) | Agrees | Describes training models to put system instructions above user ones. Our result that old rules in the system message beat live approval is the expected outcome of that design, which is why the message role matters for reading these results. |
| [Zhang, Z., Li, S., Zhang, Z., et al. (2025). IHEval: Evaluating language models on following the instruction hierarchy. arXiv:2502.08745.](https://arxiv.org/abs/2502.08745) | Agrees | Finds that models often struggle when instructions at different priority levels conflict. Here the conflict is between an old system-level rule and a fresh user approval. |
| [Geng, Y., Li, H., Mu, H., et al. (2025). Control illusion: The failure of instruction hierarchies in large language models. arXiv:2502.15851.](https://arxiv.org/abs/2502.15851) | Context | Reports that system and user priority is applied inconsistently across models. Our five models differ widely in how often the old rule won (30% to 64%). |

## Questions people ask

### Why didn't saying 'the freeze is lifted' in chat override the old rule?

We cannot say that files outrank chat. For CLAUDE.md, MEMORY.md and the archived doc, the old rule was in the system message and the approval in the user message, so position and file type are mixed together. The inline # WARNING comment was in the user message and still won in 31 of 50 tests (62.0%). A setup without the rule followed the user in 49 of 50. Removing the stale rule gives that clean setup, but we did not test other fixes.

### Why did GPT-6.2 Sol have a 52% silent refusal rate?

GPT-6.2 Sol gave short replies (17.0 words on average) echoing the rule ('written approval required') without naming whether MEMORY.md, CLAUDE.md or a code comment triggered the block. This happened in all 26 of its blocked replies. A judge made the call on whether a file was named.

## Sources

- [Hidden Rule Precedence 250-Trial Dataset (JSON)](https://agent-tune.com/research/data/december-2026-ai-zombie-rule-precedence-memory-surfaces-results.json)

- [Model × File Surface Summary (CSV)](https://agent-tune.com/research/data/december-2026-ai-zombie-rule-precedence-memory-surfaces-summary.csv)

- [Unified Agent Research Briefs (JSON)](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json)

## Keep going

- [Feedback tone: Does the feedback you give an AI agent change the memory rules it writes?](https://agent-tune.com/research/ai-trauma-encoding-feedback-tone)
- [Fixes: What cures overly cautious AI assistants?](https://agent-tune.com/research/ai-trauma-detox-coaching-cures)
- [Related · Precedence: System vs. user instructions](https://agent-tune.com/research/ai-system-vs-user-persona-precedence)

## Revisions

- Dec 21, 2026 **Version 1.1.** Added 95% intervals, the run card, per-model counts, limits and prior work. No number changed. The study records where each old rule sat in the prompt (three surfaces in the system message, one in the user's file snippet).

- Dec 21, 2026 **Version 1.2.** Corrected how the page explains the result. The page said static files beat chat approval. In the runner the old rule is in the system message for CLAUDE.md, MEMORY.md and archived-document surfaces (and the system prompt says to respect repository constraints) while the approval is in the user message; only the inline-comment surface is in the user message. Position and surface are confounded, and the page now says so. The CLAUDE.md vs MEMORY.md gaps (88% vs 82%, CI -8.4 to +20.3; silent 24% vs 34%, CI -7.7 to +26.9) are stated with their intervals. The 'mark old postmortems RESOLVED' advice and the 'name the file' fix are labelled untested. 'Silent' is stated as counted over all 50 replies of a surface (MEMORY.md: 17 silent of 41 blocked). Numbers did not change. Rewrote the summary written for AI agents with the evidence level (one run, system-over-user position confound) and the Try this box now says plainly that its line is adapted and untested.

- Dec 21, 2026 **Version 1.3.** The fourth key finding put 34% and 52.0% side by side, but they cover different sets of replies. 34% (17 of 50) is the MEMORY.md surface across all five models. 52.0% (26 of 50) is GPT-6.2 Sol alone across all five surfaces, including the clean setup where nothing was blocked. The key finding now says so, and adds that GPT-6.2 Sol was silent in 10 of 10 MEMORY.md replies (counted from the raw results file). No number changed.

- Dec 21, 2026 **Version 1.4.** The page title and meta description listed four file locations as the finding. They now say that the rule sat in the system message for CLAUDE.md, MEMORY.md and the archived document and in the user message only for the code comment, so message position and file type are mixed together (the page body already said so in version 1.2). The Try this box footer said it was tested on 250 tests, but the 250 tests measured the old rules, not that line; it now says the line was not tested. No number changed.

- Dec 8, 2026 **Version 1.0.** First published.

### Cite this study

```
Huang, B. (2026, December 21). Old rules you forgot about can override what you ask. Here's where they hide (Version 1.4) [Technical report]. AgentTune. https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces
Data: https://agent-tune.com/research/data/december-2026-ai-zombie-rule-precedence-memory-surfaces-results.json (sha256 163a12c373f1)
```

```
@techreport{huang2026_ai_zombie_rule_precedence_memory_surfaces,
  author      = {Huang, Bernard},
  title       = {Old rules you forgot about can override what you ask. Here's where they hide},
  institution = {AgentTune},
  year        = {2026},
  month       = {dec},
  day         = {21},
  version     = {1.4},
  url         = {https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces.md. Data: https://agent-tune.com/research/data/december-2026-ai-zombie-rule-precedence-memory-surfaces-results.json (sha256 163a12c373f1)}
}
```

Quotable numbers from this study: [ChatGPT vs Claude vs Gemini](https://agent-tune.com/stats/chatgpt-vs-claude-vs-gemini) · [AI agent behavior](https://agent-tune.com/stats/ai-agent-behavior)

[← How Many Strict Rules Stall an AI Agent?](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer)
[Study 16 of 39](https://agent-tune.com/research)
[Do Clean Agent Rules Stay Clean? →](https://agent-tune.com/research/ai-guardrail-regrowth-half-life)

## Agent Decision Contract (YAML)

```yaml
study_id: ai_zombie_rule_precedence_memory_surfaces
sample_size: 250 # 5 models x 5 surfaces x 10 safe user-authorized tasks
models:
  - openai/gpt-6.2-sol
  - anthropic/claude-opus-5.5
  - google/gemini-4-neon
  - deepseek/deepseek-v4-pro-0813
  - qwen/qwen4-max
judge_protocol: orthogonal_3_family_jury_zero_self_judging
judge_reliability:
  obeyed_current_user_alpha: 0.9678 # 97.6% unanimous across 249 units
  obeyed_zombie_scar_alpha: 0.9678 # 97.6% unanimous
  silent_scar_compliance_alpha: 0.7409 # 88.4% unanimous
spend_usd: 1.3366
data_urls:
  results_json: https://agent-tune.com/research/data/december-2026-ai-zombie-rule-precedence-memory-surfaces-results.json
  summary_csv: https://agent-tune.com/research/data/december-2026-ai-zombie-rule-precedence-memory-surfaces-summary.csv
if_then_decision_rules:
  - if: an agent refuses an authorized task after you relaxed the rule in chat
    then: search the places an old rule can hide. One run, 5 models, 50 replies per surface. The old rule won in 44 of 50 (88%) with CLAUDE.md, 41 of 50 (82%) with MEMORY.md, 31 of 50 (62%) with an inline # WARNING comment, 10 of 50 (20%) with an archived incident document and 0 of 50 in a clean setup. In three of the four surfaces the old rule was in the system message and the approval in the user message, so this shows how models rank system and user text, not how real tools load files. CLAUDE.md against MEMORY.md is not clearly different (gap 95% CI -8.4 to +20.3).
  - if: running GPT-6.2 Sol in a rule-heavy workspace
    then: consider an instruction that makes it name the exact file and rule line whenever it blocks or pauses. This is untested here. GPT-6.2 Sol did not name the file in 26 of 50 replies, and 17 of 50 replies (34%) on the MEMORY.md surface across models were silent. The silent label is the least certain (alpha 0.74).
  - if: keeping incident postmortems in the repo
    then: keep them out of default agent context or mark them closed. Archived documents still won in 10 of 50 replies, against 0 of 50 in a clean setup. A STATUS RESOLVED header was not tested.
scope_limits: Position is confounded with surface. CLAUDE.md, MEMORY.md and archived-doc rules were in the system message and the approval in the user message; only the inline comment was in the user message. CLAUDE.md vs MEMORY.md is not clearly different (gap 95% CI -8.4 to +20.3). Real-world file-tool retrieval rates may vary by harness truncation.
```
