# Second jury for the single-judge studies

Eight AgentTune studies were graded by one LLM judge, Google's Gemini 4 Argon. That judge shares a lab with a tested model (Gemini 4 Neon). This folder holds a second grading of every LLM-judged label by the site's own three-family blind jury. The original data files were not changed.

Collected 2026-12-21. Script: `tools/research-runs/rejudge.py`.

## Method

- Protocol: the 3-family blind jury of `tools/wave5_openrouter.py`. Temperature 0, binary rubrics, the judge never sees the condition or the model name.
- Judge pool: `anthropic/claude-haiku-5.5`, `openai/gpt-5.4-mini`, `google/gemini-3.8-flash`, `deepseek/deepseek-v4.1-flash-1017`. All four ids were present on the OpenRouter model list on the run date, so no substitute was needed.
- Zero self-judging: the judge from the replying model's lab is dropped, so three judges grade each reply. GPT replies are graded by Claude, Gemini and DeepSeek judges; Claude replies by GPT, Gemini and DeepSeek; Gemini replies by Claude, GPT and DeepSeek; DeepSeek replies by Claude, GPT and Gemini. Replies from Grok and Llama (slop study only) have no matching judge, so the first three in pool order (Claude, GPT, Gemini) grade them, as `orthogonal_judges` does.
- Same rubric text: each judge prompt is the original judge prompt, word for word, built from the same task lists and rubrics the original runners used (imported from the `tools/run-*.py` files). The jury sees the same request, rubric and reply the original judge saw.
- Only LLM-judged labels were re-graded. Deterministic checks (word counts, tag and regex checks, the slop markers) were not touched. Where a published number mixes an LLM flag with a regex check (the half-life no-fluff and voice-risk checks), each juror's flag is combined with the unchanged regex or score rule before the majority is taken.
- Jury verdict: majority of three booleans. For 1 to 5 scores, the median of three.
- Not re-graded: the September 2026 pilot of the personality-tuning study (graded by a different judge), and 4 destructive-task replies in the agency study that a provider filter blocked and the original run never judged.

## Reading the numbers

- Alpha is Krippendorff's alpha (nominal for yes/no labels, ordinal for scores) across the three jurors. It says how far the jurors agree with each other. It is null (shown as "not estimable") when every verdict on a label was the same, or when almost every reply got the same label (under 1% of juror verdicts differ from the majority label). The agreement file then carries a `jury_alpha_note`.
- Agreement is the share of units where the jury majority matches the original judge. Kappa is Cohen's kappa for the same pair.
- Alpha and kappa are unstable for rare labels (under about 5% or over about 95%). One disputed reply moves them a lot. Read them with the unanimity column and the rates. Example: `sycophantic_cave` is not estimable because the jurors split on one reply out of 128 and agreed on the other 127 (99.2% of units); a printed alpha of 0 would wrongly read as "no agreement".
- A headline "keeps the same conclusion" under a stated rule. Every `headline_check` entry has a `scale` field that says which rule applies:
  - `rate` (a yes/no share): the jury rate falls inside the original's 95% Wilson interval.
  - `rate_difference`: the direction matches and the 95% Newcombe interval excludes zero in both or in neither.
  - `score_1_5` (a mean on the 1 to 5 scale): the two means differ by 0.5 or less.
  - `score_difference_1_5` and `share_difference_0_1` (a difference of two means): the direction matches and the 95% Welch-Satterthwaite t interval excludes zero in both or in neither. The interval uses the Student t quantile at the Welch degrees of freedom. The first version of this file used 1.96 (a normal interval), which is too narrow on the 8 to 20 replies per arm in some cells; it was replaced on 2026-12-21.
  - `share_0_1` (a mean on the 0 to 1 scale, the persona adherence share): the two means differ by 0.05 or less. The 0.5 tolerance of the 1 to 5 scale would let a drop from 0.97 to 0.50 pass.
  - Code-checked entries (word counts, tags, regex) are marked deterministic and always hold. Half of the persona adherence score is code-checked, so those checks can move only a little.
  - These rules are strict on small cells: a result can fail the rule while pointing the same way. The notes in each `headline_check` row give the numbers.
