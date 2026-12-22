# CLAUDE.md vs. AGENTS.md vs. Cursor .mdc, Copilot, Windsurf & Cline.

> Answer: Use AGENTS.md for rules most coding agents read. Claude Code needs an @AGENTS.md import if it has a CLAUDE.md, and Gemini CLI needs a setting or a GEMINI.md. Add CLAUDE.md, .cursor/rules/*.mdc, .github/copilot-instructions.md, GEMINI.md, .devin/rules/*.md or .clinerules/ only for behavior that one tool needs.

Source: https://agent-tune.com/guides/ai-coding-agent-rules-files-matrix
Reference · Coding Agent Rules

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 21, 2026

## Rules file cheat sheet across 7 coding agents.

| You use | Put shared rules in | Add only if needed |
| --- | --- | --- |
| Codex CLI | AGENTS.md | AGENTS.override.md |
| Claude Code | AGENTS.md (read directly from v2.1.277 if you have no CLAUDE.md or CLAUDE.local.md; otherwise add `@AGENTS.md` to CLAUDE.md) | CLAUDE.md for Claude-only notes |
| Cursor | AGENTS.md | .cursor/rules/*.mdc for file-scoped rules |
| GitHub Copilot | AGENTS.md | .github/copilot-instructions.md |
| Gemini CLI | AGENTS.md, after you add `"AGENTS.md"` to `context.fileName` in `~/.gemini/settings.json` (otherwise GEMINI.md) | GEMINI.md |

| Coding agent | Repo file(s) | Personal global file | Key notes |
| --- | --- | --- | --- |
| [Claude Code](https://agent-tune.com/guides/claude-code-personality) | `CLAUDE.md`, `CLAUDE.local.md`, `.claude/rules/*.md` | `~/.claude/CLAUDE.md` & `~/.claude/output-styles/` | Supports `@path` imports and nested folder loading |
| [OpenAI Codex CLI](https://agent-tune.com/guides/codex-agents-md-guide) | `AGENTS.md`, `AGENTS.override.md` | `~/.codex/AGENTS.md` | 32 KiB combined cap (`project_doc_max_bytes`) |
| Cursor | `.cursor/rules/*.mdc` (legacy `.cursorrules`) | Customize → Rules (User Rules) | YAML `alwaysApply`, `globs`, `description` |
| GitHub Copilot | `.github/copilot-instructions.md` & `.github/instructions/*.instructions.md` | VS Code / IDE user settings | Plain Markdown; optional `applyTo` globs. Also reads AGENTS.md (the nearest one wins), or one CLAUDE.md or GEMINI.md at the repo root |
| [Gemini CLI / Code Assist](https://agent-tune.com/guides/gemini-personality) | `GEMINI.md` (root & subfolders) | `~/.gemini/GEMINI.md` | Plain Markdown loaded hierarchically. Reads AGENTS.md only if `context.fileName` lists it |
| Windsurf (now Devin Desktop) | `.devin/rules/*.md`, plus AGENTS.md. Older `.windsurf/rules/*.md` and `.windsurfrules` files are still imported | `~/.devin/rules/*.md` or `.devin/global_rules.md` | Front matter `trigger:` is `always_on`, `glob`, `model_decision` or `manual` |
| Cline (VS Code) | `.clinerules/` (or `.cline/rules/`) | Cline Global Rules | Also reads `.windsurfrules` & `.cursorrules` |

Recommended template

[Build your rules file with the CLAUDE.md and AGENTS.md generator →](https://agent-tune.com/tools/claude-md-generator)

## Keep one source of truth without duplicating rules.

Two simple habits stop rules from drifting across tools:

1. **Keep shared repo rules in `AGENTS.md`:** Put build commands, test runners, protected directories, and commit rules in root `AGENTS.md`. Keep `CLAUDE.md` short with an `@AGENTS.md` import plus any Claude-only notes. Claude Code v2.1.277 and later reads `AGENTS.md` on its own only when no `CLAUDE.md` or `CLAUDE.local.md` is in that folder or above, so adding a `CLAUDE.local.md` stops it. Gemini CLI reads `GEMINI.md` by default. To make it read `AGENTS.md` too, set `{"context":{"fileName":["AGENTS.md","GEMINI.md"]}}` in `~/.gemini/settings.json`.
2. **Keep personal tone in global user files:** Never commit your personal brevity or review style to the team repo. Put it in `~/.claude/CLAUDE.md`, `~/.codex/AGENTS.md`, `~/.gemini/GEMINI.md`, Cursor's User Rules (Customize → Rules), or a gitignored `CLAUDE.local.md`.

```markdown
## Personal Engineering Communication Style

- Give root cause, exact file paths, and minimal diff or command first.
- Keep routine prose under 4 sentences unless I ask for a deep walkthrough.
- Never guess test outputs or claim checks passed unless run after the final edit.
- Ask before refactoring unrelated files or changing public APIs.
```

## Cursor .mdc, GitHub Copilot, and GEMINI.md formats.

**Cursor (`.cursor/rules/*.mdc`)** uses YAML frontmatter to control when a rule loads: `alwaysApply: true` (every turn), `globs: ["src/api/**/*.ts"]` with `alwaysApply: false` (matching files only), `description: "..."` (loaded when relevant), or neither (manual `@rule-name`):

