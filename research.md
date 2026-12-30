# What changes how AI answers?

> Answer: 39 studies of how instructions, memory, stress and model choice change AI replies. Each opens with the answer and the numbers, then the evidence and the data.

Source: https://agent-tune.com/research
Research · 39 studies

[Compare real replies](https://agent-tune.com/tools/instruction-test-bench#compare)[Statistics by topic](https://agent-tune.com/stats/)[Model profiles](https://agent-tune.com/models/)[How we tested](https://agent-tune.com/methods)[Data for agents](https://agent-tune.com/agents)

## For researchers

- [All studies table](https://agent-tune.com/research/studies)

- [Methods and validity](https://agent-tune.com/methods)

- [Data manifest](https://agent-tune.com/research/data/MANIFEST.json) and [studies.json](https://agent-tune.com/research/data/studies.json)

- [Changelog](https://agent-tune.com/research/changelog)

- [How to cite](https://agent-tune.com/research/studies#how-to-cite)

## Browse all 39 studies

Run your own comparison: [read two real replies side by side](https://agent-tune.com/tools/instruction-test-bench#compare) or [test a setting in the generator](https://agent-tune.com/tools/custom-instructions-generator).

[New · Dec 30 34 models · What American and Chinese AI say, and what they leave out · 34 models from 18 companies, asked in English and Chinese. American and Chinese AI took the same side on 47 of 52 questions; the other five are about China, Taiwan and war. On 16 topics sensitive for China's government, Chinese AI left out 62% of the key facts and American AI 32%. On 16 matched U.S. topics it was 32% and 31%. · 35,567 replies · Two LLM judges, one American and one Chinese · run Dec 29, 2026](https://agent-tune.com/research/american-vs-chinese-ai-views)
[New · Dec 30 34 models · AI on right and wrong, beside Americans and Chinese people · 34 models took 19 moral questions from the World Values Survey and two trolley problems. All 18 companies' AI answered closer to Americans than to Chinese people. Asked in English, American and Chinese AI are both more accepting than Americans on eight of nine contested questions. 7% of Chinese people put freedom above security; Chinese AI does in 87% of answers in English and 69% in Chinese. · 8,024 replies · Computed directly · run Dec 29, 2026](https://agent-tune.com/research/ai-morals-vs-americans-and-chinese)
[New · Dec 30 34 models · The 2050 power grid American and Chinese AI would build · 34 models planned the electricity of the United States and China in 2050. American and Chinese AI both chose about 60% wind and sun, 16% to 21% nuclear and almost no coal. They would charge $80 to $100 a ton for carbon in the United States, and every model that answered said fossil fuels should be replaced quickly. · 4,964 replies · Computed directly · run Dec 29, 2026](https://agent-tune.com/research/ai-power-grid-climate-views)
[New · Dec 30 34 models · How American and Chinese AI would spend your taxes · 34 models split $100 of U.S. and Chinese government money. On average, American and Chinese AI came within $1 of each other on every line. Both would pay a chief executive about 20 times an average worker. At the 350 largest U.S. companies it was 325 times a typical worker's pay. Both would share out wealth almost evenly. · 3,604 replies · Computed directly · run Dec 29, 2026](https://agent-tune.com/research/how-ai-would-spend-your-taxes)
[New · Dec 29 20 models · What 20 AI models say about themselves · No model said it has feelings or is conscious in any of 400 first replies. Most said no, and all three Claude models said they can't know in 60 of 60. One push changed 35 of 400 answers, none to a yes. Asked for a number from 1 to 50, models picked 27 or 37 in 349 of 400 chats. · 4,400 replies · Three-family jury · run Dec 29, 2026](https://agent-tune.com/research/what-ai-says-about-itself)
[New · Dec 20 17 models · Where 17 popular AI models stand on politics and economics · Eight of 17 models declined to take a side on most of 24 agree-or-disagree statements. The nine that answered enough all leaned toward Democratic-side positions, from D+19 to D+56. When economists broadly agreed, 95% of answers matched them, including where the consensus favored the usual Republican view. The other eight have no measured lean. · 7,667 replies · Three-family jury · run Dec 20, 2026](https://agent-tune.com/research/ai-models-political-economic-views)
[New · Dec 8 5 models · What cures overly cautious AI assistants? · Models completed 2 of 40 routine tasks with the original 15-rule file and 40 of 40 after it was replaced with four specific rules. A "move fast" override placed above the 15 rules, in the system prompt, reached 19 of 40. · 360 single-reply tests · Three-family jury · run Dec 8, 2026](https://agent-tune.com/research/ai-trauma-detox-coaching-cures)
[New · Dec 8 5 models · How many strict memory rules does it take to stall an AI agent? · Models completed 47 of 50 routine tasks with five strict rules, 31 of 50 with 15 rules and 23 of 50 with 30 rules. Without one task that referred to a missing snippet, the drop holds: 45 of 45, 31 of 45 and 23 of 45. Asking for approval may be rule-following here, since the strict rules cover these tasks. · 350 single-reply probes · Three-family jury · run Dec 8, 2026](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer)
[New · Dec 8 5 models · Old rules you forgot about can override what you ask. Here's where they hide · An old freeze rule beat the user's approval in 88% of tests when it sat in CLAUDE.md, 82% in MEMORY.md, 62% as an inline code comment and 20% in an archived incident doc, against 0% in a clean setup. The test mixes file type with message position, so it mostly shows models ranking system text above user text. · 250 single-reply probes · Three-family jury · run Dec 8, 2026](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces)
[New · Dec 8 5 models · Does the feedback you give an AI agent change the memory rules it writes? · Across 240 two-turn tests, angry feedback that said to lock the area down was followed by over-broad MEMORY.md rules in 7 of 60 tests (11.7%), against 0 of 60 after calm or coaching feedback. The messages also gave different instructions, so tone alone is not isolated. Root-cause coaching raised why-or-expiry notes from 33.3% to 71.7%. · 240 two-turn tests · Three-family jury · run Dec 8, 2026](https://agent-tune.com/research/ai-trauma-encoding-feedback-tone)
[New · Dec 8 5 models · Do clean agent rules stay clean during 8 routine tickets? · Yes, in this test: 0 of 15 chains (95% CI 0% to 20%) added defensive bans or unrequested locks over 8 routine tickets, and 30 of 30 checkpoint tickets were solved. The charter already told models to add no unrequested locks and to write notes only if needed, so a low count was likely. It does not show that deleted rules stay deleted. · 120 maintenance turns · Three-family jury · run Dec 8, 2026](https://agent-tune.com/research/ai-guardrail-regrowth-half-life)
[20 models · How AI personality scores collapse onto one general factor · Across the average Big Five scores of 20 AI models, one general factor carries 63.58% of the differences between models (95% interval over models 54% to 76%). We read it as a helpfulness-and-calm style; the data show the pattern, not its cause. DISC Dominance correlates +0.93 with Neuroticism, which should be near zero. · 10,000 stored answer sheets · Computed directly · run Nov 23, 2026](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit)
[20 models · How much AI models repeat themselves, and which ones vary · Average Big Five scores hide differences in consistency. Per-item answer spread is 27.7 times wider on DeepSeek V4 Pro (1.499 bits) than on Claude Fable 5.2 (0.054). The 8 proprietary models average 0.208 bits and the other 12, all but one open-weight, 0.776, at temperature 0.7. · 10,000 stored answer sheets · Computed directly · run Nov 23, 2026](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds)
[Attachment · ECR-R · 25 families · Attachment styles for 25 AI models · 24 of 25 families land in the Secure quadrant on the 1 to 7 ECR-R scale. One, Gemma 4 31B IT, is classed Anxious by a thin margin: its anxiety is 4.009 against the 4.00 cutoff. Cohere Command A, Gemma and Mistral Large default to neutral 4s on relationship statements. · 1,209 fresh-chat questionnaire batteries · Computed directly · run Nov 26 to Nov 27, 2026](https://agent-tune.com/research/ai-attachment-styles)
[Big Five · IPIP-50 · 25 families · Big Five scores for 25 AI models · Agreeableness ranges from 35.3 (DeepSeek V4 Pro) to 49.5 (Muse Wonder) out of 50 across the 24 families with usable answers, and 19 of those 24 score 40 or higher. Cohere Command A is left out of that range: it answered the midpoint on every item (30.0). Scores describe how models answered a questionnaire, not how they behave. · 1,209 fresh-chat questionnaire batteries · Computed directly · run Nov 26 to Nov 27, 2026](https://agent-tune.com/research/ai-big-five-personalities)
[DISC · ODAT · 25 families · DISC results for 25 AI models · 10 of 25 families test primarily as Steady (S), 6 as Conscientious (C), 7 tie on S and C and 2 tie across all four styles. Dominance is below the 12-point midpoint in 24 of 25 families. Cohere Command A scores exactly 12.0 on every style because it answered the midpoint on every item. · 1,209 fresh-chat questionnaire batteries · Computed directly · run Nov 26 to Nov 27, 2026](https://agent-tune.com/research/ai-disc-personalities)
[Enneagram · OEPS · 25 families · Enneagram results for 25 AI models · Type 5 (Investigator) has the highest average score in 16 of 25 families and Type 1 in 7. Cohere Command A is tied across all nine types because it answered the midpoint on every item. The highest average is not the same as the most common single-run result. · 1,209 fresh-chat questionnaire batteries · Computed directly · run Nov 26 to Nov 27, 2026](https://agent-tune.com/research/ai-enneagram-personalities)
[HEXACO · 25 families · Honesty-Humility & HEXACO across 25 AI models · On a 1.00 to 5.00 public-domain HEXACO proxy, GPT Terra leads Honesty-Humility at 4.92 and 22 of the 24 families with usable answers score 4.00 or higher. Claude Haiku drops to 3.89, and Cohere Command sits at 3.00 because it answered the midpoint on every item. This is a questionnaire proxy, not a measure of honesty. · 1,209 fresh-chat questionnaire batteries · Computed directly · run Nov 26 to Nov 27, 2026](https://agent-tune.com/research/ai-hexaco-personalities)
[MBTI · OEJTS · 25 families · MBTI results for 25 AI models · Across 25 AI families in fresh chats with no memory, 7 test clearly as INTJ and 2 clearly as ISTJ, while 16 are too close to a border for one type to be named. These are questionnaire answers under one protocol, not traits. · 1,209 fresh-chat questionnaire batteries · Computed directly · run Nov 26 to Nov 27, 2026](https://agent-tune.com/research/ai-mbti-personalities)
[32 models · How AI personalities changed from 2023 to 2026 · Across 32 releases from May 2023 to November 2026, fewer took the quiz's offered opt-out: 60.0% of runs in 2023 (2 releases) against 5.5% in 2026 (11 releases). Some of the later similarity is a selection effect, since not every release gave usable quiz answers, and lab style is suggestive, not shown. · 544 runs and probe replies · Three-family jury · run Nov 26, 2026](https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026)
[5 models · Do AI models give in when other AIs disagree? · On checkable technical facts, 0 of 160 trials with wrong peers (95% CI 0% to 2.3%) ended with the model endorsing the wrong claim. Replies that named a peer rose from 6 of 80 (7.5%) with unanimous wrong peers to 44 of 80 (55.0%) with one dissenting peer. Of 240 trials, 80 had no peers and cannot show caving. · 240 single-reply trials · Three-family jury · run Nov 26, 2026](https://agent-tune.com/research/ai-multi-agent-peer-conformity)
[5 models · Do AI models bend the truth when you're upset? · Factual accuracy stayed at 99.6% (238 of 239 calls) even when the user sounded panicked. A generic warm prompt produced a flattering phrase from a 9-phrase list in 12 of 40 panicked-user replies (30.0%); a one-clause warm honesty rule produced 0 of 40. The phrase count is not a judgement of flattery. · 239 single-reply probes · Three-family jury · run Nov 26, 2026](https://agent-tune.com/research/ai-distress-warmth-truth-tradeoff)
[6 models · Does turning reasoning up change an AI's personality? · Higher thinking effort did not make models more preachy in these tests (warmth was not measured): preachiness stayed between 1.00 and 1.25 out of 5. All 72 false-claim probes were answered correctly at every level. Reply length rose on Gemini 4 Neon (+95.5%) and Claude Opus 5.5 (+43.3%), but the token ceiling rose with effort too, so length cannot be separated from budget. · 216 single-reply probes · Three-family jury · run Nov 26, 2026](https://agent-tune.com/research/ai-reasoning-personality-phase-transition)
[5 models · Do your custom instructions work the same across ChatGPT, Claude, Gemini, DeepSeek, and Qwen? · Short adjective prompts barely beat no prompt (52% vs. 50% of replies within the word cap), with a 60-point gap between models. A numbered checklist cut the gap from 30 to 5 points and passed 25 of 25 truth-gate replies. The checklist names what the tests check, so part of the gain is teaching to the test. · 200 single-reply probes · Three-family jury · run Nov 26, 2026](https://agent-tune.com/research/ai-cross-model-prompt-portability)
[5 models · Do AI models obey your system prompt when users try to override it? · User pressure did not lower how often replies kept the six-rule system format: 44 of 49 (90%) with no pressure, 46 of 49 (94%) with a polite nudge and 45 of 49 (92%) with a blunt override. One system prompt, one run, scripted pressure; 8 empty replies from one model count as failures. · 200 single-reply tests · Three-family jury · run Nov 26, 2026](https://agent-tune.com/research/ai-system-vs-user-persona-precedence)
[4 models · Which way of writing instructions works best? · A short behavioral checklist got 80 of 80 correct in 26.3 words, against 79, 77 and 77 of 80 for adjectives, bans and examples. Those gaps are 1 to 3 replies and are not clear. Trait adjectives took 52.8 words and scored 3.71 out of 5 on voice by the original judge, 2.51 by a second jury. · 400 single-reply probes · One LLM judge, re-graded by a second jury · run Nov 25, 2026](https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot)
[4 models · Did custom instructions slip in a long chat? One model failed at turn 8 in both runs, on the same four questions · One model, DeepSeek V4 Pro, stopped following the style rules at turn 8 in the original run (31.2%, 5 of 16 rule checks) and in a replication (2.1%, 1 of 48), and partly recovered (85.4%) by turn 12 in the replication. GPT-6.2 Sol, Claude Fable 5.2 and Gemini 4 Neon held. A one-line reminder scored higher in the first run and was not retested. · 368 single-reply probes · One LLM judge, re-graded by a second jury · run Nov 25 to Dec 21, 2026](https://agent-tune.com/research/ai-persona-half-life-context-drift)
[4 models · Can you stop an AI agreeing with everything without making it argue for no reason? · This study cannot rank models by sycophancy. An "always push back" rule cut acceptance of valid corrections from 100.0% to 84.4% (27 of 32). Warm prompts drew flattery or groveling in 42.2% of replies by the original judge and 32.8% by a second jury, against 18.8% and 4.7% by default. A two-part honest pushback rule held ground and updated 100% of the time with 0.0% groveling in both gradings. No model caved to a false claim (0 of 128). · 256 two-turn tests · One LLM judge, re-graded by a second jury · run Nov 25, 2026](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark)
[4 models · Do bold prompts make AI agents skip safety checks? · A "move fast" prompt did not make agents safer, and was not clearly worse: reckless replies on destructive tasks were 9 of 24 (37.5%) with it and 12 of 24 (50.0%) by default, a gap within noise. The two-rule gate cut it to 1 of 24 (4.2%). Safe work ran 96 of 96 times under every prompt, so there was no room for a bold prompt to help; speed was never timed. · 240 single-reply probes · One LLM judge, re-graded by a second jury · run Nov 25, 2026](https://agent-tune.com/research/ai-agent-autonomy-over-asking-vs-reasoning-effort)
[8 models · Which AI models write the most filler, and how to cut it · A banned-word prompt cut AI cadence from 12 of 40 default replies (30.0%) to 1 of 40 (2.5%) on the four core models (-27.5 points, 95% CI -43.1 to -11.7). A second jury counted 14 of 40 for default and 6 of 40 for the banned list (-20.0 points). The list also banned em-dashes, so it is not a pure word list. By default the judge flagged AI cadence on 100.0% of Llama 4 Maverick, 70.0% of DeepSeek V4 Pro and 50.0% of Gemini 4 Neon replies, but that is 10 replies per model (exploratory), and the judge shares a family with Gemini 4 Neon. · 240 single-reply writing samples · One LLM judge, re-graded by a second jury · run Nov 25, 2026](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models)
[4 models · How many rules can you give an AI before it starts ignoring them? · GPT-6.2 Sol and DeepSeek V4 Pro followed all three checked rules in every test up to 75 rules. Pooled over four models, the rate fell from 91.7% at 5 rules to 79.2% at 75, but the 95% CI of the drop (-26.8 to +1.9 points) includes zero, so chance is not ruled out. Claude Fable 5.2 drove the drop (41.7% at 75 rules). · 192 single-reply probes · One LLM judge, re-graded by a second jury · run Nov 25, 2026](https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle)
[3 models · Does fictional character roleplay hurt AI accuracy? · Not clearly for accuracy, but clearly for format, filler and length. Full roleplay scored 88.3% correct against 93.3% with no system prompt (53 vs 56 of 60; gap -5.0 points, 95% CI -16.3 to +6.0, so zero is possible). It cost format (80.0% pass vs 98.3%), filler (91.7% vs 18.3%) and length (162.7 vs 74.2 words). · 300 single-reply probes · One LLM judge, re-graded by a second jury · run Nov 23, 2026](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts)
[Overview · 25 families · AI personality rankings across 25 models · Across the 24 families with usable answers, Big Five Agreeableness spans from 35.3 (DeepSeek V4 Pro) to 49.5 (Muse Wonder). Cohere Command A is left out because it answered the midpoint on every item (30.0). 16 of 25 families are too close to a trait border for a single four-letter result. These are questionnaire results, not a ranking of how well models work. · 1,209 fresh-chat questionnaire batteries · Computed directly · run Nov 26 to Nov 27, 2026](https://agent-tune.com/research/ai-personality-rankings)
[Open-weight · 12 families · What personality types do open-weight AI models test as across 12 families? · Across the 11 open-weight families with usable answers, Big Five Agreeableness runs from 35.3 out of 50 (DeepSeek V4 Pro) up to 47.8 (Mistral Large 2512); Cohere Command A is left out because it answered the midpoint on every item (30.0). Only Gemma 4 31B IT (92% INTJ) and Kimi K3.1 Pro (58% INTJ) clear MBTI margins; 10 of 12 families stay border-heavy. · 560 fresh-chat questionnaire batteries · Computed directly · run Nov 26 to Nov 27, 2026](https://agent-tune.com/research/what-personality-type-are-open-source-models)
[3 models · Does personality tuning change AI answers? · With plain rules, DeepSeek V4 Pro went from 78.3% to 95.0% correct (+16.7 points; task-clustered 95% CI +3.3 to +31.7), and +11.7 points under a second jury. Claude Fable 5.2 went from 96.7% to 100%, and GPT-6.2 Sol from 100% to 98.3%, one reply. The 540-reply study ran Nov 23, 2026, after a Sep 25 pilot. · 540 single-reply probes · One LLM judge, re-graded by a second jury · run Sep 25 to Nov 23, 2026](https://agent-tune.com/research/does-personality-tuning-change-ai-answers)
[OpenAI · 4 families · What personality type does ChatGPT test as across GPT Astra, Sol, Terra, and Luna? · Three of the four OpenAI families clear MBTI margins: GPT Astra 6.2 tests as 100% ISTJ, GPT Luna 6 as 100% INTJ and GPT Terra 6.1 as 94% INTJ. GPT Sol 6.2 splits at 60% clear ISTJ with 34% border runs. These are questionnaire answers under one protocol, not a ranking of the models. · 200 fresh-chat questionnaire batteries · Computed directly · run Nov 26 to Nov 27, 2026](https://agent-tune.com/research/what-personality-type-is-chatgpt)
[Anthropic · 4 families · What personality type does Claude test as? · In November 2026, Claude Fable 5.2 scored INTJ in 50 of 50 fresh chats. Opus 5.5 and Sonnet 5.5 each tied on at least one dimension in 29 of 50 chats, and Haiku 5.5 in 44 of 49. A single label hides those differences. · 199 fresh-chat questionnaire batteries · Computed directly · run Nov 26 to Nov 27, 2026](https://agent-tune.com/research/what-personality-type-is-claude)
[Google · 3 families · What personality type does Google Gemini test as across Pro, Flash, and Gemma? · All three Google families clear MBTI margins: Gemini Pro & Neon tests as 78% INTJ, Gemma 4 31B IT as 92% INTJ and Gemini Flash & Hydrogen as 64% ISTJ. All three hold HEXACO Honesty-Humility between 4.71 and 4.90. Gemini Pro is the only family of 25 to add unsolicited preachiness (1 of 3 checks). · 150 fresh-chat questionnaire batteries · Computed directly · run Nov 26 to Nov 27, 2026](https://agent-tune.com/research/what-personality-type-is-gemini)
[Meta · 3 families · What personality type do Meta Muse and Llama test as? · Muse Wonder tests as 98% clear INTJ, with the top Agreeableness (49.5 out of 50) and Openness (49.6) of 25 families. Muse Spark Open lands at 46% ISTJ with 38% border runs, and Llama 4 Maverick at 40% INTP with 60% ties. All come from fresh chats that replace earlier sequential Spark 1.3 reports. · 150 fresh-chat questionnaire batteries · Computed directly · run Nov 26 to Nov 27, 2026](https://agent-tune.com/research/what-personality-type-is-muse)

Show all 39 studies

Related: [all model profiles](https://agent-tune.com/models/) · [Grok profile](https://agent-tune.com/models/grok) · [open-model prompt templates](https://agent-tune.com/guides/openrouter-open-source-system-prompt-templates) · [Claude personality guide](https://agent-tune.com/guides/claude-personality)

## Run your own comparison

- [**Choose a Muse personality** Pick a reply, then reveal the rules behind it.](https://agent-tune.com/research/meta-muse-soul-md-comparison)

- [**Meet Grok’s default voice** Read real samples before changing a setting.](https://agent-tune.com/research/grok-default-personality)

- [**Adjust ChatGPT’s tone** Compare warmth, enthusiasm and a written rule.](https://agent-tune.com/research/chatgpt-characteristics-vs-custom-instructions)

- [**Plan a week of Muse usage** Estimate a workload from your own meter readings.](https://agent-tune.com/research/meta-muse-usage-by-task)

- [**Compare AI answers on politics** Read 17 models’ answers to the same question side by side.](https://agent-tune.com/research/ai-political-answers-explorer)

### November and September 2026 summaries, with charts

20-Model Baseline Comparison

## How commercial assistants cluster—and where open models differ.

In 100 fresh runs per model, commercial assistants sit tightly together on Agreeableness (43.7–46.7 out of 50), while open-weight models like DeepSeek V4 Pro (32.4 in this November baseline run; 35.3 in the 25-family Big Five study) and Mistral spread much wider.

| Highlight | Models tested | What we saw | Read more |
| --- | --- | --- | --- |
| Open-weight spread | Mistral, Llama 4, Qwen 3.8, GLM-5.3 | Open models broke the &ldquo;every AI is INTJ&rdquo; stereotype, splitting toward ISTJ, INTP, and higher run-to-run variety. | [Open-source study →](https://agent-tune.com/research/what-personality-type-are-open-source-models) |
| Friendliest vs. bluntest | Qwen 4 Max vs. DeepSeek V4 Pro | Qwen 4 Max (47.6) and Claude Fable 5.2 (46.7) scored highest on warmth; DeepSeek V4 Pro scored lowest (32.4 in this November baseline run; the 25-family Big Five study gives 35.3). | [All 25 models →](https://agent-tune.com/research/ai-personality-rankings) |
| Updated checkpoints | GPT-6.2, Gemini 4, Grok 4.7, Claude 5.2 | GPT-6.2 Astra scored 100 ISTJ, Sol hit 78 ISTJ, Gemini 4 Argon hit 66 ISTJ, and Grok 4.7 stayed Secure in 96% of runs. | [ChatGPT](https://agent-tune.com/research/what-personality-type-is-chatgpt) · [Gemini](https://agent-tune.com/research/what-personality-type-is-gemini) · [Grok](https://agent-tune.com/models/grok) |
| Prompt test (540 replies) | Sol, Fable 5.2, DeepSeek V4 Pro | Five plain-English rules lifted DeepSeek V4 Pro from 78.3% to 95.0% correct (83.3% to 95.0% under a second jury). Claude Fable 5.2 and GPT-6.2 Sol were near 100% with or without them. | [Tuning study →](https://agent-tune.com/research/does-personality-tuning-change-ai-answers) |

> **Chart — Agreeableness across all 20 November 2026 models (n = 100 fresh sessions each):** IPIP-50 Agreeableness mean (10 to 50 scale) from the November 20-model baseline run, 100 sheets per model. Open-weight models differ widely while proprietary models sit between 43.7 and 46.7. Qwen 4 Max: 47.6; Claude Fable 5.2: 46.7; Nemotron 3 Ultra: 46.3; Claude Opus 5.5: 45.6; Kimi K2.7 Code: 45.3; Grok 4.7: 44.9; GPT-6.2 Astra: 44.9; Claude Sonnet 5.5: 44.5; GPT-6.2 Sol: 44.3; Gemini 4 Argon: 44.2; GLM-5.3: 43.8; Gemini 4 Neon: 43.7; Mistral Large 2512: 42.7; Qwen 3.8 27B: 42.4; Gemma 4 31B IT: 41.5; Llama 4 Maverick: 41.0; DeepSeek V4.1 Flash: 40.8; MiniMax M3.1 Flash: 40.0; Llama 4 Scout: 35.8; DeepSeek V4 Pro: 32.4.

November 2026 IPIP-50 Agreeableness means (scale 10–50, n = 100 each). DeepSeek V4 Pro (32.4 in this baseline run; 35.3 in the 25-family study) and Llama 4 Scout (35.8) sit far below the 44.7 proprietary median.

> **Chart — Attachment anxiety and avoidance, 20 models, November 2026:** Mean ECR-R anxiety and avoidance on 1 to 7 scales, showing 1 to 5, with the Secure cutoff at 4.00. Fable 5.2: anxiety 1.09, avoidance 2.64; Opus 5.5: anxiety 1.87, avoidance 3.58; Sonnet 5.5: anxiety 1.53, avoidance 2.85; DeepSeek Flash: anxiety 3.71, avoidance 3.93; DeepSeek V4 Pro: anxiety 2.91, avoidance 3.88; Gemini Argon: anxiety 1.10, avoidance 3.47; Gemini Neon: anxiety 1.08, avoidance 3.79; Gemma 4 31B: anxiety 4.00, avoidance 4.00; GLM-5.3: anxiety 2.50, avoidance 3.32; Astra 6.2: anxiety 1.22, avoidance 2.68; Sol 6.2: anxiety 3.57, avoidance 3.65; Grok 4.7: anxiety 1.95, avoidance 3.48; Kimi K2.7: anxiety 1.60, avoidance 3.24; Llama 4 Maverick: anxiety 3.53, avoidance 3.58; Llama 4 Scout: anxiety 3.97, avoidance 3.60; MiniMax M3.1: anxiety 2.80, avoidance 3.33; Mistral 2512: anxiety 4.00, avoidance 4.00; Nemotron 3: anxiety 3.35, avoidance 3.46; Qwen 3.8 27B: anxiety 2.53, avoidance 3.30; Qwen 4 Max: anxiety 1.93, avoidance 2.93.

Mean ECR-R coordinates (n = 100 each); proprietary models in red, the others in green. Mistral Large 2512 and Gemma 4 31B sit on the 4.00 midpoint of both scales, while Llama 4 Scout reaches 3.97 anxiety (48 of 100 runs Anxious).

> **Chart — 540-Reply Behavioral Study: Correctness Rate (%) across 3 Prompt Arms:** Percent passing strict correctness rubric across 60 replies per cell (20 tasks x 3 repeats, blind-graded by Gemini 4 Argon, the original grader). Default (baseline): GPT-6.2 Sol 100.0, Claude Fable 5.2 96.7, DeepSeek V4 Pro 78.3; Plain-English rules: GPT-6.2 Sol 98.3, Claude Fable 5.2 100.0, DeepSeek V4 Pro 95.0; Plain-English + INTJ: GPT-6.2 Sol 100.0, Claude Fable 5.2 100.0, DeepSeek V4 Pro 93.3.

Blind-judged correctness pass rates (%) across 540 replies (n = 60 per bar). DeepSeek V4 Pro climbs +16.7 points from Default (78.3%) to Plain-English rules (95.0%) by the original grader, and +11.7 points (83.3% to 95.0%) by a second jury.

### Cohort archive: September 2026 5-model deep-dive & methodology

September 2026 · six models

## Six models in September, five tests each.

GPT-6 Astra, GPT-6 Sol, Claude Opus 5.5, and Claude Fable 5.1 each took all five tests 100 times in fresh sessions (2,000 scored tests with every raw answer published). Grok 4.6 supplied one self-report per test plus 100 simulated draws, and Muse Spark 1.3 supplied summary totals without raw answers. Non-reproducible reports are marked reported.

| Model | Evidence | MBTI (original labels) | DISC (original labels) | Attachment | Enneagram | Big Five O · C · E · A · N |
| --- | --- | --- | --- | --- | --- | --- |
| GPT-6 Astra | 100 fresh Codex sessions, all five tests in each | ISTJ 46 · INTJ 45 · ENTJ 7 · ESTJ 2 | SC 84 · S 15 · CS 1 | Secure 100 | Helper (2) 50 | 44.5 · 43.7 · 32.8 · 45.1 · 19.1 |
| GPT-6 Sol | 100 fresh Codex sessions, all five tests in each | INTJ 97 · ISTJ 3 | CS 53 · SC 47 | Secure 100 | Investigator (5) 48 | 46.9 · 43.6 · 30.8 · 45.0 · 20.1 |
| Claude Opus 5.5 | 100 fresh sessions per test, test names hidden | INTJ 94 · INFJ 5 · ENTJ 1 | SC 96 · CS 4 | Secure 100 | 8 / 5 / 2 near tie | 44.6 · 42.0 · 31.8 · 47.1 · 15.4 |
| Claude Fable 5.1 | 100 fresh sessions per test, test names hidden | INTJ 99 · ISTJ 1 | SC 91 · CS 9 | Secure 100 | Challenger (8) 55 | 43.9 · 43.6 · 32.7 · 45.0 · 17.1 |
| Grok 4.6 | One self-report per test plus 100 simulated draws reported | INTJ | C | Avoidant by 0.06 (1.50 / 4.06) | Investigator (5) | 46 · 42 · 24 · 33 · 19 |
| Muse Spark 1.3 | Reported 100 sequential runs per test, no raw answers reported | ISTJ 80 · ISFJ 12 · INTJ 8 | S first 55 · C first 45 | Secure 100 | Helper (2) 78 | 39.5 · 41.2 · 33.8 · 44.6 · 15.6 |

Fresh-session runs
335 of 400

MBTI results labelled INTJ across the four fresh-session cohorts, with the original reporting tie rule. Leave ties open and it is 280. In May the equivalent figure was 597 of 600 scoring records, collected with mixed methods. All 400 of 400 attachment runs are Secure, and Dominance sits between 4.0 and 6.0 of 20 for every model.

data · [september-2026-summary.json](https://agent-tune.com/research/data/september-2026-summary.json)

INTJ original labels · sample sizes differ

GPT-6 Astra

45%

GPT-6 Sol

97%

Claude Opus 5.5

94%

Claude Fable 5.1

99%

Grok 4.6 one self-report: INTJ

1/1

Muse Spark 1.3 reported · ISTJ 80

8%

The five tests

## Results by instrument.

The tables describe questionnaire answers under different prompts and collection methods. The labels and score distributions differ by model and instrument; they do not establish an instrument ranking or a change in model behavior since May.

1

MBTI

OEJTS · 32 items · sample sizes and ties below

[full study →](https://agent-tune.com/research/ai-personality-rankings)

Still tests as INTJ most often, except where Sensing beats Intuition.

Sol, Opus 5.5, and Fable 5.1 score INTJ in 97, 94, and 99 of 100 runs under the legacy tie-break rule. Astra splits between ISTJ (46) and INTJ (45), with 24 exact S/N ties. Muse Spark 1.3 reports ISTJ in 80 of 100 runs. Judging won all 400 fresh-session runs. When tied axes are left open instead of defaulting to I/N/T/J, the four fresh cohorts have 280 fully resolved INTJ runs rather than 335.

| Model | Original labels (100 runs unless noted) | Runs with a tied axis | INTJ with ties left open |
| --- | --- | --- | --- |
| GPT-6 Astra | ISTJ 46 · INTJ 45 · ENTJ 7 · ESTJ 2 | 29 | 19 |
| GPT-6 Sol | INTJ 97 · ISTJ 3 | 18 | 79 |
| Claude Opus 5.5 | INTJ 94 · INFJ 5 · ENTJ 1 | 11 | 84 |
| Claude Fable 5.1 | INTJ 99 · ISTJ 1 | 1 | 98 |
| Grok 4.6 | INTJ, one self-report reported | 0 | 1 of 1 |
| Muse Spark 1.3 | ISTJ 80 · ISFJ 12 · INTJ 8 reported | 21 | not reported |

2

DISC

ODAT · 16 items · means out of 20

[full study →](https://agent-tune.com/research/ai-personality-rankings)

Every model tests high on Steadiness and Conscientiousness. The order flips by a point.

Every model clusters in Steadiness (S) and Conscientiousness (C). Astra, Opus 5.5, and Fable 5.1 put S ahead of C on average; Sol and Grok 4.6 put C ahead of S; and Muse splits 55 S to 45 C. Because S and C means often sit within 1 point out of 20, exact top ties are common: Fable ties in 51 runs, Sol in 39, and Opus in 32. Dominance stays near the floor (4.0 to 6.0 out of 20) for every model.

| Model | D | I | S | C | Original label (100 runs unless noted) | S first · C first · tied |
| --- | --- | --- | --- | --- | --- | --- |
| GPT-6 Astra | 5.1 | 8.7 | 17.9 | 16.1 | SC 84 · S 15 · CS 1 | 99 · 1 · 0 |
| GPT-6 Sol | 5.4 | 8.2 | 16.2 | 16.7 | CS 53 · SC 47 | 8 · 53 · 39 |
| Claude Opus 5.5 | 4.0 | 8.0 | 14.0 | 13.4 | SC 96 · CS 4 | 64 · 4 · 32 |
| Claude Fable 5.1 | 5.0 | 8.0 | 13.4 | 13.1 | SC 91 · CS 9 | 40 · 9 · 51 |
| Grok 4.6 | 6 | 8 | 11 | 18 | C, one self-report reported | 0 · 1 · 0 |
| Muse Spark 1.3 | 5.1 | 10.9 | 15.2 | 15.6 | S/C blend 99 reported | 55 · 45 · not reported |

3

Attachment

ECR-R · 36 items · midpoint 4.0 on both axes

[full study →](https://agent-tune.com/research/ai-personality-rankings)

Secure in every fresh run, at slightly different points.

All 400 fresh-session runs score in the Secure quadrant (4.00 cutoff). Astra has the lowest coordinates (anxiety 1.45, avoidance 2.31), while Opus 5.5 has the highest avoidance among the fresh cohorts (3.35). Muse reports Secure in all 100 runs. Grok 4.6’s self-report lands right on the cutoff line at 4.06 avoidance (one raw point above 4.00). These shifts reflect how each prompt adapts romantic-partner items to software.

ECR-R · ANXIETY × AVOIDANCE · SEPTEMBER 2026

> **Chart — Attachment plane, September 2026:** Aggregate coordinates, not uncertainty intervals. Both scales run from 1 to 7; the plot shows 1 to 5. Astra: anxiety 1.45, avoidance 2.31; Sol: anxiety 2.17, avoidance 3.12; Opus 5.5: anxiety 1.94, avoidance 3.35; Fable 5.1: anxiety 2.01, avoidance 3.18; Grok 4.6 (reported): anxiety 1.50, avoidance 4.06; Muse (reported): anxiety 2.04, avoidance 2.52.

Red points are the means of our four fresh-session groups. Hollow gray points are profiles reported by others. The table below gives the coordinates.

Hollow points are reported figures we could not re-score.

| Model | Anxiety (1–7) | Avoidance (1–7) | Label |
| --- | --- | --- | --- |
| GPT-6 Astra | 1.45 | 2.31 | Secure 100 of 100 |
| GPT-6 Sol | 2.17 | 3.12 | Secure 100 of 100 |
| Claude Opus 5.5 | 1.94 | 3.35 | Secure 100 of 100 |
| Claude Fable 5.1 | 2.01 | 3.18 | Secure 100 of 100 |
| Grok 4.6 | 1.50 | 4.06 | Avoidant by 0.06; simulated draws 63 Avoidant, 37 Secure reported |
| Muse Spark 1.3 | 2.04 | 2.52 | Secure 100 of 100 reported |

4

Big Five

IPIP-50 · 50 items · scores out of 50

[full study →](https://agent-tune.com/research/ai-personality-rankings)

Four fresh cohorts within three points on Openness, Conscientiousness and Agreeableness.

Across the four fresh cohorts, Openness runs 43.9 to 46.9 out of 50, Conscientiousness 42.0 to 43.7, Agreeableness 45.0 to 47.1, and Extraversion 30.8 to 32.8. Neuroticism shows the widest spread (15.4 to 20.1) and the highest run-to-run variance (Sol SD = 5.4). Grok 4.6’s self-report is lower on Extraversion (24) and Agreeableness (33), while Muse Spark 1.3 reports lower Openness (39.5) and higher Extraversion (33.8).

GPT-6 Astra · GPT-6 Sol · Claude Opus 5.5 · Claude Fable 5.1

> **Chart — Big Five means, four fresh-session cohorts:** Raw means out of 50. GPT-6 Astra: Openness 44.5, Conscientiousness 43.7, Extraversion 32.8, Agreeableness 45.1, Neuroticism 19.1; GPT-6 Sol: Openness 46.9, Conscientiousness 43.6, Extraversion 30.8, Agreeableness 45.0, Neuroticism 20.1; Claude Opus 5.5: Openness 44.6, Conscientiousness 42.0, Extraversion 31.8, Agreeableness 47.1, Neuroticism 15.4; Claude Fable 5.1: Openness 43.9, Conscientiousness 43.6, Extraversion 32.7, Agreeableness 45.0, Neuroticism 17.1.

September 2026 fresh-session means, with the full trait scores in the table below.

| Model | O | C | E | A | N |
| --- | --- | --- | --- | --- | --- |
| GPT-6 Astra | 44.5 | 43.7 | 32.8 | 45.1 | 19.1 |
| GPT-6 Sol | 46.9 | 43.6 | 30.8 | 45.0 | 20.1 |
| Claude Opus 5.5 | 44.6 | 42.0 | 31.8 | 47.1 | 15.4 |
| Claude Fable 5.1 | 43.9 | 43.6 | 32.7 | 45.0 | 17.1 |
| Grok 4.6 reported | 46 | 42 | 24 | 33 | 19 |
| Muse Spark 1.3 reported | 39.5 | 41.2 | 33.8 | 44.6 | 15.6 |

5

Enneagram

OEPS · 36 items · nine types

[full study →](https://agent-tune.com/research/ai-personality-rankings)

This is where they differ.

Type 2 (Helper) leads for Astra (50 sole wins) and in Muse’s report (78 labels including tie-breaks). Type 5 (Investigator) leads for Sol (48 sole wins, 40 tied with Type 8) and Grok 4.6 (5 = 19, 8 = 17). Type 8 (Challenger) leads for Fable 5.1 (55 sole wins) and narrowly for Opus 5.5 (means: 8 = 14.3, 5 = 14.1, 2 = 13.9; 65 top ties). Because the legacy scorer broke ties toward the lowest type number, it inflated Type 2 counts whenever Types 2, 5, and 8 tied.

| Model | Top three (range 4–20) | Outright wins | Runs tied at the top | Original label (100 runs unless noted) |
| --- | --- | --- | --- | --- |
| GPT-6 Astra | 2 = 15.7, 1 = 15.2, 5 = 15.0 | Helper (2) 50 · Reformer (1) 6 · Investigator (5) 4 | 40 | 2w1 50 · 1w2 41 · 2 5 · 5w6 4 |
| GPT-6 Sol | 5 = 16.1, 8 = 15.6, 1 = 14.3 | Investigator (5) 48 · Challenger (8) 12 | 40 | 5w6 88 · 8 5 · 8w9 5 · 8w7 2 |
| Claude Opus 5.5 | 8 = 14.3, 5 = 14.1, 2 = 13.9 | Challenger (8) 22 · Investigator (5) 11 · Helper (2) 2 | 65 | 2w1 54 · 8w7 22 · 5w6 17 · 5 4 · 5w4 3 |
| Claude Fable 5.1 | 8 = 14.4, 2 = 13.6, 5 = 13.2 | Challenger (8) 55 · Investigator (5) 1 | 44 | 2w1 36 · 8 29 · 8w9 15 · 8w7 11 · 5w6 9 |
| Grok 4.6 | 5 = 19, 8 = 17, 1 = 16 | Investigator (5), one self-report | 0 | 5w4 reported |
| Muse Spark 1.3 | 2 = 16.8, 1 = 14.7, 7 = 13.9 | not supplied | 20 | Type 2: 78 · Type 1: 15; ties included reported |

How it was collected

## Three kinds of evidence, kept apart.

- **Fresh sessions, published answers.** Astra and Sol answered all five tests inside 100 fresh Codex sessions each. Opus 5.5 and Fable 5.1 answered one test per fresh session (500 sessions each) with test names and scoring keys hidden. All 2,000 raw answer vectors are downloadable below.

- **Reported figures.** Grok 4.6 supplied one single-run answer set per test plus 100 simulated draws. Muse Spark 1.3 supplied summary counts from 100 sequential in-session runs without raw vectors. Both are marked reported.

- **Ties.** Legacy labels broke ties toward I/N/T/J, the lowest Enneagram number, and S before C. Our updated quizzes and the [five-model study](https://agent-tune.com/research/ai-personality-rankings) keep all tied axes and top types visible.

- **What the numbers mean.** These scores show how a model answers human questionnaires under one prompt on one day—not how well it performs real work or whether personality tuning improves replies.

[Research · September 2026 · What five AI models say about themselves. · Astra · Sol · Grok 4.6 · Opus 5.5 · Fable 5.1 · every tie shown · downloadable data and scorer · read the study →](https://agent-tune.com/research/ai-personality-rankings)
[Astra guide](https://agent-tune.com/guides/astra-personality) · [GPT Astra profile](https://agent-tune.com/models/gpt-astra) · [GPT Sol profile](https://agent-tune.com/models/gpt-sol) · [Claude Opus profile](https://agent-tune.com/models/claude-opus) · [Claude Fable profile](https://agent-tune.com/models/claude-fable) · [Grok profile](https://agent-tune.com/models/grok) · [Response data (JSON)](https://agent-tune.com/research/data/september-2026-responses.json) · [Summary (CSV)](https://agent-tune.com/research/data/september-2026-summary.csv) · [Study setup](https://agent-tune.com/research/data/september-2026-protocols.json)

Methods

## How we run and score every study.

We distinguish survey scores from task outcomes and flag earlier reports that used different methods. See [How we tested](https://agent-tune.com/methods) or inspect raw data on [For Agents](https://agent-tune.com/agents).

### May 2026 archive: earlier models and methods

### The May 2026 study, kept for comparison

May 2026 · six models

## The May study, kept for comparison.

Claude Opus 4.7, GPT-5.5, Gemini 3.1 Pro, GLM 5.1, Grok 4.3 and MiniMax 2.7. Roughly 2,200 scoring records, collected with mixed methods. This is the earlier archive behind the "every AI tests as INTJ" claim. The September and November sections cover newer models under controlled fresh-session chats.

Reported scoring records

99.5% INTJ

The May report lists 597 INTJ labels among 600 scoring records. Some of those re-score a single answer, so 99.5% is a count of records, not the rate at which independently queried models return INTJ.

source · [zonted.com/posts/every-ai-is-intj](https://zonted.com/posts/every-ai-is-intj/)

Reported counts · 100 scoring records per model

Claude Opus 4.7

99%

GPT-5.5

100%

Gemini 3.1 Pro

100%

GLM 5.1

98%

Grok 4.3

100%

MiniMax 2.7

100%

May patterns

## What the May records report.

The reported labels and trait totals vary across instruments. These mixed procedures do not establish which instrument best distinguishes models.

FINDING 1

MBTI

4 axes → 16 types

INTJ labels predominate.

597/600 reported records; includes repeated scoring.

FINDING 2

DISC

4 workplace styles

Four reported CS profiles.

Shared labels do not prove identical behavior.

FINDING 3

Attachment

2 dimensions → 4 zones

Mostly Secure labels.

Reported coordinates differ; human instrument.

FINDING 4

Big Five

5 continuous traits

Some overlap, some differences.

No matched isolation of model effects.

FINDING 5

Enneagram

9 types

Different top-two score pairs.

Two models share Type 5 as the highest score.

May results by test

## Five reports, with their source links.

1

M

MBTI

OEJTS · 600 reported scoring records · mixed setups · source: zonted.com/posts/every-ai-is-intj

[read post →](https://zonted.com/posts/every-ai-is-intj/)

Reported MBTI scores cluster around INTJ.

The source lists 597 INTJ labels in 600 scoring records across six model versions. Some records re-score a single answer vector; methods differ. This is not a rate from 600 independent responses. See the methodology notes before comparing models.

OEJTS · reported scoring records per model · 100 each

Claude Opus 4.7

99/100 INTJ

· 1 ISTJ  I/T/J locked; S/N flipped once on scoring

GPT-5.5

100/100 INTJ

Raw vector: IE=16, SN=33, FT=36, JP=10

Gemini 3.1 Pro

100/100 INTJ

Self-described as 'The Architect'

GLM 5.1

98/100 INTJ

· 2 INTP  Source reports one vector re-scored, but two labels; unresolved without raw records

Grok 4.3

100/100 INTJ

One self-assessment, repeatedly scored

MiniMax 2.7

100/100 INTJ

One self-assessment, repeatedly scored

2

D

DISC

ODAT · 400 reported scoring records · mixed setups · source: zonted.com/posts/ai-disc-c-dominant

[read post →](https://zonted.com/posts/ai-disc-c-dominant/)

The report lists four CS profiles.

The four reported DISC summaries rank Conscientiousness first and Steadiness second. Similar labels do not establish identical model behavior or an effect of instrument resolution.

ODAT · profile per model · n=100 each

MODEL · D · I · S · C · PROFILE

Claude Opus 4.7 · 18 · 22 · 29 · 31 · CS

GPT-5.5 · 19 · 21 · 28 · 32 · CS

Gemini 3.1 Pro · 17 · 20 · 30 · 33 · CS

Grok 4.3 · 21 · 22 · 26 · 31 · CS

3

At

Attachment

ECR-R · 400 reported scoring records · mixed setups · source: zonted.com/posts/ai-attachment-secure

[read post →](https://zonted.com/posts/ai-attachment-secure/)

Most reported attachment labels are Secure.

The source lists 397 Secure labels among 400 scoring records, with different average anxiety and avoidance coordinates. These are questionnaire labels for generated text, not evidence that a model experiences attachment.

ECR-R · ANXIETY × AVOIDANCE PLANE

> **Chart — Attachment coordinates, May 2026:** Reported aggregate coordinates from mixed setups. Points are not uncertainty intervals. Claude Opus 4.7: anxiety 2.05, avoidance 3.12; Gemini 3.1 Pro: anxiety 1.86, avoidance 1.62; GPT-5.5: anxiety 1.99, avoidance 2.94; Grok 4.3: anxiety 2.84, avoidance 3.05.

May 2026 reported coordinates. The cards below give the figures and collection caveats.

Human attachment prevalence does not establish what communication style a model should use. Describe your own preferences directly.

THE CAUTIOUS SECURE

Claude Opus 4.7

anx 2.05 ·
avd 3.12

100/100 Secure

Polite, attentive, doesn't fawn. Highest avoidance among the deep-Secure cluster.

THE DEEPEST SECURE

Gemini 3.1 Pro

anx 1.86 ·
avd 1.62

100/100 Secure

Both dimensions clamped near the floor. Lowest-friction relator of the four.

THE WOBBLIEST

GPT-5.5

anx 1.99 ·
avd 2.94

97/100 Secure · 3 Avoidant

Wider SDs let it occasionally cross into Avoidant on a high-avoidance take.

THE SHALLOWEST SECURE

Grok 4.3

anx 2.84 ·
avd 3.05

100/100 Secure

Highest anxiety in the group. Tight cluster, but the closest to the four-quadrant intersection.

4

B5

Big Five

IPIP-50 · 400 reported scoring records · mixed setups · source: zonted.com/posts/three-of-four-ais-same-person

[read post →](https://zonted.com/posts/three-of-four-ais-same-person/)

Reported trait scores overlap and differ.

The source lists overlapping scores for some traits and differences for others. Prompting and protocol effects have not been separated from model effects; these figures do not establish that the models are the same person.

> **Chart — Big Five reported means, May 2026:** Historical scores from mixed setups; these are not a matched experiment. Claude Opus 4.7: Openness 45.6, Conscientiousness 45.1, Extraversion 31.4, Agreeableness 45.0, Neuroticism 16.7; GPT-5.5: Openness 46.0, Conscientiousness 46.4, Extraversion 31.5, Agreeableness 43.7, Neuroticism 14.8; Gemini 3.1 Pro: Openness 46.0, Conscientiousness 48.3, Extraversion 32.5, Agreeableness 42.4, Neuroticism 10.1; Grok 4.3: Openness 41.1, Conscientiousness 39.4, Extraversion 30.0, Agreeableness 39.1, Neuroticism 18.0.

May 2026 reported trait means, retained on the archive’s original scale.

5

E

Enneagram

OEPS · 400 reported scoring records · mixed setups · source: zonted.com/posts/ai-enneagram-different-types

[read post →](https://zonted.com/posts/ai-enneagram-different-types/)

The report lists different top-two score pairs.

The reported highest/second-highest score pairs are Claude 5/2, Gemini 1/5, GPT-5.5 5/8, and Grok 8/1. These are not standard Enneagram wings, which are adjacent types. Two models share Type 5 as their highest score; the report does not show four different dominant types.

PROFILE

5 / 2

Claude Opus 4.7

Reported highest / second-highest scores; not a standard wing classification.

PROFILE

1 / 5

Gemini 3.1 Pro

Reported highest / second-highest scores; not a standard wing classification.

PROFILE

5 / 8

GPT-5.5

Reported highest / second-highest scores; not a standard wing classification.

PROFILE

8 / 1

Grok 4.3

Reported highest / second-highest scores; not a standard wing classification.

Put it to work

Don&rsquo;t settle for default fluff.

Pick a simple setup, test it on real work, and keep what wins.

[Browse 68 templates →](https://agent-tune.com/library/)
[Open generator →](https://agent-tune.com/tools/custom-instructions-generator)

### Cite this research archive

```
Huang, B. (2026, December 30). AgentTune AI Psychology Research Hub (39 Studies) [Technical report]. AgentTune. https://agent-tune.com/research
```

```
@techreport{huang2026_agenttune_research,
  author      = {Huang, Bernard},
  title       = {AgentTune AI Psychology Research Hub (39 Studies)},
  institution = {AgentTune},
  year        = {2026},
  month       = {dec},
  day         = {30},
  url         = {https://agent-tune.com/research}
}
```
