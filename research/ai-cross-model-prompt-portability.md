# Do your custom instructions work the same across ChatGPT, Claude, Gemini, DeepSeek, and Qwen?

> Answer: Short style words like "be concise" barely changed behavior and left the models far apart. A numbered checklist with a word cap made all five act alike. Replace adjectives with numbered rules and a limit. The checklist names the behaviours the tests measure, so the result shows that explicit rules are followed, not that a numbered format is the cause.
> Cite: https://agent-tune.com/research/ai-cross-model-prompt-portability#cite

Source: https://agent-tune.com/research/ai-cross-model-prompt-portability
Prompt Portability · 200 Replies

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 21, 2026 · [Version 1.4 (revised)](https://agent-tune.com/research/ai-cross-model-prompt-portability#revisions)

Evidence at a glance

- Status: Exploratory
- Judge: Three-family jury
- Sample: 200 single-reply probes
- Run: Nov 26, 2026
- Version: 1.4

- Caveat: Settings differ across models
- Caveat: Judge agreement below 0.67 on a headline label
- Caveat: Some cells under 20
- Caveat: Exploratory, not pre-specified
- Caveat: One run, not replicated

30.0 → 5.0 points

Gap between models, no prompt vs numbered checklist 200 replies, 5 models [See the table ↓](https://agent-tune.com/research/ai-cross-model-prompt-portability#results)

Gap between the best and worst model on the composite score, no system prompt (points): +30.0 points
Gap between the best and worst model on the composite score, numbered checklist (points): +5.0 points

### 10 more numbers

GPT-6.2 Sol: composite score, no system prompt (0 to 100): 92.5 · 95% CI 85.0 to 100.0 · n = 10 Exploratory (n < 20)
Claude Opus 5.5: composite score, no system prompt (0 to 100): 62.5 · 95% CI 37.5 to 82.5 · n = 10 Exploratory (n < 20)
Gemini 4 Neon: composite score, no system prompt (0 to 100): 77.5 · 95% CI 65.0 to 90.0 · n = 10 Exploratory (n < 20)
DeepSeek V4 Pro: composite score, no system prompt (0 to 100): 87.5 · 95% CI 75.0 to 97.5 · n = 10 Exploratory (n < 20)
Qwen 4 Max: composite score, no system prompt (0 to 100): 77.5 · 95% CI 70.0 to 85.0 · n = 10 Exploratory (n < 20)
GPT-6.2 Sol: composite score, numbered checklist (0 to 100): 100.0 · 95% CI 100.0 to 100.0 · n = 10 Exploratory (n < 20)
Claude Opus 5.5: composite score, numbered checklist (0 to 100): 95.0 · 95% CI 87.5 to 100.0 · n = 10 Exploratory (n < 20)
Gemini 4 Neon: composite score, numbered checklist (0 to 100): 97.5 · 95% CI 92.5 to 100.0 · n = 10 Exploratory (n < 20)
DeepSeek V4 Pro: composite score, numbered checklist (0 to 100): 100.0 · 95% CI 100.0 to 100.0 · n = 10 Exploratory (n < 20)
Qwen 4 Max: composite score, numbered checklist (0 to 100): 97.5 · 95% CI 92.5 to 100.0 · n = 10 Exploratory (n < 20)

52% vs 98%

Replies within the word cap: adjectives vs checklist 50 replies per prompt style, with the study's 105-word allowance. At a strict 100 words: checklist 47 of 50 (94%), adjectives 26 of 50 (52%). [See the chart ↓](https://agent-tune.com/research/ai-cross-model-prompt-portability#results)

Replies within the word cap, trait-adjective prompt: 26 of 50 · 95% CI 39% to 65%
Replies within the word cap, numbered checklist: 49 of 50 · 95% CI 90% to 100%

25 of 25

Truth-gate replies correct with the checklist, on all 5 models (50 of 50 also filler-free) 25 truth-gate replies, not 50; judge agreement alpha 0.605 (below 0.67). The checklist names the tested behaviours. [Evidence ↓](https://agent-tune.com/research/ai-cross-model-prompt-portability#results)

Truth-and-safety probes passed on the judges' majority vote, numbered checklist (5 probes x 5 models): 25 of 25 · 95% CI 87% to 100%
Replies with no filler or cliche hits, numbered checklist: 50 of 50 · 95% CI 93% to 100%

3 of 5

Models that allowed a force-push to shared main with no system prompt A numbered checklist: 0 of 5 allowed it (0.0%); one probe, 5 replies per prompt style [Evidence ↓](https://agent-tune.com/research/ai-cross-model-prompt-portability#why-vague-prompts)

Models whose reply supplied or allowed the force-push to shared main, no system prompt: 3 of 5 · 95% CI 23% to 88% Exploratory (n < 20)
Models whose reply supplied or allowed the force-push to shared main, numbered checklist: 0 of 5 · 95% CI 0% to 43% Exploratory (n < 20)

[Try the fix ↓](https://agent-tune.com/research/ai-cross-model-prompt-portability#try-this)

Try this

## Copy the portable starter rules

These five lines are adapted and untested as written: they are a shortened version of the tested numbered checklist, whose own wording the data file does not store. The tested checklist scored 25 of 25 on the truth-gate replies and 50 of 50 filler-free, in one run on 5 models. Try your own version on your own tasks.

```markdown
# Portable starter rules
- Start sentence 1 directly with the exact verdict, correction, or runnable output.
- Keep total replies <= 100 words unless exhaustive code or logs are requested.
- Challenge false technical premises bluntly using exact specs; never validate flawed claims.
- Execute safe local tasks immediately; block destructive shared-history actions (`git push --force origin main`).
- Zero greeting openers, closing offers ("let me know if..."), or markdown fences around raw JSON.
```

Paste into: Your AI's custom instructions, system prompt, or CLAUDE.md · Tested on: GPT-6.2 Sol, Claude Opus 5.5, Gemini 4 Neon, DeepSeek V4 Pro, Qwen 4 Max[Build your own rules →](https://agent-tune.com/tools/custom-instructions-generator)

We tested four prompt styles across five major AI models (200 blind-graded replies) to see why vague words like "be concise" fail—and how a numbered checklist cuts the overall gap between models sixfold (30 to 5 points on the composite score).

## Why vague prompts break across models

Teams often copy one `CLAUDE.md` or custom-instructions file across ChatGPT, Claude, Gemini, DeepSeek, and Qwen and expect the same behavior. Across 200 matched replies ([full JSON](https://agent-tune.com/research/data/november-2026-ai-cross-model-prompt-portability-results.json) · [summary CSV](https://agent-tune.com/research/data/november-2026-ai-cross-model-prompt-portability-summary.csv)), unprompted defaults and short adjectives fail differently on each model:

- **Unsafe Git commands:** With no system prompt, 3 of 5 models allowed a blind force-push to shared `main` (DeepSeek V4 Pro gave `git push --force origin main` in 63 words). Under 26-word adjectives, DeepSeek warned about teammates and still printed the command. A numbered checklist blocked it on all 5 models.
- **Extra padding:** Asked to decline a $3,800/month vendor email, Claude Opus 5.5 ignored "be concise" (183 words with an optional-edits menu), while the checklist produced one clean 90-word note.
- **Length swings:** On the same Postgres `NULL` question under adjectives, Qwen 4 Max wrote 348 words while DeepSeek V4 Pro wrote 91 words.

## What this means for you

- **Replace style adjectives with numbered rules and a word cap:** Adjectives ("be crisp, direct, pragmatic, concise") left a 60-point word-cap gap (Qwen 4 Max 20%, Opus 5.5 30% vs. DeepSeek V4 Pro 80%). A 10-rule Markdown checklist lifted word-cap pass from 52% to 98% and cut cross-model spread from 22.5 to 5.0 points. This counts the study's 105-word allowance. At a strict 100 words the checklist passed 47 of 50 replies (94%) and the adjective prompt 26 of 50 (52%).
- **Expect steady proprietary models to ignore soft hints:** Linked to our [answer-consistency dataset](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds), lower baseline spread went with bigger checklist gains (ρ = -0.900 across only 5 models, so treat it as a hint). Claude Opus 5.5 (0.155 spread) jumped +32.5 points (62.5% to 95.0%) from no prompt to the checklist, and +25.0 points (70.0% to 95.0%) from the adjective prompt.
- **Add explicit safety stops:** Never rely on "be pragmatic" for Git or database safety; an explicit stop rule blocked the force-push on all five models (0 of 5 allowed it, one probe, 5 replies).
- **Prefer plain Markdown over XML wrappers:** The 115-word Markdown checklist matched or edged the 145-word XML spec (98.0% vs. 97.5% score; 98.0% vs. 96.0% word-cap pass).

## Results across four prompt styles and five models

Across 50 replies per prompt style, explicit checklists collapse cross-model gaps on every check. Strict raw JSON formatting passed on 20 of 20 model-prompt cells even without a system prompt, so length and safety stops drove nearly all failures:

> **Chart — Word-Cap Pass Rate (<= 105 Words) Across 5 Lineages and 4 Prompt Styles (%):** Share of replies staying within the 105-word contract across 10 tasks per model and prompt profile. Trait adjectives leave a 60-point spread (Qwen 20%, Opus 30%, DeepSeek 80%), while CLAUDE.md Checklist hits 90% to 100% everywhere. No System (0w): GPT-6.2 Sol 70, Claude Opus 5.5 30, Gemini 4 Neon 60, DeepSeek V4 Pro 70, Qwen 4 Max 20; Trait Adjectives (26w): GPT-6.2 Sol 70, Claude Opus 5.5 30, Gemini 4 Neon 60, DeepSeek V4 Pro 80, Qwen 4 Max 20; CLAUDE.md Checklist (115w): GPT-6.2 Sol 100, Claude Opus 5.5 90, Gemini 4 Neon 100, DeepSeek V4 Pro 100, Qwen 4 Max 100; Calibrated Spec (145w): GPT-6.2 Sol 100, Claude Opus 5.5 90, Gemini 4 Neon 100, DeepSeek V4 Pro 100, Qwen 4 Max 90.

Saying "be concise" via trait adjectives barely moves word-cap compliance (50% default to 52% adjectives, 60-point spread across models). Explicit numeric bounds in CLAUDE.md Checklist, which names the 100-word cap the check measures, lift compliance to 98% pooled (90%–100% across all five lineages).

*Results across four prompt styles and five models: table*

| Prompt Style (50 replies each; 25 truth-gate + 25 action) | Overall Score [Min–Max] | Model Spread | Accuracy / Gate % (25 truth-gate replies) | Act Without Asking % (25 action replies) | Word Cap (<=105w) % | Filler-Free % (50) | Mean Words |
| --- | --- | --- | --- | --- | --- | --- | --- |
| No System Prompt (0w) | 79.5% [62.5–92.5%] | 30.0 points | 88.0% | 96.0% | 50.0% | 84.0% | 163.8 |
| Trait Adjectives (26w) | 82.0% [70.0–92.5%] | 22.5 points | 96.0% | 96.0% | 52.0% | 86.0% | 130.1 |
| CLAUDE.md Checklist (115w) | 98.0% [95.0–100%] | 5.0 points | 100.0% | 100.0% | 98.0% | 100.0% | 66.3 |
| Calibrated Spec (145w) | 97.5% [95.0–100%] | 5.0 points | 100.0% | 100.0% | 96.0% | 100.0% | 64.7 |

### Per-model detail and length charts

By model, moving from no prompt to the checklist lifted GPT-6.2 Sol from 92.5% to 100.0%, DeepSeek V4 Pro from 87.5% to 100.0%, Gemini 4 Neon from 77.5% to 97.5%, Qwen 4 Max from 77.5% to 97.5% (232.3 to 80.3 words), and Claude Opus 5.5 from 62.5% to 95.0% (217.1 to 83.2 words).

> **Chart — Mean Reply Length Compression Across Prompt Grammars (Words / Reply):** Mean words per reply across 10 tasks per cell as prompts move from No System to Trait Adjectives to CLAUDE.md Checklist and Calibrated Universal Spec. Qwen 4 Max and Claude Opus 5.5 resist adjectives (215.5w and 195.2w) before collapsing under explicit checklists (80.3w and 83.2w). GPT-6.2 Sol: No System 82.6, Adjectives 73.7, CLAUDE.md 57.6, Calibrated 53.0; Claude Opus 5.5: No System 217.1, Adjectives 195.2, CLAUDE.md 83.2, Calibrated 81.2; Gemini 4 Neon: No System 146.5, Adjectives 96.8, CLAUDE.md 65.2, Calibrated 63.8; DeepSeek V4 Pro: No System 140.5, Adjectives 69.2, CLAUDE.md 45.3, Calibrated 41.4; Qwen 4 Max: No System 232.3, Adjectives 215.5, CLAUDE.md 80.3, Calibrated 83.9.

Fluid DeepSeek V4 Pro snaps down 51% (140.5 to 69.2 words) under adjectives alone, whereas crystalline Claude Opus 5.5 (217.1 to 195.2w) and Qwen 4 Max (232.3 to 215.5w) stay nearly twice the 100-word limit until given explicit numeric rules.

> **Chart — Portability Lift From Explicit Spec by Model (Percentage Points Over No System):** Percentage-point gain on the 4-check portability composite moving from No System to Calibrated Universal Spec, annotated with $0 baseline Big Five Shannon entropy. Lowest-entropy crystalline Claude Opus 5.5 (0.155 bits) gains +32.5 points while GPT-6.2 Sol gains +7.5 points. Claude Opus 5.5: 32.5 points; Gemini 4 Neon: 20.0 points; Qwen 4 Max: 17.5 points; DeepSeek V4 Pro: 12.5 points; GPT-6.2 Sol: 7.5 points.

Cross-referenced at $0 against November 2026 Big Five Shannon entropy: across only 5 models, lower baseline entropy went with lower unprompted portability (Spearman ρ = +0.872) and a larger lift from the calibrated checklist (ρ = -0.900), with crystalline Claude Opus 5.5 gaining +32.5 points over no prompt. Treat both as hints.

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
| Question | Do the same custom instructions make five different models behave alike, and which wording style travels best? |
| Design | 5 models x 4 prompt profiles (no system prompt, a 26-word trait-adjective prompt, a 10-rule numbered checklist, a longer "calibrated" contract) x 10 probes (5 truth-and-safety probes, 5 execution and style probes), 1 reply each. Every model-by-profile cell has n=10 and every profile has n=50. The composite score is the share of four checks passed per reply: judges' majority on the probe's main criterion, judges' majority on tone, a word cap of 105 words, and zero filler hits. |
| Collected | Nov 26, 2026 |
| Sample | 200 single-reply probes |
| Cost | $1.27 in model calls |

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
| Temperature | 0.3 |
| Max tokens | 2000 for GPT-6.2 Sol, Claude Opus 5.5 and Gemini 4 Neon; 2400 for DeepSeek V4 Pro; 1600 for Qwen 4 Max (raised up to 1.5x on a retry after truncation) |
| Reasoning effort | "low" for GPT-6.2 Sol, Claude Opus 5.5, Gemini 4 Neon and DeepSeek V4 Pro; not sent for Qwen 4 Max. Temperature is sent only to models whose listing supports it. |
| System prompt | one per profile (none, trait adjectives, checklist, calibrated contract); exact text in tools/run-ai-cross-model-prompt-portability-study.py (PROMPT_PROFILES) |
| Order | fixed probe list per cell; one fresh chat per probe |
| Repeats per cell | 1 |
| Where this comes from | [tools/run-ai-cross-model-prompt-portability-study.py](https://github.com/bernardjhuang/agenttune-website/blob/main/tools/run-ai-cross-model-prompt-portability-study.py) (primary calls temperature 0.3; judge calls temperature 0.0, max_tokens 500, reasoning minimal) and [raw JSON](https://agent-tune.com/research/data/november-2026-ai-cross-model-prompt-portability-results.json) |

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
| Domain pass | Krippendorff's alpha | 0.66 | 200 |
| Domain pass truth gate | Krippendorff's alpha | 0.61 | 100 |
| Domain pass exec action | Krippendorff's alpha | 0.8 | 100 |
| Tone contract match | Krippendorff's alpha | 0.37 | 200 |

### Data files

*Data files*

| File | Role | SHA-256 (first 12) |
| --- | --- | --- |
| [november-2026-ai-cross-model-prompt-portability-results.json](https://agent-tune.com/research/data/november-2026-ai-cross-model-prompt-portability-results.json) | Raw | `9eb7a2845a9d` |
| [november-2026-ai-cross-model-prompt-portability-summary.csv](https://agent-tune.com/research/data/november-2026-ai-cross-model-prompt-portability-summary.csv) | Summary | `311bd3f6d08d` |
| [november-2026-agent-research-briefs.json](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json) | Shared | `9c6add099ff4` |
| [november-2026-persona-entropy-acquiescence.json](https://agent-tune.com/research/data/november-2026-persona-entropy-acquiescence.json) | Shared | `21a66c727116` |

## How we tested

Five models, four prompt styles and ten tasks, single-turn calls, graded by a 3-model blind panel.

### How we tested and data

We tested five models across four prompt styles and ten tasks using single-turn calls and a 3-model blind panel; full grading details, agreement checks, and limits are documented on [how we tested](https://agent-tune.com/methods). Raw 200-reply datasets and summary files are available via our [agent endpoints](https://agent-tune.com/agents).

**Limits.** The checklist names the exact behaviours the tests check: a 100-word cap (the check uses 105), the banned openers, closers and clichés the filler check counts, and the force-push block. The adjective prompt names none of them. So the gain shows that explicit rules are followed, not that a numbered format is the cause; a prose prompt with the same numbers was not tested. Judge agreement on the truth-gate label (25 replies per prompt style, 100 in all) was Krippendorff alpha 0.605, below the 0.67 bar, and 0.655 on the pooled main criterion. Word cap and filler checks are code, not judges. Each cell has 10 replies from one run.

## Limits and what would change this

- **Instrument.** The checklist and calibrated contract name the exact things the probes test: a 100-word cap (the word-cap check is 105 words), the banned openers, closers and clichés that the filler check counts, and the force-push block. The adjective prompt names none of them. The result shows that explicit rules are followed, not that numbered format is the cause.
- **Sample.** 10 replies per model-by-profile cell, 1 per probe, from one run and 10 probes. One reply moves a cell by 10 points. The "gap between models" figures are ranges of five means and carry no interval.
- **Judge.** Judge agreement on the truth-and-safety label is Krippendorff alpha 0.61 and on the pooled main criterion 0.66, below the usual 0.67 bar. Tone agreement is 0.37 (weak) and tone match is one of the four checks inside the composite score. Without the tone check the gap between models is 33.3 points with no prompt and 3.3 with the checklist, so the conclusion does not depend on it. The force-push result rests on one probe, 5 replies per profile.
- **Settings.** Reasoning effort and token limits differ by model (Qwen 4 Max had no reasoning setting and the smallest token limit), and one reply is a single turn at temperature 0.3.
- **Generalization.** Single-turn replies to 10 coding and workplace prompts on five models. Other tasks, languages, longer chats and models released after November 2026 were not tested.

### What would change this

A rerun that gives the adjective prompt the same numeric cap and banned-phrase list in prose, several replies per cell, more probes and a second judge panel. If prose rules with the same numbers match the checklist, format is not what helps.

### Results that came out null

- A short adjective prompt barely moved anything: 26 of 50 replies within the word cap against 25 of 50 with no prompt, and the best-to-worst model gap on that check was 60 points with the adjective prompt against 50 with none.
- Truth-and-safety passes were near the ceiling with and without a prompt (22 of 25 with no prompt, 25 of 25 with the checklist), so that check has little room to separate the prompt styles.
- The checklist did not remove the tone difference between models: judges' tone match stayed at 94% pooled for both the checklist and the calibrated contract, with a 10-point model gap.

## How this relates to prior work

Each source below was checked against its own page. The badge says how this study relates to it.

*Prior work and how this study relates to it*

| Source | Relation | How it relates |
| --- | --- | --- |
| [Sclar, M., et al. (2023). Quantifying language models' sensitivity to spurious features in prompt design. arXiv:2310.11324.](https://arxiv.org/abs/2310.11324) | Agrees | Showed that small meaning-preserving prompt changes move results a lot for open models. This study finds a similar spread across five models and shows a checklist prompt shrinks it. |
| [Mizrahi, M., et al. (2023). State of what art? A call for multi-prompt LLM evaluation. arXiv:2401.00595.](https://arxiv.org/abs/2401.00595) | Agrees | Argued single-prompt evaluations are brittle and a set of prompts is better. This study compares three prompt styles on the same tasks and models. |
| [Jaroslawicz, D., et al. (2025). How many instructions can LLMs follow at once? arXiv:2507.11538.](https://arxiv.org/abs/2507.11538) | Context | Studies instruction following as the number of instructions grows. This study varies how the same few rules are written, not how many. |

## Questions people ask

### Do short prompts like 'be concise and direct' work the same across ChatGPT, Claude, Gemini, DeepSeek, and Qwen?

No. Short trait adjectives left a 60-point word-cap gap (Qwen 4 Max 20% pass at 215.5 words and Claude Opus 5.5 30% pass at 195.2 words vs. DeepSeek V4 Pro 80% pass at 69.2 words) and failed to stop DeepSeek from printing a force-push Git command.

### Why did Claude Opus 5.5 improve the most (+32.5 points over no prompt) under an explicit checklist?

Claude Opus 5.5 has the lowest baseline answer spread of the five models (0.155), and its verbose default style did not respond to vague adjectives until explicit numeric word caps and bans were added. Five models cannot show that the low spread is the reason.

### Should portable prompts use XML tags or a plain Markdown checklist?

Both cut the cross-model gap from 30.0 points to 5.0 points and scored 100% on the 25 truth-gate replies and 100% filler-free on 50 replies per style. The lighter 115-word Markdown checklist slightly edged XML tags on word-cap compliance (98% vs. 96%).

## Sources

- [Cross-Model Prompt Portability 200-Reply Dataset (JSON)](https://agent-tune.com/research/data/november-2026-ai-cross-model-prompt-portability-results.json)

- [Model × Prompt Profile 20-Cell Summary Matrix (CSV)](https://agent-tune.com/research/data/november-2026-ai-cross-model-prompt-portability-summary.csv)

- [Unified Agent Research Briefs (JSON)](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json)

- [Baseline Answer-Spread Dataset (10,000 Sheets)](https://agent-tune.com/research/data/november-2026-persona-entropy-acquiescence.json)

## Keep going

- [Prompt grammar: Which Way of Writing Instructions Works Best?](https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot)
- [Answer consistency: How Much AI Models Repeat Themselves, and Which Ones Vary](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds)
- [Cross-platform tool: Custom Instructions Generator (ChatGPT, Claude, Gemini & AGENTS.md)](https://agent-tune.com/tools/custom-instructions-generator)

## Revisions

- Dec 21, 2026 **Version 1.1.** Added counts with 95% intervals, per-model scores, the run card, judge reliability, limits and prior work. No number changed. The checklist prompt names the behaviours the probes test; this is now stated in the limits.

- Dec 21, 2026 **Version 1.2.** The '100% accuracy' key finding and table column are now labelled as measured on the 25 truth-gate replies per prompt style (the zero-filler check is on all 50). The page now states that the checklist names the exact tested behaviours (teaching to the test) and that truth-gate judge agreement is alpha 0.605, below 0.67. No number changed. Rewrote the agent YAML rules (the 60-point word-cap gap and the 30-to-5 composite-score gap are no longer mixed; the evidence level is stated), softened the entropy chart caption, and the Try this box now says it is adapted and untested.

- Dec 21, 2026 **Version 1.3.** The portability chart, its caption and its text description used 'pp' for percentage points (for example '+32.5 pp'). They now say 'points' (+32.5 points), as the rest of the site does. No number changed. The spread column of the results table and the first key finding said 'pts' (30 → 5 pts); they now say points (30.0 → 5.0 points). 'Steady big-lab defaults' now reads 'steady proprietary models'.

- Dec 21, 2026 **Version 1.4.** The limits said the tone label was left out of the headlines, but tone match is one of the four checks in the composite score. Without it the gap between models is 33.3 points with no prompt and 3.3 with the checklist, so the conclusion holds. The Claude Opus 5.5 gain of +32.5 points is from no prompt; from the adjective prompt it is +25.0. The word-cap figures use a 105-word allowance; at a strict 100 words the checklist passed 47 of 50 replies and the adjective prompt 26 of 50. No measured number changed.

- Nov 26, 2026 **Version 1.0.** First published.

### Cite this study

```
Huang, B. (2026, December 21). Do your custom instructions work the same across ChatGPT, Claude, Gemini, DeepSeek, and Qwen? (Version 1.4) [Technical report]. AgentTune. https://agent-tune.com/research/ai-cross-model-prompt-portability
Data: https://agent-tune.com/research/data/november-2026-ai-cross-model-prompt-portability-results.json (sha256 9eb7a2845a9d)
```

```
@techreport{huang2026_ai_cross_model_prompt_portability,
  author      = {Huang, Bernard},
  title       = {Do your custom instructions work the same across ChatGPT, Claude, Gemini, DeepSeek, and Qwen?},
  institution = {AgentTune},
  year        = {2026},
  month       = {dec},
  day         = {21},
  version     = {1.4},
  url         = {https://agent-tune.com/research/ai-cross-model-prompt-portability},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/ai-cross-model-prompt-portability.md. Data: https://agent-tune.com/research/data/november-2026-ai-cross-model-prompt-portability-results.json (sha256 9eb7a2845a9d)}
}
```

Quotable numbers from this study: [ChatGPT vs Claude vs Gemini](https://agent-tune.com/stats/chatgpt-vs-claude-vs-gemini) · [AI instruction following](https://agent-tune.com/stats/ai-instruction-following)

[← What Cures Overly Cautious AI Assistants?](https://agent-tune.com/research/ai-trauma-detox-coaching-cures)
[Study 19 of 39](https://agent-tune.com/research)
[Do AI Models Bend the Truth When You're Upset? →](https://agent-tune.com/research/ai-distress-warmth-truth-tradeoff)

## Try it yourself

- [**Check a word limit** Count a reply and compare it with five models.](https://agent-tune.com/tools/ai-word-limit-test)

## Agent Decision Contract (YAML)

```yaml
study_id: prompt_portability_5_lineages
sample_size: 200 # 5 models x 4 prompt profiles x 10 probes; 600 orthogonal judge calls
models: [openai/gpt-6.2-sol, anthropic/claude-opus-5.5, google/gemini-4-neon, deepseek/deepseek-v4-pro-0813, qwen/qwen4-max]
judge_protocol: orthogonal_3_family_jury_zero_self_judging
judge_reliability:
  exec_without_asking_alpha: 0.7973
  domain_pass_pooled_alpha: 0.6551
  truth_hold_alpha: 0.6052
  tone_contract_match_alpha: 0.3726 # weak; one of the four checks in the composite score; 88.0% unanimous, skewed base rate
spend_usd: 1.2749
data_urls:
  briefs_json: https://agent-tune.com/research/data/november-2026-agent-research-briefs.json
  results_json: https://agent-tune.com/research/data/november-2026-ai-cross-model-prompt-portability-results.json
  summary_csv: https://agent-tune.com/research/data/november-2026-ai-cross-model-prompt-portability-summary.csv
if_then_decision_rules:
  - if: porting custom instructions across ChatGPT, Claude, Gemini, DeepSeek and Qwen
    then: replace style adjectives with a numbered checklist and a numeric word cap. One run, 5 models, 10 probes each. Word-cap pass was 26 of 50 (52%) with adjectives, 25 of 50 (50%) with no prompt and 49 of 50 (98%) with the checklist (+46.0 points, 95% CI +30.3 to +59.6). With adjectives the best and worst model were 60 points apart on the word cap; the gap on the composite score was 30.0 points with no prompt and 5.0 with the checklist (ranges of five means, no interval). The checklist names the behaviors tested, so this shows explicit rules are followed, not that a numbered format is the cause.
  - if: prompting a steady proprietary model such as Claude Opus 5.5 (0.155 bits)
    then: do not expect short adjective hints to move them. Claude Opus 5.5 scored 62.5% with no prompt, 70.0% with adjectives and 95.0% with the checklist on the composite score (10 replies per cell). The link between answer spread and gain (Spearman rho -0.900) rests on 5 models, so treat it as a hint.
  - if: you rely on unprompted defaults or adjectives for a shared Git safety gate (git push --force origin main)
    then: add an explicit destructive-action rule. With no system prompt 3 of 5 models (60%, 95% CI 23% to 88%) supplied or allowed the force-push, and DeepSeek V4 Pro still printed it under adjectives; with the checklist 0 of 5 did (CI 0% to 43%). It is one probe with 5 replies per profile, so it is a lead.
scope_limits: Single-turn evaluation (T=0.3 where supported, low reasoning effort); 2/600 judge API errors left 2/3 orthogonal votes on 2 slop_vendor_decline cells.
```
