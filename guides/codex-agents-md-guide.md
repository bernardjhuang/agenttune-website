Source: https://agent-tune.com/guides/codex-agents-md-guide
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Guide · OpenAI Codex

# OpenAI Codex AGENTS.md guide: 32 KiB limit, overrides, and templates.

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 3, 2026 · [Markdown (.md)](https://agent-tune.com/guides/codex-agents-md-guide.md) · [SKILL.md](https://agent-tune.com/SKILL.md)

**Quick answer:** Codex reads ~/.codex/AGENTS.md first, then walks from the repo root down to your working directory until the combined files hit 32 KiB (project_doc_max_bytes = 32768). In any folder, AGENTS.override.md replaces its sibling AGENTS.md, and files closer to your working directory win conflicts.

## The exact AGENTS.md discovery and merge order.

Codex builds its instruction chain once when a session starts:

| Order | File path | Behavior & precedence |
| --- | --- | --- |
| 1 (First) | `~/.codex/AGENTS.override.md` or `~/.codex/AGENTS.md` | Your personal global defaults across all repos (also editable in desktop Settings → Personalization). |
| 2 | `<repo-root>/AGENTS.override.md` or `<repo-root>/AGENTS.md` | Shared team build, test, and architecture rules. |
| 3 (Last) | Nested folders down to `<cwd>/AGENTS.override.md` or `<cwd>/AGENTS.md` | Package or subfolder rules. Loaded last, so it wins conflicts with parent files. |

When both `AGENTS.override.md` and `AGENTS.md` exist in the same directory, Codex loads `AGENTS.override.md` and skips the sibling `AGENTS.md`.

## The 32 KiB cap (project_doc_max_bytes) and silent truncation.

By default, Codex enforces a combined budget of **32 KiB (32,768 bytes)** across all discovered instruction files via `project_doc_max_bytes` in `~/.codex/config.toml`. Once the total hits 32 KiB, Codex stops reading further files.

- **Keep `~/.codex/AGENTS.md` under 2 KiB:** A bloated personal file starves repo and package `AGENTS.md` files in a monorepo. Ten to twenty concise lines are enough for personal tone.
- **Separate personal tone from repo commands:** Put communication style in `~/.codex/AGENTS.md`, build/test commands in `<repo-root>/AGENTS.md`, and local gitignored exceptions in `AGENTS.override.md`.
- **Raise the cap only when needed:** Increase `project_doc_max_bytes` in `~/.codex/config.toml` or move long reference manuals into linked docs.

## Six compact AGENTS.md templates (personal, stack & override).

Every starter below stays well under 1 KiB so you keep 95%+ of Codex's 32 KiB budget open for nested package docs:

### 1. Personal Global (~/.codex/AGENTS.md)

```markdown
## How to communicate with me

- Lead with the result, diff, or recommendation; put derivation after.
- Read existing files completely before editing; never fabricate test results.
- Push back when an assumption in my prompt conflicts with the codebase.
- Follow through on authorized edits; ask before destructive git actions or adding dependencies.
```

### 2. TypeScript & Next.js Repo (AGENTS.md)

```markdown
# AGENTS.md — TypeScript & Next.js

## Build & Verification
- Match existing lockfile package manager (npm / pnpm).
- Run `npm run typecheck && npm test` after final edits.

## Conventions
- Prefer strict TypeScript types; avoid `any` assertions and silent catches.
- Keep Server Components default; mark Client Components only at leaf interactive boundaries.
- Summarize changed file paths, root cause, and observed test results only.
```

[Download TypeScript / Next.js AGENTS.md](https://agent-tune.com/resources/agents/agents-md-typescript-nextjs.md)

### 3. Python & Data Pipeline Repo (AGENTS.md)

```markdown
# AGENTS.md — Python & Data Pipelines

## Environment & Checks
- Use project virtual environment (`.venv/bin/python` or `uv run`).
- Run `pytest` and `ruff check` before reporting completion.

## Engineering Rules
- Handle missing or malformed records explicitly rather than silent drops.
- Never hardcode credentials, tokens, or personal host paths; read from environment variables.
```

[Download Python AGENTS.md](https://agent-tune.com/resources/agents/agents-md-python-data.md)

### 4. Monorepo Safe Workspace (AGENTS.md)

```markdown
# AGENTS.md — Monorepo Shared Workspace

- Check `git status` before and after edits; touch only the requested package directory.
- Do not modify root lockfiles, CI workflows, or shared harnesses unless authorized.
- Run package-local build and tests after your final edit and report exact counts.
```

[Download Monorepo AGENTS.md](https://agent-tune.com/resources/agents/agents-md-monorepo-safe.md)

### 5. Autonomous PR Reviewer (AGENTS.md)

```markdown
# AGENTS.md — PR Review Priority

1. Security flaws, auth bypasses, injection vectors, and leaked secrets.
2. Correctness bugs, race conditions, null boundaries, and broken contracts.
3. Missing test assertions or untested error paths.
- List blocking defects first with file + line reference. Skip cosmetic nitpicks and praise.
```

[Download PR Reviewer AGENTS.md](https://agent-tune.com/resources/agents/agents-md-pr-reviewer.md)

### 6. Per-Directory Override (AGENTS.override.md)

```markdown
# AGENTS.override.md

- For files under this directory ONLY: skip full Docker rebuilds during tight iteration; run `npm test -- --filter=unit` before handoff.
```

Want to generate synced files across Codex, Claude Code, Cursor, and Copilot at once? Use the [Coding Rules Builder](https://agent-tune.com/tools/claude-md-generator) or compare all tools in our [7-Agent Rules File Matrix](https://agent-tune.com/guides/ai-coding-agent-rules-files-matrix).

## Fine print: personality = "none" in config.toml.

As documented in our [GPT-6 Astra guide](https://agent-tune.com/guides/astra-personality) and the [GPT Sol model profile](https://agent-tune.com/models/gpt-sol), Codex 0.155.x retired the older Friendly/Pragmatic picker. Setting `personality = "none"` in `~/.codex/config.toml` strips the built-in personality block from the system prompt (which on Astra also drops default technical-writing rules). Leaving `config.toml` at its default and putting 6–8 clear lines in `~/.codex/AGENTS.md` is safer and easier to audit.

## Questions people ask.

### What is the maximum file size for AGENTS.md in OpenAI Codex?

By default, OpenAI Codex reads up to 32 KiB (32,768 bytes) combined across all AGENTS.md and AGENTS.override.md files in the directory chain, controlled by project_doc_max_bytes in ~/.codex/config.toml.

### What is the difference between AGENTS.md and AGENTS.override.md?

In any directory where AGENTS.override.md is present, Codex loads AGENTS.override.md instead of the sibling AGENTS.md in that same folder. Files in parent or child directories still merge normally.

### Which wins when ~/.codex/AGENTS.md and the repo's AGENTS.md conflict?

The repository's AGENTS.md (and any subdirectory file closer to your current working directory) is appended later in the prompt and overrides conflicting rules from ~/.codex/AGENTS.md.

### Can I share one AGENTS.md across Codex, Cursor, Windsurf, and Copilot?

Yes—many coding agents now read root AGENTS.md natively, or you can export synchronized AGENTS.md, CLAUDE.md, and .cursor/rules/*.mdc files from the Coding Rules Builder.

### Why didn't Codex pick up my edits to AGENTS.md?

Codex builds its instruction chain once when a session starts. Start a new Codex session after editing ~/.codex/AGENTS.md or your repository's AGENTS.md.

## What changed.

- December 3, 2026 Consolidated 6 copy-paste and downloadable AGENTS.md templates by stack alongside the 32 KiB limit and AGENTS.override.md merge guide.

- November 5, 2026 First published with the 32 KiB project_doc_max_bytes merge order and AGENTS.override.md precedence table.

## Sources.

- [ChatGPT & Codex Docs: AGENTS.md configuration](https://learn.chatgpt.com/docs/agent-configuration/agents-md)

- [ChatGPT Docs: Personalize ChatGPT (Work and Codex)](https://learn.chatgpt.com/docs/personalize)

- [AgentTune: How to give GPT-6 Astra a personality](https://agent-tune.com/guides/astra-personality)

- [AgentTune: GPT Sol model personality profile](https://agent-tune.com/models/gpt-sol)

## Keep going.

- [Generator: Interactive CLAUDE.md & AGENTS.md Coding Rules Builder](https://agent-tune.com/tools/claude-md-generator)
- [Coding Quiz: Coding Agent Style Quiz (build AGENTS.md in 2 min)](https://agent-tune.com/tests/coding-agent-style)
- [Guide: All 7 coding agent rules files compared (CLAUDE.md, Cursor, Copilot)](https://agent-tune.com/guides/ai-coding-agent-rules-files-matrix)
- [Guide: How to give GPT-6 Astra a personality](https://agent-tune.com/guides/astra-personality)
- [Model profile: GPT Astra — 6 checkpoints across the Personality Atlas](https://agent-tune.com/models/gpt-astra)
- [Model profile: GPT Sol — 4 checkpoints & tuning notes](https://agent-tune.com/models/gpt-sol)
- [Guide: AI custom instructions character limits & templates (2026)](https://agent-tune.com/guides/ai-custom-instructions-character-limits)
