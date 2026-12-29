# How to change Claude Code's personality.

> Answer: Claude Code has four built-in styles besides Default. Type this in a session, or run `/output-style` with no name to see the list.

Source: https://agent-tune.com/guides/claude-code-personality
[Guides](https://agent-tune.com/guides/) / Guide · Claude Code

## Try a built-in style first

Paste into: a Claude Code session

```markdown
/output-style concise
```

| Style | What changes |
| --- | --- |
| Concise | Leads with the result. Drops lead-ins, narration and recaps. |
| Proactive | Starts work right away and makes routine decisions without asking. |
| Explanatory | Adds short Insight notes on why it made a choice. |
| Learning | Adds the same notes and leaves small pieces of code for you to write. |

The new style applies from your next message ([Claude Code docs](https://code.claude.com/docs/en/output-styles)). None of them fit? Save your own below.

Run /output-style concise for shorter replies. For your own wording, save a Markdown file in ~/.claude/output-styles/ with keep-coding-instructions: true, restart Claude Code and pick it with /output-style. Keep ./CLAUDE.md for build and test commands.

[Save your own style](https://agent-tune.com/guides/claude-code-personality#save-an-output-style) · [Which file wins?](https://agent-tune.com/guides/claude-code-personality#four-instruction-layers) · [One-command install](https://agent-tune.com/guides/claude-code-personality#install-a-ready-made-style)

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · December 29, 2026 · [Claude Code docs ↗](https://code.claude.com/docs/en/output-styles)

## Save this output style for Claude Code

Paste into: ~/.claude/output-styles/straight-answers.md (create the folder if it is missing)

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

1. Create **~/.claude/output-styles/straight-answers.md** and paste the block, front matter included. Keep `keep-coding-instructions: true`. It keeps the built-in coding rules on older models and does nothing on newer ones.
2. Restart Claude Code.
3. Activate the style with **/output-style** or **/config**.
4. Keep build and test commands in **./CLAUDE.md**, not in the style.

Test it: ask this, expect that

```markdown
Should we split this repo into two packages?
```

**Expect:** one recommendation in the first line, no "I think" or "it depends", and no closing offer. If the style did not load, restart and run /output-style again.

Next step

[Free CLAUDE.md & Coding Rules Generator →](https://agent-tune.com/tools/claude-md-generator)

## Install a ready-made style in one command.

Install a ready-made style into `~/.claude/output-styles/` and activate it:

Paste into: Your terminal (installs ~/.claude/output-styles/agenttune-mbti-intj.md)

```markdown
tuning_dir=$(mktemp -d) &&\
  curl --fail --show-error --location https://agent-tune.com/output-styles/agenttune-mbti-intj.md \
  --output "$tuning_dir/style.md" &&\
  mkdir -p ~/.claude/output-styles &&\
  (set -C; cat "$tuning_dir/style.md" > ~/.claude/output-styles/agenttune-mbti-intj.md); rm -rf "$tuning_dir"
```

1. Restart Claude Code (styles load at startup).
2. Run `/output-style` and pick **AgentTune INTJ** (or choose it under `/config`).

All 43 MIT-licensed downloads are [below](https://agent-tune.com/guides/claude-code-personality#43-style-pack) and include `keep-coding-instructions: true`.

## Four places to put instructions.

| Surface | How it loads | Best used for |
| --- | --- | --- |
| Output style | System prompt, every turn | Personal communication style & tone |
| CLAUDE.md | Session context after system prompt | Shared build commands, test runners & repo rules |
| `--append-system-prompt` | One CLI launch | Quick trials or scripted runs |
| `--agent` | Replaces session system prompt | Dedicated specialist subagents |

Because an output style stays at the system level, it holds up better in long coding sessions than tone notes buried in `CLAUDE.md`.

## Writing a custom output style (don't forget this flag).

On older models (Haiku 4.5, Sonnet 5, Opus 4.7 and earlier), a custom style drops Claude Code's built-in engineering rules unless you set `keep-coding-instructions: true`. Newer models, including Opus 5.6 and Sonnet 5.6, use a shorter system prompt by default. It has no such section, so the flag does nothing there. Put rules such as "run the tests" in `CLAUDE.md`, and keep the flag in your file:

Paste into: ~/.claude/output-styles/NAME.md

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

You can also pin a style per repo with `"outputStyle": "AgentTune INTJ"` in `.claude/settings.local.json`.

## CLAUDE.md examples for your repo (keep under ~200 lines).

Keep personal tone out of shared `./CLAUDE.md`—focus it on build commands, test contracts, and package pointers. Put rules Claude must follow in `CLAUDE.md`, not in auto memory ([Claude Code changelog](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md), 2.1.348):

### 1. Minimal starter

```markdown
# CLAUDE.md

## Commands
- Build: `npm run build`
- Test: `npm test` (single file: `npm test -- path/to/file.test.ts`)
- Lint: `npm run lint`; run before finishing

## Style
- TypeScript strict mode. No `any`.
- Match patterns in neighboring `src/` files.
```

### 2. Test guardrail

```markdown
# CLAUDE.md

## Tests are the contract
- Run `npm test` after every final edit. Never claim done with failing tests.
- Never edit test assertions just to make them pass; report broken tests first.
```

### 3. Monorepo @AGENTS.md bridge

```markdown
# CLAUDE.md
@AGENTS.md

## Packages
- `apps/web` — frontend
- `apps/api` — backend API
- Keep shared types in `packages/types`.
```

Build a tailored file with our [CLAUDE.md Generator](https://agent-tune.com/tools/claude-md-generator) or compare all coding tools in our [7-agent rules matrix](https://agent-tune.com/guides/ai-coding-agent-rules-files-matrix).

## One-off CLI flags and --agent.

- **Try without installing:** Run `claude --append-system-prompt-file ~/.claude/output-styles/agenttune-mbti-intj.md` for a single session.
- **Skip `--system-prompt` for tone:** It replaces Claude Code's entire default system prompt.
- **`claude --agent <name>`:** Runs the session using a custom subagent body while still loading `CLAUDE.md`.

## Download all 43 MIT-licensed Claude Code output styles.

Drop any file below into `~/.claude/output-styles/`, browse and filter them on the [output styles page](https://agent-tune.com/output-styles/), or fetch the [JSON catalog](https://agent-tune.com/output-styles/index.json):

- **MBTI (16):** [INTJ](https://agent-tune.com/output-styles/agenttune-mbti-intj.md) · [INTP](https://agent-tune.com/output-styles/agenttune-mbti-intp.md) · [INFJ](https://agent-tune.com/output-styles/agenttune-mbti-infj.md) · [INFP](https://agent-tune.com/output-styles/agenttune-mbti-infp.md) · [ISTJ](https://agent-tune.com/output-styles/agenttune-mbti-istj.md) · [ISTP](https://agent-tune.com/output-styles/agenttune-mbti-istp.md) · [ISFJ](https://agent-tune.com/output-styles/agenttune-mbti-isfj.md) · [ISFP](https://agent-tune.com/output-styles/agenttune-mbti-isfp.md) · [ENTJ](https://agent-tune.com/output-styles/agenttune-mbti-entj.md) · [ENTP](https://agent-tune.com/output-styles/agenttune-mbti-entp.md) · [ENFJ](https://agent-tune.com/output-styles/agenttune-mbti-enfj.md) · [ENFP](https://agent-tune.com/output-styles/agenttune-mbti-enfp.md) · [ESTJ](https://agent-tune.com/output-styles/agenttune-mbti-estj.md) · [ESTP](https://agent-tune.com/output-styles/agenttune-mbti-estp.md) · [ESFJ](https://agent-tune.com/output-styles/agenttune-mbti-esfj.md) · [ESFP](https://agent-tune.com/output-styles/agenttune-mbti-esfp.md)
- **Enneagram (9):** [1](https://agent-tune.com/output-styles/agenttune-enneagram-1-reformer.md) · [2](https://agent-tune.com/output-styles/agenttune-enneagram-2-helper.md) · [3](https://agent-tune.com/output-styles/agenttune-enneagram-3-achiever.md) · [4](https://agent-tune.com/output-styles/agenttune-enneagram-4-individualist.md) · [5](https://agent-tune.com/output-styles/agenttune-enneagram-5-investigator.md) · [6](https://agent-tune.com/output-styles/agenttune-enneagram-6-loyalist.md) · [7](https://agent-tune.com/output-styles/agenttune-enneagram-7-enthusiast.md) · [8](https://agent-tune.com/output-styles/agenttune-enneagram-8-challenger.md) · [9](https://agent-tune.com/output-styles/agenttune-enneagram-9-peacemaker.md)
- **DISC (4):** [D](https://agent-tune.com/output-styles/agenttune-disc-d-dominance.md) · [I](https://agent-tune.com/output-styles/agenttune-disc-i-influence.md) · [S](https://agent-tune.com/output-styles/agenttune-disc-s-steadiness.md) · [C](https://agent-tune.com/output-styles/agenttune-disc-c-conscientiousness.md)
- **Attachment (4):** [Secure](https://agent-tune.com/output-styles/agenttune-attachment-secure.md) · [Anxious](https://agent-tune.com/output-styles/agenttune-attachment-anxious.md) · [Avoidant](https://agent-tune.com/output-styles/agenttune-attachment-avoidant.md) · [Disorganized](https://agent-tune.com/output-styles/agenttune-attachment-disorganized.md)
- **Big Five (10):** [High O](https://agent-tune.com/output-styles/agenttune-ocean-openness-high.md) · [Low O](https://agent-tune.com/output-styles/agenttune-ocean-openness-low.md) · [High C](https://agent-tune.com/output-styles/agenttune-ocean-conscientiousness-high.md) · [Low C](https://agent-tune.com/output-styles/agenttune-ocean-conscientiousness-low.md) · [High E](https://agent-tune.com/output-styles/agenttune-ocean-extraversion-high.md) · [Low E](https://agent-tune.com/output-styles/agenttune-ocean-extraversion-low.md) · [High A](https://agent-tune.com/output-styles/agenttune-ocean-agreeableness-high.md) · [Low A](https://agent-tune.com/output-styles/agenttune-ocean-agreeableness-low.md) · [High N](https://agent-tune.com/output-styles/agenttune-ocean-neuroticism-high.md) · [Low N](https://agent-tune.com/output-styles/agenttune-ocean-neuroticism-low.md)

## Questions people ask

### Does Claude Code have a personality setting?

Yes, output styles. Claude Code has four built-in styles besides Default: Proactive, Concise, Explanatory and Learning. Switch with /output-style or /config, or save your own Markdown file in ~/.claude/output-styles/.

### What is the difference between an output style and CLAUDE.md?

An output style shapes system-level communication rules on every turn; CLAUDE.md loads repo build commands, tests, and architecture notes.

### Why did my custom output style make Claude Code worse at coding?

On older models (Haiku 4.5, Sonnet 5, Opus 4.7 and earlier), a custom style drops Claude Code's built-in engineering rules unless its front matter has keep-coding-instructions: true. Add it and restart. On newer models the flag has no effect by default, so check your style's own wording, or set CLAUDE_CODE_SIMPLE_SYSTEM_PROMPT=0 to use the full prompt.

### Where do custom output styles live?

In ~/.claude/output-styles/ for all repos, or .claude/output-styles/ inside a single repo. Restart Claude Code after editing.

## What changed

- December 29, 2026 Added where to put rules Claude Code must follow. Corrected what keep-coding-instructions does: it has no effect on newer models by default.

- December 22, 2026 Put the four built-in output styles first, with what each one changes. Corrected the count, which said five.

- December 3, 2026 Streamlined CLAUDE.md examples, output-style setup, and the 43-style download pack.

- September 19, 2026 First published with the 43-style pack checked against Claude Code 2.1.278.

## Sources

- [Claude Code docs: Output styles](https://code.claude.com/docs/en/output-styles)

- [Claude Code docs: Memory and CLAUDE.md](https://code.claude.com/docs/en/memory)

- [Claude Code docs: CLI reference](https://code.claude.com/docs/en/cli-reference)

- [Claude Code docs: Subagents](https://code.claude.com/docs/en/sub-agents)

- [Claude Code changelog](https://code.claude.com/docs/en/changelog)

- [Claude Code changelog](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md)

## Keep going

- [Tool: Free CLAUDE.md & Coding Rules Generator](https://agent-tune.com/tools/claude-md-generator)
- [Guide: How to change Claude's personality (web & mobile)](https://agent-tune.com/guides/claude-personality)
- [Matrix: CLAUDE.md vs AGENTS.md vs Cursor .mdc & Copilot](https://agent-tune.com/guides/ai-coding-agent-rules-files-matrix)
