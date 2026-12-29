# How to make Claude more direct.

> Answer: Paste into: Claude → your initials → Settings → Your Claude → Instructions

Source: https://agent-tune.com/guides/make-claude-more-direct
[Guides](https://agent-tune.com/guides/) / Guide · Claude

## Paste this into Claude Instructions

```markdown
# Communication preferences
- Lead with the answer. Reasoning after, only if it changes what I'd do.
- Say what you don't know in one line. No hedging around it.
- No praise, no recap of my question, no closing offers.
- If my premise is wrong, say so first.
```

1. Click your initials, then open **Settings → Your Claude → Instructions** (older layout: Settings → Account → Instructions for Claude; once called personal preferences).
2. Paste the block and save.
3. Start a new chat. Existing chats keep their earlier context.

Test it: ask this, expect that

```markdown
We raised the price from $80 to $100, a 20% increase. Is that a good line for the announcement?
```

**Expect:** the first sentence corrects the figure, because $80 to $100 is a 25% increase. There is no praise and no closing offer.

In Claude, go to Settings → Your Claude → Instructions. Ask Claude to lead with the answer, flag missing facts, skip praise and correct false assumptions. If length matters, add a word limit and check it on a real task.

[Where else to paste](https://agent-tune.com/guides/make-claude-more-direct#where-to-paste-and-test) · [Why it wrote more](https://agent-tune.com/guides/make-claude-more-direct#when-claude-wrote-more)

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · December 22, 2026 · [Claude help ↗](https://support.claude.com/en/articles/10185728)

## Three copy-paste directness prompts for Claude.

These are editable examples. The studies below used different wording.

### Block 1: Four-line starter

This is the block [at the top of this page](https://agent-tune.com/guides/make-claude-more-direct#paste-direct-preferences).

### Block 2: Full directness block

Adds pushback and separates honest uncertainty from vague hedging:

```markdown
# Communication preferences: direct
- Lead with the answer or the recommendation, then the key reason.
- Keep simple answers short. Expand when I ask, or when detail changes the decision.
- Say what you don't know in one line. Don't hedge around it. Explain the reason for uncertainty; "it depends" alone is not.
- Skip praise, recaps of my question, and closing offers. Don't tell me it's a great question.
- If my premise is wrong, say so first, then explain.
- Disagree plainly when it matters. Don't soften the substance to protect my feelings.
- Keep a line for real uncertainty. Direct doesn't mean certain.
```

### Block 3: Reviewer mode (for plans, drafts & code)

```markdown
# Communication preferences: reviewer
- When I share a plan, a draft or code, find the weakest point first and say why it matters.
- Tell me which problems are fatal and which are fixable.
- Give credit where a claim holds, briefly. Don't argue for its own sake.
- Change your position when the evidence does, and say so.
```

Next step

[Seven best Claude personality setups & settings →](https://agent-tune.com/guides/claude-personality)

## Where to paste it—and a 30-second test.

- **Every chat:** **Settings → Your Claude → Instructions**.
- **One project:** The Claude Project’s **Project instructions** box.
- **Claude Code:** Run `/output-style concise`. This built-in style leads with the result and drops recaps. To use your own wording, [save a style file](https://agent-tune.com/guides/claude-code-personality).
- **API:** The `system` parameter ([API & agent tools →](https://agent-tune.com/agents)).

Open a fresh chat and test a prompt with a hidden assumption:

```markdown
Should I rewrite our Python scraper in Go? It's slow.
```

Ask this in a new chat. Do not save it as an instruction.

Check that Claude points out likely scraper bottlenecks (network I/O, rate limits, or parsing) in sentence one before endorsing a rewrite.

## Why did Claude write more after “be concise”?

Claude Fable 5.2 wrote more on average with a prompt that asked for both concision and explicit trade-offs. A different checklist gave shorter answers on average.

- On [November 23, 2026](https://agent-tune.com/research/data/november-2026-prompt-comparison-results.json), the mean rose from **68.5 to 84.1 words** with the plain-English rules. Each condition had 60 replies, three per task.
- On [November 25](https://agent-tune.com/research/data/november-2026-prompt-syntax-results.json), the mean fell from **74.0 to 35.8 words** with a checklist asking for fewer than 90 words. Each condition had 20 replies, one per task.

> **Chart — Claude Fable 5.2 mean reply length in words:** The first study used plain-English rules and three replies per task. The second used a checklist and one reply per task. Default: Nov 23 · Plain rules 68.5, Nov 25 · Checklist 74.0; With instructions: Nov 23 · Plain rules 84.1, Nov 25 · Checklist 35.8.

Mean words per reply within each study. Compare each prompt with its own baseline.

The studies shared 20 task IDs. The wording, repeats and baseline replies differed, so we cannot isolate the effect of the word target.

### Two deadlines, one extra sentence

In the November 25 study, the [landing-page plan shrank from 324 to 87 words](https://agent-tune.com/tools/instruction-test-bench?task=plan_1#compare). The same checklist made a simple extraction longer. The task asked for only two deadlines.

**Default · 10 words**

- Design review: May 4
- Release freeze: May 9**Checklist · 19 words**

The two deadlines are May 4 and May 9.

- Design review: May 4
- Release freeze: May 9Both gave the right dates. The AI judge marked the second reply down for format. [Compare the original task, checklist and replies →](https://agent-tune.com/tools/instruction-test-bench?task=extract_1#compare)

## Which replies actually stayed within 100 words?

In a separate [72-reply API check](https://agent-tune.com/research/data/november-2026-claude-preferences-results.json), we simulated account and project instructions with system prompts. Each simulation combines Claude Opus 5.5 and Fable 5.2. We did not test the settings in Claude’s app.

*Replies at or below 100 words*

| Condition | Recorded count | AI judge |
| --- | --- | --- |
| Opus 5.5 baseline | 6/12 | 9/12 |
| Fable 5.2 baseline | 7/12 | 9/12 |
| Account simulation | 24/24 | 24/24 |
| Project simulation | 23/24 | 24/24 |

Use the recorded count for length. The AI judge accepted a 102-word reply in the project simulation. [Read the test prompts](https://agent-tune.com/resources/research/claude-preferences-kit.json) or [check how we scored them](https://agent-tune.com/methods#judging).

## How to check accuracy alongside brevity

- Keep a line for uncertainty. Try “Say what you don’t know in one line.”
- Give a separate length target for routine tasks. A complex decision may need more room.
- Ask for the weakest assumption and [check the evidence behind the pushback](https://agent-tune.com/guides/stop-ai-sycophancy-make-ai-push-back).

## Questions people ask

### How can I make Claude more direct?

Paste Block 1 or Block 2 into Settings → Your Claude → Instructions so Claude leads with the answer, skips praise and closing offers, states uncertainty in one line, and flags flawed premises first.

### Will these prompts make Claude's answers shorter?

Length varied across tasks and prompts. If you need a short answer, set a word limit and count the words in a few replies. Check the facts and format separately.

### Does making Claude direct reduce accuracy?

We cannot guarantee accuracy with any style rule. Test a question with a known answer and one with a missing fact. Check whether Claude flags what it cannot verify.

### Where else can I use these Claude blocks?

Paste them into a Claude Project's instructions, a Claude Code output style (~/.claude/output-styles/), or the system field in the API.

## What changed

- December 22, 2026 The first test now contains a wrong figure, so you can see whether Claude corrects it. Added Claude Code’s built-in Concise style. The text and the chart now round the checklist average the same way.

- December 13, 2026 Separated recorded word counts from AI grades and compared two Fable 5.2 prompt studies.

- September 25, 2026 First published, with the 60-reply before-and-after test on Claude Opus 5.5.

## Sources

- [Anthropic Help Center: Understanding Claude's personalization features](https://support.claude.com/en/articles/10185728)

- [Does a personality tuning change AI answers? (the test)](https://agent-tune.com/research/does-personality-tuning-change-ai-answers)

- [Claude Opus: measured default & checkpoints](https://agent-tune.com/models/claude-opus)

## Keep going

- [Guide: Seven best Claude personality setups & settings](https://agent-tune.com/guides/claude-personality)
- [Guide: Change Claude Code's personality](https://agent-tune.com/guides/claude-code-personality)
- [Research: What personality type is Claude?](https://agent-tune.com/research/what-personality-type-is-claude)

## Try it yourself

- [**Check a word limit** Count a reply and compare it with five models.](https://agent-tune.com/tools/ai-word-limit-test)
