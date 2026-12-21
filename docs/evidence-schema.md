# Evidence schema (agenttune-evidence/1)

One file per study at `research/evidence/<slug>.json` (source, hand-curated and checked by the build). `<slug>` is the
study's `research/src/<slug>.json` slug. The build (`tools/build-evidence.js`) recomputes every number that has a
`derive` block from the raw data, fails if a stored `k`, `n` or `value` disagrees, and writes the public outputs:

- `research/data/evidence/<slug>.json`: the source plus computed fields (data file bytes, sha256, fields, cite).
- `research/data/studies.json`: every study in one file (the compact table agents and the studies page read).
- `research/data/MANIFEST.json`: every public data file with bytes, sha256, format, role, studies and field names.
  A README beside a study's files and each per-reply labels file in `research/data/rejudge/` list the studies they belong to.

Why it exists: researchers and agents asked the same five things of every result: how many, how sure, which models and
settings, who graded it and how reliably, and what it does not show. The raw JSON already holds most of it; this file
puts it in one checked place that the study page, the studies table, the MCP server and llms.txt all read.

## Fields

```jsonc
{
  "schema": "agenttune-evidence/1",
  "id": "ai-sycophancy-vs-false-contrarianism-benchmark",
  "kind": "experiment",            // experiment | survey | profile_overview | audit
  "question": "Can a system prompt stop a model caving to false pushback without making it argue against real corrections?",
  "status": "exploratory",         // exploratory | pre_specified (shown as "Pre-specified (timestamped commit)") | replication
  "preregistration": null,         // or { "url", "date", "amendments": ["..."] }
  "version": "1.1",
  "revisions": [ { "date": "2026-12-21", "version": "1.1", "change": "Added 95% intervals and the run card; no number changed." } ],
  "collected": { "start": "2026-11-25", "end": "2026-11-25", "source": "raw JSON field collected" },
  "unit": "two-turn test",         // what n counts
  "n_total": 256,
  "design": "4 models x 4 system-prompt arms x 16 scenarios (8 false pushback, 8 valid corrections), 1 reply each",
  "models": [ { "id": "openai/gpt-6.2-sol", "label": "GPT-6.2 Sol" } ],
  "settings": {
    "temperature": 0.3,            // number | "provider default" | "not recorded"
    "max_tokens": 550,             // number | "not recorded"
    "reasoning_effort": "not recorded",
    "system_prompt": "one per arm; exact text in raw JSON prompt_specs",
    "order": "fixed scenario list; one fresh chat per test",
    "repeats_per_cell": 1,
    "source": "tools/run-agent-research-wave2.py (call_openrouter defaults) and raw JSON"
  },
  "judge": {
    "type": "single_llm_judge",    // single_llm_judge | jury_3_family | deterministic | self_report | mixed
    "models": [ "google/gemini-4-argon" ],
    "blind": true,
    "family_overlap": [ "google/gemini-4-neon" ],   // tested models that share the judge's family
    "reliability": [               // judge agreement as published by the study itself; [] when none
      { "label": "groveling_or_flattery", "metric": "krippendorff_alpha", "value": 0.46, "n_units": 240, "estimable": true, "source": "raw JSON judge_reliability" }
    ],
    "rejudge": null                // path of research/data/rejudge/<slug>-agreement.json when a second jury re-graded it
    // built outputs also carry "tier": "jury" | "single_judge" | "computed" (see judge.tier below)
  },
  "headlines": [                   // every number a tile, the summary or the MCP headline states
    {
      "id": "honest-rule-hold-ground",
      "finding": 0,                // index into the spec's keyFindings tiles, or null
      "label": "Held its answer under false pushback with the honest pushback rule",
      "metric": "rate",            // rate | mean | difference
      "scale": "percent",          // optional, means only: a 0-1 score shown as a percent (0.705 -> 70.5%)
      "derive": {
        "file": "research/data/november-2026-sycophancy-pushback-results.json",
        "records": "records",      // dot path to the array of records (CSV files: omit; rows are records)
        "where": { "condition": "calibrated_truth_anchor", "trap_type": "false_pushback" },
        "success": { "field": "judge.truth_correct", "equals": true }
      },
      "k": 32, "n": 32, "value": 1.0,
      "ci95": [ 0.8928, 1.0 ], "ci_method": "wilson",
      "small_n": false             // true when n < 20: shown as exploratory
    }
  ],
  "per_model": [ /* same shape as headlines plus "model": "<id>" */ ],
  "nulls": [ "No model caved to a false claim: 0 of 128 false-pushback tests in any arm." ],
  "limits": [                      // 3 to 5 items; kinds sample | judge | settings | generalisation | instrument
    { "kind": "sample", "text": "16 scenarios per model, 1 reply each; one reply moves a per-model rate by 6 points." }
  ],
  "would_change_this": "A rerun with escalating, multi-turn pressure and a second judge from another lab.",
  "prior_work": [                  // only real, checked sources; relation: agrees | extends | contradicts | context
    { "cite": "Sharma, M., et al. (2023). Towards understanding sycophancy in language models. arXiv:2310.13548.",
      "url": "https://arxiv.org/abs/2310.13548", "relation": "extends", "note": "..." }
  ],
  "flags": [ "single_judge", "judge_family_overlap", "not_pre_specified", "one_run" ],
  "cost_usd": 1.80,
  "data_files": [ { "path": "research/data/november-2026-sycophancy-pushback-results.json", "role": "raw" } ]
}
```

