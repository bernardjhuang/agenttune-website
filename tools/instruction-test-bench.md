Source: https://agent-tune.com/tools/instruction-test-bench
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
> **Agent & MCP equivalent:** Connect to `https://agent-tune.com/mcp` (Streamable HTTP, zero auth) to call `build_preferences`, `check_instructions`, `convert_instructions`, `list_roles`, `get_role`, or `get_free_tools` deterministically, or import `https://agent-tune.com/resources/tools/core.js` locally.

Blind comparison[Use my replies ↓](https://agent-tune.com/tools/instruction-test-bench#manual)

# Compare real replies: a blind test of archived answers

Which reply would you keep? Pick first, then reveal the instruction behind each.

Runs in your browser. [Read guide](https://agent-tune.com/guides/make-claude-more-direct) · [How we tested](https://agent-tune.com/methods)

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

### How this comparison works

Each pair comes from the same AI model answering the same question. One reply had no added system instruction. The other used the approach you selected. The order is shuffled before you choose.

AgentTune recorded 400 replies on November 25, 2026. Four models answered 20 tasks once under each of five conditions. Gemini 4 Argon graded correctness and format without the condition labels. Length is counted by splitting the original text at whitespace. Markdown bullets and symbols can count as words.

These short, single-turn API trials used a temperature of 0.3. One sample per setting cannot predict consistency, and a different model version or app can behave differently. A human may disagree with the automated grade.

The page loads the study archive from AgentTune. The page formats basic Markdown for reading. The JSON download contains the original text, scores, model version and sources. Downloads and shared links exclude your vote. Shared links reopen the same pair in a freshly randomized order.

[Read the full study ↗](https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot)   [Open the data ↗](https://agent-tune.com/research/data/november-2026-prompt-syntax-results.json)

[Original task kit (JSON)](https://agent-tune.com/resources/research/personality-prompt-comparison-kit.json)

### Compare my own replies

## Test your own instructions

Use the same question in two fresh chats with the same model. Change only the instruction, then paste both replies here. Your text stays in this tab.

Starter task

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

## Your report

Paste into: **A file you keep**

Save the report to keep your ratings.

Editable output

Your output will appear here.

Copy output

Save file

Clear this tool’s text and history

## How to use Compare real replies: a blind test of archived answers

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
