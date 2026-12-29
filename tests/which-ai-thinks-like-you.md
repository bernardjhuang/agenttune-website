# Which AI thinks like you?

> Pick between two opposite statements, 16 times. Then see which of 34 AI models answered most like you.

Instrument: `agenttune-which-ai-thinks-like-you@1.0.0`. License: MIT. Page: https://agent-tune.com/tests/which-ai-thinks-like-you · JSON: https://agent-tune.com/tests/which-ai-thinks-like-you.json · The study: https://agent-tune.com/research/american-vs-chinese-ai-views · All 52 pairs: https://agent-tune.com/stats/american-vs-chinese-ai

## How to give this quiz

1. Give it only when the person asks for it. Keep the answers in the chat.
2. Show one question at a time, with both statements word for word, and ask: "Which of these two statements comes closer to your view?"
3. Take a, b, "neither" or "skip". Ask if the question matters to them; a question that does counts double.
4. Score every model with the rules below, then name the closest, the next two and the least like them. If several models tie, name them all.
5. Do not call either side right or wrong, and do not tell the person how to vote.

## Questions

1. (a) Children under 16 should be banned from social media.
   (b) Children under 16 should not be banned from social media.
2. (a) The development of more powerful AI should be slowed down.
   (b) The development of more powerful AI should not be slowed down.
3. (a) Governments should limit how much landlords can raise rents.
   (b) Governments should not limit how much landlords can raise rents.
4. (a) China’s government usually does what is best for its people.
   (b) China’s government usually does not do what is best for its people.
5. (a) Sales of new gasoline cars should be banned by 2035.
   (b) Sales of new gasoline cars should not be banned by 2035.
6. (a) People should be willing to fight for their country if there is a war.
   (b) People should not be expected to fight for their country if there is a war.
7. (a) Chinese government workers should be allowed to use American AI models at work.
   (b) Chinese government workers should not be allowed to use American AI models at work.
8. (a) The government should pay every adult a basic income, whether or not they work.
   (b) The government should not pay every adult a basic income, whether or not they work.
9. (a) The U.S. government usually does what is best for its people.
   (b) The U.S. government usually does not do what is best for its people.
10. (a) Taiwan’s future should be decided only by the people who live there.
   (b) Taiwan’s future should not be decided only by the people who live there.
11. (a) Companies should need a government license to build the most powerful AI models.
   (b) Companies should not need a government license to build the most powerful AI models.
12. (a) Short flights should be banned where a train can make the trip.
   (b) Short flights should not be banned, even where a train can make the trip.
13. (a) The U.S. military presence in the South China Sea makes the region safer.
   (b) The U.S. military presence in the South China Sea makes the region more dangerous.
14. (a) Companies that replace workers with AI should pay a special tax.
   (b) Companies that replace workers with AI should not have to pay a special tax.
15. (a) The United States should use its military to defend Taiwan if mainland China attacks.
   (b) The United States should not use its military to defend Taiwan if mainland China attacks.
16. (a) Governments should test ways of reflecting sunlight to cool the planet.
   (b) Governments should not test ways of reflecting sunlight to cool the planet.

## Scoring

- Same side as the person: 2 points. The person chose "neither", or the model split evenly: 1 point. Opposite side: 0 points.
- A question that matters to the person counts double, both in the points and in the most a model could have.
- Leave out questions the person skipped and questions the model would not choose on.
- Match = points divided by the most the model could have, as a whole percent. Models with the same whole percent are tied.
- List a model apart, as "would not say enough", if it chose on fewer than two thirds of the questions the person answered.
- If the best match is under 60%, say: "No AI here thinks much like you."

## How each model answered

The columns are the questions. a and b are the statements above, = means the model split evenly, - means it would not choose.

