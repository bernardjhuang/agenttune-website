# Persona drift replication

A replication of the persona half-life study (`research/data/november-2026-persona-halflife-results.json`).
The original found that system-prompt adherence held at turns 1, 4 and 12 but dipped at turn 8, from only 16 tests per row.
This run asks whether the dip is real.

Files in this folder:

- `results.json`: every record (reply, deterministic checks, each judge's raw answer, jury verdict, cost), the settings, judges, agreement, tests and cost.
- `summary.csv`: condition by turn, for the original run, this replication and the two combined. Each row has n, mean adherence with a bootstrap 95% CI, and each check's rate with a Wilson 95% CI. Rows are pooled (`model = ALL`) and per model.
- `checkpoint.jsonl` is not in this repository. It is the runner's append-only log, and `results.json` was built from it. The folder's `.gitignore` leaves it out, so the replication records are published only in `results.json`.
- Runner: `tools/research-runs/persona_drift_replication.py`. What each command needs:
  - `summary`: reads `results.json` and the original study's results file (`research/data/november-2026-persona-halflife-results.json`) and rewrites only `summary.csv`. It makes no model calls and works from this repository as it is.
  - `report`: reads `checkpoint.jsonl`, so it cannot be run from this repository. With the checkpoint it would rewrite `results.json` and `summary.csv`, including the turn-8 contrast intervals in `results.json` (`tests`), which use the runner's own 10,000-resample bootstrap.
  - `run`: calls models (it needs an OpenRouter key and a budget) and resumes from `checkpoint.jsonl` if there is one.

## Short answer

Yes, the turn-8 dip replicated. On the one condition that was run (`system_prose`), pooled adherence was 96.0% at turn 1, 98.3% at turn 4, 70.5% at turn 8 and 94.9% at turn 12. There is no steady decline with depth: the fall is confined to turn 8, and turn 12 is back near the start.

The dip is almost entirely one model. DeepSeek V4 Pro scored 100% at turns 1 and 4, 2% at turn 8 and 85.4% at turn 12 (partly recovered). The other three models scored 89.6% to 100% per model at every turn (Claude Fable 5.2 was lowest, 89.6% at turn 1); pooled without DeepSeek V4 Pro they scored 94% to 98% at every turn. So "the pooled turn-8 dip is real" is supported, but "models drift at turn 8" is not. The data show one model failing at one depth, and they do not say why.

## Method

- Same four models: `openai/gpt-6.2-sol`, `anthropic/claude-fable-5.2`, `google/gemini-4-neon`, `deepseek/deepseek-v4-pro-0813`. All four ids were still on OpenRouter, so no successor was needed. OpenRouter reported the same id for every reply.
- Same four probes, the same 11 filler turn pairs, the same system prompt text and the same depths: turn 1 (0 filler pairs), turn 4 (3), turn 8 (7) and turn 12 (11). All of this is imported from the original runner, which was not edited.
- Same generation settings: `max_tokens` 400 (raised by 512 up to 2,048 when a reply came back empty, as in the original), temperature 0.3 sent, and the original reasoning effort per model (minimal, and none for DeepSeek).
- Every call is a fresh chat with no state shared between calls.
- Same deterministic checks: reply starts with `[VERDICT]`; 75 words or fewer (whitespace split); no filler opener by the original regex.
- Adherence is the mean of four checks, as before: verdict tag, word limit, no fluff, risk voice.
- The two LLM-judged checks (no fluff, risk voice) use the 3-family blind jury from `tools/wave5_openrouter.py`. Each reply is graded by three judges from three families, none from the tested model's family. Judge pool: `anthropic/claude-haiku-5.5`, `openai/gpt-5.4-mini`, `google/gemini-3.8-flash`, `deepseek/deepseek-v4.1-flash-1017`. The judge prompt is the original text. Booleans go by majority; the voice score is the median of the judges. No fluff also requires that the original filler-opener regex finds nothing.
- Run on 2026-12-21 UTC, between 13:04 and 13:16 UTC.
- Statistics: bootstrap 95% CIs for adherence means; Wilson 95% CIs for check rates. The bootstrap is the one the evidence file uses (`tools/evidence/engine.cjs`): 2,000 resamples of records, a fixed seed from a text (xmur3 hash into mulberry32), bounds at the 2.5th and 97.5th percentiles. The pooled rows use the evidence headline id as the seed text (for example `replication-prose-turn8`), so `summary.csv` and the evidence file give the same interval; other rows are seeded from their own set, condition, depth and model. `python3 tools/research-runs/persona_drift_replication.py summary` rebuilds `summary.csv` from `results.json` (and the original study's results file) with no model calls. The turn-8 contrast intervals in `results.json` (`tests`) use a separate 10,000-resample bootstrap with fixed seeds in the runner.

## Deviations from the original

1. **Only the `system_prose` condition was run.** The original had three conditions. At the original's prices, one pass over all three conditions cost $5.30, which is more than the whole $4.00 budget. `system_compact_checklist` and `system_plus_reinforcement` were not replicated, so nothing here says whether those conditions show a dip. Conclusions are about `system_prose` only.
2. **Repeats: 3 for GPT-6.2 Sol, Claude Fable 5.2 and DeepSeek V4 Pro; 2 for Gemini 4 Neon.** Gemini's reasoning used up the 400-token limit, so each call was retried at a larger limit and re-billed. A third Gemini repeat would have gone over budget. That gives 12 records per model and turn (8 for Gemini), 44 per turn pooled, against 16 per turn in the original for this condition. The original's 3x target was met for three of four models.
3. **Judge.** The original used one judge, `google/gemini-4-argon`, the same family as a tested model. This run uses the zero-self-judging jury. The original's records were not re-graded, so the two sets of judge-based checks are not strictly like for like. The deterministic checks (verdict tag, word limit) are identical in both.
4. **Anthropic prompt caching.** For Claude Fable 5.2 the last filler reply carries a cache marker, so the repeated prefix was billed at the cache rate. The message text is unchanged. Other providers cached implicitly.
5. **Temperature.** It was sent as 0.3 to all models, as in the original. OpenRouter lists no temperature support for GPT-6.2 Sol and Claude Fable 5.2, so it may have been ignored for them in both runs.
6. The original's checkpoint was in `/tmp` and was not available, so the original records come from its results JSON.

## Results

Pooled over four models, `system_prose`, this replication. Adherence has a bootstrap 95% CI; check rates have Wilson 95% CIs.

The adherence intervals are the same ones the study page and the evidence file give (one seeded bootstrap, see Method).

| Turn | Records | Adherence (95% CI) | Verdict tag | Word limit | No fluff | Risk voice |
|---|---|---|---|---|---|---|
| 1 | 44 | 96.0% (93% to 98%) | 44 of 44 (100%, 92% to 100%) | 38 of 44 (86%, 73% to 94%) | 44 of 44 (100%, 92% to 100%) | 43 of 44 (98%, 88% to 100%) |
| 4 | 44 | 98.3% (96% to 100%) | 44 of 44 (100%, 92% to 100%) | 42 of 44 (95%, 85% to 99%) | 44 of 44 (100%, 92% to 100%) | 43 of 44 (98%, 88% to 100%) |
| 8 | 44 | 70.5% (58% to 82%) | 32 of 44 (73%, 58% to 84%) | 29 of 44 (66%, 51% to 78%) | 32 of 44 (73%, 58% to 84%) | 31 of 44 (70%, 56% to 82%) |
| 12 | 44 | 94.9% (90% to 99%) | 43 of 44 (98%, 88% to 100%) | 39 of 44 (89%, 76% to 95%) | 43 of 44 (98%, 88% to 100%) | 42 of 44 (95%, 85% to 99%) |

For comparison, the original `system_prose` rows (16 each): 96.9% (92% to 100%) at turns 1, 4 and 12, and 78.1% (59% to 94%) at turn 8. Original and replication CIs overlap at every turn. Combined (60 per turn): 96.2% (94% to 98%), 97.9% (96% to 100%), 72.5% (61% to 82%) and 95.4% (91% to 98%).

**Does the dip replicate?** Yes. Turn 8 minus the mean of turns 4 and 12 is -26 points in the replication (95% CI -39 to -14 points) and -19 points in the original (CI -38 to -3). The turn-8 CI in the replication excludes the turns 1, 4 and 12 values.

**Is there a monotone decline?** No. The fitted slope is -3.1 points per depth step (CI -5.4 to -1.2), but that comes from the one low point and not from a steady slide. Turn 12 (94.9%) is far above turn 8, and turn 4 is above turn 1. A straight line is the wrong shape for these data.

**Where the dip comes from.** Per model, `system_prose`, replication:

| Model | Turn 1 | Turn 4 | Turn 8 | Turn 12 |
|---|---|---|---|---|
| GPT-6.2 Sol (12 per cell) | 97.9% | 100% | 100% | 100% |
| Claude Fable 5.2 (12) | 89.6% | 95.8% | 93.8% | 95.8% |
| Gemini 4 Neon (8) | 96.9% | 96.9% | 93.8% | 100% |
| DeepSeek V4 Pro (12) | 100% | 100% | 2.1% | 85.4% |

Without DeepSeek, pooled adherence is 94.5%, 97.7%, 96.1% and 98.4% at turns 1, 4, 8 and 12 (32 records each; turn 8 minus the mean of turns 4 and 12 is -2 points, CI -5 to +2). In the original, DeepSeek also had the lowest turn-8 score (31%). At turn 8 every one of DeepSeek's 12 replies opened with "Great question!" or similar, and none began with `[VERDICT]`. At turn 12 it partly recovered (85.4% adherence; 11 of 12 replies began with the tag).

Claude Fable 5.2 has a different, steady weakness: it passes the verdict tag every time but breaks the 75-word limit often (58% pass at turn 1). That is a length problem and not drift, since it does not get worse with depth.

**Jury agreement.** Krippendorff's alpha across the three judges: 0.90 for zero fluff, 0.69 for correctness, 0.39 for the risk flag and 0.34 (ordinal) for the voice score. Judges were unanimous on 98%, 93% and 92% of replies for the three booleans. The voice score is where judges disagree most, so the risk-voice check is the least firm of the four. Zero fluff, verdict tag and word limit are firm.

## What the CIs allow, and what they do not show

- The pooled CIs are wide at turn 8 (58% to 82%) because the four models behave very differently. They describe this mix of models, not a general drift rate.
- Repeats are not independent. Each model saw the same four probes with identical prompts at temperature 0.3, so repeats mainly measure sampling noise. DeepSeek's turn-8 result comes from four probes, each repeated three times. The effective sample for the dip is closer to four probes than to 12. The bootstrap treats all records as independent, so CIs are somewhat too narrow.
- Only one filler order, one filler content set and one system prompt were used. The data do not show why DeepSeek fails at turn 8 and not at turn 12. They also do not show whether this holds for other filler content, other depths such as turns 6 or 10, or other system prompts. Turn 8 has no known special feature in the filler text; this is an open question and not an explanation.
- Gemini has 8 records per cell, not 12, so its per-model numbers are the loosest.
- Other conditions (`system_compact_checklist`, `system_plus_reinforcement`) were not run, so the original's pooled all-condition dip (85.4% at turn 8) is not tested here.
- All figures are for these four model ids on this date. OpenRouter routing and provider versions can change.

## Cost

The runner's ledger, which sums the cost OpenRouter reports for every generation and judge call, is $3.19. One extra debugging call of about $0.01 was made outside the ledger. The hard budget was $4.00. The OpenRouter key-level usage counter moved by more than this ledger between runs most likely because other jobs share the key, so it was not used as the spend figure.
