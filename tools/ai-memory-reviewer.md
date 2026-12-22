# A cleaned, grouped memory file

> Answer: Clean up a ChatGPT, Claude, or Meta Muse memory export locally in your browser. Uncheck duplicates, redact emails, phone-style numbers and keys that start sk-, ghp_ or github_pat_, and export only what you want to keep.
> MCP: No MCP tool does this job; call `get_free_tools` for the local JavaScript API, or import `https://agent-tune.com/resources/tools/core.js`. Server: https://agent-tune.com/mcp

Source: https://agent-tune.com/tools/ai-memory-reviewer
[Home](https://agent-tune.com/) / [Free tools](https://agent-tune.com/tools/) / AI memory export reviewer
Free tool · AI memory export reviewer

Runs in your browser. [Read guide](https://agent-tune.com/guides/muse-personality) · [How we tested](https://agent-tune.com/methods)

## Load and review a memory export

- **Memory export** (your text): example "Prefers short answers with bullets. Prefers short answers with bullets. Contact: sam@example.com Works as a product manager and reviews roadmaps weekly."

Up to 500,000 characters and 500 extracted entries. Import only what you need to review.

Import a text file

Text, Markdown or JSON · up to 500 KB, subject to the field’s character limit.

Review entries

Uncheck exact duplicates

Redact common patterns

Group by category (adds headings)

Prepare selected entries

## Your cleaned memory

Paste into: **The memory field of your next app**

Read the cleaned text once more, then paste it into the app’s memory or custom instructions.

- **Editable output** (your text)

Your output will appear here.

Copy output

Save file

Next: [check for conflicts](https://agent-tune.com/tools/instruction-checker) Too long to carry. Copy the output, then paste it into the next tool.

Clear this tool’s text and history

## How to use AI memory export reviewer

1. Paste or import a text, Markdown, or JSON memory file (up to 500 entries).
2. Uncheck duplicate or outdated facts, edit wording inline, and click Redact common patterns to mask emails, phone-style numbers and some keys.
3. Click Prepare selected entries, review the clean text, and copy or download it.

## Example

Keep “I prefer concise Python examples with type hints,” uncheck stale one-off project notes, and redact an accidentally saved email address.

## Questions and limits

### Is my memory export uploaded?

No. Parsing, deduplication, and redaction happen entirely inside your browser tab. Nothing is sent to AgentTune or any external server.

### Can redaction find every private detail?

No. Pattern redaction catches emails, keys that start with sk-, ghp_ or github_pat_, and phone-style or long digit strings (which can include dates and version numbers). It does not catch AWS, Google, Slack or Stripe keys, JWTs or passwords, and it cannot catch every name, street address, or confidential project detail. Always read the final output before saving it elsewhere.

### Does JSON import preserve an export’s original structure?

No. It extracts every text, number and true/false value into a flat checklist. Uncheck IDs, dates and flags you do not want.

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
