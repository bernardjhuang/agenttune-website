# Your project CLAUDE.md, ready to commit

> Answer: Add your stack and commands, choose three habits, and copy a short `CLAUDE.md` for Claude Code. The same text works as `AGENTS.md`.
> MCP: No MCP tool builds this project starter. `build_preferences` writes personal reply preferences, not project test, diff or dependency rules. For a role-specific file use `get_role {slug, format:"claude-md"}`. Server: https://agent-tune.com/mcp

Source: https://agent-tune.com/tools/claude-md-generator
Free tool · CLAUDE.md & AGENTS.md generator

Runs in your browser. [CLAUDE.md & output styles guide](https://agent-tune.com/guides/claude-code-personality) · [Personal tone rules](https://agent-tune.com/tools/custom-instructions-generator)

## Your project

An example project is filled in; replace it with yours. Clear the example

- **Stack** (your text): example "TypeScript, Node 22, Vitest"

- **Build command** (your text): example "npm run build"

- **Test command** (your text): example "npm test"

- **Repo layout (one folder per line)** (your text): example "src/ - application code tests/ - unit tests docs/ - written guides"

- **Testing style** (choose one): Write/update tests before implementation | Regression tests for bugs | Targeted tests for risky changes (default: Write/update tests before implementation)

- **Diff scope** (choose one): Minimal diffs | Current file only unless asked | Adjacent cleanup allowed (default: Minimal diffs)

- **Dependencies** (choose one): Ask before adding packages | Prefer native APIs/existing utilities | Common packages allowed with rationale (default: Ask before adding packages)

Add a “Generated with agent-tune.com” line

## Your CLAUDE.md

Paste into: **CLAUDE.md in your repo root**

Save it as `CLAUDE.md` at the repo root, or merge it into the file you already have. Keep your own build and test commands. Use `~/.claude/CLAUDE.md` for personal rules.

**Default output** (first option of each setting; the page rewrites it as you choose):

```markdown
# Agent Instructions

You are working in a repository configured for Claude Code. Follow the requested scope and output format, alongside these project rules.

## Rules
- Write or update tests before implementation for bugs and non-trivial features. Verify the failing test before changing production code.
- Make the smallest correct change. Do not rewrite unrelated code, rename broadly, or reformat files unless asked.
- Do not add npm, pip, brew, or system dependencies without asking first.
- Inspect enough context to avoid guessing. Ask about gaps that materially change the result.
- For long tasks, share brief updates at meaningful checkpoints.
- Never claim tests passed unless you actually ran them.
- End with files changed, commands run, and remaining risks.
```

No published limit. Aim for well under 200 lines.

Copy CLAUDE.md

Save CLAUDE.md

Next: [check for conflicts](https://agent-tune.com/tools/instruction-checker) · [convert to AGENTS.md or another app](https://agent-tune.com/tools/instruction-converter)

## What CLAUDE.md does.

Claude Code reads `CLAUDE.md` at the start of every session. Use it for project facts: how to run tests, code conventions, and files to leave alone. The three controls above cover the habits that cause the most daily friction: when to run tests, how many files a diff can touch, and whether the agent can install new packages.

Keep it short—under 200 lines works best. Claude Code loads `CLAUDE.md` as context rather than a hard guardrail, so short, specific rules beat long essays.

## Keep project rules separate from personal tone.

Project rules belong in `CLAUDE.md`. How Claude Code talks to you—like leading with the answer, skipping preamble, or pushing back on weak ideas—belongs in your personal `~/.claude/CLAUDE.md` or a Claude Code **output style** so you don't force your personal tone onto teammates.

See [how to change Claude Code's personality](https://agent-tune.com/guides/claude-code-personality) for all 43 ready-to-save output styles, check baseline traits in our [Claude Opus](https://agent-tune.com/models/claude-opus) and [Claude Fable](https://agent-tune.com/models/claude-fable) profiles (or [all 25 model profiles](https://agent-tune.com/models/) and the [Personality Atlas](https://agent-tune.com/research/ai-personality-rankings)), or compare all coding agents in our [CLAUDE.md vs AGENTS.md vs .cursorrules matrix](https://agent-tune.com/guides/ai-coding-agent-rules-files-matrix).

## The fine print: how Claude Code loads and merges files.

Claude Code checks four locations and combines what it finds:

- **Organization policy file** (if set by your team admin).

- `~/.claude/CLAUDE.md` — your personal defaults across every repo.

- `./CLAUDE.md` or `./.claude/CLAUDE.md` — shared project rules committed to Git.

- `./CLAUDE.local.md` — your personal rules for this repo only (gitignored).

Run `/memory` in Claude Code to edit active files, or `/context` to inspect what loaded. You can also pull in other files with `@path`.

## How it works & common questions.

### What belongs in CLAUDE.md vs. personal settings?

Put shared repository facts—build commands, test runners, code conventions, and diff-scope rules—in ./CLAUDE.md. Keep personal tone and response-format preferences in ~/.claude/CLAUDE.md or an output style so teammates are not forced into your style.

### How long should a CLAUDE.md file be?

Keep project CLAUDE.md files concise—well under 200 lines works best. Claude Code loads CLAUDE.md into session context, and shorter, concrete rules achieve higher compliance than long prose essays.

### Does this generator upload my repository setup?

No. Everything runs locally inside your browser tab with no API calls, accounts, or server storage.

## Try it yourself

- [**Check Cursor rules and AGENTS.md** See which files the terminal finds in a sample project.](https://agent-tune.com/guides/cursor-rules-vs-agents-md-test)
