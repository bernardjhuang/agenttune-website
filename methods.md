# How we test AI models and instructions.

> Answer: Start with the question being tested. A questionnaire tells you how a model answered a survey. A task experiment measures what it did on a particular set of examples. Check the model version, sample and grading method before applying either result.

Source: https://agent-tune.com/methods
Methods

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 13, 2026

## How we test, in one screen

- **Models:** every model is called through OpenRouter in a fresh chat, so earlier answers never carry over. At least 20 complete runs per scale; 87 versions in the main comparisons, 6 with limited data kept out of rankings.

- **Judges:** where an answer needs grading, 12 studies use three judges from different labs with labels hidden, 8 use automatic checks plus one disclosed blind judge, and 14 are computed directly with no AI judge.

- **Samples:** small and stated. The 540-reply experiment is three models, 20 distinct tasks, three repeats; one reply moves a rate by 1.7 points.

- **What results do not mean:** a survey score is not a trait, a pass on three prompts is not a reliability rate, and a result on one grader or one task set may not hold on others.

- **What to cite:** the study page, its data file and the model versions. See [how to cite and reuse](https://agent-tune.com/about#cite-h2). Corrections: [hello@agent-tune.com](mailto:hello@agent-tune.com).

Details on sampling, grading, score scales and data rights are below.

### ## Fresh chats, repeated trials, and quotas

For the [25 model profiles](https://agent-tune.com/models/), we ran six questionnaires in fresh chats through OpenRouter. A model version needed at least 20 complete runs per scale. We included 87 versions in the main comparisons. Six others have limited data and stay out of the rankings.

Run counts vary. For instance, [September’s Claude comparison](https://agent-tune.com/research/what-personality-type-is-claude#opus-5-5-and-fable-5-1-september-2026) used 100 runs per model. The November profiles use a different protocol. Keep those samples separate.

In the [540-reply experiment](https://agent-tune.com/research/does-personality-tuning-change-ai-answers), three models each completed 20 tasks under three conditions, with three repeats. Each condition gave us 60 replies per model, but only 20 distinct tasks. A one-reply difference changes the reported rate by 1.7 percentage points.

The [original protocol](https://agent-tune.com/resources/research/personality-prompt-comparison-kit.json) records the plan before collection. The [completed study brief](https://agent-tune.com/research/data/november-2026-prompt-comparison-brief.json) links to the November archive and separates the tested instructions from an untested rewrite.

Reported results, simulations and fresh responses have different limitations. See the [archived collection notes](https://agent-tune.com/research#september-methods) for missing prompts and other gaps.

### ## Three ways we grade answers

For length, use the recorded word count. In the [72 Claude API replies](https://agent-tune.com/research/data/november-2026-claude-preferences-results.json), the AI judge accepted all 48 replies with instructions as within 100 words. Only 47 met that limit by count. The account and project conditions simulated settings through system prompts. We cannot infer how the two app settings compare. [See all four groups](https://agent-tune.com/guides/make-claude-more-direct#what-changed-in-our-tests).

- **3-judge blind panels (12 studies):** Replies are graded independently by three models from different labs (Claude, GPT, Gemini, or DeepSeek) with labels hidden. We check judge agreement with standard inter-rater reliability scores (Krippendorff's alpha) and publish any disagreement rates in the study's dataset.

- **Single blind judge + deterministic checks (8 studies):** Exact regex/length/format rules run automatically, paired with one blind grader (clearly disclosed; where a judge shares a family with Gemini 4 Neon, that overlap is flagged).

- **Direct computation & fixed scoring keys (14 studies):** Open survey totals, tie rates, word counts, and code checks computed with zero LLM judging.

### ## What the personality scores actually mean

Use the same scale and collection method when comparing runs. Treat small differences cautiously.

- **Big Five (IPIP-50).** Each trait ranges from 10 to 50, with a midpoint of 30. In one [analysis of 20 models](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit), one statistical component accounted for roughly 64% of differences across models. The analysis cannot identify the cause.

- **Honesty-Humility.** We average the relevant IPIP-HEXACO responses on a 1–5 scale. The score does not establish whether a particular answer is truthful.

- **Four-letter types.** We mark a tied dimension with X. For example, IXTJ means intuition and sensing tied. Some older scoring rules chose a letter on ties, so we publish the original counts alongside the recalculation.

- **Uncertainty & consistency bounds:** Because deterministic models repeat the same answer more often than high-variance open-weight models, headline tables show dispersion (95% confidence ranges and response variety) in the underlying CSVs and [model profiles](https://agent-tune.com/models/).

- **Task checks.** A score of 3/3 means the model passed the three prompts we tried. Run a larger test on representative work before treating it as a reliable rate.

### ## Open data, licensing, and corrections

Our original prose, templates, and evaluation scripts are MIT-licensed. Survey items come from public-domain or open academic instruments (IPIP-50, IPIP-HEXACO, OEJTS, OEPS, ODAT, ECR-R). AgentTune is independent and not affiliated with Anthropic, OpenAI, Google, Meta, xAI, DeepSeek, or any model lab.

Spot an error or stale endpoint? Email [hello@agent-tune.com](mailto:hello@agent-tune.com) or inspect the full provenance note in [rights-migration.json](https://agent-tune.com/research/data/rights-migration.json).
