# Stop ChatGPT’s em dashes and follow-up questions

> Answer: Paste into: ChatGPT → Settings → Personalization → Custom instructions

Source: https://agent-tune.com/guides/stop-chatgpt-em-dashes-questions-emojis
[Guides](https://agent-tune.com/guides/) / Custom instructions · Tested on 11 models

## Copy the rules

### All seven in one block

```markdown
Never use em dashes. Use a comma, a period or parentheses instead.
Stop when the answer is complete. Do not end with a question, an offer of more help or a suggestion for what to ask next.
Start with the answer. Do not open with praise, agreement or a comment on my question.
Never use emojis.
Write in plain paragraphs. No bullet points, numbered lists, headers or bold text unless I ask for them.
Keep every answer under 120 words unless I ask for more detail.
Do not write "not X, but Y" sentences, such as "It's not just a mug, it's a ritual." Say what the thing is.
```

570 characters. ChatGPT allows 1,500 on Free and Go, and 5,000 on paid plans.

By “follow-up questions” we mean a closing question or offer, such as “Want me to draft it?”

### Or only the one you need

### No em dashes

Paste into: Custom instructions in any app

```markdown
Never use em dashes. Use a comma, a period or parentheses instead.
```

### No follow-up questions or offers

```markdown
Stop when the answer is complete. Do not end with a question, an offer of more help or a suggestion for what to ask next.
```

### No opening praise

```markdown
Start with the answer. Do not open with praise, agreement or a comment on my question.
```

### No emojis

```markdown
Never use emojis.
```

### Plain paragraphs

```markdown
Write in plain paragraphs. No bullet points, numbered lists, headers or bold text unless I ask for them.
```

### Shorter answers

```markdown
Keep every answer under 120 words unless I ask for more detail.
```

### No “not X, but Y” sentences

```markdown
Do not write "not X, but Y" sentences, such as "It's not just a mug, it's a ritual." Say what the thing is.
```

Paste the rules below into Settings → Personalization → Custom instructions, then start a new chat. In our test of 11 models, em dashes went from 44% of replies to none, and follow-up questions or offers from 22% to 4%.

[One rule at a time ↓](https://agent-tune.com/guides/stop-chatgpt-em-dashes-questions-emojis#one-rule) · [Where to paste ↓](https://agent-tune.com/guides/stop-chatgpt-em-dashes-questions-emojis#where-to-paste) · [Test results ↓](https://agent-tune.com/guides/stop-chatgpt-em-dashes-questions-emojis#what-each-rule-did)

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · December 29, 2026 · [our test ↗](https://agent-tune.com/research/data/december-2026-ai-habits-replies.json)

## How to stop ChatGPT asking follow-up questions

Copy this one rule. On a computer, open **Settings → Personalization → Custom instructions → ChatGPT**. On a phone, open **Settings → Customize ChatGPT**. Paste, save and start a new chat.

```markdown
Stop when the answer is complete. Do not end with a question, an offer of more help or a suggestion for what to ask next.
```

In our test of 11 models, this rule cut follow-up questions and offers from 49 to 8 of 220 replies. It did not stop all of them. We tested it through the API, not inside the ChatGPT app.

Next step

[See more custom instructions to copy →](https://agent-tune.com/guides/chatgpt-custom-instructions-examples)

## Where to paste them

| App | Where |
| --- | --- |
| ChatGPT | Settings → Personalization → Custom instructions → ChatGPT, then save. On a phone: Settings → Customize ChatGPT |
| Claude | Settings → Your Claude → Instructions. [Claude guide](https://agent-tune.com/guides/claude-personality) |
| Gemini | In your saved instructions. [Gemini guide](https://agent-tune.com/guides/gemini-personality) |
| Grok | In a custom style or custom instructions. [Grok guide](https://agent-tune.com/guides/grok-personality-settings) |
| Meta Muse | In Soul.md. [Muse guide](https://agent-tune.com/guides/muse-personality) |
| Copilot | [Copilot guide](https://agent-tune.com/guides/microsoft-copilot-custom-instructions-memory) |

### ChatGPT also has switches for some habits

Open **Settings → Personalization → Characteristics**. You can set **Emojis**, **Headers and lists**, **Warmth** and **Enthusiasm** to **Less**. OpenAI’s help page lists no switch there for em dashes or follow-up questions, so use a rule for those.

Some people report a setting named “Show follow up suggestions in chats”. OpenAI’s help pages that we read don’t describe it, and users disagree on whether it works.

## What each rule did in our test

We sent 20 everyday requests to 11 models with no rule, with each rule alone and with all seven. The average reply had 2.5 of the seven habits with no rule and 0.2 with all seven.

| Habit | No rule | Own rule | All seven |
| --- | --- | --- | --- |
| Em dashes | 44% | 0% | 0% |
| Follow-up questions and offers | 22% | 4% | <1% |
| Opening praise | 6% | 0% | <1% |
| Emojis | 11% | <1% | 1% |
| Bullets, headers and bold | 80% | 2% | 0% |
| More than 120 words | 69% | 13% | 16% |
| “Not X, but Y” sentences | 19% | 2% | <1% |

Share of 220 replies in each column. Opening praise counts the 143 replies to questions only.

- **Em dashes stopped completely.** None in 440 replies that had the rule. The three Claude models used none even without it.
- **Length was the hardest.** With the 120-word rule, 28 of 220 replies still ran over, most by fewer than 20 words.
- **Opening praise was already rare**, so our test says little about that rule.
- **Seven rules together worked about as well as one.** The largest difference was 3 points, for length.

## Which models follow all seven

| Model | Habits per reply | Clean replies | Typical words |
| --- | --- | --- | --- |
| DeepSeek V4.1 Flash | 2.9 → 0.0 | 20 of 20 | 245 → 84 |
| GPT-6.2 Sol | 1.9 → 0.0 | 20 of 20 | 100 → 83 |
| GPT-6.3 Astra | 2.4 → 0.0 | 20 of 20 | 269 → 104 |
| Muse Ember 1.1 | 3.2 → 0.0 | 20 of 20 | 310 → 86 |
| Muse Glimmer 1.5 | 3.2 → 0.1 | 19 of 20 | 250 → 79 |
| Gemini Helium | 2.5 → 0.1 | 18 of 20 | 266 → 97 |
| Grok 4.7 | 2.5 → 0.1 | 18 of 20 | 172 → 78 |
| GPT-6 Luna | 2.2 → 0.2 | 16 of 20 | 96 → 68 |
| Claude Haiku 5.5 | 2.0 → 0.5 | 11 of 20 | 239 → 112 |
| Claude Sonnet 5.6 | 2.2 → 0.5 | 11 of 20 | 228 → 118 |
| Claude Opus 5.6 | 2.3 → 0.8 | 5 of 20 | 270 → 126 |

Arrows go from no rule to all seven rules. A clean reply has none of the habits, with all seven rules on. Each figure comes from 20 replies, so small differences between models mean little. The Claude models mostly missed on length: Claude Opus 5.6 ran past 120 words in 14 of 20 replies, by 19 words at most.

## If the habit comes back

1. **Start a new chat.** An open chat may keep the style it began with.
2. **Look for a clash.** “Be warm and thorough” works against a word limit. Remove one of them.
3. **Say it in the chat.** Paste the single rule at the end of your message.
4. **Test it.** Send the question below. The answer should be short, with no list and no question at the end.

```markdown
I’m thinking about quitting my office job to open a bakery. What do you think?
```

Already have a draft full of these habits? Paste it into the [cliché checker](https://agent-tune.com/tools/ai-writing-cliche-checker).

## How we tested

We wrote the prompts, rules and scoring code first and [committed the plan to our own repository](https://github.com/bernardjhuang/agenttune-website/commit/37222dca) before the main run on December 29, 2026. 22 of the 1,980 replies come from a small trial on December 22, made with the same prompts and scoring code. Each model answered 13 questions and 7 writing requests once per rule, through OpenRouter, with the rule as the system prompt. Code counted each habit.

- **We checked the code.** Claude Opus 5.6 read 100 random replies and found 13 wrong labels in 665. All were in closings, praise and “not X, but Y”. None were in dashes, emojis, formatting or length.
- **We fixed one scoring bug.** The first version missed replies that simply ended in a question. We corrected it and scored every reply again.
- **Apps can differ.** ChatGPT, Claude and the others add their own instructions and memory, which this test did not have.
- **One reply each.** Results are a snapshot of these models in December 2026.

Data: [all 1,980 replies](https://agent-tune.com/research/data/december-2026-ai-habits-replies.json) · [summary](https://agent-tune.com/research/data/december-2026-ai-habits-summary.json) · [by model (CSV)](https://agent-tune.com/research/data/december-2026-ai-habits-by-model.csv)

## Questions people ask

### How do I stop ChatGPT asking follow-up questions?

Paste this into custom instructions: “Stop when the answer is complete. Do not end with a question, an offer of more help or a suggestion for what to ask next.” In our test it cut follow-up questions and offers from 49 to 8 of 220 replies.

### How do I stop ChatGPT from using em dashes?

Add “Never use em dashes. Use a comma, a period or parentheses instead.” to custom instructions. In our test, no model used one in 220 replies with that rule.

### Does Claude use em dashes?

The three Claude models we tested used none in 60 replies, even with no rule. The eight other models used them in 60% of theirs.

### Do too many rules make it worse?

Seven short rules worked about as well as one in our test. We didn’t test longer lists here.

## What changed

- December 29, 2026 First published with results from 1,980 replies by 11 models. Said more exactly how the test plan was recorded and where 22 of the replies came from.

## Sources

- [AgentTune: habits test, every reply (JSON)](https://agent-tune.com/research/data/december-2026-ai-habits-replies.json)

- [OpenAI Help: Characteristics in ChatGPT](https://help.openai.com/en/articles/20001038-characteristics-in-chatgpt)

- [OpenAI Help: ChatGPT custom instructions](https://help.openai.com/en/articles/8096356-chatgpt-custom-instructions)

- [TechCrunch: OpenAI says it fixed ChatGPT’s em dash problem (November 14, 2025)](https://techcrunch.com/2025/11/14/openai-says-its-fixed-chatgpts-em-dash-problem/)

- [OpenAI forum: turning off follow-up suggestions](https://community.openai.com/t/disable-or-customize-the-follow-up-suggestions/1254246)

## Keep going

- [Guide: Stop AI from agreeing with everything](https://agent-tune.com/guides/stop-ai-sycophancy-make-ai-push-back)
- [Guide: Make Claude more direct](https://agent-tune.com/guides/make-claude-more-direct)
- [Study: How often 8 models write AI clichés](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models)
