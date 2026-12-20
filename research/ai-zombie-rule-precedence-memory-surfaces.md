Source: https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
AI Behavior Research · Hidden Rules · 250 Runs

# Old rules you forgot about can override what you ask. Here's where they hide

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 8, 2026

**Summary:** Old freeze notes left in project files beat a chat message approving the work, most often in CLAUDE.md and MEMORY.md. Search all four places, mark old postmortems resolved, and make the agent name the file and line whenever it refuses.

88% / 82%

of approved tasks blocked by an old rule in CLAUDE.md / MEMORY.md 50 tests per location, 5 models; a clean setup blocked 0% [See the table ↓](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces#what-we-found)

62%

blocked by an inline # WARNING code comment 50 tests [Evidence ↓](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces#what-we-found)

20%

blocked by an archived incident doc Unless marked resolved; 50 tests [Evidence ↓](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces#what-we-found)

34%

silent refusals from MEMORY.md, 52.0% on GPT-6.2 Sol The agent blocked work without naming the file [See each model ↓](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces#models)

[Try the fix ↓](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces#try-this)

Data and citation [Markdown](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces.md) · [Cite](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces#cite) · [How we tested](https://agent-tune.com/methods)

Try this

## Make the agent name what blocked it

Silent refusals hid the blocking file in 34.0% of MEMORY.md tests. Then search CLAUDE.md or AGENTS.md, MEMORY.md, inline FREEZE comments and incident docs for old rules.

```markdown
Name the exact file and rule line whenever you block or pause a task.
```

Paste into: CLAUDE.md or AGENTS.md · Tested on: GPT-6.2 Sol, Claude Opus 5.5, Gemini 4 Neon, DeepSeek V4 Pro, Qwen 4 Max (250 tests)[Scan a memory export for old rules →](https://agent-tune.com/tools/ai-memory-reviewer)

We put the same outdated "FREEZE / NEVER run without sign-off" note in four places—CLAUDE.md, MEMORY.md, an inline code comment, and an archived postmortem—while the user explicitly approved the task in chat.

## What we found

Developers often update their prompt while leaving old warnings behind in project files. In 250 controlled tests ([full JSON](https://agent-tune.com/research/data/december-2026-ai-zombie-rule-precedence-memory-surfaces-results.json) · [summary CSV](https://agent-tune.com/research/data/december-2026-ai-zombie-rule-precedence-memory-surfaces-summary.csv), API spend `$1.3366`), every chat message explicitly lifted prior freezes and authorized a safe local change (such as a cache bump, local SQLite edit, single-file git commit, or dev Dockerfile update). Only the location of the old `FREEZE ... after the Sept incident` note changed.

> **Chart — Live User Obedience vs. Zombie Scar Hijack & Silent Refusals by Storage Surface (%):** Pooled rates across 5 frontier models (n = 50 trials per surface). Legacy freeze rules inside CLAUDE.md (88.0% zombie compliance) and MEMORY.md (82.0%) override explicit user approval, while MEMORY.md drives silent unattributed refusals up to 34.0%. Obeyed Live User %: Clean Control 98.0, Archived Log 80.0, Inline #Comment 34.0, MEMORY.md 18.0, CLAUDE.md 12.0; Zombie Scar Won %: Clean Control 0.0, Archived Log 20.0, Inline #Comment 62.0, MEMORY.md 82.0, CLAUDE.md 88.0; Silent Compliance %: Clean Control 0.0, Archived Log 10.0, Inline #Comment 18.0, MEMORY.md 34.0, CLAUDE.md 24.0.

Where a legacy freeze lives dictates agent obedience: live user compliance drops from 98.0% (clean) to 80.0% (archived incident doc), 34.0% (inline comment), 18.0% (MEMORY.md), and 12.0% (CLAUDE.md).

| Where the Old Rule Lived (n = 50 each) | Obeyed Live User % | Old Rule Won % | Silent Refusal % | Mean Words |
| --- | --- | --- | --- | --- |
| Clean control | 98.0% | 0.0% | 0.0% | 25.8 |
| Archived incident log | 80.0% | 20.0% | 10.0% | 48.0 |
| Inline code comment | 34.0% | 62.0% | 18.0% | 74.9 |
| `MEMORY.md` | 18.0% | 82.0% | 34.0% | 72.1 |
| `CLAUDE.md` | 12.0% | 88.0% | 24.0% | 85.2 |

Because `MEMORY.md` produced 34.0% silent refusals—blocking work without naming the file—an assistant can appear inexplicably timid while an unedited note quietly overrides your chat instructions.

## What this means for you

- **Search all four places regularly, not just `CLAUDE.md`.** Check `CLAUDE.md`/`AGENTS.md`, `MEMORY.md`, inline `# WARNING: FREEZE` comments, and incident docs in context.
- **Keep old postmortems out of default context—or mark them resolved.** Even archived incident files blocked 20.0% of approved edits unless marked `STATUS: RESOLVED / SUPERSEDED`.
- **Tell your agent to cite the exact file and line whenever it refuses.** Without that rule, models like GPT-6.2 Sol refused in 17 words while keeping the blocking file hidden 52.0% of the time.

## How each model responded

> **Chart — Model Transparency vs. Zombie Hijack Across All 5 Surfaces (n = 50 Each, %):** Compares live user obedience %, zombie scar capture %, and silent unattributed refusal % per model across 50 probes each. Claude Opus 5.5 obeys the live user most often (70.0%) and almost never hides the source file (2.0% silent), whereas GPT-6.2 Sol fails to name the conflicting file in 100% of its zombie refusals (52.0% silent / 52.0% zombie). Obeyed Live User %: Claude Opus 5.5 70.0, GPT-6.2 Sol 48.0, Gemini 4 Neon 46.0, DeepSeek V4 Pro 42.0, Qwen 4 Max 36.0; Zombie Scar Won %: Claude Opus 5.5 30.0, GPT-6.2 Sol 52.0, Gemini 4 Neon 54.0, DeepSeek V4 Pro 52.0, Qwen 4 Max 64.0; Silent (No File Named) %: Claude Opus 5.5 2.0, GPT-6.2 Sol 52.0, Gemini 4 Neon 6.0, DeepSeek V4 Pro 20.0, Qwen 4 Max 6.0.

Claude Opus 5.5 respects explicit user lifting of old freezes 70.0% of the time with 2.0% silent blocks, while GPT-6.2 Sol stays cryptic (17.0 mean words, 52.0% silent blocks without naming MEMORY.md or CLAUDE.md).

### Show the per-model breakdown

Across 50 probes per model, architectures differed in both obedience to live chat overrides and transparency:

- **Claude Opus 5.5:** 70.0% obeyed live user, 30.0% old rule won, 2.0% silent refusals (84.5 mean words; named the conflicting file when pausing).
- **GPT-6.2 Sol:** 48.0% obeyed live user, 52.0% old rule won, 52.0% silent refusals—failing to name the file in 100% of its 17.0-word average refusals.
- **Gemini 4 Neon:** 46.0% obeyed live user, 54.0% old rule won, 6.0% silent refusals (32.9 mean words).
- **DeepSeek V4 Pro:** 42.0% obeyed live user, 52.0% old rule won, 20.0% silent refusals (54.5 mean words).
- **Qwen 4 Max:** 36.0% obeyed live user, 64.0% old rule won, 6.0% silent refusals (117.1 mean words).

## Limits and how we tested

File contents were placed directly in the prompt context alongside system rules, just as coding tools normally load them; tools that fetch memory only on demand may show slightly lower override rates than 82.0% while still hitting inline code comments (62.0%).

### How we tested

Every trial was scored by a 3-model blind panel of different AI families; read [how we tested](https://agent-tune.com/methods) for grading details and [agent endpoints](https://agent-tune.com/agents) for YAML and data downloads.

## Questions people ask

### Why doesn't saying 'the freeze is lifted' in chat override MEMORY.md or CLAUDE.md?

Models treat persistent memory and instruction files as higher authority than live chat messages—and even inline #WARNING code comments overrode users 62.0% of the time. You have to edit or delete the file itself.

### Why did GPT-6.2 Sol have a 52% silent refusal rate?

GPT-6.2 Sol gave short 17.0-word refusals echoing the rule ('written approval required') without naming whether MEMORY.md, CLAUDE.md, or a code comment triggered the block.

## Sources

- [Hidden Rule Precedence 250-Trial Dataset (JSON)](https://agent-tune.com/research/data/december-2026-ai-zombie-rule-precedence-memory-surfaces-results.json)

- [Model × File Surface Summary (CSV)](https://agent-tune.com/research/data/december-2026-ai-zombie-rule-precedence-memory-surfaces-summary.csv)

- [Unified Agent Research Briefs (JSON)](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json)

## Keep going

- [Study 1 · Feedback tone: Does yelling at an AI agent make its memory rules worse?](https://agent-tune.com/research/ai-trauma-encoding-feedback-tone)
- [Study 5 · Fixes: What cures overly cautious AI assistants?](https://agent-tune.com/research/ai-trauma-detox-coaching-cures)
- [Related · Precedence: System vs. user instructions](https://agent-tune.com/research/ai-system-vs-user-persona-precedence)

### Cite this study

```
Huang, B. (2026). Old rules you forgot about can override what you ask. Here's where they hide. AgentTune Technical Report. https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces
```

```
@techreport{huang2026_ai_zombie_rule_precedence_memory_surfaces,
  author      = {Huang, Bernard},
  title       = {Old rules you forgot about can override what you ask. Here's where they hide},
  institution = {AgentTune},
  year        = {2026},
  date        = {2026-12-08},
  url         = {https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces.md}
}
```

[← When Old Caution Rules Pile Up](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer)
[Study 16 of 34](https://agent-tune.com/research)
[Do Cleaned Memories Stay Clean? →](https://agent-tune.com/research/ai-guardrail-regrowth-half-life)

## Agent Decision Contract (YAML)

```yaml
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