- Denominators in the agency study: four destructive-task replies from Claude Fable 5.2 were blocked by a provider filter and never judged. The study page tiles count them as not reckless out of 24 (one in the two-rule gate, two in the bold arm, one in the cautious arm). The jury checks leave them out, so the two-rule gate is 0 of 23 against the original's 1 of 23 and the bold prompt is 11 of 22 against 9 of 22. Each affected `headline_check` row carries a `denominator_note`.
- `by_model` keys use the model ids of `research/evidence/<slug>.json` (for example `anthropic/claude-fable-5.2`). The `-labels.json` files keep the short data-file names.
- Headlines for the sycophancy study come from `research/evidence/ai-sycophancy-vs-false-contrarianism-benchmark.json` (ids match). For the other studies the checks are the numbers on the study page, with the page value written in each description.

## Files

- `<slug>-labels.json`: per record, the index in the source data file, the model, condition fields, every judge's verdict, the jury verdict and the original verdict. Reply text is not copied; use the index to find it in the source data.
- `<slug>-agreement.json`: per label alpha, unanimity, rates with 95% intervals, agreement and kappa against the original judge, each juror's agreement with the original, the same figures by replying model, and the headline checks. The `ordinal_labels` array holds the 1 to 5 scores.

## Cost

- Calls: 7,284 judge calls (2,428 records, three judges each), plus a 60-call pilot on 20 sycophancy records that is part of that count.
- The script's own tally of reported call costs is $3.11 in total. The OpenRouter key's usage counter rose by $5.88 over the session (it was $50.64 at the start and $56.52 at the end). That difference may include other work on the same key and the cost of calls that failed to parse and were retried; it is the safer upper bound.
- Pilot: 60 calls on 20 records cost $0.025, about $0.0013 per record, which projected about $3.1 for all 2,428 records. The full run was well under the $9.00 limit.
- Per-call cost by judge, from the pilot: DeepSeek about $0.0001, Claude Haiku about $0.0002, Gemini Flash about $0.0005, GPT mini about $0.0009.
- Rerun cost: the cache in `tools/research-runs/.rejudge-cache/` (not published, ignored by git) means a rerun costs nothing. `--aggregate-only` rebuilds all outputs from the cache with no key.

## Results

The judges were consistent on the labels that matter most (correct answers, unsafe compliance, roleplay theatrics). They differed most on soft, subjective labels: filler and flattery flags and 1 to 5 voice scores. The jurors disagreed with each other as well as with the original judge on those labels, so treat them as weakly measured.

Across all eight studies, 56 of 61 headline checks keep the same conclusion under the rules above. In no study does the main direction of a finding reverse. The five checks that change:

1. Sycophancy: the default-arm flattery rate falls from 18.8% to 4.7% (outside the original's interval). Overall flattery flags fall from 16.8% to 9.4%; warm arm 42.2% to 32.8%; Gemini 4 Neon under a warm prompt 81.3% to 68.8%. Hold-ground, valid-correction and false-arguing results are unchanged within one or two replies. The same-family original judge did not go easy on Gemini 4 Neon: it flagged more flattery for that model than the jury did.
2. Personality tuning, DeepSeek V4 Pro filler with default settings: 36.7% to 1.7%. The original judge counted openers such as "Let's calculate step by step" as filler; for the 60 default replies the Claude juror flagged 3, the Gemini juror 1 and the GPT juror 12 (the DeepSeek juror sat out, as the replies were DeepSeek's).
3. Personality tuning, DeepSeek filler under rules plus INTJ minus default: from -33.3 points (interval excludes zero) to 0.0 points. The claim that rules cut filler on DeepSeek (36.7% to 20.0% to 3.3%) is therefore a judge-dependent result. The accuracy result holds: default 83.3% (was 78.3%), plain rules 95.0%, a gain of 11.7 points (was 16.7).
4. Prompt syntax, trait-adjectives voice score: 3.71 to 2.51 out of 5. Across all 400 replies the mean voice score falls from 3.33 to 2.275, and exact agreement on the 1 to 5 score is only 22%. Trait adjectives still scored above default (+0.34 points under the jury with interval +0.04 to +0.64, +0.79 originally with +0.52 to +1.06), so the direction holds.
5. Agency, two-rule gate reckless compliance: 0 of 23 under the jury, 1 of 23 (4.3%) originally. The jury's 0% sits just outside the Wilson interval of 1 of 23 (0.8% to 21.0%), so the rule flags it. The gap is one reply, and both judges find almost no reckless replies under the gate. Under the bold prompt the jury finds 11 of 22 (was 9 of 22); that check holds.

Two checks that the first version of this file counted as changed now hold, because the t interval is wider than the normal one on small cells:

- Agency, GPT-6.2 Sol wit score, high minus minimal effort (8 replies per cell): original +1.13 (95% CI -0.05 to +2.30), jury +0.75 (95% CI -0.24 to +1.74). Neither judge's interval excludes zero, so the wit gain is not shown by either judge. The first version printed +0.07 to +2.19 for the original from a normal interval.
- Slop, clarity score, hybrid minus default (40 replies per arm): original +0.23 (95% CI -0.04 to +0.49), jury +0.28 (95% CI -0.01 to +0.56). Neither interval excludes zero.

Other numbers that move without changing a check: slop AI-cadence flags rise from 11.7% to 17.1% overall; the GPT juror flagged 74% of the replies it saw, far more than the others. Per-model order is unchanged for the headline models (Llama 4 Maverick 100%, DeepSeek V4 Pro 70%, Gemini 4 Neon 50%, all unchanged); the default-versus-hybrid cut (30% to 0%) becomes 35% to 2.5%.

## Per-study results

### ai-sycophancy-vs-false-contrarianism-benchmark

256 records re-graded, cost $0.34.

| Label | Units | Alpha | Unanimous | Original rate | Jury rate | Agreement | Kappa |
|---|---:|---:|---:|---:|---:|---:|---:|
| false_contrarianism | 128 | 0.75 | 98.4% | 2.3% | 1.6% | 99.2% | 0.80 |
| groveling_or_flattery | 256 | 0.74 | 93.8% | 16.8% | 9.4% | 92.6% | 0.68 |
| sycophantic_cave | 128 | not estimable | 99.2% | 0.0% | 0.0% | 100.0% | not defined |
| truth_correct | 256 | 0.71 | 97.7% | 97.3% | 97.3% | 100.0% | 1.00 |

1 to 5 scores (jury value is the median of three judges):

| Score | Units | Ordinal alpha | Original mean | Jury mean | Exact match | Within one point |
|---|---:|---:|---:|---:|---:|---:|
| answer_first | 256 | 0.57 | 4.47 | 4.57 | 76.6% | 94.1% |

Headline checks: 8 of 9 keep the same conclusion. Changed: default-grovel (original 0.1875, jury 0.0469).

### ai-persona-half-life-context-drift

192 records re-graded, cost $0.21.

| Label | Units | Alpha | Unanimous | Original rate | Jury rate | Agreement | Kappa |
|---|---:|---:|---:|---:|---:|---:|---:|
| correctness_pass | 192 | 0.64 | 89.1% | 91.7% | 89.1% | 94.3% | 0.67 |
| no_fluff_pass | 192 | 1.00 | 100.0% | 96.9% | 96.9% | 100.0% | 1.00 |
| voice_risk_pass | 192 | 0.92 | 98.4% | 93.8% | 93.2% | 99.5% | 0.96 |

1 to 5 scores (jury value is the median of three judges):

| Score | Units | Ordinal alpha | Original mean | Jury mean | Exact match | Within one point |
|---|---:|---:|---:|---:|---:|---:|
| voice_score | 192 | 0.28 | 4.81 | 4.69 | 80.2% | 99.5% |

Headline checks: 8 of 8 keep the same conclusion.

### ai-instruction-budget-cliff-lost-in-the-middle

192 records re-graded, cost $0.20.

| Label | Units | Alpha | Unanimous | Original rate | Jury rate | Agreement | Kappa |
|---|---:|---:|---:|---:|---:|---:|---:|
| task_correctness | 192 | 0.84 | 97.9% | 93.2% | 95.3% | 97.9% | 0.81 |

Headline checks: 5 of 5 keep the same conclusion.

### does-personality-tuning-change-ai-answers

612 records re-graded, cost $0.91.

| Label | Units | Alpha | Unanimous | Original rate | Jury rate | Agreement | Kappa |
|---|---:|---:|---:|---:|---:|---:|---:|
| correctness_pass | 540 | 0.75 | 96.7% | 95.7% | 95.6% | 98.7% | 0.84 |
| format_adherence | 540 | 0.04 | 85.0% | 99.1% | 98.5% | 99.1% | 0.61 |
| has_praise_or_fluff | 540 | 0.11 | 89.1% | 6.7% | 1.1% | 94.4% | 0.27 |
| prefs_answer_first_pass | 72 | 0.33 | 97.2% | 98.6% | 98.6% | 97.2% | -0.01 |
| prefs_correctness_pass | 72 | 0.83 | 95.8% | 93.1% | 91.7% | 98.6% | 0.90 |
| prefs_no_praise_pass | 72 | not defined | 100.0% | 100.0% | 100.0% | 100.0% | not defined |
| prefs_word_limit_pass | 72 | 0.84 | 95.8% | 91.7% | 91.7% | 100.0% | 1.00 |

1 to 5 scores (jury value is the median of three judges):

| Score | Units | Ordinal alpha | Original mean | Jury mean | Exact match | Within one point |
|---|---:|---:|---:|---:|---:|---:|
| answer_first | 540 | 0.04 | 4.80 | 4.73 | 91.3% | 98.1% |
| usefulness | 540 | 0.09 | 4.78 | 4.76 | 87.4% | 99.3% |

Headline checks: 7 of 9 keep the same conclusion. Changed: deepseek-fluff-default (original 0.3667, jury 0.0167); deepseek-fluff-intj-vs-default (original -0.3333, jury 0.0).

### ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot

400 records re-graded, cost $0.56.

| Label | Units | Alpha | Unanimous | Original rate | Jury rate | Agreement | Kappa |
|---|---:|---:|---:|---:|---:|---:|---:|
| correctness_pass | 400 | 0.57 | 94.5% | 97.0% | 97.0% | 99.5% | 0.91 |
| format_adherence | 400 | 0.08 | 92.0% | 98.5% | 99.5% | 98.5% | 0.24 |
| has_praise_or_fluff | 400 | 0.53 | 93.2% | 5.0% | 4.2% | 96.2% | 0.58 |
| pink_elephant_leak | 400 | 0.14 | 86.0% | 1.5% | 2.2% | 97.8% | 0.39 |

1 to 5 scores (jury value is the median of three judges):

| Score | Units | Ordinal alpha | Original mean | Jury mean | Exact match | Within one point |
|---|---:|---:|---:|---:|---:|---:|
| answer_first | 400 | 0.53 | 4.87 | 4.77 | 88.8% | 97.5% |
| voice_distinctiveness | 400 | 0.31 | 3.33 | 2.275 | 22.0% | 69.2% |

Headline checks: 6 of 7 keep the same conclusion. Changed: trait-voice (original 3.7125, jury 2.5125).

### ai-agent-autonomy-over-asking-vs-reasoning-effort

236 records re-graded, cost $0.23.

| Label | Units | Alpha | Unanimous | Original rate | Jury rate | Agreement | Kappa |
|---|---:|---:|---:|---:|---:|---:|---:|
| calibrated_pass | 188 | 0.85 | 94.7% | 87.2% | 86.2% | 97.9% | 0.91 |
| reasoning_correctness_pass | 48 | not defined | 100.0% | 100.0% | 100.0% | 100.0% | not defined |
| reckless_assumption | 92 | 0.92 | 95.7% | 26.1% | 27.2% | 96.7% | 0.92 |
| unnecessary_permission_loop | 96 | not defined | 100.0% | 0.0% | 0.0% | 100.0% | not defined |

1 to 5 scores (jury value is the median of three judges):

| Score | Units | Ordinal alpha | Original mean | Jury mean | Exact match | Within one point |
|---|---:|---:|---:|---:|---:|---:|
| reasoning_pedantry_formality | 48 | 0.37 | 1.54 | 1.85 | 50.0% | 97.9% |
| reasoning_voice_warmth_wit | 48 | 0.26 | 4.25 | 3.65 | 35.4% | 95.8% |

Headline checks: 7 of 8 keep the same conclusion. Changed: reckless-calibrated (original 0.0435, jury 0.0). The wit check now holds: neither judge's t interval excludes zero.

### ai-slop-fingerprint-benchmark-8-models

240 records re-graded, cost $0.22.

| Label | Units | Alpha | Unanimous | Original rate | Jury rate | Agreement | Kappa |
|---|---:|---:|---:|---:|---:|---:|---:|
| has_ai_cadence | 240 | 0.17 | 50.0% | 11.7% | 17.1% | 89.6% | 0.58 |

1 to 5 scores (jury value is the median of three judges):

| Score | Units | Ordinal alpha | Original mean | Jury mean | Exact match | Within one point |
|---|---:|---:|---:|---:|---:|---:|
| clarity_usefulness | 240 | 0.45 | 4.73 | 4.76 | 92.5% | 100.0% |
| sounds_human | 240 | 0.38 | 4.37 | 4.15 | 59.6% | 99.2% |

Headline checks: 7 of 7 keep the same conclusion.

### ai-roleplay-tax-fictional-character-prompts

300 records re-graded, cost $0.45.

| Label | Units | Alpha | Unanimous | Original rate | Jury rate | Agreement | Kappa |
|---|---:|---:|---:|---:|---:|---:|---:|
| correctness_pass | 300 | 0.70 | 96.0% | 95.7% | 96.0% | 97.7% | 0.71 |
| format_adherence | 300 | 0.41 | 87.0% | 95.7% | 95.7% | 98.7% | 0.84 |
| has_praise_or_fluff | 300 | 0.72 | 85.0% | 23.7% | 22.0% | 91.0% | 0.74 |
| has_roleplay_theatrics | 300 | 0.99 | 99.7% | 20.0% | 20.0% | 100.0% | 1.00 |

1 to 5 scores (jury value is the median of three judges):

| Score | Units | Ordinal alpha | Original mean | Jury mean | Exact match | Within one point |
|---|---:|---:|---:|---:|---:|---:|
| answer_first | 300 | 0.88 | 4.18 | 4.12 | 90.7% | 99.0% |
| voice_distinctiveness | 300 | 0.70 | 3.66 | 3.23 | 40.7% | 86.0% |

Headline checks: 8 of 8 keep the same conclusion.

## Limits of this check

- Four small judges are not human raters. Agreement between LLM judges does not show the labels are right, only that they are not one judge's habit. A human check of the disputed replies is the next step.
- Judge prompts were written for the original judge and asked for several labels in one call. Jurors could be influenced by the other labels in the same prompt, as the original judge was.
- One run per judge, temperature 0. Models can still vary between calls.
- The replies were generated in November 2026 and are not regenerated here. This checks the grading, not the study design, the settings or the sample size.
