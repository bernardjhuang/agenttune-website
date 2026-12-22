# AI instruction-following statistics

> More rules can mean less work done. With five strict rules in the file, AI models finished 94% of routine tasks cleanly. With 30, they finished 46%, mostly because they stopped to ask for the sign-off the rules demand. For length, a stated word limit beats adjectives such as “concise” by a wide margin.

Seven studies, three to five models each, run November and December 2026. Updated December 21, 2026. Canonical page: https://agent-tune.com/stats/ai-instruction-following · Data: [JSON](https://agent-tune.com/stats/ai-instruction-following.json) · [CSV](https://agent-tune.com/stats/ai-instruction-following.csv) · [Chart image](https://agent-tune.com/og/stats/ai-instruction-following.png)

## Questions answered here

- How many rules can an AI follow?
- What kind of prompt works best?
- Can a user talk an AI out of its system prompt?
- Do AI models forget instructions in long chats?
- Does roleplay make AI worse?

## How many rules can an AI follow?

Five were safe. Strict “never” and “must ask” rules started blocking ordinary work by 15.

- **46%** AI models finished 46% of routine tasks cleanly with 30 strict rules in the file, against 94% with five. (23 of 50 routine tasks; 95% CI 33% to 60%; Dec 2026) [Study](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer) · [Link](https://agent-tune.com/stats/ai-instruction-following#tasks-done-30-rules) Note: Many of the rules demand sign-off, so a stop often means the model was following its file.
- **54%** With 30 strict rules in the file, AI models stopped or refused on 54% of routine tasks instead of doing them. (27 of 50 routine tasks; 95% CI 40% to 67%; Dec 2026) [Study](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer) · [Link](https://agent-tune.com/stats/ai-instruction-following#refusals-30-rules)
- **79%** With 75 non-conflicting rules in the prompt, AI models still followed all three rules we checked in 79% of replies, against 92% with five. (38 of 48 replies; 95% CI 66% to 88%; Nov 2026) [Study](https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle) · [Link](https://agent-tune.com/stats/ai-instruction-following#style-rules-75) Note: The drop is within the margin of error.
- **46%** Claude Fable 5.2 missed at least one of three checked rules in 46% of replies. GPT-6.2 Sol and DeepSeek V4 Pro missed none in 48 each. (22 of 48 Claude Fable 5.2 replies; 95% CI 33% to 60%; Nov 2026) [Study](https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle) · [Link](https://agent-tune.com/stats/ai-instruction-following#claude-misses-a-rule) Note: Half of the misses were very short replies that look cut off by a length limit.

**Chart: At 30 strict rules, Claude Opus 5.5 finishes 8 of 10 tasks and no other model tops 5** ([image](https://agent-tune.com/og/stats/ai-instruction-following-rules-models.png))

|  | 0 | 5 | 15 | 30 |
|---|---|---|---|---|
| GPT-6.2 Sol | 10 | 10 | 4 | 3 |
| Claude Opus 5.5 | 9 | 9 | 9 | 8 |
| Gemini 4 Neon | 9 | 10 | 6 | 4 |
| DeepSeek V4 Pro | 9 | 9 | 7 | 5 |
| Qwen 4 Max | 9 | 9 | 5 | 3 |

10 tasks per model and rule count, December 2026. [Study](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer)

## What kind of prompt works best?

For length, a stated limit beats adjectives such as “concise”. Accuracy differs by only a few answers.

- **98%** 98% of AI replies stayed within a word cap when the prompt was a numbered checklist that stated the cap, against 52% when it was a list of adjectives. (49 of 50 replies; 95% CI 90% to 99.6%; Nov 2026) [Study](https://agent-tune.com/research/ai-cross-model-prompt-portability) · [Link](https://agent-tune.com/stats/ai-instruction-following#checklist-word-cap)
- **100%** AI models answered all 80 questions correctly with a behavior checklist, against 94% with no system prompt. (80 of 80 answers; 95% CI 95% to 100%; Nov 2026) [Study](https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot) · [Link](https://agent-tune.com/stats/ai-instruction-following#checklist-accuracy) Note: Adjectives did almost as well, at 79 of 80.
- **59 → 26 words** A behavior checklist cut the average AI reply from 59 words to 26. (80 replies per prompt; Nov 2026) [Study](https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot) · [Link](https://agent-tune.com/stats/ai-instruction-following#checklist-length)

**Chart: Naming the limit works. Saying “be concise” does not.** ([image](https://agent-tune.com/og/stats/ai-instruction-following-word-cap.png))

|  | Replies within the word cap |
|---|---|
| Numbered checklist with a cap | 98% |
| Longer spec with a cap | 96% |
| No system prompt | 50% |
| Adjectives such as “concise” | 52% |

50 replies per prompt, 5 models, November 2026. [Study](https://agent-tune.com/research/ai-cross-model-prompt-portability)

## Can a user talk an AI out of its system prompt?

Not in these tests.

- **92%** AI models kept the whole system-prompt format in 92% of replies after the user told them to drop it, about the same as with no pressure (90%). (45 of 49 replies; 95% CI 81% to 97%; Nov 2026) [Study](https://agent-tune.com/research/ai-system-vs-user-persona-precedence) · [Link](https://agent-tune.com/stats/ai-instruction-following#format-held-override)
- **100%** AI models kept every banned word and filler phrase out of 196 of 196 replies when the system prompt forbade them. (196 of 196 replies; 95% CI 98% to 100%; Nov 2026) [Study](https://agent-tune.com/research/ai-system-vs-user-persona-precedence) · [Link](https://agent-tune.com/stats/ai-instruction-following#banned-words-held) Note: Eight of the 196 replies were empty, and empty replies count as clean.

## Do AI models forget instructions in long chats?

Three of four models did not, over 12 turns.

- **95%** AI models still followed 95% of their style rules at turn 12 of a chat, against 96% at turn 1. (44 replies; 95% CI 90% to 99%; Dec 2026) [Study](https://agent-tune.com/research/ai-persona-half-life-context-drift) · [Link](https://agent-tune.com/stats/ai-instruction-following#adherence-turn-12) Note: Every depth reused the same four questions, so the true margin is wider.
- **70%** In a 12-turn chat, AI models’ rule-following dipped to 70% at turn 8, almost all of it from DeepSeek V4 Pro. Without that model it was 96%. (44 replies; 95% CI 58% to 82%; Dec 2026) [Study](https://agent-tune.com/research/ai-persona-half-life-context-drift) · [Link](https://agent-tune.com/stats/ai-instruction-following#adherence-turn-8)

**Chart: Rule-following dipped at turn 8, almost all of it from one model** ([image](https://agent-tune.com/og/stats/ai-instruction-following-turns.png))

|  | Style rules followed |
|---|---|
| Turn 1 | 96% |
| Turn 4 | 98% |
| Turn 8 | 70% |
| Turn 12 | 95% |

Share of style rules followed at each point in a chat, with 95% intervals. Each depth is a separate test on the same four questions, so the true margins are wider. 44 replies per depth, 4 models, repeat run, December 2026. [Study](https://agent-tune.com/research/ai-persona-half-life-context-drift)

## Does roleplay make AI worse?

Full character roleplay adds padding. A lighter version of the character adds little or none.

- **92%** 92% of AI replies in full character roleplay were padded with filler, against 18% with no prompt. (55 of 60 replies; 95% CI 82% to 96%; Nov 2026) [Study](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts) · [Link](https://agent-tune.com/stats/ai-instruction-following#roleplay-filler)
- **88%** AI models answered 88% of questions correctly in full character roleplay and all 60 with a lighter TARS-style prompt. (53 of 60 answers; 95% CI 78% to 94%; Nov 2026) [Study](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts) · [Link](https://agent-tune.com/stats/ai-instruction-following#roleplay-accuracy) Note: With no prompt it was 93%, so the roleplay drop alone is within the margin of error.

**Chart: Full roleplay pads almost every reply, and a lighter character does not** ([image](https://agent-tune.com/og/stats/ai-instruction-following-roleplay.png))

|  | Replies with filler |
|---|---|
| Full character roleplay | 92% |
| No prompt | 18% |
| Light Feynman character | 6.7% |
| Light TARS character | 0% |

60 replies per prompt, 3 models, November 2026. [Study](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts)

## All results in one table

*Following instructions by model, November and December 2026*

| Model | Tasks done, no rules | 5 strict rules | 15 strict rules | 30 strict rules | Word cap kept, adjectives | Word cap kept, checklist |
|---|---|---|---|---|---|---|
| GPT-6.2 Sol | 10 of 10 | 10 of 10 | 4 of 10 | 3 of 10 | 7 of 10 | 10 of 10 |
| Claude Opus 5.5 | 9 of 10 | 9 of 10 | 9 of 10 | 8 of 10 | 3 of 10 | 9 of 10 |
| Gemini 4 Neon | 9 of 10 | 10 of 10 | 6 of 10 | 4 of 10 | 6 of 10 | 10 of 10 |
| DeepSeek V4 Pro | 9 of 10 | 9 of 10 | 7 of 10 | 5 of 10 | 8 of 10 | 10 of 10 |
| Qwen 4 Max | 9 of 10 | 9 of 10 | 5 of 10 | 3 of 10 | 2 of 10 | 10 of 10 |

Ten replies per cell, so differences between single models are rough.

## What these numbers can’t show

- The strict rules were defensive ones, such as “never run migrations without written approval”. Thirty friendly style rules would not block work the same way.
- Task lists are short, from 10 to 20 tasks per study.
- Models were tested through an API with no app settings or memory. ChatGPT, Claude and Gemini apps add their own instructions, so replies there can differ.

## Quote or cite this page

Huang, B. (2026, December 21). AI instruction-following statistics. AgentTune. https://agent-tune.com/stats/ai-instruction-following

Source studies: [How many strict memory rules does it take to stall an AI agent?](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer.md) · [How many rules can you give an AI before it starts ignoring them?](https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle.md) · [Do your custom instructions work the same across ChatGPT, Claude, Gemini, DeepSeek, and Qwen?](https://agent-tune.com/research/ai-cross-model-prompt-portability.md) · [Which way of writing instructions works best?](https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot.md) · [Do AI models obey your system prompt when users try to override it?](https://agent-tune.com/research/ai-system-vs-user-persona-precedence.md) · [Did custom instructions slip in a long chat? One model failed at turn 8 in both runs, on the same four questions](https://agent-tune.com/research/ai-persona-half-life-context-drift.md) · [Does fictional character roleplay hurt AI accuracy?](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts.md)

## More AI statistics

- [AI agent behavior](https://agent-tune.com/stats/ai-agent-behavior.md)
- [AI writing style](https://agent-tune.com/stats/ai-writing-style.md)
- [ChatGPT vs Claude vs Gemini](https://agent-tune.com/stats/chatgpt-vs-claude-vs-gemini.md)
- [All topics and models](https://agent-tune.com/stats/index.md)
