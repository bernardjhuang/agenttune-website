# How to move your AI memory from one app to another

> Answer: Paste into: the app you are leaving

Source: https://agent-tune.com/guides/move-ai-memory-chatgpt-claude-gemini
[Guides](https://agent-tune.com/guides/) / Memory · All apps

## Copy the export prompt

```markdown
List everything you remember about me so I can move it to another assistant. Include saved memories and what you learned from our chats.

Put it in one code block, one fact per line, under these headings: How I like replies. About me. Work and projects. Tools and apps. Corrections I have made.

Start each line with one label: SAVED for a stored memory, SAID for something I told you in a chat, GUESS for something you worked out. Add the date if you know it.

Leave out passwords, account numbers, health, money and private details about other people. If you had to cut anything, say what at the end.
```

The three labels show you what to trust. Read the GUESS lines first and delete the wrong ones.

Claude and Gemini also show their own export prompt on the import screen. Use either. This one adds the labels and leaves out private details.

Paste the export prompt below into the app you are leaving. Then open Settings → Your Claude → Import in Claude, or Settings → Import memory to Gemini in Gemini, and paste the reply. ChatGPT has no import menu, so paste it into a chat and ask it to remember the lines you choose.

[Into Claude ↓](https://agent-tune.com/guides/move-ai-memory-chatgpt-claude-gemini#chatgpt-to-claude) · [Into Gemini ↓](https://agent-tune.com/guides/move-ai-memory-chatgpt-claude-gemini#chatgpt-to-gemini) · [Into ChatGPT ↓](https://agent-tune.com/guides/move-ai-memory-chatgpt-claude-gemini#into-chatgpt) · [What it knows about you ↓](https://agent-tune.com/guides/move-ai-memory-chatgpt-claude-gemini#what-does-ai-know-about-me)

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · December 29, 2026 · [Claude help ↗](https://support.claude.com/en/articles/12123587-importing-and-exporting-your-memory-from-claude)

## Where to paste it

### Into Claude

1. On claude.ai or in Claude Desktop, open **Settings → Your Claude → Import**. In the older layout it is under **Settings → Memory**.
2. Paste the reply and select **Add to memory**.
3. Check the entries in the memory panel and fix what is wrong.

Anthropic calls importing experimental. It says Claude’s memory focuses on work, so personal details may not be kept. Free and paid plans have it.

### Into Gemini

1. At gemini.google.com, open **Settings → Import memory to Gemini**.
2. Paste the reply and select **Add memory**.

You need a personal Google Account and must be 18 or older. Google doesn’t offer it in the European Economic Area, Switzerland or the UK.

### Into ChatGPT

OpenAI’s memory help page describes no import. Paste your cleaned list into a new chat with this line above it:

```markdown
Remember these facts about me for future chats. Save each line as its own memory, then list what you saved.
```

Then open **Settings → Personalization → Memory** to see what it kept. Put reply rules in [custom instructions](https://agent-tune.com/guides/chatgpt-custom-instructions-examples) instead, where they apply to every chat.

### Into Muse, Copilot or Grok

Use the same line in a chat. For Muse you can also [edit Memory.md yourself](https://agent-tune.com/guides/muse-memory-md-privacy-reset). One outside guide describes an import menu in Muse for a .zip of chats. We couldn’t confirm it on Meta’s help pages.

Next step

[Clean your export before you paste it →](https://agent-tune.com/tools/ai-memory-reviewer)

## What each app can import and export

| App | Import | Export |
| --- | --- | --- |
| ChatGPT | No menu documented. Paste into a chat | The prompt above, or all chats: Settings → Data controls → Export data. It can take up to 7 days, and the link works for 24 hours. Not on Business, Enterprise or Healthcare plans |
| Claude | Settings → Your Claude → Import, on the web and Desktop | Settings → Your Claude → Export, a .zip of Markdown files |
| Gemini | Settings → Import memory to Gemini, on the web. Chats too: .zip files up to 5 GB, five a day | The prompt above |
| Meta Muse | Paste into a chat or edit Memory.md | Settings → Data controls → Download your Muse data |
| Copilot | No menu documented. Paste into a chat | The prompt above, or copy the list under Settings → Personalization → Manage |
| Grok | No menu documented. Paste into a chat | The prompt above |

Menu paths come from each maker’s help pages, read in December 2026. They change often. Work and school accounts can have different menus.

## Clean the list before you paste it

- **Delete old facts.** A finished project or a past job will shape answers for months.
- **Delete guesses** you don’t agree with.
- **Remove private lines** about health, money or other people.
- **Move reply rules**, such as “keep it short”, to the new app’s custom instructions.

The [memory reviewer](https://agent-tune.com/tools/ai-memory-reviewer) finds likely private lines and repeats in your browser. Nothing you paste is uploaded.

## Check what arrived

Open a new chat in the new app a day later and ask:

```markdown
What do you remember about me? List it in short lines and mark anything you are unsure about.
```

Correct mistakes in the memory settings or in that chat. Your old app keeps its copy until you delete it there: in ChatGPT, **Settings → Personalization → Memory**; in Copilot with a personal account, **Settings → Personalization → Manage**, next to Saved memories.

### What doesn’t move

- Files, projects, custom GPTs, Gems, Skills and connected apps.
- Your settings and custom instructions. Copy those by hand.
- Chats, except into Gemini.

## What does ChatGPT know about me?

This works in any assistant, whether or not you plan to leave.

```markdown
What do you know about me? Answer in three lists.

STORED: facts in your saved memory.
SAID: things I told you in our chats.
GUESSED: things you worked out, each with the clue you used and how sure you are.

Do not flatter me. If a list is empty, write "nothing".
```

Treat the guesses as guesses. In a 2024 study, GPT-4 rated the personality of 1,000 people from their social media posts. Its ratings lined up with people’s own test scores at an average correlation of .31, better than chance and too loose to describe one person. It tended to rate people as less organized, less agreeable and more anxious than they rated themselves.

For a score you can check yourself, take a [Big Five test](https://agent-tune.com/tests/big-five).

## Questions people ask

### Can I transfer my ChatGPT memory to Claude?

Yes. Paste the export prompt into ChatGPT, copy the reply, then paste it under Settings → Your Claude → Import in Claude on the web or Desktop.

### Can ChatGPT import memory from another app?

OpenAI doesn’t document an import menu. Paste your list into a chat and ask ChatGPT to save each line, then check Settings → Personalization → Memory.

### Does moving my memory delete it from the old app?

No. Importing copies it. Delete it in the old app’s memory settings if you want it gone.

### Can I move my chat history too?

Gemini accepts .zip files of chats exported from ChatGPT or Claude, up to 5 GB each. The other apps document no chat import.

## What changed

- December 29, 2026 First published. Import and export steps come from each maker’s help pages.

## Sources

- [Claude Help: Import and export your memory](https://support.claude.com/en/articles/12123587-importing-and-exporting-your-memory-from-claude)

- [Gemini Help: Import memory and chats](https://support.google.com/gemini/answer/16868299?hl=en)

- [OpenAI Help: Memory FAQ](https://help.openai.com/en/articles/8590148-memory-faq)

- [OpenAI Help: Export your ChatGPT data](https://help.openai.com/en/articles/7260999-how-do-i-export-my-chatgpt-history-and-data)

- [Meta Help: Manage your Muse data](https://www.meta.com/help/superintelligence/2225571704857152/)

- [Microsoft Support: Copilot privacy controls](https://support.microsoft.com/en-us/privacy/microsoft-copilot/privacy-controls)

- [Peters and Matz (2024), PNAS Nexus: Large language models can infer psychological dispositions of social media users](https://pmc.ncbi.nlm.nih.gov/articles/PMC11211928/)

## Keep going

- [Tool: Clean a memory export in your browser](https://agent-tune.com/tools/ai-memory-reviewer)
- [Guide: Edit, download or reset Muse’s Memory.md](https://agent-tune.com/guides/muse-memory-md-privacy-reset)
- [Guide: Muse, ChatGPT and Claude compared](https://agent-tune.com/guides/muse-vs-chatgpt-vs-claude-personality)
