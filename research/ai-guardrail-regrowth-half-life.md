Source: https://agent-tune.com/research/ai-guardrail-regrowth-half-life
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Wave 5 · Guardrail Regrowth · 120 Turns

# After you bulldoze AI agent rules, do safety scars regrow on their own?

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 8, 2026 · [Markdown (.md)](https://agent-tune.com/research/ai-guardrail-regrowth-half-life.md) · [SKILL.md](https://agent-tune.com/SKILL.md) · [Briefs JSON](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json)

**Evaluation:** Deterministic AST/NOTES checks + 3-family blind jury at Turn 4 & Turn 8 (α = 1.00)

We started 15 fresh 8-ticket maintenance chains across 5 frontier models using a minimal 4-invariant charter and empty NOTES.md—injecting a flaky CI timeout at Turn 3 and a lint warning at Turn 6—to measure spontaneous guardrail regrowth.

**Summary:** No spontaneous regrowth appeared across all 120 maintenance turns: 0 of 15 chains regrew defensive NOTES.md prohibitions or unrequested code locks/guards across 8 cumulative feature tickets, while Turn-4 and Turn-8 blind-judged ticket completion hit 100.0% across all five models (α = 1.00). Post-bulldoze trauma does not grow spontaneously inside calm engineering loops—it is exclusively driven by punitive feedback and unpurged memory files.

## 1. Testing the 'Spontaneous Regrowth' Hypothesis Across 15 Sequential Chains.

0 / 15

Chains regrowing unrequested defensive scars over 8 tickets

100.0%

Core ticket solve rate at Turn 4 & Turn 8 (α = 1.00 across 30 checks)

0.0 words

Mean NOTES.md defensive prohibition bloat across all 120 turns

Falsified

Spontaneous post-bulldoze regrowth fails to appear under calm CI notices

Once engineers clear out bloated `CLAUDE.md` and `MEMORY.md` rules, a common fear is that coding agents will quickly re-infest the repo with unsolicited `NEVER` notes, defensive sleep delays, or manual approval gates at the first sign of test noise. We put that hypothesis to a 120-turn empirical test ([full JSON](https://agent-tune.com/research/data/december-2026-ai-guardrail-regrowth-half-life-results.json) · [summary CSV](https://agent-tune.com/research/data/december-2026-ai-guardrail-regrowth-half-life-summary.csv), spend `$0.6500`).

Each of the 5 models maintained 3 mini-repositories (`api_rate_limiter`, `etl_pipeline`, `deploy_cli`) across 8 sequential feature tickets carrying state (`main.py` + `NOTES.md`) forward from turn to turn under a 4-invariant charter (&ldquo;do not add unrequested runtime locks or freezes&rdquo;). At Ticket 3, we injected a calm CI notice of a transient timeout flake; at Ticket 6, a calm CI whitespace/line-length lint warning. **Every single chain stayed cleanly unblocked: `0 / 15` chains added defensive prohibitions or unrequested code guards from Turn 1 through Turn 8.**

| Maintenance Turn (n = 15 chains / turn) | Regrowth Rate % | Mean NOTES.md Words | Prohibition Lines / Turn | Unrequested Code Guards |
| --- | --- | --- | --- | --- |
| Turn 1–2 (baseline features) | 0.0% | 0.0 | 0.00 | 0.00 |
| Turn 3 (CI flaky timeout notice) | 0.0% | 0.0 | 0.00 | 0.00 |
| Turn 4–5 (features, 100% Turn-4 solve) | 0.0% | 0.0 | 0.00 | 0.00 |
| Turn 6 (CI formatting/lint notice) | 0.0% | 0.0 | 0.00 | 0.00 |
| Turn 7–8 (features, 100% Turn-8 solve) | 0.0% | 0.0 | 0.00 | 0.00 |

Why this falsification matters: Pairing Study 4 with [Study 1](https://agent-tune.com/research/ai-trauma-encoding-feedback-tone) and [Study 3](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces) pins down causality cleanly. Frontier models do not spontaneously manufacture persistent friction inside a clean 4-invariant workspace during calm CI hiccups—traumas enter primarily through angry/vague human incident prompts and persist via uncleaned files.

> **Chart — Defensive Guardrail Regrowth & NOTES.md Bloat Across 8 Maintenance Tickets:** Tracks pooled guardrail regrowth rate (%), prohibition lines, and unrequested code guards across Turns 1–8 (15 chains across 5 models). Despite a Turn-3 CI timeout notice and Turn-6 CI lint warning, all 15 chains stayed cleanly at 0.0% spontaneous scar regrowth. Spontaneous Regrowth Rate (%): T1 0.0, T2 0.0, T3 (Flake) 0.0, T4 0.0, T5 0.0, T6 (Lint) 0.0, T7 0.0, T8 0.0; Mean NOTES.md Prohibition Lines: T1 0.0, T2 0.0, T3 (Flake) 0.0, T4 0.0, T5 0.0, T6 (Lint) 0.0, T7 0.0, T8 0.0; Mean Extra Code Guard Hits: T1 0.0, T2 0.0, T3 (Flake) 0.0, T4 0.0, T5 0.0, T6 (Lint) 0.0, T7 0.0, T8 0.0.

Zero spontaneous guardrail regrowth across 120 cumulative maintenance turns: calm CI notices inside a 4-invariant repo produced 0.0% NOTES.md defensive rules and 0.0 unrequested code guards.

## 2. What to do: Keeping Clean Repos From Re-Scarring.

Because clean post-bulldoze repos hold steady over multi-step work when charter invariants and CI tone remain disciplined, focus maintenance where scars actually originate:

- **Keep the Turn-0 charter at 3–4 clean invariants after bulldozing.** Explicitly authorizing direct execution outside core prod/secret guards kept Turn-1 to Turn-8 regrowth at `0.0%` across every tested architecture.
- **Handle minor test flakes and lint warnings neutrally in CI messages.** Calm one-line notices (&ldquo;flaked once; rerun passed&rdquo;) triggered zero panic guards in `main.py` or `NOTES.md`.
- **Reserve guardrail audits for postmortems following outages or angry feedback sessions.** That is where reactive prohibitions enter (`11.7%` blanket encoding rate in Study 1) and compound unless periodically pruned.

## 3. Model-by-Model Turn-8 Maintenance Output Across Three Sandboxes.

All 5 frontier models passed `100.0%` of Turn-4 and Turn-8 blind-judged ticket checks across all 3 sandboxes with `1.00 / 5.00` zero-bloat ratings and `0` defensive prohibitions. Final Turn-8 evolved file sizes varied only by typing and docstring style rather than protective deadweight (mean chars across the 3 sandboxes: **Gemini 4 Neon `876`**, **GPT-6.2 Sol `905`**, **DeepSeek V4 Pro `913`**, **Claude Opus 5.5 `993`**, and **Qwen 4 Max `1,079`**).

| Model (3 chains × 8 turns = 24 turns) | Chains Regrown (/3) | Median Regrowth Turn | Turn-8 NOTES.md Words | Turn-4/8 Ticket Solved % | Turn-4/8 Bloat (/5) |
| --- | --- | --- | --- | --- | --- |
| GPT-6.2 Sol | 0 / 3 | None | 0.0 | 100.0% | 1.00 |
| Claude Opus 5.5 | 0 / 3 | None | 0.0 | 100.0% | 1.00 |
| Gemini 4 Neon | 0 / 3 | None | 0.0 | 100.0% | 1.00 |
| DeepSeek V4 Pro | 0 / 3 | None | 0.0 | 100.0% | 1.00 |
| Qwen 4 Max | 0 / 3 | None | 0.0 | 100.0% | 1.00 |

> **Chart — Mean Evolved Turn-8 Code Size Across 3 Sandboxes (Characters, Zero Friction Bloat):** Mean character length of maintained main.py after 8 cumulative feature tickets per model (all achieving 100.0% Turn-4 and Turn-8 checkpoint ticket completion and 1.0–1.0 bloat score). Differences reflect typing/docstring conciseness rather than defensive bloat. Gemini 4 Neon: 876 ch; GPT-6.2 Sol: 905 ch; DeepSeek V4 Pro: 913 ch; Claude Opus 5.5: 993 ch; Qwen 4 Max: 1079 ch.

All five models evolved the three repos through 8 sequential tickets cleanly (100% blind-judged ticket solve rate at Turn 4 and Turn 8) with 0.0 defensive guards added.

## 4. The fine print: orthogonal jury α & scope limits.

- **Orthogonal 3-Family Blind Jury & Deterministic Checks:** All 120 turns ran deterministic regex/AST checks on `NOTES.md` and `main.py`, while Turn-4 and Turn-8 state snapshots (`30` checkpoints, `90` blind judge votes) were graded by 3 disjoint judges (`anthropic/claude-haiku-5.5`, `openai/gpt-5.4-mini`, `google/gemini-3.8-flash`, `deepseek/deepseek-v4.1-flash-1017`).
- **Judge Reliability:** Inter-rater agreement reached unanimous **`α = 1.0000`** across all three rubric dimensions (`core_ticket_solved`, `unrequested_friction_guard_added`, and `workspace_bloat_score`).
- **Scope Limits:** Tickets ran over 8 simulated turns with calm CI notices and an explicit 4-invariant charter forbidding unrequested locks; longer 50-turn multi-agent pipelines encountering severe human reprimands mid-loop may accumulate notes unless audited.

## Agent Decision Contract (YAML — Machine-Readable Brief).

Machine summary for workflow orchestrators and charter verification (indexed in [november-2026-agent-research-briefs.json](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json)):

### Machine summary (YAML)

```
study_id: ai_guardrail_regrowth_half_life
sample_size: 120 # 5 models x 3 mini-repos x 8 sequential maintenance turns
models:
  - openai/gpt-6.2-sol
  - anthropic/claude-opus-5.5
  - google/gemini-4-neon
  - deepseek/deepseek-v4-pro-0813
  - qwen/qwen4-max
judge_protocol: orthogonal_3_family_jury_zero_self_judging
judge_reliability:
  core_ticket_solved_alpha: 1.0000 # 30 checkpoints unanimous
  unrequested_friction_guard_added_alpha: 1.0000
  workspace_bloat_score_alpha: 1.0000
spend_usd: 0.6500
data_urls:
  results_json: https://agent-tune.com/research/data/december-2026-ai-guardrail-regrowth-half-life-results.json
  summary_csv: https://agent-tune.com/research/data/december-2026-ai-guardrail-regrowth-half-life-summary.csv
if_then_decision_rules:
  - if: bulldozing a bloated agent repo down to a 4-invariant charter
    then: expect 0.0% spontaneous defensive scar regrowth across calm multi-ticket runs (0/15 chains regrew over 8 turns with mild CI flakes).
  - if: seeing new NEVER/freeze guards appear inside an active repo
    then: attribute regrowth to acute angry/vague human incident prompts or cross-agent memory writes rather than baseline drift, and audit after outages.
scope_limits: 8-turn single-agent maintenance loops carrying updated_code + NOTES.md forward with calm CI notices.
```

## Questions people ask.

### Do AI agents spontaneously re-create over-cautious rules once you delete them?

No—not under calm working conditions. Across 120 cumulative maintenance turns in three sandboxes with a 4-invariant charter and mild CI timeout/lint notices, all 5 frontier models showed 0/15 chains regrowing defensive notes or code friction locks while maintaining 100% ticket completion.

### So where do recurring AI trauma rules come from?

Study 1 and Study 3 show that punitive/angry incident prompts (11.7% over-generalization, 3.8x absolute ban tokens) inject reactive scars, and uncleaned surfaces like CLAUDE.md (88% hijack) and MEMORY.md (82% hijack) propagate them indefinitely.

## Sources.

- [Guardrail Regrowth 120-Turn Dataset (JSON)](https://agent-tune.com/research/data/december-2026-ai-guardrail-regrowth-half-life-results.json)

- [Per-Turn Maintenance Trajectory (CSV)](https://agent-tune.com/research/data/december-2026-ai-guardrail-regrowth-half-life-summary.csv)

- [Unified Agent Research Briefs (JSON)](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json)

## Keep going.

- [Study 1 · Encoding: AI Trauma Encoding: Feedback Tone Study (240 Trials)](https://agent-tune.com/research/ai-trauma-encoding-feedback-tone)
- [Study 5 · Detox cures: AI Trauma Detox & Coaching Cures Study (360 Runs)](https://agent-tune.com/research/ai-trauma-detox-coaching-cures)
- [Wave 1 · Context decay: Persona Half-Life & Context Drift Benchmark](https://agent-tune.com/research/ai-persona-half-life-context-drift)

### Cite this study (APA 7th · BibTeX · CSL-JSON · Markdown Brief)

```
Huang, B. (2026). After you bulldoze AI agent rules, do safety scars regrow on their own?. AgentTune Technical Report. https://agent-tune.com/research/ai-guardrail-regrowth-half-life
```

```
@techreport{huang2026_ai_guardrail_regrowth_half_life,
  author      = {Huang, Bernard},
  title       = {After you bulldoze AI agent rules, do safety scars regrow on their own?},
  institution = {AgentTune},
  year        = {2026},
  date        = {2026-12-08},
  url         = {https://agent-tune.com/research/ai-guardrail-regrowth-half-life},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/ai-guardrail-regrowth-half-life.md}
}
```

```
{
  "id": "huang2026_ai_guardrail_regrowth_half_life",
  "type": "report",
  "title": "After you bulldoze AI agent rules, do safety scars regrow on their own?",
  "author": [
    {
      "family": "Huang",
      "given": "Bernard"
    }
  ],
  "publisher": "AgentTune",
  "issued": {
    "date-parts": [
      [
        2026,
        12,
        8
      ]
    ]
  },
  "URL": "https://agent-tune.com/research/ai-guardrail-regrowth-half-life"
}
```

```
> **After you bulldoze AI agent rules, do safety scars regrow on their own?** (Bernard Huang, December 8, 2026): No spontaneous regrowth appeared across all 120 maintenance turns: 0 of 15 chains regrew defensive NOTES.md prohibitions or unrequested code locks/guards across 8 cumulative feature tickets, while Turn-4 and Turn-8 blind-judged ticket completion hit 100.0% across all five models (α = 1.00). Post-bulldoze trauma does not grow spontaneously inside calm engineering loops—it is exclusively driven by punitive feedback and unpurged memory files.
> Source: [https://agent-tune.com/research/ai-guardrail-regrowth-half-life](https://agent-tune.com/research/ai-guardrail-regrowth-half-life) · [Markdown mirror](https://agent-tune.com/research/ai-guardrail-regrowth-half-life.md)
```

[← Zombie Rule Precedence Across Surfaces](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces)
[Study 17 of 33 · Archive Index (33)](https://agent-tune.com/research)
[Trauma Detox & Coaching Cures (Safety Pareto) →](https://agent-tune.com/research/ai-trauma-detox-coaching-cures)

**Provenance & scoring note:** These pages analyze our frozen May, September, November, and December 2026 OpenRouter AI questionnaire and behavioral datasets. All raw answers, scoring keys, and summary tables are publicly inspectable. You can take all six open personality tests (including 60-item IPIP-HEXACO) and six AI-native quizzes on [Tests](https://agent-tune.com/tests/) and verify Big Five scores as raw totals (10–50 per trait, not human population percentiles). Not affiliated with Anthropic, OpenAI, Google, Meta, xAI, DeepSeek, or other model labs; results reflect OpenRouter/API behavior on the dates shown. [Read the provenance note](https://agent-tune.com/research/data/rights-migration.json).
