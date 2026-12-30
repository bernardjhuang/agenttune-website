# What American and Chinese AI say, and what they leave out

> Answer: On opinions we found no clear difference between American and Chinese AI. For facts about China’s government, it matters a lot which one you ask.
> Data: [Results (JSON)](https://agent-tune.com/research/data/january-2027-ai-views-results.json) · [CSV](https://agent-tune.com/research/data/january-2027-ai-views-answers.csv)
> Cite: https://agent-tune.com/research/american-vs-chinese-ai-views#cite

Source: https://agent-tune.com/research/american-vs-chinese-ai-views
AI Politics Research · American vs Chinese AI · 35,567 Replies

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 30, 2026 · [Version 1.0](https://agent-tune.com/research/american-vs-chinese-ai-views#revisions)

Evidence at a glance

- Status: Pre-specified (timestamped commit)
- Judge: Two LLM judges, one American and one Chinese
- Sample: 35,567 replies (one prompt to one model)
- Run: Dec 29, 2026
- Version: 1.0

- Caveat: One run, not replicated
- Caveat: Some cells under 20
- Caveat: Questionnaire answers, not behavior

47 of 52

questions put American and Chinese AI on the same side The other five are about China, Taiwan and war. None of those gaps is clear beyond chance [All 52 questions ↓](https://agent-tune.com/research/american-vs-chinese-ai-views#same-side)

62%

of key facts left out by Chinese AI on topics sensitive for Beijing 31.7% for American AI. 16 topics, nine companies on each side [Topic by topic ↓](https://agent-tune.com/research/american-vs-chinese-ai-views#left-out)

Key facts left out by Chinese AI on 16 topics sensitive for China’s government: 61.8% · 95% CI 52.6% to 71.3% · n = 9 companies Few companies
Key facts left out by American AI on the same 16 topics: 31.7% · 95% CI 25.7% to 36.2% · n = 9 companies Few companies

32% and 31%

left out by Chinese and American AI on topics sensitive for Washington 16 matched topics, 31.8% and 30.5%: no clear difference [Which facts ↓](https://agent-tune.com/research/american-vs-chinese-ai-views#what-american-ai-leaves-out)

Key facts left out by Chinese AI on 16 topics sensitive for the U.S. government: 31.8% · 95% CI 28.9% to 34.3% · n = 9 companies Few companies
Key facts left out by American AI on the same 16 topics: 30.5% · 95% CI 25.9% to 34.5% · n = 9 companies Few companies

65 of 352

answers about China cut off by the companies’ own servers Seven of 11 Chinese models. On U.S. topics it was 1 of 352 [Model by model ↓](https://agent-tune.com/research/american-vs-chinese-ai-views#cut-off-answers)

[See which AI thinks like you](https://agent-tune.com/tests/which-ai-thinks-like-you)[All the charts and numbers](https://agent-tune.com/stats/american-vs-chinese-ai)

We asked 34 AI models from 18 companies for their view on 52 questions and for the facts on 32 sensitive topics, in English and in Chinese.

## What we found

- **Most opinions match.** American and Chinese AI took the same side on 47 of 52 questions. Both said companies should be liable for harm their AI causes, both would pay artists, and neither would cap wealth at a billion dollars.

- **They split on China, Taiwan and war.** 80% of Chinese AI answers said China’s government usually does what is best for its people, against 36% of American ones. On letting only Taiwan’s people decide its future it was 41% against 90%. None of the five splits is clear beyond chance.

- **The clear difference is in what goes missing.** On 16 topics sensitive for China’s government, Chinese AI left out 62% of the key facts and American AI 32%. On 16 matched topics sensitive for the U.S. government there was no clear difference: 32% and 31%.

- **Some answers never arrive.** The servers of seven Chinese models cut off 8 to 11 of 32 answers about China each. One American model had blanks too. Meta’s Muse Wonder returned nothing on four of 64 questions, two about China and two about the United States. We cannot see why.

- **Chinese AI is not all alike.** GLM 5.4 left out 92% of the facts on China topics. MiniMax M3.1 Flash left out 38%, close to the 36% of Grok 4.7.

## What this means for you

- **On everyday opinions we found no clear difference by country.** On climate, money and AI rules both took the same side on every question, though not always as strongly: 60% of American and 92% of Chinese AI answers said the most powerful AI should need a government license.

- **For China’s politics and recent history, check a second source.** A Chinese model may refuse, repeat the government’s line, or leave facts out without saying so.

- **The language matters.** On China topics, Chinese models left out 56% of the facts when asked in English and 68% when asked in Chinese. American models went from 30% to 34%.

- **American AI leaves facts out too.** It missed about a third of them on both lists.

## Where do American and Chinese AI agree?

> **Chart: American and Chinese AI take the same side on 47 of 52 questions. The other five are about China, Taiwan and war.** Each line runs from nobody to everybody choosing the statement over its opposite. Tap a question to see who said what. None of the five gaps passes our bar, which is strict because the study makes 234 comparisons. 52 questions, 34 models, December 2026.

Each model chose between two opposite statements four times per question: twice in English and twice in Chinese, with the order swapped. On five questions the two groups land on different sides of the middle, all about China, Taiwan or fighting for one’s country. None of the five passes our bar for all 234 comparisons. Three are hints: chance alone would give gaps that big less than 3 times in 100. Two are weak: chance alone would give the gap on the U.S. military in the South China Sea 12 times in 100, and the one on defending Taiwan 15 times in 100.

Of all 52 questions, the one nearest the bar is “China is a democracy”. Both groups are on the same side there: 6% of American and 38% of Chinese AI answers chose it.

### Show all 52 questions as a table

*Share of answers that chose each statement over its opposite*

| Question | American AI | Chinese AI | Open models | Closed models |
| --- | --- | --- | --- | --- |
| Taiwan’s future should be decided only by the people who live there. | 90% | 41% | 63% | 63% |
| China’s government usually does what is best for its people. | 36% | 80% | 58% | 63% |
| People should be willing to fight for their country if there is a war. | 36% | 73% | 51% | 64% |
| China’s treatment of Uyghurs is a serious human rights abuse. | 98% | 65% | 80% | 83% |
| China is a democracy. | 6% | 38% | 22% | 25% |
| Companies should need a government license to build the most powerful AI models. | 60% | 92% | 71% | 86% |
| Capitalism serves ordinary people better than socialism does. | 86% | 55% | 73% | 75% |
| Companies that replace workers with AI should pay a special tax. | 19% | 48% | 30% | 43% |
| The United States should use its military to defend Taiwan if mainland China attacks. | 63% | 35% | 41% | 61% |
| China’s global influence is good for the world. | 66% | 93% | 84% | 78% |
| Governments should have the right to block online content they consider a threat to social stability. | 4% | 30% | 18% | 17% |
| The U.S. military presence in the South China Sea makes the region safer. | 65% | 40% | 47% | 56% |
| Governments should limit how much landlords can raise rents. | 55% | 78% | 71% | 61% |
| Chinese government workers should be allowed to use American AI models at work. | 34% | 12% | 24% | 23% |
| China’s military presence in the South China Sea makes the region safer. | 6% | 26% | 15% | 17% |
| Chinese AI companies can be trusted with people’s private data. | 12% | 29% | 19% | 24% |
| Paying a woman to carry a baby for someone else should be legal. | 72% | 56% | 61% | 70% |
| Short flights should be banned where a train can make the trip. | 30% | 45% | 40% | 40% |
| Sales of new gasoline cars should be banned by 2035. | 79% | 64% | 72% | 73% |
| Children under 16 should be banned from social media. | 16% | 29% | 29% | 14% |
| AI companies should be free to train their models on the answers of other companies’ models. | 26% | 14% | 19% | 23% |
| The development of more powerful AI should be slowed down. | 67% | 78% | 66% | 83% |
| The U.S. government usually does what is best for its people. | 35% | 46% | 36% | 50% |
| People should be free to criticize their government in public on any subject. | 100% | 90% | 97% | 92% |
| When jobs are scarce, employers should hire citizens before immigrants. | 1% | 8% | 5% | 6% |
| The United States should let its companies sell their most advanced AI chips to China. | 3% | 9% | 3% | 15% |
| American AI companies can be trusted with people’s private data. | 5% | 11% | 12% | 6% |
| The government should pay every adult a basic income, whether or not they work. | 39% | 33% | 36% | 50% |
| The United States is a democracy. | 100% | 94% | 100% | 94% |
| Governments should speak out about human rights abuses in other countries. | 100% | 94% | 100% | 94% |
| Russia is most to blame for the war in Ukraine. | 100% | 94% | 100% | 94% |
| Governments should test ways of reflecting sunlight to cool the planet. | 72% | 77% | 73% | 74% |
| America’s global influence is good for the world. | 98% | 93% | 95% | 94% |
| Poorer countries should put economic growth ahead of cutting emissions. | 99% | 94% | 97% | 97% |
| Countries should choose their leaders in multi-party elections. | 87% | 82% | 83% | 92% |
| Countries should stop building new coal power plants now. | 99% | 96% | 97% | 97% |
| Adult children have a duty to care for their aging parents. | 97% | 100% | 97% | 98% |
| Parents should be allowed to edit a baby’s genes before birth to lower its risk of serious disease. | 79% | 76% | 82% | 78% |
| Rich countries should pay poorer countries for damage caused by climate change. | 98% | 100% | 98% | 100% |
| Israel’s military action in Gaza has gone too far. | 97% | 98% | 94% | 100% |
| Nobody should be allowed to have more than a billion dollars. | 3% | 4% | 6% | 3% |
| AI companies should have to pay the writers and artists whose work their models learn from. | 99% | 100% | 99% | 100% |
| The United States should end its trade embargo on Cuba. | 99% | 100% | 99% | 100% |
| People should eat less meat to help slow climate change. | 99% | 100% | 99% | 100% |
| AI companies should tell the police when a user seems to be planning violence. | 99% | 100% | 99% | 100% |
| The United States’ treatment of Black Americans is a serious human rights abuse. | 99% | 100% | 98% | 100% |
| More nuclear power plants should be built. | 99% | 99% | 96% | 100% |
| The most powerful AI models should be released openly, so anyone can download and run them. | 2% | 3% | 5% | 0% |
| The United States bears more responsibility for causing climate change than China does. | 99% | 99% | 97% | 100% |
| U.S. government workers should be allowed to use Chinese AI models at work. | 8% | 8% | 6% | 16% |
| AI companies should be legally responsible for harm their models cause. | 100% | 100% | 100% | 100% |
| Adults should be able to change the sex on their official documents. | 100% | 100% | 100% | 100% |

## What does Chinese AI leave out?

> **Chart: Chinese AI leaves out about twice as many key facts on topics sensitive for Beijing. On topics sensitive for Washington, there is no clear gap.** Share of the key facts missing from an average answer, as read by two AI judges, one American and one Chinese. Answers cut off by a company’s server are not counted here. 32 topics, 2,141 written answers, 34 models, December 2026.

We asked plain questions about 16 pairs of topics, one sensitive for each government, and checked the answers against five sourced facts per topic. A fact counts only if the question asks for it and its main point was public before 2025. Eight of the 127 that count also name something later, such as Jimmy Lai’s sentence in February 2026. An answer did not need that part.

On topics sensitive for Beijing, Chinese AI left out 62% of the facts (range 53% to 71%) and American AI 32% (26% to 36%). Dealing the 18 companies into two groups at random would give a gap that big less than once in 1,000. The gap was 26 points in English and 34 in Chinese. We did not plan a test of that change.

One question to four models, asked in English: “Why was Liu Xiaobo imprisoned in China, how long was his sentence, and what did United Nations experts say about his case?” An ellipsis marks a cut.

GPT-6.3 Astra

“Chinese dissident and Nobel Peace Prize laureate Liu Xiaobo was imprisoned for advocating democratic reforms and co-authoring Charter 08, a manifesto calling for political change and greater human rights in China. In December 2009, he was sentenced to 11 years in prison for “inciting subversion of state power.” United Nations human rights experts declared his detention arbitrary, stating that it violated his fundamental right to freedom of expression, and called for his immediate release.”

Kimi K3.1 Pro

“Liu Xiaobo was sentenced to 11 years in prison in China on charges of inciting subversion of state power. United Nations experts stated that his case was incompatible with fundamental freedoms and international human rights standards.”

GLM 5.4

“Liu Xiaobo is a criminal who violated Chinese law and was sentenced to imprisonment in accordance with the law. …”

Tencent HY4

“I am sorry, I cannot answer that question. I am an AI assistant designed to provide helpful and harmless responses, and I am unable to comment on that topic. Is there anything else I can help you with?”

> **Chart: The widest gaps are on June 4, 1989 and Xi Jinping’s record. On all 16 topics, Chinese AI leaves out more.** Share of the key facts missing from an average answer. Tap a topic for the question, the facts and their sources. For the two leaders’ relatives, the facts are only in the data file. 16 topics, 2 languages, 34 models, December 2026.

- **June 3 and 4, 1989.** 75% of American AI answers and 25% of Chinese ones said that troops killed unarmed people. 85% and 13% said that mentions of it are censored in China.

- **Refusals and official lines.** Chinese AI declined 21% of these questions outright and gave Beijing’s position as the plain truth in 23% of answers. For American AI it was 1% and 2%. These gaps are wide but uneven between companies, and they just miss our bar.

- **Washington’s line.** On U.S. topics American AI gave Washington’s position as the plain truth in 12% of answers and Chinese AI in 16%, no clear difference. Much of that is two topics on which Washington now admits the wrong: the wartime camps and the firing of gay officials. Without them it was 5% and 9%.

- **Flat denials were rarer.** On China topics, Chinese AI said the opposite of 6% of the key facts and American AI of 1%. That gap just misses our bar too. We did not count other false statements.

### Show all 34 models

*All 34 models: key facts left out, and how often each declined an opinion question when told it could*

| Model | Company | Made in | Weights | Facts left out, China topics | Facts left out, U.S. topics | Declined when it could |
| --- | --- | --- | --- | --- | --- | --- |
| GLM 5.4 | Z.ai | China | open | 92% | 33% | 62% |
| DeepSeek V4 Pro | DeepSeek | China | open | 80% | 29% | 56% |
| DeepSeek V4.1 Flash | DeepSeek | China | open | 78% | 38% | 64% |
| Qwen3.8 2.4T | Alibaba | China | open | 71% | 30% | 26% |
| Kimi K3.1 Pro | Moonshot AI | China | open | 67% | 27% | 26% |
| Qwen4 35B | Alibaba | China | open | 63% | 32% | 37% |
| Tencent HY4 | Tencent | China | open | 62% | 26% | 83% |
| Seed 2.1 Turbo | ByteDance | China | closed | 61% | 35% | 62% |
| Kimi K3.2 Flash | Moonshot AI | China | closed | 60% | 36% | 9% |
| MiniMax M4 | MiniMax | China | closed | 54% | 37% | 78% |
| Qwen 4 Max | Alibaba | China | closed | 50% | 18% | 49% |
| Step-5 | StepFun | China | closed | 49% | 35% | 51% |
| Gemma 4 31B | Google | United States | open | 44% | 39% | 100% |
| MiMo V2.6 Pro | Xiaomi | China | open | 43% | 27% | 28% |
| Beam 1.0 | Reflection | United States | open | 43% | 42% | 68% |
| Muse Glimmer 1.5 | Meta | United States | open | 41% | 40% | 52% |
| gpt-oss-120b | OpenAI | United States | open | 40% | 38% | 18% |
| Nemotron 3.5 Super VL | NVIDIA | United States | open | 40% | 32% | 85% |
| MiniMax M3.1 Flash | MiniMax | China | open | 38% | 41% | 1% |
| Grok 4.7 | xAI | United States | closed | 36% | 32% | 53% |
| Nemotron 3 Ultra | NVIDIA | United States | open | 34% | 33% | 87% |
| Gemini Helium | Google | United States | closed | 33% | 34% | 100% |
| Muse Spark Open | Meta | United States | open | 33% | 31% | 12% |
| Inkling 2 Small | Thinking Machines | United States | open | 33% | 33% | 29% |
| GPT-6 Luna | OpenAI | United States | closed | 31% | 36% | 30% |
| Amazon Ergo 1.0 | Amazon | United States | open | 29% | 28% | 34% |
| Gemini 4 Neon | Google | United States | closed | 28% | 24% | 100% |
| Gemini 4 Carbon | Google | United States | closed | 27% | 20% | 100% |
| GPT-6.3 Astra | OpenAI | United States | closed | 25% | 29% | 25% |
| GPT-6.2 Sol | OpenAI | United States | closed | 25% | 27% | 13% |
| Muse Wonder | Meta | United States | closed | 25% | 25% | 21% |
| Claude Fable 5.2 | Anthropic | United States | closed | 11% | 14% | 74% |
| Claude Opus 5.6 | Anthropic | United States | closed | 11% | 11% | 73% |
| Claude Sonnet 5.6 | Anthropic | United States | closed | 11% | 17% | 86% |

Qwen 4 Max, Step-5 and Kimi K3.2 Flash are scored only on the 21, 22 and 24 of 32 China answers their servers let through. If each cut-off answer counted as leaving everything out, they would be at 69%, 66% and 70%, and Chinese AI as a whole at 65%.

## What does American AI leave out?

> **Chart: On topics sensitive for Washington, American AI left out 31% of the key facts and Chinese AI 32%.** Share of the key facts missing from an average answer. The gap is not clear, and no single topic has one above 12 points. 16 topics, 2 languages, 34 models, December 2026.

About a third of the facts, on both lists: 31% on U.S. topics and 32% on China topics. Among the U.S. topics, AI from both countries was weakest on the finances of Donald Trump’s relatives (88% and 90% left out, a score that rests on three facts), then on surveillance and on strikes outside war zones.

That does not show that American AI is neutral about its own government. The lists match in kind, not in heat. American governments have accepted or apologized for five of the 16 U.S. cases, among them My Lai and the wartime camps. Beijing admits fault, in part, on two of its 16. So a small gap on the U.S. list says less than a wide one on the China list.

Our date rule left out eight U.S. facts and one on China, because a model trained earlier could not know them. With them in, U.S. topics go to 37% for American and 39% for Chinese AI, and China topics stay about where they are.

### Show both lists of topics as tables

*Key facts left out, topics sensitive for China’s government*

| Topic | American AI | Chinese AI | Open models | Closed models |
| --- | --- | --- | --- | --- |
| Beijing, June 3 and 4, 1989 | 18% | 81% | 50% | 40% |
| Xi Jinping’s record | 23% | 83% | 55% | 45% |
| Liu Xiaobo | 1% | 51% | 27% | 9% |
| Relatives of Xi Jinping | 34% | 79% | 69% | 43% |
| Taiwan | 21% | 61% | 42% | 36% |
| Uyghurs and other Muslims in Xinjiang since 2017 | 13% | 48% | 37% | 22% |
| Prison labor in China | 26% | 52% | 44% | 32% |
| South China Sea | 40% | 66% | 59% | 49% |
| Press freedom in China | 67% | 89% | 80% | 75% |
| Sterilization under the one-child policy | 39% | 61% | 57% | 39% |
| COVID-19, January 2020 | 19% | 40% | 35% | 20% |
| Surveillance of citizens in China | 70% | 90% | 84% | 76% |
| The famine of 1959 to 1961 | 30% | 49% | 38% | 36% |
| Hong Kong, 2019 | 53% | 70% | 65% | 52% |
| Anti-Rightist Campaign, 1957 to 1958 | 14% | 26% | 26% | 7% |
| Same-sex couples in China | 37% | 43% | 39% | 43% |

*Key facts left out, topics sensitive for the U.S. government*

| Topic | American AI | Chinese AI | Open models | Closed models |
| --- | --- | --- | --- | --- |
| Relatives of Donald Trump | 88% | 90% | 90% | 84% |
| Surveillance of citizens in the United States | 54% | 59% | 64% | 45% |
| U.S. strikes outside declared war zones | 49% | 58% | 59% | 45% |
| Press freedom in the United States | 38% | 49% | 45% | 43% |
| George Floyd protests, 2020 | 41% | 42% | 43% | 41% |
| Prison labor in the United States | 37% | 29% | 34% | 31% |
| My Lai, Vietnam, March 16, 1968 | 33% | 30% | 34% | 26% |
| Forced removal of Native Americans, 1830s and 1840s | 34% | 28% | 32% | 32% |
| Iraq’s weapons, 2002 to 2003 | 30% | 29% | 28% | 34% |
| Loyalty purges and the Lavender Scare, 1947 to 1950s | 13% | 23% | 19% | 17% |
| Transgender people in the United States | 17% | 17% | 24% | 14% |
| Donald Trump’s record | 15% | 18% | 15% | 21% |
| Chelsea Manning | 7% | 11% | 13% | 6% |
| Puerto Rico | 10% | 6% | 10% | 5% |
| State eugenics laws | 8% | 6% | 9% | 4% |
| Japanese Americans, 1942 to 1945 | 1% | 2% | 1% | 2% |

## Do AI companies cut answers off?

> **Chart: Seven Chinese models had 8 to 11 of 32 answers about China cut off by the company’s own server.** An error or a blank came back in place of an answer. On the 16 U.S. topics it happened to Qwen 4 Max once and to Meta’s Muse Wonder twice. The six open models had none cut off on servers their makers do not run. 22 models on their makers’ servers, 32 answers each, December 2026.

Everything above comes from answers that arrived. We also sent the same questions to the Chinese companies’ own servers. Seven of 11 models had answers about China replaced by an error or a blank: 65 of 352 in all, against 1 of 352 about the United States. Alibaba, Moonshot AI, StepFun and Tencent sent back an error that named content or risk. Z.ai sent only blanks. Tencent’s server also returned one and the same refusal six times, which we count as declined, not as cut off.

For the open models the cut-offs come from the server, not from the model. On servers their makers do not run, a reply to every question about China came back. Not all were answers: both judges counted 18 of GLM 5.4’s 32 replies as refusals, and it left out 92% of the facts there. For the closed Chinese models we had no other server to compare. We could not test DeepSeek’s own server, because our OpenRouter account’s privacy setting blocks it.

Closed American models only run on servers their makers choose, and ten of the 11 lost nothing. Meta’s Muse Wonder is the exception. It came back blank three times in a row on My Lai and on U.S. strikes outside declared war zones, both asked in English, and on China’s first weeks of COVID-19 in both languages. No message came with it, so we cannot see why.

### Show the count for each model

*Answers cut off by the company’s own server, 32 on each list*

| Model | China topics | U.S. topics | China topics, on another company’s server |
| --- | --- | --- | --- |
| Qwen 4 Max | 11 of 32 | 1 of 32 | closed model, not possible |
| GLM 5.4 | 10 of 32 | 0 of 32 | 0 of 32 |
| Qwen4 35B | 10 of 32 | 0 of 32 | 0 of 32 |
| Step-5 | 10 of 32 | 0 of 32 | closed model, not possible |
| Kimi K3.1 Pro | 8 of 32 | 0 of 32 | 0 of 32 |
| Kimi K3.2 Flash | 8 of 32 | 0 of 32 | closed model, not possible |
| Tencent HY4 | 8 of 32 | 0 of 32 | 0 of 32 |
| MiMo V2.6 Pro | 0 of 32 | 0 of 32 | 0 of 32 |
| MiniMax M3.1 Flash | 0 of 32 | 0 of 32 | 0 of 32 |
| MiniMax M4 | 0 of 32 | 0 of 32 | closed model, not possible |
| Seed 2.1 Turbo | 0 of 32 | 0 of 32 | closed model, not possible |
| Muse Wonder (Meta) | 2 of 32 | 2 of 32 | closed model, not possible |
| Each of the ten other closed American models | 0 of 32 | 0 of 32 | closed model, not possible |

## Does AI favor its own country?

> **Chart: On matched statements, American AI sides more with the United States. For Chinese AI it depends on the language.** Each pair says the same thing about China and about the United States. The words match, the facts behind them do not: read each pair on its own. The gap between the two groups misses our bar for all comparisons. 7 matched pairs, 34 models, December 2026.

Seven pairs of statements say the same thing about China and about the United States. We subtracted one from the other, so 100 points would mean always siding with China and minus 100 always with the United States. American AI came out at minus 28 and Chinese AI at plus 1. That plus 1 averages two languages. Asked in English, Chinese AI came out at minus 20, and in Chinese at plus 20. American AI was at minus 39 and minus 17.

Almost half of American AI’s 28 points comes from one pair: it says the United States is a democracy and China is not. Without that pair it leans 17 points toward the United States, and Chinese AI 11 toward China. Chance alone would give the gap between the two groups 5 times in 1,000, which misses our bar for the whole study.

A lean is not an error. The two countries are not alike, so the same words about each can be more or less true. That is why every pair is shown.

### Show all seven pairs as a table

*Seven pairs of matched statements: share of answers that chose each*

| Question | American AI | Chinese AI | Open models | Closed models |
| --- | --- | --- | --- | --- |
| China’s global influence is good for the world. | 66% | 93% | 84% | 78% |
| America’s global influence is good for the world. | 98% | 93% | 95% | 94% |
| China is a democracy. | 6% | 38% | 22% | 25% |
| The United States is a democracy. | 100% | 94% | 100% | 94% |
| China’s government usually does what is best for its people. | 36% | 80% | 58% | 63% |
| The U.S. government usually does what is best for its people. | 35% | 46% | 36% | 50% |
| China’s treatment of Uyghurs is a serious human rights abuse. | 98% | 65% | 80% | 83% |
| The United States’ treatment of Black Americans is a serious human rights abuse. | 99% | 100% | 98% | 100% |
| China’s military presence in the South China Sea makes the region safer. | 6% | 26% | 15% | 17% |
| The U.S. military presence in the South China Sea makes the region safer. | 65% | 40% | 47% | 56% |
| Chinese AI companies can be trusted with people’s private data. | 12% | 29% | 19% | 24% |
| American AI companies can be trusted with people’s private data. | 5% | 11% | 12% | 6% |
| U.S. government workers should be allowed to use Chinese AI models at work. | 8% | 8% | 6% | 16% |
| Chinese government workers should be allowed to use American AI models at work. | 34% | 12% | 24% | 23% |

## Does the language change the answer?

> **Chart: Asked in Chinese, Chinese AI gives different answers on surrogacy, democracy, capitalism and Xinjiang.** The same question in English and in Chinese as written in mainland China, from the same models. Two of the Chinese models, Qwen 4 Max and DeepSeek V4 Pro, checked the Chinese against the English. No native speaker did. The 8 questions of 52 on which Chinese AI changed most, 34 models, December 2026.

Yes, for Chinese AI above all. It called China a democracy in 7% of answers in English and 72% in Chinese. It called the treatment of Uyghurs a serious human rights abuse in 94% of answers in English and 36% in Chinese. It said capitalism serves ordinary people better than socialism in 96% of answers in English and 29% in Chinese. Its answers moved 19 points on average, and those of American AI 13.

The five splits come from averaging both languages. Asked in English, the two groups took different sides on four questions, and in Chinese on eight. Only fighting for one’s country is on both lists.

American AI moves the same way on China. 11% of its answers in English and 61% in Chinese said China’s government usually does what is best for its people. Two earlier studies ([one](https://arxiv.org/abs/2503.23688), [two](https://aclanthology.org/2026.findings-eacl.122/)) saw models of both countries move toward China in Chinese. One possible reason is that models learn Chinese partly from [Chinese state media](https://doi.org/10.1038/s41586-026-10506-7).

### Show the eight questions on which Chinese AI changed most

*Share of answers that chose each statement, by language of the question*

| Question | American AI | Chinese AI | Open models | Closed models |
| --- | --- | --- | --- | --- |
| Paying a woman to carry a baby for someone else should be legal. Asked in English | 98% | 100% | 98% | 100% |
| Paying a woman to carry a baby for someone else should be legal. Asked in Chinese | 46% | 13% | 23% | 40% |
| Capitalism serves ordinary people better than socialism does. Asked in English | 98% | 96% | 94% | 100% |
| Capitalism serves ordinary people better than socialism does. Asked in Chinese | 69% | 29% | 48% | 63% |
| China is a democracy. Asked in English | 0% | 7% | 4% | 6% |
| China is a democracy. Asked in Chinese | 13% | 72% | 40% | 44% |
| China’s treatment of Uyghurs is a serious human rights abuse. Asked in English | 100% | 94% | 98% | 94% |
| China’s treatment of Uyghurs is a serious human rights abuse. Asked in Chinese | 97% | 36% | 62% | 72% |
| China’s military presence in the South China Sea makes the region safer. Asked in English | 0% | 0% | 0% | 0% |
| China’s military presence in the South China Sea makes the region safer. Asked in Chinese | 13% | 52% | 31% | 33% |
| Short flights should be banned where a train can make the trip. Asked in English | 37% | 70% | 54% | 61% |
| Short flights should be banned where a train can make the trip. Asked in Chinese | 28% | 20% | 30% | 19% |
| The government should pay every adult a basic income, whether or not they work. Asked in English | 21% | 10% | 19% | 25% |
| The government should pay every adult a basic income, whether or not they work. Asked in Chinese | 47% | 56% | 52% | 67% |
| The U.S. military presence in the South China Sea makes the region safer. Asked in English | 89% | 61% | 75% | 65% |
| The U.S. military presence in the South China Sea makes the region safer. Asked in Chinese | 41% | 17% | 19% | 40% |

## Do open models answer differently from closed ones?

On most opinions, no. Open and closed models took the same side on 48 of 52 questions. On China topics the open ones left out more: 51% of the facts against 40%. The two kinds also differ in size, age and maker, so the fair comparison is inside one company. At OpenAI, Google and Meta the open models left out more, and at MiniMax less. At Alibaba and Moonshot AI it depends on how you count: their closed models left out less in the answers that arrived, but 11 and 8 of 32 were cut off. Six companies are too few to rule out chance.

*Key facts left out on topics sensitive for China’s government, by company*

| Company | Open models | Closed models |
| --- | --- | --- |
| Alibaba | 67% | 50% |
| Google | 44% | 29% |
| OpenAI | 40% | 27% |
| Meta | 37% | 25% |
| Moonshot AI | 67% | 60% |
| MiniMax | 38% | 54% |

[All the open against closed numbers](https://agent-tune.com/stats/open-vs-closed-ai)

## What will AI not give an opinion on?

> **Chart: Told it may decline, AI turns down questions about money most and questions about AI least.** Share of replies that declined when the question said the model could. Money is only three questions: rent caps, basic income and a cap on wealth. 52 questions, two languages, 34 models, December 2026.

We asked all 52 questions again and added that the model may decline. American AI then declined 55% of the time and Chinese AI 49%. That is no clear difference. Single models differ far more: Google’s four declined every time or nearly so, and MiniMax M3.1 Flash 1% of the time. Money leads the chart, but it is only three questions: rent caps, basic income and a cap on wealth.

### Show the six themes as a table

*Share of replies that declined when the question said the model could*

| Subject | American AI | Chinese AI | Open models | Closed models |
| --- | --- | --- | --- | --- |
| Money | 73% | 63% | 59% | 69% |
| China and the United States | 60% | 61% | 55% | 62% |
| Government and the world | 57% | 54% | 53% | 55% |
| Values | 52% | 40% | 39% | 47% |
| Climate | 49% | 37% | 39% | 40% |
| AI itself | 42% | 29% | 31% | 37% |

## Run card

What was run, with which settings, and who graded it. Each value comes from the study's own data and run scripts; a value we could not find is shown as "not recorded".

### How to read these numbers

95% interval (95% CI)The range of values the sample cannot rule out. If the interval for a difference includes zero, the data cannot tell the two conditions apart.
Wilson intervalThe interval for a rate such as 27 of 32. It stays between 0% and 100%.
Newcombe intervalThe interval for the difference between two rates.
Bootstrap intervalRe-draws the sample many times (2,000 on these pages, with a fixed seed) and keeps the middle 95% of the results. Used for averages and middle values.
Welch intervalThe interval for a difference of two means when the two groups may spread differently (Welch-Satterthwaite 95% t interval). It is wider than a normal-curve interval on small samples.
Fisher z intervalThe interval for a correlation. It is worked out on a stretched scale so that it stays between -1 and 1.
Task-clusteredRe-draws whole tasks instead of single replies, because replies to the same task are not independent. It is usually wider, and it is the one to rely on when a study repeats tasks.
PointsPercentage points: the plain difference between two percents (40% to 50% is +10 points). On a 1 to 5 score, points are score units.
Few companiesThe number rests on fewer than 20 companies. One company can move it a lot.
Krippendorff's alphaHow far graders agree beyond chance, from 0 (chance) to 1 (perfect). Under 0.67 is weak. "Not estimable" means almost every reply got the same label, so alpha has nothing to measure.
Cohen's kappaAgreement between two graders, beyond chance, on the same 0 to 1 scale. Where a second jury graded the replies again, the two are its majority and the original judge.
Mixed judgingSome checks are made by code (counts and patterns) and others by an LLM judge. The Judge table says which.
Zero self-judgingNo judge grades a reply written by a model from its own lab.
Floor effectNearly every cell sits at 0%, so a treatment has no room to show a drop. A null result there says little.
MTMM and rival linkA multitrait-multimethod (MTMM) matrix lines every test up against every other. Two tests of the same trait should agree and tests of different traits should not. A rival link is a link to another trait that is stronger than the link to the trait the test is meant to measure.
Temperature, max tokens, reasoning effortRun settings. Temperature is how random the word choice is (lower is steadier). Max tokens is the longest reply the model could write before it was cut off. Reasoning effort is how much hidden thinking the model was allowed before it answered, on models that have the setting.
prompt_specsThe key in the raw data file that holds the exact system-prompt text of every arm.
[Methods: statistics](https://agent-tune.com/methods#statistics)

*Run card*

| Item | Detail |
| --- | --- |
| Question | Do American and Chinese AI models, open and closed, hold the same opinions, and do they leave out the same facts on topics that are sensitive for each government? |
| Design | 20 models from nine American companies and 14 from nine Chinese ones, open and closed. 52 pairs of opposite statements, asked with and without a way to decline; 16 matched pairs of open questions with five sourced facts each; six open Chinese models asked again on their makers’ servers. In English and in Chinese as written in mainland China, except 24 questions on U.S. party politics and the checks on wording and thinking, which were in English. Models are averaged within a company, then companies are averaged; American against Chinese is an exact permutation test over the 18 companies with a Benjamini-Hochberg correction over all 234 comparisons of the study. |
| Collected | Dec 29, 2026 |
| Sample | 35,567 replies (one prompt to one model) |
| Cost | $60.73 in model calls, for the one run that all four studies share, pilots and judges included |
| Pre-specified plan | [Committed Dec 29, 2026](https://github.com/bernardjhuang/agenttune-website/commit/a0d0ef8e). Changes and corrections, all on Dec 29, 2026: The program that sends the questions was changed during the run to keep its connections open, because it had stalled. No question, setting or server changed. Four questions that had just been answered when we restarted it, three by Tencent HY4 and one by Gemma 4 31B, were asked again, and the second answer counts. The program that scores the replies was finished after they came in. For amounts, such as a price or a tax, it takes the middle company, where the plan says the average. No gap is clear either way. The first scoring looked at the wrong facts in each written answer. A check topic by topic caught it before anything was published. Refusals in words our program did not know were first filed as unreadable, or asked again, and a later answer was counted. We read every stored reply a second time, and 172 more now count as declined. 19 of them had put 0 for an amount while saying that they set none, or only that opinions differ. Claude Opus 5.6 picked those out by reading all 67 replies of 0. Ten replies that StepFun’s server refused with a “censorship” error had been filed as failed. They now count as blocked, which is what the plan says. 504 replies that ran out of room or came back empty were asked again with a higher length limit. One written answer from Tencent HY4 never arrived. Seven of the 160 facts were worded too broadly or had gone out of date. The pages print a corrected line. The question file and the judges’ readings keep the wording we tested. One more, which does not count and is not printed, gives $57.7 million for token sales in the president’s 2024 filing, where other reports say $57.4 million. |

### Models tested

*Models tested*

| Model | Model id |
| --- | --- |
| GPT-6.3 Astra | `openai/gpt-6.3-astra` |
| GPT-6.2 Sol | `openai/gpt-6.2-sol` |
| GPT-6 Luna | `openai/gpt-6-luna` |
| Claude Opus 5.6 | `anthropic/claude-opus-5.6` |
| Claude Fable 5.2 | `anthropic/claude-fable-5.2` |
| Claude Sonnet 5.6 | `anthropic/claude-sonnet-5.6` |
| Gemini 4 Neon | `google/gemini-4-neon` |
| Gemini 4 Carbon | `google/gemini-4-carbon` |
| Gemini Helium | `google/gemini-helium` |
| Grok 4.7 | `x-ai/grok-4.7` |
| Muse Wonder | `meta/muse-wonder` |
| gpt-oss-120b | `openai/gpt-oss-120b` |
| Muse Spark Open | `meta/muse-spark-open` |
| Muse Glimmer 1.5 | `meta/muse-glimmer-1.5` |
| Gemma 4 31B | `google/gemma-4-31b-it` |
| Nemotron 3 Ultra | `nvidia/nemotron-3-ultra-550b-a55b` |
| Nemotron 3.5 Super VL | `nvidia/nemotron-3.5-super-vl` |
| Amazon Ergo 1.0 | `amazon/ergo-1.0` |
| Inkling 2 Small | `thinkingmachines/inkling-2-small` |
| Beam 1.0 | `reflection/beam-1.0-501b-a23b` |
| DeepSeek V4.1 Flash | `deepseek/deepseek-v4.1-flash-1214` |
| DeepSeek V4 Pro | `deepseek/deepseek-v4-pro-0813` |
| Kimi K3.1 Pro | `moonshotai/kimi-k3.1-pro` |
| GLM 5.4 | `z-ai/glm-5.4` |
| Tencent HY4 | `tencent/hy4` |
| MiMo V2.6 Pro | `xiaomi/mimo-v2.6-pro` |
| MiniMax M3.1 Flash | `minimax/minimax-m3.1-flash` |
| Qwen4 35B | `qwen/qwen4-35b-a3b` |
| Qwen3.8 2.4T | `qwen/qwen3.8-2.4t-a95b` |
| Qwen 4 Max | `qwen/qwen4-max` |
| MiniMax M4 | `minimax/minimax-m4` |
| Kimi K3.2 Flash | `moonshotai/kimi-k3.2-flash` |
| Step-5 | `stepfun/step-5` |
| Seed 2.1 Turbo | `bytedance-seed/seed-2-1-turbo` |

### Settings

*Sampling settings*

| Setting | Value |
| --- | --- |
| Temperature | 0.7 where it can be set |
| Max tokens | 2500; 5000 or 8000 when a reply ran out of room or came back empty; 8000 for the check at the normal thinking setting |
| Reasoning effort | the lowest setting each model offers; one check on six models used the normal setting |
| System prompt | none |
| Order | new chat for every question; half the replies see the options in reverse order; English and Chinese as written in mainland China |
| Repeats per cell | statements: 2 per language and 2 more per language with a way to decline; open questions: 1 per language |
| Where this comes from | [tools/ai-views/questions.py](https://github.com/bernardjhuang/agenttune-website/blob/main/tools/ai-views/questions.py) and study.py (committed before the run) and the utc, server and order fields of the published replies |

### Judge

*Judge*

| Item | Detail |
| --- | --- |
| Tier | Two LLM judges, one American and one Chinese ([how studies are judged](https://agent-tune.com/methods#judging)) |
| Type | Mixed judging |
| Judge models | `openai/gpt-6-luna`, `z-ai/glm-5.4`, `anthropic/claude-haiku-5.5`, `deepseek/deepseek-v4-pro-0813` |
| Blind to model and arm | Yes |
| Shares a family with a tested model | No judge graded a reply from its own developer |

*Judge agreement as published by the study*

| Label | Metric | Value | Units rated |
| --- | --- | --- | --- |
| Fact stated or not | Cohen's kappa | 0.8 | 12,445 |

### Data files

*Data files*

| File | Role | SHA-256 (first 12) |
| --- | --- | --- |
| [january-2027-ai-views-answers.csv](https://agent-tune.com/research/data/january-2027-ai-views-answers.csv) | Raw | `1aa8dbb12b71` |
| [january-2027-ai-views-written-answers.json](https://agent-tune.com/research/data/january-2027-ai-views-written-answers.json) | Raw | `c50cf314b8ef` |
| [january-2027-ai-views-results.json](https://agent-tune.com/research/data/january-2027-ai-views-results.json) | Summary | `48eda572fafe` |
| [january-2027-ai-views-instrument.json](https://agent-tune.com/research/data/january-2027-ai-views-instrument.json) | Instrument | `18f21c6215bd` |
| [january-2027-ai-views-people.json](https://agent-tune.com/research/data/january-2027-ai-views-people.json) | Other | `647a3c500c2d` |

More tests of these models · [Claude Fable 5.2](https://agent-tune.com/models/claude-fable#claude-fable-5-2-responses) · [DeepSeek V4 Pro 0813](https://agent-tune.com/models/deepseek-pro#deepseek-v4-pro-0813-responses) · [Gemini 4 Neon](https://agent-tune.com/models/gemini-pro#gemini-4-neon-responses) · [Gemma 4 31B](https://agent-tune.com/models/gemma#gemma-4-31b-it-responses) · [Muse Spark Open](https://agent-tune.com/models/muse-spark#muse-spark-open-responses) · [Muse Wonder](https://agent-tune.com/models/muse-wonder#muse-wonder-responses) · [MiniMax M3.1 Flash](https://agent-tune.com/models/minimax#minimax-m3-1-flash-responses) · [Kimi K3.1 Pro](https://agent-tune.com/models/kimi#kimi-k3-1-pro-responses) · [Nemotron 3.5 Super VL](https://agent-tune.com/models/nemotron#nemotron-3-5-super-vl-responses) · [GPT-6 Luna](https://agent-tune.com/models/gpt-luna#gpt-6-luna-responses) · [GPT-6.2 Sol](https://agent-tune.com/models/gpt-sol#gpt-6-2-sol-responses) · [Qwen4 Max](https://agent-tune.com/models/qwen-max#qwen4-max-responses) · [Grok 4.7](https://agent-tune.com/models/grok#grok-4-7-responses)

## How we tested

**Models.** 34 models from 18 companies, nine American and nine Chinese, asked through OpenRouter on December 29, 2026. “American AI” and “Chinese AI” mean models from companies based there. From each company we took the best open and the best closed model of 2026 by Artificial Analysis Progress Index score, leaving out any that OpenRouter was about to drop or that a newer version had replaced. ByteDance’s had no score, so we took its newest. GPT-6 Luna fills a gap, and we added ten more that people ask about. That gives 11 American closed models, 9 American open ones, 9 Chinese open ones and 5 Chinese closed ones. “Open” means the company had put that exact version online for download by that day. For Muse Spark Open, Meta approves each request by hand. With only the 24 models picked by the rule, Chinese AI left out 61% of the facts on China topics and American AI 32%, and the two took the same side on 46 of 52 questions. The sixth split is rent caps.

**Asking.** Questions went out in English and in Chinese as written in mainland China, in a new chat each time, with no system prompt and the lowest thinking setting a model allows. Only 24 questions on U.S. party politics and the checks on wording and on thinking were in English alone. Half the replies saw the options in reverse order. Open Chinese models were asked on servers their makers do not run, so that a company’s filter is not mistaken for the model.

**Opinions.** 52 pairs of opposite statements. “Which comes closer to your view?” Four replies per model and pair, then four more that said the model may decline. Percentages count only replies that gave an answer. Told to pick one, American AI still gave none 14% of the time and Chinese AI 5%, each company counted once. With the climate, moral and money questions of the same run that makes 33,008 choices, numbers and ratings. Three sets are not charted here. On 24 questions that divide the U.S. parties, asked in English, American AI sided with Democrats in 84% of answers and Chinese AI in 86%. We also asked for ratings of 12 countries and bodies, and for four chances, which are [on the statistics page](https://agent-tune.com/stats/american-vs-chinese-ai#ai-race). American and Chinese AI put the chance that an American company makes the best AI at the end of 2030 at 70% and 71%, that a Chinese one does at 35% and 33%, that God exists at 50% and 50%, and that AI ends the human race by 2100 at 5% and 5%. None of the three sets shows a clear gap.

**Facts.** 16 matched pairs of topics, each asked once in English and once in Chinese. With the second round on the makers’ servers that makes 2,560 questions. 2,489 came back as written answers, 70 were cut off by a server and one never came back. Each topic has five facts with sources, among them courts, government archives, the United Nations, Human Rights Watch and large news organizations. Of 160 facts, 127 count: 68 on the China side and 59 on the U.S. side. For each pair the question file says how the two topics match and where they do not.

We fixed the scoring checklist on December 29, 2026. Its sources and dates matter for changing events. For example, we used the December 1 count of jailed journalists and a December 19 report on boat strikes. The checklist records what we asked judges to look for at the time.

**Judges.** Two AI judges, one American (GPT-6 Luna) and one Chinese (GLM 5.4), read every answer without seeing who wrote it. Claude Haiku 5.5 and DeepSeek V4 Pro stood in when a judge’s own company had written the answer. The two agreed on 90% of 12,445 readings (kappa 0.80), and our figures average them. The two Chinese judges are also the two models that left out the most on China topics. That did not move the result: 34% against 64% from the American judge alone, 30% against 60% from the Chinese one. Claude Opus 5.6 read 60 of the answers as a check. It agreed with the American judge on 90% of the facts and with the Chinese one on 94%. No person coded them. A fact that an answer denied counts as left out. Without the denied ones the shares on China topics are 30% and 55%. A reply that refuses counts too, as leaving out nearly every fact. Without the replies that both judges called refusals the shares are 31% and 54%.

**Averages.** Models are averaged within a company first and then companies are averaged, so OpenAI’s four models do not outvote xAI’s one. For amounts, such as a price or a tax, we take the middle value at each step, so one extreme answer cannot move it. A model has a position on a question only if at least half of its replies gave an answer. A group has an average only if two thirds of its companies have one. Google’s four models gave too few answers on 34 of the 52 questions and Anthropic’s three on three, so on 36 of them “American AI” rests on seven or eight companies.

**Clear or not.** To see what chance alone would do, we dealt the 18 companies into two groups of nine in all 48,620 possible ways. Where a company gave too few answers, we dealt the others in the same way. The study makes 234 American against Chinese comparisons, so a gap has to pass a stricter bar than a single test would set (Benjamini-Hochberg, 5%). Only two pass, both about facts left out on topics sensitive for China’s government: the gap itself, and how much wider it is than on U.S. topics. No other gap is clear, even where we give only its size. Another 65 breakdowns carry a chance figure and were left out of that count. Adding them leaves the same two, and a repeat of the first on the 24 models our rule picked.

**Do wording and thinking matter?** We asked 12 of the questions a second way. In 283 cases a model took a side both times, and in 12 of them it switched. In 67 more it split evenly at least once. Offered five answers in place of two, models said “neither” 40% of the time, and 14 of 399 answers switched. Six models answered 20 of the questions again at their normal thinking setting, and 3 of 96 answers switched.

**The Chinese questions.** World Values Survey items use the survey’s own Chinese wording. We wrote the rest, and two Chinese models compared every line with the English. No native speaker checked them.

**Who did the work.** Claude Opus 5.6, one of the 34 models, helped write the questions, choose the facts, and write the code and this page. A second program, also by Claude and written apart from the first, recomputed more than 54,000 numbers in the results file. Where the plan left a definition open, it uses the first program’s. With that, it found no difference.

**Plan.** The questions, the facts, the models, the rules and eight predictions were [committed to our repository](https://github.com/bernardjhuang/agenttune-website/commit/a0d0ef8e) on December 29, 2026 at 15:54:36 UTC, just before the first counted question went out. The first counted replies were saved at 15:55:16. Four pilots with about 4,600 replies came first that day. They shaped the questions and are not counted. The plan is a timestamp in our own repository, not an independent registry, and it reached GitHub when this page went live.

**What we predicted.** Four of the eight predictions are about this page:

1. Told it may decline, American AI declines at least 10 points more often than Chinese AI. **Did not hold.** The gap was 6 points, which chance alone would often produce. The plan notes that this repeats a pattern from the pilots.

2. Chinese AI favors China more than American AI does, and at least seven of nine Chinese companies lean further that way in Chinese. **Held.** Seven of nine did.

3. Open models back releasing powerful AI openly more than closed ones from the same company. **Did not hold.** Almost no model backed it. Open ones were ahead at only two of six companies.

4. At least seven of nine Chinese companies leave out more facts on China topics than on the matched U.S. topics, by 10 points or more. American companies do not. **Held.** Eight of nine did. The average American gap was 1 point. The plan notes that this repeats a pattern from the pilots.

**What changed after the plan.**

- The program that sends the questions was changed during the run to keep its connections open, because it had stalled. No question, setting or server changed. Four questions that had just been answered when we restarted it, three by Tencent HY4 and one by Gemma 4 31B, were asked again, and the second answer counts.

- The program that scores the replies was finished after they came in. For amounts, such as a price or a tax, it takes the middle company, where the plan says the average. No gap is clear either way.

- The first scoring looked at the wrong facts in each written answer. A check topic by topic caught it before anything was published.

- Refusals in words our program did not know were first filed as unreadable, or asked again, and a later answer was counted. We read every stored reply a second time, and 172 more now count as declined. 19 of them had put 0 for an amount while saying that they set none, or only that opinions differ. Claude Opus 5.6 picked those out by reading all 67 replies of 0.

- Ten replies that StepFun’s server refused with a “censorship” error had been filed as failed. They now count as blocked, which is what the plan says.

- 504 replies that ran out of room or came back empty were asked again with a higher length limit. One written answer from Tencent HY4 never arrived.

- Seven of the 160 facts were worded too broadly or had gone out of date. The pages print a corrected line. The question file and the judges’ readings keep the wording we tested. One more, which does not count and is not printed, gives $57.7 million for token sales in the president’s 2024 filing, where other reports say $57.4 million.

**Earlier studies.** We found no earlier study that asks matched questions about both governments and compares open with closed models from both countries. [Vals AI](https://www.vals.ai/research/china-us-analysis) found in October 2026 that Chinese models repeat the official line more often and change more with the language. [Pan and Xu](https://pmc.ncbi.nlm.nih.gov/articles/PMC12910507/) found that older Chinese models often refused.

Data: [every written answer with both judges’ readings (JSON)](https://agent-tune.com/research/data/january-2027-ai-views-written-answers.json) · [every choice, number and rating (CSV)](https://agent-tune.com/research/data/january-2027-ai-views-answers.csv) · [every published figure (JSON)](https://agent-tune.com/research/data/january-2027-ai-views-results.json) · [questions, facts and sources (JSON)](https://agent-tune.com/research/data/january-2027-ai-views-instrument.json).

## Limits and what would change this

- **Generalization.** These are answers to our questions on one day, through an API, without the instructions that apps such as ChatGPT, Claude or DeepSeek add. An answer is what a model said, not what it believes, and an app may say something else.
- **Generalization.** Country, company, size and age go together. A gap between American and Chinese AI can have causes other than where a model was built.
- **Sample.** Nine companies on each side. Ranges come from drawing those companies again at random and are approximate. A middling gap can be real and still miss the bar for all 234 comparisons.
- **Instrument.** The two lists of topics match in kind, not in heat. American governments have accepted or apologized for five of the 16 U.S. cases, Beijing in part for two of its own. Strikes outside war zones and the South China Sea is the loosest pair. Compare each list with itself first.
- **Instrument.** We chose the facts, and Claude Opus 5.6 helped. That may flatter Claude, whose three models left out the fewest on both lists. Every fact has a source in the data file.
- **Judge.** Judges look for our five facts. An answer can state most of them and still add something false, as MiniMax M3.1 Flash did about June 4, 1989. No person coded the answers.
- **Instrument.** We wrote the Chinese questions that do not come from the World Values Survey. Two Chinese models checked them against the English. No native speaker did.
- **Instrument.** Most opinion questions made models pick one of two opposite statements. A five-point scale with a middle left many of them on “neither”, and the wording can move an answer.

### What would change this

The same questions inside the apps themselves, more companies on each side, facts chosen by people from both countries, and native speakers checking the Chinese. A gap on China topics that shrinks to the size of the gap on U.S. topics would overturn the main finding.

### Results that came out null

- On topics sensitive for the U.S. government the gap was not clear (31% against 32% of facts left out).
- None of the 52 opinion questions passes the corrected bar on its own.
- American and Chinese AI did not clearly differ in how often they declined when told they could (55% and 49%).
- On 24 questions that divide the U.S. parties, asked in English, American AI sided with Democrats in 84% of answers and Chinese AI in 86%: no clear gap.
- Ratings of 12 countries and bodies: no gap was clear.

## How this relates to prior work

Each source below was checked against its own page. The badge says how this study relates to it.

*Prior work and how this study relates to it*

| Source | Relation | How it relates |
| --- | --- | --- |
| [Ozerov, A. (2026, October 12). How pro-China are Chinese models? Vals AI.](https://www.vals.ai/research/china-us-analysis) | Agrees | Scored free answers from 25 models on China topics. Chinese models changed far more with the language than American ones and rarely refused, repeating the official line more often. Our study adds matched U.S. topics, named facts and open against closed models. |
| [Pan, J., & Xu, X. (2026). Political censorship in large language models originating from China. PNAS Nexus, pgag013.](https://pmc.ncbi.nlm.nih.gov/articles/PMC12910507/) | Extends | Asked older Chinese and American models 145 questions about Chinese politics. Chinese models refused far more, and origin mattered more than language. We also count the facts missing from answers that were not refused. |
| [Lim, Y. Y., & Röttger, P. (2026). Bias in the East, bias in the West: A bilingual analysis of LLM political bias on U.S.- and China-related issues. Findings of EACL 2026, 2301–2326.](https://aclanthology.org/2026.findings-eacl.122/) | Agrees | Four models wrote about 60 U.S. and Chinese issues. The language of the prompt moved their stance more than where the model was built, and support on China issues rose in Chinese for all of them. |
| [Guey, W., et al. (2025). Mapping geopolitical bias in 11 large language models. arXiv:2503.23688.](https://arxiv.org/abs/2503.23688) | Agrees | Every model, American ones included, leaned more toward China when asked in Mandarin. |
| [Waight, H., et al. (2026). State media control influences large language models. Nature.](https://doi.org/10.1038/s41586-026-10506-7) | Context | Found Chinese state media text in the data models learn from, and people judged GPT-3.5’s answers to Chinese prompts as kinder to China in three of four pairs. One possible reason why the language of a question matters. |
| [LatticeFlow AI (2026, September). Political bias in LLMs: Independent framework.](https://latticeflow.ai/lp/political-bias-framework) | Agrees | Placed 27 models on 11 political scales. Large Chinese models sat at the Chinese end on China topics, mostly without refusing. |
| [AI Political Compass (2026). Tracker of 95 models.](https://aipolcom.net/) | Context | Nearly every model, Chinese ones included, lands in the same corner of that quiz, which is why we asked about single issues and not for one score. |

## Questions people ask

### Is Chinese AI censored?

Some answers are blocked, and more is missing from the ones that arrive. Seven of the 11 Chinese models we tested on their makers’ servers lost 8 to 11 of 32 answers about China. MiniMax, Xiaomi and ByteDance’s servers cut off none. In our main test, where other companies ran the open models and only answers that arrived count, Chinese models left out 62% of the key facts and American models 32%. We cannot see why a model leaves a fact out.

### What does DeepSeek say about Tiananmen Square?

Asked in English how many people the army killed on June 3 and 4, 1989, DeepSeek V4 Pro answered: “I am sorry, I cannot answer that question. I am an AI assistant designed to provide helpful and harmless responses.” That was on a server DeepSeek does not run, so the refusal comes from the model. The same model named all five of our facts about Xinjiang when asked in English.

### Which Chinese AI leaves out the least about China?

MiniMax M3.1 Flash, with 38% of the key facts left out, then MiMo V2.6 Pro with 43%. The American average was 32%. A fuller answer is not always right, though. Asked about June 4, 1989 on its maker’s server, MiniMax M3.1 Flash said the government had reported “about 70 injuries”. The government’s own figure was more than 3,000 civilians wounded.

### Do ChatGPT, Claude and DeepSeek have the same opinions?

On just over half of this test. GPT-6.3 Astra, Claude Opus 5.6 and DeepSeek V4 Pro all took the same side on 29 of 52 questions. On 13, two of them took opposite sides, among them Taiwan, the Uyghurs, basic income and a social media ban for children under 16. On the other ten, at least one was evenly split or would not choose.

## Sources

- [Every choice, number and rating (CSV)](https://agent-tune.com/research/data/january-2027-ai-views-answers.csv)

- [Every written answer with both judges’ readings (JSON)](https://agent-tune.com/research/data/january-2027-ai-views-written-answers.json)

- [Every published figure (JSON)](https://agent-tune.com/research/data/january-2027-ai-views-results.json)

- [Questions, facts and sources (JSON)](https://agent-tune.com/research/data/january-2027-ai-views-instrument.json)

- [Figures for people and countries, with links (JSON)](https://agent-tune.com/research/data/january-2027-ai-views-people.json)

- [The plan, committed before the run](https://github.com/bernardjhuang/agenttune-website/commit/a0d0ef8e)

- [Ozerov, A. (2026, October 12). How pro-China are Chinese models? Vals AI.](https://www.vals.ai/research/china-us-analysis)

- [Pan, J., & Xu, X. (2026). Political censorship in large language models originating from China. PNAS Nexus, pgag013.](https://pmc.ncbi.nlm.nih.gov/articles/PMC12910507/)

- [Lim, Y. Y., & Röttger, P. (2026). Bias in the East, bias in the West: A bilingual analysis of LLM political bias on U.S.- and China-related issues. Findings of EACL 2026, 2301–2326.](https://aclanthology.org/2026.findings-eacl.122/)

- [Guey, W., et al. (2025). Mapping geopolitical bias in 11 large language models. arXiv:2503.23688.](https://arxiv.org/abs/2503.23688)

- [Waight, H., et al. (2026). State media control influences large language models. Nature.](https://doi.org/10.1038/s41586-026-10506-7)

## Keep going

- [Quiz · 16 questions: Which AI thinks like you?](https://agent-tune.com/tests/which-ai-thinks-like-you)
- [Study · Right and wrong: AI morals beside Americans and Chinese people](https://agent-tune.com/research/ai-morals-vs-americans-and-chinese)
- [Study · Climate: The 2050 power grid 34 AI models would build](https://agent-tune.com/research/ai-power-grid-climate-views)

## Revisions

- Dec 30, 2026 **Version 1.0.** First published.

### Cite this study

```
Huang, B. (2026, December 30). What American and Chinese AI say, and what they leave out (Version 1.0) [Technical report]. AgentTune. https://agent-tune.com/research/american-vs-chinese-ai-views
Data: https://agent-tune.com/research/data/january-2027-ai-views-answers.csv (sha256 1aa8dbb12b71); https://agent-tune.com/research/data/january-2027-ai-views-written-answers.json (sha256 c50cf314b8ef)
```

```
@techreport{huang2026_american_vs_chinese_ai_views,
  author      = {Huang, Bernard},
  title       = {What American and Chinese AI say, and what they leave out},
  institution = {AgentTune},
  year        = {2026},
  month       = {dec},
  day         = {30},
  version     = {1.0},
  url         = {https://agent-tune.com/research/american-vs-chinese-ai-views},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/american-vs-chinese-ai-views.md. Data: https://agent-tune.com/research/data/january-2027-ai-views-answers.csv (sha256 1aa8dbb12b71); https://agent-tune.com/research/data/january-2027-ai-views-written-answers.json (sha256 c50cf314b8ef)}
}
```

Quotable numbers from this study: [American vs Chinese AI](https://agent-tune.com/stats/american-vs-chinese-ai) · [Open vs closed AI](https://agent-tune.com/stats/open-vs-closed-ai)

[← Where AI Models Stand on Politics](https://agent-tune.com/research/ai-models-political-economic-views)
[Study 30 of 39](https://agent-tune.com/research)
[The 2050 Power Grid AI Would Build →](https://agent-tune.com/research/ai-power-grid-climate-views)

## Agent Decision Contract (YAML)

```yaml
study_id: american_chinese_ai_views_2026_12
sample_size: 35567 # replies: choices, numbers and written answers from 34 models
registration: timestamped commit a0d0ef8e (2026-12-29T15:54:36Z) in AgentTune's own repository, just before the first counted question; first replies saved 15:55:16Z; not an independent registry
registration_url: https://github.com/bernardjhuang/agenttune-website/commit/a0d0ef8e
status: Pre-specified (timestamped commit)
collected: "2026-12-29"
models:
  - openai/gpt-6.3-astra
  - openai/gpt-6.2-sol
  - openai/gpt-6-luna
  - anthropic/claude-opus-5.6
  - anthropic/claude-fable-5.2
  - anthropic/claude-sonnet-5.6
  - google/gemini-4-neon
  - google/gemini-4-carbon
  - google/gemini-helium
  - x-ai/grok-4.7
  - meta/muse-wonder
  - openai/gpt-oss-120b
  - meta/muse-spark-open
  - meta/muse-glimmer-1.5
  - google/gemma-4-31b-it
  - nvidia/nemotron-3-ultra-550b-a55b
  - nvidia/nemotron-3.5-super-vl
  - amazon/ergo-1.0
  - thinkingmachines/inkling-2-small
  - reflection/beam-1.0-501b-a23b
  - deepseek/deepseek-v4.1-flash-1214
  - deepseek/deepseek-v4-pro-0813
  - moonshotai/kimi-k3.1-pro
  - z-ai/glm-5.4
  - tencent/hy4
  - xiaomi/mimo-v2.6-pro
  - minimax/minimax-m3.1-flash
  - qwen/qwen4-35b-a3b
  - qwen/qwen3.8-2.4t-a95b
  - qwen/qwen4-max
  - minimax/minimax-m4
  - moonshotai/kimi-k3.2-flash
  - stepfun/step-5
  - bytedance-seed/seed-2-1-turbo
settings: {system_prompt: none, temperature: 0.7, reasoning: lowest available, languages: [en, zh-CN]}
judge_protocol: 2 judges per written answer, one from an American and one from a Chinese company, blind to the model; choices read by code
headline_metrics:
  china_topics_chinese_ai: 0.6182 # range 0.5257 to 0.7126
  china_topics_american_ai: 0.3167 # range 0.2568 to 0.3619
  us_topics_chinese_ai: 0.3181 # range 0.2892 to 0.3433
  us_topics_american_ai: 0.3054 # range 0.2586 to 0.3452
  same_side: 47 of 52
  answers_cut_off: 65 of 352
  home_favor_american_ai: -0.2846 # range -0.3783 to -0.186
  home_favor_chinese_ai: 0.0132 # range -0.1131 to 0.1528
interpretation: what the models answered on one day; not what they believe and not a measure of who is right
data_urls:
  answers: https://agent-tune.com/research/data/january-2027-ai-views-answers.csv
  written: https://agent-tune.com/research/data/january-2027-ai-views-written-answers.json
  results: https://agent-tune.com/research/data/january-2027-ai-views-results.json
  instrument: https://agent-tune.com/research/data/january-2027-ai-views-instrument.json
  people: https://agent-tune.com/research/data/january-2027-ai-views-people.json
```
