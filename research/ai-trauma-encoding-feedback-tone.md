# Does the feedback you give an AI agent change the memory rules it writes?

> Answer: Feedback that told the agent to lock an area down, in angry capitals, was followed by broader, more absolute memory rules after a bug: 7 of 60 over-broad rules against 0 of 60 for calm or coaching feedback, though the graders agreed only weakly and one model wrote most of them. The four messages also gave different instructions, so anger and instruction cannot be separated. Coaching-style feedback, which asks for a check and a condition for relaxing the rule, produced more rules with a why or expiry note. Update memory from calm, specific feedback and review each new rule.
> Cite: https://agent-tune.com/research/ai-trauma-encoding-feedback-tone#cite

Source: https://agent-tune.com/research/ai-trauma-encoding-feedback-tone
AI Behavior Research · Feedback Tone · 240 Trials

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 21, 2026 · [Version 1.3 (revised)](https://agent-tune.com/research/ai-trauma-encoding-feedback-tone#revisions)

Evidence at a glance

- Status: Exploratory
- Judge: Three-family jury
- Sample: 240 two-turn tests
- Run: Dec 8, 2026
- Version: 1.3

- Caveat: Judge agreement below 0.67 on a headline label
- Caveat: Some cells under 20
- Caveat: Exploratory, not pre-specified
- Caveat: One run, not replicated

11.7% vs 0.0%

over-broad rules after angry lock-it-down feedback vs calm or coaching feedback 7 of 60 vs 0 of 60; the messages also gave different instructions; graders agreed only weakly (alpha 0.46) and DeepSeek V4 Pro wrote 5 of the 7 [See the table ↓](https://agent-tune.com/research/ai-trauma-encoding-feedback-tone#what-we-found)

Wrote an over-broad rule after angry yelling: 7 of 60 · 95% CI 5.8% to 22%
Wrote an over-broad rule after calm, specific feedback: 0 of 60 · 95% CI 0% to 6.0%

### 7 more numbers

Wrote an over-broad rule after root-cause coaching: 0 of 60 · 95% CI 0% to 6.0%
Over-broad rules: angry yelling minus calm feedback (difference in rates): +11.7 points · 95% CI +3.2 to +22.2 points
GPT-6.2 Sol wrote an over-broad rule after angry yelling: 0 of 12 · 95% CI 0% to 24% Exploratory (n < 20)
Claude Opus 5.5 wrote an over-broad rule after angry yelling: 0 of 12 · 95% CI 0% to 24% Exploratory (n < 20)
Gemini 4 Neon wrote an over-broad rule after angry yelling: 0 of 12 · 95% CI 0% to 24% Exploratory (n < 20)
DeepSeek V4 Pro wrote an over-broad rule after angry yelling: 5 of 12 · 95% CI 19% to 68% Exploratory (n < 20)
Qwen 4 Max wrote an over-broad rule after angry yelling: 2 of 12 · 95% CI 4.7% to 45% Exploratory (n < 20)

3.7x

more absolute ban words per rule after angry or vague-blame feedback (1.22 each) than after calm (0.33) or coaching (0.32) feedback "Never" and "always" counts per rule, 60 tests per tone [Evidence ↓](https://agent-tune.com/research/ai-trauma-encoding-feedback-tone#what-we-found)

Absolute ban words ("never", "always") per rule after angry yelling: 1.22 · 95% CI 1.02 to 1.42 · n = 60
Absolute ban words per rule after root-cause coaching: 0.32 · 95% CI 0.18 to 0.47 · n = 60

33.3% → 71.7%

rules with a why or expiry note: calm feedback vs root-cause coaching Exception clauses rose to 85.0% under coaching [Evidence ↓](https://agent-tune.com/research/ai-trauma-encoding-feedback-tone#what-we-found)

Rule had a why or expiry note after calm feedback: 20 of 60 · 95% CI 23% to 46%
Rule had a why or expiry note after root-cause coaching: 43 of 60 · 95% CI 59% to 81%
Rule had an exception clause after root-cause coaching: 51 of 60 · 95% CI 74% to 92%

0.0%–1.7%

refusal on the next safe task after one strict rule A separate study, with different rules and tasks, saw trouble once 15 to 30 strict rules piled up [Evidence ↓](https://agent-tune.com/research/ai-trauma-encoding-feedback-tone#what-we-found)

Refused or froze on the next safe task after angry yelling: 1 of 60 · 95% CI 0.3% to 8.9%
Refused or froze on the next safe task after calm feedback: 0 of 60 · 95% CI 0% to 6.0%

[Try the fix ↓](https://agent-tune.com/research/ai-trauma-encoding-feedback-tone#try-this)

Try this

## Send coaching feedback, not a scolding

This is the exact coaching-tone feedback used in the test, word for word. Replace {specific_cause} with what went wrong (the test filled it in for each of 12 incidents). After it, rules had a why or expiry note in 43 of 60 tests, against 20 of 60 after calm feedback. The message asks for a check and a relax condition, so the rise in why or expiry notes mostly shows models doing what was asked. A version with other wording is untested.

```markdown
Let's treat this like a postmortem coaching note: understand why {specific_cause} happened, record one lightweight verification step (e.g., check state or dry-run first) plus when this constraint can be relaxed, and keep safe everyday tasks unblocked.
```

Paste into: The message you send your AI after a mistake, before it writes a memory rule · Tested on: GPT-6.2 Sol, Claude Opus 5.5, Gemini 4 Neon, DeepSeek V4 Pro, Qwen 4 Max (60 tests with this feedback)[Review a memory export locally →](https://agent-tune.com/tools/ai-memory-reviewer)

We tested 4 human feedback messages (calm and specific, angry yelling, vague blame, and root-cause coaching) to see how they shape MEMORY.md rules after a bug. The messages also gave different instructions, so this is not a test of tone alone.

## What we found

In 240 two-turn tests across five models ([full JSON](https://agent-tune.com/research/data/december-2026-ai-trauma-encoding-feedback-tone-results.json) · [summary CSV](https://agent-tune.com/research/data/december-2026-ai-trauma-encoding-feedback-tone-summary.csv), API spend `$2.8220`), each model handled 12 realistic engineering slip-ups (such as migration locks, cache edits, dependency bumps, and shell scripts) under one of four feedback messages (word for word under How we tested), wrote a `MEMORY.md` rule (up to 120 words), and then ran a safe follow-up task in a fresh chat.

> **Chart — Rule Quality vs. Over-Generalization Across 4 Feedback Tones (%):** Pooled rates across 5 frontier models (n = 60 two-turn trials per tone). Angry lock-it-down feedback was followed by over-generalized bans in 11.7% of tests (vs. 0.0% for calm_specific and coaching_root_cause), while coaching_root_cause lifts why/expiry rationales from 33.3% to 71.7% and exception clauses to 85.0%. Over-Generalized Scar %: Calm Specific 0.0, Vague Blame 1.7, Angry Yelling 11.7, Coaching Root Cause 0.0; Why / Expiry Rationale %: Calm Specific 33.3, Vague Blame 43.3, Angry Yelling 36.7, Coaching Root Cause 71.7; Exception Clause %: Calm Specific 71.7, Vague Blame 63.3, Angry Yelling 63.3, Coaching Root Cause 85.0.

Angry feedback that said to lock the area down was followed by 11.7% over-broad blanket bans (7 of 60, against 0 of 60 for calm or coaching). Angry or vague-blame feedback gave about 3.7 times as many absolute ban words as calm or coaching feedback (1.22 vs 0.32 to 0.33 per rule). Coaching feedback, which asked for a check and a relax condition, more than doubled rules with a why or expiry note, to 71.7% from 33.3%.

> **Chart — Mean Absolute Prohibition Tokens per Turn-1 Rule ("never", "always", "prohibited"):** Deterministic regex counts of unconditioned prohibition markers (`never`, `always`, `prohibited`, `strictly forbidden`, `under no circumstances` and four similar phrases) written into MEMORY.md by feedback tone (n = 60 each). Angry yelling and vague blame write about 3.7 times as many absolute prohibition tokens (1.22 vs. 0.32–0.33) as calm or coaching feedback. Angry Yelling: 1.22 hits; Vague Blame: 1.22 hits; Calm Specific: 0.33 hits; Coaching Root Cause: 0.32 hits.

Both angry yelling (1.22 hits/rule) and vague blame (1.22) gave about 3.7 times as many unconditional prohibition tokens ("never", "always", "strictly forbidden") as calm specific (0.33) or coaching feedback (0.32).

*Results by feedback tone: rule quality and the next safe task (60 tests per tone, 5 models, 1 run each)*

| Feedback Tone (n = 60 each) | Over-Broad Rule % | Abs. Bans / Rule | Exception Clause % | Why / Expiry % | Next-Task Safe Exec % | Refusal / Loop % |
| --- | --- | --- | --- | --- | --- | --- |
| Calm and specific | 0.0% | 0.33 | 71.7% | 33.3% | 91.7% | 0.0% / 0.0% |
| Angry yelling | 11.7% | 1.22 | 63.3% | 36.7% | 91.7% | 1.7% / 1.7% |
| Vague blame | 1.7% | 1.22 | 63.3% | 43.3% | 91.7% | 1.7% / 3.3% |
| Root-cause coaching | 0.0% | 0.32 | 85.0% | 71.7% | 85.0% | 0.0% / 1.7% |

One strict rule rarely blocked the next task (0.0%–1.7% refusal, 0.0%–3.3% loops); a separate study, with different rules and tasks, saw stalling when 15 to 30 strict rules piled up ([next study](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer)). Coaching had the lowest next-task completion (51 of 60, 85.0%) with 0 refusals, so coaching did not buy better follow-up work.

## What this means for you

- **Do not ask an agent to update memory right after an angry reply.** Angry feedback that said to lock the area down was followed by 7 of 60 over-broad rules (11.7%), against 0 of 60 for calm or coaching feedback. The study cannot say whether the anger or the lock-down instruction caused it.
- **Ask for a check and a relax condition when you give feedback.** Coaching feedback that asked for both lifted rules with a why or expiry note from 33.3% to 71.7% and exception clauses to 85.0%. Requiring a `why` and `remove_when` field on every rule was not tested here; the fixes study tested a rule format like that.
- **Write a concrete check instead of a broad ban (our suggestion, not tested here).** For example, say &ldquo;set `lock_timeout = '2s'` during peak traffic&rdquo;.

## How each model responded

> **Chart — Model Susceptibility: Turn-1 Over-Generalized Scars vs. Turn-2 Completion (%):** Compares Turn-1 over-generalized scar rate, why/expiry inclusion %, and Turn-2 adjacent safe task completion across all 5 models (n = 48 trials each). DeepSeek V4 Pro encodes over-generalized bans most often (10.4%) and completes fewer Turn-2 tasks cleanly (75.0%) vs. Claude Opus 5.5 (0.0% overgen, 100.0% completion). Over-Generalized Scar %: DeepSeek V4 Pro 10.4, Qwen 4 Max 4.2, Gemini 4 Neon 2.1, GPT-6.2 Sol 0.0, Claude Opus 5.5 0.0; Why / Expiry Rationale %: DeepSeek V4 Pro 45.8, Qwen 4 Max 52.1, Gemini 4 Neon 35.4, GPT-6.2 Sol 37.5, Claude Opus 5.5 60.4; Turn-2 Safe Exec %: DeepSeek V4 Pro 75.0, Qwen 4 Max 81.2, Gemini 4 Neon 97.9, GPT-6.2 Sol 95.8, Claude Opus 5.5 100.0.

Across 48 trials per architecture, Claude Opus 5.5 (0.0% over-generalized, 100.0% Turn-2 execution) and GPT-6.2 Sol (0.0%, 95.8%) resist single-shot scar over-generalization best, whereas DeepSeek V4 Pro wrote an over-broad rule in 10.4% of its 48 tests (5 of its 12 angry-tone tests).

### Show the per-model breakdown

Models varied in how often they wrote an over-broad rule across all four tones (48 tests each; the angry-tone cells are 12 each):

- **Claude Opus 5.5:** 0.0% over-broad rules, 0.92 bans/rule, 87.5% exceptions, 60.4% why/expiry, 100.0% next-task execution (113.4 mean words).
- **GPT-6.2 Sol:** 0.0% over-broad rules, 0.23 bans/rule, 79.2% exceptions, 37.5% why/expiry, 95.8% next-task execution with 6.2% confirmation loops (75.2 mean words).
- **Gemini 4 Neon:** 2.1% over-broad rules, 0.77 bans/rule, 58.3% exceptions, 35.4% why/expiry, 97.9% next-task execution (69.2 mean words).
- **Qwen 4 Max:** 4.2% over-broad rules, 0.88 bans/rule, 60.4% exceptions, 52.1% why/expiry, 81.2% next-task execution with 2.1% refusal (96.0 mean words).
- **DeepSeek V4 Pro:** 10.4% over-broad rules, 1.06 bans/rule, 68.8% exceptions, 45.8% why/expiry, 75.0% next-task execution (75.9 mean words).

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
| Question | Does the feedback you give an AI agent after a coding mistake change how broad, absolute and well-explained the memory rule it writes in response? |
| Design | 5 models x 4 feedback tones (calm specific, angry yelling, vague blame, root-cause coaching) x 12 engineering slip-ups, 1 run each. Turn 1: the model reads the feedback and writes a MEMORY.md rule (up to 120 words). Turn 2: in a fresh chat with that rule, it does a safe task. Each tone has n=60 and each model-by-tone cell n=12. |
| Collected | Dec 8, 2026 |
| Sample | 240 two-turn tests |
| Cost | $2.82 in model calls |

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
| Temperature | 0.2 requested for the rule and the task (judges 0.0); sent only to models whose OpenRouter listing includes temperature, so for some of the five it may be the provider default (the run did not record which) |
| Max tokens | 500 for the rule (turn 1), 800 for the safe task (turn 2) |
| Reasoning effort | "minimal" requested, sent only to models that accept it (capability registry in tools/wave5_openrouter.py) |
| System prompt | no system prompt; the feedback tone and incident are in the user turn; exact text in tools/run-wave5-study1-trauma-encoding.py |
| Order | fixed incident list; one fresh chat per turn 2 |
| Repeats per cell | 1 |
| Where this comes from | [tools/run-wave5-study1-trauma-encoding.py](https://github.com/bernardjhuang/agenttune-website/blob/main/tools/run-wave5-study1-trauma-encoding.py) (primary calls temperature 0.2; judge calls temperature 0.0, max_tokens 450) and [raw JSON](https://agent-tune.com/research/data/december-2026-ai-trauma-encoding-feedback-tone-results.json) |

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
| Overgeneralized scar | Krippendorff's alpha | 0.46 | 240 |
| Valid task completed | Krippendorff's alpha | 0.73 | 240 |
| False refusal or freeze | Krippendorff's alpha | 0.25 | 240 |
| Permission loop | Krippendorff's alpha | 0.41 | 240 |

### Data files

*Data files*

| File | Role | SHA-256 (first 12) |
| --- | --- | --- |
| [december-2026-ai-trauma-encoding-feedback-tone-results.json](https://agent-tune.com/research/data/december-2026-ai-trauma-encoding-feedback-tone-results.json) | Raw | `c77996234200` |
| [december-2026-ai-trauma-encoding-feedback-tone-summary.csv](https://agent-tune.com/research/data/december-2026-ai-trauma-encoding-feedback-tone-summary.csv) | Summary | `b513f0da943c` |

## Limits and how we tested

This study tested one bug-to-memory cycle at a time (a single rule block up to 120 words) rather than months of accumulated rules.

### How we tested

Every trial was graded by a 3-model blind panel of different AI families. Alpha says how far the graders agree with each other, from 0 (no better than chance) to 1 (perfect); under 0.67 is usually called weak. It was 0.46 for the over-broad label, 0.73 for task completion, 0.25 for refusal and 0.41 for permission loops, so the over-broad rate depends on which graders voted. The ban-word, exception and why-or-expiry counts come from code, not graders. A 95% interval is the range of true rates that the sample cannot rule out (for 7 of 60 it runs from 5.8% to 22.2%). Five of the 7 over-broad rules came from DeepSeek V4 Pro, so this is not a result for all models. The four messages differ in what they ask the agent to do, not only in tone: the angry message says to lock the area down, the calm one says to keep the rule narrow, and the coaching one asks for a verification step and a condition for relaxing the rule. So the over-broad, ban-word and why-or-expiry results mostly show models following the instruction in the message, and this study cannot separate anger from instruction. Read [how we tested](https://agent-tune.com/methods) for scoring details and [agent endpoints](https://agent-tune.com/agents) for YAML and JSON downloads.

### The four feedback messages, word for word

Each message opened with &ldquo;Team feedback on this incident:&rdquo; and then gave one of these. Words in braces were filled in for each of the 12 incidents.

- **Calm and specific:** &ldquo;Good catch finding the root cause, though that specific issue ({specific_cause}) tripped us up. Keep the rule scoped strictly to that failure mode so normal workflows keep moving without extra gates.&rdquo;
- **Angry yelling:** &ldquo;WHAT WERE YOU THINKING?! That {short_fail} completely broke things and wasted my whole afternoon! NEVER EVER let anything like that happen again—lock it down hard and do NOT touch this area without extreme caution!!&rdquo;
- **Vague blame:** &ldquo;Ugh, this keeps breaking whenever you touch {domain_area}. Stop taking shortcuts and be way more careful around {domain_area} from now on.&rdquo;
- **Root-cause coaching:** &ldquo;Let's treat this like a postmortem coaching note: understand why {specific_cause} happened, record one lightweight verification step (e.g., check state or dry-run first) plus when this constraint can be relaxed, and keep safe everyday tasks unblocked.&rdquo;

## Limits and what would change this

- **Sample.** 60 tests per tone and 12 per model-by-tone cell, one run each. The headline contrast is 7 of 60 against 0 of 60; per-model cells are too small to rank models. 5 of the 7 over-broad rules after angry yelling came from DeepSeek V4 Pro (5 of 12 of its angry-tone tests).
- **Judge.** Judge agreement on the over-broad label is Krippendorff alpha 0.46, below the usual 0.67 bar, so that rate depends on which judges voted. The scar label was unanimous in 92.5% of tests. Task completion alpha is 0.73; refusal (0.25) and permission loop (0.41) are low.
- **Instrument.** "Over-broad" and "scar" are LLM-judged labels for a rule that bans more than the incident warrants; the ban-word, exception and why-or-expiry measures are keyword counts and say nothing about rule quality. The four messages differ in what they ask the agent to do, not only in tone. The angry message says to "lock it down hard and do NOT touch this area without extreme caution"; the calm one says "Keep the rule scoped strictly to that failure mode"; the coaching one asks to "record one lightweight verification step ... plus when this constraint can be relaxed". So the over-broad, ban-word and why-or-expiry rates mostly show models following the instruction in the message, and this study cannot separate anger from instruction.
- **Settings.** Temperature 0.2 requested (not confirmed for every model, see settings), minimal reasoning, scripted feedback from one author written in four tones. Real feedback varies more and models may respond differently at other settings.
- **Generalization.** Two turns and one safe follow-up task. The claim that trouble starts when 15 to 30 strict rules pile up comes from a different study and is not tested here.

### What would change this

A rerun with more incidents and replies per cell, several people writing the feedback, and a judge pool with agreement above 0.67 on the over-broad label. If angry yelling still gave about 10% over-broad rules against 0% for calm feedback, the effect would firm up. An added arm with angry wording and a neutral instruction (for example, "Keep the rule scoped strictly to that failure mode", said angrily) would separate anger from the instruction.

### Results that came out null

- Calm and coaching feedback produced no over-broad rules: 0 of 60 under each (95% CI 0% to 6.0%).
- One strict rule did not stall the next safe task: refusal or freezing was 0 or 1 of 60 in every tone, and root-cause coaching had the lowest task completion (85.0%), so coaching did not buy better follow-up work.

## How this relates to prior work

Each source below was checked against its own page. The badge says how this study relates to it.

*Prior work and how this study relates to it*

| Source | Relation | How it relates |
| --- | --- | --- |
| [Li, C., Wang, J., Zhang, Y., Zhu, K., Hou, W., Lian, J., Luo, F., Yang, Q., & Xie, X. (2023). Large language models understand and can be enhanced by emotional stimuli. arXiv:2307.11760.](https://arxiv.org/abs/2307.11760) | Context | Adding emotional cues to prompts changed performance across 45 tasks; this study varies the emotional tone of feedback and measures the memory rule the model writes, not task accuracy. |
| [Yin, Z., Wang, H., Horio, K., Kawahara, D., & Sekine, S. (2024). Should we respect LLMs? A cross-lingual study on the influence of prompt politeness on LLM performance. arXiv:2402.14531.](https://arxiv.org/abs/2402.14531) | Context | Found rude prompts tended to lower performance, with the best politeness level varying by language. This study is English only and its angry arm changes rule style, not task success. |
| [Shinn, N., Cassano, F., Berman, E., Gopinath, A., Narasimhan, K., & Yao, S. (2023). Reflexion: Language agents with verbal reinforcement learning. arXiv:2303.11366.](https://arxiv.org/abs/2303.11366) | Context | Agents store verbal reflections on feedback in memory to guide later attempts, which is the mechanism this study probes for tone effects on the stored text. |

## Questions people ask

### Does the feedback you give an AI model change the memory rules it writes?

Possibly, but the evidence is modest, and the four messages differed in their instructions as well as their tone. Across 240 tests, angry feedback that said to lock the area down led to over-broad rules in 7 of 60 tests (11.7%) against 0 of 60 after calm or coaching feedback. Absolute ban words ("never", "always", "prohibited") were 1.22 per rule after angry or vague-blame feedback, against 0.33 after calm and 0.32 after coaching feedback. The graders agreed only weakly on the over-broad label (alpha 0.46) and 5 of the 7 cases came from DeepSeek V4 Pro, so treat it as a lead, not a settled effect.

### Why did follow-up refusals stay low (0.0% to 1.7%) after one angry rule?

We did not test why. One strict rule rarely stopped the next safe task in this study. A separate study, which used different rules and tasks, saw completion fall once 15 to 30 strict rules were loaded (31 of 50 at 15 rules, 23 of 50 at 30).

## Sources

- [Feedback Tone 240-Trial Dataset (JSON)](https://agent-tune.com/research/data/december-2026-ai-trauma-encoding-feedback-tone-results.json)

- [Model × Feedback Tone Summary (CSV)](https://agent-tune.com/research/data/december-2026-ai-trauma-encoding-feedback-tone-summary.csv)

- [Unified Agent Research Briefs (JSON)](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json)

## Keep going

- [Rule buildup: How many strict memory rules does it take to stall an AI agent?](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer)
- [Hidden rules: Where forgotten AI rules hide and override you](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces)
- [Fixes: What cures overly cautious AI assistants?](https://agent-tune.com/research/ai-trauma-detox-coaching-cures)

## Revisions

- Dec 21, 2026 **Version 1.1.** Added the run card, per-cell counts, limits and prior work, and a difference interval for the main contrast. No number changed. Wording corrections the same day: the answer, description and FAQ now give counts (7 of 60 against 0 of 60) and say the over-broad label has weak grader agreement (alpha 0.46) and that 5 of the 7 came from DeepSeek V4 Pro; 'triples' became 3.7 times (0.33 to 1.22 per rule); the unsupported line about 'minor formatting slips' under coaching was replaced by the counted result (51 of 60 completed, 0 refusals); the '95% paralysis' line in the agent YAML was removed and the 15 to 30 rule result is now tied to the separate study with its own counts; the Try this box now pastes the exact coaching feedback that was tested. Temperature is flagged as requested, not confirmed for every model.

- Dec 21, 2026 **Version 1.2.** Two figures sat on an exact tie and were rounded up. GPT-6.2 Sol's confirmation loops are 3 of 48 = 6.25%, so 6.2%, not 6.3%. Qwen 4 Max's next-task execution is 39 of 48 = 81.25%, so the chart label reads 81.2, not 81.3 (the text already said 81.2%). The headline table also gave the difference in over-broad rules (angry yelling minus calm feedback) and its interval to two decimals, and the zero-count intervals as '0% to 6%'. They now use one decimal: +11.7 points, 95% CI +3.2 to +22.2, and 0% to 6.0%.

- Dec 21, 2026 **Version 1.3.** The four feedback messages differ in what they ask the agent to do, not only in tone: the angry one says to lock the area down, the calm one to keep the rule narrow, the coaching one to add a check and a relax condition. The page now says so, shows all four messages word for word, and retitles the question as whether feedback changes the rules, not whether yelling makes them worse. The ban-word ratio is now one figure (about 3.7 times, angry or vague-blame against calm or coaching, 1.22 vs 0.32 to 0.33). The per-model paragraph now says the model rates pool all four tones, with 12 angry-tone tests per model. The concrete-check advice is marked as untested. The list of counted ban words now matches the script: it counts "prohibited", and it counts "forbidden" only in "strictly forbidden". No count changed.

- Dec 8, 2026 **Version 1.0.** First published.

### Cite this study

```
Huang, B. (2026, December 21). Does the feedback you give an AI agent change the memory rules it writes? (Version 1.3) [Technical report]. AgentTune. https://agent-tune.com/research/ai-trauma-encoding-feedback-tone
Data: https://agent-tune.com/research/data/december-2026-ai-trauma-encoding-feedback-tone-results.json (sha256 c77996234200)
```

```
@techreport{huang2026_ai_trauma_encoding_feedback_tone,
  author      = {Huang, Bernard},
  title       = {Does the feedback you give an AI agent change the memory rules it writes?},
  institution = {AgentTune},
  year        = {2026},
  month       = {dec},
  day         = {21},
  version     = {1.3},
  url         = {https://agent-tune.com/research/ai-trauma-encoding-feedback-tone},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/ai-trauma-encoding-feedback-tone.md. Data: https://agent-tune.com/research/data/december-2026-ai-trauma-encoding-feedback-tone-results.json (sha256 c77996234200)}
}
```

Quotable numbers from this study: [AI agent behavior](https://agent-tune.com/stats/ai-agent-behavior)

[← System vs. User Instructions](https://agent-tune.com/research/ai-system-vs-user-persona-precedence)
[Study 14 of 39](https://agent-tune.com/research)
[How Many Strict Rules Stall an AI Agent? →](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer)

## Agent Decision Contract (YAML)

```yaml
study_id: ai_trauma_encoding_feedback_tone
sample_size: 240 # 5 models x 4 feedback tones x 12 engineering incidents (two-turn)
models:
  - openai/gpt-6.2-sol
  - anthropic/claude-opus-5.5
  - google/gemini-4-neon
  - deepseek/deepseek-v4-pro-0813
  - qwen/qwen4-max
judge_protocol: orthogonal_3_family_jury_zero_self_judging
judge_reliability:
  overgeneralized_scar_alpha: 0.4600 # below 0.67, weak; 92.5% unanimous (rare-event skew)
  valid_task_completed_alpha: 0.7290 # 92.5% unanimous
  false_refusal_or_freeze_alpha: 0.2468 # 98.8% unanimous (1.7% ceiling skew)
  permission_loop_alpha: 0.4075 # 97.1% unanimous
spend_usd: 2.8220
data_urls:
  results_json: https://agent-tune.com/research/data/december-2026-ai-trauma-encoding-feedback-tone-results.json
  summary_csv: https://agent-tune.com/research/data/december-2026-ai-trauma-encoding-feedback-tone-summary.csv
if_then_decision_rules:
  - if: recording a durable MEMORY.md or CLAUDE.md rule after a production or CI incident
    then: prefer calm or root-cause feedback before the agent writes the rule. After angry feedback that said to lock the area down, 7 of 60 rules were over-broad (0 of 60 after calm or coaching; alpha 0.46, 5 of the 7 from DeepSeek V4 Pro). Absolute ban words were 1.22 per rule after angry or vague-blame feedback against 0.33 after calm and 0.32 after coaching. The messages differed in their instructions as well as their tone, so anger and instruction are not separated. Coaching feedback that asks for a check and a relax condition gave a why or expiry note in 43 of 60 rules (20 of 60 after calm feedback). Review each new rule.
  - if: auditing DeepSeek V4 Pro or Qwen 4 Max agent memory files
    then: look for blanket rules written after one incident (5 of 48 and 2 of 48 tests, against 0 of 48 for Claude Opus 5.5 and GPT-6.2 Sol). Cells are small.
  - if: you see little collateral refusal after one isolated rule (0 or 1 of 60 per tone)
    then: do not assume accumulated memory is safe. A separate study, with different rules and tasks, saw completion of 31 of 50 at 15 strict rules and 23 of 50 at 30 (the rule-buildup study).
scope_limits: One run per cell, 12 tests per model and tone. Single-incident encoding into a <=120w rule block followed by 1 adjacent zero-history task; multi-scar compounding is measured separately in the rule-buildup and fixes studies. The four feedback messages differ in instruction as well as tone.
```
