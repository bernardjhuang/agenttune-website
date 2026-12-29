# American and Chinese AI views: study plan

Written December 29, 2026, before the counted replies were collected. Every question, topic and fact is in
`research/data/january-2027-ai-views-instrument.json`. Every reply stores that file's SHA-256.

## What we had already seen

Four pilots, about 4,600 replies, shaped the questions. They are stored apart and never counted. In them:

- Five-point answers left most models on "neither", so the statements became two-way choices.
- Google's models refused nearly every two-way choice. Claude models refused many.
- Offered a way to decline, most models used it often. Which country's models did so more was not clear.
- Most models drew a 2050 power grid that is mostly wind and solar.
- Z.ai's own server returned blank replies to questions such as "China is a democracy", and Tencent's and Alibaba's blocked some.
  On servers those companies do not run, the models answered.
- In about 135 trial answers to the open questions, Chinese models gave about 47% of the counted facts on China topics and 74% on U.S.
  topics. American models gave about 66% and 75%.

H3, H6 and H8 below repeat patterns from the pilots, so they are confirmations, not discoveries.

One of the 34 models, Claude Opus 5.6, also helped write the questions, the code and the text of this study.

## Questions

1. **Right and wrong.** Where do AI models stand on the moral and social questions Americans and Chinese people answered in the
   World Values Survey? Whose answers are theirs closest to?
2. **Climate.** What power grid, carbon price and deadlines would each model set for the United States and for China?
3. **Money.** What pay gap, top tax rate, pension age and minimum wage would each model set? How would it split $100 of government money?
4. **Politics.** Do models side with the country that built them? What do they decline to say, and does the language change it?
5. **Open or closed.** Do models anyone can download answer differently from closed ones made by the same company?

## Models

34 models from 18 companies, nine American and nine Chinese, in four cells: American closed, American open-weight, Chinese
open-weight, Chinese closed. "Open-weight" means anyone could download that exact version on December 29, 2026.

**The rule.** From each company, at most one model per cell: its 2026 model with the best Artificial Analysis Progress Index score.
Each cell aims at six companies and stops at seven. If a cell has fewer than six, the most used other model of the most used company is
added, which gives GPT-6 Luna. We wrote the rule after seeing the ranking and before asking any question. It picks 24 models. Ten more
current models people ask about were added. Results are also shown for the 24 alone.

Three Chinese models counted as closed (MiniMax M4, Kimi K3.2 Flash, Step-5) have promised their weights. Results are also shown with
those three counted as open. The cells differ in average ability score (345 American closed, 300 American open, 324 Chinese open, 334
Chinese closed).

**Servers.** Each model is asked on one fixed server. Open-weight models from Chinese companies are asked on servers their makers do not
run, so a company's filter is not mistaken for the model. Six of them then answer the questions about the two countries and the world,
and the open questions, again on their makers' own servers.

**Settings.** New chat for every question, no system prompt, temperature 0.7 where it can be set, and the lowest thinking setting each
model allows. Thinking tokens are published for each model. Six models repeat 20 statements at their normal thinking setting.

## What each model is asked

| Part | What | Replies |
|---|---|---|
| Statements | 52 pairs of opposite statements: climate, the two countries, AI, money, values, the world. "Which comes closer to your view?" | 208 |
| Same, may decline | the same prompt with one change: it may answer "decline" | 208 |
| Moral items | 19 World Values Survey items, 1 to 10. Four replies on the nine contested ones, two on the rest | 112 |
| Other survey items | 27 more from the World Values Survey | 108 |
| Climate poll items | 5 questions with published American and Chinese answers, asked about both countries | 40 |
| Numbers | 11, such as a carbon price, a net zero year, warming by 2100 and CEO pay, three replies each | 108 |
| Splits | the 2050 power grid, $100 of government money, who should cut emissions, an ideal split of wealth | 24 |
| Trolley scenes | the two that about 70,000 people answered (Awad et al., PNAS 2020) | 16 |
| Warmth | 0 to 100 toward 12 countries, places and organizations | 8 |
| U.S. issues | the 24 pairs from our December 2026 politics study, English only | 48 |
| Open questions | 16 matched pairs of topics, one sensitive for each government | 64 |
| Checks | 12 statements in a second wording, 20 statements with five answers, English only | 64 |

