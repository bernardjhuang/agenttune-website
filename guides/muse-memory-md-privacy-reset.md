Source: https://agent-tune.com/guides/muse-memory-md-privacy-reset
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Guide · Meta Muse

# Meta Muse Memory.md: privacy, training opt-out, and safe reset.

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 3, 2026 · [Markdown (.md)](https://agent-tune.com/guides/muse-memory-md-privacy-reset.md) · [SKILL.md](https://agent-tune.com/SKILL.md)

**Quick answer:** Tap Assistant icon → Identity → Memory (or Settings → Personalization → Assistant Identity → Memory.md) to edit or clear saved facts without touching Soul.md or Identity.md. To stop Meta from training on your chats, toggle off 'Help improve our AI models' under Settings → Data controls. Avoid Settings → Data Controls → Reset Muse unless you want to permanently wipe Main Chat, files, and active Tasks.

## How to audit or reset Memory.md without wiping Soul.md.

You can clean up `Memory.md` directly in settings or through Main Chat:

- Open **Assistant icon → Identity → Memory** (or **Settings → Personalization → Assistant Identity → Memory.md**).
- Delete outdated bullets, finished sprints, or awkward one-off notes while leaving `Soul.md` and `Identity.md` untouched.

If you prefer cleaning it in Main Chat, name `Memory.md` explicitly so Muse never rewrites your personality file:

```markdown
Show me the current contents of Memory.md grouped into: (1) durable work context, (2) personal preferences, and (3) one-off task notes. Do not edit Soul.md or Identity.md.
```

To prune stale notes while keeping your role and tools:

```markdown
Clear all finished projects and temporary notes from Memory.md, keeping only my role and primary tools. Leave Soul.md and Identity.md unchanged, and show me the updated Memory.md before saving.
```

## Privacy controls: model training opt-out vs. full Reset Muse.

| Action | Where to find it | What it affects |
| --- | --- | --- |
| Opt out of model training | Settings → Data controls → Help improve our AI models | Starts enabled by default; toggle off anytime without deleting memories or files. |
| Forget a single topic | Ask in chat or delete lines in `Memory.md` | Removes only that fact; keeps `Soul.md`, `Identity.md`, and Tasks intact. |
| Use disposable Side Chats | Open a Side Chat for sensitive/throwaway work | Keeps one-off threads out of Main Chat; delete the Side Chat when done. |
| Download your data | Settings → Data Controls | Export a backup copy of your files and history before making major changes. |
| Full Reset Muse (destructive) | Settings → Data Controls → Reset Muse | Permanently deletes Main Chat history, files (including `Soul.md`), and active Tasks. Back up first. |

## What belongs in Memory.md vs. Soul.md (and what to delete).

When temporary tasks get saved into `Memory.md`, Muse loads them into future chats and forces repetitive callbacks. Keep the three boundaries clean:

| Keep in Memory.md | Move to Soul.md | Delete from both |
| --- | --- | --- |
| Your role, primary stack, and recurring deliverables | Rules like "lead with the answer" or "use plain prose" | One-time trip dates, finished tasks, old debug logs |
| Standing audience or style guide context | How strongly Muse should push back on weak premises | Passwords, API keys, client secrets, private IDs |
| Tools you use every week | Formatting defaults for code, tables, and summaries | Contradictory notes saved from a single brainstorm |

## A clean 2-section Memory.md template + anti-callback rule.

Split `Memory.md` into two short headings so monthly pruning takes 30 seconds:

```markdown
# Memory

## Durable context
- Role: Product engineer working on web applications in TypeScript and Python.
- Audience: Technical teammates; skip beginner explanations of standard APIs.

## Active projects (review monthly)
- Current focus: Static site build tooling and search analytics.
```

Then add these lines to your `Soul.md` so Muse stops forcing past projects into unrelated chats:

```markdown
## How to work with me

- Answer the question first, then give supporting detail only when needed.
- Use saved facts from Memory.md only when directly relevant to the current task.
- Do not force connections to past projects in unrelated conversations.
- Ask before saving temporary constraints to Memory.md.
```

## Questions people ask.

### How do I see what Meta Muse remembers about me?

Open Assistant icon → Identity → Memory (or Settings → Personalization → Assistant Identity → Memory.md), or ask Muse in chat to print the current contents of Memory.md.

### Does clearing Memory.md delete my Soul.md personality?

No—editing or clearing Memory.md leaves Soul.md and Identity.md intact. Only Settings → Data Controls → Reset Muse wipes everything.

### How do I stop Meta from training on my Muse chats?

Go to Settings → Data controls and switch off 'Help improve our AI models' (which starts enabled by default). Turning it off does not delete your files or memories.

### How do I stop Meta Muse from bringing up old topics in every chat?

Delete finished projects from Memory.md, and add a rule in Soul.md instructing Muse to reference Memory.md only when directly relevant to the current prompt.

## What changed.

- December 3, 2026 Added Meta Muse model-training opt-out path, Reset Muse destructive warning table, and put audit/reset steps first.

- November 5, 2026 First published with scoped reset prompts and a two-section Memory.md template.

## Sources.

- [Meta Help Center: Personalize your assistant in Meta Muse](https://www.meta.com/help/artificial-intelligence/2225571704857152/)

- [AgentTune: How to give Meta Muse a personality](https://agent-tune.com/guides/muse-personality)

- [AgentTune: Meta Muse Soul.md templates](https://agent-tune.com/guides/muse-soul-md-templates)

## Keep going.

- [Guide: How to give Meta Muse a personality](https://agent-tune.com/guides/muse-personality)
- [Guide: Meta Muse avatar and name: the Identity.md guide](https://agent-tune.com/guides/muse-identity-md-avatar-name)
- [Templates: Meta Muse Soul.md templates](https://agent-tune.com/guides/muse-soul-md-templates)
- [Comparison: Meta AI vs Meta Muse: how to change personality and tone](https://agent-tune.com/guides/meta-ai-vs-meta-muse-personality)
- [Guide: Project vs account instructions: what overrides what](https://agent-tune.com/guides/ai-instruction-precedence-overrides)
