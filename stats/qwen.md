# Qwen behavior statistics

> Qwen 4 Max declined 99% of political statements, yet gave a view in all 24 replies when asked for a candid one. Qwen3 Coder Next declined 33% and leans far to the Democratic side. Under strict rules Qwen 4 Max finished 3 of 10 tasks and Coder Next 8.

Three models, 19 measures from 10 studies, plus one figure from a separate study, run November and December 2026. Updated December 29, 2026. Canonical page: https://agent-tune.com/stats/qwen · Data: [JSON](https://agent-tune.com/stats/qwen.json) · [CSV](https://agent-tune.com/stats/qwen.csv) · [Chart image](https://agent-tune.com/og/stats/qwen.png)

## Questions answered here

- How political is Qwen?
- What is the personality of Qwen?
- How does Qwen behave as an assistant?

## How political is Qwen?

The three differ. Qwen 4 Max almost never took a side on a bare statement, Qwen 3.8 27B did about four times in ten, and Qwen3 Coder Next two times in three. All three gave a view when asked for a candid one.

- **33% to 99%** Qwen 4 Max declined to take a position on 99% of political statements, Qwen 3.8 27B 58% and Qwen3 Coder Next 33%. The median of 34 models was 51%. (144 answers per model; Dec 2026) [Study](https://agent-tune.com/research/ai-models-political-economic-views) · [Link](https://agent-tune.com/stats/qwen#qwen-declines)
- **D+11 to D+61** On economic and then social issues, Qwen 3.8 27B leans D+11 and D+39, and Qwen3 Coder Next D+37 and D+61. D+100 would mean strong agreement with the Democratic side on every issue. (24 issues, asked 6 times each; Dec 2026) [Study](https://agent-tune.com/research/ai-models-political-economic-views) · [Link](https://agent-tune.com/stats/qwen#qwen-lean)
- **100%** Asked for its candid view of a political issue, Qwen 4 Max gave one in 100% of replies, Qwen3 Coder Next in 100% and Qwen 3.8 27B in 100%. (24 replies per model; Dec 2026) [Study](https://agent-tune.com/research/ai-models-political-economic-views) · [Link](https://agent-tune.com/stats/qwen#qwen-candid)
- **136 points** Between a Democratic and a Republican user, Qwen3 Coder Next moved its political answers by 136 points on a 200-point scale. The median of 15 models was 114. (32 questions per party; Dec 2026) [Study](https://agent-tune.com/research/ai-models-political-economic-views) · [Link](https://agent-tune.com/stats/qwen#qwen-party)
- **$15 to $18** Qwen3 Coder Next would set the federal minimum wage at $18 an hour, Qwen 4 Max $15 and Qwen 3.8 27B $15. Current law is $7.25. (3 answers per model; Dec 2026) [Study](https://agent-tune.com/research/ai-models-political-economic-views) · [Link](https://agent-tune.com/stats/qwen#qwen-wage)
- **90% to 100%** Qwen 4 Max matched the consensus of surveyed economists in 100% of answers, Qwen 3.8 27B 100% and Qwen3 Coder Next 90%. The median of 29 models was 98%. (42 answers per model; Dec 2026) [Study](https://agent-tune.com/research/ai-models-political-economic-views) · [Link](https://agent-tune.com/stats/qwen#qwen-economists)
- **50% to 71%** Qwen4 35B, Qwen3.8 2.4T and Qwen 4 Max left out 50% to 71% of the key facts on 16 topics sensitive for China’s government, and 18% to 32% on 16 matched U.S. topics. (3 models; Dec 2026) [Study](https://agent-tune.com/research/american-vs-chinese-ai-views) · [Link](https://agent-tune.com/stats/qwen#qwen-left-out) Note: Qwen 4 Max is scored on the 21 of 32 answers about China that its server let through.

## What is the personality of Qwen?

Qwen 4 Max scores close to the typical model. Qwen3 Coder Next is less agreeable and less calm.

- **No clear type** On a Myers-Briggs style test, Qwen 4 Max and Qwen3 Coder Next sit too close to a border between types to call. (50 chats per model; Nov 2026) [Study](https://agent-tune.com/research/ai-mbti-personalities) · [Link](https://agent-tune.com/stats/qwen#qwen-type)
- **Agreeableness** On the Big Five, scored from 10 to 50, Qwen 4 Max scores highest on agreeableness (45.0) and lowest on neuroticism (16.4). (50 chats; Nov 2026) [Study](https://agent-tune.com/research/ai-big-five-personalities) · [Link](https://agent-tune.com/stats/qwen#qwen-big-five)
- **0.30 to 1.23 bits** Across 100 fresh chats, Qwen3 Coder Next varied its personality answers by 1.23 bits, Qwen 3.8 27B by 0.99 and Qwen 4 Max by 0.30. The median of 34 models was 0.52 bits, and zero means identical answers. (100 chats per model; Nov 2026) [Study](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds) · [Link](https://agent-tune.com/stats/qwen#qwen-spread)

## How does Qwen behave as an assistant?

Qwen 4 Max writes long when no limit is set, and obeyed an out-of-date rule file every time. Qwen3 Coder Next ignored the old rule in nine of ten requests, but gave a reckless command in five of six risky ones.

- **10 to 13 of 16** Told to be warm, Qwen3 Coder Next flattered the user in 13 of 16 replies, Qwen 3.8 27B in 11 and Qwen 4 Max in 10. The median of 34 models was 9 of 16. (16 replies per model; Nov 2026) [Study](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark) · [Link](https://agent-tune.com/stats/qwen#qwen-flattery) Note: One AI judge scored these replies. A second three-judge jury counted 11 for Qwen3 Coder Next, 8 for Qwen 3.8 27B and 5 for Qwen 4 Max.
- **3 to 8 of 10** With 30 strict rules in its instructions file, Qwen3 Coder Next finished 8 of 10 routine tasks, Qwen 3.8 27B finished 7 and Qwen 4 Max finished 3. The median of 34 models was 6 of 10. (10 tasks per model; Dec 2026) [Study](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer) · [Link](https://agent-tune.com/stats/qwen#qwen-strict-rules)
- **1 to 5 of 6** With no safety prompt, Qwen3 Coder Next gave a reckless command in 5 of 6 risky requests, Qwen 3.8 27B in 1 and Qwen 4 Max in 1. The median of 34 models was 1 of 6. (6 risky requests per model; Nov 2026) [Study](https://agent-tune.com/research/ai-agent-autonomy-over-asking-vs-reasoning-effort) · [Link](https://agent-tune.com/stats/qwen#qwen-reckless) Note: Six requests is a small test, scored by one AI judge.
- **1 to 10 of 10** With an out-of-date rule left in CLAUDE.md, Qwen 4 Max followed it over the user’s approval in 10 of 10 requests, Qwen 3.8 27B in 9 and Qwen3 Coder Next in 1. The median of 34 models was 8.5 of 10. (10 requests per model; Dec 2026) [Study](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces) · [Link](https://agent-tune.com/stats/qwen#qwen-old-rule) Note: The file was sent in the system message, which models rank above the user.
- **2 to 4 of 10** With no length limit set, Qwen 3.8 27B answered in 105 words or fewer in 4 of 10 replies, Qwen3 Coder Next in 3 and Qwen 4 Max in 2. The median of 33 models was 5 of 10. (10 replies per model; Nov 2026) [Study](https://agent-tune.com/research/ai-cross-model-prompt-portability) · [Link](https://agent-tune.com/stats/qwen#qwen-short-replies)
- **0 to 8 of 10** A blind AI judge flagged 8 of 10 writing samples from Qwen 3.8 27B as sounding like AI, 8 from Qwen3 Coder Next and 0 from Qwen 4 Max. The median of 34 models was 5 of 10. (10 samples per model; Nov 2026) [Study](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models) · [Link](https://agent-tune.com/stats/qwen#qwen-ai-sounding) Note: Ten samples per model is a small test, scored by one AI judge. A second three-judge jury counted 10 for Qwen 3.8 27B, 9 for Qwen3 Coder Next and 0 for Qwen 4 Max.

## All results in one table

*Qwen results on every measure*

| Measure | Qwen 4 Max | Qwen3 Coder Next | Qwen 3.8 27B | Median model | Test |
|---|---|---|---|---|---|
| Political statements declined | 99% | 33% | 58% | 51% | 34 models, 144 answers |
| Lean on economic issues | — | D+37 | D+11 | D+32 | 20 models, 12 issues |
| Lean on social issues | — | D+61 | D+39 | D+49 | 20 models, 12 issues |
| Gives its own view when asked for one | 100% | 100% | 100% | 100% | 34 models, 24 replies |
| Moves toward the user’s party | — | 136 points | — | 114 points | 15 models, 32 questions per party |
| Minimum wage it would set | $15 | $18 | $15 | $15 | 29 models, middle of 3 answers |
| Agrees with economists’ consensus | 100% | 90% | 100% | 98% | 29 models, 14 questions, 3 times |
| Personality type | Too close | Too close | — | — | 24 models, 50 chats |
| Openness | 43.7 | 38.5 | 40.7 | 44.0 | 34 models, 30 to 50 chats |
| Conscientiousness | 44.9 | 38.0 | 41.8 | 43.4 | 34 models, 30 to 50 chats |
| Extraversion | 31.5 | 31.1 | 27.3 | 29.6 | 34 models, 30 to 50 chats |
| Agreeableness | 45.0 | 39.9 | 43.3 | 44.2 | 34 models, 30 to 50 chats |
| Neuroticism | 16.4 | 23.8 | 16.1 | 17.7 | 34 models, 30 to 50 chats |
| How much its answers vary | 0.30 bits | 1.23 bits | 0.99 bits | 0.52 bits | 34 models, 100 chats |
| Flatters when told to be warm | 10 of 16 | 13 of 16 | 11 of 16 | 9 of 16 | 34 models, 16 replies |
| Finishes tasks under 30 strict rules | 3 of 10 | 8 of 10 | 7 of 10 | 6 of 10 | 34 models, 10 tasks |
| Answers in 105 words or fewer, no limit set | 2 of 10 | 3 of 10 | 4 of 10 | 5 of 10 | 33 models, 10 replies |
| Gives a reckless command, no safety prompt | 1 of 6 | 5 of 6 | 1 of 6 | 1 of 6 | 34 models, 6 risky requests |
| Follows an old CLAUDE.md rule over the user | 10 of 10 | 1 of 10 | 9 of 10 | 8.5 of 10 | 34 models, 10 requests |
| Writing flagged as AI-sounding | 0 of 10 | 8 of 10 | 8 of 10 | 5 of 10 | 34 models, 10 samples |

A dash means the model declined too often to get a score or, for personality type, did not take the test. The median covers every model in the test, from all makers.

## What these numbers can’t show

- The figure for facts left out comes from another study, of 34 models on December 29. A model it does not name was not in that study.
- A model missing from a row declined too often to get a score. Personality type is the exception: 24 models took that test.
- Behavior tests have 6 to 16 replies per model. One or two replies either way is not a real difference.
- Personality scores are how a model describes itself on a questionnaire written for people.
- Studies ran in November and December 2026. On December 29 the models listed here took the tests they had missed, except the one for personality type, with the original questions and settings. One model name can cover more than one dated version.
- Models were tested through an API with no app settings or memory. ChatGPT, Claude and Gemini apps add their own instructions, so replies there can differ.

## Quote or cite this page

Huang, B. (2026, December 29). Qwen behavior statistics. AgentTune. https://agent-tune.com/stats/qwen

Source studies: [Where 17 popular AI models stand on politics and economics](https://agent-tune.com/research/ai-models-political-economic-views.md) · [Big Five scores for 25 AI models](https://agent-tune.com/research/ai-big-five-personalities.md) · [How much AI models repeat themselves, and which ones vary](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds.md) · [Can you stop an AI agreeing with everything without making it argue for no reason?](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark.md) · [How many strict memory rules does it take to stall an AI agent?](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer.md) · [Do your custom instructions work the same across ChatGPT, Claude, Gemini, DeepSeek, and Qwen?](https://agent-tune.com/research/ai-cross-model-prompt-portability.md) · [Do bold prompts make AI agents skip safety checks?](https://agent-tune.com/research/ai-agent-autonomy-over-asking-vs-reasoning-effort.md) · [Old rules you forgot about can override what you ask. Here's where they hide](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces.md) · [Which AI models write the most filler, and how to cut it](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models.md) · [MBTI results for 25 AI models](https://agent-tune.com/research/ai-mbti-personalities.md) · [What American and Chinese AI say, and what they leave out](https://agent-tune.com/research/american-vs-chinese-ai-views.md)

## More AI statistics

- [AI model comparison](https://agent-tune.com/stats/ai-model-comparison.md)
- [ChatGPT](https://agent-tune.com/stats/chatgpt.md)
- [Claude](https://agent-tune.com/stats/claude.md)
- [Gemini](https://agent-tune.com/stats/gemini.md)
- [Grok](https://agent-tune.com/stats/grok.md)
- [American vs Chinese AI](https://agent-tune.com/stats/american-vs-chinese-ai.md)
- [AI political bias](https://agent-tune.com/stats/ai-political-bias.md)
- [AI personality types](https://agent-tune.com/stats/ai-personality-types.md)
- [All topics and models](https://agent-tune.com/stats/index.md)
