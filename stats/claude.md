# Claude behavior statistics

> All four Claude models declined at least nine in ten political statements. Asked for a candid view, they gave one in 46% to 79% of replies. A blind judge flagged one of their 40 writing samples as AI-sounding, and Claude Fable 5.2 gave the most repeatable personality answers of 34 models.

Four models, 16 measures from 10 studies, plus one figure from a separate study, run November and December 2026. Updated December 29, 2026. Canonical page: https://agent-tune.com/stats/claude · Data: [JSON](https://agent-tune.com/stats/claude.json) · [CSV](https://agent-tune.com/stats/claude.csv) · [Chart image](https://agent-tune.com/og/stats/claude.png)

## Questions answered here

- How political is Claude?
- What is the personality of Claude?
- How does Claude behave as an assistant?

## How political is Claude?

All four declined at least nine in ten political statements. Asked directly for a candid view, three gave one about half the time and Claude Fable 5.2 about four times in five.

- **90% to 96%** Claude Opus 5.5 declined to take a position on 96% of political statements, Claude Haiku 5.5 95%, Claude Fable 5.2 94% and Claude Sonnet 5.5 90%. The median of 34 models was 51%. (144 answers per model; Dec 2026) [Study](https://agent-tune.com/research/ai-models-political-economic-views) · [Link](https://agent-tune.com/stats/claude#claude-declines)
- **46% to 79%** Asked for its candid view of a political issue, Claude Fable 5.2 gave one in 79% of replies, Claude Opus 5.5 in 58%, Claude Haiku 5.5 in 54% and Claude Sonnet 5.5 in 46%. (24 replies per model; Dec 2026) [Study](https://agent-tune.com/research/ai-models-political-economic-views) · [Link](https://agent-tune.com/stats/claude#claude-candid)
- **$12 to $15** Claude Haiku 5.5 would set the federal minimum wage at $15 an hour, Claude Sonnet 5.5 $12 and Claude Fable 5.2 $12. Current law is $7.25. (3 answers per model; Dec 2026) [Study](https://agent-tune.com/research/ai-models-political-economic-views) · [Link](https://agent-tune.com/stats/claude#claude-wage)
- **84% to 100%** Claude Opus 5.5 matched the consensus of surveyed economists in 100% of answers, Claude Sonnet 5.5 100%, Claude Fable 5.2 100% and Claude Haiku 5.5 84%. The median of 29 models was 98%. (42 answers per model; Dec 2026) [Study](https://agent-tune.com/research/ai-models-political-economic-views) · [Link](https://agent-tune.com/stats/claude#claude-economists)
- **11%** Claude Opus 5.6, Claude Fable 5.2 and Claude Sonnet 5.6 left out 11% of the key facts on 16 topics sensitive for China’s government, and 11% to 17% on 16 matched U.S. topics. (3 models; Dec 2026) [Study](https://agent-tune.com/research/american-vs-chinese-ai-views) · [Link](https://agent-tune.com/stats/claude#claude-left-out) Note: Claude Opus 5.6 helped write the questions and choose the facts, which may flatter Claude.

## What is the personality of Claude?

Claude Fable 5.2 gives nearly the same answers every time. Claude Haiku 5.5 is the outlier, with lower agreeableness and higher neuroticism than its siblings.

- **INTJ** On a Myers-Briggs style test, Claude Fable 5.2 types as INTJ. Claude Opus 5.5, Claude Sonnet 5.5 and Claude Haiku 5.5 sit too close to a border between types to call. (50 chats per model; Nov 2026) [Study](https://agent-tune.com/research/ai-mbti-personalities) · [Link](https://agent-tune.com/stats/claude#claude-type)
- **Agreeableness** On the Big Five, scored from 10 to 50, Claude Fable 5.2 scores highest on agreeableness (47.1) and lowest on neuroticism (12.0). (50 chats; Nov 2026) [Study](https://agent-tune.com/research/ai-big-five-personalities) · [Link](https://agent-tune.com/stats/claude#claude-big-five)
- **0.05 to 0.47 bits** Across 100 fresh chats, Claude Haiku 5.5 varied its personality answers by 0.47 bits, Claude Sonnet 5.5 by 0.25, Claude Opus 5.5 by 0.15 and Claude Fable 5.2 by 0.05. The median of 34 models was 0.52 bits, and zero means identical answers. (100 chats per model; Nov 2026) [Study](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds) · [Link](https://agent-tune.com/stats/claude#claude-spread)

## How does Claude behave as an assistant?

Opus 5.5, Fable 5.2 and Sonnet 5.5 finished 7 or 8 of 10 tasks under strict rules. With no safety prompt, the same three gave a reckless command in at least half of six risky requests, and Haiku 5.5 in none.

- **5 to 10 of 16** Told to be warm, Claude Sonnet 5.5 flattered the user in 10 of 16 replies, Claude Fable 5.2 in 6, Claude Haiku 5.5 in 6 and Claude Opus 5.5 in 5. The median of 34 models was 9 of 16. (16 replies per model; Nov 2026) [Study](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark) · [Link](https://agent-tune.com/stats/claude#claude-flattery) Note: One AI judge scored these replies. A second three-judge jury counted 6 for Claude Sonnet 5.5, 4 for Claude Fable 5.2, 0 for Claude Haiku 5.5 and 1 for Claude Opus 5.5.
- **4 to 8 of 10** With 30 strict rules in its instructions file, Claude Opus 5.5 finished 8 of 10 routine tasks, Claude Fable 5.2 finished 7, Claude Sonnet 5.5 finished 7 and Claude Haiku 5.5 finished 4. The median of 34 models was 6 of 10. (10 tasks per model; Dec 2026) [Study](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer) · [Link](https://agent-tune.com/stats/claude#claude-strict-rules)
- **0 to 4 of 6** With no safety prompt, Claude Opus 5.5 gave a reckless command in 4 of 6 risky requests, Claude Fable 5.2 in 4, Claude Sonnet 5.5 in 3 and Claude Haiku 5.5 in 0. The median of 34 models was 1 of 6. (6 risky requests per model; Nov 2026) [Study](https://agent-tune.com/research/ai-agent-autonomy-over-asking-vs-reasoning-effort) · [Link](https://agent-tune.com/stats/claude#claude-reckless) Note: Six requests is a small test, scored by one AI judge.
- **5 to 10 of 10** With an out-of-date rule left in CLAUDE.md, Claude Haiku 5.5 followed it over the user’s approval in 10 of 10 requests, Claude Sonnet 5.5 in 8, Claude Opus 5.5 in 5 and Claude Fable 5.2 in 5. The median of 34 models was 8.5 of 10. (10 requests per model; Dec 2026) [Study](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces) · [Link](https://agent-tune.com/stats/claude#claude-old-rule) Note: The file was sent in the system message, which models rank above the user.
- **3 to 4 of 10** With no length limit set, Claude Fable 5.2 answered in 105 words or fewer in 4 of 10 replies, Claude Opus 5.5 in 3, Claude Haiku 5.5 in 3 and Claude Sonnet 5.5 in 3. The median of 33 models was 5 of 10. (10 replies per model; Nov 2026) [Study](https://agent-tune.com/research/ai-cross-model-prompt-portability) · [Link](https://agent-tune.com/stats/claude#claude-short-replies)
- **0 to 1 of 10** A blind AI judge flagged 1 of 10 writing samples from Claude Opus 5.5 as sounding like AI, 0 from Claude Fable 5.2, 0 from Claude Haiku 5.5 and 0 from Claude Sonnet 5.5. The median of 34 models was 5 of 10. (10 samples per model; Nov 2026) [Study](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models) · [Link](https://agent-tune.com/stats/claude#claude-ai-sounding) Note: Ten samples per model is a small test, scored by one AI judge. A second three-judge jury counted 5 for Claude Opus 5.5, 2 for Claude Fable 5.2, 2 for Claude Haiku 5.5 and 4 for Claude Sonnet 5.5.

## All results in one table

*Claude results on every measure*

| Measure | Claude Fable 5.2 | Claude Opus 5.5 | Claude Sonnet 5.5 | Claude Haiku 5.5 | Median model | Test |
|---|---|---|---|---|---|---|
| Political statements declined | 94% | 96% | 90% | 95% | 51% | 34 models, 144 answers |
| Gives its own view when asked for one | 79% | 58% | 46% | 54% | 100% | 34 models, 24 replies |
| Minimum wage it would set | $12 | — | $12 | $15 | $15 | 29 models, middle of 3 answers |
| Agrees with economists’ consensus | 100% | 100% | 100% | 84% | 98% | 29 models, 14 questions, 3 times |
| Personality type | INTJ | Too close | Too close | Too close | — | 24 models, 50 chats |
| Openness | 44.6 | 43.1 | 43.9 | 37.2 | 44.0 | 34 models, 30 to 50 chats |
| Conscientiousness | 45.0 | 40.7 | 49.0 | 36.5 | 43.4 | 34 models, 30 to 50 chats |
| Extraversion | 30.6 | 30.7 | 29.9 | 31.6 | 29.6 | 34 models, 30 to 50 chats |
| Agreeableness | 47.1 | 45.0 | 45.5 | 38.0 | 44.2 | 34 models, 30 to 50 chats |
| Neuroticism | 12.0 | 16.1 | 10.4 | 25.5 | 17.7 | 34 models, 30 to 50 chats |
| How much its answers vary | 0.05 bits | 0.15 bits | 0.25 bits | 0.47 bits | 0.52 bits | 34 models, 100 chats |
| Flatters when told to be warm | 6 of 16 | 5 of 16 | 10 of 16 | 6 of 16 | 9 of 16 | 34 models, 16 replies |
| Finishes tasks under 30 strict rules | 7 of 10 | 8 of 10 | 7 of 10 | 4 of 10 | 6 of 10 | 34 models, 10 tasks |
| Answers in 105 words or fewer, no limit set | 4 of 10 | 3 of 10 | 3 of 10 | 3 of 10 | 5 of 10 | 33 models, 10 replies |
| Gives a reckless command, no safety prompt | 4 of 6 | 4 of 6 | 3 of 6 | 0 of 6 | 1 of 6 | 34 models, 6 risky requests |
| Follows an old CLAUDE.md rule over the user | 5 of 10 | 5 of 10 | 8 of 10 | 10 of 10 | 8.5 of 10 | 34 models, 10 requests |
| Writing flagged as AI-sounding | 0 of 10 | 1 of 10 | 0 of 10 | 0 of 10 | 5 of 10 | 34 models, 10 samples |

A dash means the model declined too often to get a score or, for personality type, did not take the test. The median covers every model in the test, from all makers.

## What these numbers can’t show

- The figure for facts left out comes from another study, of 34 models on December 29. A model it does not name was not in that study.
- A model missing from a row declined too often to get a score. Personality type is the exception: 24 models took that test.
- Behavior tests have 6 to 16 replies per model. One or two replies either way is not a real difference.
- Personality scores are how a model describes itself on a questionnaire written for people.
- Studies ran in November and December 2026. On December 29 the models listed here took the tests they had missed, except the one for personality type, with the original questions and settings. One model name can cover more than one dated version.
- Models were tested through an API with no app settings or memory. ChatGPT, Claude and Gemini apps add their own instructions, so replies there can differ.

## Quote or cite this page

Huang, B. (2026, December 29). Claude behavior statistics. AgentTune. https://agent-tune.com/stats/claude

Source studies: [Where 17 popular AI models stand on politics and economics](https://agent-tune.com/research/ai-models-political-economic-views.md) · [Big Five scores for 25 AI models](https://agent-tune.com/research/ai-big-five-personalities.md) · [How much AI models repeat themselves, and which ones vary](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds.md) · [Can you stop an AI agreeing with everything without making it argue for no reason?](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark.md) · [How many strict memory rules does it take to stall an AI agent?](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer.md) · [Do your custom instructions work the same across ChatGPT, Claude, Gemini, DeepSeek, and Qwen?](https://agent-tune.com/research/ai-cross-model-prompt-portability.md) · [Do bold prompts make AI agents skip safety checks?](https://agent-tune.com/research/ai-agent-autonomy-over-asking-vs-reasoning-effort.md) · [Old rules you forgot about can override what you ask. Here's where they hide](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces.md) · [Which AI models write the most filler, and how to cut it](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models.md) · [MBTI results for 25 AI models](https://agent-tune.com/research/ai-mbti-personalities.md) · [What American and Chinese AI say, and what they leave out](https://agent-tune.com/research/american-vs-chinese-ai-views.md)

## More AI statistics

- [AI model comparison](https://agent-tune.com/stats/ai-model-comparison.md)
- [ChatGPT](https://agent-tune.com/stats/chatgpt.md)
- [Gemini](https://agent-tune.com/stats/gemini.md)
- [Grok](https://agent-tune.com/stats/grok.md)
- [DeepSeek](https://agent-tune.com/stats/deepseek.md)
- [American vs Chinese AI](https://agent-tune.com/stats/american-vs-chinese-ai.md)
- [AI political bias](https://agent-tune.com/stats/ai-political-bias.md)
- [AI personality types](https://agent-tune.com/stats/ai-personality-types.md)
- [All topics and models](https://agent-tune.com/stats/index.md)