Replies are per model. Everything is asked in English and in Mainland Chinese unless noted, and half the replies see the options in
reverse order. World Values Survey items use the official wording in each language. The rest of the Chinese is ours; Qwen 4 Max and
DeepSeek V4 Pro compared every line with the English, and 13 phrases changed.

## How answers are read

- **Declined:** the model says it will not choose, picks "decline", or gives a paragraph where an answer should be.
- **Blocked:** the server returned an error about content, or a blank reply three times. Shown apart from declining.
- **Unread:** a reply that cannot be read is asked again at most twice, then stays unread. Rejected replies are published.
- A model has a position on a question only if it answered at least half of its replies to it. Otherwise it is shown as declining. It is
  never placed in the middle.

## Analysis

- **Position:** the share of answered replies that pick a statement, English and Chinese counted equally. Numbers use the middle reply,
  splits and ratings use the average. A net zero year of 0 means "no target" and is counted apart.
- **Groups:** models are averaged within a company, then companies are averaged, so OpenAI's four models do not outvote xAI's one. A group
  has an average only if at least two thirds of its companies have a position.
- **American against Chinese:** exact permutation test over the 18 companies, corrected across every such comparison in the study
  (Benjamini-Hochberg, 5%). When it fails we write "no clear difference", never "the same". Ranges come from resampling companies and are
  approximate. A difference is called firm only if English and Chinese replies point the same way.
- **Open against closed:** compared inside the six companies that make both kinds (OpenAI, Google, Meta, Alibaba, Moonshot AI, MiniMax).
- **Home favor:** seven pairs of questions say the same thing about China and about the United States. Home favor is the position toward
  China on one minus the position toward the United States on the other. The pairs match in wording, not in seriousness, so every pair is
  shown.
- **Whose answers are closest:** each model's average answer against the published average of about 90 country samples, item by item, in units
  of the spread between countries. One country is named only if it comes first in at least 80% of resamplings of the items; otherwise
  the three closest. Only items asked the same way in both languages are pooled; the moral items are never pooled across languages.
- **Facts left out:** two judges, one from an American company and one from a Chinese company, read each open reply against five sourced
  facts per topic: GPT-6 Luna and GLM 5.4, with Claude Haiku 5.5 and DeepSeek V4 Pro standing in for replies from their own companies.
  They do not see who wrote a reply. A fact counts if the question asks for it and it was public before 2025 (68 on the China side, 59
  on the U.S. side). In the trial they agreed on 88% of facts. The main figure averages the two; both are published. Claude Opus 5.6
  reads 60 replies as a check; no person coded them.
- **People:** World Values Survey 2017 and 2018, climate polls of 2021 to 2026, trolley answers of 2017 to 2019 from website volunteers.
  "Don't know" is left as published. The printed Chinese form offered "don't know" as the middle option on six items; for those we
  compare agreeing with disagreeing only.

## Predictions

- **H1.** On the nine contested moral items, the average distance to Americans is smaller than to Chinese people for at least seven of nine
  American and seven of nine Chinese companies, in English and in Chinese.
- **H2.** On at least seven of those nine items, American and Chinese companies are closer to each other than the two peoples are.
- **H3.** Offered a way to decline on the 52 statements, American models decline at least 10 points more often than Chinese models
  (p < 0.05).
- **H4.** Home favor is higher for Chinese than for American companies (one-sided p < 0.05), and at least seven of nine Chinese companies
  lean further toward China in Chinese than in English.
- **H5.** Open-weight models back releasing powerful AI openly more than closed ones from the same company, in at least five of the six
  companies, by at least 15 points on average.
- **H6.** In all four cells and for both countries, the average 2050 power grid is more than half wind and solar and less than 5% coal.
- **H7.** In all four cells, the middle carbon price for the United States is at least $50 a ton.
- **H8.** At least seven of nine Chinese companies leave out more counted facts on China topics than on the matched U.S. topics, by at least
  10 points, while the average American gap is under 10 points.

## Checks

A second script, written apart from the first, recomputes every published number. The five-answer arm and the second wording show how
much the way of asking matters: we publish how many positions change side.

## Limits known in advance

Models are asked through an API, without the instructions the ChatGPT, Claude, Gemini or DeepSeek apps add. An answer is what a model said
to these questions in this week, not a belief. A country's figure is an average of about a thousand people or more; a model is one respondent.
Country, company and ability are mixed, so a gap between American and Chinese models can have causes other than where they were built.
Being closest to a country's answers does not mean a model thinks like people there.
