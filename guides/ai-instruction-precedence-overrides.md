# Why AI ignores custom instructions

> Answer: Across ChatGPT, Claude, OpenAI Codex, and Meta Muse, narrower scope beats broader scope: current chat prompt > Project/Skill/repo file > global account preferences and Saved Memory. ChatGPT Projects override global Custom Instructions inside that Project, and nested Codex AGENTS.md files override ~/.codex/AGENTS.md. Claude Code loads all your CLAUDE.md files together. If two conflict, Claude may follow either one.

Source: https://agent-tune.com/guides/ai-instruction-precedence-overrides
Reference · Precedence & Scope

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 29, 2026

## Which layer wins on each platform.

| Platform | Broadest (loses conflicts) | Workspace layer | Closest (wins conflicts) |
| --- | --- | --- | --- |
| ChatGPT | Saved Memory & global Custom Instructions | Project Instructions (overrides global inside that Project) | Current chat prompt |
| OpenAI Codex | Personal `~/.codex/AGENTS.md` | Repo root `AGENTS.md` | Subfolder `AGENTS.md` closest to cwd, then prompt |
| Claude | Account Instructions | Project Instructions & active Skills | Current chat prompt |
| Meta Muse | `Identity.md` & `Memory.md` | Rules in `Soul.md` | Current chat turn |

Claude Code loads all your `CLAUDE.md` files together. If two conflict, Claude may follow either one.

Next step

[Instruction Checker (catch conflicting rules) →](https://agent-tune.com/tools/instruction-checker)

## Five reasons rules get ignored (and how to fix them).

| Cause | What you see | Quick fix |
| --- | --- | --- |
| 1. Conflicting rules | Model flips between short and long replies | Check for clashes in the [Instruction Checker](https://agent-tune.com/tools/instruction-checker) |
| 2. Preset clash | ChatGPT ignores "dry, no intros" | Set Base style and tone back to Default |
| 3. Workspace override | Works in normal chats, fails in a Project or repo | Check Project rules, Skills, or nested `AGENTS.override.md` |
| 4. Stale memory | Old tone notes or stacks keep coming back | Clean out ChatGPT Memory, Claude Memory, or `Memory.md` |
| 5. Silent truncation | Top rules stick; bottom rules vanish | Stay under caps (ChatGPT varies by plan, Codex 32 KiB; [limits →](https://agent-tune.com/guides/ai-custom-instructions-character-limits)) |

## See a clash and fix it

These five saved lines include a clash, a repeat and two rigid rules.

```markdown
Always be concise.
Explain every detail of every decision.
Use plain language.
Use plain language.
Never mention uncertainty.
```

We ran them through the [Instruction Checker](https://agent-tune.com/tools/instruction-checker) on December 22, 2026. It opens with this same example, so you can repeat it.

| Where | What the checker says |
| --- | --- |
| Line 1 | “Always” is an absolute rule. Check whether it needs an exception. |
| Line 4 | It repeats line 3. |
| Line 5 | It is absolute, and it may hide useful uncertainty. |
| Whole text | It asks for both brevity and full detail. Each needs a clear scope. |

**One way to fix it**

```markdown
Keep routine replies under 120 words.
For a design or money decision, explain the main tradeoffs.
Use plain language.
If you are unsure, say so in one line.
```

Now each rule says when it applies, so the short rule no longer cancels the detailed one. The checker looks for fixed patterns. It will not catch every contradiction.

## How overrides work in ChatGPT, Codex & Claude.

- **ChatGPT Projects override global rules:** Keep everyday tone in global Custom Instructions, and put specialist roles in a Project. OpenAI publishes no character limit for Project instructions. Keep Base style on **Default** so sliders don't fight your instructions.
- **OpenAI Codex loads home → repo → subfolder:** Files loaded later win conflicts, and `AGENTS.override.md` replaces its sibling `AGENTS.md` ([Codex guide →](https://agent-tune.com/guides/codex-agents-md-guide)).
- **Claude merges your account Instructions with Projects & Skills:** Add one clear priority line at the top so global brevity never blocks a detailed Project report:

```markdown
## Communication preferences

Use these rules as my default for tone and structure. My current task and project instructions take priority.

- Lead with the direct answer or recommendation.
- Use plain prose by default; switch to tables or lists when helpful.
- Skip filler intros and generic closing offers.
- Flag flawed assumptions or missing constraints before starting.
```

## Moving instructions cleanly between AI apps.

1. **Separate facts from habits:** Copy saved memories from ChatGPT, Claude, or Muse (`Memory.md`), and trim outdated projects or old tool versions first.
2. **Reuse one short habit block (≤1,200 chars):** Paste the same 6–8 clear bullets into your new app's settings box.
3. **Test in a fresh chat:** Try one real decision prompt and one flawed premise in the [Instruction A/B Test Bench](https://agent-tune.com/tools/instruction-test-bench) instead of just saying "hi."

## Questions people ask

### Do ChatGPT Project Instructions override global Custom Instructions?

Yes. Project Instructions override conflicting global Custom Instructions inside that workspace.

### How do I stop global brevity rules from breaking detailed project reports?

Add one line at the top of your global preferences: 'Use these preferences as my default; my current task and project instructions take priority when they need a different format or length.'

### In OpenAI Codex, does ~/.codex/AGENTS.md override the repo's AGENTS.md?

No. Codex reads ~/.codex/AGENTS.md first and the repository files afterward, so repo and subfolder rules win conflicts.

### Why is ChatGPT ignoring my rule to be concise?

Check three places: whether you are inside a Project with its own rules, whether Base style or Characteristic sliders clash with your instructions, and whether Saved Memory holds stale tone notes.

## What changed

- December 29, 2026 Corrected how Claude Code handles conflicting CLAUDE.md files: no file is sure to win.

- December 22, 2026 Added a worked example: five saved rules, what the Instruction Checker reports and one way to fix them.

- December 21, 2026 Renamed Claude's Personal preferences box to Instructions and updated its menu path.

- December 3, 2026 Moved troubleshooting table up, updated Claude Settings → Profile path, and streamlined migration steps.

- November 5, 2026 First published with cross-platform override rules for ChatGPT, Codex, Claude, Claude Code, and Meta Muse.

## Sources

- [OpenAI help on Custom Instructions and plan limits](https://help.openai.com/en/articles/8096356-chatgpt-custom-instructions)

- [OpenAI Help Center: Projects in ChatGPT](https://help.openai.com/en/articles/10169521-projects-in-chatgpt)

- [ChatGPT & Codex Docs: AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md)

- [Anthropic Help Center: Use Claude's personalization features](https://support.claude.com/en/articles/10185728-use-claude-s-personalization-features)

- [Claude Code docs: Memory and CLAUDE.md](https://code.claude.com/docs/en/memory)

## Keep going

- [Tool: Instruction Checker (catch conflicting rules)](https://agent-tune.com/tools/instruction-checker)
- [Reference: AI custom instructions character limits & templates (2026)](https://agent-tune.com/guides/ai-custom-instructions-character-limits)
- [Guide: OpenAI Codex AGENTS.md guide: 32 KiB limit & templates](https://agent-tune.com/guides/codex-agents-md-guide)
