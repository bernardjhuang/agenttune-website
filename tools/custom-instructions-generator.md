# Custom instructions generator: your reply rules, ready to paste

> Answer: Pick a style, edit the rules and copy them into ChatGPT, Claude, Muse, Gemini or Grok. Choose an app, choose a starter or start blank, and review the exact text before copying it. ChatGPT custom instructions hold 1,500 characters on Free and Go, and 5,000 on Plus, Pro, Business, Enterprise and Education.
> MCP: `build_preferences` compiles the same preference rules to Markdown (all fields optional, defaults applied), then `convert_instructions` formats them for an app. Server: https://agent-tune.com/mcp

Source: https://agent-tune.com/tools/custom-instructions-generator

## Inputs and output

Choose ChatGPT, Claude, Meta Muse, Gemini, Grok or another Markdown destination. Start with shorter answers, editing, critique or planning. Advanced options add role, formatting and app-specific instructions.

## Shorter answers

```markdown
## How to reply to me
- Start with the answer.
- Keep routine replies under 120 words; expand only when I ask.
- Give one reason it matters.
- Flag anything that could change the answer.
```

## Test and undo

Back up existing text. Add only the rules you want. Ask the same question in a new chat and check the opening sentence. Remove your changes or restore your backup to undo.

## Where to paste your rules

| App | Where to paste | Limit and notes |
| --- | --- | --- |
| ChatGPT | Web and desktop: Settings → Personalization → Custom instructions → ChatGPT. Mobile: Settings → Customize ChatGPT. | [OpenAI lists](https://help.openai.com/en/articles/8096356-chatgpt-custom-instructions) 1,500 characters for Free and Go, and 5,000 for Plus, Pro, Business, Enterprise and Education. Inside a Project, its own instructions win a conflict. [ChatGPT guide](https://agent-tune.com/guides/chatgpt-personality-settings) |
| Claude | Your initials → Settings → Your Claude → Instructions. Older layout: Settings → Account → Instructions for Claude. | No published limit. They apply on web, iOS and Android. [Claude guide](https://agent-tune.com/guides/claude-personality) |
| Meta Muse | Assistant icon → Identity → Soul | No published limit. Names go in Identity.md and facts in Memory.md. [Muse guide](https://agent-tune.com/guides/muse-personality) · [OpenClaw’s three files](https://agent-tune.com/guides/openclaw-soul-md-user-md-identity-md) |
| Gemini | Web: Settings → Personal Intelligence → Instructions for Gemini. Phone: Menu → your profile picture → Personal Intelligence → Instructions for Gemini. | No published limit. [Gemini guide](https://agent-tune.com/guides/gemini-personality) |
| Grok | Settings → Customize Grok | No published limit. [Grok guide](https://agent-tune.com/guides/grok-personality-settings) |
| Copilot | Chat settings → Personalization → Custom instructions | [Copilot guide](https://agent-tune.com/guides/microsoft-copilot-custom-instructions-memory) |
| Coding agents | A rules file such as `~/.claude/CLAUDE.md`, `~/.codex/AGENTS.md`, `.cursor/rules/*.mdc`, `.devin/rules/` (Devin Desktop, formerly Windsurf) or `.clinerules/` | Codex reads up to 32,768 bytes of combined `AGENTS.md` files by default ([Codex guide](https://learn.chatgpt.com/docs/agent-configuration/agents-md)). Use the [CLAUDE.md generator](https://agent-tune.com/tools/claude-md-generator) or [compare rules files](https://agent-tune.com/guides/ai-coding-agent-rules-files-matrix). |

Not sure your text fits? [Count characters and bytes](https://agent-tune.com/guides/ai-custom-instructions-character-limits).

## If a rule seems ignored

Look for a second rule that pulls the other way, such as “Be concise” beside “Explain every detail.” Say when each one applies: “Be brief on routine questions. Explain tradeoffs on design questions.” The [instruction checker](https://agent-tune.com/tools/instruction-checker) flags duplicates and always/never rules. Project instructions and saved memories can also win. [See which rule wins in each app](https://agent-tune.com/guides/ai-instruction-precedence-overrides).

Web drafts are local and expire seven days after a saved edit. Imported rules stay in this tab. Sharing a prompt with an external assistant sends it to that service. Copies do not update your app automatically.

[Measure length](https://agent-tune.com/guides/ai-custom-instructions-character-limits) · [Compare archived replies](https://agent-tune.com/tools/instruction-test-bench) · [Evidence and limitations](https://agent-tune.com/research/does-personality-tuning-change-ai-answers)
