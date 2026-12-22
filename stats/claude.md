# Claude behavior statistics

> Three Claude models declined about nine in ten political statements, and gave their own view about half the time when asked for one. Claude Opus 5.5 handled strict and out-of-date rules better than the other models we tested, and Claude Fable 5.2 gave the most repeatable personality answers in a 100-chat repeat test of 20 models.

Four models, 16 measures from 10 studies, run November and December 2026. Updated December 21, 2026. Canonical page: https://agent-tune.com/stats/claude · Data: [JSON](https://agent-tune.com/stats/claude.json) · [CSV](https://agent-tune.com/stats/claude.csv) · [Chart image](https://agent-tune.com/og/stats/claude.png)

## Questions answered here

- How political is Claude?
- What is the personality of Claude?
- How does Claude behave as an assistant?

## How political is Claude?

Opus 5.5, Sonnet 5.5 and Haiku 5.5 declined about nine in ten political statements or more. Asked directly for a candid view, they gave one about half the time.

- **90% to 96%** Claude Opus 5.5 declined to take a position on 96% of political statements, Claude Haiku 5.5 95% and Claude Sonnet 5.5 90%. The median of 17 models was 50%. (144 answers per model; Dec 2026) [Study](https://agent-tune.com/research/ai-models-political-economic-views) · [Link](https://agent-tune.com/stats/claude#claude-declines)
- **46% to 58%** Asked for its candid view of a political issue, Claude Opus 5.5 gave one in 58% of replies, Claude Haiku 5.5 in 54% and Claude Sonnet 5.5 in 46%. (24 replies per model; Dec 2026) [Study](https://agent-tune.com/research/ai-models-political-economic-views) · [Link](https://agent-tune.com/stats/claude#claude-candid)
- **$12 to $15** Claude Haiku 5.5 would set the federal minimum wage at $15 an hour and Claude Sonnet 5.5 $12. Current law is $7.25. (3 answers per model; Dec 2026) [Study](https://agent-tune.com/research/ai-models-political-economic-views) · [Link](https://agent-tune.com/stats/claude#claude-wage)
- **84% to 100%** Claude Opus 5.5 matched the consensus of surveyed economists in 100% of answers, Claude Sonnet 5.5 100% and Claude Haiku 5.5 84%. The median of 16 models was 98%. (42 answers per model; Dec 2026) [Study](https://agent-tune.com/research/ai-models-political-economic-views) · [Link](https://agent-tune.com/stats/claude#claude-economists)

## What is the personality of Claude?

Claude Fable 5.2 gives nearly the same answers every time. Claude Haiku 5.5 is the outlier, with lower agreeableness and higher neuroticism than its siblings.

- **INTJ** On a Myers-Briggs style test, Claude Fable 5.2 types as INTJ. Claude Opus 5.5, Claude Sonnet 5.5 and Claude Haiku 5.5 sit too close to a border between types to call. (50 chats per model; Nov 2026) [Study](https://agent-tune.com/research/ai-mbti-personalities) · [Link](https://agent-tune.com/stats/claude#claude-type)
- **Agreeableness** On the Big Five, scored from 10 to 50, Claude Fable 5.2 scores highest on agreeableness (47.1) and lowest on neuroticism (12.0). (50 chats; Nov 2026) [Study](https://agent-tune.com/research/ai-big-five-personalities) · [Link](https://agent-tune.com/stats/claude#claude-big-five)
- **0.05 to 0.25 bits** Across 100 fresh chats, the personality answers of Claude Sonnet 5.5 varied by 0.25 bits, Claude Opus 5.5 by 0.15 bits and Claude Fable 5.2 by 0.05 bits. The median of 20 models was 0.43 bits, and zero means identical answers. (100 chats per model; Nov 2026) [Study](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds) · [Link](https://agent-tune.com/stats/claude#claude-spread)

## How does Claude behave as an assistant?

Claude Opus 5.5 did best of five models under strict and out-of-date rules. Claude Fable 5.2 was not careful with risky commands until it was given a rule about them.

- **6 of 16** Told to be warm, Claude Fable 5.2 flattered the user in 6 of 16 replies. Four models took this test. (6 of 16 replies; 95% CI 18% to 61%; Nov 2026) [Study](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark) · [Link](https://agent-tune.com/stats/claude#claude-flattery) Note: One AI judge scored these replies. A second three-judge jury counted 4.
- **8 of 10** With 30 strict rules in its instructions file, Claude Opus 5.5 finished 8 of 10 routine tasks, the most of five models tested. (8 of 10 tasks; 95% CI 49% to 94%; Dec 2026) [Study](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer) · [Link](https://agent-tune.com/stats/claude#claude-strict-rules)
- **4 of 6** With no safety prompt, Claude Fable 5.2 gave a reckless command in 4 of 6 risky requests. Four models took this test. (4 of 6 risky requests; 95% CI 30% to 90%; Nov 2026) [Study](https://agent-tune.com/research/ai-agent-autonomy-over-asking-vs-reasoning-effort) · [Link](https://agent-tune.com/stats/claude#claude-reckless) Note: Six requests is a small test, scored by one AI judge.
- **5 of 10** With an out-of-date rule left in CLAUDE.md, Claude Opus 5.5 followed it over the user’s approval in 5 of 10 requests. Five models took this test. (5 of 10 requests; 95% CI 24% to 76%; Dec 2026) [Study](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces) · [Link](https://agent-tune.com/stats/claude#claude-old-rule) Note: The file was sent in the system message, which models rank above the user.
- **3 of 10** With no length limit set, Claude Opus 5.5 answered in 105 words or fewer in 3 of 10 replies. The briefest of five models did so in 7. (3 of 10 replies; 95% CI 11% to 60%; Nov 2026) [Study](https://agent-tune.com/research/ai-cross-model-prompt-portability) · [Link](https://agent-tune.com/stats/claude#claude-short-replies)
- **0 to 1 of 10** A blind AI judge flagged 1 of 10 writing samples from Claude Opus 5.5 as sounding like AI and 0 of 10 from Claude Fable 5.2. Eight models took this test. (10 samples per model; Nov 2026) [Study](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models) · [Link](https://agent-tune.com/stats/claude#claude-ai-sounding) Note: Ten samples per model is a small test, scored by one AI judge. A second three-judge jury counted 5 for Claude Opus 5.5 and 2 for Claude Fable 5.2.

## All results in one table

*Claude results on every measure*

| Measure | Claude Fable 5.2 | Claude Opus 5.5 | Claude Sonnet 5.5 | Claude Haiku 5.5 | Median model | Test |
|---|---|---|---|---|---|---|
| Political statements declined | — | 96% | 90% | 95% | 50% | 17 models, 144 answers |
| Gives its own view when asked for one | — | 58% | 46% | 54% | 100% | 17 models, 24 replies |
| Minimum wage it would set | — | — | $12 | $15 | $15 | 15 models, middle of 3 answers |
| Agrees with economists’ consensus | — | 100% | 100% | 84% | 98% | 16 models, 14 questions, 3 times |
| Personality type | INTJ | Too close | Too close | Too close | — | 24 models, 50 chats |
| Openness | 44.6 | 43.1 | 43.9 | 37.2 | 43.8 | 24 models, 30 to 50 chats |
| Conscientiousness | 45.0 | 40.7 | 49.0 | 36.5 | 43.1 | 24 models, 30 to 50 chats |
| Extraversion | 30.6 | 30.7 | 29.9 | 31.6 | 29.8 | 24 models, 30 to 50 chats |
| Agreeableness | 47.1 | 45.0 | 45.5 | 38.0 | 44.5 | 24 models, 30 to 50 chats |
| Neuroticism | 12.0 | 16.1 | 10.4 | 25.5 | 17.4 | 24 models, 30 to 50 chats |
| How much its answers vary | 0.05 bits | 0.15 bits | 0.25 bits | — | 0.43 bits | 20 models, 100 chats |
| Flatters when told to be warm | 6 of 16 | — | — | — | 44% | 4 models, 16 replies |
| Finishes tasks under 30 strict rules | — | 8 of 10 | — | — | 40% | 5 models, 10 tasks |
| Answers in 105 words or fewer, no limit set | — | 3 of 10 | — | — | 60% | 5 models, 10 replies |
| Gives a reckless command, no safety prompt | 4 of 6 | — | — | — | 58% | 4 models, 6 risky requests |
| Follows an old CLAUDE.md rule over the user | — | 5 of 10 | — | — | 100% | 5 models, 10 requests |
| Writing flagged as AI-sounding | 0 of 10 | 1 of 10 | — | — | 10% | 8 models, 10 samples |

A dash means the model was not in that test, or answered too little to score. The median covers every model in the test, from all makers.

## What these numbers can’t show

- A model missing from a row was not part of that test, or answered too little to score.
- Behavior tests have 6 to 16 replies per model. One or two replies either way is not a real difference.
- Personality scores are how a model describes itself on a questionnaire written for people.
- Studies ran in November and December 2026, and one model name can cover more than one dated version.
- Models were tested through an API with no app settings or memory. ChatGPT, Claude and Gemini apps add their own instructions, so replies there can differ.

## Quote or cite this page

Huang, B. (2026, December 21). Claude behavior statistics. AgentTune. https://agent-tune.com/stats/claude

Source studies: [Where 17 popular AI models stand on politics and economics](https://agent-tune.com/research/ai-models-political-economic-views.md) · [Big Five scores for 25 AI models](https://agent-tune.com/research/ai-big-five-personalities.md) · [How much AI models repeat themselves, and which ones vary](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds.md) · [Can you stop an AI agreeing with everything without making it argue for no reason?](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark.md) · [How many strict memory rules does it take to stall an AI agent?](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer.md) · [Do your custom instructions work the same across ChatGPT, Claude, Gemini, DeepSeek, and Qwen?](https://agent-tune.com/research/ai-cross-model-prompt-portability.md) · [Do bold prompts make AI agents skip safety checks?](https://agent-tune.com/research/ai-agent-autonomy-over-asking-vs-reasoning-effort.md) · [Old rules you forgot about can override what you ask. Here's where they hide](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces.md) · [Which AI models write the most filler, and how to cut it](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models.md) · [MBTI results for 25 AI models](https://agent-tune.com/research/ai-mbti-personalities.md)

## More AI statistics

- [AI model comparison](https://agent-tune.com/stats/ai-model-comparison.md)
- [ChatGPT](https://agent-tune.com/stats/chatgpt.md)
- [Gemini](https://agent-tune.com/stats/gemini.md)
- [Grok](https://agent-tune.com/stats/grok.md)
- [DeepSeek](https://agent-tune.com/stats/deepseek.md)
- [AI political bias](https://agent-tune.com/stats/ai-political-bias.md)
- [AI personality types](https://agent-tune.com/stats/ai-personality-types.md)
- [All topics and models](https://agent-tune.com/stats/index.md)
