Source: https://agent-tune.com/guides/muse-memory-md-privacy-reset
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Guide · Meta Muse

# How to check and restore a fact in Muse Memory.md

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 13, 2026

**Quick answer:** Open the assistant icon → Identity → Memory. Copy the original line somewhere private before editing one fact. Reopen Memory.md to verify the change. Avoid Reset Muse for a single correction because it can permanently delete chats, files and Tasks.

## Check one saved fact and undo the edit

- In **Identity → Memory**, find one fact you can verify, such as the weekday of a recurring project review. Keep a private copy of the original line.
- Correct only that line and save. For example, change Tuesday to Thursday if the review moved.
- Reopen `Memory.md` and check the saved day. To see what Muse uses in a reply, ask without supplying the answer.

```markdown
Which day is my weekly project review? If the day is missing or unclear, say so.
```

**To restore it**, replace the edited line with the original, save and reopen the file. Check the line directly. A chat reply can also reflect earlier conversation.

Next step

[Meta Muse Soul.md templates →](https://agent-tune.com/guides/muse-soul-md-templates)

## Privacy controls: training opt-out vs. Reset Muse.

| Action | Where | What it does |
| --- | --- | --- |
| Opt out of training | Settings → Data controls → Help improve our AI models | Switch off to opt out. This leaves your saved files in place. |
| Forget a topic | Ask in chat or edit `Memory.md` | Check the saved entry afterward. Other conversations may still mention it. |
| Side Chats | Open a Side Chat for throwaway work | Keeps one-off threads out of Main Chat. |
| Full Reset Muse | Settings → Data Controls → Reset Muse | Permanently deletes Main Chat, files, and Tasks. Back up first under Data Controls. |

## What belongs in Memory.md vs. Soul.md.

| Keep in Memory.md | Put in Soul.md | Delete |
| --- | --- | --- |
| Role, stack & weekly tools | Length, prose & pushback rules | Finished tasks & old logs |
| Ongoing project context | Formatting defaults | Passwords, keys & secrets |

See [how Muse’s three files work](https://agent-tune.com/guides/what-is-meta-muse#the-three-files-soul-identity-memory). If you’re moving a writing preference from Meta AI, [save it in Soul.md](https://agent-tune.com/guides/meta-ai-vs-meta-muse-personality#how-to-change-meta-muse-personality).

## A clean 2-section Memory.md template.

Use these example headings if they help you review saved facts. Replace the sample details with your own.

Paste into: Meta Muse → assistant icon → Identity → Memory

```markdown
# Memory

## Durable context
- Role: Product engineer working on web applications in TypeScript and Python.
- Audience: Technical teammates.

## Active projects (review monthly)
- Current focus: Static site build tooling and search analytics.
```

If old projects keep turning up, try these rules in `Soul.md` and check the next reply.

```markdown
## How to work with me

- Answer the question first, then give supporting detail only when needed.
- Use saved facts from Memory.md only when directly relevant to the current task.
- Do not force connections to past projects in unrelated conversations.
- Ask before saving temporary constraints to Memory.md.
```

## Questions people ask

### How do I see what Meta Muse remembers about me?

Open the assistant icon → Identity → Memory to review saved facts in Memory.md. Check the file itself when verifying an edit.

### Does clearing Memory.md delete my Soul.md personality?

Editing a line in Memory.md leaves the separate Soul.md and Identity.md files in place. Reset Muse is a wider, destructive action.

### How do I stop Meta from training on my Muse chats?

Open Settings → Data controls and switch off “Help improve our AI models.” Review your saved memories separately.

### How do I stop Muse from bringing up old topics?

Remove finished projects from Memory.md, and add a line in Soul.md telling Muse to use Memory.md only when it directly fits the current prompt.

## What changed

- December 13, 2026 Replaced the bulk cleanup prompt with a reversible edit and a check of one saved fact.

- December 3, 2026 Added Meta Muse model-training opt-out path, Reset Muse destructive warning table, and put audit/reset steps first.

- November 5, 2026 First published with scoped reset prompts and a two-section Memory.md template.

## Sources

- [Meta Help Center: Manage Muse data](https://www.meta.com/help/artificial-intelligence/2225571704857152/)

- [Meta Help Center: Customize Muse’s personality and memories](https://www.meta.com/help/artificial-intelligence/995796179982326/)

- [AgentTune: How to give Meta Muse a personality](https://agent-tune.com/guides/muse-personality)

- [AgentTune: Meta Muse Soul.md templates](https://agent-tune.com/guides/muse-soul-md-templates)

## Keep going

- [Guide: How to give Meta Muse a personality](https://agent-tune.com/guides/muse-personality)
- [Guide: Meta Muse avatar and name: the Identity.md guide](https://agent-tune.com/guides/muse-identity-md-avatar-name)
- [Templates: Meta Muse Soul.md templates](https://agent-tune.com/guides/muse-soul-md-templates)

## Try it yourself

- [**Restore lines in Soul.md** Compare two copies and choose what to keep.](https://agent-tune.com/tools/muse-soul-md-diff)
