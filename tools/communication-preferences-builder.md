# Your instructions, from your preferences

> Answer: Pick how much detail, warmth, and pushback you want from your AI. Review the plain-English rules and copy them into ChatGPT, Claude, Muse, or your coding agent.
> MCP: `build_preferences` compiles the same preference rules to Markdown (all fields optional, defaults applied). Server: https://agent-tune.com/mcp

Source: https://agent-tune.com/tools/communication-preferences-builder
[Home](https://agent-tune.com/) / [Free tools](https://agent-tune.com/tools/) / Communication preferences builder
Free tool · Communication preferences builder

Runs in your browser. Same logic for agents: MCP tool `build_preferences`. [Read guide](https://agent-tune.com/guides/chatgpt-custom-instructions-examples) · [How we tested](https://agent-tune.com/methods)

## Choose your preferences

- **How much detail?** (choose one): Brief, with room to expand | Answer plus useful reasoning | Detailed explanations and examples (default: Brief, with room to expand)

- **Tone** (choose one): Direct and plain | Warm and calm | Neutral and professional (default: Direct and plain)

- **Format** (choose one): Adapt to the task | Short paragraphs | Bullets and steps (default: Adapt to the task)

- **Feedback** (choose one): Candid challenges with evidence | Gentle concerns and alternatives | Tradeoffs and a recommendation (default: Candid challenges with evidence)

- **Clarifying questions** (choose one): Ask when it changes the result | Clarify the key ambiguity early (default: Ask when it changes the result)

- **Anything else? (optional)** (your text)

Include working preferences, not passwords or private account details.

Build my instructions

## Your instructions

Paste into: **Choose where you will use it above.**

Copy the text, paste it where you keep your instructions, and test it on a real task.

- **Editable output** (your text)

Your output will appear here.

Copy output

Save file

Next: [check for conflicts](https://agent-tune.com/tools/instruction-checker) · [convert to another app](https://agent-tune.com/tools/instruction-converter) Too long to carry. Copy the output, then paste it into the next tool.

Clear this tool’s text and history

## How to use Communication preferences builder

1. Pick your preferred detail level, tone, format, and feedback style.
2. Choose where you will paste the rules and click Build. Edit any line in your own words.
3. Back up your current instructions, paste the new block, and test it on two or three real tasks.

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

In our 400-reply syntax study, short behavioral rules cut reply length roughly in half (26.3 vs. 52.8 words) against vague adjectives such as "be smart and direct". Accuracy was 80 of 80 vs. 79 of 80, a gap too small to call. Each menu above generates explicit rules rather than adjectives.

| Setting | High-leverage choice | What changes in output |
| --- | --- | --- |
| Detail | Brief, with room to expand | Puts the answer in sentence 1 while keeping complex explanations available on demand. |
| Feedback | Candid challenges with evidence | 14 of the 25 models score 44 or higher on Agreeableness (range 30 to 49.5 of 50). A blunt rule can backfire: in our pushback test an always-push-back rule cut acceptance of valid corrections to 84.4%. Check this setting on a real task. |
| Clarifying questions | Ask when it changes the result | Prevents both unnecessary permission loops and silent guessing on ambiguous scope. |
