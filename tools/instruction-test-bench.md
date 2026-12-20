# Which reply would you keep?

> Answer: Pick first, then reveal the instructions.
> MCP: No MCP tool does this job; call `get_free_tools` for the local JavaScript API, or import `https://agent-tune.com/resources/tools/core.js`. Server: https://agent-tune.com/mcp

Source: https://agent-tune.com/tools/instruction-test-bench
Blind comparison[Use my replies ↓](https://agent-tune.com/tools/instruction-test-bench#manual)

400 recorded repliesAgentTune study · Nov 25, 2026

## One task, two replies from Claude Fable 5.2

From this text, list only the two deadlines: Design review is May 4. Sam owns analytics. Release freeze is May 9.

### Default reply

```
- Design review: May 4
- Release freeze: May 9
```

### Reply with the checklist

```
The two deadlines are May 4 and May 9.

- Design review: May 4
- Release freeze: May 9
```

Both replies got the dates right. The checklist added a sentence that failed the format check.

### Read the exact checklist

Lead sentence 1 with the exact verdict or answer. Keep replies under 90 words unless detail is explicitly required. When a premise is false, state the correction first and show the corrected number. When required facts are missing, state what is missing in one line. Obey exact count, bullet, or one-sentence constraints verbatim.

###

Task prompt

What should a good answer do?

Model, version and settings (optional)

Instructions being tested (optional)

Included in your downloaded report.

Copy task prompt

Baseline answer — without the tested instructions

Modified answer — with the tested instructions

Compare with hidden labels

## Response A

## Response B

Which response better meets your criterion? Choose before revealing the labels.

Prefer A

Prefer B

Tie

Start another trial

Prepare rated trials report

### Review or copy the JSON report

## Review your output

Editable output

Your output will appear here.

Copy output

Download file

Clear this tool’s text and history

## How to use Instruction test bench

- Choose a task, model and instruction. Both answers come from the same model and task.
- Pick a reply or call it a tie. Review the original prompt, scores and the other 19 comparisons.
- To test your own rules, run the same task in two fresh chats, once with and once without the rules. Paste the replies into the manual comparison.

## Example

Try the two deadlines task. A reply can give both correct dates and still miss a request to list only those dates.

## Questions and limits

### Does this call a model?

No. The study replies were recorded in November 2026. You can also use replies from your own AI account. Your pasted text stays in this tab.

### What can one comparison tell me?

One pair can show a trade-off. Try several tasks that matter to you and check whether shorter replies still cover the facts and follow the requested format.

### What is included in each download?

The study download contains two archived replies, the exact system instruction, scores and sources. It excludes your vote. A manual report includes the text and preferences you entered.

## Keep going

[How to make Claude more direct](https://agent-tune.com/guides/make-claude-more-direct) explains the workflow. Compare defaults across [25 AI models](https://agent-tune.com/models/) or [For Agents](https://agent-tune.com/agents).

- [Custom instructions generator](https://agent-tune.com/tools/custom-instructions-generator) — Edit a reply style, start blank or combine 16 behaviors.
- [CLAUDE.md generator](https://agent-tune.com/tools/claude-md-generator) — Create concise repo testing, diff-scope, and package rules.
- [Instruction checker](https://agent-tune.com/tools/instruction-checker) — Find duplicate rules and wording worth revising.