```markdown
---
description: Direct engineering communication & verification rules
alwaysApply: true
---

- Show the minimal diff or command first, then a brief note on non-obvious choices.
- Flag breaking changes, edge cases, or missing tests in one sentence before editing.
- Ask only when ambiguity changes a public interface or data model.
```

**GitHub Copilot** reads `.github/copilot-instructions.md` (and `applyTo` globs under `.github/instructions/*.instructions.md`). **Gemini CLI** reads `~/.gemini/GEMINI.md` and repo `GEMINI.md` in plain Markdown:

```markdown
## Communication & review style

- Lead with the proposed fix or root cause before background context.
- Prefer small, targeted diffs over unrelated refactors.
- State assumptions clearly when test coverage or types are incomplete.
```

## Windsurf, Cline & interactive rules builder.

Split Windsurf (now Devin Desktop) rules under `.devin/rules/*.md` and Cline workflows under `.clinerules/*.md`, or generate ready-to-paste files for Devin Desktop, Cline, Cursor or portable AGENTS.md (which Codex and most other agents read) here:

Loading interactive coding-agent rules builder…

```markdown
# Cline Plan & Act Rules
- Plan Mode first: list exact files to edit and the test command before switching to Act Mode.
- Run tests after the final edit and report exact pass/fail lines.
- State blocking bugs first; skip filler intros.
```

## What to leave out (and the 32 KiB cap).

- **Secrets:** Never put API keys, tokens, or passwords in rules files.
- **Formatter rules:** Let Prettier, Ruff, or ESLint handle formatting so you save context for real architecture rules.
- **Novel-length docs:** Codex stops reading `AGENTS.md` once the chain hits `project_doc_max_bytes` (32 KiB default). Keep root files under 150 lines and move path rules into glob files.
- **Vague personas:** Skip role-play fluff; use concrete checks like "state assumptions before editing."

Check your rules for conflicts in the [Instruction Checker](https://agent-tune.com/tools/instruction-checker).

## Questions people ask

### Did .cursor/rules/*.mdc replace .cursorrules in Cursor?

Cursor's rules docs describe modular .cursor/rules/*.mdc files with YAML frontmatter (description, globs, and alwaysApply), so you can split always-on rules from folder-specific ones. A plain .md file in that folder is ignored. .cursorrules is the older single-file format.

### Does Cursor read AGENTS.md or only .cursor/rules?

Cursor uses .cursor/rules/*.mdc natively and also reads AGENTS.md, including nested ones. Making AGENTS.md your main shared repo file and keeping .mdc files for Cursor-only globs prevents drift.

### Should personal tone rules be committed into repo AGENTS.md or CLAUDE.md?

No. Keep committed repo files focused on build commands, tests, and architecture. Put personal style in ~/.claude/CLAUDE.md, ~/.codex/AGENTS.md, ~/.gemini/GEMINI.md, Cursor User Rules, or a gitignored CLAUDE.local.md.

### What happens if AGENTS.md exceeds 32 KiB in Codex CLI?

Codex stops loading additional AGENTS.md files once combined bytes pass project_doc_max_bytes (32 KiB default). Trim root files or raise the limit in ~/.codex/config.toml.

## What changed

- December 21, 2026 Corrected the Gemini CLI row (it reads GEMINI.md unless you set context.fileName). Claude Code now reads AGENTS.md directly in v2.1.277 and later. Cursor user rules are under Customize → Rules. Windsurf rules now live in .devin/rules (Devin Desktop). Copilot also reads CLAUDE.md and GEMINI.md.

- December 3, 2026 Consolidated Cursor .cursor/rules/*.mdc modes, GitHub Copilot, and GEMINI.md snippets into the 7-agent matrix.

- November 16, 2026 First published with side-by-side matrix covering CLAUDE.md, AGENTS.md, .cursorrules/.mdc, copilot-instructions.md, and GEMINI.md.

## Sources

- [GitHub Docs: Adding repository custom instructions for GitHub Copilot](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/add-custom-instructions/add-repository-instructions)

- [Claude Code Docs: Output styles & CLAUDE.md](https://code.claude.com/docs/en/output-styles)

- [Claude Code Docs: Memory and AGENTS.md](https://code.claude.com/docs/en/memory)

- [Gemini CLI Docs: GEMINI.md context files](https://geminicli.com/docs/cli/gemini-md)

- [Cursor Docs: Rules](https://docs.grok.com/build/agents-window/rules)

- [Devin Docs: Windsurf rules and memories](https://docs.devin.ai/desktop/cascade/memories)

- [ChatGPT & Codex Docs: AGENTS.md configuration](https://learn.chatgpt.com/docs/agent-configuration/agents-md)

## Keep going

- [Generator: CLAUDE.md & Coding Rules Generator (Devin Desktop, Cline, Cursor, AGENTS.md)](https://agent-tune.com/tools/claude-md-generator)
- [Claude Code: CLAUDE.md examples & /output-style setup](https://agent-tune.com/guides/claude-code-personality)
- [Codex CLI: OpenAI Codex AGENTS.md guide: 32 KiB limit & templates](https://agent-tune.com/guides/codex-agents-md-guide)

## Try it yourself

- [**Check Cursor rules and AGENTS.md** See which files the terminal finds in a sample project.](https://agent-tune.com/guides/cursor-rules-vs-agents-md-test)
