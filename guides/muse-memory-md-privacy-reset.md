Source: https://agent-tune.com/guides/muse-memory-md-privacy-reset
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Guide · Meta Muse

# Meta Muse Memory.md: privacy, training opt-out, and safe reset.

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 3, 2026 ·

**Quick answer:** Tap Assistant icon → Identity → Memory to edit or clear saved facts without touching Soul.md or Identity.md. To opt out of training, toggle off 'Help improve our AI models' under Settings → Data controls. Avoid Settings → Data Controls → Reset Muse unless you want to permanently wipe your Main Chat, files, and active Tasks.

## Clean up or reset Memory.md without wiping Soul.md.

Open **Assistant icon → Identity → Memory** to delete outdated bullets while leaving `Soul.md` and `Identity.md` intact—or inspect and prune it in Main Chat:

```markdown
Show me the current contents of Memory.md grouped into: (1) durable work context, (2) personal preferences, and (3) one-off task notes. Do not edit Soul.md or Identity.md.
```

```markdown
Clear all finished projects and temporary notes from Memory.md, keeping only my role and primary tools. Leave Soul.md and Identity.md unchanged, and show me the updated Memory.md before saving.
```

## Privacy controls: training opt-out vs. Reset Muse.

| Action | Where | What it does |
| --- | --- | --- |
| Opt out of training | Settings → Data controls → Help improve our AI models | On by default; toggle off without deleting files or memories. |
| Forget a topic | Ask in chat or edit `Memory.md` | Removes that fact; keeps `Soul.md` and Tasks intact. |
| Side Chats | Open a Side Chat for throwaway work | Keeps one-off threads out of Main Chat. |
| Full Reset Muse | Settings → Data Controls → Reset Muse | Permanently deletes Main Chat, files, and Tasks. Back up first under Data Controls. |

## What belongs in Memory.md vs. Soul.md.

| Keep in Memory.md | Put in Soul.md | Delete |
| --- | --- | --- |
| Role, stack & weekly tools | Length, prose & pushback rules | Finished tasks & old logs |
| Ongoing project context | Formatting defaults | Passwords, keys & secrets |

## A clean 2-section Memory.md template.

Split `Memory.md` into two short headings so monthly cleanup takes 30 seconds:

```markdown
# Memory

## Durable context
- Role: Product engineer working on web applications in TypeScript and Python.
- Audience: Technical teammates; skip beginner explanations of standard APIs.

## Active projects (review monthly)
- Current focus: Static site build tooling and search analytics.
```

Then add these lines to `Soul.md` so Muse stops pulling past projects into unrelated chats:

```markdown
## How to work with me

- Answer the question first, then give supporting detail only when needed.
- Use saved facts from Memory.md only when directly relevant to the current task.
- Do not force connections to past projects in unrelated conversations.
- Ask before saving temporary constraints to Memory.md.
```

## Questions people ask

### How do I see what Meta Muse remembers about me?

Open Assistant icon → Identity → Memory, or ask Muse in chat to print Memory.md.

### Does clearing Memory.md delete my Soul.md personality?

No—editing or clearing Memory.md leaves Soul.md and Identity.md untouched. Only Settings → Data Controls → Reset Muse wipes everything.

### How do I stop Meta from training on my Muse chats?

Go to Settings → Data controls and switch off 'Help improve our AI models' (on by default). Turning it off keeps your files and memories intact.

### How do I stop Muse from bringing up old topics?

Remove finished projects from Memory.md, and add a line in Soul.md telling Muse to use Memory.md only when it directly fits the current prompt.

## What changed

- December 3, 2026 Added Meta Muse model-training opt-out path, Reset Muse destructive warning table, and put audit/reset steps first.

- November 5, 2026 First published with scoped reset prompts and a two-section Memory.md template.

## Sources

- [Meta Help Center: Personalize your assistant in Meta Muse](https://www.meta.com/help/artificial-intelligence/2225571704857152/)

- [AgentTune: How to give Meta Muse a personality](https://agent-tune.com/guides/muse-personality)

- [AgentTune: Meta Muse Soul.md templates](https://agent-tune.com/guides/muse-soul-md-templates)

## Keep going

- [Guide: How to give Meta Muse a personality](https://agent-tune.com/guides/muse-personality)
- [Guide: Meta Muse avatar and name: the Identity.md guide](https://agent-tune.com/guides/muse-identity-md-avatar-name)
- [Templates: Meta Muse Soul.md templates](https://agent-tune.com/guides/muse-soul-md-templates)
