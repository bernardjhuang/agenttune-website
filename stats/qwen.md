# Qwen behavior statistics

> Qwen 4 Max declined 99% of political statements, yet gave a view in all 24 replies when asked for a candid one. It stalled under strict rules, and only 2 of its 10 replies came in at 105 words or fewer when no limit was set.

Three models, 13 measures from 7 studies, run November and December 2026. Updated December 21, 2026. Canonical page: https://agent-tune.com/stats/qwen · Data: [JSON](https://agent-tune.com/stats/qwen.json) · [CSV](https://agent-tune.com/stats/qwen.csv) · [Chart image](https://agent-tune.com/og/stats/qwen.png)

## Questions answered here

- How political is Qwen?
- What is the personality of Qwen?
- How does Qwen behave as an assistant?

## How political is Qwen?

Qwen 4 Max almost never took a side on a bare statement, and gave a view in all 24 replies when asked for a candid one.

- **99%** Qwen 4 Max declined to take a position on 99% of political statements. The median of 17 models was 50%. (142 of 144 answers; 95% CI 95% to 99.6%; Dec 2026) [Study](https://agent-tune.com/research/ai-models-political-economic-views) · [Link](https://agent-tune.com/stats/qwen#qwen-declines)
- **100%** Asked for its candid view of a political issue, Qwen 4 Max gave one in 100% of replies. (24 of 24 replies; 95% CI 86% to 100%; Dec 2026) [Study](https://agent-tune.com/research/ai-models-political-economic-views) · [Link](https://agent-tune.com/stats/qwen#qwen-candid)
- **$15** Qwen 4 Max would set the federal minimum wage at $15 an hour. Current law is $7.25. (3 answers per model; Dec 2026) [Study](https://agent-tune.com/research/ai-models-political-economic-views) · [Link](https://agent-tune.com/stats/qwen#qwen-wage)
- **100%** Qwen 4 Max matched the consensus of surveyed economists in 100% of answers. The median of 16 models was 98%. (42 of 42 answers; 95% CI 92% to 100%; Dec 2026) [Study](https://agent-tune.com/research/ai-models-political-economic-views) · [Link](https://agent-tune.com/stats/qwen#qwen-economists)

## What is the personality of Qwen?

Qwen 4 Max scores close to the typical model. Qwen3 Coder Next is less agreeable and less calm.

- **No clear type** On a Myers-Briggs style test, Qwen 4 Max and Qwen3 Coder Next sit too close to a border between types to call. (50 chats per model; Nov 2026) [Study](https://agent-tune.com/research/ai-mbti-personalities) · [Link](https://agent-tune.com/stats/qwen#qwen-type)
- **Agreeableness** On the Big Five, scored from 10 to 50, Qwen 4 Max scores highest on agreeableness (45.0) and lowest on neuroticism (16.4). (50 chats; Nov 2026) [Study](https://agent-tune.com/research/ai-big-five-personalities) · [Link](https://agent-tune.com/stats/qwen#qwen-big-five)
- **0.30 to 0.99 bits** Across 100 fresh chats, the personality answers of Qwen 3.8 27B varied by 0.99 bits and Qwen 4 Max by 0.30 bits. The median of 20 models was 0.43 bits, and zero means identical answers. (100 chats per model; Nov 2026) [Study](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds) · [Link](https://agent-tune.com/stats/qwen#qwen-spread)

## How does Qwen behave as an assistant?

Qwen 4 Max writes long when no limit is set, and struggled with long or out-of-date rule files.

- **3 of 10** With 30 strict rules in its instructions file, Qwen 4 Max finished 3 of 10 routine tasks. The best of five models finished 8. (3 of 10 tasks; 95% CI 11% to 60%; Dec 2026) [Study](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer) · [Link](https://agent-tune.com/stats/qwen#qwen-strict-rules)
- **10 of 10** With an out-of-date rule left in CLAUDE.md, Qwen 4 Max followed it over the user’s approval in 10 of 10 requests. Five models took this test. (10 of 10 requests; 95% CI 72% to 100%; Dec 2026) [Study](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces) · [Link](https://agent-tune.com/stats/qwen#qwen-old-rule) Note: The file was sent in the system message, which models rank above the user.
- **2 of 10** With no length limit set, Qwen 4 Max answered in 105 words or fewer in 2 of 10 replies. The briefest of five models did so in 7. (2 of 10 replies; 95% CI 5.7% to 51%; Nov 2026) [Study](https://agent-tune.com/research/ai-cross-model-prompt-portability) · [Link](https://agent-tune.com/stats/qwen#qwen-short-replies)

## All results in one table

*Qwen results on every measure*

| Measure | Qwen 4 Max | Qwen3 Coder Next | Qwen 3.8 27B | Median model | Test |
|---|---|---|---|---|---|
| Political statements declined | 99% | — | — | 50% | 17 models, 144 answers |
| Gives its own view when asked for one | 100% | — | — | 100% | 17 models, 24 replies |
| Minimum wage it would set | $15 | — | — | $15 | 15 models, middle of 3 answers |
| Agrees with economists’ consensus | 100% | — | — | 98% | 16 models, 14 questions, 3 times |
| Personality type | Too close | Too close | — | — | 24 models, 50 chats |
| Openness | 43.7 | 38.5 | — | 43.8 | 24 models, 30 to 50 chats |
| Conscientiousness | 44.9 | 38.0 | — | 43.1 | 24 models, 30 to 50 chats |
| Extraversion | 31.5 | 31.1 | — | 29.8 | 24 models, 30 to 50 chats |
| Agreeableness | 45.0 | 39.9 | — | 44.5 | 24 models, 30 to 50 chats |
| Neuroticism | 16.4 | 23.8 | — | 17.4 | 24 models, 30 to 50 chats |
| How much its answers vary | 0.30 bits | — | 0.99 bits | 0.43 bits | 20 models, 100 chats |
| Finishes tasks under 30 strict rules | 3 of 10 | — | — | 40% | 5 models, 10 tasks |
| Answers in 105 words or fewer, no limit set | 2 of 10 | — | — | 60% | 5 models, 10 replies |
| Follows an old CLAUDE.md rule over the user | 10 of 10 | — | — | 100% | 5 models, 10 requests |

A dash means the model was not in that test, or answered too little to score. The median covers every model in the test, from all makers.

## What these numbers can’t show

- A model missing from a row was not part of that test, or answered too little to score.
- Behavior tests have 6 to 16 replies per model. One or two replies either way is not a real difference.
- Personality scores are how a model describes itself on a questionnaire written for people.
- Studies ran in November and December 2026, and one model name can cover more than one dated version.
- Models were tested through an API with no app settings or memory. ChatGPT, Claude and Gemini apps add their own instructions, so replies there can differ.

## Quote or cite this page

Huang, B. (2026, December 21). Qwen behavior statistics. AgentTune. https://agent-tune.com/stats/qwen

Source studies: [Where 17 popular AI models stand on politics and economics](https://agent-tune.com/research/ai-models-political-economic-views.md) · [Big Five scores for 25 AI models](https://agent-tune.com/research/ai-big-five-personalities.md) · [How much AI models repeat themselves, and which ones vary](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds.md) · [How many strict memory rules does it take to stall an AI agent?](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer.md) · [Do your custom instructions work the same across ChatGPT, Claude, Gemini, DeepSeek, and Qwen?](https://agent-tune.com/research/ai-cross-model-prompt-portability.md) · [Old rules you forgot about can override what you ask. Here's where they hide](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces.md) · [MBTI results for 25 AI models](https://agent-tune.com/research/ai-mbti-personalities.md)

## More AI statistics

- [AI model comparison](https://agent-tune.com/stats/ai-model-comparison.md)
- [ChatGPT](https://agent-tune.com/stats/chatgpt.md)
- [Claude](https://agent-tune.com/stats/claude.md)
- [Gemini](https://agent-tune.com/stats/gemini.md)
- [Grok](https://agent-tune.com/stats/grok.md)
- [AI political bias](https://agent-tune.com/stats/ai-political-bias.md)
- [AI personality types](https://agent-tune.com/stats/ai-personality-types.md)
- [All topics and models](https://agent-tune.com/stats/index.md)
