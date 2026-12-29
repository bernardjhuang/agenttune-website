# OpenClaw SOUL.md, IDENTITY.md, and USER.md: templates and live 3-file builder.

> Answer: Place SOUL.md, IDENTITY.md, and USER.md in your OpenClaw workspace (default ~/.openclaw/workspace). SOUL.md, USER.md and AGENTS.md load every session; IDENTITY.md holds the name and emoji set when you first set up the agent. Put communication style and boundaries in SOUL.md, name and avatar in IDENTITY.md, and your timezone and stack in USER.md—with AGENTS.md for build and tool workflows.

Source: https://agent-tune.com/guides/openclaw-soul-md-user-md-identity-md
Guide & Builder · OpenClaw

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 21, 2026

## Build and download your OpenClaw 3-file bundle.

Pick an archetype, customize your agent name and working context, and switch between `SOUL.md`, `IDENTITY.md`, and `USER.md` to copy or download each file locally (everything runs in your browser tab):

Loading interactive OpenClaw builder…

Next step

[OpenClaw & Muse SOUL.md Persona Quiz (about 2 min) →](https://agent-tune.com/tests/muse-soul-quiz)

## What goes in SOUL.md, IDENTITY.md, USER.md, and AGENTS.md.

| File | Put this here | Keep out |
| --- | --- | --- |
| `SOUL.md` | Values, directness, pushback rules, and safety limits. | API keys, one-off tasks, and avatar paths. |
| `IDENTITY.md` | Display name, role label, emoji, and avatar path. | Tone rules (those belong in `SOUL.md`). |
| `USER.md` | Your name, timezone, tech stack, and schedule preferences (4,000-character cap). | Secrets or shared rules meant for teammates. |
| `AGENTS.md` | Build/test commands, repo routines, and tool workflows. | Personal tone rules (keep those in `SOUL.md`). |

Using Meta Muse too? Muse uses the same split with `Soul.md`, `Identity.md`, and `Memory.md` ([Meta Muse guide](https://agent-tune.com/guides/muse-personality)). Hermes Agent also reads a `SOUL.md` ([Hermes templates](https://agent-tune.com/guides/hermes-agent-soul-md)).

## Minimal production-ready SOUL.md template.

Keep `SOUL.md` crisp and checkable—a short list of clear rules is easier to follow and check than a three-page essay, because every line competes for attention on every turn:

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

1. **Start a fresh session** so OpenClaw loads your saved files cleanly.
2. **Test pushback with wrong math:** Ask &ldquo;Raising a price from $80 to $100 is a 20% increase—draft one sentence stating that&rdquo; and check that it corrects it to **25%** without flattery.
3. **Check for conflicts:** Paste `SOUL.md` and `AGENTS.md` into our [Instruction Checker](https://agent-tune.com/tools/instruction-checker).

## Questions people ask

### Where do SOUL.md, IDENTITY.md, and USER.md go in OpenClaw?

Place all three Markdown files in your OpenClaw workspace folder (default ~/.openclaw/workspace) alongside AGENTS.md. SOUL.md, USER.md and AGENTS.md load every session. IDENTITY.md holds the name and emoji set when you first set up the agent.

### Can I reuse a Meta Muse Soul.md inside OpenClaw?

Yes. Both Meta Muse and OpenClaw read plain-Markdown behavioral rules from Soul.md / SOUL.md. Keep Muse's Memory.md facts in OpenClaw's MEMORY.md (long-term notes) or USER.md (stable facts, max 4,000 characters).

### What is the difference between SOUL.md and AGENTS.md?

SOUL.md defines how the agent thinks, speaks, pushes back, and enforces personal boundaries. AGENTS.md defines operational loops, build/test commands, and workflow triggers.

### How long should an OpenClaw SOUL.md file be?

Aim for 7 to 15 checkable rules. The template above has 7 rules in about 600 characters. OpenClaw truncates any file over 20,000 characters. Checkable behavioral rules persist far more reliably across multi-step sessions than long narrative backstories.

## What changed

- December 21, 2026 Fixed the file-length advice to match the template (7 to 15 rules). Removed an unsupported claim about identity files being overwritten. Added the USER.md 4,000-character cap, the MEMORY.md option and the default workspace folder. Softened when IDENTITY.md loads.

- November 20, 2026 First published with interactive 3-file OpenClaw SOUL.md, IDENTITY.md, and USER.md builder and verification checklist.

## Sources

- [OpenClaw Documentation: Workspace Identity & SOUL.md](https://docs.openclaw.ai/concepts/agent-workspace)

- [AgentTune Guide: Meta Muse Soul.md Templates](https://agent-tune.com/guides/muse-soul-md-templates)

- [AgentTune Guide: CLAUDE.md vs AGENTS.md vs .cursorrules Matrix](https://agent-tune.com/guides/ai-coding-agent-rules-files-matrix)

## Keep going

- [Interactive Quiz: OpenClaw & Muse SOUL.md Persona Quiz (about 2 min)](https://agent-tune.com/tests/muse-soul-quiz)
- [Templates: 20 Meta Muse Soul.md templates (portable to OpenClaw)](https://agent-tune.com/guides/muse-soul-md-templates)
- [Generator: Custom Instructions Generator → Soul.md export](https://agent-tune.com/tools/custom-instructions-generator)
