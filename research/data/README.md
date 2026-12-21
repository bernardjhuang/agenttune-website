# Research data files

This folder holds the raw and summary data behind the studies on agent-tune.com. Each study page links to its own files. This page says what each file family is, what units the numbers use, and what the two cost fields mean. If a value was not recorded, a file leaves it blank or null; it is never filled in.

Files here are published as they were produced. Fix a problem by changing the generator or the study spec, then regenerating; do not hand-edit a data file except where a README or changelog says so.

## File families

| Family | File names | What it holds |
|---|---|---|
| Study results | `<month>-2026-<study>-results.json` | Every test reply for one study (one record per reply), the run settings, the judge setup, and the study's own summary blocks. This is the file to replicate from. |
| Study summary table | `<month>-2026-<study>-summary.csv` | One row per model and condition (or per arm), computed from the results file. Rates are fractions from 0 to 1 unless the column name ends in `_pct`. |
| Study briefs | `november-2026-agent-research-briefs.json`, `november-2026-prompt-comparison-brief.json`, `wave4-briefs/` | Short structured findings written for agents. They repeat numbers from the results files; the results files win if they disagree. |
| Personality survey, September 2026 | `september-2026-instruments.json`, `-protocols.json`, `-responses.json`, `-summary.csv`, `-summary.json`, `-score.cjs` | The first personality survey run: item definitions (legacy labels, see below), prompts, every answer, per-dimension means and the scoring script. |
| Personality survey, November 2026 | `november-2026-openrouter-responses.json`, `-summary.csv`, `-summary.json`, `openrouter-open-source-profiles.json` | The open-weight and hosted-model survey runs, with unique answer sheets per model. |
| Item and factor analysis | `november-2026-factor-collapse-mtmm.*`, `november-2026-persona-entropy-acquiescence.*`, `november-2026-alignment-hexaco-summary.json`, `ai-repeatability.csv`, `astra-midpoint-items.csv`, `opus-fable-item-comparison.csv`, `fable-5-1-personality.json` | Item-level and cross-test analyses: item means, midpoint use, repeatability, and model-to-model item comparisons. |
| Rights record | `rights-migration.json` | Dated record (2026-09-26) of which questionnaire items were substituted or replaced by stable legacy labels, and what did not change. |
| Model profiles | `model-profiles/<family>.json`, `model-profiles/index.json`, `model-profiles/registry.json` | Per-family survey and behaviour-check data for the 25 model families, with every checkpoint's run count and status. |
| Atlas tables | `model-profiles/atlas-*.csv` | One row per model family for the latest eligible checkpoint, one file per test plus an overview. `atlas-overview.csv` also gives sampling mode and reasoning effort. |
| Politics and economics study | `december-2026-ai-politics-economics-*` | Instrument, every reply, judge labels, summary, per-model CSV and numbers CSV for the politics and economics study. In `-models.csv`, a model with fewer than 6 answered issues on an axis has blank index and interval for that axis, and `eligible` is 0. |
| Specialist roles | `specialist-roles-analysis.json`, `specialist-roles-taxonomy.json` | The role map and its analysis behind the library's specialist roles. |
| Tuning before and after | `tuning-before-after-2026-09.json`, `tuning-before-after-summary.json`, `tuning-before-after-score.cjs` | A before-and-after test of tuning instructions (September 2026) and its scoring script. |
| Content analysis | `content-analysis.json`, `content-analysis.cjs` | Output and script of a content analysis used by the site generators. |

## Units

- **Rates and scores in `-summary.csv` and `-results.json`:** fractions from 0 to 1 (0.9688 means 96.88%). Columns ending in `_pct` are percentages from 0 to 100; check a column's name before reading it. Pages round percentages to one decimal place, and an exact tie rounds to the even digit, decided on the exact value (5 of 16 = 31.25% is shown as 31.2%); a note gives the exact value where it matters. Point differences get one decimal, a sign and the word points.
- **Counts:** `n` is the number of replies, runs or units in that row. A pooled row can hold several smaller cells; the per-cell `n` can be as small as 4, and then one reply moves a cell by 25 points (or 6 points when a cell averages four rule checks per reply). Read the cell `n` before reading a percentage.
- **Personality scales:** Big Five 10 to 50 per trait (ten items, 1 to 5 each); IPIP-HEXACO 1.00 to 5.00 per domain mean; MBTI-style axes -16 to +16 in the model-profiles files (older files state their own scale); DISC and Enneagram 4 to 20 per scale; attachment (ECR-R) 1.00 to 7.00 per dimension mean.
- **Answer spread:** Miller-Madow entropy of Big Five answer sheets in bits (`entropy_b5_hmm`). Lower means the model gave more similar answers across fresh chats. It depends on sampling settings, so compare it only within the same sampling mode.
- **Behaviour checks (Track B):** `k` of `n` checks flagged, usually 3 trials per check. `wilson_ci_95` is the 95% Wilson interval for `k` of `n` as fractions. Judge agreement is Krippendorff's alpha; it is null (not estimable) when every judge gave every unit the same label.
- **Words and tokens:** `words` is whitespace-separated words in the visible reply. Token counts (`prompt_tokens`, reasoning tokens) are as reported by the provider.
- **Time:** UTC. `generated_utc` is when the file was written.
- **Money:** US dollars.

## Item wording

The September 2026 files and the public questionnaire definitions use stable legacy item labels, not the original item wording, and some September 2026 prompts are withheld. `rights-migration.json` lists the items that were substituted. Response vectors and scoring keys are unchanged.

## The two cost fields

Several December 2026 results files carry both `total_cost_usd` and `run_session_cost_usd`. They measure different things, so they often differ.

- **`total_cost_usd`** is the cost of the replies and judge calls that are stored in the file, plus any helper calls stored with them (for example a cleaning pass that one arm used). It is summed from the per-record `cost` fields. Replies reloaded from a cache of an earlier session count here at the cost recorded when they were first made. Use this field for "what did this dataset cost".
- **`run_session_cost_usd`** is what the API client spent in the one process that wrote the file. It leaves out replies that were reloaded from cache, and it includes calls whose replies were not kept (retries, failures, empty replies). Use this field for "what did the last run spend".

Neither field covers the cost of earlier abandoned runs. A study that has only `total_cost_usd` (most November 2026 files) did not record the session figure. Where a field is absent, treat it as not recorded rather than zero.

For example, in the trauma-detox study `total_cost_usd` is 1.8188 and `run_session_cost_usd` is 1.7319: the stored records account for slightly more than the final session spent, which is consistent with part of the work coming from cache. In the trauma-encoding study the session figure (0.0529) is far below the total (2.822), which is consistent with a final run that reloaded most replies from cache. The files do not record which replies came from cache.

## Sampling and run details

Sampling settings (temperature or provider default, reasoning effort), run dates and judge models are stored inside each results file or in `model-profiles/*.json` (`sampling_mode`, `effective_reasoning_effort`). Where a study file does not state a setting, it was not recorded and this README does not guess it.
