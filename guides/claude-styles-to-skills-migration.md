Source: https://agent-tune.com/guides/claude-styles-to-skills-migration
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Guide · Claude Migration

# Claude Styles are moving to Skills: how to migrate.

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 3, 2026 · [Markdown (.md)](https://agent-tune.com/guides/claude-styles-to-skills-migration.md) · [SKILL.md](https://agent-tune.com/SKILL.md)

**Quick answer:** Move everyday tone and brevity rules into Settings → Profile → Personal preferences. Move task-specific writing formats (memos, changelogs, newsletters) into Claude Skills or Project Instructions. In Claude Code, keep using ~/.claude/output-styles/ with /output-style.

## Where each old Claude Style belongs now.

People used the old Styles dropdown for two very different jobs: permanent habits like “never use filler intros” and task-specific formats like “write in our weekly changelog template.” Splitting them stops you from toggling a preset on and off between threads:

| What you kept in the old Style | Where to move it now | Why it works better |
| --- | --- | --- |
| Everyday tone, brevity, directness, and pushback | Settings → Profile → Personal preferences | Applies automatically in every chat without picking from a dropdown |
| Repeatable document formats, rubrics, or brand voice | Claude Skills (`SKILL.md`) | Loads only when the task calls for that format, keeping ordinary chats clean |
| Client-specific or codebase-specific rules | Claude Project Instructions | Scoped to one workspace alongside uploaded files |
| Terminal CLI communication style | Claude Code `~/.claude/output-styles/` | Preserves engineering rules via `keep-coding-instructions: true` |

## Step 1: Move always-on tone rules to Personal Preferences.

If you used the old Concise or Formal Style just to stop Claude from over-explaining, paste those rules once into **Settings → Profile → Personal preferences**:

```markdown
## How to communicate with me

- Lead with the direct answer or conclusion in the first sentence.
- Match response length to the complexity of the question; keep routine replies under 150 words.
- Default to clear prose paragraphs. Use bullet lists or tables only when comparing options.
- Skip conversational padding, flattery, and generic closing offers.
- Challenge flawed assumptions in my prompt before executing the request.
```

Want more ready-made blocks? See our [Claude personality & 7 copy-paste prompts guide](https://agent-tune.com/guides/claude-personality).

## Step 2: Turn task-specific writing voices into a Skill.

If your old Style described a specific deliverable—like an executive memo, support reply, or technical RFC—turn it into a **Skill** so Claude doesn’t format your debugging answers like a boardroom memo. Include three short parts: when to trigger, structure/rules, and a brief example:

```markdown
---
name: technical-memo-voice
description: Use when drafting architecture memos, postmortems, or engineering proposals.
---

# Technical Memo Voice

1. Open with a three-line Status / Decision / Impact summary.
2. Write in plain, active-voice prose. Avoid marketing adjectives and vague qualifiers.
3. Every trade-off section must name the rejected alternative and the concrete metric or constraint that ruled it out.
4. Keep paragraphs under four sentences.
```

## Step 3: Keep using /output-style in Claude Code.

While web Claude Styles moved to Personal Preferences and Skills, **Claude Code** in the terminal keeps its own `/output-style` command backed by Markdown files in `~/.claude/output-styles/`. Always set `keep-coding-instructions: true` in YAML frontmatter ([Claude Code personality guide →](https://agent-tune.com/guides/claude-code-personality)).

## Questions people ask.

### Why did Anthropic retire the old Styles menu in Claude?

Anthropic replaced per-chat Styles with Personal Preferences (account-wide tone defaults) and Skills (repeatable task formats and rubrics), so you don't have to toggle a preset on and off between threads.

### How do I replace the old Concise preset in Claude?

Open Settings → Profile → Personal preferences and add: 'Lead with the direct answer in the first sentence. Keep routine replies under 150 words in plain prose without filler intros or closing offers.'

### Should I put my writing voice in a Claude Skill or Personal Preferences?

Put universal habits (how Claude talks to you in every chat) in Personal Preferences. Put deliverable-specific voices (memos, newsletters, support replies) in a Skill or dedicated Project.

### Are output styles in Claude Code also changing?

No. Claude Code in the terminal continues to support ~/.claude/output-styles/*.md selected with /output-style.

## What changed.

- December 3, 2026 Updated Claude Settings → Profile path, refreshed cross-links, and tightened migration steps.

- November 5, 2026 First published covering how to move rules from the retiring Styles menu into Personal Preferences, Skills, and Projects.

## Sources.

- [Anthropic Help Center: Understanding Claude's personalization features](https://support.claude.com/en/articles/10185728-understanding-claude-s-personalization-features)

- [Claude Code Docs: Output styles](https://code.claude.com/docs/en/output-styles)

- [AgentTune: How to Change Claude's Personality](https://agent-tune.com/guides/claude-personality)

## Keep going.

- [Guide: How to change Claude's personality (7 copy-paste prompts)](https://agent-tune.com/guides/claude-personality)
- [Directness: How to make Claude more direct & less verbose](https://agent-tune.com/guides/make-claude-more-direct)
- [Claude Code: Claude Code personality: CLAUDE.md and /output-style](https://agent-tune.com/guides/claude-code-personality)
- [Precedence: Why AI ignores custom instructions: precedence & overrides](https://agent-tune.com/guides/ai-instruction-precedence-overrides)
