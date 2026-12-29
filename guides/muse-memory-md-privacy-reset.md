# How to edit Muse’s Memory.md, opt out of training or reset it

> Answer: Open the assistant icon → Identity → Memory to see and edit what Muse has saved. To opt out of training, use Settings → Data controls → Help improve our AI models. Avoid Reset Muse for a single correction because it deletes all your Muse information and cannot be undone.

Source: https://agent-tune.com/guides/muse-memory-md-privacy-reset
Guide · Meta Muse

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 22, 2026

## Edit, opt out, download or reset: which do you need?

| Action | Where | What it does |
| --- | --- | --- |
| See or correct a saved fact | Assistant icon → Identity → Memory | Shows `Memory.md`. [Edit one line and check it](https://agent-tune.com/guides/muse-memory-md-privacy-reset#how-to-audit-or-reset-memory-md). |
| Opt out of training | Settings → Data controls → Help improve our AI models | Switch off to opt out. This leaves your saved files in place. Meta says the setting applies if you use Muse with a secure virtual machine. |
| Forget a topic | Ask in chat or edit `Memory.md` | Check the saved entry afterward. Other conversations may still mention it. |
| Side Chats | Open a Side Chat for throwaway work | Keeps one-off threads out of Main Chat. |
| Keep a copy | Settings → Data controls → Download your Muse data | Do this before a reset. |
| Full Reset Muse | Settings → Data controls → Reset Muse | Resets Muse to its original state and permanently deletes all your Muse information, including chat history, files and active tasks. It cannot be undone. |

Next step

[Meta Muse Soul.md templates →](https://agent-tune.com/guides/muse-soul-md-templates)

## Check one saved fact and undo the edit

1. In **Identity → Memory**, find one fact you can verify, such as the weekday of a recurring project review. Keep a private copy of the original line.
2. Correct only that line and save. For example, change Tuesday to Thursday if the review moved.
3. Reopen `Memory.md` and check the saved day. To see what Muse uses in a reply, ask without supplying the answer.

```markdown
Which day is my weekly project review? If the day is missing or unclear, say so.
```

**To restore it**, replace the edited line with the original, save and reopen the file. Check the line directly. A chat reply can also reflect earlier conversation.

## What belongs in Memory.md vs. Soul.md.

| Keep in Memory.md | Put in Soul.md | Delete |
| --- | --- | --- |
| Role, stack & weekly tools | Length, prose & pushback rules | Finished tasks & old logs |
| Ongoing project context | Formatting defaults | Passwords, keys & secrets |

See [how Muse’s three files work](https://agent-tune.com/guides/what-is-meta-muse#the-three-files-soul-identity-memory). If you’re moving a writing preference from Meta AI, [save it in Soul.md](https://agent-tune.com/guides/meta-ai-vs-meta-muse-personality#how-to-change-meta-muse-personality). Coming from ChatGPT, Claude or Gemini? [Copy one prompt to bring your memory along](https://agent-tune.com/guides/move-ai-memory-chatgpt-claude-gemini).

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

Editing a line in Memory.md leaves the separate Soul.md and Identity.md files in place. Reset Muse is much wider. Meta says it deletes all your Muse information, so it may remove Soul.md, Identity.md and Memory.md too. It cannot be undone.

### How do I stop Meta from training on my Muse chats?

Open Settings → Data controls and switch off “Help improve our AI models.” Review your saved memories separately.

### How do I stop Muse from bringing up old topics?

Remove finished projects from Memory.md, and add a line in Soul.md telling Muse to use Memory.md only when it directly fits the current prompt.

## What changed

- December 22, 2026 Moved the table of edit, opt-out, download and reset controls to the top, and named those tasks in the title.

- December 21, 2026 Corrected the Reset Muse warning: Meta says it resets Muse to its original state, deletes all your Muse information and cannot be undone. Named the Download your Muse data control. The Soul.md rules block now says to paste into Soul.md, not Memory. Updated Meta help links.

- December 13, 2026 Replaced the bulk cleanup prompt with a reversible edit and a check of one saved fact.

- December 3, 2026 Added Meta Muse model-training opt-out path, Reset Muse destructive warning table, and put audit/reset steps first.

- November 5, 2026 First published with scoped reset prompts and a two-section Memory.md template.

## Sources

- [Meta Help Center: Manage Muse data](https://www.meta.com/help/superintelligence/2225571704857152/)

- [Meta Help Center: Customize Muse’s personality and memories](https://www.meta.com/help/superintelligence/995796179982326/)

- [AgentTune: How to give Meta Muse a personality](https://agent-tune.com/guides/muse-personality)

- [AgentTune: Meta Muse Soul.md templates](https://agent-tune.com/guides/muse-soul-md-templates)

## Keep going

- [Guide: How to give Meta Muse a personality](https://agent-tune.com/guides/muse-personality)
- [Guide: Meta Muse avatar and name: the Identity.md guide](https://agent-tune.com/guides/muse-identity-md-avatar-name)
- [Templates: Meta Muse Soul.md templates](https://agent-tune.com/guides/muse-soul-md-templates)

## Try it yourself

- [**Restore lines in Soul.md** Compare two copies and choose what to keep.](https://agent-tune.com/tools/muse-soul-md-diff)
