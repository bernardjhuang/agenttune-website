Source: https://agent-tune.com/tools/ai-writing-cliche-checker
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
[Tools](https://agent-tune.com/tools/) / Writing & style

# Why does my writing sound generic?

Start with the sample email or paste a draft. Spot familiar phrases, decide which ones earn their place and take a short writing preference back to your assistant.

Runs in your browser. 7 checks · English prose.

## Next

- [Which AI models write the most filler, and how to cut it](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models)
- [A conflict report for your instructions](https://agent-tune.com/tools/instruction-checker)
- [Can you beat our AI slop & sycophancy benchmark?](https://agent-tune.com/tests/ai-slop-sycophancy-challenge)

## Try cutting the first sentence

The sample email buries the only thing the reader can do differently. Read the message without the introduction. What information disappeared?

### Sample announcement

Great question! We’re excited to announce that we’ve streamlined the process to unlock a seamless experience.

You can now upload all your receipts together.

Let me know if you have any questions!

### One possible edit

You can now upload all your receipts at once.

Now the reader knows what changed. If you can verify a file limit or the screen where uploads begin, add it. Inventing a detail to make the announcement feel specific would make the edit worse.

## What the highlights mean

This checker looks for seven patterns from AgentTune’s writing study. It finds literal matches without interpreting intent. Keep any phrase that serves your reader.

| Pattern | What triggers it | Question to ask |
| --- | --- | --- |
| Opening | Familiar starts like “Certainly” and “Great question” | Would the next sentence be a stronger start? |
| Stock wording | A list of 22 terms such as “leverage” and “unlock”, plus some word endings | Is the word literal? Unlocking a door is precise. |
| Familiar contrast | Paired clauses around “just” or a reversal after a dash | Does the second half add a useful distinction? |
| Bold list labels | A Markdown bullet with a bold label followed by punctuation | Do the labels help a reader scan? |
| Dash | An em dash or two hyphens surrounded by spaces | Does the pause sound right aloud? |
| Offer or sign-off | Familiar phrases like “feel free to” anywhere in the text | Will the reader know exactly when to follow up? |
| Multiple exclamations | At least two exclamation marks in a passage | Does every sentence need that emphasis? |

A repeated phrase counts once toward the pattern total. The marked copy shows where the phrases occur. The suggested preference draws on the patterns present, leaving out the words you pasted.

## What we learned from 240 AI replies

On November 26, 2026, eight model versions completed ten tasks each across nine writing genres. Four models also tried four changes to the instructions. That gave us 80 baseline replies and 160 additional attempts.

Among the 80 baseline replies, the automated judge marked 24 as having a formulaic rhythm. Of those, 20 contained none of the study’s listed stock words. Searching for buzzwords alone would have missed them. One grader’s taste can differ from yours.

Consider the offer to follow up. Of 7 baseline replies flagged by that rule, 6 answered a request to politely turn down a demo while keeping the door open. Inviting the vendor to check back next quarter made sense.

## Can this tell whether a person wrote a passage?

No. As a check, we ran these rules on Jane Austen’s Pride and Prejudice. Six of 100 paragraphs triggered a highlight. All six had multiple exclamation marks. A rule about punctuation cannot establish who wrote the words or whether they need editing.

### How we checked the historical sample

On December 15, 2026, we used Project Gutenberg’s English plain text, book 1342. Starting with the first sentence of Chapter I, we split the text at blank lines and collapsed internal whitespace. We excluded blocks beginning with an opening square bracket and selected the first 100 paragraphs with at least 30 space-separated words.

Each paragraph ran through all seven checks independently. This sample comes from one novel and cannot estimate a general false-positive rate for modern emails or technical writing.

## Sources

- [Writing study across eight models](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models)

- [240 replies, text markers and judge ratings (JSON)](https://agent-tune.com/research/data/november-2026-ai-slop-fingerprint-results.json)

- [Jane Austen, Pride and Prejudice · Project Gutenberg](https://www.gutenberg.org/ebooks/1342)

- [Plain text used for the historical check](https://www.gutenberg.org/cache/epub/1342/pg1342.txt)

## Try next

- [Turn an editing rule into custom instructions](https://agent-tune.com/tools/custom-instructions-generator)

- [Find contradictions in your instructions](https://agent-tune.com/tools/instruction-checker)

- [Check the length of a reply](https://agent-tune.com/tools/ai-word-limit-test)

By [AgentTune](https://agent-tune.com/about) · Dec 15, 2026

[Read in Markdown](https://agent-tune.com/tools/ai-writing-cliche-checker.md)
