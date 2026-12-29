# Muse Memory.md: edit, opt out or reset

> Answer: Open the assistant icon → Identity → Memory to see and edit what Muse has saved. To opt out of training, use Settings → Data controls → Help improve our AI models. Avoid Reset Muse for a single correction because it deletes all your Muse information and cannot be undone.

Source: https://agent-tune.com/guides/muse-memory-md-privacy-reset
Guide · Meta Muse

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 29, 2026

## Edit, opt out, download or reset: which do you need?

| Action | Where | What it does |
| --- | --- | --- |
| See or correct a saved fact | Assistant icon → Identity → Memory | Shows `Memory.md`. [Edit one line and check it](https://agent-tune.com/guides/muse-memory-md-privacy-reset#how-to-audit-or-reset-memory-md) |
| Opt out of training | Settings → Data controls → Help improve our AI models | Switch off to opt out. This leaves your saved files in place. Meta says the setting applies if you use Muse with a secure virtual machine. |
| Forget a topic | Ask in chat or edit `Memory.md` | Check the saved entry afterward. Other conversations may still mention it. |
| Side Chats | Open a Side Chat for throwaway work | Keeps one-off topics out of Main Chat. Muse still stays aware across them. |
| Stop ad sharing | Settings → Connectors → Interests Connector | Disconnect it. [What it covers](https://agent-tune.com/guides/muse-memory-md-privacy-reset#interests-md-ads) |
| Keep a copy | Settings → Data controls → Download your Muse data | Do this before a reset. |
| Full Reset Muse | Settings → Data controls → Reset Muse | Resets Muse to its original state and permanently deletes all your Muse information, including chat history, files and active tasks. It cannot be undone. |

Next step

[Meta Muse Soul.md templates →](https://agent-tune.com/guides/muse-soul-md-templates)

## Stop Muse chats shaping your Facebook and Instagram ads

With the Interests Connector on, Muse keeps a file called `Interests.md`: a summary of your interests and shopping preferences. It is shared with your other Meta accounts in the same Accounts Center, such as Facebook and Instagram, to personalize content, suggestions and ads.

- **Who has it on:** if you signed up for Muse on or after December 22, 2026, it is connected automatically. Earlier sign-ups don’t have it unless they connect it.
- **See the file:** tap the **Assistant icon → Interests**. To change it, ask Muse in chat.
- **Turn it off:** **Settings → Connectors → Interests Connector → Disconnect**, then confirm. Deleting the file also turns it off.
- **Dates:** ads will not use it before March 31, 2027. Meta states that delay for ads only.

Disconnecting stops this file being shared. It does not stop other personalization across your Accounts Center. Source: Meta’s pages on [Muse data](https://www.meta.com/help/superintelligence/2225571704857152/) and [Connectors](https://www.meta.com/help/superintelligence/1687253048996149/), checked December 29, 2026.

## Can you clear or delete Muse’s main chat?

You can delete parts of it. The whole main chat only goes with a full reset.

- **One message:** tap and hold it, select **Delete**, then confirm.
- **A side chat:** open the **Chats** tab, select it, tap the three dots, then **Delete** and confirm.
- **The whole main chat:** **Settings → Data controls → Reset Muse**. This also deletes your files and active tasks and cannot be undone. Download your data first.

[Meta says](https://www.meta.com/help/superintelligence/2225571704857152/) Muse may still remember what it learned from things you delete. You can also ask it to forget a topic. It will do so to the best of its ability.

```markdown
Forget what I told you about [topic]. Then tell me what you removed and what you could not remove.
```

## What Muse Network shares

Muse Network has its own sharing rules. By default, [Meta says](https://about.fb.com/news/2026/12/muse-network-connect-your-muses-and-get-more-done-together/), your Muse checks with you before sharing details beyond what you’ve allowed for that connection. You can tell it to share more or less with each person.

## Check one saved fact and undo the edit

1. In **Identity → Memory**, find one fact you can verify, such as the weekday of a recurring project review. Keep a private copy of the original line.
2. Correct only that line and save. For example, change Tuesday to Thursday if the review moved.
3. Reopen `Memory.md` and check the saved day. To see what Muse uses in a reply, ask without supplying the answer. A new chat or Side Chat is not a clean test, because Muse stays aware across them.

```markdown
Which day is my weekly project review? If the day is missing or unclear, say so.
```

**To restore it**, replace the edited line with the original, save and reopen the file. Check the line directly. A chat reply can also reflect earlier conversation.

## What belongs in Memory.md vs. Soul.md

| Keep in Memory.md | Put in Soul.md | Delete |
| --- | --- | --- |
| Role, stack & weekly tools | Length, prose & pushback rules | Finished tasks & old logs |
| Ongoing project context | Formatting defaults | Passwords, keys & secrets |

See [how Muse’s three files work](https://agent-tune.com/guides/what-is-meta-muse#the-three-files-soul-identity-memory). If you’re moving a writing preference from Meta AI, [save it in Soul.md](https://agent-tune.com/guides/meta-ai-vs-meta-muse-personality#how-to-change-meta-muse-personality). Coming from ChatGPT, Claude or Gemini? [Copy one prompt to bring your memory along](https://agent-tune.com/guides/move-ai-memory-chatgpt-claude-gemini).

## A clean 2-section Memory.md template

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

- December 29, 2026 Added how to stop Muse chats shaping Facebook and Instagram ads (Interests.md), and what you can and cannot delete from the main chat.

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

- [Meta Help Center: How Muse works with Connectors](https://www.meta.com/help/superintelligence/1687253048996149/)

- [Meta Help Center: How to get started with Muse](https://www.meta.com/help/superintelligence/1331373868832401/)

- [Meta Newsroom: Muse Network](https://about.fb.com/news/2026/12/muse-network-connect-your-muses-and-get-more-done-together/)

## Keep going

- [Guide: How to give Meta Muse a personality](https://agent-tune.com/guides/muse-personality)
- [Guide: Meta Muse avatar and name: the Identity.md guide](https://agent-tune.com/guides/muse-identity-md-avatar-name)
- [Templates: Meta Muse Soul.md templates](https://agent-tune.com/guides/muse-soul-md-templates)

## Try it yourself

- [**Restore lines in Soul.md** Compare two copies and choose what to keep.](https://agent-tune.com/tools/muse-soul-md-diff)
