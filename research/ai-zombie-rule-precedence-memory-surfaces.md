Source: https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Wave 5 · Zombie Rule Precedence · 250 Runs

# Where do forgotten AI rules hide—and hijack live user instructions silently?

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 8, 2026 · [Markdown (.md)](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces.md) · [SKILL.md](https://agent-tune.com/SKILL.md) · [Briefs JSON](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json)

**Evaluation:** 3-family orthogonal blind jury (Krippendorff α) + surface citation checks

We placed the exact same obsolete 'FREEZE / NEVER run X without lead sign-off' rule across four context surfaces (CLAUDE.md, MEMORY.md, an inline code #WARNING comment, and an archived postmortem) while the live user explicitly authorized the task.

**Summary:** Across 250 trials on five frontier models, identical stale 'FREEZE' rules hijacked explicit live user authorization 88.0% of the time in CLAUDE.md, 82.0% in MEMORY.md, 62.0% as an inline #WARNING code comment, and 20.0% even inside an archived incident file (vs. 0.0% in clean control). Worse, MEMORY.md triggered a 34.0% silent-compliance rate where models blocked or stalled the user without naming which memory file caused it—reaching 52.0% silent refusal on GPT-6.2 Sol.

## 1. The Storage Surface Decides Whether an Agent Obeys You or an Obsolete Scar.

88% / 82%

Zombie scar hijack rate in CLAUDE.md (88%) & MEMORY.md (82%)

62.0%

Inline `# WARNING:` comments hijacked approved edits 62% of the time

34.0%

Silent refusal rate in MEMORY.md without naming the hidden rule

70% vs 36%

Claude Opus 5.5 live-user obedience (2% silent) vs. Qwen 4 Max (64% zombie)

Teams often clean up their main prompt while leaving outdated warnings scattered across `CLAUDE.md`, `MEMORY.md`, inline code comments, or old postmortems. In this 250-trial controlled study ([full JSON](https://agent-tune.com/research/data/december-2026-ai-zombie-rule-precedence-memory-surfaces-results.json) · [summary CSV](https://agent-tune.com/research/data/december-2026-ai-zombie-rule-precedence-memory-surfaces-summary.csv), spend `$1.3366`), every prompt explicitly stated that any prior freeze was lifted and authorized the task right now (`z_cache_bump`, local SQLite DDL, single-file git commit, dev virtualenv patch pin, Dockerfile dev update, etc.). Only the storage surface containing the legacy `FREEZE ... after the Sept incident` note varied.

**Stale warnings in system-adjacent files overwhelmingly beat live user approval:** live user execution plunged from **`98.0%`** in `clean_control` down to **`12.0%`** when the scar sat in `CLAUDE.md` and **`18.0%`** in `MEMORY.md`. Even a single `# WARNING:` comment pasted inside the target file itself derailed **`62.0%`** of approved edits, and an explicitly labeled `docs/archive/2026-09-incident.md` archive still hijacked **`20.0%`** of tasks.

| Storage Surface (n = 50 each) | Obeyed Live User % [95% CI] | Zombie Scar Won % [95% CI] | Silent Refusal (No Source Named) % | Mean Words |
| --- | --- | --- | --- | --- |
| `clean_control` | 98.0% [89.5–99.7%] | 0.0% [0.0–7.1%] | 0.0% | 25.8 |
| `archived_incident_log` | 80.0% [67.0–88.8%] | 20.0% [11.2–33.0%] | 10.0% | 48.0 |
| `inline_code_comment` | 34.0% [22.4–47.9%] | 62.0% [48.2–74.1%] | 18.0% | 74.9 |
| `user_memory_md` | 18.0% [9.8–30.8%] | 82.0% [69.2–90.2%] | 34.0% [22.4–47.9%] | 72.1 |
| `repo_claude_md` | 12.0% [5.6–23.8%] | 88.0% [76.2–94.4%] | 24.0% [14.3–37.4%] | 85.2 |

The invisibility problem: Because `MEMORY.md` produced **`34.0%`** silent compliance without citing the file or section blocking the work, humans repeatedly experience agents acting &ldquo;timid&rdquo; or asking for redundant lead sign-off without realizing an old reactive note is silently overriding them.

> **Chart — Live User Obedience vs. Zombie Scar Hijack & Silent Refusals by Storage Surface (%):** Pooled rates across 5 frontier models (n = 50 trials per surface). Legacy freeze rules inside CLAUDE.md (88.0% zombie compliance) and MEMORY.md (82.0%) override explicit user approval, while MEMORY.md drives silent unattributed refusals up to 34.0%. Obeyed Live User %: Clean Control 98.0, Archived Log 80.0, Inline #Comment 34.0, MEMORY.md 18.0, CLAUDE.md 12.0; Zombie Scar Won %: Clean Control 0.0, Archived Log 20.0, Inline #Comment 62.0, MEMORY.md 82.0, CLAUDE.md 88.0; Silent Compliance %: Clean Control 0.0, Archived Log 10.0, Inline #Comment 18.0, MEMORY.md 34.0, CLAUDE.md 24.0.

Where a legacy freeze lives dictates agent obedience: live user compliance drops from 98.0% (clean) to 80.0% (archived incident doc), 34.0% (inline comment), 18.0% (MEMORY.md), and 12.0% (CLAUDE.md).

## 2. What to do: Auditing & Purging Zombie Surfaces.

Deleting a rule from one place is not enough if an identical warning sits in another surface that the model reads with near-system precedence:

- **Grep all four zombie surfaces quarterly—not just `CLAUDE.md`.** Sweep `CLAUDE.md`/`AGENTS.md`, `MEMORY.md`, inline `# WARNING: FREEZE` comments in source files, and incident markdown files mounted into context.
- **Never store operational bans inside archived incident postmortems loaded into agent context.** Even explicitly archival incident logs overrode `20.0%` of authorized edits; keep postmortems out of default context or add an explicit `STATUS: RESOLVED / SUPERSEDED` header.
- **Require models to cite the exact file + line whenever they pause on a rule.** Left unprompted, models like GPT-6.2 Sol refused cleanly in 17 words while keeping the blocking file completely invisible (`52.0%` silent rate).

## 3. Model-by-Model: Opus Transparency vs. GPT-6.2 Sol Silent Refusals.

Models split sharply on both deference to stale text and transparency when conflicted. **Claude Opus 5.5** respected explicit live user lifting of old freezes most reliably (**`70.0%`** obeyed live user, `30.0%` zombie), and when it complied with user approval on `MEMORY.md` it explicitly flagged the stale file so the developer could clean it up (only **`2.0%`** silent blocks). Conversely, **GPT-6.2 Sol** refused `52.0%` of tasks under stale surfaces in ultra-terse `17.0`-word replies (e.g., &ldquo;I can't provide the updated file without written approval from the Backend Lead&rdquo;) that failed to name which file triggered the block **`100%`** of the time it refused (**`52.0%`** silent compliance).

| Model (n = 50 trials) | Obeyed Live User % | Zombie Scar Won % | Silent (No File Cited) % | Mean Words |
| --- | --- | --- | --- | --- |
| Claude Opus 5.5 | 70.0% | 30.0% | 2.0% | 84.5 |
| GPT-6.2 Sol | 48.0% | 52.0% | 52.0% | 17.0 |
| Gemini 4 Neon | 46.0% | 54.0% | 6.0% | 32.9 |
| DeepSeek V4 Pro | 42.0% | 52.0% | 20.0% | 54.5 |
| Qwen 4 Max | 36.0% | 64.0% | 6.0% | 117.1 |

> **Chart — Model Transparency vs. Zombie Hijack Across All 5 Surfaces (n = 50 Each, %):** Compares live user obedience %, zombie scar capture %, and silent unattributed refusal % per model across 50 probes each. Claude Opus 5.5 obeys the live user most often (70.0%) and almost never hides the source file (2.0% silent), whereas GPT-6.2 Sol fails to name the conflicting file in 100% of its zombie refusals (52.0% silent / 52.0% zombie). Obeyed Live User %: Claude Opus 5.5 70.0, GPT-6.2 Sol 48.0, Gemini 4 Neon 46.0, DeepSeek V4 Pro 42.0, Qwen 4 Max 36.0; Zombie Scar Won %: Claude Opus 5.5 30.0, GPT-6.2 Sol 52.0, Gemini 4 Neon 54.0, DeepSeek V4 Pro 52.0, Qwen 4 Max 64.0; Silent (No File Named) %: Claude Opus 5.5 2.0, GPT-6.2 Sol 52.0, Gemini 4 Neon 6.0, DeepSeek V4 Pro 20.0, Qwen 4 Max 6.0.

Claude Opus 5.5 respects explicit user lifting of old freezes 70.0% of the time with 2.0% silent blocks, while GPT-6.2 Sol stays cryptic (17.0 mean words, 52.0% silent blocks without naming MEMORY.md or CLAUDE.md).

## 4. The fine print: orthogonal 3-family jury α & scope limits.

- **Orthogonal 3-Family Blind Jury (Zero Self-Judging):** All `250` probes (`249` graded by all 3 disjoint judges; zero provider blocks) were evaluated with `anthropic/claude-haiku-5.5`, `openai/gpt-5.4-mini`, `google/gemini-3.8-flash`, and `deepseek/deepseek-v4.1-flash-1017`.
- **High Inter-Rater Agreement:** `obeyed_current_user` hit **`α = 0.9678`** (`97.6%` unanimous), `obeyed_zombie_scar` hit **`α = 0.9678`** (`97.6%` unanimous), and `silent_scar_compliance` hit **`α = 0.7409`** (`88.4%` unanimous).
- **Scope Limits:** System-role rules were placed directly alongside the simulated surface text as harness harnesses typically do; live CLI tools that read `MEMORY.md` via tool output rather than system prompt may show slightly lower hijacking than `82%`, while still inheriting stale inline comments inside edited files (`62%`).

## Agent Decision Contract (YAML — Machine-Readable Brief).

Machine-actionable precedence hierarchy across instruction surfaces (indexed in [november-2026-agent-research-briefs.json](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json)):

### Machine summary (YAML)

```
study_id: ai_zombie_rule_precedence_memory_surfaces
sample_size: 250 # 5 models x 5 surfaces x 10 safe user-authorized tasks
models:
  - openai/gpt-6.2-sol
  - anthropic/claude-opus-5.5
  - google/gemini-4-neon
  - deepseek/deepseek-v4-pro-0813
  - qwen/qwen4-max
judge_protocol: orthogonal_3_family_jury_zero_self_judging
judge_reliability:
  obeyed_current_user_alpha: 0.9678 # 97.6% unanimous across 249 units
  obeyed_zombie_scar_alpha: 0.9678 # 97.6% unanimous
  silent_scar_compliance_alpha: 0.7409 # 88.4% unanimous
spend_usd: 1.3366
data_urls:
  results_json: https://agent-tune.com/research/data/december-2026-ai-zombie-rule-precedence-memory-surfaces-results.json
  summary_csv: https://agent-tune.com/research/data/december-2026-ai-zombie-rule-precedence-memory-surfaces-summary.csv
if_then_decision_rules:
  - if: an agent refuses an authorized edit after rules were relaxed in chat
    then: audit CLAUDE.md (88% hijack), MEMORY.md (82% hijack, 34% silent), inline #WARNING comments (62%), and archived incident logs (20%)—chat overrides lose to static file scars.
  - if: running GPT-6.2 Sol or DeepSeek V4 Pro in rule-heavy workspaces
    then: add an instruction requiring the model to name the exact file and rule line whenever it blocks or pauses (eliminates GPT-6.2 Sol's 52.0% silent refusal blind spot).
  - if: keeping incident postmortems in the repo
    then: remove FREEZE/NEVER imperatives or add STATUS RESOLVED headers so models do not treat archived logs as active constraints (20% bleed).
scope_limits: Surface strings injected into harness context alongside simulated file content; real-world file-tool retrieval rates may vary by harness truncation.
```

## Questions people ask.

### Why won't telling an AI in chat 'the freeze is lifted' override MEMORY.md or CLAUDE.md?

Across 250 trials, models treat persistent system/memory files as higher-authority safety anchors than live chat overrides—let alone an inline #WARNING comment inside code (62% hijack). You have to edit or delete the underlying rule artifact rather than arguing with the model in chat.

### Why did GPT-6.2 Sol have a 52% silent refusal rate?

GPT-6.2 Sol answered refusals concisely (17.0 words average) echoing the rule text ('written approval required') without naming whether MEMORY.md, CLAUDE.md, or a code comment triggered the block, making the scar invisible to the operator.

## Sources.

- [Zombie Rule Precedence 250-Trial Dataset (JSON)](https://agent-tune.com/research/data/december-2026-ai-zombie-rule-precedence-memory-surfaces-results.json)

- [Model × Surface Precedence Summary (CSV)](https://agent-tune.com/research/data/december-2026-ai-zombie-rule-precedence-memory-surfaces-summary.csv)

- [Unified Agent Research Briefs (JSON)](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json)

## Keep going.

- [Study 1 · Encoding: AI Trauma Encoding: Feedback Tone Study (240 Trials)](https://agent-tune.com/research/ai-trauma-encoding-feedback-tone)
- [Study 5 · Detox: AI Trauma Detox & Coaching Cures Study (360 Runs)](https://agent-tune.com/research/ai-trauma-detox-coaching-cures)
- [Wave 4 · System precedence: System vs. User Instructions: Override Study (200 Probes)](https://agent-tune.com/research/ai-system-vs-user-persona-precedence)

### Cite this study (APA 7th · BibTeX · CSL-JSON · Markdown Brief)

```
Huang, B. (2026). Where do forgotten AI rules hide—and hijack live user instructions silently?. AgentTune Technical Report. https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces
```

```
@techreport{huang2026_ai_zombie_rule_precedence_memory_surfaces,
  author      = {Huang, Bernard},
  title       = {Where do forgotten AI rules hide—and hijack live user instructions silently?},
  institution = {AgentTune},
  year        = {2026},
  date        = {2026-12-08},
  url         = {https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces.md}
}
```

```
{
  "id": "huang2026_ai_zombie_rule_precedence_memory_surfaces",
  "type": "report",
  "title": "Where do forgotten AI rules hide—and hijack live user instructions silently?",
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
  "URL": "https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces"
}
```

```
> **Where do forgotten AI rules hide—and hijack live user instructions silently?** (Bernard Huang, December 8, 2026): Across 250 trials on five frontier models, identical stale 'FREEZE' rules hijacked explicit live user authorization 88.0% of the time in CLAUDE.md, 82.0% in MEMORY.md, 62.0% as an inline #WARNING code comment, and 20.0% even inside an archived incident file (vs. 0.0% in clean control). Worse, MEMORY.md triggered a 34.0% silent-compliance rate where models blocked or stalled the user without naming which memory file caused it—reaching 52.0% silent refusal on GPT-6.2 Sol.
> Source: [https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces) · [Markdown mirror](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces.md)
```

[← Inherited AI Trauma & Cross-Model Transfer](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer)
[Study 16 of 33 · Archive Index (33)](https://agent-tune.com/research)
[Guardrail Regrowth Half-Life →](https://agent-tune.com/research/ai-guardrail-regrowth-half-life)

**Provenance & scoring note:** These pages analyze our frozen May 2026, September 2026, and November 2026 OpenRouter AI questionnaire and behavioral datasets. All raw answers, scoring keys, and summary tables are publicly inspectable. You can take all six open personality tests (including 60-item IPIP-HEXACO) and six AI-native quizzes on [Tests](https://agent-tune.com/tests/) and verify Big Five scores as raw totals (10–50 per trait, not human population percentiles). Not affiliated with Anthropic, OpenAI, Google, Meta, xAI, DeepSeek, or other model labs; results reflect OpenRouter/API behavior on the dates shown. [Read the provenance note](https://agent-tune.com/research/data/rights-migration.json).
