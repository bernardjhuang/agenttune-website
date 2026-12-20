Source: https://agent-tune.com/tools/ai-memory-reviewer
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
> **Agent & MCP equivalent:** Connect to `https://agent-tune.com/mcp` (Streamable HTTP, zero auth) to call `build_preferences`, `check_instructions`, `convert_instructions`, `list_roles`, `get_role`, or `get_free_tools` deterministically, or import `https://agent-tune.com/resources/tools/core.js` locally.

[Home](https://agent-tune.com/) / [Free tools](https://agent-tune.com/tools/) / AI memory export reviewer

Free tool · AI memory export reviewer

# A cleaned memory file, ready to move

Clean up a ChatGPT, Claude, or Meta Muse memory export locally in your browser. Uncheck duplicates, redact emails or API keys, and export only what you want to keep.

Runs in your browser. [Read guide](https://agent-tune.com/guides/muse-personality) · [How we tested](https://agent-tune.com/methods)

## Load and review a memory export

Memory export

Prefers short answers with bullets.
Prefers short answers with bullets.
Contact: sam@example.com
Works as a product manager and reviews roadmaps weekly.Up to 500,000 characters and 500 extracted entries. Import only what you need to review.

Import a text file

Text, Markdown or JSON · up to 500 KB, subject to the field’s character limit.

Review entries

Uncheck exact duplicates

Redact common patterns

Prepare selected entries

## Your cleaned memory

Paste into: **The memory field of your next app**

Read the cleaned text once more, then paste it into the app’s memory or custom instructions.

Editable output

Your output will appear here.

Copy output

Save file

Next: [check for conflicts](https://agent-tune.com/tools/instruction-checker)

Clear this tool’s text and history

## How to use AI memory export reviewer

- Paste or import a text, Markdown, or JSON memory file (up to 500 entries).
- Uncheck duplicate or outdated facts, edit wording inline, and click Redact common patterns to mask emails and keys.
- Click Prepare selected entries, review the clean text, and copy or download it.

## Example

Keep “I prefer concise Python examples with type hints,” uncheck stale one-off project notes, and redact an accidentally saved email address.

## Questions and limits

### Is my memory export uploaded?

No. Parsing, deduplication, and redaction happen entirely inside your browser tab. Nothing is sent to AgentTune or any external server.

### Can redaction find every private detail?

No. Pattern redaction catches emails, common token formats, and long digit strings, but it cannot catch every name, street address, or confidential project detail. Always read the final output before saving it elsewhere.

### Does JSON import preserve an export’s original structure?

No. It extracts text values into a flat checklist so you can curate a clean Markdown or plain-text memory file.

## Keep going

[Muse personality and memory files](https://agent-tune.com/guides/muse-personality) explains the workflow. Compare defaults across [25 AI models](https://agent-tune.com/models/) or [For Agents](https://agent-tune.com/agents).

- [Custom instructions generator](https://agent-tune.com/tools/custom-instructions-generator) — Edit a reply style, start blank or combine 16 behaviors.
- [CLAUDE.md generator](https://agent-tune.com/tools/claude-md-generator) — Create concise repo testing, diff-scope, and package rules.
- [Instruction checker](https://agent-tune.com/tools/instruction-checker) — Find duplicate rules and wording worth revising.

## What belongs in Memory vs. Custom Instructions

| Item type | Keep in Memory.md / Saved Memories | Move to Custom Instructions / Soul.md |
| --- | --- | --- |
| Durable personal facts | Role, primary stack, preferred spelling, timezone | — |
| Communication habits | Delete accidental "be shorter here" snippets | All rules for answer-first order, brevity, and pushback |
| Secrets & one-off tasks | Delete completely before migrating exports | Never store API keys, emails, or client secrets |
