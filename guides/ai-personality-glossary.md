# An AI personality glossary.

> Answer: A tuning file is a short Markdown list of communication rules you paste into an AI's settings so it matches how you work. Every product names that box differently: Custom Instructions in ChatGPT, Instructions in Claude, an output style in Claude Code, Soul.md in Meta Muse, Settings → Customize in Grok, and AGENTS.md in Codex.

Source: https://agent-tune.com/guides/ai-personality-glossary
Guide · reference

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 29, 2026

## Core building blocks.

### Tuning file

A short Markdown list of communication rules—what to put first, how direct to be, how to disagree, and when to ask questions. Browse 43 free MIT-licensed starters in [the library](https://agent-tune.com/library/).

### Compact tuning

A shortened rule block kept under 1,500 characters so it fits inside ChatGPT's Custom Instructions box. Build one in the [Custom Instructions Generator](https://agent-tune.com/tools/custom-instructions-generator).

### Communication preferences vs. persona prompts

Communication preferences set practical working habits (pacing, structure, honesty). A persona prompt asks the AI to role-play a character. See [how to give your AI a personality](https://agent-tune.com/guides/how-to-give-your-ai-a-personality).

### Honest pushback

Asking the AI to point out a flawed premise or missing constraint directly instead of agreeing politely just to keep the tone friendly.

Next step

[How to give your AI a personality →](https://agent-tune.com/guides/how-to-give-your-ai-a-personality)

## Where rules go in each product.

### System prompt

High-priority developer instructions sent to an AI model via API before your conversation starts.

### Custom instructions (ChatGPT)

Account-wide preferences under Settings → Personalization → Custom Instructions (1,500 characters on Free and Go, 5,000 on Plus, Pro, Enterprise, Business and Education). See [ChatGPT custom instructions by type](https://agent-tune.com/guides/chatgpt-custom-instructions-by-personality-type).

### Instructions (Claude)

Claude's account-wide box under Settings → Your Claude → Instructions. It was called Personal Preferences in older versions. See [how to change Claude's personality](https://agent-tune.com/guides/claude-personality).

### Project instructions

Rules scoped to one workspace in Claude or ChatGPT. Inside a ChatGPT Project, Project rules override global Custom Instructions.

### Output style & CLAUDE.md (Claude Code)

Use an output style in `~/.claude/output-styles/` (with `keep-coding-instructions: true`) for personal tone, and repo `CLAUDE.md` for shared build and test commands. See [the Claude Code guide](https://agent-tune.com/guides/claude-code-personality).

### AGENTS.md (Codex & coding tools)

An open Markdown file read by Codex, Cursor, and compatible tools. Personal tone belongs in `~/.codex/AGENTS.md`. See [the Astra guide](https://agent-tune.com/guides/astra-personality).

### Soul.md (Meta Muse) & skills (Gemini)

Meta Muse stores communication rules in `Soul.md`, avatar details in `Identity.md`, and personal facts in `Memory.md` ([Muse guide](https://agent-tune.com/guides/muse-personality)). Gemini stores saved roles as skills, which used to be called Gems ([Gemini guide](https://agent-tune.com/guides/gemini-personality)).

### Memory vs. instructions

Memory stores facts about you (your role, stack, or projects); instructions set how the AI behaves. Audit saved memories locally with our [AI Memory Reviewer](https://agent-tune.com/tools/ai-memory-reviewer).

## Testing & reliability habits.

### Fresh-chat testing

Testing new rules in a brand-new conversation with no prior chat history, because earlier messages anchor old tone habits.

### Answer consistency

How reliably a model gives the same answer pattern or follows the same rule across repeated fresh chats. For full study protocols, see [how we test](https://agent-tune.com/methods).

### Blind A/B check

Comparing two replies side by side without knowing which prompt produced which—available in our [Instruction Test Bench](https://agent-tune.com/tools/instruction-test-bench).

### Rule conflict & context dilution

A rule conflict happens when two lines ask for opposite behavior (like "be brief" vs. "always explain every step"). Context dilution happens when long instruction walls cause models to miss rules in the middle.

## Personality quizzes & scoring.

### Open questionnaires

Public personality surveys with published scoring keys used to map communication styles across five frameworks: MBTI, Enneagram, DISC, Big Five, and Attachment. Explore them in [the five open tests](https://agent-tune.com/tests/).

### Trait vs. type

A trait is a sliding scale (like Agreeableness from 10 to 50), while a type is a bucket label (like INTJ or Type 5) built from those underlying scores.

### Handling ties

When two scores land in a dead heat, our quizzes display all tied leaders openly instead of silently picking one winner.

## Questions people ask

### What is a tuning file?

A short Markdown list of communication rules written for one style: what to lead with, how direct to be, how to push back, and when to ask questions. AgentTune's 43 starters are free under an MIT license.

### What is the difference between a system prompt and custom instructions?

Custom instructions are user-facing settings inside an app. A system prompt is a developer-level instruction sent through an API before the chat starts.

### What is the difference between a persona and communication preferences?

A persona asks the AI to act like a character; communication preferences set practical habits like answer-first ordering, length, and honest pushback.

### Why should I test instruction edits in a fresh chat?

Earlier messages in an open thread anchor the old tone. A fresh chat shows whether your updated rules actually changed how the model replies.

## What changed

- December 21, 2026 Renamed the Claude entry to match Claude's current Instructions box.

- September 25, 2026 First published with plain-English definitions for AI tuning and testing.

## Sources

- [OpenAI help on Custom Instructions and plan limits](https://help.openai.com/en/articles/8096356-chatgpt-custom-instructions)

- [AgentTune tests and their scoring rules](https://agent-tune.com/tests/)

- [AgentTune research hub](https://agent-tune.com/research)

## Keep going

- [Guide: How to give your AI a personality](https://agent-tune.com/guides/how-to-give-your-ai-a-personality)
- [Guide: The five open personality tests, explained](https://agent-tune.com/tests/)
- [Library: All 43 tuning files](https://agent-tune.com/library/)
