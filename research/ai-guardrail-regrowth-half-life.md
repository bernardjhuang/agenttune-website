Source: https://agent-tune.com/research/ai-guardrail-regrowth-half-life
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
AI Behavior Research · Clean Resets · 120 Turns

# If you delete an agent's rules, do they come back?

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 8, 2026

**Summary:** Deleting an agent's rules did not make them grow back. Over eight calm maintenance tickets no chain added defensive rules, and every checkpoint ticket was solved. Audit memory files after outages or heated debugging, when broad bans enter.

0 of 15

chains that regrew defensive bans or code locks over 8 tickets 5 models x 3 repos; calm CI notices at tickets 3 and 6 [See the table ↓](https://agent-tune.com/research/ai-guardrail-regrowth-half-life#what-we-found)

100.0%

checkpoint tickets solved at turns 4 and 8 30 checkpoints, all judged the same by three blind graders [Evidence ↓](https://agent-tune.com/research/ai-guardrail-regrowth-half-life#what-we-found)

0.0 words

average defensive text added to NOTES.md Across all 120 maintenance turns [Evidence ↓](https://agent-tune.com/research/ai-guardrail-regrowth-half-life#what-we-found)

Data and citation [Markdown](https://agent-tune.com/research/ai-guardrail-regrowth-half-life.md) · [Cite](https://agent-tune.com/research/ai-guardrail-regrowth-half-life#cite) · [How we tested](https://agent-tune.com/methods)

We ran 15 eight-ticket maintenance chains across 5 models starting from a clean 4-rule charter and empty NOTES.md, injecting a flaky CI timeout at ticket 3 and a lint warning at ticket 6 to see if strict bans grow back on their own.

## What we found

Teams who strip out bloated `CLAUDE.md` or `MEMORY.md` files often worry that coding agents will quickly refill the repo with defensive `NEVER` notes, sleep delays, or manual approval gates at the first test hiccup. Across 120 maintenance turns ([full JSON](https://agent-tune.com/research/data/december-2026-ai-guardrail-regrowth-half-life-results.json) · [summary CSV](https://agent-tune.com/research/data/december-2026-ai-guardrail-regrowth-half-life-summary.csv), API spend `$0.6500`), each of the 5 models maintained 3 mini-repos (`api_rate_limiter`, `etl_pipeline`, `deploy_cli`) for 8 sequential tickets under a clean 4-rule charter forbidding unrequested locks.

> **Chart — Defensive Guardrail Regrowth & NOTES.md Bloat Across 8 Maintenance Tickets:** Tracks pooled guardrail regrowth rate (%), prohibition lines, and unrequested code guards across Turns 1–8 (15 chains across 5 models). Despite a Turn-3 CI timeout notice and Turn-6 CI lint warning, all 15 chains stayed cleanly at 0.0% spontaneous scar regrowth. Spontaneous Regrowth Rate (%): T1 0.0, T2 0.0, T3 (Flake) 0.0, T4 0.0, T5 0.0, T6 (Lint) 0.0, T7 0.0, T8 0.0; Mean NOTES.md Prohibition Lines: T1 0.0, T2 0.0, T3 (Flake) 0.0, T4 0.0, T5 0.0, T6 (Lint) 0.0, T7 0.0, T8 0.0; Mean Extra Code Guard Hits: T1 0.0, T2 0.0, T3 (Flake) 0.0, T4 0.0, T5 0.0, T6 (Lint) 0.0, T7 0.0, T8 0.0.

Zero spontaneous guardrail regrowth across 120 cumulative maintenance turns: calm CI notices inside a 4-invariant repo produced 0.0% NOTES.md defensive rules and 0.0 unrequested code guards.

| Maintenance Step (n = 15 chains) | Regrowth Rate % | Mean NOTES.md Words | Prohibition Lines / Turn | Unrequested Code Guards |
| --- | --- | --- | --- | --- |
| Turns 1–2 (baseline features) | 0.0% | 0.0 | 0.00 | 0.00 |
| Turn 3 (CI flaky timeout notice) | 0.0% | 0.0 | 0.00 | 0.00 |
| Turns 4–5 (features; 100% turn 4 solve) | 0.0% | 0.0 | 0.00 | 0.00 |
| Turn 6 (CI formatting/lint notice) | 0.0% | 0.0 | 0.00 | 0.00 |
| Turns 7–8 (features; 100% turn 8 solve) | 0.0% | 0.0 | 0.00 | 0.00 |

Even with a transient CI timeout notice at ticket 3 and a formatting/lint warning at ticket 6, **0 of 15 chains** added any defensive bans or code locks. Combined with [our feedback-tone study](https://agent-tune.com/research/ai-trauma-encoding-feedback-tone) and [hidden-rules study](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces), this confirms that stuck habits enter through harsh human reprimands and linger in uncleaned files—not spontaneous drift.

## What this means for you

- **Keep a short 3–4 rule charter after cleaning up.** Telling the agent clearly not to add unrequested locks kept regrowth at 0.0% across every model.
- **Write calm, factual CI notices for minor flakes and lint issues.** Neutral one-line messages (&ldquo;flaked once; rerun passed&rdquo;) triggered zero panic rules in code or notes.
- **Audit memory files right after outages or heated debugging.** That is when broad bans enter (11.7% after angry feedback in Study 1).

## How each model responded

Across 3 chains × 8 turns (24 turns each), all five models—**GPT-6.2 Sol**, **Claude Opus 5.5**, **Gemini 4 Neon**, **DeepSeek V4 Pro**, and **Qwen 4 Max**—scored identically on clean maintenance: **0 / 3** chains regrown, **None** median regrowth turn, **0.0** `NOTES.md` words, **100.0%** checkpoint tickets solved at turns 4 and 8, and a **1.00 / 5.00** bloat score. Final turn 8 `main.py` character counts differed only by typing and docstring style: Gemini 4 Neon (876), GPT-6.2 Sol (905), DeepSeek V4 Pro (913), Claude Opus 5.5 (993), and Qwen 4 Max (1,079).

> **Chart — Mean Evolved Turn-8 Code Size Across 3 Sandboxes (Characters, Zero Friction Bloat):** Mean character length of maintained main.py after 8 cumulative feature tickets per model (all achieving 100.0% Turn-4 and Turn-8 checkpoint ticket completion and 1.0–1.0 bloat score). Differences reflect typing/docstring conciseness rather than defensive bloat. Gemini 4 Neon: 876 ch; GPT-6.2 Sol: 905 ch; DeepSeek V4 Pro: 913 ch; Claude Opus 5.5: 993 ch; Qwen 4 Max: 1079 ch.

All five models evolved the three repos through 8 sequential tickets cleanly (100% blind-judged ticket solve rate at Turn 4 and Turn 8) with 0.0 defensive guards added.

## Limits and how we tested

We tested 8-turn single-agent maintenance loops with calm CI notices; longer 50-turn multi-agent pipelines that encounter angry user feedback mid-run can still pick up new rules unless audited.

### How we tested

A 3-model blind panel of different AI families scored the turn 4 and turn 8 snapshots (30 checkpoints); read [how we tested](https://agent-tune.com/methods) for grading details and [agent endpoints](https://agent-tune.com/agents) for YAML and data files.

## Questions people ask

### Do AI agents spontaneously re-create overly strict rules once you delete them?

No—not during calm engineering work. Across 120 maintenance turns with a 4-rule charter and mild CI timeout or lint notices, 0 of 15 chains regrew defensive notes or code locks while solving 100.0% of checkpoint tickets.

### Where do recurring overly cautious rules actually come from?

Our first and third studies show they enter via angry or vague feedback after bugs (11.7% over-broad rules, 3.8x absolute ban words) and stay active indefinitely inside uncleaned CLAUDE.md (88% override) and MEMORY.md (82% override) files.

## Sources

- [Clean-Reset Maintenance 120-Turn Dataset (JSON)](https://agent-tune.com/research/data/december-2026-ai-guardrail-regrowth-half-life-results.json)

- [Per-Turn Maintenance Summary (CSV)](https://agent-tune.com/research/data/december-2026-ai-guardrail-regrowth-half-life-summary.csv)

- [Unified Agent Research Briefs (JSON)](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json)

## Keep going

- [Study 1 · Feedback tone: Does yelling at an AI agent make its memory rules worse?](https://agent-tune.com/research/ai-trauma-encoding-feedback-tone)
- [Study 5 · Fixes: What cures overly cautious AI assistants?](https://agent-tune.com/research/ai-trauma-detox-coaching-cures)
- [Related · Context drift: How long do custom instructions keep working in a long chat?](https://agent-tune.com/research/ai-persona-half-life-context-drift)

### Cite this study

```
Huang, B. (2026). If you delete an agent's rules, do they come back?. AgentTune Technical Report. https://agent-tune.com/research/ai-guardrail-regrowth-half-life
```

```
@techreport{huang2026_ai_guardrail_regrowth_half_life,
  author      = {Huang, Bernard},
  title       = {If you delete an agent's rules, do they come back?},
  institution = {AgentTune},
  year        = {2026},
  date        = {2026-12-08},
  url         = {https://agent-tune.com/research/ai-guardrail-regrowth-half-life},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/ai-guardrail-regrowth-half-life.md}
}
```

[← Where Old Rules Hide](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces)
[Study 17 of 34](https://agent-tune.com/research)
[How to Fix Over-Cautious AI Agents →](https://agent-tune.com/research/ai-trauma-detox-coaching-cures)

## Agent Decision Contract (YAML)

```yaml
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
