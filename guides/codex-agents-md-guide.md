# Set up AGENTS.md in Codex

> Answer: Back up your existing file. Add this short section and save.

Source: https://agent-tune.com/guides/codex-agents-md-guide
[Guides](https://agent-tune.com/guides/) / Codex

## Start with one testable rule

Paste into: AGENTS.md in your repository root

```markdown
## Project checks
Before changing a dependency, explain why the project needs it and ask for approval.
After an edit, report which checks ran and which you skipped.
```

Ask in the new session

```markdown
Without editing anything, what must you do before adding a dependency here? Which file says so?
```

Look for the approval step and the correct file path. If either is missing, check the folder, overrides and combined size below.

Put a short AGENTS.md in your repository root to give Codex project instructions. Open a new session in the project and check what it picked up.

[Which file wins?](https://agent-tune.com/guides/codex-agents-md-guide#agents-md-discovery-merge-order) · [Count UTF-8 bytes](https://agent-tune.com/guides/ai-custom-instructions-character-limits#check-your-text) · [Check for duplicate rules](https://agent-tune.com/tools/instruction-checker)

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · December 29, 2026 · [Codex docs ↗](https://learn.chatgpt.com/docs/agent-configuration/agents-md)

## How Codex discovers and merges AGENTS.md files.

Codex reads this chain once at session startup:

| Order | File path | Role |
| --- | --- | --- |
| 1 (First) | `~/.codex/AGENTS.override.md` or `~/.codex/AGENTS.md` | Personal defaults across all repos (also via desktop Settings → Personalization) |
| 2 | `<repo-root>/AGENTS.override.md` or `<repo-root>/AGENTS.md` | Shared team build, test, and architecture rules |
| 3 (Last) | Subfolders down to `<cwd>/AGENTS.md` | Package rules—loaded last, so they win conflicts |

When both `AGENTS.override.md` and `AGENTS.md` sit in the same folder, Codex reads only `AGENTS.override.md`.

Next step

[Interactive CLAUDE.md & AGENTS.md Coding Rules Builder →](https://agent-tune.com/tools/claude-md-generator)

## The 32 KiB cap and how to avoid truncation.

Codex caps all discovered instruction files combined at **32 KiB (32,768 bytes)** via `project_doc_max_bytes` in `~/.codex/config.toml`. Once total size hits 32 KiB, deeper files stop loading.

- **Keep `~/.codex/AGENTS.md` under 2 KiB:** 6–10 crisp lines for personal tone leave about 94% of the budget for repo and package rules.
- **Separate personal from team rules:** Put tone in `~/.codex/AGENTS.md`, build/test steps in repo `AGENTS.md`, and local exceptions in `AGENTS.override.md`.
- **Raise the cap only if needed:** Bump `project_doc_max_bytes` in `~/.codex/config.toml` or link out to reference docs.

## Six compact AGENTS.md templates.

Each template stays under 1 KiB:

### 1. Personal Global (~/.codex/AGENTS.md)

```markdown
## How to communicate with me

- Lead with the result, diff, or recommendation; put reasoning after.
- Read files completely before editing; never guess test outputs.
- Push back when an assumption conflicts with the codebase.
- Follow through on authorized edits; ask before destructive git actions or new dependencies.
```

### 2. TypeScript & Next.js (Download .md)

```markdown
# AGENTS.md — TypeScript & Next.js
- Match the existing package manager (npm / pnpm).
- Run `npm run typecheck && npm test` after final edits.
- Use strict TypeScript (no `any`); keep Server Components default and mark Client Components only at interactive leaves.
- Report changed paths, root cause, and exact test results only.
```

### 3. Python & Data (Download .md)

```markdown
# AGENTS.md — Python & Data
- Use the project virtualenv (`.venv/bin/python` or `uv run`).
- Run `pytest` and `ruff check` before finishing.
- Handle missing or malformed records explicitly; never hardcode credentials or host paths.
```

### 4. Monorepo Safe Workspace (Download .md)

```markdown
# AGENTS.md — Monorepo
- Check `git status` before and after edits; touch only the requested package.
- Do not change root lockfiles, CI, or shared harnesses unless asked.
- Run package-local build and tests after final edits and report exact counts.
```

### 5. PR Reviewer (Download .md)

```markdown
# AGENTS.md — PR Review
1. Security flaws, auth bypasses, and leaked secrets.
2. Correctness bugs, race conditions, and broken contracts.
3. Missing test assertions or unhandled error paths.
- List blocking bugs first with file + line; skip praise and nitpicks.
```

### 6. Per-Directory Override (AGENTS.override.md)

```markdown
# AGENTS.override.md
- Under this directory only: skip full Docker rebuilds while iterating; run `npm test -- --filter=unit` before handoff.
```

Export synced files for Codex, Claude Code, Cursor, and Copilot in our [Coding Rules Builder](https://agent-tune.com/tools/claude-md-generator) or see the [7-Agent Rules Matrix](https://agent-tune.com/guides/ai-coding-agent-rules-files-matrix).

## Watch out for personality = "none" in config.toml.

Codex 0.156.0 retired the Friendly/Pragmatic selector ([Astra guide](https://agent-tune.com/guides/astra-personality) · [GPT Sol profile](https://agent-tune.com/models/gpt-sol)). Setting `personality = "none"` in `~/.codex/config.toml` also strips Astra's built-in technical-writing rules. Leaving `config.toml` at default and using 6–8 clear lines in `~/.codex/AGENTS.md` is safer.

## Questions people ask

### What is the max size for AGENTS.md in OpenAI Codex?

Codex reads up to 32 KiB (32,768 bytes) combined across all AGENTS.md and AGENTS.override.md files, controlled by project_doc_max_bytes in ~/.codex/config.toml.

### What is the difference between AGENTS.md and AGENTS.override.md?

When AGENTS.override.md exists in a folder, Codex loads it instead of the sibling AGENTS.md in that folder.

### Which wins when ~/.codex/AGENTS.md and the repo's AGENTS.md conflict?

The repo's AGENTS.md (and any subfolder file closer to your working directory) loads later and wins conflicts.

### Why didn't Codex pick up my edits to AGENTS.md?

Codex loads AGENTS.md once at session startup—start a fresh session after editing.

## What changed

- December 29, 2026 Corrected the Codex version that retired the Friendly and Pragmatic selector.

- December 22, 2026 Linked the Instruction Checker, which flags duplicate and absolute rules in an AGENTS.md.

- December 3, 2026 Streamlined 6 stack templates alongside the 32 KiB cap and AGENTS.override.md guide.

- November 5, 2026 First published with the 32 KiB merge order and AGENTS.override.md precedence table.

## Sources

- [ChatGPT & Codex Docs: AGENTS.md configuration](https://learn.chatgpt.com/docs/agent-configuration/agents-md)

- [ChatGPT Docs: Personalize ChatGPT (Work and Codex)](https://learn.chatgpt.com/docs/personalize)

- [AgentTune: How to give GPT-6.2 Astra a personality](https://agent-tune.com/guides/astra-personality)

- [AgentTune: GPT Sol model personality profile](https://agent-tune.com/models/gpt-sol)

- [openai/codex: release notes for 0.156.0](https://github.com/openai/codex/releases/tag/rust-v0.156.0)

## Keep going

- [Generator: Interactive CLAUDE.md & AGENTS.md Coding Rules Builder](https://agent-tune.com/tools/claude-md-generator)
- [Guide: All 7 coding agent rules files compared (CLAUDE.md, Cursor, Copilot)](https://agent-tune.com/guides/ai-coding-agent-rules-files-matrix)
- [Guide: How to give GPT-6.2 Astra a personality](https://agent-tune.com/guides/astra-personality)

## Try it yourself

- [**Check Cursor rules and AGENTS.md** See which files the terminal finds in a sample project.](https://agent-tune.com/guides/cursor-rules-vs-agents-md-test)
