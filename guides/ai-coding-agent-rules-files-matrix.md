Source: https://agent-tune.com/guides/ai-coding-agent-rules-files-matrix
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Reference · Coding Agent Rules

# CLAUDE.md vs. AGENTS.md vs. Cursor .mdc, Copilot, Windsurf & Cline.

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 3, 2026 · [Markdown (.md)](https://agent-tune.com/guides/ai-coding-agent-rules-files-matrix.md) · [SKILL.md](https://agent-tune.com/SKILL.md)

**Quick answer:** Use AGENTS.md as your shared repo rules file across tools (Codex CLI caps combined AGENTS.md files at 32 KiB; Cursor, Cline, and Copilot read it too). Add tool-specific files only where needed—CLAUDE.md for Claude Code, .cursor/rules/*.mdc with alwaysApply/globs frontmatter for Cursor, .github/copilot-instructions.md for Copilot, GEMINI.md for Gemini CLI, .windsurf/rules/*.md for Windsurf, and .clinerules/ for Cline.

## Complete repository rules matrix across 7 coding agents.

| Coding agent | Primary repo file(s) | User / global scope | Size & frontmatter notes | Details |
| --- | --- | --- | --- | --- |
| Claude Code | `CLAUDE.md`, `CLAUDE.local.md`, `.claude/rules/*.md` | `~/.claude/CLAUDE.md` & `~/.claude/output-styles/` | Modular `@path` imports; nested dir load | [CLAUDE.md guide →](https://agent-tune.com/guides/claude-code-personality) |
| OpenAI Codex CLI | `AGENTS.md`, `AGENTS.override.md` | `~/.codex/AGENTS.md` | 32 KiB combined cap (`project_doc_max_bytes`) | [AGENTS.md guide →](https://agent-tune.com/guides/codex-agents-md-guide) |
| Cursor | `.cursor/rules/*.mdc` (legacy `.cursorrules`) | Cursor Settings → Rules for AI | YAML `alwaysApply`, `globs`, `description` | [Cursor .mdc syntax ↓](https://agent-tune.com/guides/ai-coding-agent-rules-files-matrix#cursor-copilot-gemini-formats) |
| GitHub Copilot | `.github/copilot-instructions.md` & `.github/instructions/*.instructions.md` | VS Code / IDE user instructions | Plain Markdown; optional `applyTo` globs | [Copilot snippet ↓](https://agent-tune.com/guides/ai-coding-agent-rules-files-matrix#cursor-copilot-gemini-formats) |
| Gemini CLI / Code Assist | `GEMINI.md` (root & subdirs) | `~/.gemini/GEMINI.md` | Plain Markdown; hierarchical load | [Gemini guide →](https://agent-tune.com/guides/gemini-personality) |
| Windsurf (Cascade) | `.windsurf/rules/*.md` (legacy `.windsurfrules`) | Windsurf Global Rules | Modular always-on & glob Markdown rules | [Windsurf & Cline ↓](https://agent-tune.com/guides/ai-coding-agent-rules-files-matrix#windsurf-cline-templates-builder) |
| Cline (VS Code) | `.clinerules/` (or `.cline/rules/`) | Cline Global Rules | Auto-reads legacy `.windsurfrules` & `.cursorrules` | [Cline workflow ↓](https://agent-tune.com/guides/ai-coding-agent-rules-files-matrix#windsurf-cline-templates-builder) |

## How to keep one single source of truth across tools without drift.

Two simple habits keep multi-agent repos clean:

- **Keep shared repo rules in `AGENTS.md`:** Put build commands, test runners, protected directories, and commit rules in root `AGENTS.md`. Keep `CLAUDE.md` short with an `@AGENTS.md` import plus any Claude-only notes.
- **Keep personal tone in user-global files:** Never commit personal verbosity or tone preferences to the team repo. Put personal communication style in `~/.claude/CLAUDE.md`, `~/.codex/AGENTS.md`, `~/.gemini/GEMINI.md`, Cursor's Rules for AI, or a gitignored `CLAUDE.local.md`.

Portable starter block for personal global coding-agent files (~360 chars):

```markdown
## Personal Engineering Communication Style

- Give root cause, exact file paths, and minimal diff or command first.
- Keep prose under 4 sentences unless I ask for architectural walkthroughs.
- Never extrapolate test outputs or claim checks passed unless executed after the final edit.
- Ask before refactoring unrelated files or changing public APIs.
```

## Cursor .mdc attachment modes, GitHub Copilot, and GEMINI.md.

### Cursor: .cursor/rules/*.mdc (replaces legacy .cursorrules)

| Rule mode | YAML frontmatter | When loaded | Best used for |
| --- | --- | --- | --- |
| Always | `alwaysApply: true` | Every Agent & Chat turn | Core test commands, diff boundaries & tone |
| Auto Attached | `globs: ["src/api/**/*.ts"]`, `alwaysApply: false` | Matching file in context | API schemas, SQL migrations, UI conventions |
| Agent Requested | `description: "..."`, `alwaysApply: false` | Agent pulls when relevant | Release checklists, deployment steps |
| Manual | No `globs`, `alwaysApply: false` | Invoked via `@rule-name` | Occasional migrations or strict audit passes |

```markdown
---
description: Direct engineering communication & verification rules
alwaysApply: true
---

- Show the minimal diff or command first, followed by a brief note on non-obvious choices.
- Flag breaking changes, edge cases, or missing tests in one sentence before editing.
- Ask only when ambiguity changes a public interface or data model.
```

### GitHub Copilot (.github/copilot-instructions.md) & GEMINI.md

Copilot reads `.github/copilot-instructions.md` across VS Code, JetBrains, and GitHub.com (and supports path-scoped `applyTo` globs under `.github/instructions/*.instructions.md`). Gemini CLI and Code Assist read `~/.gemini/GEMINI.md` globally plus project `GEMINI.md` in the working tree—both use plain Markdown with no required frontmatter:

```markdown
## Communication & review style

- Lead with the proposed fix or root cause before explaining background context.
- Prefer small, targeted diffs over unrelated refactors.
- State assumptions explicitly when test coverage or types are incomplete.
```

## Windsurf (.windsurf/rules), Cline (.clinerules) & interactive rules builder.

Split Cascade rules under `.windsurf/rules/*.md` and Cline Plan/Act gates under `.clinerules/*.md` (Cline also auto-reads legacy `.windsurfrules` and `.cursorrules`), or generate a ready-to-paste file for any of the 7 agents below:

Loading interactive coding-agent rules builder…

### Cline Plan & Act Workflow (.clinerules/workflow.md)

```markdown
# Cline Plan & Act Rules
- Plan Mode first: list exact files to edit and the verification command before switching to Act Mode.
- Verification gate: run tests after the final edit and report exact pass/fail lines.
- State blocking bugs first; skip filler intros.
```

## What to leave out of coding-agent rules files (and the 32 KiB cap).

- **Secrets & credentials:** Never put API keys, tokens, or connection strings in instruction files.
- **Rules a linter already enforces:** If Prettier, Ruff, or ESLint handles formatting automatically, delete the prose duplicate so the agent preserves context budget for architectural constraints.
- **Novel-length docs:** OpenAI Codex CLI stops reading `AGENTS.md` once the combined chain hits `project_doc_max_bytes` (32 KiB default). Keep root files under 100–250 lines and move path-specific rules into glob files (`.cursor/rules/*.mdc`, `.claude/rules/*.md`, `.windsurf/rules/*.md`).
- **Role-play costumes:** Vague persona adjectives fade fast; checkable rules like &ldquo;state assumptions before editing files&rdquo; hold up across long agent loops.

Need a fuller project starter? Try our [CLAUDE.md & Coding Rules Generator](https://agent-tune.com/tools/claude-md-generator) or test your rules for contradictions in the [Instruction Checker](https://agent-tune.com/tools/instruction-checker).

## Questions people ask.

### Did .cursor/rules/*.mdc replace .cursorrules in Cursor?

Yes. Cursor uses modular .cursor/rules/*.mdc files with YAML frontmatter (description, globs, and alwaysApply: true/false) so teams can separate always-on rules from path-scoped globs.

### Does Cursor read AGENTS.md or only .cursor/rules?

Cursor natively uses .cursor/rules/*.mdc alongside AGENTS.md compatibility in newer agent workflows. Keeping AGENTS.md canonical and keeping Cursor .mdc files focused on glob-scoped rules prevents drift.

### Should personal tone rules be committed into repo AGENTS.md or CLAUDE.md?

No. Keep repo-committed AGENTS.md and CLAUDE.md focused on build commands, test runners, security constraints, and architecture. Save personal tone in ~/.claude/CLAUDE.md, ~/.codex/AGENTS.md, ~/.gemini/GEMINI.md, Cursor Rules for AI, or a gitignored CLAUDE.local.md.

### What happens if AGENTS.md exceeds 32 KiB in Codex CLI?

Codex CLI stops loading additional AGENTS.md bytes past project_doc_max_bytes (32 KiB default), which silently truncates nested directory rules unless you trim the files or raise the limit in ~/.codex/config.toml.

## What changed.

- December 3, 2026 Consolidated Cursor .cursor/rules/*.mdc frontmatter modes, GitHub Copilot .github/copilot-instructions.md, and GEMINI.md snippets into the 7-agent matrix.

- November 16, 2026 First published with side-by-side matrix covering CLAUDE.md, AGENTS.md, .cursorrules/.mdc, copilot-instructions.md, and GEMINI.md.

## Sources.

- [GitHub Docs: Adding repository custom instructions for GitHub Copilot](https://docs.github.com/en/copilot/customizing-copilot/adding-repository-custom-instructions-for-github-copilot)

- [Claude Code Docs: Output styles & CLAUDE.md](https://code.claude.com/docs/en/output-styles)

- [ChatGPT & Codex Docs: AGENTS.md configuration](https://learn.chatgpt.com/docs/agent-configuration/agents-md)

## Keep going.

- [Generator: CLAUDE.md & Coding Rules Generator (all 7 agents)](https://agent-tune.com/tools/claude-md-generator)
- [Coding Quiz: Coding Agent Style Quiz (CLAUDE.md / AGENTS.md / Cursor)](https://agent-tune.com/tests/coding-agent-style)
- [Claude Code: CLAUDE.md examples & /output-style setup](https://agent-tune.com/guides/claude-code-personality)
- [Codex CLI: OpenAI Codex AGENTS.md guide: 32 KiB limit & templates](https://agent-tune.com/guides/codex-agents-md-guide)
- [Model profile: Claude Opus — coding & IDE baseline](https://agent-tune.com/models/claude-opus)
- [Model profile: GPT Astra — Codex & execution baseline](https://agent-tune.com/models/gpt-astra)
- [Model profile: Qwen Coder — open-weight coding profile](https://agent-tune.com/models/qwen-coder)
