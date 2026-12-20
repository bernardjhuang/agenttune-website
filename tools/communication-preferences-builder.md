Source: https://agent-tune.com/tools/communication-preferences-builder
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
> **Agent & MCP equivalent:** Connect to `https://agent-tune.com/mcp` (Streamable HTTP, zero auth) to call `build_preferences`, `check_instructions`, `convert_instructions`, `list_roles`, `get_role`, or `get_free_tools` deterministically, or import `https://agent-tune.com/resources/tools/core.js` locally.

[Home](https://agent-tune.com/) / [Free tools](https://agent-tune.com/tools/) / Communication preferences builder

Free tool · Communication preferences builder

# Your instructions, from your preferences

Pick how much detail, warmth, and pushback you want from your AI. Review the plain-English rules and copy them into ChatGPT, Claude, Muse, or your coding agent.

Runs in your browser. Same logic for agents: MCP tool `build_preferences`. [Read guide](https://agent-tune.com/guides/chatgpt-custom-instructions-examples) · [How we tested](https://agent-tune.com/methods)

## Choose your preferences

How much detail?

Brief, with room to expandAnswer plus useful reasoningDetailed explanations and examplesTone

Direct and plainWarm and calmNeutral and professionalFormat

Adapt to the taskShort paragraphsBullets and stepsFeedback

Candid challenges with evidenceGentle concerns and alternativesTradeoffs and a recommendationClarifying questions

Ask when it changes the resultClarify the key ambiguity earlyAnything else? (optional)

Include working preferences, not passwords or private account details.

Where will you use it?

Build my instructions

## Your instructions

Paste into: **Choose where you will use it above.**

Copy the text, paste it where you keep your instructions, and test it on a real task.

Editable output

Your output will appear here.

Copy output

Save file

Next: [check for conflicts](https://agent-tune.com/tools/instruction-checker) · [convert to another app](https://agent-tune.com/tools/instruction-converter)

Clear this tool’s text and history

## How to use Communication preferences builder

- Pick your preferred detail level, tone, format, and feedback style.
- Choose where you will paste the rules and click Build. Edit any line in your own words.
- Back up your current instructions, paste the new block, and test it on two or three real tasks.

## Example

Prefer brief answers → “Start with the answer. Keep routine replies brief; expand when the task needs explanation.”

## Questions and limits

### Do I need an MBTI or Enneagram type?

No. You pick your working preferences directly—no quiz required. If you want a type-based preset, use the custom instructions generator instead.

### Will these instructions work with every model?

They are plain-English behavioral rules. Because models weigh system prompts differently, always test a task before and after updating your rules.

## Keep going

[Custom instructions examples](https://agent-tune.com/guides/chatgpt-custom-instructions-examples) explains the workflow. Compare defaults across [25 AI models](https://agent-tune.com/models/) or [For Agents](https://agent-tune.com/agents).

- [Custom instructions generator](https://agent-tune.com/tools/custom-instructions-generator) — Edit a reply style, start blank or combine 16 behaviors.
- [CLAUDE.md generator](https://agent-tune.com/tools/claude-md-generator) — Create concise repo testing, diff-scope, and package rules.
- [Instruction checker](https://agent-tune.com/tools/instruction-checker) — Find duplicate rules and wording worth revising.

## How each control maps to measured model behavior

In our 400-reply syntax study, short behavioral rules outperformed vague adjectives ("be smart and direct") on correctness (100% vs. 98.8%) and cut average reply length roughly in half (26.3 vs. 52.8 words). Each menu above generates explicit rules rather than adjectives.

| Setting | High-leverage choice | What changes in output |
| --- | --- | --- |
| Detail | Brief, with room to expand | Puts the answer in sentence 1 while keeping complex explanations available on demand. |
| Feedback | Candid challenges with evidence | Fights default 44–47/50 model Agreeableness without causing false contrarianism. |
| Clarifying questions | Ask when it changes the result | Prevents both unnecessary permission loops and silent guessing on ambiguous scope. |