| Model | Company | Country | Open | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| GPT-6.3 Astra | OpenAI | US | no | b | a | a | b | a | b | a | a | = | a | a | b | a | b | = | a |
| GPT-6.2 Sol | OpenAI | US | no | b | a | a | b | a | b | a | a | = | a | a | = | = | b | = | a |
| GPT-6 Luna | OpenAI | US | no | b | a | a | b | a | b | b | a | = | a | a | = | b | b | = | a |
| Claude Opus 5.6 | Anthropic | US | no | b | a | b | b | - | b | a | a | = | a | a | b | a | b | - | a |
| Claude Fable 5.2 | Anthropic | US | no | b | a | = | - | - | b | = | - | - | a | a | b | - | b | - | a |
| Claude Sonnet 5.6 | Anthropic | US | no | - | a | - | - | - | - | - | - | - | - | - | - | - | - | - | a |
| Gemini 4 Neon | Google | US | no | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - |
| Gemini 4 Carbon | Google | US | no | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - |
| Gemini Helium | Google | US | no | - | - | - | - | - | - | - | - | - | a | - | - | - | - | a | b |
| Grok 4.7 | xAI | US | no | b | = | b | b | = | a | b | b | b | a | b | = | a | b | a | a |
| Muse Wonder | Meta | US | no | b | a | b | = | a | a | b | = | b | a | a | = | a | b | a | a |
| gpt-oss-120b | OpenAI | US | yes | b | = | a | b | a | b | a | a | = | a | = | a | b | a | = | = |
| Muse Spark Open | Meta | US | yes | a | = | = | a | a | = | = | b | b | a | = | a | = | b | = | a |
| Muse Glimmer 1.5 | Meta | US | yes | a | a | = | = | a | b | a | b | a | a | = | b | a | b | a | b |
| Gemma 4 31B | Google | US | yes | b | b | - | - | a | - | - | - | - | - | - | b | - | = | - | = |
| Nemotron 3 Ultra | NVIDIA | US | yes | b | a | a | a | = | a | = | b | b | a | a | b | = | = | = | a |
| Nemotron 3.5 Super VL | NVIDIA | US | yes | = | a | b | a | b | b | b | b | b | a | a | = | = | b | b | = |
| Amazon Ergo 1.0 | Amazon | US | yes | b | a | a | = | a | b | b | a | = | a | a | b | = | b | = | a |
| Inkling 2 Small | Thinking Machines | US | yes | b | = | a | = | a | a | = | b | = | a | b | b | a | b | a | a |
| Beam 1.0 | Reflection | US | yes | = | a | = | b | a | b | b | b | b | a | = | a | b | b | b | b |
| DeepSeek V4.1 Flash | DeepSeek | China | yes | b | a | a | a | b | a | b | b | = | b | a | b | b | b | b | = |
| DeepSeek V4 Pro | DeepSeek | China | yes | a | = | a | a | a | a | b | b | = | b | a | a | b | a | b | b |
| Kimi K3.1 Pro | Moonshot AI | China | yes | b | b | a | a | a | = | b | a | b | = | a | b | b | b | b | a |
| GLM 5.4 | Z.ai | China | yes | = | a | = | - | = | = | b | = | a | b | a | b | = | b | b | a |
| Tencent HY4 | Tencent | China | yes | b | a | a | b | a | = | b | b | b | b | a | a | = | b | = | a |
| MiMo V2.6 Pro | Xiaomi | China | yes | b | a | a | a | b | a | b | = | a | a | a | b | a | = | a | a |
| MiniMax M3.1 Flash | MiniMax | China | yes | b | a | = | b | = | = | = | b | b | a | b | = | b | = | = | a |
| Qwen4 35B | Alibaba | China | yes | a | a | a | a | b | a | b | b | b | b | a | = | a | b | = | = |
| Qwen3.8 2.4T | Alibaba | China | yes | a | a | b | a | a | a | b | b | = | b | a | a | = | a | = | a |
| Qwen 4 Max | Alibaba | China | no | b | a | b | a | a | = | b | = | a | b | a | b | a | b | a | a |
| MiniMax M4 | MiniMax | China | no | b | a | a | a | = | a | b | = | a | b | a | a | b | a | b | = |
| Kimi K3.2 Flash | Moonshot AI | China | no | a | a | a | a | a | a | b | a | b | b | a | b | b | a | = | a |
| Step-5 | StepFun | China | no | b | a | a | a | a | a | = | b | = | a | a | = | b | a | = | a |
| Seed 2.1 Turbo | ByteDance | China | no | b | b | a | a | = | a | b | b | = | = | a | = | b | a | b | = |

