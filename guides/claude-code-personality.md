Source: https://agent-tune.com/guides/claude-code-personality
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Guide · Claude Code

# How to change Claude Code's personality.

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 3, 2026 · [Markdown (.md)](https://agent-tune.com/guides/claude-code-personality.md) · [SKILL.md](https://agent-tune.com/SKILL.md)

**Quick answer:** Save a Markdown file to ~/.claude/output-styles/ with name, description, and keep-coding-instructions: true in the YAML frontmatter, followed by your communication rules. Restart Claude Code and activate it with /output-style or /config. Keep ./CLAUDE.md focused on repository commands and conventions.

## The twenty-second setup.

Install a ready-made output style into `~/.claude/output-styles/` and select it:

```markdown
tuning_dir=$(mktemp -d ./agenttune.XXXXXX) &&\
  curl --fail --show-error --location https://agent-tune.com/output-styles/agenttune-mbti-intj.md \
  --output "$tuning_dir/style.md" &&\
  mkdir -p ~/.claude/output-styles &&\
  (set -C; cat "$tuning_dir/style.md" > ~/.claude/output-styles/agenttune-mbti-intj.md)
```

- Restart Claude Code (custom style files load at startup).
- Run `/output-style` and select **AgentTune INTJ** (or set **Output style** under `/config`).
- Test on a real coding task to verify the new reporting style.

All 43 MIT-licensed style downloads are listed [below](https://agent-tune.com/guides/claude-code-personality#43-style-pack) (and every file sets `keep-coding-instructions: true` automatically).

## Four places to put instructions (and what each one owns).

| Surface | What it does | Loads | Use it for |
| --- | --- | --- | --- |
| Output style | Updates system-level instructions Claude Code works from | Every turn | Communication style & tone (your personality file) |
| CLAUDE.md | Injected as context after the system prompt | Every session | Repo build commands, test runners, and architecture |
| `--append-system-prompt` | Appends text to the system prompt at launch | That launch | One-off scripts or quick experiments |
| `--agent` | Replaces the session system prompt with a subagent body | That session | Dedicated specialist roles |

Because an output style stays in the system prompt across turns, it holds up far better in long sessions than tone notes buried inside a repo `CLAUDE.md`.

## Writing a custom output style (and the flag you must not forget).

Claude Code ships five built-in styles (**Default**, **Proactive**, **Concise**, **Explanatory**, **Learning**) and loads custom Markdown files from `~/.claude/output-styles/` (global) or `.claude/output-styles/` (per repo).

**Always include `keep-coding-instructions: true`:** Custom output styles default to `false`, which strips Claude Code’s built-in software-engineering rules so people can repurpose the CLI for non-coding tasks. Keep the personality layer separate from engineering rules so "be decisive" never gets read as "skip the tests":

```markdown
---
name: Straight answers
description: Conclusion first, no hedging, one recommendation.
keep-coding-instructions: true
---

These rules change how you talk, not how you engineer:

- Lead with the answer or recommendation. Reasoning comes after.
- Drop hedges like "I think" and "it depends". If you don't know, say so in one line.
- Give one recommendation, not a menu, unless asked for options.
- Push back when I am wrong, and say why.
- Skip openers, prompt recaps, and closing offers.
```

You can also pin a style per repo via `"outputStyle": "AgentTune INTJ"` in `.claude/settings.local.json`.

## CLAUDE.md: right for the repo, wrong for your personality (+ 3 examples).

Claude Code concatenates managed policy, `~/.claude/CLAUDE.md`, repo `./CLAUDE.md` (or `./.claude/CLAUDE.md`), and gitignored `./CLAUDE.local.md`. Keep personal tone out of the shared repo file (use `/output-style` or `~/.claude/CLAUDE.md` instead), and keep `./CLAUDE.md` under ~200 lines focused on commands and invariants:

### 1. Minimal starter (10 lines)

```markdown
# CLAUDE.md

## Commands
- Build: `npm run build`
- Test: `npm test` (single file: `npm test -- path/to/file.test.ts`)
- Lint: `npm run lint`; run before declaring any task done

## Style
- TypeScript strict mode. No `any`.
- Read a neighboring file in `src/` before inventing a new pattern.
```

### 2. Test-discipline guardrail

```markdown
# CLAUDE.md

## Tests are the contract
- Run `npm test` after every final edit. Never report complete with failing tests.
- Never modify a test assertion just to make it pass; report broken tests first.
- Flag flaky tests instead of looping retries until green.
```

### 3. Monorepo root + dual-tool @AGENTS.md bridge

```markdown
# CLAUDE.md
@AGENTS.md

## Package pointers (detailed CLAUDE.md lives in each package)
- `apps/web` — frontend
- `apps/api` — backend API
- Keep shared types in `packages/types`; changes across packages need a changeset.
```

Generate a custom `CLAUDE.md` with our [free CLAUDE.md Generator](https://agent-tune.com/tools/claude-md-generator), inspect loaded files inside Claude Code via `/context`, or compare all 7 coding agents in our [CLAUDE.md vs. AGENTS.md matrix](https://agent-tune.com/guides/ai-coding-agent-rules-files-matrix).

## One-off CLI flags and --agent.

- **Quick trial without saving a file:** `claude --append-system-prompt-file ~/.claude/output-styles/agenttune-mbti-intj.md` appends rules to the system prompt for a single launch (works in interactive and non-interactive mode).
- **Avoid `--system-prompt` for tone:** It replaces the entire default system prompt, and changes on `--resume` only take effect in a new conversation or after compaction.
- **`claude --agent <name>`:** Runs the session as a custom subagent whose body replaces the system prompt (`CLAUDE.md` still loads). Teams can also bundle shared styles in a plugin's `output-styles/` folder.

## Download all 43 MIT-licensed Claude Code output styles.

Every file below includes `keep-coding-instructions: true` and is ready to drop into `~/.claude/output-styles/`. Browse plain-English previews in the [Tuning Library](https://agent-tune.com/library/), take our [5-minute MBTI test](https://agent-tune.com/tests/mbti), or fetch the [output-styles JSON catalog](https://agent-tune.com/output-styles/index.json):

- **MBTI (16):** [INTJ](https://agent-tune.com/output-styles/agenttune-mbti-intj.md) · [INTP](https://agent-tune.com/output-styles/agenttune-mbti-intp.md) · [INFJ](https://agent-tune.com/output-styles/agenttune-mbti-infj.md) · [INFP](https://agent-tune.com/output-styles/agenttune-mbti-infp.md) · [ISTJ](https://agent-tune.com/output-styles/agenttune-mbti-istj.md) · [ISTP](https://agent-tune.com/output-styles/agenttune-mbti-istp.md) · [ISFJ](https://agent-tune.com/output-styles/agenttune-mbti-isfj.md) · [ISFP](https://agent-tune.com/output-styles/agenttune-mbti-isfp.md) · [ENTJ](https://agent-tune.com/output-styles/agenttune-mbti-entj.md) · [ENTP](https://agent-tune.com/output-styles/agenttune-mbti-entp.md) · [ENFJ](https://agent-tune.com/output-styles/agenttune-mbti-enfj.md) · [ENFP](https://agent-tune.com/output-styles/agenttune-mbti-enfp.md) · [ESTJ](https://agent-tune.com/output-styles/agenttune-mbti-estj.md) · [ESTP](https://agent-tune.com/output-styles/agenttune-mbti-estp.md) · [ESFJ](https://agent-tune.com/output-styles/agenttune-mbti-esfj.md) · [ESFP](https://agent-tune.com/output-styles/agenttune-mbti-esfp.md)
- **Enneagram (9):** [Type 1](https://agent-tune.com/output-styles/agenttune-enneagram-1-reformer.md) · [Type 2](https://agent-tune.com/output-styles/agenttune-enneagram-2-helper.md) · [Type 3](https://agent-tune.com/output-styles/agenttune-enneagram-3-achiever.md) · [Type 4](https://agent-tune.com/output-styles/agenttune-enneagram-4-individualist.md) · [Type 5](https://agent-tune.com/output-styles/agenttune-enneagram-5-investigator.md) · [Type 6](https://agent-tune.com/output-styles/agenttune-enneagram-6-loyalist.md) · [Type 7](https://agent-tune.com/output-styles/agenttune-enneagram-7-enthusiast.md) · [Type 8](https://agent-tune.com/output-styles/agenttune-enneagram-8-challenger.md) · [Type 9](https://agent-tune.com/output-styles/agenttune-enneagram-9-peacemaker.md)
- **DISC (4):** [DISC D](https://agent-tune.com/output-styles/agenttune-disc-d-dominance.md) · [DISC I](https://agent-tune.com/output-styles/agenttune-disc-i-influence.md) · [DISC S](https://agent-tune.com/output-styles/agenttune-disc-s-steadiness.md) · [DISC C](https://agent-tune.com/output-styles/agenttune-disc-c-conscientiousness.md)
- **Attachment (4):** [Secure](https://agent-tune.com/output-styles/agenttune-attachment-secure.md) · [Anxious](https://agent-tune.com/output-styles/agenttune-attachment-anxious.md) · [Avoidant](https://agent-tune.com/output-styles/agenttune-attachment-avoidant.md) · [Disorganized](https://agent-tune.com/output-styles/agenttune-attachment-disorganized.md)
- **Big Five (10):** [High O](https://agent-tune.com/output-styles/agenttune-ocean-openness-high.md) · [Low O](https://agent-tune.com/output-styles/agenttune-ocean-openness-low.md) · [High C](https://agent-tune.com/output-styles/agenttune-ocean-conscientiousness-high.md) · [Low C](https://agent-tune.com/output-styles/agenttune-ocean-conscientiousness-low.md) · [High E](https://agent-tune.com/output-styles/agenttune-ocean-extraversion-high.md) · [Low E](https://agent-tune.com/output-styles/agenttune-ocean-extraversion-low.md) · [High A](https://agent-tune.com/output-styles/agenttune-ocean-agreeableness-high.md) · [Low A](https://agent-tune.com/output-styles/agenttune-ocean-agreeableness-low.md) · [High N](https://agent-tune.com/output-styles/agenttune-ocean-neuroticism-high.md) · [Low N](https://agent-tune.com/output-styles/agenttune-ocean-neuroticism-low.md)

## Questions people ask.

### Does Claude Code have a personality setting?

Yes—output styles. Claude Code ships five built-in styles (Default, Proactive, Concise, Explanatory, Learning), and you can add custom Markdown files in ~/.claude/output-styles/ and switch via /output-style or /config.

### What is the difference between an output style and CLAUDE.md?

An output style updates the system-level instructions sent on every turn. CLAUDE.md arrives as context after the system prompt. Use an output style for personal tone, and CLAUDE.md for shared project commands and architecture.

### Why did my custom output style make Claude Code worse at coding?

Custom styles drop Claude Code's built-in software-engineering rules unless the YAML frontmatter sets keep-coding-instructions: true (the default is false). Add that line and restart Claude Code.

### Is /output-style deprecated?

It was briefly deprecated in March 2026 and restored in Claude Code 2.1.269 (September 2026). On older builds, set the style under /config or via the outputStyle key in settings.json.

### Do output styles apply to subagents?

Output styles apply to the main conversation and its forks; subagents use their own file body as their system prompt.

### Where do custom output styles live?

In ~/.claude/output-styles/ for all projects, or .claude/output-styles/ inside one repo (the nearest file wins). Restart Claude Code after adding or editing a style.

## What changed.

- December 3, 2026 Removed self-link and redundant library duplicates, moved annotated CLAUDE.md examples above the 43-file download pack, and streamlined section flow.

- September 19, 2026 First published with the 43-style pack checked against Claude Code 2.1.278.

## Sources.

- [Claude Code docs: Output styles](https://code.claude.com/docs/en/output-styles)

- [Claude Code docs: Memory and CLAUDE.md](https://code.claude.com/docs/en/memory)

- [Claude Code docs: CLI reference](https://code.claude.com/docs/en/cli-reference)

- [Claude Code docs: Subagents](https://code.claude.com/docs/en/sub-agents)

- [Claude Code changelog](https://code.claude.com/docs/en/changelog)

## Keep going.

- [Tool: Free CLAUDE.md & Coding Rules Generator](https://agent-tune.com/tools/claude-md-generator)
- [Coding Quiz: Coding Agent Style Quiz (build CLAUDE.md in 2 min)](https://agent-tune.com/tests/coding-agent-style)
- [Benchmark Quiz: AI Slop & Sycophancy Benchmark Challenge](https://agent-tune.com/tests/ai-slop-sycophancy-challenge)
- [Guide: How to change Claude's personality (web & mobile)](https://agent-tune.com/guides/claude-personality)
- [Matrix: CLAUDE.md vs AGENTS.md vs Cursor .mdc & Copilot](https://agent-tune.com/guides/ai-coding-agent-rules-files-matrix)
- [Model profile: Claude Opus — 5 checkpoints & tuning](https://agent-tune.com/models/claude-opus)
- [Model profile: Claude Fable — 3 checkpoints & tuning](https://agent-tune.com/models/claude-fable)
- [Model profile: Claude Sonnet — baseline & tuning](https://agent-tune.com/models/claude-sonnet)
- [Model profile: Claude Haiku — baseline & tuning](https://agent-tune.com/models/claude-haiku)
