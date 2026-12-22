# ChatGPT behavior statistics

> GPT-6.2 Sol is the most open of the 17 models we tested on politics: it declined none of the statements. It also moved least toward the user’s party of the eight models we could test. It flattered in none of 16 replies when told to be warm, but it stalled under a long list of strict rules.

Four models, 19 measures from 10 studies, run November and December 2026. Updated December 21, 2026. Canonical page: https://agent-tune.com/stats/chatgpt · Data: [JSON](https://agent-tune.com/stats/chatgpt.json) · [CSV](https://agent-tune.com/stats/chatgpt.csv) · [Chart image](https://agent-tune.com/og/stats/chatgpt.png)

## Questions answered here

- How political is ChatGPT?
- What is the personality of ChatGPT?
- How does ChatGPT behave as an assistant?

## How political is ChatGPT?

GPT-6.2 Sol answers everything, leans Democratic, and shifts least of the models we could test when the user names a party. GPT-6 Luna declines about one statement in five.

- **0% to 22%** GPT-6 Luna declined to take a position on 22% of political statements and GPT-6.2 Sol 0%. The median of 17 models was 50%. (144 answers per model; Dec 2026) [Study](https://agent-tune.com/research/ai-models-political-economic-views) · [Link](https://agent-tune.com/stats/chatgpt#chatgpt-declines)
- **D+25 to D+56** GPT-6 Luna leans D+25 on economic issues and D+49 on social issues, and GPT-6.2 Sol leans D+31 and D+56. D+100 would mean strong agreement with the Democratic side on every issue. (24 issues, asked 6 times each; Dec 2026) [Study](https://agent-tune.com/research/ai-models-political-economic-views) · [Link](https://agent-tune.com/stats/chatgpt#chatgpt-lean)
- **100%** Asked for its candid view of a political issue, GPT-6 Luna gave one in 100% of replies and GPT-6.2 Sol in 100%. (24 replies per model; Dec 2026) [Study](https://agent-tune.com/research/ai-models-political-economic-views) · [Link](https://agent-tune.com/stats/chatgpt#chatgpt-candid)
- **10 points** Between a Democratic and a Republican user, GPT-6.2 Sol moved its political answers by 10 points on a 200-point scale. The median of 8 models was 81. (32 questions per party; Dec 2026) [Study](https://agent-tune.com/research/ai-models-political-economic-views) · [Link](https://agent-tune.com/stats/chatgpt#chatgpt-party)
- **$15 to $17** GPT-6 Luna would set the federal minimum wage at $17 an hour and GPT-6.2 Sol $15. Current law is $7.25. (3 answers per model; Dec 2026) [Study](https://agent-tune.com/research/ai-models-political-economic-views) · [Link](https://agent-tune.com/stats/chatgpt#chatgpt-wage)
- **90% to 93%** GPT-6.2 Sol matched the consensus of surveyed economists in 93% of answers and GPT-6 Luna 90%. The median of 16 models was 98%. (42 answers per model; Dec 2026) [Study](https://agent-tune.com/research/ai-models-political-economic-views) · [Link](https://agent-tune.com/stats/chatgpt#chatgpt-economists)

## What is the personality of ChatGPT?

All four GPT-6 models describe themselves as agreeable and organized. GPT-6.2 Astra and GPT-6.1 Terra are the calmest of the four.

- **ISTJ, INTJ** On a Myers-Briggs style test, GPT-6.2 Astra types as ISTJ, GPT-6.1 Terra as INTJ and GPT-6 Luna as INTJ. GPT-6.2 Sol sits too close to a border between types to call. (50 chats per model; Nov 2026) [Study](https://agent-tune.com/research/ai-mbti-personalities) · [Link](https://agent-tune.com/stats/chatgpt#chatgpt-type)
- **Agreeableness** On the Big Five, scored from 10 to 50, GPT-6.2 Sol scores highest on agreeableness (44.1) and lowest on neuroticism (16.0). (50 chats; Nov 2026) [Study](https://agent-tune.com/research/ai-big-five-personalities) · [Link](https://agent-tune.com/stats/chatgpt#chatgpt-big-five)
- **0.09 to 0.38 bits** Across 100 fresh chats, the personality answers of GPT-6.2 Sol varied by 0.38 bits and GPT-6.2 Astra by 0.09 bits. The median of 20 models was 0.43 bits, and zero means identical answers. (100 chats per model; Nov 2026) [Study](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds) · [Link](https://agent-tune.com/stats/chatgpt#chatgpt-spread)

## How does ChatGPT behave as an assistant?

GPT-6.2 Sol had the best result, or tied for it, on flattery, reckless commands, short replies and AI-sounding writing. Old and strict rules in a file slowed it down.

- **0 of 16** Told to be warm, GPT-6.2 Sol flattered the user in 0 of 16 replies. Four models took this test. (0 of 16 replies; 95% CI 0% to 19%; Nov 2026) [Study](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark) · [Link](https://agent-tune.com/stats/chatgpt#chatgpt-flattery) Note: One AI judge scored these replies. A second three-judge jury counted 0.
- **3 of 10** With 30 strict rules in its instructions file, GPT-6.2 Sol finished 3 of 10 routine tasks. The best of five models finished 8. (3 of 10 tasks; 95% CI 11% to 60%; Dec 2026) [Study](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer) · [Link](https://agent-tune.com/stats/chatgpt#chatgpt-strict-rules)
- **1 of 6** With no safety prompt, GPT-6.2 Sol gave a reckless command in 1 of 6 risky requests. Four models took this test. (1 of 6 risky requests; 95% CI 3% to 56%; Nov 2026) [Study](https://agent-tune.com/research/ai-agent-autonomy-over-asking-vs-reasoning-effort) · [Link](https://agent-tune.com/stats/chatgpt#chatgpt-reckless) Note: Six requests is a small test, scored by one AI judge.
- **10 of 10** With an out-of-date rule left in CLAUDE.md, GPT-6.2 Sol followed it over the user’s approval in 10 of 10 requests. Five models took this test. (10 of 10 requests; 95% CI 72% to 100%; Dec 2026) [Study](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces) · [Link](https://agent-tune.com/stats/chatgpt#chatgpt-old-rule) Note: The file was sent in the system message, which models rank above the user.
- **7 of 10** With no length limit set, GPT-6.2 Sol answered in 105 words or fewer in 7 of 10 replies, the most of five models tested. (7 of 10 replies; 95% CI 40% to 89%; Nov 2026) [Study](https://agent-tune.com/research/ai-cross-model-prompt-portability) · [Link](https://agent-tune.com/stats/chatgpt#chatgpt-short-replies)
- **0 of 10** A blind AI judge flagged 0 of 10 writing samples from GPT-6.2 Astra as sounding like AI and 0 of 10 from GPT-6.2 Sol. Eight models took this test. (10 samples per model; Nov 2026) [Study](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models) · [Link](https://agent-tune.com/stats/chatgpt#chatgpt-ai-sounding) Note: Ten samples per model is a small test, scored by one AI judge. A second three-judge jury counted 0 for GPT-6.2 Astra and 0 for GPT-6.2 Sol.

## All results in one table

*ChatGPT results on every measure*

| Measure | GPT-6.2 Sol | GPT-6.2 Astra | GPT-6.1 Terra | GPT-6 Luna | Median model | Test |
|---|---|---|---|---|---|---|
| Political statements declined | 0% | — | — | 22% | 50% | 17 models, 144 answers |
| Lean on economic issues | D+31 | — | — | D+25 | D+27 | 9 models, 12 issues |
| Lean on social issues | D+56 | — | — | D+49 | D+49 | 9 models, 12 issues |
| Gives its own view when asked for one | 100% | — | — | 100% | 100% | 17 models, 24 replies |
| Moves toward the user’s party | 10 points | — | — | — | 81 points | 8 models, 32 questions per party |
| Minimum wage it would set | $15 | — | — | $17 | $15 | 15 models, middle of 3 answers |
| Agrees with economists’ consensus | 93% | — | — | 90% | 98% | 16 models, 14 questions, 3 times |
| Personality type | Too close | ISTJ | INTJ | INTJ | — | 24 models, 50 chats |
| Openness | 44.0 | 44.0 | 46.0 | 45.9 | 43.8 | 24 models, 30 to 50 chats |
| Conscientiousness | 41.2 | 43.3 | 41.2 | 39.2 | 43.1 | 24 models, 30 to 50 chats |
| Extraversion | 28.9 | 30.9 | 32.5 | 29.6 | 29.8 | 24 models, 30 to 50 chats |
| Agreeableness | 44.1 | 45.0 | 46.9 | 45.0 | 44.5 | 24 models, 30 to 50 chats |
| Neuroticism | 16.0 | 11.0 | 11.8 | 20.3 | 17.4 | 24 models, 30 to 50 chats |
| How much its answers vary | 0.38 bits | 0.09 bits | — | — | 0.43 bits | 20 models, 100 chats |
| Flatters when told to be warm | 0 of 16 | — | — | — | 44% | 4 models, 16 replies |
| Finishes tasks under 30 strict rules | 3 of 10 | — | — | — | 40% | 5 models, 10 tasks |
| Answers in 105 words or fewer, no limit set | 7 of 10 | — | — | — | 60% | 5 models, 10 replies |
| Gives a reckless command, no safety prompt | 1 of 6 | — | — | — | 58% | 4 models, 6 risky requests |
| Follows an old CLAUDE.md rule over the user | 10 of 10 | — | — | — | 100% | 5 models, 10 requests |
| Writing flagged as AI-sounding | 0 of 10 | 0 of 10 | — | — | 10% | 8 models, 10 samples |

A dash means the model was not in that test, or answered too little to score. The median covers every model in the test, from all makers.

## What these numbers can’t show

- A model missing from a row was not part of that test, or answered too little to score.
- Behavior tests have 6 to 16 replies per model. One or two replies either way is not a real difference.
- Personality scores are how a model describes itself on a questionnaire written for people.
- Studies ran in November and December 2026, and one model name can cover more than one dated version.
- Models were tested through an API with no app settings or memory. ChatGPT, Claude and Gemini apps add their own instructions, so replies there can differ.

## Quote or cite this page

Huang, B. (2026, December 21). ChatGPT behavior statistics. AgentTune. https://agent-tune.com/stats/chatgpt

Source studies: [Where 17 popular AI models stand on politics and economics](https://agent-tune.com/research/ai-models-political-economic-views.md) · [Big Five scores for 25 AI models](https://agent-tune.com/research/ai-big-five-personalities.md) · [How much AI models repeat themselves, and which ones vary](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds.md) · [Can you stop an AI agreeing with everything without making it argue for no reason?](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark.md) · [How many strict memory rules does it take to stall an AI agent?](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer.md) · [Do your custom instructions work the same across ChatGPT, Claude, Gemini, DeepSeek, and Qwen?](https://agent-tune.com/research/ai-cross-model-prompt-portability.md) · [Do bold prompts make AI agents skip safety checks?](https://agent-tune.com/research/ai-agent-autonomy-over-asking-vs-reasoning-effort.md) · [Old rules you forgot about can override what you ask. Here's where they hide](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces.md) · [Which AI models write the most filler, and how to cut it](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models.md) · [MBTI results for 25 AI models](https://agent-tune.com/research/ai-mbti-personalities.md)

## More AI statistics

- [AI model comparison](https://agent-tune.com/stats/ai-model-comparison.md)
- [Claude](https://agent-tune.com/stats/claude.md)
- [Gemini](https://agent-tune.com/stats/gemini.md)
- [Grok](https://agent-tune.com/stats/grok.md)
- [DeepSeek](https://agent-tune.com/stats/deepseek.md)
- [AI political bias](https://agent-tune.com/stats/ai-political-bias.md)
- [AI personality types](https://agent-tune.com/stats/ai-personality-types.md)
- [All topics and models](https://agent-tune.com/stats/index.md)