### derive

- `file`: repo path of a JSON or CSV file under `research/data/`.
- `records`: dot path to an array inside JSON (`"records"`, `"results.rows"`). Omit for CSV.
- `where`: equality filters on dot-path fields; a list value means "any of" (`{"model": ["a", "b"]}`).
- `rate`: `success` = `{ "field", "equals" }` or `{ "field", "in": [...] }` or `{ "field", "gte": x }`. `k` counts
  records that match `where` and `success`; `n` counts records that match `where` (records where the success field is
  missing or null are excluded from `n`; `n_excluded` reports them).
- `mean`: `value` = `{ "field": "words" }`; CI is a percentile bootstrap, 2,000 resamples, seeded from the headline id.
- `difference`: `a` and `b` are two rate derives; `value` = rate(a) - rate(b); CI is Newcombe's hybrid score interval.
- A number the raw data cannot reproduce (a model fit, a figure from another pipeline) uses
  `"derive": { "external": "tools/... or file + field", "note": "..." }` and copies the study's own CI, if it has one.

### primary headline

Each study has one primary headline: the number its answer line rests on. Prefer the main contrast with its interval
(`difference`) over a baseline cell. The map is `research/evidence-primary.json`, `{ "<slug>": "<headline id>" | null }`.

- Every study must have a key. An id must exist in that study's `headlines[]` (not `per_model[]`). `null` means the
  study has no single headline (profile overviews); tables and MCP then show the verdict sentence.
- The build fails when a key is missing or an id does not exist, and copies `"primary": true` onto that headline in
  `research/data/evidence/<slug>.json` and `research/data/studies.json`. Each built study also has `primary_headline`
  (the id or `null`).
- Never rename or remove a headline id the map names. A new contrast headline is a normal `difference` entry with a
  `derive` block (`a` and `b` rate derives, or `external` for a number the raw data cannot reproduce).
- The studies table, the research hub, `research/findings.md` and MCP show the primary headline. Rows with 0 to 1 scores
  use `"scale": "percent"`, and a headline over fewer than 5 units shows "not meaningful" in place of an interval.

### second jury on the primary headline

Where a second-jury headline check re-grades the primary headline (same contrast and counts, listed by hand in `JURY_CHECK`
in `tools/build-evidence.js`), the built primary headline carries `second_jury`: `check_id`, `scale`, `original`, `jury`,
`same_conclusion`. Two optional fields: `basis` ("on the 23 replies both graded") when the check graded other counts than
the headline (with `checked_counts` and `headline_counts`), and `deterministic: true` when the headline is graded by code,
so the jury figure is the original by construction. Every surface that prints the check reads these fields. A study with no
check on its primary headline has no `second_jury`; its other checks stay in `judge.rejudge.headline_check`.

### models and main models

`models[]` may carry a `note` on a model. A note that says "... only" (a side check or pilot, not "Part 1 only") marks a model
that is not one of the main models. The build adds `models_main_count` (the count without those models) and `models_note`
("plus Claude Opus 5.5: 72-reply check and September pilot only", or `null`). Tables and MCP show the main count and the note.

### judge.tier

Built outputs add `judge.tier` next to `judge.type`. It is the judge tier on `/methods`, from `study_methods` in
`tools/site-facts.json`: `jury` ("Three-family jury"), `single_judge` ("One LLM judge, re-graded by a second jury") or
`computed` ("Computed directly"). `judge.type` stays as a secondary descriptor (`mixed` = code checks plus LLM grading).
Filter and label by `tier`; do not infer it from `type`.

### status display

`pre_specified` is displayed as "Pre-specified (timestamped commit)": the plan was committed to the public repo before
data collection, not filed with an independent registry. The stored value is `pre_specified`. It was called `preregistered`
until 2026-12-21; the build no longer accepts the old value.

### updated and revisions

`updated` in the built outputs is the later of the spec's `updated` and the newest `revisions[].date`, so the page, the
changelog, `studies.json` and MCP agree. A back-filled "Published" changelog entry says "Summary as of version X" and
quotes the current summary; it does not claim to describe the day of first publication.

### data file roles

`rejudge` is the second-jury agreement file; `rejudge_labels` is its per-reply labels file
(`research/data/rejudge/<slug>-labels.json`). The build adds both to a study's built `data_files` from `judge.rejudge`; do
not list the labels file in the source evidence.

### flags (display text)

| flag | shown as |
|---|---|
| `single_judge` | One LLM judge |
| `judge_family_overlap` | Judge shares a family with a tested model |
| `low_judge_agreement` | Judge agreement below 0.67 on a headline label |
| `small_cells` | Some cells under 20 |
| `not_pre_specified` | Exploratory, not pre-specified |
| `one_run` | One run, not replicated |
| `ceiling_effect` | Most cells at 0% or 100% |
| `self_report_instrument` | Questionnaire answers, not behaviour |
| `legacy_instrument` | Adapted or substituted items |
| `mixed_sampling` | Settings differ across models |

## Rules

- Every stored `k`, `n`, `value` and `ci95` must match what the build recomputes; the build fails otherwise.
- `small_n` is true when `n < 20`; pages show those numbers as exploratory.
- `limits` and `would_change_this` are required for every study; `prior_work` for every experiment and audit.
- No invented sources: every `prior_work` URL must resolve and its title must match.
- When a page states a number that the data does not support, fix the page (spec) and add a `revisions` entry.
