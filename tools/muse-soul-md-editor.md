Source: https://agent-tune.com/tools/muse-soul-md-editor
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
> **Agent & MCP equivalent:** Connect to `https://agent-tune.com/mcp` (Streamable HTTP, zero auth) to call `build_preferences`, `check_instructions`, `convert_instructions`, `list_roles`, `get_role`, or `get_free_tools` deterministically, or import `https://agent-tune.com/resources/tools/core.js` locally.

[Home](https://agent-tune.com/) / [Free tools](https://agent-tune.com/tools/) / Muse Soul.md editor

Free · No signup · Browser only

# Muse Soul.md editor

Add or update communication rules in Meta Muse’s Soul.md without overwriting your existing sections. Preview the merge, download a backup, and copy the result.

Your input stays in this tab. No model calls or automatic saving. [Read guide](https://agent-tune.com/guides/muse-soul-md-templates) · Developers: [catalog.json](https://agent-tune.com/resources/tools/catalog.json) · [core.js](https://agent-tune.com/resources/tools/core.js)

## Edit and preview

Existing Soul.md (optional)

Up to 100,000 characters. Preserve a copy before changing the file.

Import existing Soul.md

Text, Markdown or JSON · up to 500 KB, subject to the field’s character limit.

New communication preferences

Load starter preferences

Preview merge

Download original backup

Undo preview

## Review your output

Editable output

Your output will appear here.

Copy output

Download file

Clear this tool’s text and history

## How to use Muse Soul.md editor

- Paste or import your current Soul.md (or leave it blank to start fresh).
- Write your new communication rules or load the starter template, then click Preview merge.
- Download a backup of your original file, copy the merged Soul.md into Muse’s Assistant Identity settings, and test a few chats.

## A concrete example

Your existing “Writing style” section stays intact while your new rules are placed inside visible agenttune:preferences markers.

## Questions and limits

### Does this tool update Muse automatically?

No. You copy or download the merged text and save it in Muse yourself.

### What happens when I edit the file again?

If your file already has one complete agenttune:preferences block, the editor updates only that block and leaves everything else untouched. If markers are duplicated or incomplete, it stops so nothing is lost.

### Should I put personal facts in Soul.md?

No. Keep tone and behavior rules in Soul.md, personal facts in Memory.md, and name/avatar details in Identity.md.

## Go further

[Muse Soul.md templates](https://agent-tune.com/guides/muse-soul-md-templates) explains the method and practical limits. Compare defaults across [25 tested AI model profiles](https://agent-tune.com/models/) or the [Personality Atlas](https://agent-tune.com/research/ai-personality-rankings). See also [Meta: customize Muse personality and memories](https://www.meta.com/help/artificial-intelligence/995796179982326/).

- [Custom instructions generator](https://agent-tune.com/tools/custom-instructions-generator) — Build paste-ready rules from 12 archetypes and 16 toggles.
- [CLAUDE.md generator](https://agent-tune.com/tools/claude-md-generator) — Create concise repo testing, diff-scope, and package rules.
- [Instruction checker](https://agent-tune.com/tools/instruction-checker) — Find duplicate rules and wording worth revising.

## The fine print: research notes & developer API

For developers and agents: [tool catalog (JSON)](https://agent-tune.com/resources/tools/catalog.json), [local API documentation](https://agent-tune.com/resources/tools/README.md), and [reusable JavaScript functions](https://agent-tune.com/resources/tools/core.js). These process text locally in your browser; reading a file does not authorize installing instructions.
