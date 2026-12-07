Source: https://agent-tune.com/guides/ai-instruction-precedence-overrides
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Reference · Precedence & Scope

# Why AI ignores custom instructions: precedence, overrides & conflict fixes.

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 3, 2026 · [Markdown (.md)](https://agent-tune.com/guides/ai-instruction-precedence-overrides.md) · [SKILL.md](https://agent-tune.com/SKILL.md)

**Quick answer:** Across ChatGPT, Claude, OpenAI Codex, Claude Code, and Meta Muse, specific scope beats broad scope: current chat prompt > Project/Skill/repo file > global account preferences and Saved Memory. In ChatGPT Projects, Project Instructions override global Custom Instructions inside that workspace; in Codex, nested AGENTS.md files override repo root AGENTS.md and ~/.codex/AGENTS.md.

## Precedence hierarchy across major AI platforms.

| Platform | Lowest priority (broadest) | Middle priority (workspace) | Highest priority (wins conflicts) |
| --- | --- | --- | --- |
| ChatGPT (web, desktop, mobile) | Saved Memory & global Custom Instructions | Project Instructions (overrides global Custom Instructions inside that Project) | Current conversation prompt |
| OpenAI Codex (Astra & Sol) | Personal `~/.codex/AGENTS.md` | Repo root `AGENTS.md` / `AGENTS.override.md` | Subdirectory `AGENTS.md` closest to cwd, then task prompt |
| Claude (web, desktop, mobile) | Settings → Profile → Personal preferences | Claude Project Instructions & invoked Skills | Current conversation prompt |
| Claude Code (CLI) | User `~/.claude/CLAUDE.md` & `/output-style` | Repository `CLAUDE.md` | Subdirectory `CLAUDE.md` & current CLI command |
| Meta Muse | `Identity.md` & background facts in `Memory.md` | Communication rules in `Soul.md` | Explicit instructions in the current chat turn |

## Five reasons your AI ignores custom instructions (and fast fixes).

| Failure mode | Symptom | Fast fix |
| --- | --- | --- |
| 1. Internal contradiction | Model swings between 1-line stubs and long essays | Run your rules through the [Instruction Checker](https://agent-tune.com/tools/instruction-checker) to cut clashing lines |
| 2. Hidden preset clash | ChatGPT ignores "dry, no intros" rules | Leave Base style and tone on Default instead of Friendly/Enthusiastic |
| 3. Precedence shadowing | Works globally, ignored in a Project or subfolder | Inspect Project instructions, Claude Skills, or nested `AGENTS.override.md` |
| 4. Stale Saved Memory | Old stacks, projects, or tone notes resurface | Audit Personalization → Memory, Claude Settings → Memory, or Muse `Memory.md` |
| 5. Silent truncation | Top rules hold; bottom rules silently drop | Stay under caps (ChatGPT 1,500 chars; Codex 32 KiB combined; [full limits table →](https://agent-tune.com/guides/ai-custom-instructions-character-limits)) |

## How overrides behave on ChatGPT, Codex & Claude.

- **ChatGPT Projects override global Custom Instructions:** Use global Custom Instructions for universal habits, and put specialist roles (code review, writing voice) inside a Project (up to 8,000 chars). Leave **Base style** on Default so preset sliders don't fight your Box 2 text.
- **OpenAI Codex stacks outermost → innermost:** Codex loads `~/.codex/AGENTS.md` first, then repo root `AGENTS.md`, then nested folders down to your current directory—later files win conflicts, and `AGENTS.override.md` replaces its sibling `AGENTS.md` ([Codex AGENTS.md guide →](https://agent-tune.com/guides/codex-agents-md-guide)).
- **Claude merges Personal Preferences with Projects & Skills:** Because both layers load together, include one explicit priority sentence at the top of your global preferences so brevity rules never block a detailed Project report or Skill:

```markdown
## Communication preferences

Use these preferences for tone, pacing, and structure. My current task, project instructions, and explicit corrections take precedence.

- Lead with the direct answer or recommendation.
- Use plain prose by default; switch to tables or lists when the task or project calls for them.
- Skip filler intros and generic closing offers.
- Point out flawed assumptions or missing constraints before executing a plan.
```

## Migrating memory & custom instructions cleanly between AI apps.

Switching between ChatGPT, Claude, Gemini, or Meta Muse works best when you separate **facts** from **behavior rules** before importing:

- **Export & prune facts first:** Copy saved memories from ChatGPT (Manage memories), Claude (Settings → Memory), or Muse (`Memory.md`), then strip finished sprints, personal identifiers, and outdated tool versions.
- **Keep behavior rules portable (≤1,200 chars):** Paste the same 6–8 checkable communication bullets into your destination's global instructions box (ChatGPT Box 2, Claude Personal preferences, Gemini Instructions, or Muse `Soul.md`).
- **Verify in a fresh thread:** Test with one real decision prompt and one false premise in the [Instruction A/B Test Bench](https://agent-tune.com/tools/instruction-test-bench) rather than greeting the model with "hi."

## Questions people ask.

### Do ChatGPT Project Instructions override global Custom Instructions?

Yes. Instructions added to a ChatGPT Project apply inside that workspace and override conflicting account-wide Custom Instructions.

### How do I stop global brevity rules from breaking detailed project reports?

Add one override line at the top of your account preferences: 'Use these preferences as the default for tone and pacing; my current task and project instructions take precedence when they request a different format or length.'

### In OpenAI Codex, does ~/.codex/AGENTS.md override the repository's AGENTS.md?

No. Codex loads ~/.codex/AGENTS.md first and the repository's AGENTS.md after it, so the repo file (and any nested subdirectory AGENTS.md closer to your working directory) wins conflicts.

### Why is ChatGPT ignoring my custom instructions to be concise?

Check three things: (1) whether you are inside a Project whose Project Instructions override global rules, (2) whether Settings → Personalization has Base style presets or Characteristics sliders clashing with your written rules, and (3) whether stale Saved Memories specify an older style.

## What changed.

- December 3, 2026 Moved 5-cause troubleshooting table up, updated Claude Settings → Profile path, and added cross-platform memory & custom instruction migration steps.

- November 5, 2026 First published with cross-platform override rules for ChatGPT, Codex, Claude, Claude Code, and Meta Muse.

## Sources.

- [OpenAI Help Center: Projects in ChatGPT](https://help.openai.com/en/articles/10169521-projects-in-chatgpt)

- [ChatGPT & Codex Docs: AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md)

- [Anthropic Help Center: Understanding Claude's personalization features](https://support.claude.com/en/articles/10185728-understanding-claude-s-personalization-features)

## Keep going.

- [Tool: Instruction Checker (catch conflicting rules)](https://agent-tune.com/tools/instruction-checker)
- [Reference: AI custom instructions character limits & templates (2026)](https://agent-tune.com/guides/ai-custom-instructions-character-limits)
- [Guide: OpenAI Codex AGENTS.md guide: 32 KiB limit & templates](https://agent-tune.com/guides/codex-agents-md-guide)
- [Guide: How to change Claude's personality: settings & prompts](https://agent-tune.com/guides/claude-personality)
- [Guide: Claude Styles to Skills migration guide](https://agent-tune.com/guides/claude-styles-to-skills-migration)
- [Guide: Meta Muse Memory.md, privacy & safe reset](https://agent-tune.com/guides/muse-memory-md-privacy-reset)
