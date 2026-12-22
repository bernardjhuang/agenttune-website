# A report on duplicates and rigid rules in your instructions

> Answer: Spot exact duplicate lines, rigid always/never rules and one common clash, brevity against full detail, in your prompt files. Every flag shows the line and the rule that triggered it.
> MCP: `check_instructions` runs the same lint on pasted text. Server: https://agent-tune.com/mcp

Source: https://agent-tune.com/tools/instruction-checker
[Home](https://agent-tune.com/) / [Free tools](https://agent-tune.com/tools/) / Instruction checker
Free tool · Instruction checker

Runs in your browser. Same logic for agents: MCP tool `check_instructions`. [Read guide](https://agent-tune.com/guides/how-to-give-your-ai-a-personality) · [How we tested](https://agent-tune.com/methods)

## Check your instructions

- **Instructions to review** (your text): example "Always be concise. Explain every detail of every decision. Use plain language. Use plain language. Never mention uncertainty."

Up to 20,000 characters. Text stays in this browser tab.

Check instructions

Reset to example

Remove selected duplicates

## Your reviewed text

Paste into: **Wherever you keep these instructions**

Remove the flagged lines you agree with, then paste the text back into your app or file. Test it on two or three real tasks.

- **Editable output** (your text)

Your output will appear here.

Copy output

Save file

Next: [convert to another app](https://agent-tune.com/tools/instruction-converter) Too long to carry. Copy the output, then paste it into the next tool.

Clear this tool’s text and history

## How to use Instruction checker

1. Paste your Custom Instructions, system prompt, CLAUDE.md, or AGENTS.md text.
2. Click Check instructions and review the flagged lines.
3. Remove exact duplicates with one click, scope any conflicting rules, and test the cleaned prompt on real tasks.

## Example

“Always be concise” plus “Explain every detail” triggers a conflict warning. Scoping the rule—such as “Be brief on routine lookups; explain tradeoffs on architecture choices”—fixes the clash.

## Questions and limits

### What does the instruction checker detect?

It flags duplicate lines, blanket always/never rules, requests to hide uncertainty or bypass safety checks, paragraphs over 400 characters, and one common clash: brevity words such as “concise” against “exhaustive”, “comprehensive” or “every detail.” It does not find other contradictions.

### Is a clean result proof that a prompt is safe or effective?

No. This tool runs deterministic text checks in your browser. Always review the full prompt and test real model replies.

## Keep going

[How to give your AI a personality (rules that stick)](https://agent-tune.com/guides/how-to-give-your-ai-a-personality) explains the workflow. Compare defaults across [25 AI models](https://agent-tune.com/models/) or [For Agents](https://agent-tune.com/agents).

- [Custom instructions generator](https://agent-tune.com/tools/custom-instructions-generator) — Edit a reply style, start blank or combine 16 behaviors.
- [CLAUDE.md generator](https://agent-tune.com/tools/claude-md-generator) — Create concise repo testing, diff-scope, and package rules.
- [Muse Soul.md editor](https://agent-tune.com/tools/muse-soul-md-editor) — Preview changes to Muse Soul.md and back up your original.

## Which rule would you miss?

Pick the last rule in your draft. Write one question that would make a failure obvious. Run it in a fresh chat before and after removing a duplicate, then [compare the two replies](https://agent-tune.com/tools/instruction-test-bench#manual).

In our [rule-count study](https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle), 44 of 48 replies passed all three checks with five rules. With 75 rules, 38 of 48 passed. The experiment did not establish a universal cutoff. [Check your character or byte limit](https://agent-tune.com/guides/ai-custom-instructions-character-limits).

## Try it yourself

- [**Find generic phrasing** Check a draft for patterns you might want to edit.](https://agent-tune.com/tools/ai-writing-cliche-checker)
