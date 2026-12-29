# Claude Styles moved to Skills

> Answer: Use Instructions for rules you want in every chat (tone, length). Use a Skill or Project Instructions for one kind of task, such as a memo or changelog. In Claude Code, keep using ~/.claude/output-styles/ with /output-style.

Source: https://agent-tune.com/guides/claude-styles-to-skills-migration
Guide · Claude Migration

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 29, 2026

## Where did Claude Styles go?

They became Skills. Your own styles were moved for you, but **switched off**.

- **Find them:** open [your Claude skills](https://claude.ai/customize/skills) (**Customize → Skills**, if your sidebar has Customize) and turn on the ones you want.
- **Use one in a chat:** type `/`, then the style’s name with `-style` on the end. “Concise Pirate” becomes `/concise-pirate-style`.
- **Concise, Explanatory or Formal missing?** Those built-in styles were removed. [Paste your rule into Instructions](https://agent-tune.com/guides/claude-styles-to-skills-migration#step-1-personal-preferences) instead. Learning became a skill you can add.
- **Your own style missing?** Write its rules again in Instructions or a new skill.

Source: Anthropic’s help article “Styles are moving to skills”. It has since been taken down, so this links to [an archived copy](https://web.archive.org/web/20260710101210/https://support.claude.com/en/articles/10181068-styles-are-moving-to-skills).

Recommended first move

[Paste the Instructions rules →](https://agent-tune.com/guides/claude-styles-to-skills-migration#step-1-personal-preferences)

## Where each old Claude Style belongs now

| Your old Style did this | Move it to | Step |
| --- | --- | --- |
| Always-on tone or brevity | Settings → Your Claude → Instructions | [Step 1](https://agent-tune.com/guides/claude-styles-to-skills-migration#step-1-personal-preferences) |
| A format for one deliverable (memo, changelog, newsletter) | A Claude Skill or Project Instructions | [Step 2](https://agent-tune.com/guides/claude-styles-to-skills-migration#step-2-claude-skill) |
| Coding-session voice in the terminal | ~/.claude/output-styles/ with /output-style | [Step 3](https://agent-tune.com/guides/claude-styles-to-skills-migration#step-3-claude-code-output-style) |

The old Styles menu mixed two different jobs: always-on habits like "skip filler" and task formats like "weekly changelog." Splitting them stops you from flipping a dropdown between chats:

| What you had in Styles | Where to move it | Why it works better |
| --- | --- | --- |
| Everyday tone, brevity & pushback | Settings → Your Claude → Instructions | Runs automatically in every new chat |
| Repeatable document formats or brand voice | Claude Skills (`SKILL.md`) | Loads only when the task needs that format |
| Client or repo rules | Claude Project Instructions | Scoped to one workspace with uploaded files |
| Terminal CLI style | Claude Code `~/.claude/output-styles/` | Applies to every reply in the session |

## Step 1: Move always-on tone rules to Instructions

If you used the old Concise or Formal Style just to stop over-explaining, paste these rules once into **Settings → Your Claude → Instructions** (older layout: Settings → Account → Instructions for Claude):

```markdown
## How to communicate with me

- Lead with the direct answer or conclusion in the first sentence.
- Match length to complexity; keep routine replies under 150 words.
- Use clear prose by default; switch to lists or tables when comparing options.
- Skip conversational padding, flattery, and generic closing offers.
- Challenge flawed assumptions before executing the request.
```

See more starters in our [Claude personality guide](https://agent-tune.com/guides/claude-personality).

## Step 2: Turn task-specific writing voices into a Skill

If your old Style formatted a specific deliverable—like an RFC or newsletter—move it into a **Skill** so it doesn't bleed into ordinary chats:

```markdown
---
name: technical-memo-voice
description: Use when drafting architecture memos, postmortems, or engineering proposals.
---

# Technical Memo Voice

1. Open with a three-line Status / Decision / Impact summary.
2. Write in plain, active prose without marketing fluff.
3. Name the rejected alternative and constraint in every trade-off.
4. Keep paragraphs under four sentences.
```

## Step 3: Keep using /output-style in Claude Code

In the terminal, **Claude Code** keeps `/output-style` backed by files in `~/.claude/output-styles/`. Always set `keep-coding-instructions: true` in YAML frontmatter ([Claude Code guide →](https://agent-tune.com/guides/claude-code-personality)).

## Questions people ask

### What happened to Claude Styles?

Anthropic turned Styles into Skills. Your custom styles were migrated switched off. The built-in Concise, Explanatory and Formal styles were removed.

### How do I replace the old Concise preset in Claude?

Open Settings → Your Claude → Instructions and add: 'Lead with the direct answer in the first sentence. Keep routine replies under 150 words in plain prose without filler or closing offers.'

### Should I put my writing voice in a Claude Skill or Instructions?

Put everyday tone in Instructions, and put deliverable-specific formats (memos, newsletters, support replies) in a Skill or Project.

### Are output styles in Claude Code also changing?

No. Claude Code still supports ~/.claude/output-styles/*.md selected via /output-style.

## What changed

- December 29, 2026 Put “Where did Claude Styles go?” first. Anthropic has taken down its help article on the move, so the source is now an archived copy. Removed a line that said keep-coding-instructions keeps coding rules on every model.

- December 3, 2026 Updated Claude Settings → Profile path and streamlined migration steps.

- November 5, 2026 First published covering migration from Styles to Personal Preferences, Skills, and Projects.

## Sources

- [Anthropic Help Center: Use Claude’s personalization features](https://support.claude.com/en/articles/10185728-use-claude-s-personalization-features)

- [Anthropic Help Center: Styles are moving to skills (archived July 10, 2026)](https://web.archive.org/web/20260710101210/https://support.claude.com/en/articles/10181068-styles-are-moving-to-skills)

- [Anthropic Help Center: Use skills in Claude](https://support.claude.com/en/articles/12512180-use-skills-in-claude)

- [Claude Code Docs: Output styles](https://code.claude.com/docs/en/output-styles)

- [AgentTune: How to Change Claude's Personality](https://agent-tune.com/guides/claude-personality)

## Keep going

- [Guide: How to change Claude's personality (7 copy-paste prompts)](https://agent-tune.com/guides/claude-personality)
- [Directness: How to make Claude more direct & less verbose](https://agent-tune.com/guides/make-claude-more-direct)
- [Claude Code: Claude Code personality: CLAUDE.md and /output-style](https://agent-tune.com/guides/claude-code-personality)
