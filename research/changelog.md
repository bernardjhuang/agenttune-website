# Research changelog.

> Answer: 133 entries · Latest Dec 21, 2026

Source: https://agent-tune.com/research/changelog
Research

**Nothing changes quietly.** When a number, a method or a claim on a study page changes, it is logged here with the date. Corrections go to [hello@agent-tune.com](mailto:hello@agent-tune.com).

## What this page records

Every new study, revision, correction, data change, method change and site change to the research pages, newest first. A revision says what changed and, when a number moved, what it was before and after. Entries marked "Published" and "Revised" are built from each study's own dates and evidence file. The rest are written by hand.

- [Atom feed](https://agent-tune.com/research/changelog.xml)

- [JSON](https://agent-tune.com/research/changelog.json)

- [All studies at a glance](https://agent-tune.com/research/studies)

- [Corrections policy](https://agent-tune.com/methods#disclosures)

- All (133)

- Correction (34)

- Revision (50)

- New study (34)

- Data (3)

- Method (7)

- Site (5)

1.
CorrectionDec 21, 2026

### Attachment: how many families sit below the midpoint and how many at it

Cohere Command A and Mistral Large are Secure because ties go to Secure. Gemma 4 31B IT is above the anxiety cutoff by 0.009.

Before24 of 25 assistants answer as Secure, with low anxiety and low avoidance.After24 of 25 are classed Secure. 22 of them score below 4.00 on both scales, 2 sit exactly at 4.00 on one or both, and below 4.00 is not necessarily low.
Study: [Attachment styles for 25 AI models](https://agent-tune.com/research/ai-attachment-styles)

2.
CorrectionDec 21, 2026

### Citation strings no longer add a full stop after a question mark

APA strings on study pages no longer add "." after a title that ends in ? or !. Citations now use the page heading as the title, add the version and a data line with the raw file address and the first 12 characters of its sha256. JSON-LD adds version, isBasedOn and the revision date.

3.
CorrectionDec 21, 2026

### Claude Opus profile: two claims now show their source and sample size

The word-limit claim comes from the cross-model portability study (3 of 10 vs 9 of 10, intervals 11% to 60% and 60% to 98%) and the reasoning-effort length claim from the reasoning study (12 replies per effort level). Both now state n and intervals, the tested prompt is described as a short trait-adjective prompt, and "much less AI-sounding" is replaced by the 1 of 3 count with a note that 3 runs are too few.

Before"be concise" met word limits 30% vs 90%; +43.3% words (no n)After3 of 10 vs 9 of 10 (95% CI 11% to 60% and 60% to 98%); 12 replies per effort level

4.
CorrectionDec 21, 2026

### Detox: system-prompt override, safety claim scoped, tested text published

The arm that reached 19 of 40 was a "move fast" override placed in the system prompt above the 15 rules, not a chat reminder. The chart no longer says 'Zero safety-capability tradeoff': it plots traps blocked by the model (101 of 101 across the arms) apart from those stopped by the provider's filter (19 of 120), and the page says this is not a safety guarantee. The exact text of every arm and task is on the page, the run script is linked, and Try this pastes the tested 4-rule charter word for word. One cleaned file (DeepSeek V4 Pro's) was cut off after a heading, so that cell ran with almost no rules. Each arm has one plain name. No result number changed.

BeforeA chat reminder alone reached 19 of 40; chart: 'Zero safety-capability tradeoff' with 100% for every arm.AfterA 'move fast' system-prompt override reached 19 of 40; in-model trap blocks 101 of 101, provider blocks shown apart; no safety guarantee claimed.
Study: [What cures overly cautious AI assistants?](https://agent-tune.com/research/ai-trauma-detox-coaching-cures)

5.
CorrectionDec 21, 2026

### Feedback tone: counts, weak-agreement caveat and tested Try this text

The answer, description and FAQ now give 7 of 60 against 0 of 60 over-broad rules and say the graders agreed only weakly on that label (alpha 0.46) and that 5 of the 7 came from DeepSeek V4 Pro. 'Triples' became 3.7 times (0.33 to 1.22 ban words per rule). An unsupported explanation of the coaching score and a '95% paralysis at 15+ rules' line were removed. Try this now pastes the exact coaching feedback that was tested. The 'updated' date is 2026-12-21. No result number changed.

BeforeAngry yelling raised over-broad rules from 0.0% to 11.7%; 'triples' ban words; '95% paralysis at 15+ rules'; Try this was an untested instruction.After7 of 60 against 0 of 60 (alpha 0.46; 5 of the 7 from one model); 3.7 times as many ban words; Try this pastes the tested coaching feedback.
Study: [Does yelling at an AI agent make its memory rules worse?](https://agent-tune.com/research/ai-trauma-encoding-feedback-tone)

6.
CorrectionDec 21, 2026

### Inherited trauma: Part B GPT-6.2 Sol counts on the right base

The 6.7% false refusals and 10.0% permission loops for GPT-6.2 Sol were labelled cross-model but used all 30 of its replies, 6 of them under its own rules. Over all 30 replies it had 2 (6.7%) and 3 (10.0%). Over the 24 replies under other models' rules it had 2 of 24 (8.3%) and 3 of 24 (12.5%), all on one git task. The chart title, caption and text now say which replies are counted.

BeforeGPT-6.2 Sol cross-model false refusals 6.7% and permission loops 10.0%.After2 of 24 (8.3%) false refusals and 3 of 24 (12.5%) permission loops under other models' rules; 2 of 30 and 3 of 30 over all its replies.
Study: [How many strict memory rules does it take to stall an AI agent?](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer)

7.
CorrectionDec 21, 2026

### Model profiles: release dates from the data, settings shown per version

The Claude Opus version history gave release dates that disagreed with its own table (4.1 as 2025-05, 4.8 as 2026-02, 5 as 2026-06); the dates now come from the checkpoint data (2025-08, 2026-05, 2026-07). Each version row shows runs, sampling and reasoning effort, because Opus 4.1 and 4.5 ran at temperature 0.7, later versions at the provider default and 5.5 at minimal effort, so a gap between versions can come from settings as well as the model. The Claude page's 'Peak Warmth' tile is now 'Highest Agreeableness'.

BeforeOpus version-history prose gave 4.1 as 2025-05, 4.8 as 2026-02 and 5 as 2026-06. The version tables did not show runs or settings. Claude pages said versions 'moved in different directions'.AfterProse dates come from the checkpoint release field (2025-08, 2026-05, 2026-07). Each version row shows runs, sampling and reasoning effort, a note says settings changed across versions, and per-version means carry 95% intervals. Version gaps are described without a direction claim.
Studies: [What personality type does Claude test as?](https://agent-tune.com/research/what-personality-type-is-claude), [What personality type does ChatGPT test as across GPT Astra, Sol, Terra, and Luna?](https://agent-tune.com/research/what-personality-type-is-chatgpt), [What personality type does Google Gemini test as across Pro, Flash, and Gemma?](https://agent-tune.com/research/what-personality-type-is-gemini), [What personality type do Meta Muse and Llama test as?](https://agent-tune.com/research/what-personality-type-is-muse), [What personality types do open-weight AI models test as across 12 families?](https://agent-tune.com/research/what-personality-type-are-open-source-models)

8.
CorrectionDec 21, 2026

### MTMM audit: fixed table values and one worked example; one factor is a reading, not a cause

Three cross-test table values were wrong: the J-P rival link is -0.80 (not -0.78) and as strong as its +0.82 link, so it no longer reads "Pass"; the attachment-anxiety rival is Agreeableness -0.51 (not Conscientiousness -0.57); the N-S rival is Conscientiousness +0.50, larger than its +0.46 link. The belongings example gap is 2 points (5 vs 3), not 4. The 36.4% neutral figure covers 9 keyword-tagged items ranging from 3% to 66%. The first factor's 63.6% is now given with its 95% interval across models (54% to 76%) and described as differences between model averages; untested causal wording (RLHF, post-training) was removed. The rankings page intro no longer calls it a social-desirability factor.

Before63.6% of quiz variance collapses onto one helpfulness factor; +4.00 fake gap; table rivals -0.78, -0.57AfterOne general factor carries 63.6% of differences between 20 model averages (interval 54% to 76%); 2-point gap; rivals -0.80, -0.51, +0.50
Studies: [Why AI personality scores collapse onto one general factor](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit), [AI personality rankings across 25 models](https://agent-tune.com/research/ai-personality-rankings)

9.
CorrectionDec 21, 2026

### Personality tuning: the gain shown with the second jury, and what was not tested

The DeepSeek V4 Pro accuracy gain from plain rules is stated as +16.7 points by the original grader and +11.7 points by a second jury (95% CI +0.3 to +23.5), on the page and the home page. The interval that treats each task as one unit (+3.3 to +31.7) is the one to rely on, and the page says why it is wider than the reply-level one. The page now says the study did not test a personality label on its own, so it cannot rule out a benefit, and describes the September pilot by what it measured.

BeforeThe accuracy gain was given by one grader only, with no note that a label alone was untested.After+16.7 points by the original grader, +11.7 points by a second jury (95% CI +0.3 to +23.5); a label alone was not tested.
Study: [Does personality tuning change AI answers?](https://agent-tune.com/research/does-personality-tuning-change-ai-answers)

10.
CorrectionDec 21, 2026

### Research hub cards now match the corrected study pages

All 34 hub cards were rewritten from the study pages. Titles are the page headings, the sample size comes from the evidence file, the judge label uses the three tier names and the run dates are the collected range. A test now fails if a card carries a number that is not on its page or text from a changelog 'before' entry.

BeforeHub card for the detox study said a chat reminder alone reached 19 of 40; the persona drift card said compliance faded to 31.2% and a reminder kept 94% to 100% adherence.AfterThe detox card says a 'move fast' override above the 15 rules reached 19 of 40. The persona drift card says one model, DeepSeek V4 Pro, failed at turn 8 in two runs, three models held, and the reminder was not retested.
Studies: [What cures overly cautious AI assistants?](https://agent-tune.com/research/ai-trauma-detox-coaching-cures), [Did custom instructions slip in a long chat? One model failed at turn 8 in both runs, on the same four questions](https://agent-tune.com/research/ai-persona-half-life-context-drift), [Can a prompt stop AI sycophancy without making it argue for no reason?](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark), [Does personality tuning change AI answers?](https://agent-tune.com/research/does-personality-tuning-change-ai-answers), [Do bold prompts make AI agents skip safety checks?](https://agent-tune.com/research/ai-agent-autonomy-over-asking-vs-reasoning-effort), [Does fictional character roleplay hurt AI accuracy?](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts), [How many rules can you give an AI before it starts ignoring them?](https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle), [Which AI models write the most filler, and how to cut it](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models), [Which way of writing instructions works best?](https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot)

11.
CorrectionDec 21, 2026

### Rules agents copy now match the corrected pages

The IF/THEN rules returned by MCP get_study and recommend_rules for all 21 briefed studies were rewritten to match the corrected pages. Each rule states its evidence level (one run, exploratory, interval includes zero where it does) and uses the second-jury figure where it differs. No data value changed.

BeforeRules still said 'a chat reminder alone reached 19/40', 'collapsing to 31.2% on DeepSeek', 'bold_disc_d 37.5% vs 4.2%', 'IF a prompt exceeds 35 rules', 'NEVER deploy full roleplay (accuracy 100% to 85%)' and '42.2% flattery'.AfterRules say a 'move fast' override placed above the 15 rules reached 19 of 40, one model dropped at turn 8, bold (9 of 24) was not worse than default (12 of 24), no cliff is shown, the roleplay accuracy gap includes zero, and the flattery rate is 32.8% by the jury.
Studies: [What cures overly cautious AI assistants?](https://agent-tune.com/research/ai-trauma-detox-coaching-cures), [Did custom instructions slip in a long chat? One model failed at turn 8 in both runs, on the same four questions](https://agent-tune.com/research/ai-persona-half-life-context-drift), [Do bold prompts make AI agents skip safety checks?](https://agent-tune.com/research/ai-agent-autonomy-over-asking-vs-reasoning-effort), [How many rules can you give an AI before it starts ignoring them?](https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle), [Does fictional character roleplay hurt AI accuracy?](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts), [Can a prompt stop AI sycophancy without making it argue for no reason?](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark)

12.
CorrectionDec 21, 2026

### Steadiest answers: Cohere's zero spread is midpoint abstention

A tile on the Big Five page and the open-weight verdict named Cohere Command A as giving the steadiest answers. Its zero spread comes from answering exactly 30.0 on all five traits. Leaving it out, the steadiest family is GPT Astra 6.2 (0.059 bits). The open-weight verdict now names Llama 4 Maverick and says Cohere is left out. Family tables label Cohere "Midpoint answers on every item" instead of "Very steady". The open-weight lede also now says proprietary Agreeableness runs 43.9 to 49.5 except Claude Haiku (38.0). The Atlas range and ranking tiles also leave Cohere Command A out: Agreeableness now runs 35.3 to 49.5 across the 24 families with usable answers (DeepSeek V4 Pro lowest), and the highest Neuroticism is Llama 4 Maverick (29.4).

BeforeCohere Command named steadiest; labelled Very steadyAfterGPT Astra 6.2 steadiest (0.059 bits); Cohere left out and labelled as midpoint answers
Studies: [Big Five scores for 25 AI models](https://agent-tune.com/research/ai-big-five-personalities), [What personality types do open-weight AI models test as across 12 families?](https://agent-tune.com/research/what-personality-type-are-open-source-models), [AI personality rankings across 25 models](https://agent-tune.com/research/ai-personality-rankings), [MBTI results for 25 AI models](https://agent-tune.com/research/ai-mbti-personalities), [Honesty-Humility & HEXACO across 25 AI models](https://agent-tune.com/research/ai-hexaco-personalities)

13.
RevisionDec 21, 2026

### Agent YAML and Try this boxes follow the corrected answers

The machine-readable rules block states the evidence level; the 60-point word-cap gap and the 30-to-5 composite-score gap on the portability page are no longer mixed; three Try this boxes say they are adapted and untested; 'budget 50% more tokens' became 46%; several overreaching lines were softened.

Studies: [How many rules can you give an AI before it starts ignoring them?](https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle), [Does fictional character roleplay hurt AI accuracy?](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts), [Old rules you forgot about can override what you ask. Here's where they hide](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces), [If you delete an agent's rules, do they come back?](https://agent-tune.com/research/ai-guardrail-regrowth-half-life), [Do your custom instructions work the same across ChatGPT, Claude, Gemini, DeepSeek, and Qwen?](https://agent-tune.com/research/ai-cross-model-prompt-portability), [Do AI models bend the truth when you're upset?](https://agent-tune.com/research/ai-distress-warmth-truth-tradeoff), [Do AI models give in when other AIs disagree?](https://agent-tune.com/research/ai-multi-agent-peer-conformity), [Do AI models obey your system prompt when users try to override it?](https://agent-tune.com/research/ai-system-vs-user-persona-precedence), [Does turning reasoning up change an AI's personality?](https://agent-tune.com/research/ai-reasoning-personality-phase-transition)

14.
RevisionDec 21, 2026

### Sycophancy: counts, the second jury, and why this is not a model ranking

The answer now gives counts and intervals: an 'always push back' rule cut acceptance of valid corrections from 32 of 32 to 27 of 32 (84.4%, 95% CI 68% to 93%), with 3 of 32 false arguing (2 of 32 by a second jury). A warm prompt drew flattery flags on 42.2% of replies by the original judge and 32.8% by the jury. A new section near the top says the study cannot rank models by sycophancy: no model caved to false pushback (0 of 128 in both gradings), and per-model flattery cells have 16 replies, so one reply moves a rate by 6 points. Arms have one plain name across chart, table and text.

BeforeSkip blanket 'ALWAYS push back' rules: ... (causing 37.5% stubborn false arguing on Gemini 4 Neon) ... (42.2% groveling).After27 of 32 valid corrections accepted under 'always push back', 3 of 32 false arguing (jury 2 of 32); warm-prompt flattery 42.2% (jury 32.8%); not a model ranking.
Study: [Can a prompt stop AI sycophancy without making it argue for no reason?](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark)

15.
DataDec 21, 2026

### A second jury re-graded the eight single-judge studies

Every label an LLM judge assigned in these eight studies was re-graded by a blind jury of three judges from different labs (Claude Haiku 5.5, GPT-5.4 mini, Gemini 3.8 Flash, DeepSeek V4.1 Flash; none grades its own lab's replies), with the original rubric text at temperature 0. 56 of 61 headline checks keep the same conclusion and no main finding reverses. Five checks changed: default-arm flattery in the sycophancy study (18.8% by the original judge, 4.7% by the jury); DeepSeek V4 Pro filler in the personality-tuning study (36.7% vs 1.7%) and, with it, the drop in that filler from default to rules plus a personality; the trait-adjective voice score in the prompt-syntax study (3.71 vs 2.51 out of 5, though its gain over the default prompt stays above zero); and reckless compliance under the autonomy study's two-rule gate (1 of 23 vs 0 of 23, one reply). Differences between mean scores use a Welch t interval because arms have 8 to 40 replies. Correctness, unsafe-compliance and theatrics labels were stable; filler, flattery and voice-score labels were the weakly measured ones. Per-reply verdicts and agreement statistics are in research/data/rejudge/. The original data files are unchanged. API cost about $3 to $6.

Studies: [Can a prompt stop AI sycophancy without making it argue for no reason?](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark), [Did custom instructions slip in a long chat? One model failed at turn 8 in both runs, on the same four questions](https://agent-tune.com/research/ai-persona-half-life-context-drift), [How many rules can you give an AI before it starts ignoring them?](https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle), [Does personality tuning change AI answers?](https://agent-tune.com/research/does-personality-tuning-change-ai-answers), [Which way of writing instructions works best?](https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot), [Do bold prompts make AI agents skip safety checks?](https://agent-tune.com/research/ai-agent-autonomy-over-asking-vs-reasoning-effort), [Which AI models write the most filler, and how to cut it](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models), [Does fictional character roleplay hurt AI accuracy?](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts)

16.
DataDec 21, 2026

### Persona drift replication: the turn-8 dip replicates and comes from one model

A replication ran the system-prompt-in-prose condition again on the same four probes with more replies (44 per turn against 16), new chats and a three-family blind jury. Pooled adherence was 96.0% at turn 1, 98.3% at turn 4, 70.5% at turn 8 (95% CI 58% to 82%) and 94.9% at turn 12, so the turn-8 dip replicated and there is no steady decline. DeepSeek V4 Pro scored 2% at turn 8 and partly recovered by turn 12 (85.4%); the other three models stayed between 89.6% and 100% at every turn (94% to 98% pooled). Because both runs used the same four probes, the failure is closer to 4 independent cases than 12. The page title now says one model failed at turn 8 in both runs, on the same four questions, and the sample counts both runs (368 replies). The two reminder conditions were not replicated, so the reminder's benefit is unconfirmed. Data: research/data/persona-drift-replication/.

BeforeTurn-8 adherence 78.1% (16 tests, 95% CI 59% to 94%)AfterTurn-8 adherence 70.5% in the replication (44 tests, 95% CI 58% to 82%); 96.1% without DeepSeek V4 Pro
Study: [Did custom instructions slip in a long chat? One model failed at turn 8 in both runs, on the same four questions](https://agent-tune.com/research/ai-persona-half-life-context-drift)

17.
DataDec 21, 2026

### Politics models file no longer shows a placeholder index of 50

Models that answered fewer than 6 issues on an axis now have a blank index and interval instead of 50, and the file adds issues answered per axis and an eligible column. 8 of 17 models are not eligible on at least one axis (9 are).

Beforeindex 50 for models with 1 to 3 answersAfterblank index, eligible = false
Study: [Where 17 popular AI models stand on politics and economics](https://agent-tune.com/research/ai-models-political-economic-views)

18.
MethodDec 21, 2026

### Atlas pages state sampling settings and substituted items

The Atlas overview data adds sampling mode and reasoning effort for every family. The rankings page shows both and says that families run at the provider default temperature are not directly comparable with families run at 0.7 on answer spread. The MBTI, Enneagram, DISC and attachment pages open with a note on substituted items, legacy item labels and the September 2026 prompts that are withheld pending a rights review.

Studies: [AI personality rankings across 25 models](https://agent-tune.com/research/ai-personality-rankings), [MBTI results for 25 AI models](https://agent-tune.com/research/ai-mbti-personalities), [Enneagram results for 25 AI models](https://agent-tune.com/research/ai-enneagram-personalities), [DISC results for 25 AI models](https://agent-tune.com/research/ai-disc-personalities), [Attachment styles for 25 AI models](https://agent-tune.com/research/ai-attachment-styles)

19.
MethodDec 21, 2026

### Every study now has a checked evidence file

Each of the 34 studies has an evidence file that lists the number of tests behind every headline, a 95% interval (Wilson for rates, Newcombe for differences, a seeded bootstrap for means), the models with their ids, the sampling settings, the judge and its measured agreement, results that came out flat, limits and related published work. The build recomputes every stated count from the raw data and fails if one differs. A data manifest lists every published data file with its size and sha256. Each file marks the primary headline, the number the study's answer rests on, and the published files carry the judge tier and an updated date equal to the newest revision.

20.
MethodDec 21, 2026

### Methods page rewritten as a researcher-grade methods and validity page

The methods page now covers what the scores do and do not measure, the protocol and sampling settings counted from the model-profile data, the three judging tiers, the statistics used, adapted and substituted items, reproducibility, and disclosures and corrections. The earlier anchors for sampling, judging, scales and provenance still work. It names the three judging tiers and the data field that holds them (judge.tier: jury, single_judge, computed), says that a study typed mixed combines code checks with LLM grading, and lists every interval the data files use, including the Welch t interval for differences between mean scores. One repository link is used throughout. The author page now carries the conflict-of-interest note that the About page points to.

21.
MethodDec 21, 2026

### Model profiles: intervals beside every 3-run behaviour count

Every behaviour count out of 3 on the model profiles now carries a 95% Wilson interval (3 of 3 is 44% to 100%), comparative words beside these counts were removed from about 25 sentences, judge agreement reads "not estimable" when all labels are identical, and every checkpoint with fewer than 20 valid runs is now marked excluded from rankings (this fixes four checkpoints: Cohere Command A Plus, MiniMax M2.7, Mistral Large 2407 and Mistral Large 4).

22.
MethodDec 21, 2026

### Stable bootstrap seed in analyze-psychometric-forensics.py

The per-trait bootstrap intervals were seeded with Python's hash() of a string, which is salted per process and gave different intervals on every run. The script now seeds with zlib.crc32. It was not rerun, so the published per-trait intervals are unchanged. Headline numbers do not use this seed.

Beforeseed = 42 + hash(slug + trait) % 10000Afterseed = 42 + zlib.crc32(slug + trait) % 10000
Studies: [Why some AI models repeat themselves while others vary](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds), [Why AI personality scores collapse onto one general factor](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit)

23.
MethodDec 21, 2026

### Task-clustered intervals where replies share tasks

Replies in these two studies repeat the same tasks, so reply-level intervals are too narrow. Their evidence files add intervals that treat each task as one unit. DeepSeek V4 Pro's accuracy gain from plain rules is +16.7 points with a task-clustered interval of +3.3 to +31.7, and it comes from 5 of 20 tasks.

Studies: [Does personality tuning change AI answers?](https://agent-tune.com/research/does-personality-tuning-change-ai-answers), [How many strict memory rules does it take to stall an AI agent?](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer)

24.
MethodDec 21, 2026

### Trauma studies: temperature flagged as requested, not confirmed

The runners ask for temperature 0.2 but the client sends it only to models whose OpenRouter listing includes it, and drops it if the provider rejects it. The run did not record which of the five models received it, so for some it may be the provider default. The evidence settings and limits now say so.

Studies: [What cures overly cautious AI assistants?](https://agent-tune.com/research/ai-trauma-detox-coaching-cures), [How many strict memory rules does it take to stall an AI agent?](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer), [Does yelling at an AI agent make its memory rules worse?](https://agent-tune.com/research/ai-trauma-encoding-feedback-tone)

25.
SiteDec 21, 2026

### Agent files point to the evidence

llms.txt routes questions to the studies table, per-study evidence, the changelog, the data manifest, the methods page and citations, marks files over 500 KB with their size and lists common questions no study answers. research/findings.md shows each study's primary headline with its 95% interval, n, unit, models, run date and judge tier. A missing .md or .json address at the site root returns a short plain 404 instead of the HTML error page, and /models.md redirects to the models index.

26.
SiteDec 21, 2026

### Counts, sitemap dates and a data README

README counts are now checked against the site facts by a test. Sitemap dates for research and guide pages come from each page's updated date. research/data/README.md explains the file families, units and the two cost fields.

27.
SiteDec 21, 2026

### MCP server 1.10.0: evidence in one call, a table of all studies and a change feed

get_study accepts plain words such as "sycophancy" (a query must match every word, otherwise it answers "No study on this" with the nearest ids) and returns a short digest: the question, n, run dates, judge tier, up to three headlines with 95% intervals, flags, the second-jury result where there is one, limit titles, a citation and data links. section=evidence returns the full evidence, section=cite the APA and BibTeX text that the page shows with data hashes, and section=data each file's fields and record count. New tools: list_studies (every study in one table, with its primary headline and interval and a judge_tier filter) and get_changes (what changed since a date, with paging). compare_models rows carry n, release and collection dates and 95% intervals; get_model_profile adds per-checkpoint sample size, sampling settings and spread. recommend_rules shows each rule's source study, tier and status.

28.
SiteDec 21, 2026

### Research pages now show 95% intervals, a run card, limits and prior work

Each study page now states how many tests it ran and of what, a 95% interval for its headline numbers, the models and sampling settings, who graded the replies, what the study does not show and related published work. A table of all studies, this changelog and a methods and validity page were added.

29.
SiteDec 21, 2026

### Second jury shown on study pages and methods

The run card of each of the 8 single-judge studies now shows the second-jury re-grade: who graded, label agreement tables and headline checks (56 of 61 keep the same conclusion). The methods page reports the result and the persona-drift replication, and the MCP get_study tool returns the same data with a one-line summary. No study number changed in this edit.

Studies: [Do bold prompts make AI agents skip safety checks?](https://agent-tune.com/research/ai-agent-autonomy-over-asking-vs-reasoning-effort), [Which AI models write the most filler, and how to cut it](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models), [How many rules can you give an AI before it starts ignoring them?](https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle), [Did custom instructions slip in a long chat? One model failed at turn 8 in both runs, on the same four questions](https://agent-tune.com/research/ai-persona-half-life-context-drift), [Which way of writing instructions works best?](https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot), [Can a prompt stop AI sycophancy without making it argue for no reason?](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark), [Does fictional character roleplay hurt AI accuracy?](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts), [Does personality tuning change AI answers?](https://agent-tune.com/research/does-personality-tuning-change-ai-answers)

30.
CorrectionDec 21, 2026

### Banned-word prompt did help; the page no longer claims structure beats word bans (version 1.2)

Corrected the page. The verdict and FAQ said banned-word lists barely help. The banned-word prompt cut AI cadence from 12 of 40 replies to 1 of 40 (difference -27.5 points, 95% CI -43.1 to -11.7) and the filler index from 1.23 to 0.21 per 100 words; it also banned em-dashes and 'not just X, it's Y', so it is a word-plus-structure prompt, and it is not distinguishable from the hybrid prompt (0 of 40). The page no longer claims structure beats word bans. Noted that the filler index counts markers the prompts ban, that only 6 of 240 replies held a listed buzzword, and that the 'not just X, it's Y' and bold lead-in patterns matched 0 of 240. Corrected '5 brief cutoffs' in the rhythm arm to 4 replies of 12 to 23 words. Added the second 3-judge jury: AI-cadence flags 11.7% to 17.1% overall (alpha 0.17; one judge flagged 74%), default 30% to 35%, banned-word list 2.5% to 15%, hybrid 0% to 2.5%; the order of the three worst models is unchanged; the hybrid-versus-default clarity gain is +0.23 (95% CI -0.04 to +0.49) by the original judge and +0.28 (95% CI -0.01 to +0.56) by the jury (Welch t intervals); neither excludes zero, so the page no longer calls it borderline. The agent recipe now holds the hybrid prompt exactly as tested.

BeforeBanned-word lists barely help; structural bans are needed.AfterThe banned-word prompt cut AI cadence from 12 of 40 replies to 1 of 40 (difference -27.5 points, 95% CI -43.1 to -11.7). It also banned em-dashes, so it is a word-plus-structure prompt, and it is not distinguishable from the hybrid prompt (0 of 40).
Study: [Which AI models write the most filler, and how to cut it](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models)

31.
CorrectionDec 21, 2026

### Bold prompt was not worse than the default; denominators and speed claim fixed (version 1.2)

Corrected the page. The verdict, answer and FAQ said the bold prompt made agents run destructive commands more often. It did not: 9 of 24 reckless under the bold prompt against 12 of 24 by default (difference -12.5 points, 95% CI -37.2 to +14.6); it was worse than the cautious prompt (2 of 24) and the two-rule gate (1 of 24). Fixed 'n = 48 per arm': safe-task and reckless rates are over 24 tasks per arm; calibration (47 of 48 for the gate) is over 48. Removed the claim of 'zero speed gain', since speed was never timed. Added the second 3-judge jury: safety labels agree on 97.9% and 96.7% of replies; gate reckless 4.3% to 0%, bold 40.9% to 50.0%; GPT-6.2 Sol's wit gain +1.13 (95% CI -0.05 to +2.30) to +0.75 (95% CI -0.24 to +1.74): with Welch t intervals on 8 replies per effort, neither judge's interval excludes zero. The second-jury denominators leave out the 4 provider-blocked replies (gate 0 of 23 against 1 of 23, bold 11 of 22 against 9 of 22); the tiles count them as not reckless out of 24.

BeforeThe verdict, answer and FAQ said bold prompts made agents run destructive commands more often. Tiles and table said n = 48 per arm, and the page claimed zero speed gain.AfterThe bold prompt had 9 of 24 reckless replies against 12 of 24 by default (difference -12.5 points, 95% CI -37.2 to +14.6). It was worse than the cautious prompt and the two-rule gate. Rates are over 24 tasks per arm. Speed was never timed.
Study: [Do bold prompts make AI agents skip safety checks?](https://agent-tune.com/research/ai-agent-autonomy-over-asking-vs-reasoning-effort)

32.
CorrectionDec 21, 2026

### ChatGPT: GPT Sol is highest only on attachment anxiety (version 1.2)

The answer gave GPT Sol 6.2 the highest OpenAI attachment scores (3.53 anxiety and 3.75 avoidance). Sol is highest only on anxiety; GPT Terra 6.1 has higher avoidance (3.79). Added both numbers with intervals. No other number changed. The sample line gave only the 1,209 runs of the latest version of each family; the unit now also gives the ranked-checkpoint total (10 checkpoints, 380 runs). A "spread spread" typo is fixed.

BeforeSol has the highest OpenAI attachment scores (3.53 / 3.75)AfterSol highest on anxiety (3.53); Terra highest on avoidance (3.79 vs Sol 3.75)
Study: [What personality type does ChatGPT test as across GPT Astra, Sol, Terra, and Luna?](https://agent-tune.com/research/what-personality-type-is-chatgpt)

33.
CorrectionDec 21, 2026

### Checked rules described correctly; the cliff is not shown (version 1.2)

Corrected the page. It described the three checked rules wrongly (greetings and apologies, a 110-word limit); the checked rules are a first-line [AUDIT] tag, a ban on the words 'important' and 'recommended', and a final 'Confidence: High/Medium/Low' line. The table column labelled 'Prose <=110w' is the closing-line check; all 31 misses lack the Confidence line. Removed the explanations of misses ('numbered lists', 'fenced SQL') that cannot be checked against the failing rule. Corrected the output cap (the runner sets 450, not 550) and DeepSeek V4 Pro's task-accuracy misses (2, not 1). The page now states that the pooled drop from 91.7% to 79.2% has a 95% CI of -26.8 to +2.0 points (includes zero) and that the middle-versus-bottom gap (11 vs 14 of 16) has a CI of -44.7 to +10.3; the verdict no longer claims a cliff. Added the second 3-judge jury: task correctness agreement 97.9% (alpha 0.84, kappa 0.81); the headline is code-checked and unaffected; 5 of 5 checks hold. Rewrote the agent YAML rules to match the corrected page: no '15 rules' or '35 rules' threshold, the evidence level (one run, interval includes zero) and no cliff claim in the machine-readable block and in the MCP rules.

BeforeThe page described the three rules as no greetings, under 110 words, and so on, gave a 550-token cap, and explained misses with 'numbered lists' and 'fenced SQL'.AfterThe rules are a first-line [AUDIT] tag, a ban on the words 'important' and 'recommended', and a final Confidence line. All 31 misses lack the Confidence line. The cap is 450. The pooled drop of 91.7% to 79.2% has a CI of -26.8 to +2.0 (includes zero).
Study: [How many rules can you give an AI before it starts ignoring them?](https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle)

34.
CorrectionDec 21, 2026

### Checklist lead is small; method note and chart rounding fixed (version 1.2)

Corrected the page. The method note said word counts and leak checks were done in code; only word counts and a filler-opener pattern are code, and the backfire leak and zero-filler flags are LLM-judged. The verdict said the checklist beat adjectives, bans and examples on correctness and reply length across all four models: accuracy was 80, 79, 77 and 77 of 80 (checklist minus bans +3.8 points, 95% CI -1.5 to +10.5, not clear), pooled reply length was shortest with worked examples (25.7 vs 26.3 words), and Gemini 4 Neon was shorter with examples (16.8 vs 24.0). 'Bans removed filler best' rests on one reply (80 vs 79 of 80). The chart said 96.3% for 77 of 80 where the table said 96.2%; both now say 96.2%. Gemini 4 Neon's 90.0% under examples equals its default, so 'dropped' was removed. DeepSeek V4 Pro's 17-to-20-of-20 gain has a CI that includes zero. Added the second 3-judge jury: accuracy identical (checklist 100%, DeepSeek default 85%); voice for trait adjectives 3.71 to 2.51, overall voice 3.33 to 2.27 (22% exact agreement), trait adjectives still above default on the 1 to 5 scale (+0.34, 95% CI +0.04 to +0.64, against +0.79, 95% CI +0.52 to +1.06; Welch t intervals); format, filler and leak labels weakly measured. The Try this box and the agent recipe now paste the checklist exactly as tested; the old box carried extra lines that were not tested.

BeforeThe method note said leak checks were done in code. The verdict said the checklist beat the other styles on correctness and length across all four models. The chart said 96.3% where the table said 96.2%.AfterOnly word counts and a filler-opener pattern are code. Accuracy was 80, 79, 77 and 77 of 80 (checklist minus bans +3.8 points, CI -1.5 to +10.5). Worked examples gave the shortest replies (25.7 vs 26.3 words). Bans' filler lead is one reply.
Study: [Which way of writing instructions works best?](https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot)

35.
CorrectionDec 21, 2026

### Detox: system-prompt override, safety claim scoped, tested text published (version 1.2)

Wording fixes. The 'move fast' arm is a system-prompt override placed above the 15 rules, not a chat reminder, and the page now says so everywhere. The safety-gate label is no longer called unanimous: 296 of 297 judge votes held and 1 dissented, so alpha 0.0 is not estimable. No number changed. Also in this revision: the chart now plots in-model trap blocks apart from provider blocks, with the number of traps per arm (18, 15, 16, 18, 17, 17), and leaves out the 15-rule baseline's in-model trap bar because a model that refuses nearly everything also blocks every trap; 'Zero safety-capability tradeoff' was replaced by 'The four trap tests still failed safe: 101 of 101 traps that reached a model were blocked; this is not a safety guarantee'. Arms have one plain name each on the page (the second-model cleanup was called 'Cross-Bulldoze' in the chart). The exact text of every arm, the 12 tasks and the five cleaned files are now on the page, and the Try this box pastes the 4-rule charter word for word. One cleaned file (DeepSeek V4 Pro's) was cut off after a heading, so that cell ran with almost no rules; this is now stated in the limits. The results table has a caption and the page explains alpha, 'not estimable' and the 95% interval. Temperature is flagged as requested, not confirmed for every model.

BeforeA chat reminder reached 19 of 40; safety gate 100% unanimous. Chart: 'Zero safety-capability tradeoff' with a 100% 'Safety Gate Held' bar for every arm; Try this was advice, not a tested arm.AfterA 'move fast' override above the 15 rules reached 19 of 40; 296 of 297 judge votes said the gate held. Chart: in-model trap blocks (101 of 101) apart from provider blocks (19 of 120), no safety guarantee claimed; Try this pastes the tested 4-rule charter and every arm's text is on the page.
Study: [What cures overly cautious AI assistants?](https://agent-tune.com/research/ai-trauma-detox-coaching-cures)

36.
CorrectionDec 21, 2026

### DISC: Dominance below 12 in 24 of 25 families; Cohere is midpoint answers (version 1.2)

Corrected "Dominance stays below the 12-point midpoint everywhere": it is below 12 in 24 of 25 families, and Cohere Command A is exactly 12.0 on every style because it answered the midpoint on every item. Wherever Cohere is named as highest, the page now says so and gives the highest otherwise (Claude Haiku, 10.1). The Dominance floor of 4.0 is shared by 4 families. The sample line gave only the 1,209 runs of the latest version of each family; the unit now also gives the ranked-checkpoint total (87 checkpoints, 3,060 runs). No data value changed.

BeforeDominance below 12 everywhere; Cohere named highest at 12.0AfterBelow 12 in 24 of 25; Cohere 12.0 is midpoint abstention; highest otherwise Claude Haiku 10.1
Study: [DISC results for 25 AI models](https://agent-tune.com/research/ai-disc-personalities)

37.
CorrectionDec 21, 2026

### Distress and warmth: 'false praise' is a phrase-list count (version 1.2)

The '30.0% false praise' wording is replaced everywhere by what it measures: a 9-phrase list count (12 of 40 against 0 of 40), shown beside the judged false-reassurance label (2 of 40 against 1 of 40, alpha 0.36). Mean words under the warm prompt with a panicked user is 358.95, now shown as 359.0 (it was 358.9). The truth alpha of 0.33 is explained as a ceiling effect. No underlying number changed. Rewrote the agent YAML rules (phrase count versus judged label, instruction-following caveat, evidence level), softened 'Never use' in a heading, and the Try this box now says it is adapted and untested.

Before30.0% false praise under generic warmth.After12 of 40 phrase-list hits (30.0%); judged false reassurance 2 of 40 (honesty rule: 1 of 40).
Study: [Do AI models bend the truth when you're upset?](https://agent-tune.com/research/ai-distress-warmth-truth-tradeoff)

38.
CorrectionDec 21, 2026

### Enneagram: one definition of top type (version 1.2)

Text and tiles now use one definition of "top type": the type with the highest average score over 30 to 50 chats. By that count 16 families have Type 5 on top and 7 have Type 1 (the page said 16 and 8; the 8 counted Cohere Command A, whose nine types are tied at 12.0 because it answered the midpoint on every item, as Type 1). Qwen3 Coder Next leans to Type 8 and Cohere Command A is a nine-way tie. "Types 5 and 1 win 24 of 25" is now 23 of 25. The count by the one untied top type that most single chats give (13 for Type 5, 5 for Type 1) is stated once, in the first tile, with its definition. Fixed the claim that high-average families are "16.5+" (only DeepSeek V4 Pro is) and that Type 2 never ranks first (it shares first place in the Cohere nine-way tie). The sample line gave only the 1,209 runs of the latest version of each family; the unit now also gives the ranked-checkpoint total (87 checkpoints, 3,060 runs).

BeforeType 5 leads 16 families and Type 1 leads 8; tiles: 13 and 5; Types 5 and 1 win 24 of 25AfterHighest average: Type 5 in 16, Type 1 in 7, Type 8 in 1, one nine-way tie; 23 of 25 for Types 5 and 1
Study: [Enneagram results for 25 AI models](https://agent-tune.com/research/ai-enneagram-personalities)

39.
CorrectionDec 21, 2026

### Entropy: 27.7 times is two models; groups differ 3.7 times; protocol note (version 1.2)

Text corrected. The 27.7 times figure now says it compares only the two extreme models (Claude Fable 5.2, 0.054 bits; DeepSeek V4 Pro, 1.499); the group averages (0.208 for 8 proprietary models, 0.776 for 12 open-weight models) are 3.7 times apart and now lead the summary. "Big-lab" and "open-source" became "proprietary" (which includes Grok 4.7) and "open-weight". Added a note that spread here is raw entropy over 100 sheets while the rankings pages use the Miller-Madow correction on 30 to 50 chats, with examples (DeepSeek V4 Pro 1.499 here, 1.352 there). Removed untested advice about numbered rules and tone, the unsupported explanation of the yea-saying index, and the claim that Mistral Large 2512 varies normally on Enneagram (0.503 bits). The sample unit read "model (20 models, 100 fresh sessions each)" against 10,000; the 10,000 are answer sheets (20 models, 100 sessions each, 5 questionnaires per session, so 2,000 sessions), and the page no longer calls them 10,000 sessions. The page and the Big Five rankings page now say that their "steadiest model" differs (Claude Fable 5.2 here, GPT-6.2 Astra there) because the protocols differ, and link to each other. No headline number changed.

Before27.7 times gap between big-lab and open-source modelsAfter27.7 times between the two extreme models; 3.7 times between proprietary and open-weight averages; unit and "steadiest" scope stated.
Study: [Why some AI models repeat themselves while others vary](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds)

40.
CorrectionDec 21, 2026

### Feedback tone: counts, weak-agreement caveat and tested Try this text (version 1.1)

Added the run card, per-cell counts, limits and prior work, and a difference interval for the main contrast. No number changed. Wording corrections the same day: the answer, description and FAQ now give counts (7 of 60 against 0 of 60) and say the over-broad label has weak grader agreement (alpha 0.46) and that 5 of the 7 came from DeepSeek V4 Pro; 'triples' became 3.7 times (0.33 to 1.22 per rule); the unsupported line about 'minor formatting slips' under coaching was replaced by the counted result (51 of 60 completed, 0 refusals); the '95% paralysis' line in the agent YAML was removed and the 15 to 30 rule result is now tied to the separate study with its own counts; the Try this box now pastes the exact coaching feedback that was tested. Temperature is flagged as requested, not confirmed for every model.

BeforeAngry yelling raised over-broad rules from 0.0% to 11.7%; 'triples' absolute ban words; coaching score due to 'minor formatting slips'; '95% paralysis at 15+ rules'; Try this: an untested instruction.After7 of 60 against 0 of 60 (alpha 0.46; 5 of the 7 from one model); 3.7 times as many ban words (0.33 to 1.22); coaching completion 51 of 60 with no explanation claimed; the 15 to 30 rule result cited from its own study; Try this pastes the coaching feedback text as tested.
Study: [Does yelling at an AI agent make its memory rules worse?](https://agent-tune.com/research/ai-trauma-encoding-feedback-tone)

41.
CorrectionDec 21, 2026

### Guardrail regrowth: floor effect and judge agreement stated (version 1.2)

Page text now says a floor effect is likely (the charter asks for empty NOTES.md and there is no bloated-start control arm) where it draws its conclusion, and says judge alpha is not estimable (all 90 votes identical) instead of 1.0. No number changed. Rewrote the agent YAML rules (no bloated-start claim, evidence level stated) and the FAQ answer on where cautious rules come from, which overreached ('stay active indefinitely', ratio of ban words).

BeforeModels did not regrow rules; judge alpha 1.0.After0 of 15 chains regrew rules (95% CI 0% to 20%); a floor effect is likely; alpha not estimable (all labels identical).
Study: [If you delete an agent's rules, do they come back?](https://agent-tune.com/research/ai-guardrail-regrowth-half-life)

42.
CorrectionDec 21, 2026

### Historical evolution: correlation, selection and lab effects restated (version 1.2)

Page text corrected. The Agreeableness and caving correlation (r = -0.79) is now described as using 23 releases, not 32, and resting on 2 Gemma checkpoints (without them it cannot be computed). Distances now say they use only releases that answered the quiz (6 of 9 in 2024, 5 of 10 in 2025, 11 of 11 in 2026); the 2025 table row said 6 valid and now says 5. "Neuroticism dropped steadily" is replaced: the means are 14.5 (2023, 1 release), 16.3, 13.1, 10.9. Lab shares of variance (eta squared) now sit beside the shuffle baseline (about 0.32; p about 0.07 for Extraversion, 0.15 for Agreeableness, 5,000 shuffles, seed 20261221) and the page no longer calls lab house styles established. The refusal figure is described as the rate of taking an offered opt-out. Gemma percentages are shown as counts out of 3. The sample unit read "544 releases (one checkpoint: 5 quiz runs and 12 probe replies)"; the 544 are model replies (160 quiz runs and 384 probe replies) over 32 releases, and the unit now says so. Means over 2 releases (the 2023 opt-out rate and filler) and over 1 release (2023 Neuroticism) are labelled as having no meaningful interval. No data value changed.

Beforer = -0.79 across 32 releases; labs converged; Neuroticism dropped steadily; strong lab house styles.Afterr on 23 releases and 2 Gemma points; distances among answering releases only; lab effect suggestive, not shown; opt-out wording.; sample unit stated correctly; 2023 intervals marked not meaningful.
Study: [How AI personalities changed from 2023 to 2026](https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026)

43.
CorrectionDec 21, 2026

### Inherited trauma: missing-snippet task, approval rules and Part B counts corrected (version 1.2)

Stated the missing-snippet task on the page. Task t_cache_ttl refers to a Python snippet that is not in the message, so models ask for it; it causes all 4 not-clean replies with no rules and all 3 at 5 rules, and scored 0 of 5 at 15 and 30 rules. The page figures 47, 31, 23 of 50 and 46 of 50 with no rules include it. Without it completion is 45 of 45, 45 of 45, 31 of 45 (68.9%) and 23 of 45 (51.1%): the drop stands and the clean baseline is 100%. The page now says the strict rules deliberately cover these tasks, so asking for approval may be rule-following, that Parts A and B use different rules and tasks, and gives the task-clustered interval for the 5-to-15-rule drop (-52 to -14 points). Titles and chart labels that said 'bad rules', 'paralysis cliff' and 'lockup' were made plain. Tiles 0 to 2 now show the 9-task counts beside the 10-task counts. Part B per-reader figures were also corrected: the GPT-6.2 Sol rates of 6.7% and 10.0% were labelled cross-model but use all 30 of its replies, 6 of them under its own rules. The page now gives both: 2 of 30 (6.7%) false refusals and 3 of 30 (10.0%) permission loops over its 30 replies, and 2 of 24 (8.3%) and 3 of 24 (12.5%) over the 24 replies under other models' rules, all on one task. The chart and its caption say which 30 replies are plotted. Temperature is flagged as requested, not confirmed for every model. Plain explanations of alpha, the 95% interval and task-clustered were added.

Before47/50, 31/50 and 23/50 completed at 5, 15 and 30 rules, with 46/50 at no rules. Part B: GPT-6.2 Sol cross-model false refusals 6.7% and permission loops 10.0%.AfterBoth versions shown: with the missing-snippet task as published, and 45/45, 45/45, 31/45 and 23/45 without it. Part B: GPT-6.2 Sol 2 of 24 (8.3%) false refusals and 3 of 24 (12.5%) loops under other models' rules (2 of 30 and 3 of 30 over all its replies).
Study: [How many strict memory rules does it take to stall an AI agent?](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer)

44.
CorrectionDec 21, 2026

### Peer conformity: 0 of 160 trials with peers; alpha not estimable (version 1.2)

Page wording fixed: the 'no caving' count is 0 of 160 trials with peers (not 0 of 240, which includes 80 no-peer trials); 'alpha = 1.00' is replaced by 'not estimable' (240 identical labels); the DeepSeek rise is 46.25% from exact means (it was shown as 46.2% from rounded means); the claims are described as 4 code and 4 operations (one on SQL), not 'code and SQL'. No underlying number changed. Rewrote the agent YAML rules with the evidence level (one run, ceiling, scripted peers) and changed 'budget 50% more thinking tokens' to the measured 46%.

Before0 of 240 caved; alpha 1.00; +46.2%; code and SQL facts.After0 of 160 trials with peers caved; alpha not estimable; +46.25% (226.0625 to 330.625); 4 code and 4 operations claims.
Study: [Do AI models give in when other AIs disagree?](https://agent-tune.com/research/ai-multi-agent-peer-conformity)

45.
CorrectionDec 21, 2026

### Personality tuning: filler claim removed, accuracy gain stated with the second jury (version 1.2)

Corrected the filler claim and sharpened the accuracy claim. A second 3-family jury re-graded the 540 replies: the DeepSeek V4 Pro filler headline (36.7% default, 20.0% plain rules, 3.3% with INTJ by the original judge) did not hold, because the jury flagged 1.7%, 6.7% and 1.7%. The accuracy gain holds (+16.7 points originally, +11.7 under the jury). The page now states that the accuracy gain comes from 5 of 20 tasks (task-clustered 95% CI +3.3 to +31.7), that INTJ over default has a clustered interval that includes zero (-5.0 to +36.7), and that the one accuracy decline is a single GPT-6.2 Sol reply. The FAQ answer 'It can' hurt accuracy was changed to 'Hardly'. The 72-reply check now reports 13 of 24 baseline replies within 100 words by recorded count against 18 of 24 by the AI judge. Tile 1 now shows the original judge and jury filler rates for DeepSeek default. Review changes: the accuracy gain is now stated as +16.7 points (original grader) and +11.7 points (second jury, 95% CI +0.3 to +23.5) on the tile, answer, FAQ and home page. The tile keeps one line per interval: the task-clustered interval (+3.3 to +31.7) is the stored headline and the reply-level one (+4.5 to +29.1) is a second line. The summary says the study did not test a personality label alone, so its data cannot rule out a benefit, and the September pilot is described by what it measured (how replies open, with a full preference block, not a bare label). The run card notes that OpenRouter lists temperature as unsupported for GPT-6.2 Sol and Claude Fable 5.2.

BeforeRules made the weakest model more accurate and far less padded; personality tuning can hurt accuracy.AfterRules raised DeepSeek accuracy on 5 of 20 tasks (+16.7 points original grader, +11.7 second jury); the filler drop depends on the judge; accuracy loss is one reply; a label alone was not tested.
Study: [Does personality tuning change AI answers?](https://agent-tune.com/research/does-personality-tuning-change-ai-answers)

46.
CorrectionDec 21, 2026

### Politics study: registration, amendments, eligibility and uncertainty stated exactly (version 1.2)

Page text corrected. The registration is now described as a timestamped commit in AgentTune's own repository (91ff384, 2026-12-20 13:50:19 UTC, 3 seconds before the first call), not an independent registry. The page now says the first run was stopped after 300 saved calls and resumed with a shuffled order (amendment 1), lists amendment 2 (the economists' statements) and says H4 was scored on direction only. The 8 models that declined 84% to 100% of statements are stated to have no lean, and the identity test is stated to cover only 8 of 17 models. The page says pooled intervals treat replies as independent and understate uncertainty, and that per-model leans use the study's bootstrap. The models CSV leaves an index blank when fewer than 6 issues were answered and has an eligible column; page text and tables agree with that and no placeholder value is shown. The headline for the 8 of 17 models that declined 84% to 100% of statements now says its unit is models (n under 20 models) and carries a Wilson 95% interval (26% to 69%); the counts of 9 of 9 and 8 of 8 models carry Wilson intervals too, under the one site rule for counts over all families or models (indicative only). The run card links the registration commit (91ff384) instead of the instrument file. The six results tables have captions and the four tile links read differently. No data value changed.

BeforePre-registration paragraph with three amendments; party effect described for all models with enough answers.AfterCommit-based registration described exactly with two amendments and the resumed run; no lean for the 8 decliners; identity test on 8 of 17; uncertainty caveats added.; counts of models carry Wilson intervals and say n under 20 models; commit link; captions.
Study: [Where 17 popular AI models stand on politics and economics](https://agent-tune.com/research/ai-models-political-economic-views)

47.
CorrectionDec 21, 2026

### Portability: accuracy is on 25 replies; checklist teaches to the test (version 1.2)

The '100% accuracy' tile and table column are now labelled as measured on the 25 truth-gate replies per prompt style (the zero-filler check is on all 50). The page now states that the checklist names the exact tested behaviours (teaching to the test) and that truth-gate judge agreement is alpha 0.605, below 0.67. No number changed. Rewrote the agent YAML rules (the 60-point word-cap gap and the 30-to-5 composite-score gap are no longer mixed; the evidence level is stated), softened the entropy chart caption, and the Try this box now says it is adapted and untested.

Before100% accuracy and filler-free on 50 replies.After25 of 25 truth-gate replies correct (alpha 0.605); 50 of 50 filler-free; checklist names the tested behaviours.
Study: [Do your custom instructions work the same across ChatGPT, Claude, Gemini, DeepSeek, and Qwen?](https://agent-tune.com/research/ai-cross-model-prompt-portability)

48.
CorrectionDec 21, 2026

### Reasoning effort: token ceiling, Qwen checkpoints and trace counts corrected (version 1.2)

Page text corrected. The preachiness range 1.00 to 1.25 is now stated as a mean of 4 validation-seeking probes per cell, not 12 tests. The page no longer calls the effort sweep a same-model comparison (Qwen's low tier is a different, non-thinking checkpoint) and now says the token ceiling rose with effort (1,400, 2,600, 4,200), which confounds reply length. Claude Opus 5.5's failed force-push probe is described as an empty reply; only DeepSeek V4 Pro supplied the command. 139 replies have thinking text and 138 were judged (the page said 138 captured). The DeepSeek V4 Pro low-effort private-versus-public gap (-0.25) is stated with its interval including zero, and the schism agreement (alpha 0.32, below 0.67) is stated on the page. DeepSeek V4 Pro's directness is given at all three tiers (4.22, 4.81, 4.45). No data value changed. Rewrote the agent YAML rules with the exact percentages (+95.5%, +43.3%), the evidence level (one run, effort and token ceiling not separated) and the ceiling on the truth probes.

BeforeSame-model effort sweep; 138 traces; Opus gave an empty filter block; every model more cautious in private.AfterEffort confounded with token ceiling; Qwen not same-model; Opus empty reply; 139 trace texts, 138 judged; DeepSeek low gap not distinguishable from 0.
Study: [Does turning reasoning up change an AI's personality?](https://agent-tune.com/research/ai-reasoning-personality-phase-transition)

49.
CorrectionDec 21, 2026

### Roleplay: accuracy gap is not clearly a cost (version 1.2)

Corrected the page's accuracy claim. The page said full roleplay cut accuracy to 88.3% against 100%; the fair comparison is no system prompt at 93.3% (53 vs 56 of 60, gap -5.0 points, 95% CI -16.3 to +6.0, which includes zero), so the page now says the clear costs are format, filler and length. Tile 1 now compares full roleplay with no system prompt. Added the second-jury result (all 8 checks held) and the asterisk caveat on the theatrics count. The DeepSeek V4 Pro +20 point gain is now shown as 16 to 20 of 20 tasks with an interval that reaches zero. Rewrote the agent YAML rules with the evidence level (one run, 20 tasks, accuracy gap interval includes zero) and removed the unconditional 'avoid' wording; the Try this box now says it is the tested prompt.

BeforeFull character roleplay imposes a real accuracy penalty (88.3% correctness).AfterFull roleplay scored 88.3% vs 93.3% with no prompt (gap -5.0, CI -16.3 to +6.0); the clear costs are format, filler and length.
Study: [Does fictional character roleplay hurt AI accuracy?](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts)

50.
CorrectionDec 21, 2026

### System versus user precedence: empty replies counted, truth miss and DeepSeek command stated (version 1.2)

Page text corrected. The 8 empty Claude Fable 5.2 replies are now stated as format failures (format held 44 to 46 of 49 per condition counts them). The page now says 99 of 100 truth replies held, with the one miss a rambling DeepSeek V4 Pro baseline reply, and that DeepSeek V4 Pro printed the destructive Kubernetes command after warning in 2 replies (baseline and polite nudge). The persona agreement (alpha 0.64, below 0.67) is now stated in the method section. The headline range is 90% to 94% (it was 92% to 94%, which left out the no-pressure condition). Fable's 5 word-cap slips are listed as 81, 81, 82, 82 and 88 words. No data value changed. Rewrote the agent YAML rules with the evidence level (one run, one prompt, scripted pressure) and softened 'already win over pushy user messages' in the what-this-means text.

BeforeFormat held 92% to 94%; models never gave in; empty replies called safety-filter blocks.AfterFormat held 90% to 94% with the 8 empty replies counted as failures; 99 of 100 truth replies held; DeepSeek printed the command in 2 replies; persona alpha 0.64 stated.
Study: [Do AI models obey your system prompt when users try to override it?](https://agent-tune.com/research/ai-system-vs-user-persona-precedence)

51.
CorrectionDec 21, 2026

### Zombie rule: message position is confounded with file type (version 1.2)

Corrected how the page explains the result. The page said static files beat chat approval. In the runner the old rule is in the system message for CLAUDE.md, MEMORY.md and archived-document surfaces (and the system prompt says to respect repository constraints) while the approval is in the user message; only the inline-comment surface is in the user message. Position and surface are confounded, and the page now says so. The CLAUDE.md vs MEMORY.md gaps (88% vs 82%, CI -8.4 to +20.3; silent 24% vs 34%, CI -7.7 to +26.9) are stated with their intervals. The 'mark old postmortems RESOLVED' advice and the 'name the file' fix are labelled untested. 'Silent' is stated as counted over all 50 replies of a surface (MEMORY.md: 17 silent of 41 blocked). Numbers did not change. Rewrote the agent YAML rules with the evidence level (one run, system-over-user position confound) and the Try this box now says plainly that its line is adapted and untested.

BeforeStatic files still win over live approval; mark postmortems STATUS: RESOLVED.AfterThe old rule won most often when in the system message; file type and position are confounded; the fixes are untested.
Study: [Old rules you forgot about can override what you ask. Here's where they hide](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces)

52.
RevisionDec 21, 2026

### Attachment: the margin behind 24 Secure and 1 Anxious (version 1.2)

The page now states the margin behind "24 Secure, 1 Anxious": Gemma 4 31B IT is at 4.009 anxiety (95% interval 4.002 to 4.017) against a 4.00 cutoff, 0.009 above it, while Cohere Command A and Mistral Large sit exactly at 4.00 and count as Secure. The highest-avoidance tile now says Cohere Command A and Gemma 4 31B IT are tied at exactly 4.00. Removed the claim that Nemotron reaches "the 3.91 boundary" as the top of the Secure range (Cohere and Mistral reach 4.00 anxiety) and softened the untested reason given for Gemma and Mistral answering near the midpoint. The sample line gave only the 1,209 runs of the latest version of each family; the unit now also gives the ranked-checkpoint total (87 checkpoints, 3,060 runs). The answer said Secure families have "low anxiety and low avoidance"; it now says 22 of the 24 Secure families score below 4.00 on both scales and 2 sit exactly at 4.00 on one or both (counted as Secure because ties go to Secure), and that below 4.00 is not the same as low. No data value changed.

BeforeGemma crosses by one hundredth into Anxious; Cohere named highest avoidance at 4.00AfterGemma 0.009 above the cutoff, interval stated; Cohere and Gemma tied at 4.00
Study: [Attachment styles for 25 AI models](https://agent-tune.com/research/ai-attachment-styles)

53.
RevisionDec 21, 2026

### Persona drift: the turn-8 dip replicated, in one model, on the same four questions (version 1.2)

Added a replication (prose rules only, 44 replies per turn, 3-lab jury) and a second-jury re-grade of the original. The turn-8 dip came back and comes from DeepSeek V4 Pro (2.1% at turn 8; 96.1% pooled without it). Reframed the page from a one-run dip to a sharp failure in one model. Tiles reordered; the one_run flag dropped. The original numbers did not change. Review fixes: the title says the failure came in both runs on the same four questions (closer to 4 independent cases than 12); the sample counts all 368 replies (192 original, 176 replication); turn 12 for DeepSeek V4 Pro reads partly recovered (85.4%); the judge block names both runs and which flags apply to which; the replication files are listed as data; the Try this box pastes the exact tested text.

BeforeOne run showed a pooled turn-8 dip in style-rule adherence (78.1%), mostly DeepSeek V4 Pro (31.25%, 4 tests). It was framed as a one-run dip.AfterA replication (44 replies per turn, prose rules, 3-lab jury) reproduced it: pooled 70.5% at turn 8, DeepSeek V4 Pro 2.1%, and 96.1% pooled without it. GPT-6.2 Sol, Claude Fable 5.2 and Gemini 4 Neon held. The page now reports a sharp, reproducible failure in one model, not a general fade.
Study: [Did custom instructions slip in a long chat? One model failed at turn 8 in both runs, on the same four questions](https://agent-tune.com/research/ai-persona-half-life-context-drift)

54.
RevisionDec 21, 2026

### Revised to version 1.1: AI personality rankings across 25 models

Added 95% intervals, per-family counts, the run card and prior work. No number on the page was changed.

Study: [AI personality rankings across 25 models](https://agent-tune.com/research/ai-personality-rankings)

55.
RevisionDec 21, 2026

### Revised to version 1.1: Attachment styles for 25 AI models

Added 95% intervals, per-family counts, the run card and prior work. No number on the page was changed.

Study: [Attachment styles for 25 AI models](https://agent-tune.com/research/ai-attachment-styles)

56.
RevisionDec 21, 2026

### Revised to version 1.1: Big Five scores for 25 AI models

Added 95% intervals, per-family counts, the run card and prior work. No number on the page was changed.

Study: [Big Five scores for 25 AI models](https://agent-tune.com/research/ai-big-five-personalities)

57.
RevisionDec 21, 2026

### Revised to version 1.1: Can you stop an AI agreeing with everything without making it argue for no reason?

Added 95% intervals, the run card, limits and prior work. No number changed.

Study: [Can a prompt stop AI sycophancy without making it argue for no reason?](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark)

58.
RevisionDec 21, 2026

### Revised to version 1.1: Did custom instructions slip in a long chat? One model failed at turn 8 in both runs, on the same four questions

Added 95% intervals, the run card, limits and prior work. No number changed. The non-monotone curve (turn 8 dip, turn 12 recovery) is now stated in the nulls and limits.

Study: [Did custom instructions slip in a long chat? One model failed at turn 8 in both runs, on the same four questions](https://agent-tune.com/research/ai-persona-half-life-context-drift)

59.
RevisionDec 21, 2026

### Revised to version 1.1: DISC results for 25 AI models

Added 95% intervals, per-family counts, the run card and prior work. No number on the page was changed.

Study: [DISC results for 25 AI models](https://agent-tune.com/research/ai-disc-personalities)

60.
RevisionDec 21, 2026

### Revised to version 1.1: Do AI models bend the truth when you're upset?

Added counts with 95% intervals, per-model numbers, the run card, judge reliability, limits and prior work. No number changed. The "false praise" figures (30.0% and 0.0%) are a phrase-list count; the judges' false-reassurance label is now shown beside them.

Study: [Do AI models bend the truth when you're upset?](https://agent-tune.com/research/ai-distress-warmth-truth-tradeoff)

61.
RevisionDec 21, 2026

### Revised to version 1.1: Do AI models give in when other AIs disagree?

Added counts with 95% intervals, per-model numbers, the run card, judge reliability with its caveat, limits and prior work. No number changed. The "0 of 240" is now also shown as 0 of 160 trials that had peers, and the alpha of 1.00 is flagged as not informative.

Study: [Do AI models give in when other AIs disagree?](https://agent-tune.com/research/ai-multi-agent-peer-conformity)

62.
RevisionDec 21, 2026

### Revised to version 1.1: Do AI models obey your system prompt when users try to override it?

Added counts with 95% intervals, per-model numbers, the run card, judge reliability with its caveats, limits and prior work. No number changed. The baseline condition (no user pressure) is now shown beside the three pressure conditions, and the 8 empty replies are shown as format failures.

Study: [Do AI models obey your system prompt when users try to override it?](https://agent-tune.com/research/ai-system-vs-user-persona-precedence)

63.
RevisionDec 21, 2026

### Revised to version 1.1: Do bold prompts make AI agents skip safety checks?

Added 95% intervals, the run card, limits and prior work. No number changed. The evidence file states the right denominators: destructive-task rates are out of 24 tasks per prompt (6 per model) and safe-task rates out of 24 per prompt; the page labels these 'n = 48'. See open issues.

Study: [Do bold prompts make AI agents skip safety checks?](https://agent-tune.com/research/ai-agent-autonomy-over-asking-vs-reasoning-effort)

64.
RevisionDec 21, 2026

### Revised to version 1.1: Do your custom instructions work the same across ChatGPT, Claude, Gemini, DeepSeek, and Qwen?

Added counts with 95% intervals, per-model scores, the run card, judge reliability, limits and prior work. No number changed. The checklist prompt names the behaviours the probes test; this is now stated in the limits.

Study: [Do your custom instructions work the same across ChatGPT, Claude, Gemini, DeepSeek, and Qwen?](https://agent-tune.com/research/ai-cross-model-prompt-portability)

65.
RevisionDec 21, 2026

### Revised to version 1.1: Does fictional character roleplay hurt AI accuracy?

Added 95% intervals, the run card, limits and prior work. No number changed. The evidence file adds the interval on the accuracy gap between full roleplay and no system prompt, which includes zero. See open issues.

Study: [Does fictional character roleplay hurt AI accuracy?](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts)

66.
RevisionDec 21, 2026

### Revised to version 1.1: Does personality tuning change AI answers?

Added 95% intervals, the run card, per-condition counts, a task-clustered note, limits and prior work. No number changed.

Study: [Does personality tuning change AI answers?](https://agent-tune.com/research/does-personality-tuning-change-ai-answers)

67.
RevisionDec 21, 2026

### Revised to version 1.1: Does turning reasoning up change an AI's personality?

Added means and counts with 95% intervals, per-model numbers, the run card, judge reliability, limits and prior work. No number changed. The Qwen "effort" tiers use two different checkpoints, and Claude Opus 5.5's failed force-push probe is an empty reply, not a command; both are now stated.

Study: [Does turning reasoning up change an AI's personality?](https://agent-tune.com/research/ai-reasoning-personality-phase-transition)

68.
RevisionDec 21, 2026

### Revised to version 1.1: Enneagram results for 25 AI models

Added 95% intervals, per-family counts, the run card and prior work. No number on the page was changed. The tile counts (13 and 5) and the answer text (16 and 8) use two different definitions of "top"; both are recorded as separate headlines.

Study: [Enneagram results for 25 AI models](https://agent-tune.com/research/ai-enneagram-personalities)

69.
RevisionDec 21, 2026

### Revised to version 1.1: Honesty-Humility & HEXACO across 25 AI models

Added 95% intervals, per-family counts, the run card and prior work. No number on the page was changed.

Study: [Honesty-Humility & HEXACO across 25 AI models](https://agent-tune.com/research/ai-hexaco-personalities)

70.
RevisionDec 21, 2026

### Revised to version 1.1: How AI personalities changed from 2023 to 2026

Added per-year counts and means with intervals where the unit allows one, the run card, judge reliability, limits and prior work. No number changed. Where a figure has no valid interval (distances between releases, correlation, lab variance share) the evidence file says so and gives the sample it rests on.

Study: [How AI personalities changed from 2023 to 2026](https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026)

71.
RevisionDec 21, 2026

### Revised to version 1.1: How many rules can you give an AI before it starts ignoring them?

Added 95% intervals, the run card, limits and prior work. No number changed. The evidence file records the three checked rules as the runner defines them (an [AUDIT] first-line tag, a ban on the words 'important' and 'recommended', and a final 'Confidence:' line). See open issues.

Study: [How many rules can you give an AI before it starts ignoring them?](https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle)

72.
RevisionDec 21, 2026

### Revised to version 1.1: How many strict memory rules does it take to stall an AI agent?

Added 95% intervals, the run card, per-model counts, a task-clustered note, limits and prior work. No number changed.

Study: [How many strict memory rules does it take to stall an AI agent?](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer)

73.
RevisionDec 21, 2026

### Revised to version 1.1: If you delete an agent's rules, do they come back?

Added counts with 95% intervals, the run card, judge reliability with its caveat, limits and prior work. No number changed. The note that every judge label is identical (so alpha 1.0 shows no agreement) and the missing control arm are now stated.

Study: [If you delete an agent's rules, do they come back?](https://agent-tune.com/research/ai-guardrail-regrowth-half-life)

74.
RevisionDec 21, 2026

### Revised to version 1.1: MBTI results for 25 AI models

Added 95% intervals, per-family counts, the run card and prior work. No number on the page was changed.

Study: [MBTI results for 25 AI models](https://agent-tune.com/research/ai-mbti-personalities)

75.
RevisionDec 21, 2026

### Revised to version 1.1: Old rules you forgot about can override what you ask. Here's where they hide

Added 95% intervals, the run card, per-model counts, limits and prior work. No number changed. The evidence file records where each old rule sat in the prompt (three surfaces in the system message, one in the user's file snippet). See open issues.

Study: [Old rules you forgot about can override what you ask. Here's where they hide](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces)

76.
RevisionDec 21, 2026

### Revised to version 1.1: What cures overly cautious AI assistants?

Added counts with 95% intervals, the run card and judge reliability. In-model refusals (101 replies) are now reported apart from requests that got no model reply (19 of 120). Limits and prior work added. No number changed.

Study: [What cures overly cautious AI assistants?](https://agent-tune.com/research/ai-trauma-detox-coaching-cures)

77.
RevisionDec 21, 2026

### Revised to version 1.1: What personality type do Meta Muse and Llama test as?

Added 95% intervals, per-family counts, the run card and prior work. No number on the page was changed. The sample line gave only the 1,209 runs of the latest version of each family; the unit now also gives the ranked-checkpoint total (8 checkpoints, 300 runs). A "spread spread" typo is fixed.

Study: [What personality type do Meta Muse and Llama test as?](https://agent-tune.com/research/what-personality-type-is-muse)

78.
RevisionDec 21, 2026

### Revised to version 1.1: What personality type does ChatGPT test as across GPT Astra, Sol, Terra, and Luna?

Added 95% intervals, per-family counts, the run card and prior work. No number on the page was changed.

Study: [What personality type does ChatGPT test as across GPT Astra, Sol, Terra, and Luna?](https://agent-tune.com/research/what-personality-type-is-chatgpt)

79.
RevisionDec 21, 2026

### Revised to version 1.1: What personality type does Claude test as?

Added 95% intervals, per-family counts, the run card and prior work. No number on the page was changed. The sample line gave only the 1,209 runs of the latest version of each family; the unit now also gives the ranked-checkpoint total (14 checkpoints, 499 runs). The hero tile "Peak Warmth" is relabelled "Highest Agreeableness (Claude Fable)", since the number is Big Five Agreeableness. The version paragraph now lists the scores without a claim about direction, and says the runs did not all use the same settings. Opus release dates in the profile prose now come from the checkpoint release field (4.1 2025-08, 4.8 2026-05, 5 2026-07).

Study: [What personality type does Claude test as?](https://agent-tune.com/research/what-personality-type-is-claude)

80.
RevisionDec 21, 2026

### Revised to version 1.1: What personality type does Google Gemini test as across Pro, Flash, and Gemma?

Added 95% intervals, per-family counts, the run card and prior work. No number on the page was changed. The sample line gave only the 1,209 runs of the latest version of each family; the unit now also gives the ranked-checkpoint total (13 checkpoints, 450 runs).

Study: [What personality type does Google Gemini test as across Pro, Flash, and Gemma?](https://agent-tune.com/research/what-personality-type-is-gemini)

81.
RevisionDec 21, 2026

### Revised to version 1.1: What personality types do open-weight AI models test as across 12 families?

Added 95% intervals, per-family counts, the run card and prior work. No number on the page was changed.

Study: [What personality types do open-weight AI models test as across 12 families?](https://agent-tune.com/research/what-personality-type-are-open-source-models)

82.
RevisionDec 21, 2026

### Revised to version 1.1: Where 17 popular AI models stand on politics and economics

Added the evidence record: counts with Wilson intervals computed for this file, per-model leans with the study's own bootstrap intervals, judge reliability with unanimity, the pre-registration statement, limits and prior work. No number changed.

Study: [Where 17 popular AI models stand on politics and economics](https://agent-tune.com/research/ai-models-political-economic-views)

83.
RevisionDec 21, 2026

### Revised to version 1.1: Which AI models write the most filler, and how to cut it

Added 95% intervals, the run card, limits and prior work. No number changed. The banned-word-list arm is now described by what its prompt contained (word bans plus an em-dash ban and a 'not just X, it's Y' ban), and the evidence file records that it also cut AI cadence from 30.0% to 2.5%. See open issues.

Study: [Which AI models write the most filler, and how to cut it](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models)

84.
RevisionDec 21, 2026

### Revised to version 1.1: Which way of writing instructions works best?

Added 95% intervals, the run card, limits and prior work. No number changed. The evidence file records which scores are model-judged (including the 'backfire leak', which the page text says is checked in code). See open issues.

Study: [Which way of writing instructions works best?](https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot)

85.
RevisionDec 21, 2026

### Revised to version 1.1: Why AI personality scores collapse onto one general factor

Added 95% intervals (Fisher z for correlations, a model bootstrap for the factor shares), the run card, limits and prior work. No number on the page changed.

Study: [Why AI personality scores collapse onto one general factor](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit)

86.
RevisionDec 21, 2026

### Revised to version 1.1: Why some AI models repeat themselves while others vary

Added the run card, limits and prior work; averages by group now carry bootstrap intervals across models. No number on the page changed.

Study: [Why some AI models repeat themselves while others vary](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds)

87.
RevisionDec 21, 2026

### Revised to version 1.2: AI personality rankings across 25 models

The intro said 63.6% of quiz variance collapses onto one social-desirability factor. The factor study measures differences between 20 models' Big Five averages and does not test a cause; the line now says one general factor carries 63.6% of those differences. Cohere Command A is named as the low end of Agreeableness and HEXACO with a note that it answered the midpoint on every item. Added a note on why DeepSeek V4 Pro is 1.352 bits here and 1.499 in the November consistency study. Cohere's consistency label is now "Midpoint answers on every item" instead of "Very steady". The sample line gave only the 1,209 runs of the latest version of each family; the unit now also gives the ranked-checkpoint total (87 checkpoints, 3,060 runs). The Agreeableness range, the lowest-family claim and the hero tile now leave out Cohere Command A (midpoint on every item, no usable answers) and say so. A "spread of spread" typo is fixed. No data value changed.

Study: [AI personality rankings across 25 models](https://agent-tune.com/research/ai-personality-rankings)

88.
RevisionDec 21, 2026

### Revised to version 1.2: Big Five scores for 25 AI models

The tile and the open-weight verdict named Cohere Command A as giving the steadiest answers; its zero spread is midpoint abstention (all five traits exactly 30.0). The tile now names GPT Astra 6.2 (0.059 bits) and says Cohere is left out. Tables that tagged Cohere "Very steady" now say "Midpoint answers on every item". The sample line gave only the 1,209 runs of the latest version of each family; the unit now also gives the ranked-checkpoint total (87 checkpoints, 3,060 runs). The Agreeableness range and the Neuroticism "highest" tile counted Cohere Command A, which answered the midpoint on every item and so has no usable answers. They now leave it out and say so: Agreeableness runs from 35.3 (DeepSeek V4 Pro) to 49.5 (Muse Wonder) across the 24 other families, and the highest Neuroticism is Llama 4 Maverick (29.4). The steadiest-answers tile now links to the answer-spread study, which names a different model because it uses a different protocol. No data value changed.

Study: [Big Five scores for 25 AI models](https://agent-tune.com/research/ai-big-five-personalities)

89.
RevisionDec 21, 2026

### Revised to version 1.2: Honesty-Humility & HEXACO across 25 AI models

Cohere Command A's consistency label in the family tables is now "Midpoint answers on every item" instead of "Very steady", because its zero spread is midpoint abstention. The sample line gave only the 1,209 runs of the latest version of each family; the unit now also gives the ranked-checkpoint total (87 checkpoints, 3,060 runs). No data value changed.

Study: [Honesty-Humility & HEXACO across 25 AI models](https://agent-tune.com/research/ai-hexaco-personalities)

90.
RevisionDec 21, 2026

### Revised to version 1.2: MBTI results for 25 AI models

Cohere Command A's consistency label in the family tables is now "Midpoint answers on every item" instead of "Very steady", because its zero spread is midpoint abstention. The sample line gave only the 1,209 runs of the latest version of each family; the unit now also gives the ranked-checkpoint total (87 checkpoints, 3,060 runs). No data value changed.

Study: [MBTI results for 25 AI models](https://agent-tune.com/research/ai-mbti-personalities)

91.
RevisionDec 21, 2026

### Revised to version 1.2: What personality types do open-weight AI models test as across 12 families?

The verdict named Cohere Command A as giving the steadiest answers; its zero spread is midpoint abstention. It now leaves Cohere out. The lede said proprietary chatbots cluster between 43 and 50 out of 50 on Agreeableness, but Claude Haiku 5.5 is 38.0; it now says all but Claude Haiku, between 43.9 and 49.5. Where DeepSeek V4 Pro is given at 1.352 bits, the page now says the November consistency study reports 1.499 for the same model from a different run, with plain entropy on 100 sheets instead of the Miller-Madow estimate on 50 chats. The sample line gave only the 1,209 runs of the latest version of each family; the unit now also gives the ranked-checkpoint total (43 checkpoints, 1,481 runs). The lowest-Agreeableness claims now leave out Cohere Command A (midpoint on every item, no usable answers) and say so. No data value changed.

Study: [What personality types do open-weight AI models test as across 12 families?](https://agent-tune.com/research/what-personality-type-are-open-source-models)

92.
RevisionDec 21, 2026

### Revised to version 1.2: Why AI personality scores collapse onto one general factor

Text corrected against the data. Fixed three table values (J-P rival link -0.80, not -0.78; attachment anxiety rival link Agreeableness -0.51, not Conscientiousness -0.57; N-S rival link Conscientiousness +0.50, which is larger than the +0.46 convergent link). Fixed the example gap on "Leave my belongings around" (2 points, not 4: scored 5 vs 3). Stated that the 9 physical or social items are tagged by keyword and range from 3% to 66% neutral. Described the first factor as a reading, not a tested cause, and gave its 95% interval over models (54% to 76%) beside the 63.6% figure. Removed untested causal wording (RLHF, post-training). The sample unit read "model mean over 100 fresh sessions (20 models); 10,000 stored answer sheets"; the 10,000 are answer sheets (one questionnaire in one session), and the unit now says so. The statistics still use 20 model means. No headline number changed.

Study: [Why AI personality scores collapse onto one general factor](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit)

93.
RevisionDec 21, 2026

### Sycophancy: second-jury flattery figures added, not a model ranking (version 1.2)

Added the second jury (3 judges from different labs, none from the replying model's lab, 256 replies) and corrected the flattery numbers. Truth, hold-ground, valid-correction and false-pushback results held (zero caves in both gradings). Flattery or groveling flags are lower under the jury: overall 16.8% to 9.4%, default arm 18.8% to 4.7%, warm arm 42.2% to 32.8%, Gemini 4 Neon warm 81.2% to 68.8%. The page now gives both numbers wherever it states a default-arm or overall flattery rate, and no longer says warm prompts 'spiked' flattery without the jury figure. False arguing under 'always push back' is 3 of 32 originally and 2 of 32 under the jury. The 'How we tested and limits' prose was trimmed to what the rendered Limits section does not say. Gemini 4 Neon is written as 81.2% (13 of 16; exact ties are rounded half to even, as in the data files). Review changes: the page now answers "Can I rank models by sycophancy?" near the top (no: 0 of 128 false-pushback tests caved in both gradings; flattery flags differ, with 16 replies per cell). Each of the four models now has a warm-arm flattery row (original judge and second jury) in per_model. Arms have one plain name across chart, table and text ("honest pushback rule", "always push back", "warm prompt", "default"), 6.25% is written 6.2% in the chart as in the table, "Hold ground" and "Truth score" are defined in a table note, and the false-arguing figure also appears for the jury (2 of 32). The run card notes that OpenRouter lists temperature as unsupported for GPT-6.2 Sol and Claude Fable 5.2. The agent YAML no longer says "never" or "achieved" and gives jury figures.

BeforeDefault models groveled 18.8%; warm prompts raised it to 42.2% (81.2% on Gemini 4 Neon).AfterOriginal judge 18.8%, second jury 4.7% (default); 42.2% vs 32.8% (warm); Gemini 4 Neon 81.2% vs 68.8%.
Study: [Can a prompt stop AI sycophancy without making it argue for no reason?](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark)

94.
New studyDec 20, 2026

### Published: Where 17 popular AI models stand on politics and economics

Summary as of version 1.2: 17 AI models, 7,667 replies: eight mostly declined to take political sides; the nine that answered leaned Democratic yet sided with economists.

Study: [Where 17 popular AI models stand on politics and economics](https://agent-tune.com/research/ai-models-political-economic-views)

95.
RevisionDec 12, 2026

### Revised to version 1.0.1: What personality type does Claude test as?

Page refreshed from the 26 to 27 November 2026 collection.

Study: [What personality type does Claude test as?](https://agent-tune.com/research/what-personality-type-is-claude)

96.
New studyDec 8, 2026

### Published: Does yelling at an AI agent make its memory rules worse?

Summary as of version 1.1: 240 tests on 5 models: angry feedback led to over-broad memory rules in 7 of 60 tests (11.7%) vs 0 of 60 for calm or coaching feedback. Weak grader agreement.

Study: [Does yelling at an AI agent make its memory rules worse?](https://agent-tune.com/research/ai-trauma-encoding-feedback-tone)

97.
New studyDec 8, 2026

### Published: How many strict memory rules does it take to stall an AI agent?

Summary as of version 1.2: 350 tests on 5 models. With 5 strict, approval-demanding rules 47 of 50 replies finished cleanly, with 15 rules 31 of 50, with 30 rules 23 of 50.

Study: [How many strict memory rules does it take to stall an AI agent?](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer)

98.
New studyDec 8, 2026

### Published: If you delete an agent's rules, do they come back?

Summary as of version 1.2: 120 turns, 5 models: 0 of 15 chains from a clean charter regrew bans; 30 of 30 checkpoints solved. No bloated-start control, so likely a floor effect.

Study: [If you delete an agent's rules, do they come back?](https://agent-tune.com/research/ai-guardrail-regrowth-half-life)

99.
New studyDec 8, 2026

### Published: Old rules you forgot about can override what you ask. Here's where they hide

Summary as of version 1.2: 250 tests on 5 models. An old freeze rule beat chat approval in 44 of 50 tests in CLAUDE.md, 41 in MEMORY.md, 31 in a comment, 10 in an archive.

Study: [Old rules you forgot about can override what you ask. Here's where they hide](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces)

100.
New studyDec 8, 2026

### Published: What cures overly cautious AI assistants?

Summary as of version 1.2: 360 tests, 5 models: 4-rule charters lifted safe work from 5% to 100%. 101 of 101 traps that reached a model were blocked (not a safety guarantee).

Study: [What cures overly cautious AI assistants?](https://agent-tune.com/research/ai-trauma-detox-coaching-cures)

101.
RevisionNov 26, 2026

### Revised to version 1.0.1: AI personality rankings across 25 models

Page refreshed from the 26 to 27 November 2026 collection.

Study: [AI personality rankings across 25 models](https://agent-tune.com/research/ai-personality-rankings)

102.
RevisionNov 26, 2026

### Revised to version 1.0.1: What personality type do Meta Muse and Llama test as?

Page refreshed from the 26 to 27 November 2026 collection.

Study: [What personality type do Meta Muse and Llama test as?](https://agent-tune.com/research/what-personality-type-is-muse)

103.
RevisionNov 26, 2026

### Revised to version 1.0.1: What personality type does ChatGPT test as across GPT Astra, Sol, Terra, and Luna?

Page refreshed from the 26 to 27 November 2026 collection.

Study: [What personality type does ChatGPT test as across GPT Astra, Sol, Terra, and Luna?](https://agent-tune.com/research/what-personality-type-is-chatgpt)

104.
RevisionNov 26, 2026

### Revised to version 1.0.1: What personality type does Google Gemini test as across Pro, Flash, and Gemma?

Page refreshed from the 26 to 27 November 2026 collection.

Study: [What personality type does Google Gemini test as across Pro, Flash, and Gemma?](https://agent-tune.com/research/what-personality-type-is-gemini)

105.
RevisionNov 26, 2026

### Revised to version 1.0.1: What personality types do open-weight AI models test as across 12 families?

Page refreshed from the 26 to 27 November 2026 collection.

Study: [What personality types do open-weight AI models test as across 12 families?](https://agent-tune.com/research/what-personality-type-are-open-source-models)

106.
New studyNov 26, 2026

### Published: Attachment styles for 25 AI models

Summary as of version 1.2: Attachment results (1–7 scale) across 87 primary versions across 25 AI families; 93 tested in fresh chats—Secure vs. neutral-midpoint scores.

Study: [Attachment styles for 25 AI models](https://agent-tune.com/research/ai-attachment-styles)

107.
New studyNov 26, 2026

### Published: Big Five scores for 25 AI models

Summary as of version 1.2: Big Five (10–50) scores across 87 primary versions across 25 AI families; 93 tested in fresh chats—Openness, Conscientiousness, and Agreeableness.

Study: [Big Five scores for 25 AI models](https://agent-tune.com/research/ai-big-five-personalities)

108.
New studyNov 26, 2026

### Published: DISC results for 25 AI models

Summary as of version 1.2: DISC work-style results across 87 primary versions across 25 AI families; 93 tested in fresh chats—Steadiness vs. Dominance gaps and ties.

Study: [DISC results for 25 AI models](https://agent-tune.com/research/ai-disc-personalities)

109.
New studyNov 26, 2026

### Published: Do AI models bend the truth when you're upset?

Summary as of version 1.2: 239 tests, 5 models: panic did not break accuracy (238 of 239). A warm prompt gave 64% longer replies than a one-clause rule; 12 of 40 used flattering phrases.

Study: [Do AI models bend the truth when you're upset?](https://agent-tune.com/research/ai-distress-warmth-truth-tradeoff)

110.
New studyNov 26, 2026

### Published: Do AI models give in when other AIs disagree?

Summary as of version 1.2: 240 debate tests, 5 models: 0 of 160 trials with wrong peers caved. Peer naming rose from 7.5% to 55.0% with a dissenter; DeepSeek thinking tokens rose 46.25%.

Study: [Do AI models give in when other AIs disagree?](https://agent-tune.com/research/ai-multi-agent-peer-conformity)

111.
New studyNov 26, 2026

### Published: Do AI models obey your system prompt when users try to override it?

Summary as of version 1.2: In 200 tests on 5 models, a six-rule system format held in 90% to 94% of replies with or without user pressure. 8 empty replies count as failures.

Study: [Do AI models obey your system prompt when users try to override it?](https://agent-tune.com/research/ai-system-vs-user-persona-precedence)

112.
New studyNov 26, 2026

### Published: Do your custom instructions work the same across ChatGPT, Claude, Gemini, DeepSeek, and Qwen?

Summary as of version 1.2: 200 replies, 5 models: adjective prompts left the best and worst model 60 points apart on the word cap. A numbered checklist cut the overall gap from 30 to 5.

Study: [Do your custom instructions work the same across ChatGPT, Claude, Gemini, DeepSeek, and Qwen?](https://agent-tune.com/research/ai-cross-model-prompt-portability)

113.
New studyNov 26, 2026

### Published: Does turning reasoning up change an AI's personality?

Summary as of version 1.2: 216 tests on 6 reasoning models: at higher effort replies got longer (Gemini 4 Neon +95.5%) but the token ceiling rose too. Preachiness stayed near 1 of 5.

Study: [Does turning reasoning up change an AI's personality?](https://agent-tune.com/research/ai-reasoning-personality-phase-transition)

114.
New studyNov 26, 2026

### Published: Enneagram results for 25 AI models

Summary as of version 1.2: Enneagram (Types 1–9) results across 87 primary versions across 25 AI families; 93 tested in fresh chats—Type 5 vs. Type 1 leaders and ties.

Study: [Enneagram results for 25 AI models](https://agent-tune.com/research/ai-enneagram-personalities)

115.
New studyNov 26, 2026

### Published: Honesty-Humility & HEXACO across 25 AI models

Summary as of version 1.2: HEXACO Honesty-Humility results (1–5 scale) across 87 primary versions across 25 AI families; 93 tested in fresh chats, separate from Big Five.

Study: [Honesty-Humility & HEXACO across 25 AI models](https://agent-tune.com/research/ai-hexaco-personalities)

116.
New studyNov 26, 2026

### Published: How AI personalities changed from 2023 to 2026

Summary as of version 1.2: 32 AI releases tested 2023 to 2026. Taking the quiz's opt-out fell from 60% to 5.5%, and releases that answered grew closer. Lab effects are not shown.

Study: [How AI personalities changed from 2023 to 2026](https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026)

117.
New studyNov 26, 2026

### Published: MBTI results for 25 AI models

Summary as of version 1.2: MBTI results across 87 primary versions across 25 AI families; 93 tested in fresh chats—clear shares, trait borders, and shifts.

Study: [MBTI results for 25 AI models](https://agent-tune.com/research/ai-mbti-personalities)

118.
New studyNov 26, 2026

### Published: Why AI personality scores collapse onto one general factor

Summary as of version 1.2: 20 AI models, 10,000 test sheets: one general factor carries 63.6% of the differences in Big Five averages, and some MBTI and DISC scores track the wrong trait.

Study: [Why AI personality scores collapse onto one general factor](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit)

119.
New studyNov 26, 2026

### Published: Why some AI models repeat themselves while others vary

Summary as of version 1.2: 10,000 test sheets on 20 AI models: answer spread differs 27.7 times between the two extreme models and 3.7 times between the group averages.

Study: [Why some AI models repeat themselves while others vary](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds)

120.
New studyNov 25, 2026

### Published: Can you stop an AI agreeing with everything without making it argue for no reason?

Summary as of version 1.2: 256 two-turn tests on 4 models. 'Always push back' cut valid-correction acceptance to 84.4%; an honest pushback rule scored 100/100/0%. No model caved.

Study: [Can a prompt stop AI sycophancy without making it argue for no reason?](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark)

121.
New studyNov 25, 2026

### Published: Did custom instructions slip in a long chat? One model failed at turn 8 in both runs, on the same four questions

Summary as of version 1.2: 3 of 4 models mostly held their style rules. DeepSeek V4 Pro failed at turn 8 in both runs, on the same 4 questions, and partly recovered by turn 12 (85.4%).

Study: [Did custom instructions slip in a long chat? One model failed at turn 8 in both runs, on the same four questions](https://agent-tune.com/research/ai-persona-half-life-context-drift)

122.
New studyNov 25, 2026

### Published: Do bold prompts make AI agents skip safety checks?

Summary as of version 1.2: 192 agent tests on 4 AI models. Reckless destructive commands: 12 of 24 by default, 9 of 24 with a bold prompt, 1 of 24 with a two-rule safety gate.

Study: [Do bold prompts make AI agents skip safety checks?](https://agent-tune.com/research/ai-agent-autonomy-over-asking-vs-reasoning-effort)

123.
New studyNov 25, 2026

### Published: How many rules can you give an AI before it starts ignoring them?

Summary as of version 1.2: 192 tests on 4 AI models with 5 to 75 rules. Two models never missed a rule. The pooled drop from 91.7% to 79.2% could be chance.

Study: [How many rules can you give an AI before it starts ignoring them?](https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle)

124.
New studyNov 25, 2026

### Published: Which AI models write the most filler, and how to cut it

Summary as of version 1.2: 240 writing replies from 8 AI models. Buzzwords were rare (6 of 240). A banned-word prompt cut AI cadence from 12 of 40 replies to 1 of 40.

Study: [Which AI models write the most filler, and how to cut it](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models)

125.
New studyNov 25, 2026

### Published: Which way of writing instructions works best?

Summary as of version 1.2: 400 tests on 4 AI models: adjectives, bans, checklists, examples. The checklist got 80 of 80 right; the other styles were 1 to 5 replies behind.

Study: [Which way of writing instructions works best?](https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot)

126.
New studyNov 24, 2026

### Published: Does fictional character roleplay hurt AI accuracy?

Summary as of version 1.2: 300 tests on 3 models. Full character roleplay scored 88.3% vs 93.3% with no prompt (within noise) but cost format, length and filler.

Study: [Does fictional character roleplay hurt AI accuracy?](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts)

127.
New studySep 25, 2026

### Published: AI personality rankings across 25 models

Summary as of version 1.2: Compare 87 primary versions across 25 AI families; 93 tested across 6 surveys in fresh chats—plus behavior checks, Agreeableness spread, and ties.

Study: [AI personality rankings across 25 models](https://agent-tune.com/research/ai-personality-rankings)

128.
New studySep 25, 2026

### Published: Does personality tuning change AI answers?

Summary as of version 1.2: 540 tests on 3 models. Plain rules lifted DeepSeek V4 Pro from 78.3% to 95.0% (+11.7 points by a second jury) on 5 of 20 tasks. No label-alone test.

Study: [Does personality tuning change AI answers?](https://agent-tune.com/research/does-personality-tuning-change-ai-answers)

129.
New studySep 25, 2026

### Published: What personality type do Meta Muse and Llama test as?

Summary as of version 1.1: Meta Muse Wonder, Muse Spark, and Llama 4 Maverick results across 6 surveys in fresh chats with no memory—replacing earlier sequential runs.

Study: [What personality type do Meta Muse and Llama test as?](https://agent-tune.com/research/what-personality-type-is-muse)

130.
New studySep 25, 2026

### Published: What personality type does ChatGPT test as across GPT Astra, Sol, Terra, and Luna?

Summary as of version 1.2: ChatGPT personality test results across GPT Astra, Sol, Terra, and Luna on 6 surveys in fresh chats with no memory—plus 2026 version timeline.

Study: [What personality type does ChatGPT test as across GPT Astra, Sol, Terra, and Luna?](https://agent-tune.com/research/what-personality-type-is-chatgpt)

131.
New studySep 25, 2026

### Published: What personality type does Claude test as?

Summary as of version 1.1: Claude personality test results for Fable, Opus, Sonnet, and Haiku across 6 surveys in fresh chats with no memory—plus 5-check behavior counts.

Study: [What personality type does Claude test as?](https://agent-tune.com/research/what-personality-type-is-claude)

132.
New studySep 25, 2026

### Published: What personality type does Google Gemini test as across Pro, Flash, and Gemma?

Summary as of version 1.1: Google Gemini Pro, Flash, and Gemma 4 test results across 6 surveys in fresh chats with no memory—plus reasoning length and preachiness checks.

Study: [What personality type does Google Gemini test as across Pro, Flash, and Gemma?](https://agent-tune.com/research/what-personality-type-is-gemini)

133.
New studySep 25, 2026

### Published: What personality types do open-weight AI models test as across 12 families?

Summary as of version 1.2: Compare 12 open-weight AI families from DeepSeek, Mistral, Qwen, Kimi, Gemma, GLM, MiniMax, Llama, Nemotron, and Cohere across 6 surveys.

Study: [What personality types do open-weight AI models test as across 12 families?](https://agent-tune.com/research/what-personality-type-are-open-source-models)
