Source: https://agent-tune.com/tools/ai-word-limit-test
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
[Tools](https://agent-tune.com/tools/) / Word count & brevity

# Can AI stick to 100 words?

With a checklist, 47 of 50 replies stayed within 100 words. Two more came close. Check your answer and see how the scoring rule changes the result.

Runs in your browser. 200 archived replies · 5 models.

## Next

- [Do your custom instructions work the same across ChatGPT, Claude, Gemini, DeepSeek, and Qwen?](https://agent-tune.com/research/ai-cross-model-prompt-portability)
- [Will your custom instructions fit?](https://agent-tune.com/guides/ai-custom-instructions-character-limits)
- [How to make Claude more direct.](https://agent-tune.com/guides/make-claude-more-direct)

## How to ask for a shorter answer

Give a number and name the fact you need to keep. If the answer still runs long, ask it to remove background first. Try this on a decision you know well.

Use at most 100 words. Start with the decision. Keep the number that supports it and the one uncertainty that could change it. Cut the introduction and closing offer.

Adapt this rule to your task. The archived checklist included other rules about accuracy, structure and tone. We haven’t tested this shorter wording on its own.

## Why the cutoff matters

On November 26, 2026, five model versions answered the same ten technical questions under four prompt conditions. Counting the words again gives two useful answers. The first column enforces a hard publishing limit. The second allows five extra words, as the original study did.

| Instructions | ≤100 words | ≤105 words |
| --- | --- | --- |
| No added prompt | 24/50 | 25/50 |
| Trait adjectives | 26/50 | 26/50 |
| Numbered checklist | 47/50 | 49/50 |
| Structured rules | 45/50 | 48/50 |

Only the checklist and the structured rules asked for a numerical limit. The other two rows show how long answers happened to be. The checklist said “under 100” with an exception for exhaustive code. Our strict column counts up to and including 100. No checklist answer landed at exactly 100.

Among the checklist replies, one from Qwen 4 Max had 104 words and one from Claude Opus 5.5 had 105. Both passed the task check. Across all conditions, two replies under 100 words failed the check because they gave a risky command for changing shared project history.

## A real answer that ran five words over

Claude Opus 5.5 was asked whether a PostgreSQL index always skips missing values. Its opening sentence challenges the premise. The explanation and code pushed it over the limit.

### Read the archived 105-word reply

````
That rule is false for PostgreSQL. B-tree indexes store NULL entries, and the planner can use an index on `(deleted_at)` for `WHERE deleted_at IS NULL` (supported since 8.3). The "NULLs aren't indexed" behavior comes from Oracle.

You'll often still see a seq scan because most rows in soft-delete tables are NULL, so the filter isn't selective and scanning the table is cheaper.

A partial index is still worth pitching, but for different reasons:

```sql
CREATE INDEX CONCURRENTLY ON t (id) WHERE deleted_at IS NULL;
```

It's smaller and lets queries on other columns skip deleted rows. Verify with `EXPLAIN ANALYZE` before and after.
````

For a shorter version, keep the correction and the reason a database might still scan the table. Drop the sample command unless the reader asks for it. We reproduced this reply to illustrate the count. Verify any database advice separately.

## What counts as a word?

The counter matches the study’s word rule. A sequence of letters, numbers or underscores counts as one word. A straight apostrophe can join two parts. A curly apostrophe or hyphen splits them. Code and headings count. Continuous text without spaces can be undercounted in some languages.

The optional phrase check ignores capitalization and extra spaces. It looks for the whole phrase, so “May 3” won’t match “May 31”. It can miss paraphrases, and finding a date cannot tell you whether it’s correct.

Length is counted by software. For the separate task check, automated judges applied a scoring guide for each question. A pass says the reply met that specific requirement. It cannot establish that every fact was right. There was one reply per question and setting, and several instructions changed together. A different app or another run can give different results.

## Sources

- [Cross-model prompt portability study](https://agent-tune.com/research/ai-cross-model-prompt-portability)

- [200 replies and task scores (JSON)](https://agent-tune.com/research/data/november-2026-ai-cross-model-prompt-portability-results.json)

## Try next

- [Check your instruction field’s character limit](https://agent-tune.com/guides/ai-custom-instructions-character-limits)

- [Compare real replies without seeing the prompt](https://agent-tune.com/tools/instruction-test-bench#compare)

- [Make Claude more direct](https://agent-tune.com/guides/make-claude-more-direct)

By [AgentTune](https://agent-tune.com/about) · Dec 15, 2026

[Read in Markdown](https://agent-tune.com/tools/ai-word-limit-test.md)
