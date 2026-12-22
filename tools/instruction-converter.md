# Wrap your instructions for the app

> Answer: Add the right file name, a marked block for existing files, a JSON wrapper for APIs, and a limit check.
> MCP: `convert_instructions` formats or merges rules for a destination. Server: https://agent-tune.com/mcp

Source: https://agent-tune.com/tools/instruction-converter
[Home](https://agent-tune.com/) / [Free tools](https://agent-tune.com/tools/) / Instruction converter & merger
Free tool · Instruction converter & merger

Runs in your browser. Same logic for agents: MCP tool `convert_instructions`. [Read guide](https://agent-tune.com/guides/ai-coding-agent-rules-files-matrix) · [How we tested](https://agent-tune.com/methods)

## Choose a destination

- **Instructions to reuse** (your text): example "- State the result first. - Include the command you ran to verify the change."

- **Existing destination file (optional)** (your text): example "# Repository rules Run npm test before handing off changes."

Markdown only. Up to 100,000 characters. Existing content outside the AgentTune block is preserved. The markers are comments for files. Delete them when pasting into a settings box.

Convert and preview

Reset to example

## Your converted file

Paste into: **Choose where you will use it above.**

Copy the text, paste it where you keep your instructions, and test it on a real task.

- **Editable output** (your text)

Your output will appear here.

Copy output

Save file

Next: [check for conflicts](https://agent-tune.com/tools/instruction-checker) Too long to carry. Copy the output, then paste it into the next tool.

Clear this tool’s text and history

## How to use Instruction converter & merger

1. Paste the communication rules you want to move. Your wording is kept verbatim.
2. Pick the target format. For Markdown files (like CLAUDE.md or AGENTS.md), optionally paste your existing file to merge safely.
3. Copy or download the result and place it in the target app or repo.

## Example

Try the example. The original file keeps its test command, and two rules about reporting results appear in a marked section below it.

## Questions and limits

### Is conversion the same as guaranteed compatibility?

No. Choose plain text, a Markdown merge or an API instructions field. Check length limits and any file-specific settings in the target app.

### How does merging work?

The converter appends or updates a fenced agenttune:preferences block while keeping all build commands and repo rules outside that block untouched.

## Keep going

[CLAUDE.md vs AGENTS.md vs Cursor .mdc, Copilot & Windsurf](https://agent-tune.com/guides/ai-coding-agent-rules-files-matrix) explains the workflow. Compare defaults across [25 AI models](https://agent-tune.com/models/) or [For Agents](https://agent-tune.com/agents).

- [Custom instructions generator](https://agent-tune.com/tools/custom-instructions-generator) — Edit a reply style, start blank or combine 16 behaviors.
- [CLAUDE.md generator](https://agent-tune.com/tools/claude-md-generator) — Create concise repo testing, diff-scope, and package rules.
- [Instruction checker](https://agent-tune.com/tools/instruction-checker) — Find duplicate rules and wording worth revising.

## Exact file destinations & character limits

| Destination | Path or settings field | Limit |
| --- | --- | --- |
| ChatGPT Custom Instructions | Settings → Personalization → Custom Instructions | [1,500 for Free and Go, 5,000 on eligible plans](https://help.openai.com/en/articles/8096356-chatgpt-custom-instructions) |
| Claude Instructions | Settings → Your Claude → Instructions (older layout: Settings → Account → Instructions for Claude) | Keep everyday preferences brief. Move project details to the project. |
| OpenAI Codex | `AGENTS.md` / `~/.codex/AGENTS.md` | 32 KiB combined (`project_doc_max_bytes`) |
| Claude Code | `~/.claude/CLAUDE.md` | Bounded Markdown block |
| Cursor | `.cursor/rules/*.mdc` | Not supported here. Add the block by hand and keep frontmatter at the top of the .mdc file. |
