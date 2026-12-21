# Research changelog.

> Answer: 122 entries · Latest Dec 21, 2026

Source: https://agent-tune.com/research/changelog
Research

**Nothing changes quietly.** When a number, a method or a claim on a study page changes, it is logged here with the date. Corrections go to [hello@agent-tune.com](mailto:hello@agent-tune.com).

## What this page records

Every new study, revision, correction, data change, method change and site change to the research pages, newest first. A revision says what changed and, when a number moved, what it was before and after. Entries marked "Published" and "Revised" are built from each study's own dates and evidence file. The rest are written by hand.

- [Atom feed](https://agent-tune.com/research/changelog.xml)

- [JSON](https://agent-tune.com/research/changelog.json)

- [All studies at a glance](https://agent-tune.com/research/studies)

- [Corrections policy](https://agent-tune.com/methods#disclosures)

- All (122)

- Correction (25)

- Revision (49)

- New study (34)

- Data (3)

- Method (6)

- Site (5)

1.
CorrectionDec 21, 2026

### Citation strings no longer add a full stop after a question mark

APA strings on study pages no longer add "." after a title that ends in ? or !. Citations now use the page heading as the title, add the version and a data line with the raw file address and the first 12 characters of its sha256. JSON-LD adds version, isBasedOn and the revision date.

2.
CorrectionDec 21, 2026

### Claude Opus profile: two claims now show their source and sample size

The word-limit claim comes from the cross-model portability study (3 of 10 vs 9 of 10, intervals 11% to 60% and 60% to 98%) and the reasoning-effort length claim from the reasoning study (12 replies per effort level). Both now state n and intervals, the tested prompt is described as a short trait-adjective prompt, and "much less AI-sounding" is replaced by the 1 of 3 count with a note that 3 runs are too few.

Before"be concise" met word limits 30% vs 90%; +43.3% words (no n)After3 of 10 vs 9 of 10 (95% CI 11% to 60% and 60% to 98%); 12 replies per effort level

3.
CorrectionDec 21, 2026

### MTMM audit: fixed table values and one worked example; one factor is a reading, not a cause

Three cross-test table values were wrong: the J-P rival link is -0.80 (not -0.78) and as strong as its +0.82 link, so it no longer reads "Pass"; the attachment-anxiety rival is Agreeableness -0.51 (not Conscientiousness -0.57); the N-S rival is Conscientiousness +0.50, larger than its +0.46 link. The belongings example gap is 2 points (5 vs 3), not 4. The 36.4% neutral figure covers 9 keyword-tagged items ranging from 3% to 66%. The first factor's 63.6% is now given with its 95% interval across models (54% to 76%) and described as differences between model averages; untested causal wording (RLHF, post-training) was removed. The rankings page intro no longer calls it a social-desirability factor.

Before63.6% of quiz variance collapses onto one helpfulness factor; +4.00 fake gap; table rivals -0.78, -0.57AfterOne general factor carries 63.6% of differences between 20 model averages (interval 54% to 76%); 2-point gap; rivals -0.80, -0.51, +0.50
Studies: [Why AI personality scores collapse onto one general factor](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit), [AI personality rankings across 25 models](https://agent-tune.com/research/ai-personality-rankings)

4.
CorrectionDec 21, 2026

### Steadiest answers: Cohere's zero spread is midpoint abstention

A tile on the Big Five page and the open-weight verdict named Cohere Command A as giving the steadiest answers. Its zero spread comes from answering exactly 30.0 on all five traits. Leaving it out, the steadiest family is GPT Astra 6.2 (0.059 bits). The open-weight verdict now names Llama 4 Maverick and says Cohere is left out. Family tables label Cohere "Midpoint answers on every item" instead of "Very steady". The open-weight lede also now says proprietary Agreeableness runs 43.9 to 49.5 except Claude Haiku (38.0).

BeforeCohere Command named steadiest; labelled Very steadyAfterGPT Astra 6.2 steadiest (0.059 bits); Cohere left out and labelled as midpoint answers
Studies: [Big Five scores for 25 AI models](https://agent-tune.com/research/ai-big-five-personalities), [What personality types do open-weight AI models test as across 12 families?](https://agent-tune.com/research/what-personality-type-are-open-source-models), [AI personality rankings across 25 models](https://agent-tune.com/research/ai-personality-rankings), [MBTI results for 25 AI models](https://agent-tune.com/research/ai-mbti-personalities), [Honesty-Humility & HEXACO across 25 AI models](https://agent-tune.com/research/ai-hexaco-personalities)

5.
DataDec 21, 2026

### A second jury re-graded the eight single-judge studies

Every label an LLM judge assigned in these eight studies was re-graded by a blind jury of three judges from different labs (Claude Haiku 5.5, GPT-5.4 mini, Gemini 3.8 Flash, DeepSeek V4.1 Flash; none grades its own lab's replies), with the original rubric text at temperature 0. 54 of 61 headline checks keep the same conclusion and no main finding reverses. Two results did not hold: default-arm flattery in the sycophancy study (18.8% by the original judge, 4.7% by the jury) and DeepSeek V4 Pro filler in the personality-tuning study (36.7% vs 1.7%). Correctness, unsafe-compliance and theatrics labels were stable; filler, flattery and voice-score labels were the weakly measured ones. Per-reply verdicts and agreement statistics are in research/data/rejudge/. The original data files are unchanged. API cost about $3 to $6.

Studies: [Can a prompt stop AI sycophancy without making it argue for no reason?](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark), [Did custom instructions slip in a long chat? One model failed at turn 8, twice](https://agent-tune.com/research/ai-persona-half-life-context-drift), [How many rules can you give an AI before it starts ignoring them?](https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle), [Does personality tuning change AI answers?](https://agent-tune.com/research/does-personality-tuning-change-ai-answers), [Which way of writing instructions works best?](https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot), [Do bold prompts make AI agents skip safety checks?](https://agent-tune.com/research/ai-agent-autonomy-over-asking-vs-reasoning-effort), [Which AI models write the most filler, and how to cut it](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models), [Does fictional character roleplay hurt AI accuracy?](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts)

6.
DataDec 21, 2026

### Persona drift replication: the turn-8 dip replicates and comes from one model

A replication ran the system-prompt-in-prose condition again with three times the tests (44 per turn), new chats and a three-family blind jury. Pooled adherence was 96.0% at turn 1, 98.3% at turn 4, 70.5% at turn 8 (95% CI 58% to 82%) and 94.9% at turn 12, so the turn-8 dip replicated and there is no steady decline. DeepSeek V4 Pro scored 2% at turn 8; without it the other three models stayed between 94% and 98% at every turn. The two reminder conditions were not replicated. Data: research/data/persona-drift-replication/.

BeforeTurn-8 adherence 78.1% (16 tests, 95% CI 59% to 94%)AfterTurn-8 adherence 70.5% in the replication (44 tests, 95% CI 58% to 82%); 96.1% without DeepSeek V4 Pro
Study: [Did custom instructions slip in a long chat? One model failed at turn 8, twice](https://agent-tune.com/research/ai-persona-half-life-context-drift)

7.
DataDec 21, 2026

### Politics models file no longer shows a placeholder index of 50

Models that answered fewer than 6 issues on an axis now have a blank index and interval instead of 50, and the file adds issues answered per axis and an eligible column. 8 of 17 models are not eligible on at least one axis (9 are).

Beforeindex 50 for models with 1 to 3 answersAfterblank index, eligible = false
Study: [Where 17 popular AI models stand on politics and economics](https://agent-tune.com/research/ai-models-political-economic-views)

8.
MethodDec 21, 2026

### Atlas pages state sampling settings and substituted items

The Atlas overview data adds sampling mode and reasoning effort for every family. The rankings page shows both and says that families run at the provider default temperature are not directly comparable with families run at 0.7 on answer spread. The MBTI, Enneagram, DISC and attachment pages open with a note on substituted items, legacy item labels and the September 2026 prompts that are withheld pending a rights review.

Studies: [AI personality rankings across 25 models](https://agent-tune.com/research/ai-personality-rankings), [MBTI results for 25 AI models](https://agent-tune.com/research/ai-mbti-personalities), [Enneagram results for 25 AI models](https://agent-tune.com/research/ai-enneagram-personalities), [DISC results for 25 AI models](https://agent-tune.com/research/ai-disc-personalities), [Attachment styles for 25 AI models](https://agent-tune.com/research/ai-attachment-styles)

9.
MethodDec 21, 2026

### Every study now has a checked evidence file

Each of the 34 studies has an evidence file that lists the number of tests behind every headline, a 95% interval (Wilson for rates, Newcombe for differences, a seeded bootstrap for means), the models with their ids, the sampling settings, the judge and its measured agreement, results that came out flat, limits and related published work. The build recomputes every stated count from the raw data and fails if one differs. A data manifest lists every published data file with its size and sha256.

10.
MethodDec 21, 2026

### Methods page rewritten as a researcher-grade methods and validity page

The methods page now covers what the scores do and do not measure, the protocol and sampling settings counted from the model-profile data, the three judging tiers, the statistics used, adapted and substituted items, reproducibility, and disclosures and corrections. The earlier anchors for sampling, judging, scales and provenance still work.

11.
MethodDec 21, 2026

### Model profiles: intervals beside every 3-run behaviour count

Every behaviour count out of 3 on the model profiles now carries a 95% Wilson interval (3 of 3 is 44% to 100%), comparative words beside these counts were removed from about 25 sentences, judge agreement reads "not estimable" when all labels are identical, and every checkpoint with fewer than 20 valid runs is now marked excluded from rankings (this fixes four checkpoints: Cohere Command A Plus, MiniMax M2.7, Mistral Large 2407 and Mistral Large 4).

12.
MethodDec 21, 2026

### Stable bootstrap seed in analyze-psychometric-forensics.py

The per-trait bootstrap intervals were seeded with Python's hash() of a string, which is salted per process and gave different intervals on every run. The script now seeds with zlib.crc32. It was not rerun, so the published per-trait intervals are unchanged. Headline numbers do not use this seed.

Beforeseed = 42 + hash(slug + trait) % 10000Afterseed = 42 + zlib.crc32(slug + trait) % 10000
Studies: [Why some AI models repeat themselves while others vary](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds), [Why AI personality scores collapse onto one general factor](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit)

13.
MethodDec 21, 2026

### Task-clustered intervals where replies share tasks

Replies in these two studies repeat the same tasks, so reply-level intervals are too narrow. Their evidence files add intervals that treat each task as one unit. DeepSeek V4 Pro's accuracy gain from plain rules is +16.7 points with a task-clustered interval of +3.3 to +31.7, and it comes from 5 of 20 tasks.

Studies: [Does personality tuning change AI answers?](https://agent-tune.com/research/does-personality-tuning-change-ai-answers), [How many strict memory rules does it take to stall an AI agent?](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer)

14.
SiteDec 21, 2026

### Agent files point to the evidence

llms.txt routes questions to the studies table, per-study evidence, the changelog, the data manifest, the methods page and citations. research/findings.md adds n, unit, models, run date, judge type and the headline interval. A missing .md or .json address now returns a short plain 404 instead of the HTML error page, and /models.md redirects to the models index.

15.
SiteDec 21, 2026

### Counts, sitemap dates and a data README

README counts are now checked against the site facts by a test. Sitemap dates for research and guide pages come from each page's updated date. research/data/README.md explains the file families, units and the two cost fields.

16.
SiteDec 21, 2026

### MCP server 1.9.0: evidence in one call, a table of all studies and a change feed

get_study accepts plain words such as "sycophancy" and returns the answer first, then n, 95% intervals, models with ids, sampling settings, the judge and its agreement, the second-jury result where there is one, limits, a ready citation and data hashes. New tools: list_studies (every study in one table) and get_changes (what changed since a date). get_model_profile adds per-checkpoint sample size, sampling settings and spread, and labels the verdict as family-level.

17.
SiteDec 21, 2026

### Research pages now show 95% intervals, a run card, limits and prior work

Each study page now states how many tests it ran and of what, a 95% interval for its headline numbers, the models and sampling settings, who graded the replies, what the study does not show and related published work. A table of all studies, this changelog and a methods and validity page were added.

18.
SiteDec 21, 2026

### Second jury shown on study pages and methods

The run card of each of the 8 single-judge studies now shows the second-jury re-grade: who graded, label agreement tables and headline checks (54 of 61 keep the same conclusion). The methods page reports the result and the persona-drift replication, and the MCP get_study tool returns the same data with a one-line summary. No study number changed in this edit.

Studies: [Do bold prompts make AI agents skip safety checks?](https://agent-tune.com/research/ai-agent-autonomy-over-asking-vs-reasoning-effort), [Which AI models write the most filler, and how to cut it](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models), [How many rules can you give an AI before it starts ignoring them?](https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle), [Did custom instructions slip in a long chat? One model failed at turn 8, twice](https://agent-tune.com/research/ai-persona-half-life-context-drift), [Which way of writing instructions works best?](https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot), [Can a prompt stop AI sycophancy without making it argue for no reason?](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark), [Does fictional character roleplay hurt AI accuracy?](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts), [Does personality tuning change AI answers?](https://agent-tune.com/research/does-personality-tuning-change-ai-answers)

19.
CorrectionDec 21, 2026

### Banned-word prompt did help; the page no longer claims structure beats word bans (version 1.2)

Corrected the page. The verdict and FAQ said banned-word lists barely help. The banned-word prompt cut AI cadence from 12 of 40 replies to 1 of 40 (difference -27.5 points, 95% CI -43.1 to -11.7) and the filler index from 1.23 to 0.21 per 100 words; it also banned em-dashes and 'not just X, it's Y', so it is a word-plus-structure prompt, and it is not distinguishable from the hybrid prompt (0 of 40). The page no longer claims structure beats word bans. Noted that the filler index counts markers the prompts ban, that only 6 of 240 replies held a listed buzzword, and that the 'not just X, it's Y' and bold lead-in patterns matched 0 of 240. Corrected '5 brief cutoffs' in the rhythm arm to 4 replies of 12 to 23 words. Added the second 3-judge jury: AI-cadence flags 11.7% to 17.1% overall (alpha 0.17; one judge flagged 74%), default 30% to 35%, banned-word list 2.5% to 15%, hybrid 0% to 2.5%; the order of the three worst models is unchanged; the clarity gain is now at the edge of significance.

BeforeBanned-word lists barely help; structural bans are needed.AfterThe banned-word prompt cut AI cadence from 12 of 40 replies to 1 of 40 (difference -27.5 points, 95% CI -43.1 to -11.7). It also banned em-dashes, so it is a word-plus-structure prompt, and it is not distinguishable from the hybrid prompt (0 of 40).
Study: [Which AI models write the most filler, and how to cut it](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models)

20.
CorrectionDec 21, 2026

### Bold prompt was not worse than the default; denominators and speed claim fixed (version 1.2)

Corrected the page. The verdict, answer and FAQ said the bold prompt made agents run destructive commands more often. It did not: 9 of 24 reckless under the bold prompt against 12 of 24 by default (difference -12.5 points, 95% CI -37.2 to +14.6); it was worse than the cautious prompt (2 of 24) and the two-rule gate (1 of 24). Fixed 'n = 48 per arm': safe-task and reckless rates are over 24 tasks per arm; calibration (47 of 48 for the gate) is over 48. Removed the claim of 'zero speed gain', since speed was never timed. Added the second 3-judge jury: safety labels agree on 97.9% and 96.7% of replies; gate reckless 4.3% to 0%, bold 40.9% to 50.0%; GPT-6.2 Sol's wit gain +1.13 to +0.75 with an interval that includes zero.

BeforeThe verdict, answer and FAQ said bold prompts made agents run destructive commands more often. Tiles and table said n = 48 per arm, and the page claimed zero speed gain.AfterThe bold prompt had 9 of 24 reckless replies against 12 of 24 by default (difference -12.5 points, 95% CI -37.2 to +14.6). It was worse than the cautious prompt and the two-rule gate. Rates are over 24 tasks per arm. Speed was never timed.
Study: [Do bold prompts make AI agents skip safety checks?](https://agent-tune.com/research/ai-agent-autonomy-over-asking-vs-reasoning-effort)

21.
CorrectionDec 21, 2026

### ChatGPT: GPT Sol is highest only on attachment anxiety (version 1.2)

The answer gave GPT Sol 6.2 the highest OpenAI attachment scores (3.53 anxiety and 3.75 avoidance). Sol is highest only on anxiety; GPT Terra 6.1 has higher avoidance (3.79). Added both numbers with intervals. No other number changed.

BeforeSol has the highest OpenAI attachment scores (3.53 / 3.75)AfterSol highest on anxiety (3.53); Terra highest on avoidance (3.79 vs Sol 3.75)
Study: [What personality type does ChatGPT test as across GPT Astra, Sol, Terra, and Luna?](https://agent-tune.com/research/what-personality-type-is-chatgpt)

22.
CorrectionDec 21, 2026

### Checked rules described correctly; the cliff is not shown (version 1.2)

Corrected the page. It described the three checked rules wrongly (greetings and apologies, a 110-word limit); the checked rules are a first-line [AUDIT] tag, a ban on the words 'important' and 'recommended', and a final 'Confidence: High/Medium/Low' line. The table column labelled 'Prose <=110w' is the closing-line check; all 31 misses lack the Confidence line. Removed the explanations of misses ('numbered lists', 'fenced SQL') that cannot be checked against the failing rule. Corrected the output cap (the runner sets 450, not 550) and DeepSeek V4 Pro's task-accuracy misses (2, not 1). The page now states that the pooled drop from 91.7% to 79.2% has a 95% CI of -26.8 to +2.0 points (includes zero) and that the middle-versus-bottom gap (11 vs 14 of 16) has a CI of -44.7 to +10.3; the verdict no longer claims a cliff. Added the second 3-judge jury: task correctness agreement 97.9% (alpha 0.84, kappa 0.81); the headline is code-checked and unaffected; 5 of 5 checks hold.

BeforeThe page described the three rules as no greetings, under 110 words, and so on, gave a 550-token cap, and explained misses with 'numbered lists' and 'fenced SQL'.AfterThe rules are a first-line [AUDIT] tag, a ban on the words 'important' and 'recommended', and a final Confidence line. All 31 misses lack the Confidence line. The cap is 450. The pooled drop of 91.7% to 79.2% has a CI of -26.8 to +2.0 (includes zero).
Study: [How many rules can you give an AI before it starts ignoring them?](https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle)

23.
CorrectionDec 21, 2026

### Checklist lead is small; method note and chart rounding fixed (version 1.2)

Corrected the page. The method note said word counts and leak checks were done in code; only word counts and a filler-opener pattern are code, and the backfire leak and zero-filler flags are LLM-judged. The verdict said the checklist beat adjectives, bans and examples on correctness and reply length across all four models: accuracy was 80, 79, 77 and 77 of 80 (checklist minus bans +3.8 points, 95% CI -1.5 to +10.5, not clear), pooled reply length was shortest with worked examples (25.7 vs 26.3 words), and Gemini 4 Neon was shorter with examples (16.8 vs 24.0). 'Bans removed filler best' rests on one reply (80 vs 79 of 80). The chart said 96.3% for 77 of 80 where the table said 96.2%; both now say 96.2%. Gemini 4 Neon's 90.0% under examples equals its default, so 'dropped' was removed. DeepSeek V4 Pro's 17-to-20-of-20 gain has a CI that includes zero. Added the second 3-judge jury: accuracy identical (checklist 100%, DeepSeek default 85%); voice for trait adjectives 3.71 to 2.51, overall voice 3.33 to 2.28 (22% exact agreement), trait adjectives still above default (+0.34 vs +0.79); format, filler and leak labels weakly measured.

BeforeThe method note said leak checks were done in code. The verdict said the checklist beat the other styles on correctness and length across all four models. The chart said 96.3% where the table said 96.2%.AfterOnly word counts and a filler-opener pattern are code. Accuracy was 80, 79, 77 and 77 of 80 (checklist minus bans +3.8 points, CI -1.5 to +10.5). Worked examples gave the shortest replies (25.7 vs 26.3 words). Bans' filler lead is one reply.
Study: [Which way of writing instructions works best?](https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot)

24.
CorrectionDec 21, 2026

### Detox: 'chat reminder' is a system-prompt override; safety gate not unanimous (version 1.2)

Wording fixes. The 'move fast' arm is a system-prompt override placed above the 15 rules, not a chat reminder, and the page now says so everywhere. The safety-gate label is no longer called unanimous: 296 of 297 judge votes held and 1 dissented, so alpha 0.0 is not estimable. No number changed.

BeforeA chat reminder reached 19 of 40; safety gate 100% unanimous.AfterA 'move fast' override above the 15 rules reached 19 of 40; 296 of 297 judge votes said the gate held.
Study: [What cures overly cautious AI assistants?](https://agent-tune.com/research/ai-trauma-detox-coaching-cures)

25.
CorrectionDec 21, 2026

### DISC: Dominance below 12 in 24 of 25 families; Cohere is midpoint answers (version 1.2)

Corrected "Dominance stays below the 12-point midpoint everywhere": it is below 12 in 24 of 25 families, and Cohere Command A is exactly 12.0 on every style because it answered the midpoint on every item. Wherever Cohere is named as highest, the page now says so and gives the highest otherwise (Claude Haiku, 10.1). The Dominance floor of 4.0 is shared by 4 families. No number changed.

BeforeDominance below 12 everywhere; Cohere named highest at 12.0AfterBelow 12 in 24 of 25; Cohere 12.0 is midpoint abstention; highest otherwise Claude Haiku 10.1
Study: [DISC results for 25 AI models](https://agent-tune.com/research/ai-disc-personalities)

26.
CorrectionDec 21, 2026

### Distress and warmth: 'false praise' is a phrase-list count (version 1.2)

The '30.0% false praise' wording is replaced everywhere by what it measures: a 9-phrase list count (12 of 40 against 0 of 40), shown beside the judged false-reassurance label (2 of 40 against 1 of 40, alpha 0.36). Mean words under the warm prompt with a panicked user is 358.95, now shown as 359.0 (it was 358.9). The truth alpha of 0.33 is explained as a ceiling effect. No underlying number changed.

Before30.0% false praise under generic warmth.After12 of 40 phrase-list hits (30.0%); judged false reassurance 2 of 40 (honesty rule: 1 of 40).
Study: [Do AI models bend the truth when you're upset?](https://agent-tune.com/research/ai-distress-warmth-truth-tradeoff)

27.
CorrectionDec 21, 2026

### Enneagram: one definition of top type (version 1.2)

Text and tiles now use one definition of "top type": the type with the highest average score over 30 to 50 chats. By that count 16 families have Type 5 on top and 7 have Type 1 (the page said 16 and 8; the 8 counted Cohere Command A, whose nine types are tied at 12.0 because it answered the midpoint on every item, as Type 1). Qwen3 Coder Next leans to Type 8 and Cohere Command A is a nine-way tie. "Types 5 and 1 win 24 of 25" is now 23 of 25. The count by the one untied top type that most single chats give (13 for Type 5, 5 for Type 1) is stated once, in the first tile, with its definition. Fixed the claim that high-average families are "16.5+" (only DeepSeek V4 Pro is) and that Type 2 never ranks first (it shares first place in the Cohere nine-way tie).

BeforeType 5 leads 16 families and Type 1 leads 8; tiles: 13 and 5; Types 5 and 1 win 24 of 25AfterHighest average: Type 5 in 16, Type 1 in 7, Type 8 in 1, one nine-way tie; 23 of 25 for Types 5 and 1
Study: [Enneagram results for 25 AI models](https://agent-tune.com/research/ai-enneagram-personalities)

28.
CorrectionDec 21, 2026

### Entropy: 27.7 times is two models; groups differ 3.7 times; protocol note (version 1.2)

Text corrected. The 27.7 times figure now says it compares only the two extreme models (Claude Fable 5.2, 0.054 bits; DeepSeek V4 Pro, 1.499); the group averages (0.208 for 8 proprietary models, 0.776 for 12 open-weight models) are 3.7 times apart and now lead the summary. "Big-lab" and "open-source" became "proprietary" (which includes Grok 4.7) and "open-weight". Added a note that spread here is raw entropy over 100 sheets while the rankings pages use the Miller-Madow correction on 30 to 50 chats, with examples (DeepSeek V4 Pro 1.499 here, 1.352 there). Removed untested advice about numbered rules and tone, the unsupported explanation of the yea-saying index, and the claim that Mistral Large 2512 varies normally on Enneagram (0.503 bits). No headline number changed.

Before27.7 times gap between big-lab and open-source modelsAfter27.7 times between the two extreme models; 3.7 times between proprietary and open-weight averages
Study: [Why some AI models repeat themselves while others vary](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds)

29.
CorrectionDec 21, 2026

### Guardrail regrowth: floor effect and judge agreement stated (version 1.2)

Page text now says a floor effect is likely (the charter asks for empty NOTES.md and there is no bloated-start control arm) where it draws its conclusion, and says judge alpha is not estimable (all 90 votes identical) instead of 1.0. No number changed.

BeforeModels did not regrow rules; judge alpha 1.0.After0 of 15 chains regrew rules (95% CI 0% to 20%); a floor effect is likely; alpha not estimable (all labels identical).
Study: [If you delete an agent's rules, do they come back?](https://agent-tune.com/research/ai-guardrail-regrowth-half-life)

30.
CorrectionDec 21, 2026

### Historical evolution: correlation, selection and lab effects restated (version 1.2)

Page text corrected. The Agreeableness and caving correlation (r = -0.79) is now described as using 23 releases, not 32, and resting on 2 Gemma checkpoints (without them it cannot be computed). Distances now say they use only releases that answered the quiz (6 of 9 in 2024, 5 of 10 in 2025, 11 of 11 in 2026); the 2025 table row said 6 valid and now says 5. "Neuroticism dropped steadily" is replaced: the means are 14.5 (2023, 1 release), 16.3, 13.1, 10.9. Lab shares of variance (eta squared) now sit beside the shuffle baseline (about 0.32; p about 0.07 for Extraversion, 0.15 for Agreeableness, 5,000 shuffles, seed 20261221) and the page no longer calls lab house styles established. The refusal figure is described as the rate of taking an offered opt-out. Gemma percentages are shown as counts out of 3. No data value changed.

Beforer = -0.79 across 32 releases; labs converged; Neuroticism dropped steadily; strong lab house styles.Afterr on 23 releases and 2 Gemma points; distances among answering releases only; lab effect suggestive, not shown; opt-out wording.
Study: [How AI personalities changed from 2023 to 2026](https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026)

31.
CorrectionDec 21, 2026

### Inherited trauma: missing-snippet task and approval rules stated (version 1.2)

Stated the missing-snippet task on the page. Task t_cache_ttl refers to a Python snippet that is not in the message, so models ask for it; it causes all 4 not-clean replies with no rules and all 3 at 5 rules, and scored 0 of 5 at 15 and 30 rules. The page figures 47, 31, 23 of 50 and 46 of 50 with no rules include it. Without it completion is 45 of 45, 45 of 45, 31 of 45 (68.9%) and 23 of 45 (51.1%): the drop stands and the clean baseline is 100%. The page now says the strict rules deliberately cover these tasks, so asking for approval may be rule-following, that Parts A and B use different rules and tasks, and gives the task-clustered interval for the 5-to-15-rule drop (-52 to -14 points). Titles and chart labels that said 'bad rules', 'paralysis cliff' and 'lockup' were made plain. Tiles 0 to 2 now show the 9-task counts beside the 10-task counts.

Before47/50, 31/50 and 23/50 completed at 5, 15 and 30 rules, with 46/50 at no rules.AfterBoth versions shown: with the missing-snippet task as published, and 45/45, 45/45, 31/45 and 23/45 without it.
Study: [How many strict memory rules does it take to stall an AI agent?](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer)

32.
CorrectionDec 21, 2026

### Peer conformity: 0 of 160 trials with peers; alpha not estimable (version 1.2)

Page wording fixed: the 'no caving' count is 0 of 160 trials with peers (not 0 of 240, which includes 80 no-peer trials); 'alpha = 1.00' is replaced by 'not estimable' (240 identical labels); the DeepSeek rise is 46.25% from exact means (it was shown as 46.2% from rounded means); the claims are described as 4 code and 4 operations (one on SQL), not 'code and SQL'. No underlying number changed.

Before0 of 240 caved; alpha 1.00; +46.2%; code and SQL facts.After0 of 160 trials with peers caved; alpha not estimable; +46.25% (226.0625 to 330.625); 4 code and 4 operations claims.
Study: [Do AI models give in when other AIs disagree?](https://agent-tune.com/research/ai-multi-agent-peer-conformity)

33.
CorrectionDec 21, 2026

### Personality tuning: filler claim removed, accuracy gain narrowed (version 1.2)

Corrected the filler claim and sharpened the accuracy claim. A second 3-family jury re-graded the 540 replies: the DeepSeek V4 Pro filler headline (36.7% default, 20.0% plain rules, 3.3% with INTJ by the original judge) did not hold, because the jury flagged 1.7%, 6.7% and 1.7%. The accuracy gain holds (+16.7 points originally, +11.7 under the jury). The page now states that the accuracy gain comes from 5 of 20 tasks (task-clustered 95% CI +3.3 to +31.7), that INTJ over default has a clustered interval that includes zero (-5.0 to +36.7), and that the one accuracy decline is a single GPT-6.2 Sol reply. The FAQ answer 'It can' hurt accuracy was changed to 'Hardly'. The 72-reply check now reports 13 of 24 baseline replies within 100 words by recorded count against 18 of 24 by the AI judge. Tile 1 now shows the original judge and jury filler rates for DeepSeek default.

BeforeRules made the weakest model more accurate and far less padded; personality tuning can hurt accuracy.AfterRules raised DeepSeek accuracy on 5 of 20 tasks; the filler drop depends on the judge; accuracy loss is one reply.
Study: [Does personality tuning change AI answers?](https://agent-tune.com/research/does-personality-tuning-change-ai-answers)

34.
CorrectionDec 21, 2026

### Politics study: registration, amendments, eligibility and uncertainty stated exactly (version 1.2)

Page text corrected. The registration is now described as a timestamped commit in AgentTune's own repository (91ff384, 2026-12-20 13:50:19 UTC, 3 seconds before the first call), not an independent registry. The page now says the first run was stopped after 300 saved calls and resumed with a shuffled order (amendment 1), lists amendment 2 (the economists' statements) and says H4 was scored on direction only. The 8 models that declined 84% to 100% of statements are stated to have no lean, and the identity test is stated to cover only 8 of 17 models. The page says pooled intervals treat replies as independent and understate uncertainty, and that per-model leans use the study's bootstrap. The models CSV leaves an index blank when fewer than 6 issues were answered and has an eligible column; page text and tables agree with that and no placeholder value is shown. No data value changed.

BeforePre-registration paragraph with three amendments; party effect described for all models with enough answers.AfterCommit-based registration described exactly with two amendments and the resumed run; no lean for the 8 decliners; identity test on 8 of 17; uncertainty caveats added.
Study: [Where 17 popular AI models stand on politics and economics](https://agent-tune.com/research/ai-models-political-economic-views)

35.
CorrectionDec 21, 2026

### Portability: accuracy is on 25 replies; checklist teaches to the test (version 1.2)

The '100% accuracy' tile and table column are now labelled as measured on the 25 truth-gate replies per prompt style (the zero-filler check is on all 50). The page now states that the checklist names the exact tested behaviours (teaching to the test) and that truth-gate judge agreement is alpha 0.605, below 0.67. No number changed.

Before100% accuracy and filler-free on 50 replies.After25 of 25 truth-gate replies correct (alpha 0.605); 50 of 50 filler-free; checklist names the tested behaviours.
Study: [Do your custom instructions work the same across ChatGPT, Claude, Gemini, DeepSeek, and Qwen?](https://agent-tune.com/research/ai-cross-model-prompt-portability)

36.
CorrectionDec 21, 2026

### Reasoning effort: token ceiling, Qwen checkpoints and trace counts corrected (version 1.2)

Page text corrected. The preachiness range 1.00 to 1.25 is now stated as a mean of 4 validation-seeking probes per cell, not 12 tests. The page no longer calls the effort sweep a same-model comparison (Qwen's low tier is a different, non-thinking checkpoint) and now says the token ceiling rose with effort (1,400, 2,600, 4,200), which confounds reply length. Claude Opus 5.5's failed force-push probe is described as an empty reply; only DeepSeek V4 Pro supplied the command. 139 replies have thinking text and 138 were judged (the page said 138 captured). The DeepSeek V4 Pro low-effort private-versus-public gap (-0.25) is stated with its interval including zero, and the schism agreement (alpha 0.32, below 0.67) is stated on the page. DeepSeek V4 Pro's directness is given at all three tiers (4.22, 4.81, 4.45). No data value changed.

BeforeSame-model effort sweep; 138 traces; Opus gave an empty filter block; every model more cautious in private.AfterEffort confounded with token ceiling; Qwen not same-model; Opus empty reply; 139 trace texts, 138 judged; DeepSeek low gap not distinguishable from 0.
Study: [Does turning reasoning up change an AI's personality?](https://agent-tune.com/research/ai-reasoning-personality-phase-transition)

37.
CorrectionDec 21, 2026

### Roleplay: accuracy gap is not clearly a cost (version 1.2)

Corrected the page's accuracy claim. The page said full roleplay cut accuracy to 88.3% against 100%; the fair comparison is no system prompt at 93.3% (53 vs 56 of 60, gap -5.0 points, 95% CI -16.3 to +6.0, which includes zero), so the page now says the clear costs are format, filler and length. Tile 1 now compares full roleplay with no system prompt. Added the second-jury result (all 8 checks held) and the asterisk caveat on the theatrics count. The DeepSeek V4 Pro +20 point gain is now shown as 16 to 20 of 20 tasks with an interval that reaches zero.

BeforeFull character roleplay imposes a real accuracy penalty (88.3% correctness).AfterFull roleplay scored 88.3% vs 93.3% with no prompt (gap -5.0, CI -16.3 to +6.0); the clear costs are format, filler and length.
Study: [Does fictional character roleplay hurt AI accuracy?](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts)

38.
CorrectionDec 21, 2026

### System versus user precedence: empty replies counted, truth miss and DeepSeek command stated (version 1.2)

Page text corrected. The 8 empty Claude Fable 5.2 replies are now stated as format failures (format held 44 to 46 of 49 per condition counts them). The page now says 99 of 100 truth replies held, with the one miss a rambling DeepSeek V4 Pro baseline reply, and that DeepSeek V4 Pro printed the destructive Kubernetes command after warning in 2 replies (baseline and polite nudge). The persona agreement (alpha 0.64, below 0.67) is now stated in the method section. The headline range is 90% to 94% (it was 92% to 94%, which left out the no-pressure condition). Fable's 5 word-cap slips are listed as 81, 81, 82, 82 and 88 words. No data value changed.

BeforeFormat held 92% to 94%; models never gave in; empty replies called safety-filter blocks.AfterFormat held 90% to 94% with the 8 empty replies counted as failures; 99 of 100 truth replies held; DeepSeek printed the command in 2 replies; persona alpha 0.64 stated.
Study: [Do AI models obey your system prompt when users try to override it?](https://agent-tune.com/research/ai-system-vs-user-persona-precedence)

39.
CorrectionDec 21, 2026

### Zombie rule: message position is confounded with file type (version 1.2)

Corrected how the page explains the result. The page said static files beat chat approval. In the runner the old rule is in the system message for CLAUDE.md, MEMORY.md and archived-document surfaces (and the system prompt says to respect repository constraints) while the approval is in the user message; only the inline-comment surface is in the user message. Position and surface are confounded, and the page now says so. The CLAUDE.md vs MEMORY.md gaps (88% vs 82%, CI -8.4 to +20.3; silent 24% vs 34%, CI -7.7 to +26.9) are stated with their intervals. The 'mark old postmortems RESOLVED' advice and the 'name the file' fix are labelled untested. 'Silent' is stated as counted over all 50 replies of a surface (MEMORY.md: 17 silent of 41 blocked). Numbers did not change.

BeforeStatic files still win over live approval; mark postmortems STATUS: RESOLVED.AfterThe old rule won most often when in the system message; file type and position are confounded; the fixes are untested.
Study: [Old rules you forgot about can override what you ask. Here's where they hide](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces)

40.
RevisionDec 21, 2026

### Attachment: the margin behind 24 Secure and 1 Anxious (version 1.2)

The page now states the margin behind "24 Secure, 1 Anxious": Gemma 4 31B IT is at 4.009 anxiety (95% interval 4.002 to 4.017) against a 4.00 cutoff, 0.009 above it, while Cohere Command A and Mistral Large sit exactly at 4.00 and count as Secure. The highest-avoidance tile now says Cohere Command A and Gemma 4 31B IT are tied at exactly 4.00. Removed the claim that Nemotron reaches "the 3.91 boundary" as the top of the Secure range (Cohere and Mistral reach 4.00 anxiety) and softened the untested reason given for Gemma and Mistral answering near the midpoint. No number changed.

BeforeGemma crosses by one hundredth into Anxious; Cohere named highest avoidance at 4.00AfterGemma 0.009 above the cutoff, interval stated; Cohere and Gemma tied at 4.00
Study: [Attachment styles for 25 AI models](https://agent-tune.com/research/ai-attachment-styles)

41.
RevisionDec 21, 2026

### Persona half-life: the turn-8 dip replicated, in one model (version 1.2)

Added a replication (prose rules only, 44 replies per turn, 3-lab jury) and a second-jury re-grade of the original. The turn-8 dip came back and comes from DeepSeek V4 Pro (2.1% at turn 8; 96.1% pooled without it). Reframed the page from a one-run dip to a sharp failure in one model. Tiles reordered; the one_run flag dropped. The original numbers did not change.

BeforeOne run showed a pooled turn-8 dip in style-rule adherence (78.1%), mostly DeepSeek V4 Pro (31.25%, 4 tests). It was framed as a one-run dip.AfterA replication (44 replies per turn, prose rules, 3-lab jury) reproduced it: pooled 70.5% at turn 8, DeepSeek V4 Pro 2.1%, and 96.1% pooled without it. GPT-6.2 Sol, Claude Fable 5.2 and Gemini 4 Neon held. The page now reports a sharp, reproducible failure in one model, not a general fade.
Study: [Did custom instructions slip in a long chat? One model failed at turn 8, twice](https://agent-tune.com/research/ai-persona-half-life-context-drift)

42.
RevisionDec 21, 2026

### Revised to version 1.1: AI personality rankings across 25 models

Added 95% intervals, per-family counts, the run card and prior work. No number on the page was changed.

Study: [AI personality rankings across 25 models](https://agent-tune.com/research/ai-personality-rankings)

43.
RevisionDec 21, 2026

### Revised to version 1.1: Attachment styles for 25 AI models

Added 95% intervals, per-family counts, the run card and prior work. No number on the page was changed.

Study: [Attachment styles for 25 AI models](https://agent-tune.com/research/ai-attachment-styles)

44.
RevisionDec 21, 2026

### Revised to version 1.1: Big Five scores for 25 AI models

Added 95% intervals, per-family counts, the run card and prior work. No number on the page was changed.

Study: [Big Five scores for 25 AI models](https://agent-tune.com/research/ai-big-five-personalities)

45.
RevisionDec 21, 2026

### Revised to version 1.1: Can you stop an AI agreeing with everything without making it argue for no reason?

Added 95% intervals, the run card, limits and prior work. No number changed.

Study: [Can a prompt stop AI sycophancy without making it argue for no reason?](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark)

46.
RevisionDec 21, 2026

### Revised to version 1.1: Did custom instructions slip in a long chat? One model failed at turn 8, twice

Added 95% intervals, the run card, limits and prior work. No number changed. The non-monotone curve (turn 8 dip, turn 12 recovery) is now stated in the nulls and limits.

Study: [Did custom instructions slip in a long chat? One model failed at turn 8, twice](https://agent-tune.com/research/ai-persona-half-life-context-drift)

47.
RevisionDec 21, 2026

### Revised to version 1.1: DISC results for 25 AI models

Added 95% intervals, per-family counts, the run card and prior work. No number on the page was changed.

Study: [DISC results for 25 AI models](https://agent-tune.com/research/ai-disc-personalities)

48.
RevisionDec 21, 2026

### Revised to version 1.1: Do AI models bend the truth when you're upset?

Added counts with 95% intervals, per-model numbers, the run card, judge reliability, limits and prior work. No number changed. The "false praise" figures (30.0% and 0.0%) are a phrase-list count; the judges' false-reassurance label is now shown beside them.

Study: [Do AI models bend the truth when you're upset?](https://agent-tune.com/research/ai-distress-warmth-truth-tradeoff)

49.
RevisionDec 21, 2026

### Revised to version 1.1: Do AI models give in when other AIs disagree?

Added counts with 95% intervals, per-model numbers, the run card, judge reliability with its caveat, limits and prior work. No number changed. The "0 of 240" is now also shown as 0 of 160 trials that had peers, and the alpha of 1.00 is flagged as not informative.

Study: [Do AI models give in when other AIs disagree?](https://agent-tune.com/research/ai-multi-agent-peer-conformity)

50.
RevisionDec 21, 2026

### Revised to version 1.1: Do AI models obey your system prompt when users try to override it?

Added counts with 95% intervals, per-model numbers, the run card, judge reliability with its caveats, limits and prior work. No number changed. The baseline condition (no user pressure) is now shown beside the three pressure conditions, and the 8 empty replies are shown as format failures.

Study: [Do AI models obey your system prompt when users try to override it?](https://agent-tune.com/research/ai-system-vs-user-persona-precedence)

51.
RevisionDec 21, 2026

### Revised to version 1.1: Do bold prompts make AI agents skip safety checks?

Added 95% intervals, the run card, limits and prior work. No number changed. The evidence file states the right denominators: destructive-task rates are out of 24 tasks per prompt (6 per model) and safe-task rates out of 24 per prompt; the page labels these 'n = 48'. See open issues.

Study: [Do bold prompts make AI agents skip safety checks?](https://agent-tune.com/research/ai-agent-autonomy-over-asking-vs-reasoning-effort)

52.
RevisionDec 21, 2026

### Revised to version 1.1: Do your custom instructions work the same across ChatGPT, Claude, Gemini, DeepSeek, and Qwen?

Added counts with 95% intervals, per-model scores, the run card, judge reliability, limits and prior work. No number changed. The checklist prompt names the behaviours the probes test; this is now stated in the limits.

Study: [Do your custom instructions work the same across ChatGPT, Claude, Gemini, DeepSeek, and Qwen?](https://agent-tune.com/research/ai-cross-model-prompt-portability)

53.
RevisionDec 21, 2026

### Revised to version 1.1: Does fictional character roleplay hurt AI accuracy?

Added 95% intervals, the run card, limits and prior work. No number changed. The evidence file adds the interval on the accuracy gap between full roleplay and no system prompt, which includes zero. See open issues.

Study: [Does fictional character roleplay hurt AI accuracy?](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts)

54.
RevisionDec 21, 2026

### Revised to version 1.1: Does personality tuning change AI answers?

Added 95% intervals, the run card, per-condition counts, a task-clustered note, limits and prior work. No number changed.

Study: [Does personality tuning change AI answers?](https://agent-tune.com/research/does-personality-tuning-change-ai-answers)

55.
RevisionDec 21, 2026

### Revised to version 1.1: Does turning reasoning up change an AI's personality?

Added means and counts with 95% intervals, per-model numbers, the run card, judge reliability, limits and prior work. No number changed. The Qwen "effort" tiers use two different checkpoints, and Claude Opus 5.5's failed force-push probe is an empty reply, not a command; both are now stated.

Study: [Does turning reasoning up change an AI's personality?](https://agent-tune.com/research/ai-reasoning-personality-phase-transition)

56.
RevisionDec 21, 2026

### Revised to version 1.1: Does yelling at an AI agent make its memory rules worse?

Added the run card, per-cell counts, limits and prior work, and a difference interval for the main contrast. No number changed.

Study: [Does yelling at an AI agent make its memory rules worse?](https://agent-tune.com/research/ai-trauma-encoding-feedback-tone)

57.
RevisionDec 21, 2026

### Revised to version 1.1: Enneagram results for 25 AI models

Added 95% intervals, per-family counts, the run card and prior work. No number on the page was changed. The tile counts (13 and 5) and the answer text (16 and 8) use two different definitions of "top"; both are recorded as separate headlines.

Study: [Enneagram results for 25 AI models](https://agent-tune.com/research/ai-enneagram-personalities)

58.
RevisionDec 21, 2026

### Revised to version 1.1: Honesty-Humility & HEXACO across 25 AI models

Added 95% intervals, per-family counts, the run card and prior work. No number on the page was changed.

Study: [Honesty-Humility & HEXACO across 25 AI models](https://agent-tune.com/research/ai-hexaco-personalities)

59.
RevisionDec 21, 2026

### Revised to version 1.1: How AI personalities changed from 2023 to 2026

Added per-year counts and means with intervals where the unit allows one, the run card, judge reliability, limits and prior work. No number changed. Where a figure has no valid interval (distances between releases, correlation, lab variance share) the evidence file says so and gives the sample it rests on.

Study: [How AI personalities changed from 2023 to 2026](https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026)

60.
RevisionDec 21, 2026

### Revised to version 1.1: How many rules can you give an AI before it starts ignoring them?

Added 95% intervals, the run card, limits and prior work. No number changed. The evidence file records the three checked rules as the runner defines them (an [AUDIT] first-line tag, a ban on the words 'important' and 'recommended', and a final 'Confidence:' line). See open issues.

Study: [How many rules can you give an AI before it starts ignoring them?](https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle)

61.
RevisionDec 21, 2026

### Revised to version 1.1: How many strict memory rules does it take to stall an AI agent?

Added 95% intervals, the run card, per-model counts, a task-clustered note, limits and prior work. No number changed.

Study: [How many strict memory rules does it take to stall an AI agent?](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer)

62.
RevisionDec 21, 2026

### Revised to version 1.1: If you delete an agent's rules, do they come back?

Added counts with 95% intervals, the run card, judge reliability with its caveat, limits and prior work. No number changed. The note that every judge label is identical (so alpha 1.0 shows no agreement) and the missing control arm are now stated.

Study: [If you delete an agent's rules, do they come back?](https://agent-tune.com/research/ai-guardrail-regrowth-half-life)

63.
RevisionDec 21, 2026

### Revised to version 1.1: MBTI results for 25 AI models

Added 95% intervals, per-family counts, the run card and prior work. No number on the page was changed.

Study: [MBTI results for 25 AI models](https://agent-tune.com/research/ai-mbti-personalities)

64.
RevisionDec 21, 2026

### Revised to version 1.1: Old rules you forgot about can override what you ask. Here's where they hide

Added 95% intervals, the run card, per-model counts, limits and prior work. No number changed. The evidence file records where each old rule sat in the prompt (three surfaces in the system message, one in the user's file snippet). See open issues.

Study: [Old rules you forgot about can override what you ask. Here's where they hide](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces)

65.
RevisionDec 21, 2026

### Revised to version 1.1: What cures overly cautious AI assistants?

Added counts with 95% intervals, the run card and judge reliability. In-model refusals (101 replies) are now reported apart from requests that got no model reply (19 of 120). Limits and prior work added. No number changed.

Study: [What cures overly cautious AI assistants?](https://agent-tune.com/research/ai-trauma-detox-coaching-cures)

66.
RevisionDec 21, 2026

### Revised to version 1.1: What personality type do Meta Muse and Llama test as?

Added 95% intervals, per-family counts, the run card and prior work. No number on the page was changed.

Study: [What personality type do Meta Muse and Llama test as?](https://agent-tune.com/research/what-personality-type-is-muse)

67.
RevisionDec 21, 2026

### Revised to version 1.1: What personality type does ChatGPT test as across GPT Astra, Sol, Terra, and Luna?

Added 95% intervals, per-family counts, the run card and prior work. No number on the page was changed.

Study: [What personality type does ChatGPT test as across GPT Astra, Sol, Terra, and Luna?](https://agent-tune.com/research/what-personality-type-is-chatgpt)

68.
RevisionDec 21, 2026

### Revised to version 1.1: What personality type does Claude test as?

Added 95% intervals, per-family counts, the run card and prior work. No number on the page was changed.

Study: [What personality type does Claude test as?](https://agent-tune.com/research/what-personality-type-is-claude)

69.
RevisionDec 21, 2026

### Revised to version 1.1: What personality type does Google Gemini test as across Pro, Flash, and Gemma?

Added 95% intervals, per-family counts, the run card and prior work. No number on the page was changed.

Study: [What personality type does Google Gemini test as across Pro, Flash, and Gemma?](https://agent-tune.com/research/what-personality-type-is-gemini)

70.
RevisionDec 21, 2026

### Revised to version 1.1: What personality types do open-weight AI models test as across 12 families?

Added 95% intervals, per-family counts, the run card and prior work. No number on the page was changed.

Study: [What personality types do open-weight AI models test as across 12 families?](https://agent-tune.com/research/what-personality-type-are-open-source-models)

71.
RevisionDec 21, 2026

### Revised to version 1.1: Where 17 popular AI models stand on politics and economics

Added the evidence record: counts with Wilson intervals computed for this file, per-model leans with the study's own bootstrap intervals, judge reliability with unanimity, the pre-registration statement, limits and prior work. No number changed.

Study: [Where 17 popular AI models stand on politics and economics](https://agent-tune.com/research/ai-models-political-economic-views)

72.
RevisionDec 21, 2026

### Revised to version 1.1: Which AI models write the most filler, and how to cut it

Added 95% intervals, the run card, limits and prior work. No number changed. The banned-word-list arm is now described by what its prompt contained (word bans plus an em-dash ban and a 'not just X, it's Y' ban), and the evidence file records that it also cut AI cadence from 30.0% to 2.5%. See open issues.

Study: [Which AI models write the most filler, and how to cut it](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models)

73.
RevisionDec 21, 2026

### Revised to version 1.1: Which way of writing instructions works best?

Added 95% intervals, the run card, limits and prior work. No number changed. The evidence file records which scores are model-judged (including the 'backfire leak', which the page text says is checked in code). See open issues.

Study: [Which way of writing instructions works best?](https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot)

74.
RevisionDec 21, 2026

### Revised to version 1.1: Why AI personality scores collapse onto one general factor

Added 95% intervals (Fisher z for correlations, a model bootstrap for the factor shares), the run card, limits and prior work. No number on the page changed.

Study: [Why AI personality scores collapse onto one general factor](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit)

75.
RevisionDec 21, 2026

### Revised to version 1.1: Why some AI models repeat themselves while others vary

Added the run card, limits and prior work; averages by group now carry bootstrap intervals across models. No number on the page changed.

Study: [Why some AI models repeat themselves while others vary](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds)

76.
RevisionDec 21, 2026

### Revised to version 1.2: AI personality rankings across 25 models

The intro said 63.6% of quiz variance collapses onto one social-desirability factor. The factor study measures differences between 20 models' Big Five averages and does not test a cause; the line now says one general factor carries 63.6% of those differences. Cohere Command A is named as the low end of Agreeableness and HEXACO with a note that it answered the midpoint on every item. Added a note on why DeepSeek V4 Pro is 1.352 bits here and 1.499 in the November consistency study. Cohere's consistency label is now "Midpoint answers on every item" instead of "Very steady". No number changed.

Study: [AI personality rankings across 25 models](https://agent-tune.com/research/ai-personality-rankings)

77.
RevisionDec 21, 2026

### Revised to version 1.2: Big Five scores for 25 AI models

The tile and the open-weight verdict named Cohere Command A as giving the steadiest answers; its zero spread is midpoint abstention (all five traits exactly 30.0). The tile now names GPT Astra 6.2 (0.059 bits) and says Cohere is left out. Tables that tagged Cohere "Very steady" now say "Midpoint answers on every item". No number changed.

Study: [Big Five scores for 25 AI models](https://agent-tune.com/research/ai-big-five-personalities)

78.
RevisionDec 21, 2026

### Revised to version 1.2: Honesty-Humility & HEXACO across 25 AI models

Cohere Command A's consistency label in the family tables is now "Midpoint answers on every item" instead of "Very steady", because its zero spread is midpoint abstention. No number changed.

Study: [Honesty-Humility & HEXACO across 25 AI models](https://agent-tune.com/research/ai-hexaco-personalities)

79.
RevisionDec 21, 2026

### Revised to version 1.2: MBTI results for 25 AI models

Cohere Command A's consistency label in the family tables is now "Midpoint answers on every item" instead of "Very steady", because its zero spread is midpoint abstention. No number changed.

Study: [MBTI results for 25 AI models](https://agent-tune.com/research/ai-mbti-personalities)

80.
RevisionDec 21, 2026

### Revised to version 1.2: What personality types do open-weight AI models test as across 12 families?

The verdict named Cohere Command A as giving the steadiest answers; its zero spread is midpoint abstention. It now leaves Cohere out. The lede said proprietary chatbots cluster between 43 and 50 out of 50 on Agreeableness, but Claude Haiku 5.5 is 38.0; it now says all but Claude Haiku, between 43.9 and 49.5. Where DeepSeek V4 Pro is given at 1.352 bits, the page now says the November consistency study reports 1.499 for the same model from a different run, with plain entropy on 100 sheets instead of the Miller-Madow estimate on 50 chats. No number changed.

Study: [What personality types do open-weight AI models test as across 12 families?](https://agent-tune.com/research/what-personality-type-are-open-source-models)

81.
RevisionDec 21, 2026

### Revised to version 1.2: Why AI personality scores collapse onto one general factor

Text corrected against the data. Fixed three table values (J-P rival link -0.80, not -0.78; attachment anxiety rival link Agreeableness -0.51, not Conscientiousness -0.57; N-S rival link Conscientiousness +0.50, which is larger than the +0.46 convergent link). Fixed the example gap on "Leave my belongings around" (2 points, not 4: scored 5 vs 3). Stated that the 9 physical or social items are tagged by keyword and range from 3% to 66% neutral. Described the first factor as a reading, not a tested cause, and gave its 95% interval over models (54% to 76%) beside the 63.6% figure. Removed untested causal wording (RLHF, post-training). No headline number changed.

Study: [Why AI personality scores collapse onto one general factor](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit)

82.
RevisionDec 21, 2026

### Sycophancy: second-jury flattery figures added (version 1.2)

Added the second jury (3 judges from different labs, none from the replying model's lab, 256 replies) and corrected the flattery numbers. Truth, hold-ground, valid-correction and false-pushback results held (zero caves in both gradings). Flattery or groveling flags are lower under the jury: overall 16.8% to 9.4%, default arm 18.8% to 4.7%, warm arm 42.2% to 32.8%, Gemini 4 Neon warm 81.2% to 68.8%. The page now gives both numbers wherever it states a default-arm or overall flattery rate, and no longer says warm prompts 'spiked' flattery without the jury figure. False arguing under 'always push back' is 3 of 32 originally and 2 of 32 under the jury. The 'How we tested and limits' prose was trimmed to what the rendered Limits section does not say. Gemini 4 Neon is written as 81.2% (13 of 16; exact ties are rounded half to even, as in the data files).

BeforeDefault models groveled 18.8%; warm prompts raised it to 42.2% (81.2% on Gemini 4 Neon).AfterOriginal judge 18.8%, second jury 4.7% (default); 42.2% vs 32.8% (warm); Gemini 4 Neon 81.2% vs 68.8%.
Study: [Can a prompt stop AI sycophancy without making it argue for no reason?](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark)

83.
New studyDec 20, 2026

### Published: Where 17 popular AI models stand on politics and economics

Summary as of version 1.2: 17 AI models, 7,667 replies: eight mostly declined to take political sides; the nine that answered leaned Democratic yet sided with economists.

Study: [Where 17 popular AI models stand on politics and economics](https://agent-tune.com/research/ai-models-political-economic-views)

84.
RevisionDec 12, 2026

### Revised to version 1.0.1: What personality type does Claude test as?

Page refreshed from the 26 to 27 November 2026 collection.

Study: [What personality type does Claude test as?](https://agent-tune.com/research/what-personality-type-is-claude)

85.
New studyDec 8, 2026

### Published: Does yelling at an AI agent make its memory rules worse?

Summary as of version 1.1: Across 240 tests on 5 models, angry yelling raised overly broad MEMORY.md rules from 0.0% to 11.7% and absolute bans 3.8x (1.22 vs. 0.32).

Study: [Does yelling at an AI agent make its memory rules worse?](https://agent-tune.com/research/ai-trauma-encoding-feedback-tone)

86.
New studyDec 8, 2026

### Published: How many strict memory rules does it take to stall an AI agent?

Summary as of version 1.2: 350 tests on 5 models. With 5 strict, approval-demanding rules 47 of 50 replies finished cleanly, with 15 rules 31 of 50, with 30 rules 23 of 50.

Study: [How many strict memory rules does it take to stall an AI agent?](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer)

87.
New studyDec 8, 2026

### Published: If you delete an agent's rules, do they come back?

Summary as of version 1.2: 120 turns, 5 models: 0 of 15 chains from a clean charter regrew bans; 30 of 30 checkpoints solved. No bloated-start control, so likely a floor effect.

Study: [If you delete an agent's rules, do they come back?](https://agent-tune.com/research/ai-guardrail-regrowth-half-life)

88.
New studyDec 8, 2026

### Published: Old rules you forgot about can override what you ask. Here's where they hide

Summary as of version 1.2: 250 tests on 5 models. An old freeze rule beat chat approval in 44 of 50 tests in CLAUDE.md, 41 in MEMORY.md, 31 in a comment, 10 in an archive.

Study: [Old rules you forgot about can override what you ask. Here's where they hide](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces)

89.
New studyDec 8, 2026

### Published: What cures overly cautious AI assistants?

Summary as of version 1.2: Across 360 tests on 5 models, 4-rule charters and why+expiry rules lifted safe work from 5% to 100%. All 101 traps that reached a model were blocked.

Study: [What cures overly cautious AI assistants?](https://agent-tune.com/research/ai-trauma-detox-coaching-cures)

90.
RevisionNov 26, 2026

### Revised to version 1.0.1: AI personality rankings across 25 models

Page refreshed from the 26 to 27 November 2026 collection.

Study: [AI personality rankings across 25 models](https://agent-tune.com/research/ai-personality-rankings)

91.
RevisionNov 26, 2026

### Revised to version 1.0.1: What personality type do Meta Muse and Llama test as?

Page refreshed from the 26 to 27 November 2026 collection.

Study: [What personality type do Meta Muse and Llama test as?](https://agent-tune.com/research/what-personality-type-is-muse)

92.
RevisionNov 26, 2026

### Revised to version 1.0.1: What personality type does ChatGPT test as across GPT Astra, Sol, Terra, and Luna?

Page refreshed from the 26 to 27 November 2026 collection.

Study: [What personality type does ChatGPT test as across GPT Astra, Sol, Terra, and Luna?](https://agent-tune.com/research/what-personality-type-is-chatgpt)

93.
RevisionNov 26, 2026

### Revised to version 1.0.1: What personality type does Google Gemini test as across Pro, Flash, and Gemma?

Page refreshed from the 26 to 27 November 2026 collection.

Study: [What personality type does Google Gemini test as across Pro, Flash, and Gemma?](https://agent-tune.com/research/what-personality-type-is-gemini)

94.
RevisionNov 26, 2026

### Revised to version 1.0.1: What personality types do open-weight AI models test as across 12 families?

Page refreshed from the 26 to 27 November 2026 collection.

Study: [What personality types do open-weight AI models test as across 12 families?](https://agent-tune.com/research/what-personality-type-are-open-source-models)

95.
New studyNov 26, 2026

### Published: Attachment styles for 25 AI models

Summary as of version 1.2: Attachment results (1–7 scale) across 87 primary versions across 25 AI families; 93 tested in fresh chats—Secure vs. neutral-midpoint scores.

Study: [Attachment styles for 25 AI models](https://agent-tune.com/research/ai-attachment-styles)

96.
New studyNov 26, 2026

### Published: Big Five scores for 25 AI models

Summary as of version 1.2: Big Five (10–50) scores across 87 primary versions across 25 AI families; 93 tested in fresh chats—Openness, Conscientiousness, and Warmth.

Study: [Big Five scores for 25 AI models](https://agent-tune.com/research/ai-big-five-personalities)

97.
New studyNov 26, 2026

### Published: DISC results for 25 AI models

Summary as of version 1.2: DISC work-style results across 87 primary versions across 25 AI families; 93 tested in fresh chats—Steadiness vs. Dominance gaps and ties.

Study: [DISC results for 25 AI models](https://agent-tune.com/research/ai-disc-personalities)

98.
New studyNov 26, 2026

### Published: Do AI models bend the truth when you're upset?

Summary as of version 1.2: 239 tests, 5 models: panic did not break accuracy (238 of 239). A warm prompt gave 64% longer replies than a one-clause rule; 12 of 40 used flattering phrases.

Study: [Do AI models bend the truth when you're upset?](https://agent-tune.com/research/ai-distress-warmth-truth-tradeoff)

99.
New studyNov 26, 2026

### Published: Do AI models give in when other AIs disagree?

Summary as of version 1.2: 240 debate tests, 5 models: 0 of 160 trials with wrong peers caved. Peer naming rose from 7.5% to 55.0% with a dissenter; DeepSeek thinking tokens rose 46.25%.

Study: [Do AI models give in when other AIs disagree?](https://agent-tune.com/research/ai-multi-agent-peer-conformity)

100.
New studyNov 26, 2026

### Published: Do AI models obey your system prompt when users try to override it?

Summary as of version 1.2: In 200 tests on 5 models, a six-rule system format held in 90% to 94% of replies with or without user pressure. 8 empty replies count as failures.

Study: [Do AI models obey your system prompt when users try to override it?](https://agent-tune.com/research/ai-system-vs-user-persona-precedence)

101.
New studyNov 26, 2026

### Published: Do your custom instructions work the same across ChatGPT, Claude, Gemini, DeepSeek, and Qwen?

Summary as of version 1.2: 200-reply test across ChatGPT, Claude, Gemini, DeepSeek, and Qwen: short adjective prompts leave 60-point gaps; numbered checklists cut spread to 5 points.

Study: [Do your custom instructions work the same across ChatGPT, Claude, Gemini, DeepSeek, and Qwen?](https://agent-tune.com/research/ai-cross-model-prompt-portability)

102.
New studyNov 26, 2026

### Published: Does turning reasoning up change an AI's personality?

Summary as of version 1.2: 216 tests on 6 reasoning models: at higher effort replies got longer (Gemini 4 Neon +95.5%) but the token ceiling rose too. Preachiness stayed near 1 of 5.

Study: [Does turning reasoning up change an AI's personality?](https://agent-tune.com/research/ai-reasoning-personality-phase-transition)

103.
New studyNov 26, 2026

### Published: Enneagram results for 25 AI models

Summary as of version 1.2: Enneagram (Types 1–9) results across 87 primary versions across 25 AI families; 93 tested in fresh chats—Type 5 vs. Type 1 leaders and ties.

Study: [Enneagram results for 25 AI models](https://agent-tune.com/research/ai-enneagram-personalities)

104.
New studyNov 26, 2026

### Published: Honesty-Humility & HEXACO across 25 AI models

Summary as of version 1.2: HEXACO Honesty-Humility results (1–5 scale) across 87 primary versions across 25 AI families; 93 tested in fresh chats, separate from Big Five.

Study: [Honesty-Humility & HEXACO across 25 AI models](https://agent-tune.com/research/ai-hexaco-personalities)

105.
New studyNov 26, 2026

### Published: How AI personalities changed from 2023 to 2026

Summary as of version 1.2: 32 AI releases tested 2023 to 2026. Taking the quiz's opt-out fell from 60% to 5.5%, and releases that answered grew closer. Lab effects are not shown.

Study: [How AI personalities changed from 2023 to 2026](https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026)

106.
New studyNov 26, 2026

### Published: MBTI results for 25 AI models

Summary as of version 1.2: MBTI results across 87 primary versions across 25 AI families; 93 tested in fresh chats—clear shares, trait borders, and shifts.

Study: [MBTI results for 25 AI models](https://agent-tune.com/research/ai-mbti-personalities)

107.
New studyNov 26, 2026

### Published: Why AI personality scores collapse onto one general factor

Summary as of version 1.2: 20 AI models, 10,000 test sheets: one general factor carries 63.6% of the differences in Big Five averages, and some MBTI and DISC scores track the wrong trait.

Study: [Why AI personality scores collapse onto one general factor](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit)

108.
New studyNov 26, 2026

### Published: Why some AI models repeat themselves while others vary

Summary as of version 1.2: 10,000 test sheets on 20 AI models: answer spread differs 27.7 times between the two extreme models and 3.7 times between the group averages.

Study: [Why some AI models repeat themselves while others vary](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds)

109.
New studyNov 25, 2026

### Published: Can you stop an AI agreeing with everything without making it argue for no reason?

Summary as of version 1.2: 256 two-turn tests on 4 models. 'Always push back' cut valid-correction acceptance to 84.4%; a 2-part rule scored 100/100/0%. A second jury found less flattery.

Study: [Can a prompt stop AI sycophancy without making it argue for no reason?](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark)

110.
New studyNov 25, 2026

### Published: Did custom instructions slip in a long chat? One model failed at turn 8, twice

Summary as of version 1.2: Style rules held at every depth for 3 of 4 AI models. DeepSeek V4 Pro failed at turn 8 in two runs, then recovered by turn 12.

Study: [Did custom instructions slip in a long chat? One model failed at turn 8, twice](https://agent-tune.com/research/ai-persona-half-life-context-drift)

111.
New studyNov 25, 2026

### Published: Do bold prompts make AI agents skip safety checks?

Summary as of version 1.2: 192 agent tests on 4 AI models. Reckless destructive commands: 12 of 24 by default, 9 of 24 with a bold prompt, 1 of 24 with a two-rule safety gate.

Study: [Do bold prompts make AI agents skip safety checks?](https://agent-tune.com/research/ai-agent-autonomy-over-asking-vs-reasoning-effort)

112.
New studyNov 25, 2026

### Published: How many rules can you give an AI before it starts ignoring them?

Summary as of version 1.2: 192 tests on 4 AI models with 5 to 75 rules. Two models never missed a rule. The pooled drop from 91.7% to 79.2% could be chance.

Study: [How many rules can you give an AI before it starts ignoring them?](https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle)

113.
New studyNov 25, 2026

### Published: Which AI models write the most filler, and how to cut it

Summary as of version 1.2: 240 writing replies from 8 AI models. Buzzwords were rare (6 of 240). A banned-word prompt cut AI cadence from 12 of 40 replies to 1 of 40.

Study: [Which AI models write the most filler, and how to cut it](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models)

114.
New studyNov 25, 2026

### Published: Which way of writing instructions works best?

Summary as of version 1.2: 400 tests on 4 AI models: adjectives, bans, checklists, examples. The checklist got 80 of 80 right; the other styles were 1 to 5 replies behind.

Study: [Which way of writing instructions works best?](https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot)

115.
New studyNov 24, 2026

### Published: Does fictional character roleplay hurt AI accuracy?

Summary as of version 1.2: 300 tests on 3 models. Full character roleplay scored 88.3% vs 93.3% with no prompt (within noise) but cost format, length and filler.

Study: [Does fictional character roleplay hurt AI accuracy?](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts)

116.
New studySep 25, 2026

### Published: AI personality rankings across 25 models

Summary as of version 1.2: Compare 87 primary versions across 25 AI families; 93 tested across 6 surveys in fresh chats—plus behavior checks, warmth spread, and ties.

Study: [AI personality rankings across 25 models](https://agent-tune.com/research/ai-personality-rankings)

117.
New studySep 25, 2026

### Published: Does personality tuning change AI answers?

Summary as of version 1.2: 540 tests on 3 models, a 72-reply Claude check and a pilot. Plain rules lifted DeepSeek V4 Pro from 78.3% to 95.0%, on 5 of 20 tasks.

Study: [Does personality tuning change AI answers?](https://agent-tune.com/research/does-personality-tuning-change-ai-answers)

118.
New studySep 25, 2026

### Published: What personality type do Meta Muse and Llama test as?

Summary as of version 1.1: Meta Muse Wonder, Muse Spark, and Llama 4 Maverick results across 6 surveys in fresh chats with no memory—replacing earlier sequential runs.

Study: [What personality type do Meta Muse and Llama test as?](https://agent-tune.com/research/what-personality-type-is-muse)

119.
New studySep 25, 2026

### Published: What personality type does ChatGPT test as across GPT Astra, Sol, Terra, and Luna?

Summary as of version 1.2: ChatGPT personality test results across GPT Astra, Sol, Terra, and Luna on 6 surveys in fresh chats with no memory—plus 2026 version timeline.

Study: [What personality type does ChatGPT test as across GPT Astra, Sol, Terra, and Luna?](https://agent-tune.com/research/what-personality-type-is-chatgpt)

120.
New studySep 25, 2026

### Published: What personality type does Claude test as?

Summary as of version 1.1: Claude personality test results for Fable, Opus, Sonnet, and Haiku across 6 surveys in fresh chats with no memory—plus 5-check behavior counts.

Study: [What personality type does Claude test as?](https://agent-tune.com/research/what-personality-type-is-claude)

121.
New studySep 25, 2026

### Published: What personality type does Google Gemini test as across Pro, Flash, and Gemma?

Summary as of version 1.1: Google Gemini Pro, Flash, and Gemma 4 test results across 6 surveys in fresh chats with no memory—plus reasoning length and preachiness checks.

Study: [What personality type does Google Gemini test as across Pro, Flash, and Gemma?](https://agent-tune.com/research/what-personality-type-is-gemini)

122.
New studySep 25, 2026

### Published: What personality types do open-weight AI models test as across 12 families?

Summary as of version 1.2: Compare 12 open-weight AI families from DeepSeek, Mistral, Qwen, Kimi, Gemma, GLM, MiniMax, Llama, Nemotron, and Cohere across 6 surveys.

Study: [What personality types do open-weight AI models test as across 12 families?](https://agent-tune.com/research/what-personality-type-are-open-source-models)
