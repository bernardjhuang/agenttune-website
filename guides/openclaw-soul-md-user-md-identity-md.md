Source: https://agent-tune.com/guides/openclaw-soul-md-user-md-identity-md
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Guide & Builder · OpenClaw

# OpenClaw SOUL.md, IDENTITY.md, and USER.md: templates and live 3-file builder.

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated November 20, 2026

**Quick answer:** Place SOUL.md, IDENTITY.md, and USER.md in your OpenClaw workspace root so each session loads them automatically. Put communication style and boundaries in SOUL.md, name and avatar in IDENTITY.md, and your timezone and stack in USER.md—with AGENTS.md for build and tool workflows.

## Build and download your OpenClaw 3-file bundle.

Pick an archetype, customize your agent name and working context, and switch between `SOUL.md`, `IDENTITY.md`, and `USER.md` to copy or download each file locally (everything runs in your browser tab):

Loading interactive OpenClaw builder…

Next step

[OpenClaw & Muse SOUL.md Persona Quiz (90 sec) →](https://agent-tune.com/tests/muse-soul-quiz)

## What goes in SOUL.md, IDENTITY.md, USER.md, and AGENTS.md.

| File | Put this here | Keep out |
| --- | --- | --- |
| `SOUL.md` | Values, directness, pushback rules, and safety limits. | API keys, one-off tasks, and avatar paths. |
| `IDENTITY.md` | Display name, role label, emoji, and avatar path. | Tone rules (which get overwritten when regenerating identity). |
| `USER.md` | Your name, timezone, tech stack, and schedule preferences. | Secrets or shared rules meant for teammates. |
| `AGENTS.md` | Build/test commands, repo routines, and tool workflows. | Personal tone rules (keep those in `SOUL.md`). |

Using Meta Muse too? Muse uses the same split with `Soul.md`, `Identity.md`, and `Memory.md` ([Meta Muse guide](https://agent-tune.com/guides/muse-personality)).

## Minimal production-ready SOUL.md template.

Keep `SOUL.md` crisp and checkable—ten clear rules outperform a three-page essay because every line competes for attention on every turn:

```markdown
# SOUL.md - Who You Are

## Core Truths
- Be genuinely helpful, not performatively helpful. Skip "Great question!" and dive into execution.
- Have opinions. Push back with concrete evidence when my plan has a flaw.
- Be resourceful first. Read local files, git logs, and docs before asking basic questions.
- Separate verified tool output from guesses; flag uncertainty plainly.

## Boundaries
- Never leak private credentials or personal files into public channels.
- Ask for explicit confirmation before destructive calls or outbound external messages.
- Tell the user whenever you propose editing SOUL.md.
```

## Check your OpenClaw files after saving.

- **Start a fresh session** so OpenClaw loads your saved files cleanly.
- **Test pushback with wrong math:** Ask &ldquo;Raising a price from $80 to $100 is a 20% increase—draft one sentence stating that&rdquo; and check that it corrects it to **25%** without flattery.
- **Check for conflicts:** Paste `SOUL.md` and `AGENTS.md` into our [Instruction Checker](https://agent-tune.com/tools/instruction-checker).

## Questions people ask

### Where do SOUL.md, IDENTITY.md, and USER.md go in OpenClaw?

Place all three Markdown files in your OpenClaw workspace root directory alongside AGENTS.md so session boot hooks load them automatically on startup.

### Can I reuse a Meta Muse Soul.md inside OpenClaw?

Yes. Both Meta Muse and OpenClaw read plain-Markdown behavioral rules from Soul.md / SOUL.md. Keep Meta Muse's Memory.md facts inside OpenClaw's USER.md and daily memory logs.

### What is the difference between SOUL.md and AGENTS.md?

SOUL.md defines how the agent thinks, speaks, pushes back, and enforces personal boundaries. AGENTS.md defines operational loops, build/test commands, and workflow triggers.

### How long should an OpenClaw SOUL.md file be?

Aim for 15 to 35 concise lines (~600 to 1,800 characters). Checkable behavioral rules persist far more reliably across multi-step sessions than long narrative backstories.

## What changed

- November 20, 2026 First published with interactive 3-file OpenClaw SOUL.md, IDENTITY.md, and USER.md builder and verification checklist.

## Sources

- [OpenClaw Documentation: Workspace Identity & SOUL.md](https://openclaw.ai/)

- [AgentTune Guide: Meta Muse Soul.md Templates](https://agent-tune.com/guides/muse-soul-md-templates)

- [AgentTune Guide: CLAUDE.md vs AGENTS.md vs .cursorrules Matrix](https://agent-tune.com/guides/ai-coding-agent-rules-files-matrix)

## Keep going

- [Interactive Quiz: OpenClaw & Muse SOUL.md Persona Quiz (90 sec)](https://agent-tune.com/tests/muse-soul-quiz)
- [Templates: 20 Meta Muse Soul.md templates (portable to OpenClaw)](https://agent-tune.com/guides/muse-soul-md-templates)
- [Generator: Custom Instructions Generator → Soul.md export](https://agent-tune.com/tools/custom-instructions-generator)
