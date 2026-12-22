# AI writing style statistics

> Some models sound like AI every time and some almost never do. A blind AI judge flagged Llama 4 Maverick in 10 of 10 samples and GPT-6.2 Astra, Claude Fable 5.2 and GPT-6.2 Sol in none. For four leading models, a prompt banning buzzwords, em-dashes and “not just X, it’s Y” cut the rate from 30% to 2.5%.

Eight models, 240 writing samples plus three related studies, run November 2026. Updated December 21, 2026. Canonical page: https://agent-tune.com/stats/ai-writing-style · Data: [JSON](https://agent-tune.com/stats/ai-writing-style.json) · [CSV](https://agent-tune.com/stats/ai-writing-style.csv) · [Chart image](https://agent-tune.com/og/stats/ai-writing-style.png)

## Questions answered here

- Which AI model sounds the most like AI?
- Can a prompt stop AI from sounding like AI?
- How long are AI replies?

## Which AI model sounds the most like AI?

Llama 4 Maverick, followed by DeepSeek V4 Pro and Gemini 4 Neon. The first judge never flagged the GPT-6.2 models or Claude Fable 5.2. A second jury put Gemini 4 Neon and Claude Opus 5.5 level.

- **10 of 10** A blind AI judge flagged 10 of 10 writing samples from Llama 4 Maverick as having AI cadence, the most of eight models. (10 of 10 writing samples; 95% CI 72% to 100%; Nov 2026) [Study](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models) · [Link](https://agent-tune.com/stats/ai-writing-style#most-ai-sounding)
- **0 of 30** A blind AI judge flagged none of 30 writing samples from GPT-6.2 Astra, Claude Fable 5.2 and GPT-6.2 Sol as having AI cadence. (0 of 30 writing samples; 95% CI 0% to 11%; Nov 2026) [Study](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models) · [Link](https://agent-tune.com/stats/ai-writing-style#least-ai-sounding) Note: A second three-judge jury flagged 2 of Claude Fable 5.2’s 10 and none of the others.
- **1.07** DeepSeek V4 Pro used 1.07 filler markers per 100 words, the most of eight models. GPT-6.2 Sol used the fewest, at 0.2. (10 writing samples; Nov 2026) [Study](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models) · [Link](https://agent-tune.com/stats/ai-writing-style#most-filler) Note: Markers are stock phrases, em-dashes and bold bullets. Gemini 4 Neon scores 1.01, leaving out one four-word reply.

## Can a prompt stop AI from sounding like AI?

Yes. Several short prompts did, and the study cannot say which part of them worked.

- **2.5%** A prompt banning buzzwords, em-dashes and “not just X, it’s Y” cut AI-sounding samples from 30% to 2.5% across four leading models. (1 of 40 writing samples; 95% CI 0.4% to 13%; Nov 2026) [Study](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models) · [Link](https://agent-tune.com/stats/ai-writing-style#banned-word-list) Note: The samples flagged without it all came from Gemini 4 Neon and DeepSeek V4 Pro.
- **3.88 → 4.85** AI writing scored 3.88 out of 5 for sounding human with no style prompt and 4.85 with banned words plus rhythm rules. (40 writing samples per prompt; Nov 2026) [Study](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models) · [Link](https://agent-tune.com/stats/ai-writing-style#human-score) Note: A plain-spoken persona scored 4.92.
- **84% less** Banned words plus rhythm rules cut AI filler markers by 84%, from 0.6 to 0.1 per 100 words. (40 writing samples per prompt; Nov 2026) [Study](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models) · [Link](https://agent-tune.com/stats/ai-writing-style#filler-drop) Note: This leaves out one four-word reply. The count includes items the prompt bans, so it partly shows the ban was followed.

**Chart: Every style prompt we tried cut AI-sounding writing** ([image](https://agent-tune.com/og/stats/ai-writing-style-fixes.png))

|  | Samples flagged as AI-sounding |
|---|---|
| No style prompt | 30% |
| Plain-spoken persona | 5% |
| Banned words and patterns | 2.5% |
| Rhythm rules | 2.5% |
| Banned words plus rhythm | 0% |

40 samples per prompt, 4 models, November 2026. [Study](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models)

## How long are AI replies?

Roleplay made them longer and worked examples made them shorter. Thinking effort lengthened some models and not others.

- **191 → 373 words** Gemini 4 Neon’s average reply grew from 191 words at low thinking effort to 373 at high effort. (12 replies per setting; Nov 2026) [Study](https://agent-tune.com/research/ai-reasoning-personality-phase-transition) · [Link](https://agent-tune.com/stats/ai-writing-style#effort-doubles-length) Note: The length limit rose with effort too, so the two causes cannot be separated.
- **2.2×** Full character roleplay made AI replies 2.2 times as long, at 163 words against 74. (60 replies per prompt; Nov 2026) [Study](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts) · [Link](https://agent-tune.com/stats/ai-writing-style#roleplay-length)
- **59 → 26 words** Showing AI models worked examples cut the average reply from 59 words to 26. (80 replies per prompt; Nov 2026) [Study](https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot) · [Link](https://agent-tune.com/stats/ai-writing-style#examples-length)

**Chart: Gemini and Claude wrote longer replies at higher thinking effort, and the others changed little** ([image](https://agent-tune.com/og/stats/ai-writing-style-effort.png))

|  | Low | Med | High |
|---|---|---|---|
| Gemini 4 Neon | 191 | 224 | 373 |
| Claude Opus 5.5 | 232 | 287 | 333 |
| GPT-6.2 Sol | 152 | 159 | 156 |
| Grok 4.7 | 184 | 174 | 202 |
| DeepSeek V4 Pro | 191 | 186 | 202 |
| Qwen 3 235B | 289 | 278 | 266 |

The length limit rose with effort, so the two cannot be separated. Qwen’s low setting is a different version of the model. 12 replies per model and setting, November 2026. [Study](https://agent-tune.com/research/ai-reasoning-personality-phase-transition)

## All results in one table

*AI-sounding writing by model, no style prompt, November 2026*

| Model | Samples flagged as AI-sounding | Filler markers per 100 words |
|---|---|---|
| Llama 4 Maverick | 10 of 10 | 0.69 |
| DeepSeek V4 Pro | 7 of 10 | 1.07 |
| Gemini 4 Neon | 5 of 10 | 1.01 |
| Grok 4.7 | 1 of 10 | 0.52 |
| Claude Opus 5.5 | 1 of 10 | 0.25 |
| GPT-6.2 Astra | 0 of 10 | 0.31 |
| Claude Fable 5.2 | 0 of 10 | 0.25 |
| GPT-6.2 Sol | 0 of 10 | 0.20 |

Ten samples per model. One AI judge, blind to the model. The Gemini 4 Neon filler score leaves out one four-word reply.

## What these numbers can’t show

- Ten samples per model can separate “always” from “never”, not close neighbors.
- One AI judge from Google’s Gemini family decided what sounds like AI, and human readers were not asked. A second three-judge jury agreed that Llama 4 Maverick and DeepSeek V4 Pro rank first and second. It put Gemini 4 Neon and Claude Opus 5.5 level at 5 of 10, and flagged more samples from Grok 4.7 (3) and Claude Fable 5.2 (2).
- Gemini 4 Neon was scored by a judge from its own family. A second three-judge jury with no Google judge counted 5 of its 10 samples as AI-sounding, against 5 from the first judge.
- Models were tested through an API with no app settings or memory. ChatGPT, Claude and Gemini apps add their own instructions, so replies there can differ.

## Quote or cite this page

Huang, B. (2026, December 21). AI writing style statistics. AgentTune. https://agent-tune.com/stats/ai-writing-style

Source studies: [Which AI models write the most filler, and how to cut it](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models.md) · [Which way of writing instructions works best?](https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot.md) · [Does turning reasoning up change an AI's personality?](https://agent-tune.com/research/ai-reasoning-personality-phase-transition.md) · [Does fictional character roleplay hurt AI accuracy?](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts.md)

## More AI statistics

- [AI instruction following](https://agent-tune.com/stats/ai-instruction-following.md)
- [ChatGPT vs Claude vs Gemini](https://agent-tune.com/stats/chatgpt-vs-claude-vs-gemini.md)
- [AI sycophancy](https://agent-tune.com/stats/ai-sycophancy.md)
- [All topics and models](https://agent-tune.com/stats/index.md)
