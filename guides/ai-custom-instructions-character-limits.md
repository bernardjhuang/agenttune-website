Source: https://agent-tune.com/guides/ai-custom-instructions-character-limits
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
[Guides](https://agent-tune.com/guides/) / Character counter

# Will your custom instructions fit?

ChatGPT allows 1,500 characters on Free and Go, or 5,000 on Plus, Pro, Business, Enterprise and Education. Codex uses a combined 32 KiB budget by default.

[Compare limits](https://agent-tune.com/guides/ai-custom-instructions-character-limits#platform-character-limits-table) · [Try a short template](https://agent-tune.com/guides/ai-custom-instructions-character-limits#universal-580-char-template)

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · December 13, 2026 · [OpenAI help ↗](https://help.openai.com/en/articles/8096356-chatgpt-custom-instructions)

## Check your draft

Counting happens in your browser.

## Which limit applies?

| Where you paste | Limit |
| --- | --- |
| ChatGPT Free and Go | 1,500 characters in Custom Instructions |
| ChatGPT Plus, Pro, Business, Enterprise and Education | 5,000 characters in Custom Instructions |
| Codex project instructions | 32,768 bytes by default across the active instruction files. Your project_doc_max_bytes setting can change this. |

Checked December 13, 2026 against [OpenAI’s plan limits](https://help.openai.com/en/articles/8096356-chatgpt-custom-instructions) and the [Codex file guide](https://learn.chatgpt.com/docs/agent-configuration/agents-md).

**Using another field?** Custom GPTs, Projects, Claude, Perplexity, Gemini, Muse, Grok and Cursor have different editors. Choose “My own limit” and enter the character count shown in that editor. If you see no limit, try the short template below before adding rules.

Next step

[Instruction Checker (catch bloated & conflicting lines) →](https://agent-tune.com/tools/instruction-checker)

## A short version for everyday chats

Keep the lines you would use on a busy day. Try the same question before and after you save.

```markdown
Start with the answer. Give one reason it matters.
If a fact is missing, say what you need.
When I ask for a specific format, follow it exactly.
```

[Write your own instructions](https://agent-tune.com/tools/custom-instructions-generator) · [Check for conflicting rules](https://agent-tune.com/tools/instruction-checker)

## A project template for repeat work

Keep reusable rules in the project. Add the brief for this week in your chat. Replace the brackets before saving.

```markdown
Goal — Help [team] decide [decision].
Source — Use [named file] for current numbers.
Format — Lead with the recommendation, then cite the number that supports it.
Limits — If sources disagree, identify the conflict.
Uncertainty — Ask for any missing input that could reverse the decision.
Review — End with one step the team can verify.
```

## What to cut first

Delete repeated requests, then move one-off details into the chat. Keep instructions you can test. Replace “be concise, short and direct” with “give me the two deadlines and nothing else.”

[Compare the two deadline replies](https://agent-tune.com/tools/instruction-test-bench?task=extract_1#compare). One model added an introduction even though its instructions asked it to be brief.

## Questions people ask

### What is the character limit for ChatGPT Custom Instructions in 2026?

Free and Go accounts can save 1,500 characters. Plus, Pro, Enterprise, Business and Education accounts can save 5,000.

### What is the character limit for Custom GPTs and ChatGPT Projects?

Check the counter in the project or GPT editor. The plan limits above apply to the Custom Instructions field.

### What is the byte limit for OpenAI Codex AGENTS.md?

The default combined limit is 32,768 UTF-8 bytes. Check project_doc_max_bytes for an override and include all the active files when estimating usage.

### How long should Claude Personal Preferences or Meta Muse Soul.md be?

Start with one or two rules that apply in every chat. Move project details to the relevant project or conversation.

## What changed

- December 13, 2026 Added a local counter, separated plan limits from custom fields and replaced unsupported estimates.

- December 3, 2026 Consolidated the Custom GPT & Project skeleton and Perplexity Spaces 4,000-char limit into the reference table.

- November 5, 2026 First published with 2026 character and byte limits across ChatGPT, Codex, Claude, Muse, Gemini, Cursor, and Grok.

## Sources

- [OpenAI help on Custom Instructions and plan limits](https://help.openai.com/en/articles/8096356-chatgpt-custom-instructions)

- [ChatGPT & Codex Docs: AGENTS.md configuration](https://learn.chatgpt.com/docs/agent-configuration/agents-md)

- [Anthropic Help Center: Understanding Claude's personalization features](https://support.claude.com/en/articles/10185728-understanding-claude-s-personalization-features)

- [Meta Help Center: Personalize your assistant in Meta Muse](https://www.meta.com/help/artificial-intelligence/2225571704857152/)

## Keep going

- [Tool: Instruction Checker (catch bloated & conflicting lines)](https://agent-tune.com/tools/instruction-checker)
- [Tool: Free Custom Instructions Generator (compact 1,500-char export)](https://agent-tune.com/tools/custom-instructions-generator)
- [Guide: Why AI ignores custom instructions: precedence & overrides](https://agent-tune.com/guides/ai-instruction-precedence-overrides)

## Try it yourself

- [**Check a word limit** Count a reply and compare it with five models.](https://agent-tune.com/tools/ai-word-limit-test)
