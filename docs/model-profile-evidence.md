# Profile evidence and measurement

A family URL can show several versions. Each published finding belongs to one provider checkpoint. Use its claim URL for readers and its versioned JSON URL for code. The family JSON URL is a compatibility copy. For the two behavior-only profiles, cite the writing checks in the versioned record. The versioned record includes the tested peers and reference cohort so a current roster change cannot change an older comparison.

## Updating a family

- Keep the old checkpoint in the family’s checkpoint list. A normal build reads the records in `research/data/model-findings/by-version/` listed in `public-assets.json`. It never rewrites them. An unmeasured successor gets the standard profile with a separately labeled earlier findings section. Existing claim and question links point into that section.
- The first three profiles use the original comparison group. The other 22 list their exact version and comparison peers in `tools/model-profiles/edition.json`. Of the 25 profiles at launch, 23 have a matching graded U.S. survey, 12 have scores for both axes and 13 have the bilingual test. Command A and DeepSeek Flash 1017 use writing checks. Both have no policy score for the profiled version.
- Create missing records with `node tools/model-profiles/records.js --freeze` against the matching roster. The command only creates new files and requires the release IDs to match. Do not run it for an ordinary rebuild. Before adding another measured version, define its release group and exact peer IDs, confirm its experimental design and prompts are supported, list the new file in the asset allowlist and extend the source checks. Preserve the original IDs for the old question fragments. The first release’s unversioned question links always refer to that release.
- A published correction needs a dated correction notice and a new revision. Do not silently replace the snapshot. A future wave using the same provider ID needs a separate wave identifier before it can be published.
- The original U.S. survey, its follow-up, the English binary test, the bilingual statements and the autonomy prompt have distinct denominators. Provider filtering is separate from a model declining. The graded index uses positive points for the Democratic side in the profile. Read its `scale` before comparing to any other export. A null interval or score is missing evidence.

## Reading the data

`get_model_profile` and `compare_models` include `policy_coverage` for the requested checkpoint. A test can be scored, reported, partially blocked, below the answer threshold, untested or available for another version. Only exact measurements appear in `policy_findings`. The `other_versions` list gives IDs and references without importing their scores. In the profile index, `policy_history` holds other measured checkpoints in the family. `policy_related` points to measured builds outside the personality roster. Manually check additions to this mapping against the original study identifiers.

A claim contains its protocol, date, checkpoint, source, citation, units and limits. Counts in each condition use `k` events out of `n` delivered replies. `blocked` counts excluded attempts. The English binary test averages within each issue before averaging issues. Its threshold counts issues, not replies. The graded follow-up sometimes records threshold eligibility without a count. Preserve a null count.

## Running the checks

Build the site, then run these offline commands from the website repository.

```sh
node --test checks/model-findings.test.cjs
node tools/model-profiles/evaluate.cjs
python3 tools/model-profiles/measure.py "$SEARCH_EXPORT" "$ANSWER_LOG"
```

The first command simulates a new Fable release in memory. The second sends the ten discovery questions and ten alternative phrasings to the local MCP `find` handler and checks the evidence needed for twenty retrieval questions. It expects the target first, or both requested profiles in the first two places. The fact checks use fixed tool calls and source URLs, with cross-checks against the static pages, JSON and MCP responses. They do not test a model’s ability to compose a correct answer. Keep a separate unseen set for future evaluation.

The last command reads private Search Console CSV exports and assistant JSONL. Keep these inputs and the output outside the public site. It needs `Pages.csv`, `Chart.csv` and optionally `Queries.csv`. A panel row contains `lab`, `model`, `q`, `urls`, `ours`, `named` and `text`. It counts each run once per category, deduplicates links and excludes page fragments from search totals. Absent pages remain unobserved. Queries are site-wide, so a visible query cannot be attributed to a specific page.

## Interpreting public results

Run the general and model-specific panels separately. Keep question wording, assistant version, web access and repetition count alongside the answers. For each direct citation, open the linked source and check the model ID, question, condition, direction, denominator and limitation. Use the optional JSONL field `profile_review` with `supported`, `contradicted`, `unclear` or `unreviewed` per answer. If a cited claim is contradicted, grade the answer as contradicted. If every profile claim is supported, grade it as supported. Otherwise use unclear. Accuracy uses only supported and contradicted answers. Report that denominator and missing text alongside the estimate. A displayed URL alone is insufficient to certify accuracy.

Retain a matched pre-release search export. Compare equal 28-day windows for all 25 profiles and the directory, keeping the individual pages visible. All 25 changed together on December 30, 2026. The original pilot grouping is retained for comparison with earlier reports. The other 22 are not an untreated control group. Check changes in related study, statistics and guide traffic before attributing growth to the profiles. Record model launches, indexation changes and study release dates. Low counts and short histories limit attribution.