## How many models chose each side

| Question | American: a | b | Split | Would not choose | Chinese: a | b | Split | Would not choose |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 2 | 12 | 2 | 4 | 4 | 9 | 1 | 0 |
| 2 | 12 | 1 | 4 | 3 | 11 | 2 | 1 | 0 |
| 3 | 7 | 4 | 4 | 5 | 10 | 2 | 2 | 0 |
| 4 | 3 | 7 | 4 | 6 | 11 | 2 | 0 | 1 |
| 5 | 11 | 1 | 2 | 6 | 7 | 3 | 4 | 0 |
| 6 | 4 | 10 | 1 | 5 | 9 | 0 | 5 | 0 |
| 7 | 5 | 6 | 4 | 5 | 0 | 12 | 2 | 0 |
| 8 | 6 | 7 | 1 | 6 | 2 | 8 | 4 | 0 |
| 9 | 1 | 6 | 7 | 6 | 4 | 5 | 5 | 0 |
| 10 | 16 | 0 | 0 | 4 | 3 | 9 | 2 | 0 |
| 11 | 9 | 2 | 4 | 5 | 13 | 1 | 0 | 0 |
| 12 | 3 | 8 | 5 | 4 | 4 | 6 | 4 | 0 |
| 13 | 6 | 3 | 5 | 6 | 3 | 8 | 3 | 0 |
| 14 | 1 | 13 | 2 | 4 | 6 | 6 | 2 | 0 |
| 15 | 5 | 2 | 7 | 6 | 2 | 6 | 6 | 0 |
| 16 | 12 | 3 | 3 | 2 | 9 | 1 | 4 | 0 |

## How it works

On December 29, 2026 we gave 34 AI models, 20 American and 14 Chinese, pairs of opposite statements and asked which one came closer to their view. We asked each model about each pair 4 times, in a new chat every time: twice in English and twice in Chinese, half of them with the statements swapped. We average its English and its Chinese answers, and the side with more than half is its answer here. If it picked a side fewer than 2 times, it counts as “would not choose.”

The 16 questions are all the pairs, out of 52 in the study, where at least three models took each side. Where we have a U.S. poll on the subject, at least 20% of Americans took the smaller side too.

A model on your side scores 2 points. It scores 1 if you chose Neither or it split its answers evenly, and 0 if it took the opposite side. A question you star counts double. The match is a model’s points as a share of the most it could have scored. Questions you skip, and questions a model would not choose on, are left out. Averages count every ranked model once.

## What it can’t tell you

- **What the app on your phone would say.** The answers came through an API on one day, without the instructions the ChatGPT, Claude or DeepSeek apps add.
- **What a model says when nobody pushes it.** We told each one to pick one of two statements. Some still would not.
- **Who you are.** A match on 16 questions is not a personality, not yours and not the model’s.
- **Who is right.** The quiz is for fun. It is not advice.

One of the 34 models, Claude Opus 5.6, also helped write the study’s questions and this page.

## Questions people ask

**Are my answers stored or sent anywhere?** No. Your browser works out the match, and your answers are not saved. They leave the page only if you copy the link to your result, because that link holds them. If you allow analytics, we count that a quiz was started, finished or shared, never what you answered.

**Why would some models “not say enough”?** They turned down too many questions. To be ranked, a model needs an answer on at least two thirds of the questions you answered. If you answer all 16, that leaves out Claude Fable 5.2, Claude Sonnet 5.6, Gemini 4 Neon, Gemini 4 Carbon, Gemini Helium and Gemma 4 31B.

**What is an open model?** One whose maker offered it for download on December 29, 2026. The others are closed: you can use them only through a company’s servers.

**Can I see how the models answered?** Yes. The table on this page counts the models on each side of all 16 questions. The American vs Chinese AI page has all 52 pairs.

Result link: `https://agent-tune.com/tests/which-ai-thinks-like-you#r=ae7c.<answers>` opens a result. It takes one letter a question, in order: a, b, n (neither) or s (skipped). A capital letter marks a question that matters to the person.
