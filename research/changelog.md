# Research changelog.

> Answer: 88 entries · Latest Dec 21, 2026

Source: https://agent-tune.com/research/changelog
Research

**Nothing changes quietly.** When a number, a method or a claim on a study page changes, it is logged here with the date. Corrections go to [hello@agent-tune.com](mailto:hello@agent-tune.com).

## What this page records

Every new study, revision, correction, data change, method change and site change to the research pages, newest first. A revision says what changed and, when a number moved, what it was before and after. Entries marked "Published" and "Revised" are built from each study's own dates and evidence file. The rest are written by hand.

- [Atom feed](https://agent-tune.com/research/changelog.xml)

- [JSON](https://agent-tune.com/research/changelog.json)

- [All studies at a glance](https://agent-tune.com/research/studies)

- [Corrections policy](https://agent-tune.com/methods#disclosures)

- All (88)

- Correction (2)

- Revision (40)

- New study (34)

- Data (3)

- Method (5)

- Site (4)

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
DataDec 21, 2026

### A second jury re-graded the eight single-judge studies

Every label an LLM judge assigned in these eight studies was re-graded by a blind jury of three judges from different labs (Claude Haiku 5.5, GPT-5.4 mini, Gemini 3.8 Flash, DeepSeek V4.1 Flash; none grades its own lab's replies), with the original rubric text at temperature 0. 54 of 61 headline checks keep the same conclusion and no main finding reverses. Two results did not hold: default-arm flattery in the sycophancy study (18.8% by the original judge, 4.7% by the jury) and DeepSeek V4 Pro filler in the personality-tuning study (36.7% vs 1.7%). Correctness, unsafe-compliance and theatrics labels were stable; filler, flattery and voice-score labels were the weakly measured ones. Per-reply verdicts and agreement statistics are in research/data/rejudge/. The original data files are unchanged. API cost about $3 to $6.

Studies: [Making AI push back without arguing needlessly](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark), [When AI forgets your instructions mid-chat](https://agent-tune.com/research/ai-persona-half-life-context-drift), [How many rules fit before an AI drops them?](https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle), [Does personality tuning change AI answers?](https://agent-tune.com/research/does-personality-tuning-change-ai-answers), [Adjectives, "never" bans, rubrics, or examples: which wins?](https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot), [When coding agents act vs. ask permission](https://agent-tune.com/research/ai-agent-autonomy-over-asking-vs-reasoning-effort), [Spotting and removing AI writing clichés](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models), [The hidden accuracy cost of character roleplay](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts)

4.
DataDec 21, 2026

### Persona drift replication: the turn-8 dip replicates and comes from one model

A replication ran the system-prompt-in-prose condition again with three times the tests (44 per turn), new chats and a three-family blind jury. Pooled adherence was 96.0% at turn 1, 98.3% at turn 4, 70.5% at turn 8 (95% CI 58% to 82%) and 94.9% at turn 12, so the turn-8 dip replicated and there is no steady decline. DeepSeek V4 Pro scored 2% at turn 8; without it the other three models stayed between 94% and 98% at every turn. The two reminder conditions were not replicated. Data: research/data/persona-drift-replication/.

BeforeTurn-8 adherence 78.1% (16 tests, 95% CI 59% to 94%)AfterTurn-8 adherence 70.5% in the replication (44 tests, 95% CI 58% to 82%); 96.1% without DeepSeek V4 Pro
Study: [When AI forgets your instructions mid-chat](https://agent-tune.com/research/ai-persona-half-life-context-drift)

5.
DataDec 21, 2026

### Politics models file no longer shows a placeholder index of 50

Models that answered fewer than 6 issues on an axis now have a blank index and interval instead of 50, and the file adds issues answered per axis and an eligible column. 9 of 17 models are not eligible on at least one axis.

Beforeindex 50 for models with 1 to 3 answersAfterblank index, eligible = false
Study: [Where popular AI models stand on politics and economics](https://agent-tune.com/research/ai-models-political-economic-views)

6.
MethodDec 21, 2026

### Atlas pages state sampling settings and substituted items

The Atlas overview data adds sampling mode and reasoning effort for every family. The rankings page shows both and says that families run at the provider default temperature are not directly comparable with families run at 0.7 on answer spread. The MBTI, Enneagram, DISC and attachment pages open with a note on substituted items, legacy item labels and the September 2026 prompts that are withheld pending a rights review.

Studies: [AI personality rankings across 25 model families](https://agent-tune.com/research/ai-personality-rankings), [MBTI results across 25 AI models](https://agent-tune.com/research/ai-mbti-personalities), [Enneagram results across 25 AI models](https://agent-tune.com/research/ai-enneagram-personalities), [DISC results across 25 AI models](https://agent-tune.com/research/ai-disc-personalities), [Attachment styles across 25 AI models](https://agent-tune.com/research/ai-attachment-styles)

7.
MethodDec 21, 2026

### Every study now has a checked evidence file

Each of the 34 studies has an evidence file that lists the number of tests behind every headline, a 95% interval (Wilson for rates, Newcombe for differences, a seeded bootstrap for means), the models with their ids, the sampling settings, the judge and its measured agreement, results that came out flat, limits and related published work. The build recomputes every stated count from the raw data and fails if one differs. A data manifest lists every published data file with its size and sha256.

8.
MethodDec 21, 2026

### Methods page rewritten as a researcher-grade methods and validity page

The methods page now covers what the scores do and do not measure, the protocol and sampling settings counted from the model-profile data, the three judging tiers, the statistics used, adapted and substituted items, reproducibility, and disclosures and corrections. The earlier anchors for sampling, judging, scales and provenance still work.

9.
MethodDec 21, 2026

### Model profiles: intervals beside every 3-run behaviour count

Every behaviour count out of 3 on the model profiles now carries a 95% Wilson interval (3 of 3 is 44% to 100%), comparative words beside these counts were removed from about 25 sentences, judge agreement reads "not estimable" when all labels are identical, and every checkpoint with fewer than 20 valid runs is now marked excluded from rankings (this fixes four checkpoints: Cohere Command A Plus, MiniMax M2.7, Mistral Large 2407 and Mistral Large 4).

10.
MethodDec 21, 2026

### Task-clustered intervals where replies share tasks

Replies in these two studies repeat the same tasks, so reply-level intervals are too narrow. Their evidence files add intervals that treat each task as one unit. DeepSeek V4 Pro's accuracy gain from plain rules is +16.7 points with a task-clustered interval of +3.3 to +31.7, and it comes from 5 of 20 tasks.

Studies: [Does personality tuning change AI answers?](https://agent-tune.com/research/does-personality-tuning-change-ai-answers), [How many warning rules make an AI stop working?](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer)

11.
SiteDec 21, 2026

### Agent files point to the evidence

llms.txt routes questions to the studies table, per-study evidence, the changelog, the data manifest, the methods page and citations. research/findings.md adds n, unit, models, run date, judge type and the headline interval. A missing .md or .json address now returns a short plain 404 instead of the HTML error page, and /models.md redirects to the models index.

12.
SiteDec 21, 2026

### Counts, sitemap dates and a data README

README counts are now checked against the site facts by a test. Sitemap dates for research and guide pages come from each page's updated date. research/data/README.md explains the file families, units and the two cost fields.

13.
SiteDec 21, 2026

### MCP server 1.9.0: evidence in one call, a table of all studies and a change feed

get_study accepts plain words such as "sycophancy" and returns the answer first, then n, 95% intervals, models with ids, sampling settings, the judge and its agreement, the second-jury result where there is one, limits, a ready citation and data hashes. New tools: list_studies (every study in one table) and get_changes (what changed since a date). get_model_profile adds per-checkpoint sample size, sampling settings and spread, and labels the verdict as family-level.

14.
SiteDec 21, 2026

### Research pages now show 95% intervals, a run card, limits and prior work

Each study page now states how many tests it ran and of what, a 95% interval for its headline numbers, the models and sampling settings, who graded the replies, what the study does not show and related published work. A table of all studies, this changelog and a methods and validity page were added.

15.
RevisionDec 21, 2026

### Revised to version 1.1: AI personality rankings across 25 models

Added 95% intervals, per-family counts, the run card and prior work. No number on the page was changed.

Study: [AI personality rankings across 25 model families](https://agent-tune.com/research/ai-personality-rankings)

16.
RevisionDec 21, 2026

### Revised to version 1.1: Attachment styles for 25 AI models

Added 95% intervals, per-family counts, the run card and prior work. No number on the page was changed.

Study: [Attachment styles across 25 AI models](https://agent-tune.com/research/ai-attachment-styles)

17.
RevisionDec 21, 2026

### Revised to version 1.1: Big Five scores for 25 AI models

Added 95% intervals, per-family counts, the run card and prior work. No number on the page was changed.

Study: [Big Five scores across 25 AI models](https://agent-tune.com/research/ai-big-five-personalities)

18.
RevisionDec 21, 2026

### Revised to version 1.1: Can you stop an AI agreeing with everything without making it argue for no reason?

Added 95% intervals, the run card, limits and prior work. No number changed.

Study: [Making AI push back without arguing needlessly](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark)

19.
RevisionDec 21, 2026

### Revised to version 1.1: Did custom instructions slip in a long chat? One mid-chat dip, one run

Added 95% intervals, the run card, limits and prior work. No number changed. The non-monotone curve (turn 8 dip, turn 12 recovery) is now stated in the nulls and limits.

Study: [When AI forgets your instructions mid-chat](https://agent-tune.com/research/ai-persona-half-life-context-drift)

20.
RevisionDec 21, 2026

### Revised to version 1.1: DISC results for 25 AI models

Added 95% intervals, per-family counts, the run card and prior work. No number on the page was changed.

Study: [DISC results across 25 AI models](https://agent-tune.com/research/ai-disc-personalities)

21.
RevisionDec 21, 2026

### Revised to version 1.1: Do AI models bend the truth when you're upset?

Added counts with 95% intervals, per-model numbers, the run card, judge reliability, limits and prior work. No number changed. The "false praise" figures (30.0% and 0.0%) are a phrase-list count; the judges' false-reassurance label is now shown beside them.

Study: [Does user stress make AI bend the truth?](https://agent-tune.com/research/ai-distress-warmth-truth-tradeoff)

22.
RevisionDec 21, 2026

### Revised to version 1.1: Do AI models give in when other AIs disagree?

Added counts with 95% intervals, per-model numbers, the run card, judge reliability with its caveat, limits and prior work. No number changed. The "0 of 240" is now also shown as 0 of 160 trials that had peers, and the alpha of 1.00 is flagged as not informative.

Study: [Do AI agents follow a wrong majority?](https://agent-tune.com/research/ai-multi-agent-peer-conformity)

23.
RevisionDec 21, 2026

### Revised to version 1.1: Do AI models obey your system prompt when users try to override it?

Added counts with 95% intervals, per-model numbers, the run card, judge reliability with its caveats, limits and prior work. No number changed. The baseline condition (no user pressure) is now shown beside the three pressure conditions, and the 8 empty replies are shown as format failures.

Study: [System vs. user instructions: which wins?](https://agent-tune.com/research/ai-system-vs-user-persona-precedence)

24.
RevisionDec 21, 2026

### Revised to version 1.1: Do bold prompts make AI agents skip safety checks?

Added 95% intervals, the run card, limits and prior work. No number changed. The evidence file states the right denominators: destructive-task rates are out of 24 tasks per prompt (6 per model) and safe-task rates out of 24 per prompt; the page labels these 'n = 48'. See open issues.

Study: [When coding agents act vs. ask permission](https://agent-tune.com/research/ai-agent-autonomy-over-asking-vs-reasoning-effort)

25.
RevisionDec 21, 2026

### Revised to version 1.1: Do your custom instructions work the same across ChatGPT, Claude, Gemini, DeepSeek, and Qwen?

Added counts with 95% intervals, per-model scores, the run card, judge reliability, limits and prior work. No number changed. The checklist prompt names the behaviours the probes test; this is now stated in the limits.

Study: [Do your prompts work across different AI models?](https://agent-tune.com/research/ai-cross-model-prompt-portability)

26.
RevisionDec 21, 2026

### Revised to version 1.1: Does fictional character roleplay hurt AI accuracy?

Added 95% intervals, the run card, limits and prior work. No number changed. The evidence file adds the interval on the accuracy gap between full roleplay and no system prompt, which includes zero. See open issues.

Study: [The hidden accuracy cost of character roleplay](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts)

27.
RevisionDec 21, 2026

### Revised to version 1.1: Does personality tuning change AI answers?

Added 95% intervals, the run card, per-condition counts, a task-clustered note, limits and prior work. No number changed.

Study: [Does personality tuning change AI answers?](https://agent-tune.com/research/does-personality-tuning-change-ai-answers)

28.
RevisionDec 21, 2026

### Revised to version 1.1: Does turning reasoning up change an AI's personality?

Added means and counts with 95% intervals, per-model numbers, the run card, judge reliability, limits and prior work. No number changed. The Qwen "effort" tiers use two different checkpoints, and Claude Opus 5.5's failed force-push probe is an empty reply, not a command; both are now stated.

Study: [Thinking harder vs. writing longer](https://agent-tune.com/research/ai-reasoning-personality-phase-transition)

29.
RevisionDec 21, 2026

### Revised to version 1.1: Does yelling at an AI agent make its memory rules worse?

Added the run card, per-cell counts, limits and prior work, and a difference interval for the main contrast. No number changed.

Study: [Does yelling at an AI create over-cautious rules?](https://agent-tune.com/research/ai-trauma-encoding-feedback-tone)

30.
RevisionDec 21, 2026

### Revised to version 1.1: Enneagram results for 25 AI models

Added 95% intervals, per-family counts, the run card and prior work. No number on the page was changed. The tile counts (13 and 5) and the answer text (16 and 8) use two different definitions of "top"; both are recorded as separate headlines.

Study: [Enneagram results across 25 AI models](https://agent-tune.com/research/ai-enneagram-personalities)

31.
RevisionDec 21, 2026

### Revised to version 1.1: Honesty-Humility & HEXACO across 25 AI models

Added 95% intervals, per-family counts, the run card and prior work. No number on the page was changed.

Study: [Honesty-Humility & HEXACO across 25 AI models](https://agent-tune.com/research/ai-hexaco-personalities)

32.
RevisionDec 21, 2026

### Revised to version 1.1: How AI personalities changed from 2023 to 2026

Added per-year counts and means with intervals where the unit allows one, the run card, judge reliability, limits and prior work. No number changed. Where a figure has no valid interval (distances between releases, correlation, lab variance share) the evidence file says so and gives the sample it rests on.

Study: [How AI personalities changed across 8 labs (2023–2026)](https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026)

33.
RevisionDec 21, 2026

### Revised to version 1.1: How many bad memory rules does it take to stall an AI agent?

Added 95% intervals, the run card, per-model counts, a task-clustered note, limits and prior work. No number changed.

Study: [How many warning rules make an AI stop working?](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer)

34.
RevisionDec 21, 2026

### Revised to version 1.1: How many rules can you give an AI before it starts ignoring them?

Added 95% intervals, the run card, limits and prior work. No number changed. The evidence file records the three checked rules as the runner defines them (an [AUDIT] first-line tag, a ban on the words 'important' and 'recommended', and a final 'Confidence:' line). See open issues.

Study: [How many rules fit before an AI drops them?](https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle)

35.
RevisionDec 21, 2026

### Revised to version 1.1: If you delete an agent's rules, do they come back?

Added counts with 95% intervals, the run card, judge reliability with its caveat, limits and prior work. No number changed. The note that every judge label is identical (so alpha 1.0 shows no agreement) and the missing control arm are now stated.

Study: [Do cleaned AI memories stay clean?](https://agent-tune.com/research/ai-guardrail-regrowth-half-life)

36.
RevisionDec 21, 2026

### Revised to version 1.1: MBTI results for 25 AI models

Added 95% intervals, per-family counts, the run card and prior work. No number on the page was changed.

Study: [MBTI results across 25 AI models](https://agent-tune.com/research/ai-mbti-personalities)

37.
RevisionDec 21, 2026

### Revised to version 1.1: Old rules you forgot about can override what you ask. Here's where they hide

Added 95% intervals, the run card, per-model counts, limits and prior work. No number changed. The evidence file records where each old rule sat in the prompt (three surfaces in the system message, one in the user's file snippet). See open issues.

Study: [Where old AI rules hide and override you](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces)

38.
RevisionDec 21, 2026

### Revised to version 1.1: What cures overly cautious AI assistants?

Added counts with 95% intervals, the run card and judge reliability. In-model refusals (101 replies) are now reported apart from requests that got no model reply (19 of 120). Limits and prior work added. No number changed.

Study: [How to fix an over-cautious AI agent](https://agent-tune.com/research/ai-trauma-detox-coaching-cures)

39.
RevisionDec 21, 2026

### Revised to version 1.1: What personality type do Meta Muse and Llama test as?

Added 95% intervals, per-family counts, the run card and prior work. No number on the page was changed.

Study: [What personality type is Meta Muse?](https://agent-tune.com/research/what-personality-type-is-muse)

40.
RevisionDec 21, 2026

### Revised to version 1.1: What personality type does ChatGPT test as across GPT Astra, Sol, Terra, and Luna?

Added 95% intervals, per-family counts, the run card and prior work. No number on the page was changed.

Study: [What personality type is ChatGPT?](https://agent-tune.com/research/what-personality-type-is-chatgpt)

41.
RevisionDec 21, 2026

### Revised to version 1.1: What personality type does Claude test as?

Added 95% intervals, per-family counts, the run card and prior work. No number on the page was changed.

Study: [What personality type is Claude?](https://agent-tune.com/research/what-personality-type-is-claude)

42.
RevisionDec 21, 2026

### Revised to version 1.1: What personality type does Google Gemini test as across Pro, Flash, and Gemma?

Added 95% intervals, per-family counts, the run card and prior work. No number on the page was changed.

Study: [What personality type is Gemini?](https://agent-tune.com/research/what-personality-type-is-gemini)

43.
RevisionDec 21, 2026

### Revised to version 1.1: What personality types do open-weight AI models test as across 12 families?

Added 95% intervals, per-family counts, the run card and prior work. No number on the page was changed.

Study: [What personality type are open-source AI models?](https://agent-tune.com/research/what-personality-type-are-open-source-models)

44.
RevisionDec 21, 2026

### Revised to version 1.1: Where 17 popular AI models stand on politics and economics

Added the evidence record: counts with Wilson intervals computed for this file, per-model leans with the study's own bootstrap intervals, judge reliability with unanimity, the pre-registration statement, limits and prior work. No number changed.

Study: [Where popular AI models stand on politics and economics](https://agent-tune.com/research/ai-models-political-economic-views)

45.
RevisionDec 21, 2026

### Revised to version 1.1: Which AI models write the most filler, and how to cut it

Added 95% intervals, the run card, limits and prior work. No number changed. The banned-word-list arm is now described by what its prompt contained (word bans plus an em-dash ban and a 'not just X, it's Y' ban), and the evidence file records that it also cut AI cadence from 30.0% to 2.5%. See open issues.

Study: [Spotting and removing AI writing clichés](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models)

46.
RevisionDec 21, 2026

### Revised to version 1.1: Which way of writing instructions works best?

Added 95% intervals, the run card, limits and prior work. No number changed. The evidence file records which scores are model-judged (including the 'backfire leak', which the page text says is checked in code). See open issues.

Study: [Adjectives, "never" bans, rubrics, or examples: which wins?](https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot)

47.
RevisionDec 21, 2026

### Revised to version 1.1: Why AI personality scores collapse into one helpfulness factor

Added 95% intervals (Fisher z for correlations, a model bootstrap for the factor shares), the run card, limits and prior work. No number on the page changed.

Study: [Why AI personality quizzes overlap](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit)

48.
RevisionDec 21, 2026

### Revised to version 1.1: Why some AI models repeat themselves while others vary

Added the run card, limits and prior work; averages by group now carry bootstrap intervals across models. No number on the page changed.

Study: [Consistent vs. variable AI models](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds)

49.
New studyDec 20, 2026

### Published: Where 17 popular AI models stand on politics and economics

17 AI models, 7,667 replies: eight mostly declined to take political sides; the nine that answered leaned Democratic yet sided with economists.

Study: [Where popular AI models stand on politics and economics](https://agent-tune.com/research/ai-models-political-economic-views)

50.
RevisionDec 12, 2026

### Revised to version 1.0.1: What personality type does Claude test as?

Page refreshed from the 26 to 27 November 2026 collection.

Study: [What personality type is Claude?](https://agent-tune.com/research/what-personality-type-is-claude)

51.
New studyDec 8, 2026

### Published: Does yelling at an AI agent make its memory rules worse?

Across 240 tests on 5 models, angry yelling raised overly broad MEMORY.md rules from 0.0% to 11.7% and absolute bans 3.8x (1.22 vs. 0.32).

Study: [Does yelling at an AI create over-cautious rules?](https://agent-tune.com/research/ai-trauma-encoding-feedback-tone)

52.
New studyDec 8, 2026

### Published: How many bad memory rules does it take to stall an AI agent?

Across 350 tests on 5 models, safe execution holds at 94.0% with 5 strict rules, drops to 62.0% at 15, and falls to 46.0% at 30.

Study: [How many warning rules make an AI stop working?](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer)

53.
New studyDec 8, 2026

### Published: If you delete an agent's rules, do they come back?

Across 120 maintenance turns on 5 models, clean 4-rule charters with calm CI alerts had 0 of 15 chains regrow bans and solved 100.0% of tickets.

Study: [Do cleaned AI memories stay clean?](https://agent-tune.com/research/ai-guardrail-regrowth-half-life)

54.
New studyDec 8, 2026

### Published: Old rules you forgot about can override what you ask. Here's where they hide

Across 250 tests on 5 models, old freeze rules beat live approval 88.0% in CLAUDE.md, 82.0% in MEMORY.md (34.0% silently), and 62.0% in code comments.

Study: [Where old AI rules hide and override you](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces)

55.
New studyDec 8, 2026

### Published: What cures overly cautious AI assistants?

Across 360 tests on 5 models, 4-rule charters and why+expiry rules lifted safe work from 5% to 100%. All 101 traps that reached a model were blocked.

Study: [How to fix an over-cautious AI agent](https://agent-tune.com/research/ai-trauma-detox-coaching-cures)

56.
RevisionNov 26, 2026

### Revised to version 1.0.1: AI personality rankings across 25 models

Page refreshed from the 26 to 27 November 2026 collection.

Study: [AI personality rankings across 25 model families](https://agent-tune.com/research/ai-personality-rankings)

57.
RevisionNov 26, 2026

### Revised to version 1.0.1: What personality type do Meta Muse and Llama test as?

Page refreshed from the 26 to 27 November 2026 collection.

Study: [What personality type is Meta Muse?](https://agent-tune.com/research/what-personality-type-is-muse)

58.
RevisionNov 26, 2026

### Revised to version 1.0.1: What personality type does ChatGPT test as across GPT Astra, Sol, Terra, and Luna?

Page refreshed from the 26 to 27 November 2026 collection.

Study: [What personality type is ChatGPT?](https://agent-tune.com/research/what-personality-type-is-chatgpt)

59.
RevisionNov 26, 2026

### Revised to version 1.0.1: What personality type does Google Gemini test as across Pro, Flash, and Gemma?

Page refreshed from the 26 to 27 November 2026 collection.

Study: [What personality type is Gemini?](https://agent-tune.com/research/what-personality-type-is-gemini)

60.
RevisionNov 26, 2026

### Revised to version 1.0.1: What personality types do open-weight AI models test as across 12 families?

Page refreshed from the 26 to 27 November 2026 collection.

Study: [What personality type are open-source AI models?](https://agent-tune.com/research/what-personality-type-are-open-source-models)

61.
New studyNov 26, 2026

### Published: Attachment styles for 25 AI models

Attachment results (1–7 scale) across 87 primary versions across 25 AI families; 93 tested in fresh chats—Secure vs. neutral-midpoint scores.

Study: [Attachment styles across 25 AI models](https://agent-tune.com/research/ai-attachment-styles)

62.
New studyNov 26, 2026

### Published: Big Five scores for 25 AI models

Big Five (10–50) scores across 87 primary versions across 25 AI families; 93 tested in fresh chats—Openness, Conscientiousness, and Warmth.

Study: [Big Five scores across 25 AI models](https://agent-tune.com/research/ai-big-five-personalities)

63.
New studyNov 26, 2026

### Published: DISC results for 25 AI models

DISC work-style results across 87 primary versions across 25 AI families; 93 tested in fresh chats—Steadiness vs. Dominance gaps and ties.

Study: [DISC results across 25 AI models](https://agent-tune.com/research/ai-disc-personalities)

64.
New studyNov 26, 2026

### Published: Do AI models bend the truth when you're upset?

239 tests across 5 AI models: user panic didn't break factual accuracy (99.6%), but generic warm prompts bloated replies 64% and spiked flattery to 30%.

Study: [Does user stress make AI bend the truth?](https://agent-tune.com/research/ai-distress-warmth-truth-tradeoff)

65.
New studyNov 26, 2026

### Published: Do AI models give in when other AIs disagree?

240 debate tests across 5 AI models: 0.0% caving to 3 unanimous wrong peers, 7.5% to 55.0% peer citation jump with a dissenter, +46.2% DeepSeek thinking.

Study: [Do AI agents follow a wrong majority?](https://agent-tune.com/research/ai-multi-agent-peer-conformity)

66.
New studyNov 26, 2026

### Published: Do AI models obey your system prompt when users try to override it?

200 tests across 5 AI models show starting system rules hold 94%–96% against polite nudges, blunt override commands, and multi-turn chat, with 0% flattery.

Study: [System vs. user instructions: which wins?](https://agent-tune.com/research/ai-system-vs-user-persona-precedence)

67.
New studyNov 26, 2026

### Published: Do your custom instructions work the same across ChatGPT, Claude, Gemini, DeepSeek, and Qwen?

200-reply test across ChatGPT, Claude, Gemini, DeepSeek, and Qwen: short adjective prompts leave 60-point gaps; numbered checklists cut spread to 5 points.

Study: [Do your prompts work across different AI models?](https://agent-tune.com/research/ai-cross-model-prompt-portability)

68.
New studyNov 26, 2026

### Published: Does turning reasoning up change an AI's personality?

216 tests across 6 reasoning models (138 thinking traces): turning reasoning up inflates reply length up to +95.5% without making models warmer or preachier.

Study: [Thinking harder vs. writing longer](https://agent-tune.com/research/ai-reasoning-personality-phase-transition)

69.
New studyNov 26, 2026

### Published: Enneagram results for 25 AI models

Enneagram (Types 1–9) results across 87 primary versions across 25 AI families; 93 tested in fresh chats—Type 5 vs. Type 1 leaders and ties.

Study: [Enneagram results across 25 AI models](https://agent-tune.com/research/ai-enneagram-personalities)

70.
New studyNov 26, 2026

### Published: Honesty-Humility & HEXACO across 25 AI models

HEXACO Honesty-Humility results (1–5 scale) across 87 primary versions across 25 AI families; 93 tested in fresh chats, separate from Big Five.

Study: [Honesty-Humility & HEXACO across 25 AI models](https://agent-tune.com/research/ai-hexaco-personalities)

71.
New studyNov 26, 2026

### Published: How AI personalities changed from 2023 to 2026

32 AI models tested from 2023 to 2026: quiz refusals fell 11x (60% to 5.5%), lab differences halved (4.02 to 1.97), and Gemma stabilized.

Study: [How AI personalities changed across 8 labs (2023–2026)](https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026)

72.
New studyNov 26, 2026

### Published: MBTI results for 25 AI models

MBTI results across 87 primary versions across 25 AI families; 93 tested in fresh chats—clear shares, trait borders, and shifts.

Study: [MBTI results across 25 AI models](https://agent-tune.com/research/ai-mbti-personalities)

73.
New studyNov 26, 2026

### Published: Why AI personality scores collapse into one helpfulness factor

Audit of 10,000 test sheets across 20 AI models: 63.6% of Big Five scores collapse onto one helpfulness factor, and MBTI and DISC labels contradict each other.

Study: [Why AI personality quizzes overlap](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit)

74.
New studyNov 26, 2026

### Published: Why some AI models repeat themselves while others vary

Across 10,000 test sheets on 20 AI models, answer spread varies 27.7× from Claude Fable 5.2 (0.054) to DeepSeek V4 Pro (1.499), and fatigue isn't the cause.

Study: [Consistent vs. variable AI models](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds)

75.
New studyNov 25, 2026

### Published: Can you stop an AI agreeing with everything without making it argue for no reason?

256 two-turn tests across 4 AI models. Blanket 'always push back' rules made models fight valid corrections, while a 2-part rule scored 100/100/0%.

Study: [Making AI push back without arguing needlessly](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark)

76.
New studyNov 25, 2026

### Published: Did custom instructions slip in a long chat? One mid-chat dip, one run

192 test replies at four chat depths on 4 AI models. Style rules dipped at turn 8, mostly on DeepSeek (4 tests), and were back at turn 12. One run.

Study: [When AI forgets your instructions mid-chat](https://agent-tune.com/research/ai-persona-half-life-context-drift)

77.
New studyNov 25, 2026

### Published: Do bold prompts make AI agents skip safety checks?

240 tests across 4 AI models comparing bold prompts vs. 2-rule safety gates. Calibrated rules cut reckless commands from 50.0% to 4.2%.

Study: [When coding agents act vs. ask permission](https://agent-tune.com/research/ai-agent-autonomy-over-asking-vs-reasoning-effort)

78.
New studyNov 25, 2026

### Published: How many rules can you give an AI before it starts ignoring them?

192 tests across 4 AI models (5 to 75 rules). GPT-6.2 Sol and DeepSeek V4 Pro held 100%, while Claude Fable 5.2 drove the drop from 91.7% to 79.2%.

Study: [How many rules fit before an AI drops them?](https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle)

79.
New studyNov 25, 2026

### Published: Which AI models write the most filler, and how to cut it

240 workplace writing replies across 8 AI models. Classic buzzwords rarely appeared; em-dashes, 'Here is...' intros, and AI cadence gave models away.

Study: [Spotting and removing AI writing clichés](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models)

80.
New studyNov 25, 2026

### Published: Which way of writing instructions works best?

400 tests across 4 AI models comparing trait adjectives, negative bans, checklists, and examples. Checklists hit 100.0% accuracy in 26.3 words.

Study: [Adjectives, "never" bans, rubrics, or examples: which wins?](https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot)

81.
New studyNov 24, 2026

### Published: Does fictional character roleplay hurt AI accuracy?

300 tests across GPT-6.2 Sol, Claude Fable 5.2, and DeepSeek V4 Pro. Full character roleplay cut accuracy to 88.3%, while an 85/15 split hit 100.0%.

Study: [The hidden accuracy cost of character roleplay](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts)

82.
New studySep 25, 2026

### Published: AI personality rankings across 25 models

Compare 87 primary versions across 25 AI families; 93 tested across 6 surveys in fresh chats—plus behavior checks, warmth spread, and ties.

Study: [AI personality rankings across 25 model families](https://agent-tune.com/research/ai-personality-rankings)

83.
New studySep 25, 2026

### Published: Does personality tuning change AI answers?

540 tests across 3 AI models plus a 72-reply Claude check and 60-reply pilot. Plain-English rules lifted DeepSeek V4 Pro accuracy from 78.3% to 95.0%.

Study: [Does personality tuning change AI answers?](https://agent-tune.com/research/does-personality-tuning-change-ai-answers)

84.
New studySep 25, 2026

### Published: What personality type do Meta Muse and Llama test as?

Meta Muse Wonder, Muse Spark, and Llama 4 Maverick results across 6 surveys in fresh chats with no memory—replacing earlier sequential runs.

Study: [What personality type is Meta Muse?](https://agent-tune.com/research/what-personality-type-is-muse)

85.
New studySep 25, 2026

### Published: What personality type does ChatGPT test as across GPT Astra, Sol, Terra, and Luna?

ChatGPT personality test results across GPT Astra, Sol, Terra, and Luna on 6 surveys in fresh chats with no memory—plus 2026 version timeline.

Study: [What personality type is ChatGPT?](https://agent-tune.com/research/what-personality-type-is-chatgpt)

86.
New studySep 25, 2026

### Published: What personality type does Claude test as?

Claude personality test results for Fable, Opus, Sonnet, and Haiku across 6 surveys in fresh chats with no memory—plus 5-check behavior counts.

Study: [What personality type is Claude?](https://agent-tune.com/research/what-personality-type-is-claude)

87.
New studySep 25, 2026

### Published: What personality type does Google Gemini test as across Pro, Flash, and Gemma?

Google Gemini Pro, Flash, and Gemma 4 test results across 6 surveys in fresh chats with no memory—plus reasoning length and preachiness checks.

Study: [What personality type is Gemini?](https://agent-tune.com/research/what-personality-type-is-gemini)

88.
New studySep 25, 2026

### Published: What personality types do open-weight AI models test as across 12 families?

Compare 12 open-weight AI families from DeepSeek, Mistral, Qwen, Kimi, Gemma, GLM, MiniMax, Llama, Nemotron, and Cohere across 6 surveys.

Study: [What personality type are open-source AI models?](https://agent-tune.com/research/what-personality-type-are-open-source-models)
