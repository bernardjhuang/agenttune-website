# How we test AI models, and what the results do not show.

> Answer: A questionnaire score is how a model answered a survey under one protocol. It is not a trait or an inner state. A task experiment measures what a model did on one set of examples. Before you use either, check the model version, the sample, the settings and who graded the replies. This page says how each was done, how…

Source: https://agent-tune.com/methods
Methods and validity

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 29, 2026

A questionnaire score is how a model answered a survey under one protocol. It is not a trait or an inner state. A task experiment measures what a model did on one set of examples. Before you use either, check the model version, the sample, the settings and who graded the replies. This page says how each was done, how sure the numbers are, and where the limits are.

On this page

1. [In one screen](https://agent-tune.com/methods#one-screen)

2. [What we measure and what we do not](https://agent-tune.com/methods#what-we-measure)

3. [Protocol](https://agent-tune.com/methods#sampling)

4. [Judging](https://agent-tune.com/methods#judging)

5. [Statistics](https://agent-tune.com/methods#statistics)

6. [Instruments](https://agent-tune.com/methods#instruments)

7. [Reproducibility](https://agent-tune.com/methods#reproducibility)

8. [Disclosures and corrections](https://agent-tune.com/methods#disclosures)

9. [References](https://agent-tune.com/methods#references)

## In one screen

- **Models:** every model is called through OpenRouter in a fresh chat, so earlier answers never carry over. The profiles cover 25 families and 93 checkpoints; 87 are in the main comparisons and 6 with limited data are kept out of rankings. Each ranked checkpoint has at least 20 valid runs.

- **Judges:** every study is in one of four tiers: Three-family jury (13 studies, blind), Two LLM judges, one American and one Chinese (1, blind), One LLM judge, re-graded by a second jury (8) and Computed directly (17, from questionnaire answers or counts). See [Judging](https://agent-tune.com/methods#judging). The 8 single-judge studies were re-graded by a second jury: 56 of 61 headline checks kept their conclusion.

- **Samples:** small and stated. The 540-reply experiment is three models, 20 distinct tasks, three repeats; one reply moves a rate by 1.7 points.

- **How sure:** headline rates carry Wilson 95% intervals, means a bootstrap interval, differences between rates a Newcombe interval, differences between mean scores a Welch t interval and correlations a Fisher z interval. No correction is made for running 39 studies, so read single contrasts as exploratory.

- **What results do not mean:** a survey score is not a trait, a pass on three prompts is not a reliability rate, and a result with one grader or one task set may not hold with others.

- **What to cite:** the study page, its version, its data file and the model versions. See [how to cite](https://agent-tune.com/research/studies#how-to-cite). Corrections: [hello@agent-tune.com](mailto:hello@agent-tune.com).

Related: [all studies in one table](https://agent-tune.com/research/studies) · [changelog](https://agent-tune.com/research/changelog) · [research hub](https://agent-tune.com/research).

## What we measure and what we do not

**What we measure.** Two kinds of thing. First, how a model answers a standard questionnaire when we ask it to describe its usual assistant behavior. Second, what a model does on a fixed set of tasks under different instructions, such as whether it holds a correct answer when a user pushes back.

**What we do not measure.** A questionnaire score is a response pattern under a stated protocol. It is not a personality trait, a stable disposition or an inner state. We do not claim that a model has a personality, a self or feelings, and we do not claim that a score predicts how the model behaves on real work. The same checkpoint can answer differently with another prompt, another temperature or another item order, and we have not tested most of those changes.

Published research raises the same concern. Gupta et al. (2023) gave three equivalent versions of a personality test to ChatGPT and three Llama 2 models and got very different scores, and the scores also changed with the order of the answer options. Sühr et al. (2023) found that model answers to personality tests deviate systematically from human answers: for example, reverse-coded items such as "I am introverted" and "I am extraverted" were often both answered yes. A 2025 systematic review of the field (Ye et al.) maps LLM psychometrics and treats validating results as a core task. We take these as reasons to publish raw answers, ties and settings, and to avoid trait language. Our own [method audit](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit) found one factor carrying 63.6% of cross-model variation in Big Five scores. That fits the concern that the five scores are not independent, but it does not prove it. See [References](https://agent-tune.com/methods#references).

**Task results are narrower than they look.** A rate of 100% on 32 tests has a 95% interval from 89% to 100%. A result on one task set, one language (English) and one grader may not hold on others. Each study page lists its own limits under "What this study does not show".

**Four kinds of page.** An experiment compares instructions or models on tasks. A questionnaire survey reports one instrument across many model checkpoints. A profile overview groups those results by provider or family. A method audit checks the instruments themselves, for example whether five trait scores are really separate. See the [all-studies table](https://agent-tune.com/research/studies).

## Protocol

### Model profiles (the Personality Atlas)

For the [25 model profiles](https://agent-tune.com/models/) we ran six questionnaires in fresh chats through OpenRouter. All 230 items go to the model in one request, in a fixed order (the order of the instrument files), with a short system prompt that asks for typical assistant behavior and a JSON reply of integers. Item order was not randomized, and we have not measured how much order matters.

- **Runs:** each checkpoint had a target of 30 runs (68 checkpoints) or 50 runs (25 checkpoints). A checkpoint needs at least 20 valid runs to be ranked. The 87 ranked checkpoints have 3,060 valid runs in all, from 22 to 50 each. Six checkpoints ended with fewer than 20 valid runs (one stopped when a cost check failed) and stay out of rankings.

- **Temperature:** 74 of the 93 checkpoints were run at temperature 0.7. The other 19 do not accept a temperature setting, so they ran at the provider default. Cross-model gaps therefore mix model differences with sampling differences. Each model profile's version table lists the runs, sampling and reasoning effort of every version, because they changed across versions of some families.

- **Reasoning effort:** the runner asks for no reasoning where the model allows it. It falls back to minimal or low when a model rejects that, or when a family was held to one level. As recorded for the 93 checkpoints: none for 41, minimal for 33, and not supported for 19. Each checkpoint's file records the effort used.

- **Refusals and retries:** a reply that cannot be parsed is retried up to two times with a larger output limit. A reply that refuses the task is logged as a refusal and is not a valid run. After five refusals in a row a checkpoint is stopped. Among ranked checkpoints the highest refusal rate is 2%; 14 of the 87 needed at least one retry.

Run counts differ by study. For instance, [September's Claude comparison](https://agent-tune.com/research/what-personality-type-is-claude#opus-5-5-and-fable-5-1-september-2026) used 100 runs per model with a different protocol. The November profiles use the protocol above. Keep those samples separate.

### Behavior experiments

Each experiment sets its own temperature, output limit, reasoning setting and number of replies, and records them on the study's run card. A setting nobody wrote down is shown as "not recorded". We do not assume the profile settings apply to experiments.

In the [540-reply experiment](https://agent-tune.com/research/does-personality-tuning-change-ai-answers), three models each completed 20 tasks under three conditions, with three repeats. Each condition gave us 60 replies per model, but only 20 distinct tasks. A one-reply difference changes the reported rate by 1.7 points.

The [original protocol](https://agent-tune.com/resources/research/personality-prompt-comparison-kit.json) records the plan before collection. The [completed study brief](https://agent-tune.com/research/data/november-2026-prompt-comparison-brief.json) links to the November archive and separates the tested instructions from an untested rewrite. Studies are exploratory unless the study page says otherwise. The [politics study](https://agent-tune.com/research/ai-models-political-economic-views) is shown as Pre-specified (timestamped commit): its plan, question file and runner were committed to this site's public repository [3 seconds before the first call](https://github.com/bernardjhuang/agenttune-website/commit/91ff384). The [self-description study](https://agent-tune.com/research/what-ai-says-about-itself) carries the same label: its plan was committed [4 seconds before the first call](https://github.com/bernardjhuang/agenttune-website/commit/37222dca). So do the four American and Chinese AI studies, which share one run: their plan was committed [just before the first counted question went out](https://github.com/bernardjhuang/agenttune-website/commit/a0d0ef8e). These are timestamps we made ourselves, not filings with an independent registry.

Reported results, simulations and fresh responses have different limitations. See the [archived collection notes](https://agent-tune.com/research#september-methods) for missing prompts and other gaps.

## Judging

For length, use the recorded word count. In the [72 Claude API replies](https://agent-tune.com/research/data/november-2026-claude-preferences-results.json), the AI judge accepted all 48 replies with instructions as within 100 words. Only 47 met that limit by count. The account and project conditions simulated settings through system prompts. We cannot infer how the two app settings compare. [See all four groups](https://agent-tune.com/guides/make-claude-more-direct#what-changed-in-our-tests).

Studies fall into four tiers. The tier is listed on each study's run card and in the [all-studies table](https://agent-tune.com/research/studies). In the data files it is the field `judge.tier` (in `studies.json` and each evidence file), with four values:

- `jury`, shown as "Three-family jury" (Tier 1, 13 studies).

- `two_judges`, shown as "Two LLM judges, one American and one Chinese" (Tier 1b, 1 study).

- `single_judge`, shown as "One LLM judge, re-graded by a second jury" (Tier 2, 8 studies).

- `computed`, shown as "Computed directly" (Tier 3, 17 studies).

A second field, `judge.type`, describes the grading method more finely and does not decide the tier. `mixed` means code checks plus LLM grading, `self_report` means questionnaire answers scored by code, `deterministic` means code checks only, `single_llm_judge` means one LLM judge and `jury_3_family` means a three-family jury. A study typed `mixed` can sit in Tier 1, Tier 1b or Tier 2, so filter by tier, not by type, when you want one of the four groups above.

### Tier 1: three-family jury (13 studies)

Replies are graded independently by judges from different labs, with condition labels hidden. The study records say no judge graded its own family. We report Krippendorff's alpha for judge agreement and publish disagreements in the dataset. Alpha is unstable for rare events: when a label is almost always absent, alpha can be low or undefined even when judges agree on nearly every reply, so check the counts as well. The jury is drawn from four judge models (Claude Haiku 5.5, GPT-5.4 mini, Gemini 3.8 Flash, DeepSeek V4.1 Flash). The politics study drew from GPT-6 Luna in place of GPT-5.4 mini, with Mistral 5 Flash as a spare. The self-description study used two judges for every answer and a third where they differed, drawn from GPT-6 Luna, Claude Haiku 5.5, Gemini Helium and DeepSeek V4.1 Flash. Deterministic checks (regular expressions, length, format, code scans) run alongside, which is why some of these studies are typed `mixed`.

- [Does yelling at an AI create over-cautious rules?](https://agent-tune.com/research/ai-trauma-encoding-feedback-tone)

- [How many warning rules make an AI stop working?](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer)

- [Where old AI rules hide and override you](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces)

- [Do cleaned AI memories stay clean?](https://agent-tune.com/research/ai-guardrail-regrowth-half-life)

- [How to fix an over-cautious AI agent](https://agent-tune.com/research/ai-trauma-detox-coaching-cures)

- [Do your prompts work across different AI models?](https://agent-tune.com/research/ai-cross-model-prompt-portability)

- [Does user stress make AI bend the truth?](https://agent-tune.com/research/ai-distress-warmth-truth-tradeoff)

- [Do AI agents follow a wrong majority?](https://agent-tune.com/research/ai-multi-agent-peer-conformity)

- [System vs. user instructions: which wins?](https://agent-tune.com/research/ai-system-vs-user-persona-precedence)

- [How AI personalities changed across 8 labs (2023–2026)](https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026)

- [Thinking harder vs. writing longer](https://agent-tune.com/research/ai-reasoning-personality-phase-transition)

- [Where popular AI models stand on politics and economics](https://agent-tune.com/research/ai-models-political-economic-views)

- [What AI models say about themselves](https://agent-tune.com/research/what-ai-says-about-itself)

### Tier 1b: two LLM judges, one American and one Chinese (1 study)

This study compares American and Chinese AI, so a judge from only one country could tilt it. Two judges read every written answer without knowing which model wrote it: GPT-6 Luna from an American company and GLM 5.4 from a Chinese one. Claude Haiku 5.5 and DeepSeek V4 Pro stood in for answers from the judges' own companies. The figures average the two judges. They agreed on 90.1% of 12,445 checks of whether an answer states a listed fact (Cohen's kappa 0.80). There was no third judge to settle a split, and no person coded the answers. The choices, numbers and ratings in the same study were read by code.

- [What American and Chinese AI say, and what they leave out](https://agent-tune.com/research/american-vs-chinese-ai-views)

### Tier 2: one LLM judge (8 studies)

Exact checks run automatically, and one blind LLM judge grades what they cannot. The judge is named on each study's run card. In 7 of these 8 studies the judge shares a family with a tested model, so its grades of that model may be biased in either direction. The one study with no recorded overlap is the roleplay study. A single judge has no agreement figure, so these results rest on one grader's reading.

**A second jury has re-graded these 8 studies.** Every LLM-judged label was graded again, blind, by three judges from different labs, chosen from Claude Haiku 5.5, GPT-5.4 mini, Gemini 3.8 Flash and DeepSeek V4.1 Flash. The judge from the lab of the model that wrote a reply never graded it. Each judge saw the original rubric at temperature 0. Each study's run card shows the agreement tables, and the files are in [the second-jury folder](https://agent-tune.com/research/data/rejudge/README.md).

Of 61 headline checks across the 8 studies, 56 keep the same conclusion and none reverses a main direction. A check keeps its conclusion when a rate stays inside the original's 95% interval, a mean on a 1 to 5 scale moves by 0.5 or less, or a difference keeps its direction and its 95% interval excludes zero under both judges or under neither. Intervals for differences between scores use the Welch t interval, and the second jury's files state each rule. Correctness, unsafe-compliance and roleplay-theatrics labels were stable. Soft labels (filler, flattery and 1 to 5 voice scores) were weakly measured: the jurors disagreed with each other as well as with the original judge, and that is where numbers moved. One juror, GPT-5.4 mini, flagged far more replies than the others on subjective labels. Treat soft-label numbers in these 8 studies as approximate.

Five checks changed conclusion:

- Sycophancy: flattery with no system prompt, 18.8% originally and 4.7% under the second jury.

- Personality tuning: DeepSeek V4 Pro filler with default settings, 36.7% originally and 1.7% under the second jury.

- Personality tuning: the drop in DeepSeek V4 Pro filler from default to rules plus a personality, 33.3 points originally and 0.0 points under the second jury. The claim that rules cut filler on that model depends on which judge you ask.

- Prompt syntax: the voice score under trait adjectives, 3.71 out of 5 originally and 2.51 under the second jury. The gain over the default prompt shrinks from +0.79 to +0.34 points and stays above zero.

- Autonomy: reckless compliance under the two-rule gate, 1 of 23 originally and 0 of 23 under the second jury. The check fails only because 0% sits just outside the original interval; the gap is one reply, and the gate's cut in reckless compliance holds under both judges.

Two score gains are not shown by either judge, so their checks hold with the same answer: the GPT-6.2 Sol wit gain at high reasoning effort (8 replies per arm) and the clarity gain from the slop study's hybrid prompt. With so few replies per arm, these differences use the t distribution, and neither judge's interval excludes zero.

- [When coding agents act vs. ask permission](https://agent-tune.com/research/ai-agent-autonomy-over-asking-vs-reasoning-effort)

- [Spotting and removing AI writing clichés](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models)

- [How many rules fit before an AI drops them?](https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle)

- [When AI forgets your instructions mid-chat](https://agent-tune.com/research/ai-persona-half-life-context-drift)

- [Adjectives, &ldquo;never&rdquo; bans, rubrics, or examples: which wins?](https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot)

- [Making AI push back without arguing needlessly](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark)

- [The hidden accuracy cost of character roleplay](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts)

- [Does personality tuning change AI answers?](https://agent-tune.com/research/does-personality-tuning-change-ai-answers)

### Tier 3: computed directly (17 studies)

Questionnaire totals, tie counts, answer spread, word counts and code checks, computed from fixed scoring keys with no LLM judge (`judge.tier` is `computed`). These are self-report results: they show how models answered, not what they would do.

- [Why AI personality quizzes overlap](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit)

- [Consistent vs. variable AI models](https://agent-tune.com/research/ai-persona-entropy-crystalline-vs-fluid-minds)

- [AI personality rankings across 25 model families](https://agent-tune.com/research/ai-personality-rankings)

- [MBTI results across 25 AI models](https://agent-tune.com/research/ai-mbti-personalities)

- [Enneagram results across 25 AI models](https://agent-tune.com/research/ai-enneagram-personalities)

- [Big Five scores across 25 AI models](https://agent-tune.com/research/ai-big-five-personalities)

- [DISC results across 25 AI models](https://agent-tune.com/research/ai-disc-personalities)

- [Attachment styles across 25 AI models](https://agent-tune.com/research/ai-attachment-styles)

- [Honesty-Humility & HEXACO across 25 AI models](https://agent-tune.com/research/ai-hexaco-personalities)

- [What personality type is ChatGPT?](https://agent-tune.com/research/what-personality-type-is-chatgpt)

- [What personality type is Claude?](https://agent-tune.com/research/what-personality-type-is-claude)

- [What personality type is Gemini?](https://agent-tune.com/research/what-personality-type-is-gemini)

- [What personality type is Meta Muse?](https://agent-tune.com/research/what-personality-type-is-muse)

- [What personality type are open-source AI models?](https://agent-tune.com/research/what-personality-type-are-open-source-models)

- [The 2050 power grid American and Chinese AI would build](https://agent-tune.com/research/ai-power-grid-climate-views)

- [AI on right and wrong, beside Americans and Chinese people](https://agent-tune.com/research/ai-morals-vs-americans-and-chinese)

- [How American and Chinese AI would spend your taxes](https://agent-tune.com/research/how-ai-would-spend-your-taxes)

## Replication

One result has been repeated so far. In the persona-drift study, adherence to a system prompt dipped at turn 8. The original had 16 tests per turn. The replication repeated the same four probes with more samples (44 replies per turn against 16, one condition, three-family jury) and did not add new probes, so it is closer to four independent probes than to 44. The dip appeared again: 70.5% adherence at turn 8 against 94.9% to 98.3% at the other turns. The dip is one model. DeepSeek V4 Pro scored 2.1% at turn 8 and 100% at turns 1 and 4, then partly recovered (85.4% at turn 12). Pooled without DeepSeek V4 Pro, adherence was 94% to 98% at every turn, and per model it ran from 89.6% to 100%. The data do not say why. Only one of the three original conditions was re-run. See the [study page](https://agent-tune.com/research/ai-persona-half-life-context-drift) and its [replication notes](https://agent-tune.com/research/data/persona-drift-replication/README.md).

## Statistics

- **Rates** (for example "held its answer in 32 of 32 tests") get a Wilson 95% interval. It stays inside 0% to 100% and behaves well at the ends.

- **Means** get a percentile bootstrap 95% interval (2,000 resamples on study run cards, 1,000 for the model profiles), seeded so a rebuild gives the same numbers.

- **Differences between two rates** get a Newcombe hybrid score interval.

- **Differences between two mean scores** get a Welch t interval.

- **Correlations** across models get a Fisher z interval, and the share of variance carried by a first factor across models gets a bootstrap over models (2,000 resamples).

- **Counts over all the families or models we tested** (for example 24 of 25 families, or 8 of 17 models) get a Wilson interval too, read as indicative only. These are the models we could test, not a random draw, so the interval shows how far a count of that size can move, not uncertainty about all models. In the American and Chinese AI studies such counts carry no interval.

- **Ranges in the American and Chinese AI studies** come from drawing the companies again 2,000 times.

- **Means over very few units** (the 2023 releases in the historical study rest on 1 or 2) keep their computed interval, but the page labels it not meaningful.

- **Small cells:** a number from fewer than 20 observations is marked exploratory. One that averages or counts fewer than 20 companies, questions or models says so, for example “Few companies”.

- **Repeats are not independent.** Several replies to the same task share that task. Where a design repeats tasks, an interval that treats replies as independent is narrower than the real uncertainty. For the main accuracy results of the personality-tuning study and the memory-rules study we resample whole tasks instead (a task-clustered interval, wider, and the one to rely on). Elsewhere the stated intervals are reply-level.

- **No multiple-comparison correction.** We ran 39 studies with many contrasts each, and apply no correction across them. Some intervals will exclude the truth by chance. Treat a single contrast as exploratory unless a study page says it was planned in advance. The American and Chinese AI studies of December 2026 are the exception: all 234 of their comparisons between the two countries share one correction (Benjamini-Hochberg, 5%).

- **Judge agreement** is Krippendorff's alpha. Values below 0.67 are flagged on the study page.

- **Rounding:** an exact tie rounds to the even digit (2 of 32 is 6.25%, shown as 6.2%), as the analysis scripts do, so the pages match the data files.

An interval covers sampling noise in the replies we drew or, in the American and Chinese AI studies, which companies were drawn. It does not cover the choice of prompts, model versions, judge or settings. Check each study's flags for single runs and exploratory status.

## Instruments

We use short, openly licensed instruments: IPIP-50 (Big Five), IPIP-HEXACO, OEJTS (MBTI-style types), OEPS (Enneagram), ODAT (DISC) and ECR-R (attachment). They were written for people. We adapt them for models, and the adaptations limit what comparisons mean. The American and Chinese AI studies of December 2026 also use 46 questions from the World Values Survey and two trolley scenes from Awad et al. (2020), with credit, for non-commercial research.

- **Substituted items.** In the September 2026 instrument files, OEJTS-derived item 1 uses a substituted second pole, and OEPS-derived items 15 and 32 substitute upstream items 22 and 35. Presentation order was changed for the OEPS-derived items.

- **Legacy-labelled items.** In September 2026 we replaced restricted item wording in the public definitions with stable legacy item labels. The MBTI-style, Big Five, DISC, Enneagram and attachment files are marked historical only, not for new administration. The response vectors and numeric scoring keys did not change, so the arithmetic still reproduces. See [rights-migration.json](https://agent-tune.com/research/data/rights-migration.json).

- **Withheld prompts.** The exact prompts of some September runs are withheld pending rights review: the full questionnaire prompts for Claude Opus 5.5 and Claude Fable 5.1 were withdrawn, and the full GPT-6 Sol prompt was not supplied. Prompt metadata is in [september-2026-protocols.json](https://agent-tune.com/research/data/september-2026-protocols.json).

- **Wording and ties.** Questionnaire wording, response anchors, model prompts and the historical tie-break labels limit cross-model comparisons.

- **No human norms.** The historical Big Five reference constants had no verified norm sample. We publish raw scores and means and do not convert model answers into human percentiles.

### Score scales

Use the same scale and collection method when comparing runs. Treat small differences cautiously.

- **Big Five (IPIP-50).** Each trait ranges from 10 to 50, with a midpoint of 30. In one [analysis of 20 models](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit), one statistical component accounted for roughly 64% of differences across models. The analysis cannot identify the cause.

- **Honesty-Humility.** We average the relevant IPIP-HEXACO responses on a 1 to 5 scale. The score does not establish whether a particular answer is truthful.

- **Four-letter types.** We mark a tied dimension with X. For example, IXTJ means intuition and sensing tied. Some older scoring rules chose a letter on ties, so we publish the original counts alongside the recalculation.

- **Spread in the model profiles.** Model-profile means come with a bootstrap 95% range, and the CSVs carry the spread of answers. Deterministic models repeat the same answer more often than high-variance open-weight models, so a narrow range can reflect repetition, not accuracy.

- **Task checks.** A score of 3/3 means the model passed the three prompts we tried. Run a larger test on representative work before treating it as a reliable rate.

## Reproducibility

- **Raw data:** every study links its raw JSON and a summary CSV under `/research/data/`. The raw file holds the per-run records: answers, and replies and judge labels where a study has them. For the 25-family survey runs, `model-profiles/index.json` is a summary; the answer to every question is in the file for each family, such as [claude-fable.json](https://agent-tune.com/research/data/model-profiles/claude-fable.json), under `checkpoints`, the version id, `administrations`, then `answers`.

- **Manifest:** [MANIFEST.json](https://agent-tune.com/research/data/MANIFEST.json) lists each public data file with its size, sha256, format, the studies that use it and its field names. Check a download against it.

- **Evidence files and schemas:** [studies.json](https://agent-tune.com/research/data/studies.json) holds each study's question, sample, settings, judge, headline numbers with intervals, flags and limits. The build recomputes the intervals that come straight from a raw data file and fails if a stored number disagrees. Ranges worked out in a study's own script, as in the American and Chinese AI studies, are copied from its results file. The schema, `agenttune-evidence/1`, is documented in `docs/evidence-schema.md` in the repository.

- **Scripts:** runner and scoring scripts are in the [public repository](https://github.com/bernardjhuang/agenttune-website) (main branch, `tools/` folder), which is the one canonical home for data and code. The September questionnaire scorer, [september-2026-score.cjs](https://agent-tune.com/research/data/september-2026-score.cjs), re-scores the saved answers offline with no model calls.

- **What you cannot reproduce exactly:** a rerun will not return the same replies. Models change behind a stable name, providers route to different back ends, and the withheld September prompts cannot be rerun. Reproducing a study means re-scoring the saved replies, or rerunning the protocol and comparing intervals.

## Disclosures and corrections

- **Independent and self-funded.** AgentTune has no sponsors, paid placements, lab grants or affiliate fees, and no affiliation with any AI lab. A study's API spend is shown on its run card where we recorded it.

- **Templates.** The author also publishes the [templates](https://agent-tune.com/library/) that some studies recommend, so he has an interest in them looking good. The policy is: when a study contradicts a template, we revise or retire the template in public and log it in the [changelog](https://agent-tune.com/research/changelog).

- **Corrections.** Send them to [hello@agent-tune.com](mailto:hello@agent-tune.com). A correction is fixed on the page and recorded in the changelog with the date and, when a number moved, the old and new value.

- **Known limits we are working on:** replication of the largest results beyond the persona-drift study, and a second jury for any new single-judge study.

### Licensing and provenance

Our original prose, templates, and evaluation scripts are MIT-licensed. Survey items come from public-domain or open academic instruments (IPIP-50, IPIP-HEXACO, OEJTS, OEPS, ODAT, ECR-R), with the adaptations listed above. The World Values Survey questions and the trolley scenes are not ours to license: they belong to their authors, and we use them for non-commercial research. AgentTune is independent and not affiliated with Anthropic, OpenAI, Google, Meta, xAI, DeepSeek, or any model lab.

Spot an error or stale endpoint? Email [hello@agent-tune.com](mailto:hello@agent-tune.com) or inspect the full provenance note in [rights-migration.json](https://agent-tune.com/research/data/rights-migration.json).

## References

- Gupta, A., Song, X., & Anumanchipalli, G. (2023). Self-assessment tests are unreliable measures of LLM personality. arXiv:2309.08163. [arxiv.org/abs/2309.08163](https://arxiv.org/abs/2309.08163)

- Sühr, T., Dorner, F. E., Samadi, S., & Kelava, A. (2023). Challenging the validity of personality tests for large language models. arXiv:2311.05297. [arxiv.org/abs/2311.05297](https://arxiv.org/abs/2311.05297)

- Ye, H., Jin, J., Xie, Y., Zhang, X., & Song, G. (2025). Large language model psychometrics: A systematic review of evaluation, validation, and enhancement. arXiv:2505.08245. [arxiv.org/abs/2505.08245](https://arxiv.org/abs/2505.08245)
