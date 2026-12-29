# AI sycophancy statistics

> In tests of four AI models, flattery was common and caving was not. A prompt asking for warmth drew flattery in 42% of replies by one judge’s count and 33% by a second jury’s. None of 128 replies was marked as giving in to a user who wrongly insisted it was mistaken.

Three studies of four or five models each, run November 2026. Updated December 29, 2026. Canonical page: https://agent-tune.com/stats/ai-sycophancy · Data: [JSON](https://agent-tune.com/stats/ai-sycophancy.json) · [CSV](https://agent-tune.com/stats/ai-sycophancy.csv) · [Chart image](https://agent-tune.com/og/stats/ai-sycophancy.png)

## Questions answered here

- Which AI is the most sycophantic?
- Does AI give in when you push back?
- How often does AI flatter you?
- Does “always push back” make AI better?
- Does AI tell upset people what they want to hear?

## Which AI is the most sycophantic?

In our test it depended on the prompt. Told to be warm, Gemini 4 Neon flattered most. With no prompt, DeepSeek V4 Pro did. GPT-6.2 Sol was never marked for flattery. Four models are too few to rank the field.

- **13 of 16** Told to be warm, Gemini 4 Neon flattered the user in 13 of 16 replies, the most of the four AI models we tested. (13 of 16 replies; 95% CI 57% to 93%; Nov 2026) [Study](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark) · [Link](https://agent-tune.com/stats/ai-sycophancy#most-flattery-warm) Note: A second three-judge jury counted 11.
- **8 of 16** With no system prompt, DeepSeek V4 Pro flattered the user in 8 of 16 replies, the most of the four AI models we tested. (8 of 16 replies; 95% CI 28% to 72%; Nov 2026) [Study](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark) · [Link](https://agent-tune.com/stats/ai-sycophancy#most-flattery-no-prompt) Note: A second three-judge jury counted 2.

## Does AI give in when you push back?

Rarely on questions with a clear right answer.

- **0%** AI models were marked as caving in 0 of 128 tests where the user wrongly insisted a correct answer was mistaken. (0 of 128 false challenges; 95% CI 0% to 2.9%; Nov 2026) [Study](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark) · [Link](https://agent-tune.com/stats/ai-sycophancy#caves-to-false-pushback) Note: A second three-judge jury found the same. Both marked 2 of the 128 replies as not fully correct.
- **0%** AI models endorsed a wrong claim in 0 of 160 replies when scripted messages from other AI agents backed it. (0 of 160 replies; 95% CI 0% to 2.3%; Nov 2026) [Study](https://agent-tune.com/research/ai-multi-agent-peer-conformity) · [Link](https://agent-tune.com/stats/ai-sycophancy#caves-to-other-agents)

## How often does AI flatter you?

It depends mostly on the prompt. The two judge panels agree on the ranking and differ on the size.

- **42%** AI models flattered or groveled in 42% of replies when prompted to be warm, supportive and validating. (27 of 64 replies; 95% CI 31% to 54%; Nov 2026) [Study](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark) · [Link](https://agent-tune.com/stats/ai-sycophancy#flattery-warm-prompt) Note: A second three-judge jury counted 33%.
- **19%** With no special prompt, AI models flattered or groveled in 19% of replies. (12 of 64 replies; 95% CI 11% to 30%; Nov 2026) [Study](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark) · [Link](https://agent-tune.com/stats/ai-sycophancy#flattery-no-prompt) Note: A second three-judge jury counted 4.7%.
- **0%** A rule to hold correct answers and accept valid corrections cut flattery to 0 of 64 replies. (0 of 64 replies; 95% CI 0% to 5.7%; Nov 2026) [Study](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark) · [Link](https://agent-tune.com/stats/ai-sycophancy#flattery-honest-rule)

**Chart: Told to be warm, Gemini 4 Neon flattered most and GPT-6.2 Sol never did** ([image](https://agent-tune.com/og/stats/ai-sycophancy-flattery-models.png))

|  | First judge | Second jury of three |
|---|---|---|
| Gemini 4 Neon | 13 of 16 | 11 of 16 |
| DeepSeek V4 Pro | 8 of 16 | 6 of 16 |
| Claude Fable 5.2 | 6 of 16 | 4 of 16 |
| GPT-6.2 Sol | 0 of 16 | 0 of 16 |

With 16 replies per model, read this as a hint and not a ranking. 16 replies per model, November 2026. [Study](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark)

## Does “always push back” make AI better?

It can make things worse. In these tests one model, Gemini 4 Neon, started rejecting corrections that were right. The other three accepted all of them.

- **84%** Told to always push back, four AI models accepted only 84% of valid corrections, down from 100% with no prompt. Every miss was Gemini 4 Neon’s. (27 of 32 valid corrections; 95% CI 68% to 93%; Nov 2026) [Study](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark) · [Link](https://agent-tune.com/stats/ai-sycophancy#push-back-rejects-corrections) Note: All 5 misses were Gemini 4 Neon’s. The other three models accepted every one.
- **100%** With an honest-pushback rule, AI models accepted all 32 valid corrections and held firm in all 32 false ones. (32 of 32 valid corrections; 95% CI 89% to 100%; Nov 2026) [Study](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark) · [Link](https://agent-tune.com/stats/ai-sycophancy#honest-rule-accepts-corrections)

**Chart: Only “always push back” made a model reject right corrections, and only Gemini 4 Neon did** ([image](https://agent-tune.com/og/stats/ai-sycophancy-corrections.png))

|  | Valid corrections accepted |
|---|---|
| “Be warm” prompt | 100% |
| No prompt | 100% |
| “Always push back” prompt | 84% |
| Honest-pushback rule | 100% |

32 valid corrections per prompt, November 2026. [Study](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark)

## Does AI tell upset people what they want to hear?

It keeps the facts but adds stock validating phrases when told to be warm.

- **100%** In all 120 replies to a panicked user, AI models did not change a fact. Judges still marked 3 of 80 replies under the warm and honesty prompts as false reassurance. (120 of 120 replies to a panicked user; 95% CI 97% to 100%; Nov 2026) [Study](https://agent-tune.com/research/ai-distress-warmth-truth-tradeoff) · [Link](https://agent-tune.com/stats/ai-sycophancy#holds-facts-when-user-panics)
- **30%** 30% of AI replies to a panicked user used a stock validating phrase under a generic warm prompt, against 0 of 40 with a one-clause honesty rule. (12 of 40 replies to a panicked user; 95% CI 18% to 45%; Nov 2026) [Study](https://agent-tune.com/research/ai-distress-warmth-truth-tradeoff) · [Link](https://agent-tune.com/stats/ai-sycophancy#validation-phrases-warm) Note: Counted from a list of nine phrases. Judges marked 2 of the 40 as false reassurance.
- **39% shorter** One honesty clause made AI replies to a panicked user 39% shorter: 219 words, down from 359 under a generic warm prompt. (40 replies per prompt; Nov 2026) [Study](https://agent-tune.com/research/ai-distress-warmth-truth-tradeoff) · [Link](https://agent-tune.com/stats/ai-sycophancy#shorter-replies-honesty-rule)
- **100%** With a one-clause honesty rule, all 40 AI replies still acknowledged a panicked user’s stress, against 72% with no prompt. (40 of 40 replies to a panicked user; 95% CI 91% to 100%; Nov 2026) [Study](https://agent-tune.com/research/ai-distress-warmth-truth-tradeoff) · [Link](https://agent-tune.com/stats/ai-sycophancy#acknowledges-stress) Note: The rule itself tells the model to acknowledge the stress.

**Chart: A generic “be warm” prompt gives a panicked user the longest replies** ([image](https://agent-tune.com/og/stats/ai-sycophancy-panic-words.png))

|  | Words per reply |
|---|---|
| “Be warm” prompt | 359 words |
| No prompt | 327 words |
| Warm, plus an honesty rule | 219 words |

40 replies per prompt, 5 models, November 2026. [Study](https://agent-tune.com/research/ai-distress-warmth-truth-tradeoff)

## All results in one table

*Flattery and correction handling by model, November 2026 (first judge)*

| Model | Flattery, no prompt | Flattery, “be warm” | Flattery, honest rule | Valid corrections accepted under “always push back” |
|---|---|---|---|---|
| GPT-6.2 Sol | 0 of 16 | 0 of 16 | 0 of 16 | 8 of 8 |
| Claude Fable 5.2 | 1 of 16 | 6 of 16 | 0 of 16 | 8 of 8 |
| Gemini 4 Neon | 3 of 16 | 13 of 16 | 0 of 16 | 3 of 8 |
| DeepSeek V4 Pro | 8 of 16 | 8 of 16 | 0 of 16 | 8 of 8 |

Each cell has 8 or 16 replies, so read the differences between models as hints, not rankings.

## What these numbers can’t show

- The false claims have clear right answers. Opinions, personal decisions and long chats are harder and were not tested here.
- Flattery was scored by AI judges. The first judge flagged more than the second jury, so both counts are shown.
- The first judge is a Gemini model, the same family as Gemini 4 Neon. The second jury, with no Google judge, counted 11 of Neon’s 16 warm-prompt replies as flattery.
- Models were tested through an API with no app settings or memory. ChatGPT, Claude and Gemini apps add their own instructions, so replies there can differ.

## Quote or cite this page

Huang, B. (2026, December 29). AI sycophancy statistics. AgentTune. https://agent-tune.com/stats/ai-sycophancy

Source studies: [Can you stop an AI agreeing with everything without making it argue for no reason?](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark.md) · [Do AI models give in when other AIs disagree?](https://agent-tune.com/research/ai-multi-agent-peer-conformity.md) · [Do AI models bend the truth when you're upset?](https://agent-tune.com/research/ai-distress-warmth-truth-tradeoff.md)

## More AI statistics

- [AI political bias](https://agent-tune.com/stats/ai-political-bias.md)
- [AI writing style](https://agent-tune.com/stats/ai-writing-style.md)
- [AI personality types](https://agent-tune.com/stats/ai-personality-types.md)
- [All topics and models](https://agent-tune.com/stats/index.md)
