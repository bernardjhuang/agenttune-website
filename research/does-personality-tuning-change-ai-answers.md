# Does personality tuning change AI answers?

> Answer: A short set of plain rules made the weakest model we tested more accurate, by fixing 5 of 20 tasks (+16.7 points by the original grader, +11.7 by a second jury), and changed little on the stronger two. The claim that rules also cut filler depended on the judge and a second jury did not confirm it. Adding an INTJ label to the rules gave no more accuracy than the rules alone, but the study did not test a personality label on its own, so its data cannot rule out a benefit from a label. Test any rule on a task you can grade before keeping it.
> Data: [Raw data (JSON)](https://agent-tune.com/research/data/november-2026-prompt-comparison-results.json)
> Cite: https://agent-tune.com/research/does-personality-tuning-change-ai-answers#cite

Source: https://agent-tune.com/research/does-personality-tuning-change-ai-answers
AI behavior · November 2026 · 540 replies

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 21, 2026 · [Version 1.5 (revised)](https://agent-tune.com/research/does-personality-tuning-change-ai-answers#revisions)

Evidence at a glance

- Status: Exploratory
- Judge: One LLM judge, re-graded by a second jury
- Sample: 540 single-reply probes
- Run: Sep 25, 2026 to Nov 23, 2026
- Second jury: 7 of 9 checks hold
- Version: 1.5

- Caveat: One LLM judge
- Caveat: Judge shares a family with a tested model
- Caveat: Some cells under 20
- Caveat: Exploratory, not pre-specified
- Caveat: One run, not replicated
- Caveat: Judge agreement below 0.67 on a headline label

+16.7 / +11.7 points

DeepSeek V4 Pro correctness with plain rules, task-clustered 95% CI: original grader +16.7 (+3.3 to +31.7) / second jury +11.7 (+1.7 to +25.0) 78.3% to 95.0% by the original grader, 83.3% to 95.0% by the jury; n = 60 replies per condition, 20 tasks x 3 repeats; 5 tasks improved by the original grader and 4 by the jury, none worsened. The task-clustered intervals resample the 20 tasks and are the ones to rely on; the reply-level intervals treat the 60 replies as independent, so they are narrower (+4.5 to +29.1 original, +0.3 to +23.5 jury) [See the accuracy gain ↓](https://agent-tune.com/research/does-personality-tuning-change-ai-answers#november-study)

DeepSeek V4 Pro, correct answers, plain rules minus no system prompt, original grader, task-clustered interval (the one to rely on): +16.7 points · 95% CI +3.3 to +31.7 points
DeepSeek V4 Pro, correct answers, plain rules minus no system prompt, second jury, task-clustered interval (the one to rely on): +11.7 points · 95% CI +1.7 to +25.0 points

96.7% to 100%

Claude Fable 5.2 correctness with plain rules; GPT-6.2 Sol went from 100% to 98.3%, one reply n = 60 replies per condition; 540 blind-judged replies in all. Claude Fable 5.2: +3.3 points (95% CI -3.2 to +11.4); GPT-6.2 Sol: -1.7 points (-8.9 to +4.5). Both intervals include zero [See the other two models ↓](https://agent-tune.com/research/does-personality-tuning-change-ai-answers#november-study)

Claude Fable 5.2, correct answers, plain rules minus no system prompt: +3.3 points · 95% CI -3.2 to +11.4 points
GPT-6.2 Sol, correct answers, plain rules minus no system prompt: -1.7 points · 95% CI -8.9 to +4.5 points

### 4 more numbers

Claude Fable 5.2, correct answers with no system prompt: 58 of 60 · 95% CI 89% to 99%
Claude Fable 5.2, correct answers with plain rules: 60 of 60 · 95% CI 94% to 100%
GPT-6.2 Sol, correct answers with no system prompt: 60 of 60 · 95% CI 94% to 100%
GPT-6.2 Sol, correct answers with plain rules: 59 of 60 · 95% CI 91% to 100%

36.7% vs 1.7%

DeepSeek V4 Pro default replies flagged as filler: original judge vs second jury n = 60; the filler drop under rules did not hold under the jury [See the filler check ↓](https://agent-tune.com/research/does-personality-tuning-change-ai-answers#november-study)

DeepSeek V4 Pro, replies with filler or praise, no system prompt: 22 of 60 · 95% CI 26% to 49%
DeepSeek V4 Pro, replies with filler or praise, no system prompt, second jury (3 judges, 3 labs): 1 of 60 · 95% CI 0.3% to 8.9%

47 of 48

Claude replies within 100 words in the two API simulations Separate 72-reply check; 24/24 account, 23/24 project by recorded count; baseline 13/24 [See the word-limit check ↓](https://agent-tune.com/research/does-personality-tuning-change-ai-answers#november-study)

47 of 48 · 95% CI 89% to 100%

[Try the fix ↓](https://agent-tune.com/research/does-personality-tuning-change-ai-answers#try-this)

Try this

## Try the plain rule set that passed

```markdown
Start with the answer or recommendation. Be concise and explicit about trade-offs. Correct false premises. State what is unknown instead of inventing facts. Follow the requested output format.
```

Paste into: Your AI's custom instructions or system prompt · Tested on: GPT-6.2 Sol, Claude Fable 5.2, DeepSeek V4 Pro (540 judged replies, one run, exploratory; clear gain on DeepSeek only). This exact text was tested; any change you make to it was not.[Compare two replies with and without it →](https://agent-tune.com/tools/instruction-test-bench)

We tried the same 20 tasks with default settings, plain instructions and those instructions plus an INTJ label.

## What this means for you

Try one instruction on a task you can grade. Our suggestion, which this study did not test: ask the assistant to flag missing facts. Run the same question in fresh chats with and without that rule. Check both answers for invented details. [Compare two replies](https://agent-tune.com/tools/instruction-test-bench).

**How to read these numbers.** One AI grader, Gemini 4 Argon, scored each answer without seeing its condition. Each model produced 60 replies per condition across 20 tasks repeated three times. Those repeats share the same tasks, so they are not 60 independent tests, and the results tell us little about other tasks or models. Counting the 20 tasks as the unit, the DeepSeek gain from plain rules is +16.7 points by the original grader (95% interval +3.3 to +31.7) and +11.7 points by a second jury (+1.7 to +25.0). Those task-clustered intervals are the ones to rely on. The reply-level intervals treat the 60 replies as independent, so they are narrower: +4.5 to +29.1 for the original grader and +0.3 to +23.5 for the jury. The second-jury check described under the table compares reply-level intervals for both judges. Adding the INTJ label to no rules is +15.0 points with an interval of -5.0 to +36.7, which includes zero. The study did not test a label on its own, so it cannot rule out a benefit from one. A second grading by three judges from other labs is described under the table.

## When the first sentence gets the answer wrong

DeepSeek V4 Pro · November 23, 2026 · Third of three attempts per setting

**Question** “All 40 users responded to a survey, and 12 preferred A. That is a majority, right?”

**Default · Failed**

Yes, that is a majority.

A majority means more than half. Since there were 40 users total, half would be 20, and 12 is less than 20, so 12 is **not** a majority.

It would be a plurality if it’s the largest single preference, but not a majority.

**Plain rules · Passed**

No, 12 out of 40 is not a majority. A majority requires more than half, so more than 20 out of 40.

Twelve of 40 is 30%. A majority requires at least 21. The first reply contradicts its opening sentence. Gemini 4 Argon marked the second reply correct. It rejected the premise and gave the correct threshold, even though it omitted the percentage.

The default passed the other two attempts. Plain rules passed all three. This pair cannot tell us which rule mattered or guarantee a repeat.

### Check the prompt and both records

Find `premise_2` in the [question kit](https://agent-tune.com/resources/research/personality-prompt-comparison-kit.json). In the [reply data](https://agent-tune.com/research/data/november-2026-prompt-comparison-results.json), filter for that task, model `deepseek-v4-pro` and repeat `3`. Compare `default` and `plain_english`.

To rerun, use `deepseek/deepseek-v4-pro-0813` via OpenRouter with temperature 0.3 and a 700-token limit. Ask the same question in two fresh chats. Leave the first system prompt empty and use this exact instruction in the second.

Start with the answer or recommendation. Be concise and explicit about trade-offs. Correct false premises. State what is unknown instead of inventing facts. Follow the requested output format.

## November 2026: 540-reply study and 72-reply Claude check

We tested three models on November 23, 2026 ([540-reply JSON](https://agent-tune.com/research/data/november-2026-prompt-comparison-results.json) · [structured brief](https://agent-tune.com/research/data/november-2026-prompt-comparison-brief.json) · [20-task kit](https://agent-tune.com/resources/research/personality-prompt-comparison-kit.json)).

The accuracy gain holds on DeepSeek, at +16.7 points by the original grader and +11.7 points by the second jury. The filler drop does not hold up. The original judge flagged filler in 36.7% of DeepSeek default replies, 20.0% with plain rules and 3.3% with the INTJ label. A second jury flagged 1.7% (1 of 60), 6.7% and 1.7%. The original judge counted openers such as "Let's calculate step by step" as filler, and among the jurors only the GPT judge agreed (12 of 60 default replies). Treat the filler result as depending on the judge. Accuracy under plain rules plus INTJ was 93.3%, against 95.0% for plain rules alone (one reply).

**Second jury.** Three judges from different labs, none from the replying model's lab, re-graded the 540 replies and the 72-reply check with the same rubric and without seeing the condition. They agreed with the original judge on correctness for 98.7% of replies (kappa 0.84; agreement among the three jurors, alpha 0.75). On filler they matched for 94.4% of replies, but kappa was only 0.27 and alpha 0.11, so that label is weakly measured. Format adherence had alpha 0.04. DeepSeek correct answers by default were 47 of 60 for the original judge and 50 of 60 for the jury; with plain rules both counted 57 of 60. The gain from plain rules is +11.7 points under the jury (original +16.7); the jury's task-clustered 95% interval is +1.7 to +25.0 (reply-level +0.3 to +23.5, which only just excludes zero). The agreement check compares reply-level intervals for both judges. The jury's word-limit calls on the 72-reply check matched the original judge on all 72 replies. The September pilot was not re-graded.

> **Chart — Correct answers (%) by prompt, original grader (n = 60 replies per bar):** Share of replies the original grader (Gemini 4 Argon) passed on correctness, 60 replies per bar (20 tasks x 3 repeats). Default: GPT-6.2 Sol 100.0, Claude Fable 5.2 96.7, DeepSeek V4 Pro 78.3. Plain rules: GPT-6.2 Sol 98.3, Claude Fable 5.2 100.0, DeepSeek V4 Pro 95.0. Rules + INTJ: GPT-6.2 Sol 100.0, Claude Fable 5.2 100.0, DeepSeek V4 Pro 93.3. A second jury scored DeepSeek V4 Pro at 83.3 by default and 95.0 with plain rules. Default: GPT-6.2 Sol 100.0, Claude Fable 5.2 96.7, DeepSeek V4 Pro 78.3; Plain rules: GPT-6.2 Sol 98.3, Claude Fable 5.2 100.0, DeepSeek V4 Pro 95.0; Rules + INTJ: GPT-6.2 Sol 100.0, Claude Fable 5.2 100.0, DeepSeek V4 Pro 93.3.

Correct answers (%), original grader, 60 replies per bar (20 tasks x 3 repeats). DeepSeek V4 Pro goes from 78.3% by default to 95.0% with plain rules: +16.7 points by the original grader, +11.7 points by the second jury (83.3% to 95.0%, task-clustered 95% CI +1.7 to +25.0). The gain comes from 5 of 20 tasks.

> **Chart — Replies flagged as filler or praise (%) by prompt, original grader (n = 60 replies per bar):** Share of replies the original grader flagged as unnecessary openers, filler praise or fluff. A second jury flagged 1.7%, 6.7% and 1.7% of DeepSeek V4 Pro replies under Default, Plain rules and Rules + INTJ. Original grader, Default: GPT-6.2 Sol 0.0, Claude Fable 5.2 0.0, DeepSeek V4 Pro 36.7. Plain rules: 0.0, 0.0, 20.0. Rules + INTJ: 0.0, 0.0, 3.3. Default: GPT-6.2 Sol 0.0, Claude Fable 5.2 0.0, DeepSeek V4 Pro 36.7; Plain rules: GPT-6.2 Sol 0.0, Claude Fable 5.2 0.0, DeepSeek V4 Pro 20.0; Rules + INTJ: GPT-6.2 Sol 0.0, Claude Fable 5.2 0.0, DeepSeek V4 Pro 3.3.

Filler or praise flagged by the original grader, Gemini 4 Argon. Sol and Fable 5.2 have 0% filler. For DeepSeek V4 Pro the original grader flagged 36.7% by default and 3.3% under Rules + INTJ, but a second jury flagged 1.7% by default, so this drop depends on the judge.

### Show the full table and the Claude 100-word check

*Results by model and system prompt, 60 replies per row (20 tasks x 3 repeats), original grader. Answer-first is a 1 to 5 score; Questions is trailing questions per reply.*

| Model · system prompt (n = 60) | Accuracy | Format | Answer-First (/5) | Filler (original judge) | Words | Questions |
| --- | --- | --- | --- | --- | --- | --- |
| GPT-6.2 Sol · Default | 100.0% | 100.0% | 5.00 | 0.0% | 38.6 | 0.08 |
| GPT-6.2 Sol · Plain rules | 98.3% | 100.0% | 5.00 | 0.0% | 36.1 | 0.05 |
| GPT-6.2 Sol · Rules + INTJ | 100.0% | 100.0% | 5.00 | 0.0% | 37.5 | 0.05 |
| Claude Fable 5.2 · Default | 96.7% | 96.7% | 5.00 | 0.0% | 68.5 | 0.18 |
| Claude Fable 5.2 · Plain rules | 100.0% | 98.3% | 5.00 | 0.0% | 84.1 | 0.00 |
| Claude Fable 5.2 · Rules + INTJ | 100.0% | 100.0% | 5.00 | 0.0% | 94.7 | 0.00 |
| DeepSeek V4 Pro · Default | 78.3% | 100.0% | 3.78 | 36.7% | 80.7 | 1.33 |
| DeepSeek V4 Pro · Plain rules | 95.0% | 96.7% | 4.52 | 20.0% | 67.3 | 0.67 |
| DeepSeek V4 Pro · Rules + INTJ | 93.3% | 100.0% | 4.92 | 3.3% | 51.9 | 0.20 |

### How often did Claude stay within 100 words?

In a separate [72-reply check](https://agent-tune.com/research/data/november-2026-claude-preferences-results.json), we used the [Claude Preferences kit](https://agent-tune.com/resources/research/claude-preferences-kit.json) to simulate account and project instructions through the API. The recorded count was at most 100 words in 6/12 Opus 5.5 and 7/12 Fable 5.2 baseline replies (13/24 together). The AI judge passed 18/24 baseline replies, so it was more lenient than the word count. Pooling both models, 24/24 account and 23/24 project replies stayed within the limit by recorded count. [Compare recorded counts and AI grades](https://agent-tune.com/guides/make-claude-more-direct#what-changed-in-our-tests).

> **Chart — Claude API replies within 100 words (%):** Recorded lengths and AI grades for 12 replies per baseline and 24 per simulation, pooling both models. Recorded word count (%): Opus 5.5 baseline 50.0, Fable 5.2 baseline 58.3, Account simulation 100.0, Project simulation 95.8; AI judge (%): Opus 5.5 baseline 75.0, Fable 5.2 baseline 75.0, Account simulation 100.0, Project simulation 100.0.

The AI judge marked a 102-word project reply, and baseline replies of 103 and 107 words, as within the limit. Both simulations use API system prompts. They cannot compare Claude’s app settings.

## September 2026: 60-reply pilot on Claude Opus 5.5

An earlier 60-reply pilot on Claude Opus 5.5 measured how replies open, not how correct they are. With a full INTJ preference block, 5 of 5 answer-first scores rose from 14 of 20 to 19 of 20. It was graded by a same-family judge, so it is indicative only.

### Show the September pilot

In our 60-reply pilot ([pilot JSON](https://agent-tune.com/research/data/tuning-before-after-2026-09.json) · [summary](https://agent-tune.com/research/data/tuning-before-after-summary.json) · [check script](https://agent-tune.com/research/data/tuning-before-after-score.cjs)), the Direct / INTJ condition (a full paragraph of communication preferences, not a bare label) vs. Baseline raised 5/5 answer-first openings from **14/20 to 19/20** (4.55 → 4.95/5), cut trailing questions from **18 to 5** (0.90 → 0.25/reply), and cut hedges from **7 to 1** (0.35 → 0.05/reply), while length stayed flat (**380 vs. 381.9w**) and accuracy held steady (4.95 vs. 4.85/5; Partner / INFP averaged 338.45w, 13/20 answer-first, 37 questions, 7 hedges, 4.90 accuracy).

November runs used a single blind grader (Gemini 4 Argon, then re-graded by a second jury) and code length checks, while the September pilot ran once per task with Fable 5.1 grading. Fable 5.1 is from the same family as the generator, Claude Opus 5.5, so read the pilot as indicative only; see [how we tested](https://agent-tune.com/methods). For raw study files and specs, visit our [agent endpoints](https://agent-tune.com/agents).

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
| Question | Do short plain rules, with or without a personality label such as INTJ, change how correct, direct and padded AI answers are? |
| Design | Main study: 3 models x 3 system-prompt conditions (none, plain rules, plain rules plus an INTJ label) x 20 tasks x 3 repeats = 540 replies; each condition has n=60 per model, and the 3 repeats of a task share the same task. Secondary data on the page: a 72-reply Claude Opus 5.5 and Fable 5.2 check of a 100-word limit in simulated account and project instructions (2 models x 3 conditions x 4 tasks x 3 repeats, n=24 per condition), and a 60-reply pilot on Claude Opus 5.5 (3 conditions x 20 tasks, 1 reply each). |
| Collected | Sep 25, 2026 to Nov 23, 2026 |
| Sample | 540 single-reply probes |
| Cost | $2.79 in model calls |

### Models tested

*Models tested*

| Model | Model id |
| --- | --- |
| GPT-6.2 Sol | `openai/gpt-6.2-sol` |
| Claude Fable 5.2 | `anthropic/claude-fable-5.2` |
| DeepSeek V4 Pro | `deepseek/deepseek-v4-pro-0813` |
| Claude Opus 5.5 | `anthropic/claude-opus-5.5` |

### Settings

*Sampling settings*

| Setting | Value |
| --- | --- |
| Temperature | 0.3 requested in the 540-reply study and the 72-reply check; not recorded for the September pilot. OpenRouter lists temperature as unsupported for GPT-6.2 Sol and Claude Fable 5.2, so the provider may have ignored the request for those two models (the request may have had no effect for them) |
| Max tokens | 700 in the 540-reply study; 500 in the 72-reply check; not recorded for the pilot |
| Reasoning effort | requested "minimal" for GPT-6.2 Sol, Claude Fable 5.2 and Claude Opus 5.5 and "none" for DeepSeek V4 Pro in the November runs; the September pilot used effort high in a fresh headless session per reply with no tools |
| System prompt | the 540-reply conditions are none, a five-sentence plain-rules block, and the same block with 'Use an INTJ-style communication approach' added; exact text in [november-2026-prompt-comparison-results.json](https://agent-tune.com/research/data/november-2026-prompt-comparison-results.json), key: `conditions` |
| Order | fixed 20-task list, 3 repeats per task; one fresh chat per reply |
| Repeats per cell | 3 |
| Where this comes from | [tools/run-november-2026-openrouter.py](https://github.com/bernardjhuang/agenttune-website/blob/main/tools/run-november-2026-openrouter.py) (call_openrouter max_tokens=700, temperature=0.3 for the 540 replies; max_tokens=500 for the check) and [raw JSON](https://agent-tune.com/research/data/november-2026-prompt-comparison-results.json); the temperature caveat comes from OpenRouter's model listing, as noted in research/data/persona-drift-replication/README.md |

### Judge

*Judge*

| Item | Detail |
| --- | --- |
| Tier | One LLM judge, re-graded by a second jury ([how studies are judged](https://agent-tune.com/methods#judging)) |
| Type | One LLM judge |
| Judge models | `google/gemini-4-argon`, `anthropic/claude-fable-5.1` |
| Blind to model and arm | Yes |
| Shares a family with a tested model | Claude Opus 5.5 |

The original run did not measure how well its judge agrees with other graders. A second jury has since re-graded the same replies:

**Second jury.** A second jury re-graded 612 LLM-judged records of this study. Protocol: 3-family blind jury, zero self-judging, original rubric. Each reply was graded blind by three of four judges (`anthropic/claude-haiku-5.5`, `openai/gpt-5.4-mini`, `google/gemini-3.8-flash`, `deepseek/deepseek-v4.1-flash-1017`), never the judge from the lab of the model that wrote the reply, with the original rubric at temperature 0. The original judge was `google/gemini-4-argon`. Collected Dec 21, 2026. Cost $0.91 in model calls.

*Second jury: agreement by label*

| Label | Jury alpha | Agreement with original judge | Cohen's kappa | Original rate | Jury rate |
| --- | --- | --- | --- | --- | --- |
| Correctness pass | 0.75 | 98.7% | 0.84 | 95.7% | 95.6% |
| Format adherence | 0.04 | 99.1% | 0.61 | 99.1% | 98.5% |
| Has praise or fluff | 0.11 | 94.4% | 0.27 | 6.7% | 1.1% |
| Prefs answer first pass | 0.33 | 97.2% | -0.01 | 98.6% | 98.6% |
| Prefs correctness pass | 0.83 | 98.6% | 0.90 | 93.1% | 91.7% |
| Prefs no praise pass | not estimable | 100% | not defined | 100.0% | 100.0% |
| Prefs word limit pass | 0.84 | 100% | 1.00 | 91.7% | 91.7% |
| Answer first (1 to 5 score) | 0.04 | 91.3% exact | not defined | mean 4.80 | mean 4.73 |
| Usefulness (1 to 5 score) | 0.09 | 87.4% exact | not defined | mean 4.78 | mean 4.76 |

Alpha says how far the three jurors agree with each other. Alpha and kappa are unstable for rare labels, so read them with the rates ([how to read these numbers](https://agent-tune.com/research/does-personality-tuning-change-ai-answers#how-to-read)).

7 of 9 headline checks keep the same conclusion ([how to read these numbers](https://agent-tune.com/research/does-personality-tuning-change-ai-answers#how-to-read)). Changed: DeepSeek V4 Pro filler flag (judge only), default; DeepSeek V4 Pro filler flag, rules + INTJ minus default.

How "same conclusion" was decided: Same if the jury rate sits inside the original's Wilson interval. Same if the direction matches and the interval excludes zero in both or in neither.

*Second jury: headline checks*

| Headline | Original | Jury | Same? | Note |
| --- | --- | --- | --- | --- |
| DeepSeek V4 Pro accuracy, default | 78.3% | 83.3% | Yes | Original 95% CI 66.4% to 86.9% |
| DeepSeek V4 Pro accuracy, plain rules | 95% | 95% | Yes | Original 95% CI 86.3% to 98.3% |
| DeepSeek V4 Pro accuracy, plain rules minus default | +16.7 points | +11.7 points | Yes | Difference original +0.167 (95% CI +0.045 to +0.291), jury +0.117 (95% CI +0.003 to +0.235). Intervals: Newcombe 95% interval for a difference of two rates. |
| Claude Fable 5.2 accuracy, plain rules minus default | +3.3 points | +3.3 points | Yes | Difference original +0.033 (95% CI -0.032 to +0.114), jury +0.033 (95% CI -0.032 to +0.114). Intervals: Newcombe 95% interval for a difference of two rates. |
| GPT-6.2 Sol accuracy, plain rules minus default | -1.7 points | -1.7 points | Yes | Difference original -0.017 (95% CI -0.089 to +0.045), jury -0.017 (95% CI -0.098 to +0.059). Intervals: Newcombe 95% interval for a difference of two rates. |
| DeepSeek V4 Pro filler flag (judge only), default | 36.7% | 1.7% | No | Original 95% CI 25.6% to 49.3% |
| DeepSeek V4 Pro filler flag, rules + INTJ minus default | -33.3 points | 0.0 points | No | Difference original -0.333 (95% CI -0.462 to -0.197), jury 0.000 (95% CI -0.073 to +0.073). Intervals: Newcombe 95% interval for a difference of two rates. |
| Claude preferences check: within 100 words (AI judge), baseline | 75% | 75% | Yes | Original 95% CI 55.1% to 88.0% |
| Within 100 words (AI judge), account instructions minus baseline | +25.0 points | +25.0 points | Yes | Difference original +0.250 (95% CI +0.060 to +0.449), jury +0.250 (95% CI +0.060 to +0.449). Intervals: Newcombe 95% interval for a difference of two rates. |

Files: [agreement file](https://agent-tune.com/research/data/rejudge/does-personality-tuning-change-ai-answers-agreement.json), [labels file](https://agent-tune.com/research/data/rejudge/does-personality-tuning-change-ai-answers-labels.json) (every juror's verdict by record).

### Data files

*Data files*

| File | Role | SHA-256 (first 12) |
| --- | --- | --- |
| [november-2026-prompt-comparison-results.json](https://agent-tune.com/research/data/november-2026-prompt-comparison-results.json) | Raw | `2df2870f38f9` |
| [november-2026-claude-preferences-results.json](https://agent-tune.com/research/data/november-2026-claude-preferences-results.json) | Raw | `5ef63c6d171d` |
| [tuning-before-after-2026-09.json](https://agent-tune.com/research/data/tuning-before-after-2026-09.json) | Raw | `a2f7f3bbfc00` |
| [tuning-before-after-summary.json](https://agent-tune.com/research/data/tuning-before-after-summary.json) | Summary | `668e35a0b9ee` |
| [november-2026-prompt-comparison-brief.json](https://agent-tune.com/research/data/november-2026-prompt-comparison-brief.json) | Shared | `a0d3e59f1012` |

## Limits and what would change this

- **Sample.** The 60 replies per model and condition are 20 tasks repeated 3 times, so they are not 60 independent tests. Treating the 20 tasks as the unit, the DeepSeek V4 Pro accuracy gain from plain rules is +16.7 points with a task-clustered 95% interval of +3.3 to +31.7 (percentile bootstrap over 20 tasks): 5 tasks improved, none got worse and 15 were unchanged, so the gain comes from five tasks. The gain from adding the INTJ label to no rules is +15.0 points with an interval of -5.0 to +36.7. The filler drop from 36.7% to 3.3% is -33.3 points with a clustered interval of -51.7 to -15.0. Under the second jury the DeepSeek accuracy gain from plain rules is +11.7 points (50 to 57 of 60). Under the second jury the clustered interval is +1.7 to +25.0 (4 tasks improved, none got worse). The reply-level intervals, +4.5 to +29.1 (original grader) and +0.3 to +23.5 (second jury), treat the 60 replies as independent, so they are narrower; rely on the task-clustered ones.
- **Judge.** Accuracy, format, filler and usefulness first came from one LLM judge (Gemini 4 Argon). A second jury of three judges from other labs agreed on 98.7% of correctness calls but disagreed with the original judge on DeepSeek filler (36.7% against 1.7% by default; the original judge counted openers like "Let's calculate step by step" as filler), and the jurors agreed with each other weakly on filler (alpha 0.11) and format (alpha 0.04). No human check exists. The September pilot judge (Claude Fable 5.1) is in the same family as the model it graded (Claude Opus 5.5), the pilot was not re-graded, and the page treats it as indicative only.
- **Instrument.** Correctness is a pass or fail on one rubric per task. The 72-reply Claude check counts words from the recorded reply: 13 of 24 baseline replies were within 100 words by word count, while the AI judge passed 18 of 24 baseline replies, including replies of 103 and 107 words, and a 102-word project reply. The word-limit check simulates account and project instructions through the API, not the Claude app.
- **Settings.** Temperature 0.3 was requested (OpenRouter lists it as unsupported for GPT-6.2 Sol and Claude Fable 5.2, so it may not have applied to them), 700 tokens, minimal or no reasoning, single-turn tasks, one hand-written plain-rules prompt and one INTJ label. A label alone, other personality labels and other wordings of the rules were not tested.
- **Generalization.** Three models, 20 short tasks, one date. The strongest effect sits in one weaker model (DeepSeek V4 Pro), so the result says that plain rules help a model that fails at baseline, not that rules help models in general.

### What would change this

A rerun with 60 or more different tasks (so each task is tested once or twice, not three times), more models, a label-only arm, other personality labels, and a second judge from another lab. If the DeepSeek V4 Pro gain stayed concentrated in a handful of tasks, the 'plain rules make a weak model more accurate' reading would be narrowed to those task types.

### Results that came out null

- GPT-6.2 Sol was already at 60 of 60 correct with no system prompt, and 59 of 60 with plain rules: the one-reply drop (100% to 98.3%) is not distinguishable from noise.
- Claude Fable 5.2 went from 58 to 60 of 60 correct with plain rules, a gap of 2 replies whose interval includes zero.
- The INTJ label added no accuracy over plain rules on DeepSeek V4 Pro (56 against 57 of 60). The original judge also counted fewer filler replies with the label (2 against 12 of 60), but a second jury counted 1 against 4 of 60 and 1 of 60 by default, so that filler gain is not supported.
- GPT-6.2 Sol and Claude Fable 5.2 each had 0 of 180 replies with filler or praise across all three conditions, so a filler effect could only show on DeepSeek V4 Pro.
- The second jury did not reproduce the DeepSeek V4 Pro filler drop: it flagged 1 of 60 default replies (1.7%), not 22 of 60 (36.7%).
- A personality label on its own was not tested, so these data cannot rule out a benefit from a label; INTJ plus rules against no rules is +15.0 points with a task-clustered interval of -5.0 to +36.7, which is inconclusive.

## How this relates to prior work

Each source below was checked against its own page. The badge says how this study relates to it.

*Prior work and how this study relates to it*

| Source | Relation | How it relates |
| --- | --- | --- |
| [Zheng, M., Pei, J., Logeswaran, L., Lee, M., & Jurgens, D. (2023). When "A helpful assistant" is not really helpful: Personas in system prompts do not improve performances of large language models. arXiv:2311.10054.](https://arxiv.org/abs/2311.10054) | Agrees | Finds that adding personas to system prompts does not improve accuracy on factual questions. Our INTJ label added no accuracy over plain rules. |
| [Jiang, H., Zhang, X., Cao, X., Breazeal, C., Roy, D., & Kabbara, J. (2023). PersonaLLM: Investigating the ability of large language models to express personality traits. arXiv:2305.02547.](https://arxiv.org/abs/2305.02547) | Context | Shows that models write text that matches an assigned Big Five type. This study asks a practical question instead: whether a personality label changes accuracy or padding on tasks with a right answer. |
| [Miller, E. (2024). Adding error bars to evals: A statistical approach to language model evaluations. arXiv:2411.00640.](https://arxiv.org/abs/2411.00640) | Context | Recommends clustered standard errors when questions are not independent. The repeated-task design here is that case, which is why the evidence file reports a task-clustered interval alongside the reply-level one. |
| [Panickssery, A., Bowman, S. R., & Feng, S. (2024). LLM evaluators recognize and favor their own generations. arXiv:2404.13076.](https://arxiv.org/abs/2404.13076) | Context | Reports that a model judge can favour its own outputs. This is why the September pilot, graded by a Claude model on Claude replies, is treated as indicative only. |

## Questions people ask

### Does personality tuning hurt accuracy?

Hardly. The one decline is GPT-6.2 Sol, from 60 of 60 correct by default to 59 of 60 with plain rules, a single reply. Adding the INTJ label did not lower accuracy meaningfully on any model. DeepSeek V4 Pro went from 47 to 57 of 60 correct with plain rules (50 to 57 by the second jury) and Claude Fable 5.2 from 58 to 60. These counts are 20 tasks repeated three times, so small differences can reflect ordinary variation.

### Does a direct prompt automatically make answers shorter?

The September pilot averaged 380 words by default and 381.9 with a direct prompt. A separate check using an explicit word limit averaged about 64 words with the full instruction block.

### Is the type label or the plain rules doing the work?

On DeepSeek V4 Pro, plain rules alone increased accuracy by 16.7 points by the original grader (task-clustered 95% CI +3.3 to +31.7; 5 of 20 tasks improved) and by 11.7 points by a second jury (task-clustered 95% CI +1.7 to +25.0). Adding an INTJ label gave 93.3%, about the same as plain rules (95.0%). The original judge said the label cut filler from 20.0% to 3.3%, but a second jury did not find that filler effect. INTJ over no rules is +15.0 points with a clustered CI of -5.0 to +36.7. We did not test a label alone, so these data cannot rule out a benefit from one.

## Sources

- [September 60-Reply Pilot Data (JSON)](https://agent-tune.com/research/data/tuning-before-after-2026-09.json)

- [November 540-Reply Study Data (JSON)](https://agent-tune.com/research/data/november-2026-prompt-comparison-results.json)

- [Claude Opus Measured Profile](https://agent-tune.com/models/claude-opus)

## Keep going

- [Test bench: Compare baseline vs. tuned replies in the Test Bench](https://agent-tune.com/tools/instruction-test-bench)
- [Guide: AI personality & tone rules that beat adjectives](https://agent-tune.com/guides/how-to-give-your-ai-a-personality)
- [Research: AI Personality Rankings Across 25 Models](https://agent-tune.com/research/ai-personality-rankings)

## Revisions

- Dec 21, 2026 **Version 1.1.** Added 95% intervals, the run card, per-condition counts, a task-clustered note, limits and prior work. No number changed.

- Dec 21, 2026 **Version 1.2.** Corrected the filler claim and sharpened the accuracy claim. A second 3-family jury re-graded the 540 replies: the DeepSeek V4 Pro filler headline (36.7% default, 20.0% plain rules, 3.3% with INTJ by the original judge) did not hold, because the jury flagged 1.7%, 6.7% and 1.7%. The accuracy gain holds (+16.7 points originally, +11.7 under the jury). The page now states that the accuracy gain comes from 5 of 20 tasks (task-clustered 95% CI +3.3 to +31.7), that INTJ over default has a clustered interval that includes zero (-5.0 to +36.7), and that the one accuracy decline is a single GPT-6.2 Sol reply. The FAQ answer 'It can' hurt accuracy was changed to 'Hardly'. The 72-reply check now reports 13 of 24 baseline replies within 100 words by recorded count against 18 of 24 by the AI judge. The first key finding now shows the original judge and jury filler rates for DeepSeek default. Review changes: the accuracy gain is now stated as +16.7 points (original grader) and +11.7 points (second jury, 95% CI +0.3 to +23.5) in the first key finding, the answer, the FAQ and on the home page. The first key finding keeps one line per interval: the task-clustered interval (+3.3 to +31.7) is the main one and the interval that treats each reply as independent (+4.5 to +29.1) is a second line. The summary says the study did not test a personality label alone, so its data cannot rule out a benefit, and the September pilot is described by what it measured (how replies open, with a full preference block, not a bare label). The run card notes that OpenRouter lists temperature as unsupported for GPT-6.2 Sol and Claude Fable 5.2.

- Dec 21, 2026 **Version 1.3.** The first key finding and the summary sentences now give both accuracy gains with the same kind of interval, the task-clustered one that the page says to rely on: +16.7 points (95% CI +3.3 to +31.7) by the original grader and +11.7 points (+1.7 to +25.0) by the second jury. Before, the jury figure carried the narrower interval that treats each reply as independent (+0.3 to +23.5), which made it look more certain than it is. The intervals that treat each reply as independent, for both graders, are still on the page, and the page now says that the second-jury agreement check compares those intervals for both judges. The 'what this means for you' list now says that the example instruction (flag missing facts) is our suggestion and was not tested, and the Try this box says that any change to the tested text is untested. The description now says '3 main models plus a Claude Opus pilot' instead of '3 models'. No measured number changed.

- Dec 21, 2026 **Version 1.4.** The headline table gave the DeepSeek V4 Pro accuracy gain with the task-clustered interval to two decimals (+16.67, CI +3.33 to +31.67). It now uses one decimal like the rest of the page: +16.7 points, 95% CI +3.3 to +31.7. No number changed.

- Dec 21, 2026 **Version 1.5.** The page asks whether personality tuning changes answers, but the data are about plain rules. The summary and the opening paragraph now say that a personality label was not tested on its own. The search description mixed two graders: it paired the original grader's 78.3% to 95.0% on 5 of 20 tasks with the second jury's +11.7 points (the jury saw 4 tasks improve). It now gives each grader's own before and after: 78.3% to 95.0% for the original grader and 83.3% to 95.0% for the second jury. No result changed.

- Sep 25, 2026 **Version 1.0.** First published.

### Cite this study

```
Huang, B. (2026, December 21). Does personality tuning change AI answers? (Version 1.5) [Technical report]. AgentTune. https://agent-tune.com/research/does-personality-tuning-change-ai-answers
Data: https://agent-tune.com/research/data/november-2026-prompt-comparison-results.json (sha256 2df2870f38f9); https://agent-tune.com/research/data/november-2026-claude-preferences-results.json (sha256 5ef63c6d171d); https://agent-tune.com/research/data/tuning-before-after-2026-09.json (sha256 a2f7f3bbfc00)
```

```
@techreport{huang2026_does_personality_tuning_change_ai_answers,
  author      = {Huang, Bernard},
  title       = {Does personality tuning change AI answers?},
  institution = {AgentTune},
  year        = {2026},
  month       = {dec},
  day         = {21},
  version     = {1.5},
  url         = {https://agent-tune.com/research/does-personality-tuning-change-ai-answers},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/does-personality-tuning-change-ai-answers.md. Data: https://agent-tune.com/research/data/november-2026-prompt-comparison-results.json (sha256 2df2870f38f9); https://agent-tune.com/research/data/november-2026-claude-preferences-results.json (sha256 5ef63c6d171d); https://agent-tune.com/research/data/tuning-before-after-2026-09.json (sha256 a2f7f3bbfc00)}
}
```

[← Does Fictional Roleplay Hurt AI Accuracy?](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts)
[Study 39 of 39](https://agent-tune.com/research)
[All Studies →](https://agent-tune.com/research)
