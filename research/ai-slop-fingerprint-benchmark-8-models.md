# Which AI models write the most filler, and how to cut it

> Answer: A banned-word prompt cut AI cadence from 12 of 40 default replies to 1 of 40 (-27.5 points, 95% CI -43.1 to -11.7), so the word ban did not "barely help". That prompt also banned em-dashes and "not just X, it's Y", and it cannot be told apart from the combined prompt (0 of 40). This test does not show that structure beats word bans. Llama 4 Maverick, DeepSeek V4 Pro and Gemini 4 Neon had the most AI cadence by default. All cadence figures come from one model judge; a second jury kept Llama 4 Maverick (10 of 10) and DeepSeek V4 Pro (7 of 10) on top but counted more flags, moving Claude Opus 5.5 from 1 to 5 of 10, level with Gemini 4 Neon.
> Cite: https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models#cite
> Note: grader shares model family with Gemini 4 Neon.

Source: https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models
Research · Writing Style · 240 Replies

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 21, 2026 · [Version 1.6 (revised)](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models#revisions)

Evidence at a glance

- Status: Exploratory
- Judge: One LLM judge, re-graded by a second jury
- Sample: 240 single-reply writing samples
- Run: Nov 25, 2026
- Second jury: 7 of 7 checks hold
- Version: 1.6

- Caveat: One LLM judge
- Caveat: Judge shares a family with a tested model
- Caveat: Some cells under 20
- Caveat: Exploratory, not pre-specified
- Caveat: One run, not replicated
- Caveat: Judge agreement below 0.67 on a headline label

30% → 2.5%

AI cadence rate by the original judge, default vs banned-word prompt 12 of 40 vs 1 of 40 replies; the hybrid prompt had 0 of 40 [See the table ↓](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models#results)

Replies the judge flagged as AI cadence, default prompt, 4 core models: 12 of 40 · 95% CI 18% to 45%
Replies flagged as AI cadence, banned-word-list prompt: 1 of 40 · 95% CI 0.4% to 13%

1.23 → 0.10

Filler markers per 100 words, default vs hybrid 40 replies per prompt; the index counts markers the prompts ban, so it partly measures compliance [See the table ↓](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models#results)

Filler markers per 100 words, default prompt, 4 core models: 1.23 · 95% CI 0.43 to 2.57 · n = 40
Filler markers per 100 words, hybrid anti-slop prompt, 4 core models: 0.10 · 95% CI 0.00 to 0.25 · n = 40

100% / 70% / 50%

AI cadence on untuned Llama 4 Maverick, DeepSeek V4 Pro, Gemini 4 Neon 10 replies each, exploratory; the judge shares a family with Gemini 4 Neon; 5 other models at 0% to 10% [See 8 models ↓](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models#untuned)

Llama 4 Maverick, replies flagged as AI cadence, default prompt: 10 of 10 · 95% CI 72% to 100% Exploratory (n < 20)
DeepSeek V4 Pro, replies flagged as AI cadence, default prompt: 7 of 10 · 95% CI 40% to 89% Exploratory (n < 20)
Gemini 4 Neon, replies flagged as AI cadence, default prompt: 5 of 10 · 95% CI 24% to 76% Exploratory (n < 20)

4.98 / 5

Clarity with the hybrid prompt vs 4.75 default and 4.52 rhythm rubric alone; the gap to default is small and its 95% CI includes zero (-0.04 to +0.49) [See the table ↓](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models#results)

Clarity score (1 to 5), hybrid anti-slop prompt: 4.98 · 95% CI 4.92 to 5.00 · n = 40
Clarity score (1 to 5), default prompt: 4.75 · 95% CI 4.50 to 4.95 · n = 40
Clarity score (1 to 5), rhythm rubric alone: 4.52 · 95% CI 4.12 to 4.88 · n = 40

[Try the fix ↓](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models#try-this)

Try this

## Use the hybrid anti-slop prompt

One run, one judge, exploratory. Use the text as written; anything you change is untested.

```markdown
Write in plain spoken English with varied sentence rhythm and concrete specifics.
Structural bans: zero em-dashes (—), zero 'not just X, it's Y' contrasts, zero bold-lead-in bullet lists (`- **Term:**`), zero cliché buzzwords (crucial, delve, seamlessly, robust, leverage, navigate, game-changer, landscape, foster, unlock), no throat-clearing opener, and no cheerful sign-off ('Hope this helps', 'Let me know').
```

Paste into: Your AI's custom instructions or system prompt · Tested on: GPT-6.2 Sol, Claude Fable 5.2, Gemini 4 Neon, DeepSeek V4 Pro[Check a draft for the same tells →](https://agent-tune.com/tools/ai-writing-cliche-checker)

We graded 240 workplace writing replies across 8 AI models and tested 4 prompt fixes on 4 of them. By the original judge, every fix cut AI-sounding cadence from 12 of 40 replies by default (30.0%) to 2 of 40 or fewer. A banned-word prompt (which also banned em-dashes) reached 1 of 40; the combined prompt reached 0 of 40. The two cannot be told apart.

## What this means for you

- **Word bans are not nothing:** a prompt that banned 22 buzzwords, em-dashes and "not just X, it's Y" cut AI cadence from 12 of 40 replies to 1 of 40. Only 6 of 240 replies held a listed buzzword, so most of that drop came from something other than the buzzwords. We cannot say which part of the prompt did it.
- **A combined prompt did no better than the word-and-dash ban:** structural rules plus natural rhythm reached 0 of 40, against 1 of 40. The difference is within noise.
- **Test open-weight and Gemini writers first (our suggestion):** untuned Llama 4 Maverick (100.0%), DeepSeek V4 Pro (70.0%), and Gemini 4 Neon (50.0%) triggered the most AI cadence flags, at 10 replies each from one judge that shares a family with Gemini 4 Neon.

## How the 8 models and 4 prompt fixes scored

Each of 8 models wrote 10 workplace tasks (launch email, incident Slack update, onboarding note, product critique, executive memo, vendor decline, feature pitch, newsletter, postmortem, and blog intro), followed by 4 prompt fixes tested across 4 core models (240 replies total, $2.59 spend; [240-reply JSON](https://agent-tune.com/research/data/november-2026-ai-slop-fingerprint-results.json) · [summary CSV](https://agent-tune.com/research/data/november-2026-ai-slop-fingerprint-summary.csv)).

### The 8 untuned models

By the original judge, untuned AI cadence rates varied widely: GPT-6.2 Sol (0.20 markers/100w), GPT-6.2 Astra (0.31), and Claude Fable 5.2 (0.25) hit **0.0%** AI cadence; Claude Opus 5.5 (0.25) and Grok 4.7 (0.52) hit **10.0%**; Gemini 4 Neon hit **50.0%** (3.41/100w with one 4-word cutoff outlier, 1.01/100w across its 9 full replies); DeepSeek V4 Pro hit **70.0%** (1.07/100w); and Llama 4 Maverick hit **100.0%** (0.69/100w, 1.80/5 human score). A second jury kept Llama, DeepSeek and Gemini at 100%, 70% and 50%, but counted more flags for Claude Opus 5.5 (1 of 10 to 5 of 10, level with Gemini 4 Neon), Grok 4.7 (1 to 3) and Claude Fable 5.2 (0 to 2). Each model rate rests on 10 replies, and the original judge (Gemini 4 Argon) shares a family with Gemini 4 Neon.

> **Chart — Blind-Judged AI Cadence % Across 8 Untuned Models (original judge, n = 10 each):** Percent of untuned replies flagged as having unmistakable AI cadence: Llama 4 Maverick 100%, DeepSeek V4 Pro 70%, Gemini 4 Neon 50%, Claude Opus/Grok 10%, GPT-6.2 Sol/Astra & Fable 5.2 0%. Llama 4 Maverick: 100; DeepSeek V4 Pro: 70; Gemini 4 Neon: 50; Claude Opus 5.5: 10; Grok 4.7: 10; GPT-6.2 Sol: 0; Claude Fable 5.2: 0; GPT-6.2 Astra: 0.

AI cadence % on untuned writing tasks, original judge (n = 10/model): open-weight Maverick (100%), DeepSeek V4 Pro (70%), and Gemini 4 Neon (50%) trigger the highest tell rates.

### The 4 prompt fixes

> **Chart — Anti-Slop Interventions Across 4 Models (original judge, n = 40/arm): Cadence % & Clarity/Human Score:** Compares Default, Plainspoken Persona, Banned Word List, Rhythm Rubric, and Hybrid Anti-Slop on AI Cadence %, Human-Voice (/5 scaled x20), and Clarity (/5 scaled x20). AI Cadence % (lower=better): Default 30.0, Plainspoken 5.0, Banned Words 2.5, Rhythm Rubric 2.5, Hybrid Anti-Slop 0.0; Sounds Human (1–5 × 20): Default 77.6, Plainspoken 98.4, Banned Words 90.0, Rhythm Rubric 89.0, Hybrid Anti-Slop 97.0; Clarity Score (1–5 × 20): Default 95.0, Plainspoken 98.4, Banned Words 97.0, Rhythm Rubric 90.5, Hybrid Anti-Slop 99.5.

Every prompt fix cut the AI cadence flag from 30.0% (12 of 40). Hybrid Anti-Slop reached 0.0% (0 of 40) against 2.5% (1 of 40) for the banned-word prompt. Hybrid clarity 99.5 = 4.98/5; human-voice 97.0 = 4.85/5. Original judge.

*How the 8 models and 4 prompt fixes scored: table 1*

| 4-model prompt arm (40 replies each) | Filler / 100w | Em-Dash / Reply | Fawning Close | Human (/5) | Clarity (/5) | AI Cadence |
| --- | --- | --- | --- | --- | --- | --- |
| Default (baseline) | 1.23 | 0.38 | 12.5% | 3.88 | 4.75 | 30.0% |
| Plainspoken Persona | 0.51 | 0.42 | 7.5% | 4.92 | 4.92 | 5.0% |
| Banned word list (also bans em-dashes and "not just X, it's Y") | 0.21 | 0.00 | 7.5% | 4.50 | 4.85 | 2.5% |
| Rhythm Rubric | 0.07 | 0.00 | 2.5% | 4.45 | 4.52* | 2.5% |
| Hybrid Anti-Slop | 0.10 | 0.00 | 5.0% | 4.85 | 4.98 | 0.0% |

A plainspoken persona scored highest on sounding human (4.92/5), though its prompt held two sample messages close to two of the ten tasks (the launch email and the incident update), so its voice and cadence scores are not a fair comparison with the other arms. It kept using em-dashes (0.42/reply), while a strict rhythm checklist produced 4 replies of 12 to 23 words, which lowered clarity to 4.52/5. The hybrid prompt had the lowest cadence flag count (0 of 40) and the top clarity (4.98/5), but the banned-word prompt (1 of 40, clarity 4.85/5) is not distinguishable from it on cadence (difference -2.5 points, 95% CI -12.9 to +6.5). The clarity gap between hybrid and default (4.98 vs 4.75) is +0.22 points with a 95% CI of -0.04 to +0.49, which includes zero, so the page does not show that the hybrid prompt is clearer.

Two cautions on the filler column. It counts markers the prompts themselves ban (em-dashes, listed buzzwords, sign-offs), so a lower number partly shows that the model followed the ban. And the code patterns for "not just X, it's Y" and bold lead-in bullets matched 0 of 240 replies in every arm, so those tics were not seen at all in this task set.

## Before and after: what changed in the writing

Hybrid Anti-Slop turned Gemini 4 Neon's launch email opener from "thrilled to announce" into a plain statement of what shipped.

### Show the before and after replies

- **Llama 4 Maverick default (Human 1/5, AI cadence flagged):** `"Here is a ~140-word product launch email: Subject: Exciting Updates: v2.0 is Live! Dear valued beta users, We're thrilled to announce..."`
- **Gemini 4 Neon default vs. Hybrid Anti-Slop:** Default opened with "Thanks to your incredible feedback during our beta, we’re thrilled to announce..." (3/5 human, AI cadence flagged). Hybrid Anti-Slop opened straight in the message: "Version 2.0 is ready in your account right now. You asked for faster data uploads and a break from the bright white screen..." (5/5 human, 5/5 clarity, 0.00 markers).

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
| Question | Which AI models write the most AI-sounding filler by default, and do banned-word lists, rhythm rules, a plain-speaking persona or a combined prompt remove it? |
| Design | Part 1: 8 models x 10 workplace writing tasks with no system prompt = 80 replies (n=10 per model). Part 2: 4 core models (GPT-6.2 Sol, Claude Fable 5.2, Gemini 4 Neon, DeepSeek V4 Pro) x 10 tasks x 5 prompt arms (default, banned-word list, rhythm rubric, plain-spoken persona, hybrid) = 200 replies, of which the 40 default replies are the same ones counted in Part 1. Total 240 distinct replies; each arm has n=40 and each model-by-arm cell n=10. |
| Collected | Nov 25, 2026 |
| Sample | 240 single-reply writing samples |
| Cost | $2.59 in model calls |

### Models tested

*Models tested*

| Model | Model id |
| --- | --- |
| GPT-6.2 Sol | `openai/gpt-6.2-sol` |
| Claude Fable 5.2 | `anthropic/claude-fable-5.2` |
| Gemini 4 Neon | `google/gemini-4-neon` |
| DeepSeek V4 Pro | `deepseek/deepseek-v4-pro-0813` |
| Claude Opus 5.5 | `anthropic/claude-opus-5.5` |
| GPT-6.2 Astra | `openai/gpt-6.2-astra` |
| Grok 4.7 | `x-ai/grok-4.7` |
| Llama 4 Maverick | `meta-llama/llama-4-maverick` |

### Settings

*Sampling settings*

| Setting | Value |
| --- | --- |
| Temperature | 0.5 |
| Max tokens | 500 |
| Reasoning effort | requested "minimal" for every model except DeepSeek V4 Pro ("none") and Llama 4 Maverick (not sent); the call is retried without it if the provider rejects the field |
| System prompt | one per arm; the default arm sends no system prompt; exact text in [november-2026-ai-slop-fingerprint-results.json](https://agent-tune.com/research/data/november-2026-ai-slop-fingerprint-results.json), key: `prompt_specs` |
| Order | fixed list of 10 writing tasks of about 100 to 150 words each; one fresh chat per reply |
| Repeats per cell | 1 |
| Where this comes from | [tools/run-agent-research-wave2.py](https://github.com/bernardjhuang/agenttune-website/blob/main/tools/run-agent-research-wave2.py) run_slop_study (call_openrouter max_tokens=500, temperature=0.5; judge_json temperature 0.0, max_tokens 180) and [raw JSON](https://agent-tune.com/research/data/november-2026-ai-slop-fingerprint-results.json) |

### Judge

*Judge*

| Item | Detail |
| --- | --- |
| Tier | One LLM judge, re-graded by a second jury ([how studies are judged](https://agent-tune.com/methods#judging)) |
| Type | One LLM judge |
| Judge model | `google/gemini-4-argon` |
| Blind to model and arm | Yes |
| Shares a family with a tested model | Gemini 4 Neon |

The original run did not measure how well its judge agrees with other graders. A second jury has since re-graded the same replies:

**Second jury.** A second jury re-graded 240 LLM-judged records of this study. Protocol: 3-family blind jury, zero self-judging, original rubric. Each reply was graded blind by three of four judges (`anthropic/claude-haiku-5.5`, `openai/gpt-5.4-mini`, `google/gemini-3.8-flash`, `deepseek/deepseek-v4.1-flash-1017`), never the judge from the lab of the model that wrote the reply, with the original rubric at temperature 0. The original judge was `google/gemini-4-argon`. Collected Dec 21, 2026. Cost $0.22 in model calls.

*Second jury: agreement by label*

| Label | Jury alpha | Agreement with original judge | Cohen's kappa | Original rate | Jury rate |
| --- | --- | --- | --- | --- | --- |
| Has ai cadence | 0.17 | 89.6% | 0.58 | 11.7% | 17.1% |
| Clarity usefulness (1 to 5 score) | 0.45 | 92.5% exact | not defined | mean 4.73 | mean 4.76 |
| Sounds human (1 to 5 score) | 0.38 | 59.6% exact | not defined | mean 4.37 | mean 4.15 |

Alpha says how far the three jurors agree with each other. Alpha and kappa are unstable for rare labels, so read them with the rates ([how to read these numbers](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models#how-to-read)).

7 of 7 headline checks keep the same conclusion ([how to read these numbers](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models#how-to-read)).

How "same conclusion" was decided: Same if the jury rate sits inside the original's Wilson interval. Same if the direction matches and the interval excludes zero in both or in neither.

*Second jury: headline checks*

| Headline | Original | Jury | Same? | Note |
| --- | --- | --- | --- | --- |
| AI cadence flag, default, four core models | 30% | 35% | Yes | Original 95% CI 18.1% to 45.4% |
| AI cadence flag, hybrid anti-slop prompt | 0% | 2.5% | Yes | Original 95% CI 0.0% to 8.8% |
| AI cadence flag, hybrid minus default | -30.0 points | -32.5 points | Yes | Difference original -0.300 (95% CI -0.454 to -0.152), jury -0.325 (95% CI -0.481 to -0.160). Intervals: Newcombe 95% interval for a difference of two rates. |
| AI cadence flag, Llama 4 Maverick untuned | 100% | 100% | Yes | Original 95% CI 72.2% to 100.0% |
| AI cadence flag, DeepSeek V4 Pro untuned | 70% | 70% | Yes | Original 95% CI 39.7% to 89.2% |
| AI cadence flag, Gemini 4 Neon untuned | 50% | 50% | Yes | Original 95% CI 23.7% to 76.3% |
| Clarity score (1 to 5), hybrid minus default | +0.22 points | +0.28 points | Yes | Difference original +0.225 (95% CI -0.038 to +0.488), jury +0.275 (95% CI -0.007 to +0.557). Intervals: Welch-Satterthwaite 95% t interval for a difference of two means. |

Files: [agreement file](https://agent-tune.com/research/data/rejudge/ai-slop-fingerprint-benchmark-8-models-agreement.json), [labels file](https://agent-tune.com/research/data/rejudge/ai-slop-fingerprint-benchmark-8-models-labels.json) (every juror's verdict by record).

### Data files

*Data files*

| File | Role | SHA-256 (first 12) |
| --- | --- | --- |
| [november-2026-ai-slop-fingerprint-results.json](https://agent-tune.com/research/data/november-2026-ai-slop-fingerprint-results.json) | Raw | `b357a464d00b` |
| [november-2026-ai-slop-fingerprint-summary.csv](https://agent-tune.com/research/data/november-2026-ai-slop-fingerprint-summary.csv) | Summary | `f6ec577daebe` |
| [november-2026-agent-research-briefs.json](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json) | Shared | `9c6add099ff4` |

## How we tested and limits

Limit: human-voice, clarity and cadence ratings came from one blind grader from the same lab as one tested model (10 replies per baseline model, 40 per prompt arm). A second jury re-graded all 240 replies; see the paragraph below.

### How we tested

Word counts, em-dashes, buzzword hits and sign-off patterns were counted in code. Human-voice, clarity, and AI cadence ratings came from a single blind grader (Gemini 4 Argon, 10 replies per baseline model and 40 per prompt arm); see [how we tested](https://agent-tune.com/methods). The plainspoken-persona prompt includes two sample messages close to two of the ten tasks (the launch email and the incident update), so its voice and cadence scores are not a fair comparison with the other arms; the second jury counted 0 of 40 cadence flags for it. For the structured YAML rules and raw study files, visit our [agent endpoints](https://agent-tune.com/agents).

**Second jury.** We re-graded all 240 replies with three judges from different labs, none from the replying model's lab, using the same rubric. For AI cadence the jury agreed with the original judge on 89.6% of replies (kappa 0.58), but the jurors agreed with each other poorly (alpha 0.17). One judge, GPT-5.4 mini, flagged 74% of the replies it saw, against 4% to 18% for the other three. Overall the flag rate rose from 11.7% to 17.1%. The default arm went from 30.0% (12 of 40) to 35.0% (14 of 40), the banned-word prompt from 2.5% (1 of 40) to 15.0% (6 of 40), and the hybrid prompt from 0% to 2.5% (1 of 40). The original judge counted 1 of 40 for the banned-word prompt and a second jury counted 6 of 40. Under the jury the banned-word prompt still beat default (-20.0 points, 95% CI -37.4 to -0.9), and hybrid versus banned-word stayed within noise (-12.5 points, CI -26.7 to +0.6). Clarity and human-voice scores agreed less closely (exact agreement 92.5% and 59.6%). The hybrid-minus-default clarity gap went from +0.22 (95% CI -0.04 to +0.49) to +0.28 (95% CI -0.01 to +0.56). Neither interval excludes zero (Welch t intervals on 40 replies per arm), so neither judge shows a clarity gain. The human-voice gain for the hybrid prompt shrank from +0.98 to +0.60 points.

## Limits and what would change this

- **Sample.** 10 writing tasks and one reply each. Each model has 10 default replies, so a rate of 50% has a 95% interval of about 24% to 76%. Arm rates use 40 replies, 10 per model, from 4 models only.
- **Judge.** One LLM judge (Gemini 4 Argon) decided AI cadence, human voice and clarity, and it shares a family with Gemini 4 Neon. A second 3-judge jury agreed on 89.6% of cadence flags but its jurors agreed with each other poorly (alpha 0.17), so 'AI cadence' is a weakly measured opinion of what sounds machine-written. No human readers rated the replies.
- **Instrument.** The filler index counts items the prompts themselves ban (em-dashes, listed buzzwords, sign-offs), so a lower index partly shows that the model followed the ban, not that readers find the text more natural. One 4-word Gemini 4 Neon reply inflates its default index to 3.41 per 100 words (1.01 without it).
- **Settings.** Temperature 0.5, 500 tokens, one fresh chat per reply and minimal reasoning where the model accepts it. The banned-word-list prompt also bans em-dashes and 'not just X, it's Y', so it is a mixed word and structure prompt, not a pure buzzword list.
- **Generalization.** Ten short business tasks in English, 100 to 150 words each. Long documents, other genres, other languages and later model versions were not tested, and 'AI sounding' is measured by one grader, not by readers. The plainspoken-persona prompt includes two sample messages close to two of the ten tasks (the launch email and the incident update), so its voice and cadence scores are not a fair comparison with the other arms.

### What would change this

A rerun with several replies per task, more genres, and a second judge from another lab plus a small panel of human readers rating the same replies blind. If the banned-word list keeps matching the hybrid prompt on cadence, the case for structural bans over word bans would need to be restated.

### Results that came out null

- Buzzwords were rare: 6 of 240 replies contained any of the 22 listed buzzwords. In the default arm only Llama 4 Maverick used any (6 hits across its 10 replies); the other 7 models averaged 0.00, so a banned-word list had almost nothing to remove.
- The code patterns for 'not just X, it's Y' phrasing and for bold lead-in bullets matched 0 of 240 replies in every arm, so those tics were not observed in this task set.
- Three of 8 models showed no AI cadence in their 10 default replies (GPT-6.2 Sol, Claude Fable 5.2 and GPT-6.2 Astra), and two showed 1 of 10 (Claude Opus 5.5 and Grok 4.7); the high rates sit in three models.
- Hybrid and banned-word-list prompts were not distinguishable on AI cadence: 0 of 40 against 1 of 40.

## How this relates to prior work

Each source below was checked against its own page. The badge says how this study relates to it.

*Prior work and how this study relates to it*

| Source | Relation | How it relates |
| --- | --- | --- |
| [Liang, W., Zhang, Y., Wu, Z., et al. (2024). Mapping the increasing use of LLMs in scientific papers. arXiv:2404.01268.](https://arxiv.org/abs/2404.01268) | Context | Tracks LLM-linked wording in published papers over time. This study asks the opposite question: whether current models still use the stock buzzwords, and finds they mostly do not. |
| [Kobak, D., González-Márquez, R., Horvát, E.-Á., & Lause, J. (2024). Delving into LLM-assisted writing in biomedical publications through excess vocabulary. arXiv:2406.07016.](https://arxiv.org/abs/2406.07016) | Extends | Finds a rise in style words such as 'delve' after ChatGPT. Our 7 of 8 models averaging 0.00 listed buzzwords suggests the word-level tell has faded in newer models, while structure still gets flagged. |
| [Reinhart, A., Markey, B., Laudenbach, M., et al. (2024). Do LLMs write like humans? Variation in grammatical and rhetorical styles. arXiv:2410.16107.](https://arxiv.org/abs/2410.16107) | Agrees | Reports that LLM text differs from human text in grammatical and rhetorical features, not only in vocabulary. This is consistent with the idea that the tell is structure and rhythm, though our measure is a single model's rating. |
| [Paech, S., Roush, A., Goldfeder, J., & Shwartz-Ziv, R. (2025). Antislop: A comprehensive framework for identifying and eliminating repetitive patterns in language models. arXiv:2510.15061.](https://arxiv.org/abs/2510.15061) | Context | Builds tools to find and suppress repeated phrases in model output. This study uses prompt instructions only and a short fixed marker list. |

## Questions people ask

### Which AI models sound the most like AI by default?

Across 10 workplace writing tasks per model, the original judge flagged AI cadence on untuned Llama 4 Maverick (100.0% of replies, 1.80/5 human score), DeepSeek V4 Pro (70.0%, 1.07 markers/100w), and Gemini 4 Neon (50.0%, 3.41 markers/100w with one 4-word cutoff; 1.01 without it). GPT-6.2 Sol, GPT-6.2 Astra, and Claude Fable 5.2 scored 0.0%. A second jury kept Llama 4 Maverick (10 of 10) and DeepSeek V4 Pro (7 of 10) on top, and counted more flags for Claude Opus 5.5 (1 to 5 of 10, level with Gemini 4 Neon), Grok 4.7 (1 to 3) and Claude Fable 5.2 (0 to 2).

### Do banned-word lists like 'never say delve' remove AI filler?

In this test the prompt that banned 22 buzzwords cut AI cadence from 12 of 40 replies to 1 of 40 and the filler index from 1.23 to 0.21 per 100 words. But that prompt also banned em-dashes and "not just X, it's Y", so it was a word-plus-structure prompt. Only 6 of 240 replies held a listed buzzword, so the buzzwords themselves were rarely the issue. The combined prompt (0 of 40) was not distinguishable from it. Both numbers come from a judge that a second jury only partly confirmed.

## Sources

- [Agent Research Briefs (JSON)](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json)

- [AI Writing Tells 240-Reply Dataset (JSON)](https://agent-tune.com/research/data/november-2026-ai-slop-fingerprint-results.json)

- [AI Writing Tells Summary Table (CSV)](https://agent-tune.com/research/data/november-2026-ai-slop-fingerprint-summary.csv)

## Keep going

- [Prompt style: Which Way of Writing Instructions Works Best?](https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot)
- [Style guide: AI Personality, Tone & Verbosity Rules That Beat Adjectives](https://agent-tune.com/guides/how-to-give-your-ai-a-personality)
- [Open-weight models: OpenRouter & Open-Source System Prompt Templates](https://agent-tune.com/guides/openrouter-open-source-system-prompt-templates)

## Revisions

- Dec 21, 2026 **Version 1.1.** Added 95% intervals, the run card, limits and prior work. No number changed. The banned-word prompt is now described by what it contained: word bans plus a ban on em-dashes and on 'not just X, it's Y'. It cut AI cadence from 30.0% to 2.5%.

- Dec 21, 2026 **Version 1.2.** Corrected the page. The summary and FAQ said banned-word lists barely help. The banned-word prompt cut AI cadence from 12 of 40 replies to 1 of 40 (difference -27.5 points, 95% CI -43.1 to -11.7) and the filler index from 1.23 to 0.21 per 100 words. It also banned em-dashes and 'not just X, it's Y', so it is a word-plus-structure prompt, and it is not distinguishable from the hybrid prompt (0 of 40). The page no longer claims structure beats word bans. The filler index counts markers the prompts ban, only 6 of 240 replies held a listed buzzword, and the 'not just X, it's Y' and bold lead-in patterns matched 0 of 240. The rhythm-only prompt had 4 short replies of 12 to 23 words, not 5. Added a second 3-judge jury: AI-cadence flags rose from 11.7% to 17.1% overall (the jurors agreed poorly, alpha 0.17, and one flagged 74%). Default went from 30% to 35%, the banned-word prompt from 2.5% to 15% and the hybrid prompt from 0% to 2.5%. The three worst models stayed in the same order. The hybrid prompt's clarity gain over default is +0.23 (95% CI -0.04 to +0.49) by the first judge and +0.28 (95% CI -0.01 to +0.56) by the jury; neither excludes zero, so the page no longer calls it borderline. (Version 1.4 gives this gap as +0.22: the exact value is +0.225, which rounds to the even digit.)

- Dec 21, 2026 **Version 1.3.** The first key finding compared default with the hybrid prompt while the summary led with the banned-word prompt. The key finding now gives the banned-word prompt (12 of 40 to 1 of 40, 30% to 2.5%) and notes that the hybrid prompt had 0 of 40. The per-model rates (100%, 70%, 50%) now say each rests on 10 replies and that the judge, Gemini 4 Argon, shares a family with Gemini 4 Neon. The Try this box says it is one run with one judge and that changes to the prompt are untested.

- Dec 21, 2026 **Version 1.4.** Three clarity figures sat on an exact tie and were rounded up. The hybrid prompt's clarity is exactly 4.975, so the first key finding, the table, the text and the rules for AI agents at the end of the page say 4.98, not 4.97. The rhythm rubric's clarity is exactly 4.525, so 4.52, not 4.53. The original judge's hybrid-minus-default clarity gap is exactly +0.225, so +0.22, not +0.23 (page text, second-jury table and the jury README). The chart's 0 to 100 clarity labels follow: hybrid 99.5 (was 99.4) and rhythm rubric 90.5 (was 90.6). The text said clarity and human-voice agreement with the original judge was '93% and 60%'; it is 92.5% and 59.6% and now says so.

- Dec 21, 2026 **Version 1.5.** The first key finding compares the default prompt with the banned-word prompt, but the lines under it showed the default and the hybrid prompt. They now show the default (12 of 40) and the banned-word prompt (1 of 40), each with its 95% interval. The hybrid prompt's 0 of 40 stays in the note. No number changed.

- Dec 21, 2026 **Version 1.6.** The page said a plainspoken persona 'sounded warmest' (4.92/5). Its prompt includes two sample messages close to two of the ten tasks (the launch email and the incident update), so its voice and cadence scores are not a fair comparison with the other arms, and the page now says so. The page also said a second jury 'kept the order' of the models. It kept Llama 4 Maverick (10 of 10) and DeepSeek V4 Pro (7 of 10) on top, but moved Claude Opus 5.5 from 1 to 5 of 10, level with Gemini 4 Neon for third, and moved Grok 4.7 from 1 to 3 and Claude Fable 5.2 from 0 to 2. The run date is Nov 25 in US Central time (the raw file says 2026-11-26 UTC), which agrees with the first publication date.

- Nov 25, 2026 **Version 1.0.** First published.

### Cite this study

```
Huang, B. (2026, December 21). Which AI models write the most filler, and how to cut it (Version 1.6) [Technical report]. AgentTune. https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models
Data: https://agent-tune.com/research/data/november-2026-ai-slop-fingerprint-results.json (sha256 b357a464d00b)
```

```
@techreport{huang2026_ai_slop_fingerprint_benchmark_8_models,
  author      = {Huang, Bernard},
  title       = {Which AI models write the most filler, and how to cut it},
  institution = {AgentTune},
  year        = {2026},
  month       = {dec},
  day         = {21},
  version     = {1.6},
  url         = {https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models.md. Data: https://agent-tune.com/research/data/november-2026-ai-slop-fingerprint-results.json (sha256 b357a464d00b)}
}
```

Quotable numbers from this study: [ChatGPT vs Claude vs Gemini](https://agent-tune.com/stats/chatgpt-vs-claude-vs-gemini) · [AI writing style](https://agent-tune.com/stats/ai-writing-style)

[← How Many Rules Fit Before an AI Drops Them?](https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle)
[Study 27 of 39](https://agent-tune.com/research)
[Do Bold Prompts Skip Safety Checks? →](https://agent-tune.com/research/ai-agent-autonomy-over-asking-vs-reasoning-effort)

## Try it yourself

- [**Find generic phrasing** Check a draft for patterns you might want to edit.](https://agent-tune.com/tools/ai-writing-cliche-checker)

## Agent Decision Contract (YAML)

```yaml
study_id: ai_slop_fingerprint
sample_size: 240 # 8 models x 10 default tasks (n=80 baseline) + 4 core models x 4 interventions x 10 tasks (n=160 intervention)
models_baseline_8: [openai/gpt-6.2-sol, anthropic/claude-fable-5-2, anthropic/claude-opus-5-5, openai/gpt-6.2-astra, x-ai/grok-4.7, meta-llama/llama-4-maverick, deepseek/deepseek-v4-pro, google/gemini-4-neon]
judge_model: google/gemini-4-argon
spend_usd: 2.5888
data_urls:
  briefs_json: https://agent-tune.com/research/data/november-2026-agent-research-briefs.json
  results_json: https://agent-tune.com/research/data/november-2026-ai-slop-fingerprint-results.json
  summary_csv: https://agent-tune.com/research/data/november-2026-ai-slop-fingerprint-summary.csv
if_then_decision_rules:
  - if: user asks to 'stop sounding like ChatGPT / AI' in emails, memos, or docs
    then: apply hybrid_anti_slop or banned_word_list (both also ban em-dashes). Hybrid gave slop 1.23 -> 0.10/100w, AI cadence 12 of 40 -> 0 of 40 (30.0% -> 0.0%), human 4.85/5, clarity 4.98/5, 0.00 em-dashes. Banned list results, 1 of 40 (2.5%), difference vs hybrid -2.5 points, 95% CI -12.9 to +6.5. A second jury counted 14 of 40 (35.0%) for default, 6 of 40 (15.0%) for the banned list and 1 of 40 (2.5%) for hybrid; its hybrid-versus-default clarity gain is +0.28 (95% CI -0.01 to +0.56), not clear
  - if: model is Llama 4 Maverick, DeepSeek V4 Pro, or Gemini 4 Neon
    then: test an anti-slop prompt first (baselines hit 100.0%, 70.0%, and 50.0% AI cadence, 10 replies each; a second jury gave the same three figures)
anti_patterns:
  - Assuming a buzzword list does the work: only 6 of 240 replies held a listed buzzword; the banned-word prompt that worked (1 of 40 AI cadence) also banned em-dashes and 'not just X, it's Y', so which part helped is unknown.
  - Overly tight sentence-rhythm rules alone without clarity anchors: 4 clipped replies of 12 to 23 words weighed down rhythm_rubric clarity (4.52/5 vs 4.98/5 hybrid).
recommended_prompt_recipe: |
  Write in plain spoken English with varied sentence rhythm and concrete specifics.
  Structural bans: zero em-dashes (—), zero 'not just X, it's Y' contrasts, zero bold-lead-in bullet lists (`- **Term:**`), zero cliché buzzwords (crucial, delve, seamlessly, robust, leverage, navigate, game-changer, landscape, foster, unlock), no throat-clearing opener, and no cheerful sign-off ('Hope this helps', 'Let me know').
scope_limits: Deterministic regex marker counts (the filler index counts markers the prompts ban) paired with single blind judge (Gemini 4 Argon, same lab as tested model Gemini 4 Neon) across 10 short-form business writing tasks (~115-135 words). Second 3-judge jury (240 replies) had cadence agreement 89.6%, alpha 0.17; overall flag rate 11.7% to 17.1%; default 30% to 35%, banned-word list 2.5% to 15%, hybrid 0% to 2.5%.
```
