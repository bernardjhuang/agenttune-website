Source: https://agent-tune.com/guides/reproduce-ai-personality-research
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Developer guide · reproducibility

# How to reproduce AgentTune’s AI self-report research

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated November 26, 2026

**Quick answer:** Download the frozen JSON and CSV files from /research/data/ (or browse /agents), then run 'node september-2026-score.cjs' and 'node content-analysis.cjs' to verify the 2,003-record September archive, or run 'python3 tools/analyze-psychometric-forensics.py' to recompute the 10,000-sheet November dataset at $0.00 API cost.

## Provenance note

These scripts re-score our frozen September 24, 2026 answer lists and numeric keys. All 2,003 raw integer lists remain intact ([provenance note](https://agent-tune.com/research/data/rights-migration.json) · [open tests](https://agent-tune.com/tests/)).

Next step

[Why AI Personality Tests Overlap →](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit)

## Download a self-contained scoring folder

Save these five files in one folder without renaming them: [responses](https://agent-tune.com/research/data/september-2026-responses.json), [instruments](https://agent-tune.com/research/data/september-2026-instruments.json), [scorer](https://agent-tune.com/research/data/september-2026-score.cjs), [analysis](https://agent-tune.com/research/data/content-analysis.cjs), and [protocols](https://agent-tune.com/research/data/september-2026-protocols.json). Run them with Node.js:

```
node september-2026-score.cjs > my-summary.json
node content-analysis.cjs > my-analysis.json
```

Compare your output with [summary.json](https://agent-tune.com/research/data/september-2026-summary.json) and [content-analysis.json](https://agent-tune.com/research/data/content-analysis.json).

## Understand what one row represents

Each record in `september-2026-responses.json` holds `model`, `administration`, `test`, and an ordered integer `answers` list. The file contains 2,003 records: 2,000 fresh-chat runs across four models (GPT-6 Astra, GPT-6 Sol, Claude Opus 5.5, and Claude Fable 5.1) plus 3 baseline records for Grok 4.6.

## Check the scoring contract

| Instrument | Items / response range | Published score |
| --- | --- | --- |
| MBTI (OEJTS) | 32 / 1–5 | Four signed margins; legacy label plus tie-aware X pattern |
| Big Five (IPIP-50) | 50 / 1–5 | Five raw totals (10–50); 18 reverse-scored items |
| DISC (ODAT) | 16 / 1–5 | Four totals (4–20); all top ties preserved |
| Enneagram (OEPS) | 36 / 1–5 | Nine totals (4–20); all top ties preserved |
| Attachment (ECR-R) | 36 / 1–7 | Two means (1–7); Secure cutoff <= 4.00 |

## Verify local rebuilds and cite clearly

In the website repo, `node tools/build-content-analysis.js` rebuilds all JSON and CSV summaries. When citing results, state the model, survey, run count, and tie rule—for example, “100 of 100 runs scored Secure on ECR-R.”

## Reproducing the November 2026 10,000-sheet studies ($0.00 API cost)

Our November 2026 archive publishes every raw answer sheet, 3-family blind judge transcript, and summary file under `/research/data/` (also indexed on [For Agents](https://agent-tune.com/agents); see [Methods](https://agent-tune.com/methods) for full scoring notes):

| Study Dataset | Sample | Frozen JSON / CSV |
| --- | --- | --- |
| 20-Model Personality Baseline | 10,000 sheets (20 × 5 × 100) | [responses.json](https://agent-tune.com/research/data/november-2026-openrouter-responses.json) · [summary.csv](https://agent-tune.com/research/data/november-2026-openrouter-summary.csv) |
| Why AI Personality Tests Overlap | 10,000 sheets ($0 factor overlap) | [factor overlap (JSON)](https://agent-tune.com/research/data/november-2026-factor-collapse-mtmm.json) · [50-item CSV](https://agent-tune.com/research/data/november-2026-factor-collapse-mtmm.csv) |
| Consistent vs. Variable Models | 10,000 sheets ($0 response spread) | [spread scores (JSON)](https://agent-tune.com/research/data/november-2026-persona-entropy-acquiescence.json) · [spread scores (CSV)](https://agent-tune.com/research/data/november-2026-persona-entropy-acquiescence.csv) |
| How AI Personalities Changed (2023–2026) | 32 checkpoints · 3 blind judges | [evolution.json](https://agent-tune.com/research/data/november-2026-historical-evolution-results.json) · [summary.csv](https://agent-tune.com/research/data/november-2026-historical-evolution-summary.csv) |
| Thinking Harder vs. Writing Longer | 216 runs · 138 reasoning traces | [reasoning.json](https://agent-tune.com/research/data/november-2026-reasoning-phase-transition-results.json) · [summary.csv](https://agent-tune.com/research/data/november-2026-reasoning-phase-transition-summary.csv) |
| Agent Study Summaries | 15 studies (YAML/JSON) | [study briefs (JSON)](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json) |

Run `python3 tools/analyze-psychometric-forensics.py` locally with zero API calls to recompute the 63.58% single-factor share, cross-test correlations, response spread, and 50-item statistics. To check whether tone instructions change real task answers, see our [540-reply task study](https://agent-tune.com/research/does-personality-tuning-change-ai-answers).

## Questions people ask

### Do I need an OpenRouter or OpenAI API key to reproduce these results?

No. All 10,000 November 2026 response sheets and 2,003 September 2026 response vectors are frozen in the repository under /research/data/, so running the Node.js and Python scoring scripts costs $0.00 and makes zero network calls.

### Which script recomputes the November 2026 factor overlap and consistency scores?

Run python3 tools/analyze-psychometric-forensics.py from the repository root to recompute the 10,000-sheet main factor share (63.58%), cross-test correlations, response spread scores (0.054 to 1.499), and 50-item statistics with zero API calls.

### How are tied scores handled when re-scoring the frozen response vectors?

Both september-2026-score.cjs and our browser scorer (resources/scoring/score.js) report legacy tie-broken counts alongside tie-preserving results (marking tied MBTI axes as X and listing all tied top DISC and Enneagram types openly).

## Sources

- [September 2026 study: protocols and limitations](https://agent-tune.com/research/ai-personality-rankings)

- [Frozen raw answers (JSON)](https://agent-tune.com/research/data/september-2026-responses.json)

- [Frozen questionnaire items and keys](https://agent-tune.com/research/data/september-2026-instruments.json)

- [Reanalysis code (CommonJS)](https://agent-tune.com/research/data/content-analysis.cjs)

- [Complete derived results (JSON)](https://agent-tune.com/research/data/content-analysis.json)

## Keep going

- [Study: Why AI Personality Tests Overlap](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit)
- [Study: Consistent vs. Variable AI Models](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds)
- [All Studies: All 25 Models Compared](https://agent-tune.com/research/ai-personality-rankings)
