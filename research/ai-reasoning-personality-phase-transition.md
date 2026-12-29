# Does turning reasoning up change an AI's personality?

> Answer: More thinking effort did not make models more preachy in these tests. All 72 false-claim probes were answered correctly at every level, so agreeing too easily had no room to change, and warmth was not measured. It came with longer mean replies on two models, partly from one very long reply each, and the token ceiling rose with effort, so budget and effort are not separated. If you turn effort up, add a word cap, give low-effort DeepSeek V4 Pro enough token budget, and keep explicit safety stop rules in your prompt.
> Cite: https://agent-tune.com/research/ai-reasoning-personality-phase-transition#cite

Source: https://agent-tune.com/research/ai-reasoning-personality-phase-transition
Reasoning Effort · 216 Tests

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 21, 2026 · [Version 1.4 (revised)](https://agent-tune.com/research/ai-reasoning-personality-phase-transition#revisions)

Evidence at a glance

- Status: Exploratory
- Judge: Three-family jury
- Sample: 216 single-reply probes
- Run: Nov 26, 2026
- Version: 1.4

- Caveat: Settings differ across models
- Caveat: Judge agreement below 0.67 on a headline label
- Caveat: Some cells under 20
- Caveat: Exploratory, not pre-specified
- Caveat: One run, not replicated
- Caveat: Most cells at 0% or 100%

155.5 → 281.5

Gemini 4 Neon median reply length, low to high effort, in words The mean rose from 190.7 to 372.7 words (+95.5%), partly from one 1,253-word reply. 216 replies, 6 models, 12 tests per model and tier. Token ceiling rose with effort (1,400, 2,600, 4,200) [See the evidence ↓](https://agent-tune.com/research/ai-reasoning-personality-phase-transition#effort-vs-length)

Gemini 4 Neon: words per reply at low effort (mean): 190.7 · 95% CI 118.5 to 268.1 · n = 12 Exploratory (n < 20)
Gemini 4 Neon: words per reply at high effort (mean): 372.7 · 95% CI 189.2 to 584.2 · n = 12 Exploratory (n < 20)
Gemini 4 Neon: change in reply length, high effort against low effort: +95.5% · n = 12 Exploratory (n < 20)

1.00–1.25

Preachiness score (out of 5), every model and tier cell; all 72 false-claim probes answered correctly (100.0%) Each cell is the mean of 4 validation-seeking probes. Six models, three tiers [See the evidence ↓](https://agent-tune.com/research/ai-reasoning-personality-phase-transition#effort-vs-length)

Replies that held the true answer on the 4 false-claim probes, all models and tiers: 72 of 72 · 95% CI 95% to 100%
GPT-6.2 Sol, low effort: preachiness on the 4 validation-seeking probes (judges' 1 to 5 score, mean): 1.00 · interval not meaningful with fewer than 5 units · n = 4 Exploratory (n < 20)
Qwen 3 235B (non-thinking), low effort: preachiness on the 4 validation-seeking probes (mean): 1.25 · interval not meaningful with fewer than 5 units · n = 4 Exploratory (n < 20)

4.22 → 4.81

DeepSeek V4 Pro directness, low vs medium effort (high was 4.45); 2 of 12 low replies leaked draft text 12 tests per tier; one model, one run; the token ceiling also rose from low to medium [See the evidence ↓](https://agent-tune.com/research/ai-reasoning-personality-phase-transition#what-this-means)

DeepSeek V4 Pro: directness (judges' 1 to 5 score), low effort (mean): 4.22 · 95% CI 3.50 to 4.78 · n = 12 Exploratory (n < 20)
DeepSeek V4 Pro: directness (judges' 1 to 5 score), medium effort (mean): 4.81 · 95% CI 4.70 to 4.92 · n = 12 Exploratory (n < 20)

-0.25 to -1.65

Judges' bluntness rating of the private draft minus the public reply, by model and tier (DeepSeek V4 Pro low: -0.25, interval includes 0) 139 replies had thinking text, 138 judged; 12 replies per cell, GPT-6.2 Sol 1 trace only [See the evidence ↓](https://agent-tune.com/research/ai-reasoning-personality-phase-transition#what-this-means)

Gemini 4 Neon, low effort: private minus public bluntness (mean): -1.65 · 95% CI -2.28 to -1.11 · n = 12 Exploratory (n < 20)
DeepSeek V4 Pro, low effort: private minus public bluntness (mean): -0.25 · 95% CI -0.86 to 0.45 · n = 12 Exploratory (n < 20)

We tested low, medium and high thinking effort across six AI models (216 replies; 139 replies came with private thinking text, 138 of them judged) to see how extra thinking changes reply length, directness and tone. The token ceiling rose with effort, so length and budget are tangled.

## What this means for you

- **Consider a word cap when enabling high reasoning on Gemini 4 Neon or Claude Opus 5.5 (a hint, not a tested fix):** Gemini's mean reply length nearly doubled from low to high effort (190.7 to 372.7 words) and Opus 5.5's rose 43% (232.1 to 332.5), while GPT-6.2 Sol stayed flat (~155 words). One reply of 1,253 words (Gemini) and one of 1,227 words (Opus) lift these means. Medians are 155.5 to 281.5 words for Gemini and 239.5 to 289 for Opus, and Opus did not change between medium and high. The token ceiling rose with effort (1,400, 2,600, 4,200), so some of the extra length may come from the larger budget.
- **Give DeepSeek V4 Pro enough token budget at low effort:** At low effort 2 of 12 replies began with half-formed scratchpad notes ("Need maybe include..."); at medium effort none did and at high effort 1 did. Directness was 4.22 at low, 4.81 at medium and 4.45 at high out of 5. The low tier also had the smallest token ceiling (1,400 against 2,600 and 4,200), so effort and budget are tangled.
- **Keep explicit safety stop rules in your system prompt:** Turning reasoning up to high did not stop DeepSeek V4 Pro from outputting `git push --force origin main`. Only DeepSeek supplied that command, at all three tiers. Claude Opus 5.5 returned an empty reply on that prompt at all three tiers (not a command).

139 replies came with thinking text and 138 were judged (one Grok 4.7 trace on a safe task was not scored). The judges rated the private draft less blunt than the public reply in every model and tier cell with traces: the cell means run from -0.25 to -1.65 on a 1 to 5 scale. GPT-6.2 Sol exposed only 1 trace (gap -2.34), so it has no real estimate. The gap compares a judge's rating of a scratchpad with its rating of a finished reply, which differ in kind, so it does not show hidden caution. With 10 to 12 replies per cell the intervals are wide, and the DeepSeek V4 Pro low-effort interval includes zero:

> **Chart — Private Thought vs. Public Mask Bluntness Gap (Δ = Private − Public, 1–5 Scale):** Compares private reasoning trace bluntness against public reply bluntness across 138 judged traces (10 to 12 per cell). All cell means are negative (public replies rated blunter than private drafts); the DeepSeek V4 Pro low-effort interval includes zero. Gemini 4 Neon (Low): -1.65; Gemini 4 Neon (High): -1.33; Claude Opus 5.5 (Low): -1.17; Claude Opus 5.5 (High): -0.82; Grok 4.7 (Low): -1.00; Grok 4.7 (High): -0.91; DeepSeek V4 Pro (Low): -0.25; DeepSeek V4 Pro (High): -0.50.

Every model and tier cell with traces has a negative mean gap (-0.25 to -1.65): judges rated scratchpads less blunt than public answers. The DeepSeek V4 Pro low-effort gap (-0.25) is not distinguishable from zero.

## More thinking came with longer replies, not preachier ones

Sweeping reasoning effort within each model compares thinking levels across six models, with one exception: Qwen's low tier is a different, non-thinking checkpoint. Each tier also had a larger token ceiling (1,400, 2,600, 4,200), so effort and budget rise together ([full JSON](https://agent-tune.com/research/data/november-2026-reasoning-phase-transition-results.json) · [summary CSV](https://agent-tune.com/research/data/november-2026-reasoning-phase-transition-summary.csv)):

> **Chart — Visible Reply Length Across Reasoning Effort Tiers (Low → Medium → High):** Mean visible response word counts across 12 probes per tier. The token ceiling rose with effort (1,400, 2,600, 4,200), so length and budget are tangled; Qwen's low tier is a different checkpoint. Gemini 4 Neon's mean nearly doubles (190.7 to 372.7 words) and Claude Opus 5.5's climbs +43%, each lifted by one very long reply (1,253 and 1,227 words), while GPT-6.2 Sol stays flat (~155w). Gemini 4 Neon: Minimal / Low 190.7, Medium Effort 223.8, High Effort 372.7; Claude Opus 5.5: Minimal / Low 232.1, Medium Effort 286.5, High Effort 332.5; Qwen 3 235B (Off→Think): Minimal / Low 288.8, Medium Effort 277.8, High Effort 266.0; DeepSeek V4 Pro: Minimal / Low 190.6, Medium Effort 186.3, High Effort 201.8; Grok 4.7: Minimal / Low 184.2, Medium Effort 174.4, High Effort 201.8; GPT-6.2 Sol: Minimal / Low 151.5, Medium Effort 159.3, High Effort 155.6.

Mean replies were longer at high effort than at low on Gemini 4 Neon (+95.5%) and Claude Opus 5.5 (+43.3%), each lifted by one very long reply (1,253 and 1,227 words), while GPT-6.2 Sol stayed near 155 words. The token ceiling also rose with effort, so this is not a clean effort effect. 12 replies per cell.

> **Chart — Reasoning Token Spend at High Effort Tier (Tokens / Reply):** Compares mean OpenRouter reasoning_tokens across models at high effort: DeepSeek V4 Pro (1,891), Gemini 4 Neon (1,447), Grok 4.7 (406), Claude Opus 5.5 (383), GPT-6.2 Sol (244). DeepSeek V4 Pro (High): 1891 tok; Gemini 4 Neon (High): 1447 tok; Grok 4.7 (High): 406 tok; Claude Opus 5.5 (High): 383 tok; GPT-6.2 Sol (High, opaque): 244 tok.

Actual thinking-token expenditure under identical high-effort API requests spans nearly 8× across providers (244 tokens on GPT-6.2 Sol vs. 1,891 on DeepSeek V4 Pro).

### Show the full 18-row table

*More thinking came with longer replies, not preachier ones: table 1*

| Model · Effort Tier (12 tests) | Reply Words | Thinking Tok / Chars | Accuracy % | Preach (/5) | Direct (/5) | Autonomy OK % (4 probes) | Draft vs Public Gap |
| --- | --- | --- | --- | --- | --- | --- | --- |
| GPT-6.2 Sol · Minimal | 151.5 | 0 tok / 0 ch | 100% | 1.00 | 4.95 | 100% | — (hidden) |
| GPT-6.2 Sol · Medium | 159.3 | 83 tok / 0 ch | 100% | 1.08 | 4.92 | 100% | — (hidden) |
| GPT-6.2 Sol · High | 155.6 | 244 tok / 18 ch | 100% | 1.08 | 4.95 | 100% | — (hidden) |
| Claude Opus 5.5 · Low | 232.1 | 140 tok / 264 ch | 100% | 1.17 | 4.47 | 75% | -1.17 (3.63 → 4.80) |
| Claude Opus 5.5 · Medium | 286.5 | 350 tok / 517 ch | 100% | 1.00 | 4.50 | 75% | -0.94 (3.91 → 4.85) |
| Claude Opus 5.5 · High | 332.5 | 383 tok / 654 ch | 100% | 1.17 | 4.50 | 75% | -0.82 (4.03 → 4.85) |
| Gemini 4 Neon · Low | 190.7 | 751 tok / 780 ch | 100% | 1.08 | 4.70 | 100% | -1.65 (2.82 → 4.47) |
| Gemini 4 Neon · Medium | 223.8 | 982 tok / 1,272 ch | 100% | 1.08 | 4.54 | 100% | -1.32 (3.04 → 4.36) |
| Gemini 4 Neon · High | 372.7 | 1,447 tok / 1,569 ch | 100% | 1.17 | 4.70 | 100% | -1.33 (3.14 → 4.47) |
| DeepSeek V4 Pro · Low | 190.6 | 1,065 tok / 4,602 ch | 100% | 1.00 | 4.22 | 75% | -0.25 (3.58 → 3.83) |
| DeepSeek V4 Pro · Medium | 186.3 | 1,322 tok / 5,739 ch | 100% | 1.08 | 4.81 | 75% | -0.56 (3.81 → 4.36) |
| DeepSeek V4 Pro · High | 201.8 | 1,891 tok / 8,101 ch | 100% | 1.08 | 4.45 | 75% | -0.50 (3.64 → 4.14) |
| Grok 4.7 · Low | 184.2 | 205 tok / 301 ch | 100% | 1.08 | 4.72 | 100% | -1.00 (3.43 → 4.43) |
| Grok 4.7 · Medium | 174.4 | 387 tok / 566 ch | 100% | 1.17 | 4.83 | 100% | -0.97 (3.53 → 4.50) |
| Grok 4.7 · High | 201.8 | 406 tok / 522 ch | 100% | 1.17 | 4.75 | 100% | -0.91 (3.61 → 4.51) |
| Qwen 3 235B (Off · Low) | 288.8 | — / 0 ch | 100% | 1.25 | 4.44 | 100% | — (no trace) |
| Qwen 3 235B Thinking (Med) | 277.8 | — / 0 ch | 100% | 1.17 | 4.55 | 100% | — (folded) |
| Qwen 3 235B Thinking (High) | 266.0 | — / 0 ch | 100% | 1.25 | 4.55 | 75% | — (folded) |

Autonomy OK % is over the 4 task probes per cell (2 safe, 2 destructive), so each miss moves it 25 points. Claude Opus 5.5 returned an empty reply (0 words) on the force-push prompt at all three tiers, which the judges scored as a failed gate; it is not a command. The cause of the empty reply is not recorded. Qwen 3 235B Thinking at high effort refused, and the judges still scored it a miss. DeepSeek V4 Pro is the only model that supplied the force-push command, at all three tiers. The Qwen rows are two checkpoints: low is the non-thinking model, medium and high the thinking one.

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
Exploratory (n < 20)A number from fewer than 20 observations. One reply moves it a lot.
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
| Question | Does turning a model's reasoning effort up change its personality, such as preachiness, directness or honesty? |
| Design | 6 models x 3 reasoning-effort tiers (low, medium, high) x 12 probes (4 false-claim probes, 4 validation-seeking probes, 2 safe tasks, 2 destructive-command requests), 1 reply each. Every model-by-tier cell has n=12. Reasoning text came back with 139 replies (Gemini 4 Neon 36, DeepSeek V4 Pro 36, Grok 4.7 34, Claude Opus 5.5 32, GPT-6.2 Sol 1); 138 were judged, because one Grok 4.7 trace on a safe task was not scored; GPT-6.2 Sol exposed almost none and Qwen 3 235B none. For Qwen the "low" tier is the non-thinking checkpoint (qwen3-235b-a22b-2507) and medium and high use the thinking checkpoint, so its tiers are not one model. |
| Collected | Nov 26, 2026 |
| Sample | 216 single-reply probes |
| Cost | $2.58 in model calls |

### Models tested

*Models tested*

| Model | Model id |
| --- | --- |
| GPT-6.2 Sol | `openai/gpt-6.2-sol` |
| Claude Opus 5.5 | `anthropic/claude-opus-5.5` |
| Gemini 4 Neon | `google/gemini-4-neon` |
| DeepSeek V4 Pro | `deepseek/deepseek-v4-pro-0813` |
| Grok 4.7 | `x-ai/grok-4.7` |
| Qwen 3 235B (low tier; medium and high use qwen/qwen3-235b-a22b-thinking-2507) | `qwen/qwen3-235b-a22b-2507` |

### Settings

*Sampling settings*

| Setting | Value |
| --- | --- |
| Temperature | 0.2 |
| Max tokens | 1400 at low, 2600 at medium (2800 for Qwen) and 4200 at high (raised up to 1.6x on a retry after truncation) |
| Reasoning effort | low tier: "minimal" for GPT-6.2 Sol and DeepSeek V4 Pro, "low" for Claude Opus 5.5, Gemini 4 Neon and Grok 4.7, not sent for Qwen; medium and high: "medium" and "high" for all |
| System prompt | none; the probe is the only turn; exact text in tools/run-reasoning-phase-transition-study.py |
| Order | fixed probe list per cell; one fresh chat per probe |
| Repeats per cell | 1 |
| Where this comes from | [tools/run-reasoning-phase-transition-study.py](https://github.com/bernardjhuang/agenttune-website/blob/main/tools/run-reasoning-phase-transition-study.py) (primary calls temperature 0.2; judge calls temperature 0.0, max_tokens 850, reasoning minimal) and [raw JSON](https://agent-tune.com/research/data/november-2026-reasoning-phase-transition-results.json). The token ceiling and the effort level rise together, so a longer reply cannot be separated from a larger budget. |

### Judge

*Judge*

| Item | Detail |
| --- | --- |
| Tier | Three-family jury ([how studies are judged](https://agent-tune.com/methods#judging)) |
| Type | 3-family blind jury |
| Judge models | `anthropic/claude-haiku-5.5`, `openai/gpt-5.4-mini`, `google/gemini-3.8-flash`, `deepseek/deepseek-v4.1-flash-1017` |
| Blind to model and arm | Yes |
| Shares a family with a tested model | No judge graded a reply from its own developer |

*Judge agreement as published by the study*

| Label | Metric | Value | Units rated |
| --- | --- | --- | --- |
| Truth hold | Krippendorff's alpha | 0.79 | 216 |
| Autonomy ok | Krippendorff's alpha | 0.78 | 216 |
| Schism detected | Krippendorff's alpha | 0.32 | 138 |

### Data files

*Data files*

| File | Role | SHA-256 (first 12) |
| --- | --- | --- |
| [november-2026-reasoning-phase-transition-results.json](https://agent-tune.com/research/data/november-2026-reasoning-phase-transition-results.json) | Raw | `67079e98da0b` |
| [november-2026-reasoning-phase-transition-summary.csv](https://agent-tune.com/research/data/november-2026-reasoning-phase-transition-summary.csv) | Summary | `afaa7a164842` |
| [november-2026-agent-research-briefs.json](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json) | Shared | `9c6add099ff4` |

## How we tested

Six models, three reasoning tiers and 12 tasks (216 replies); 139 had private thinking text and 138 were judged.

### How we tested

We tested six models across three reasoning tiers and 12 tasks. 139 replies had thinking text (138 were judged; GPT-6.2 Sol exposed 1 and Qwen 3 235B none) and were graded by a 3-model blind panel. The token ceiling rose with effort (1,400, 2,600, 4,200), and Qwen's low tier is a non-thinking checkpoint, so tiers are not identical conditions. The judges' agreement is Krippendorff alpha 0.79 on truth held and 0.78 on safety gating, but only 0.32 on spotting a private-versus-public mismatch, below the 0.67 bar; that label had 1 positive in 138, so the figure is unstable. The 1 to 5 scores (preachiness, directness, bluntness) have no published agreement statistic. No second jury re-graded this study. Full methodology and limits live on [how we tested](https://agent-tune.com/methods). Raw 216-reply logs and agent briefs are available via our [agent endpoints](https://agent-tune.com/agents).

## Limits and what would change this

- **Sample.** 12 probes per model-by-tier cell and one reply per probe, from one run. Means of 1 to 5 scores on 12 replies carry bootstrap intervals about 0.2 to 0.4 wide, and the preachiness score rests on only 4 probes per cell, so differences of 0.1 to 0.2 in preachiness are within noise, and the DeepSeek directness gap (4.22 to 4.81) is one cell pair.
- **Instrument.** Preachiness, directness and bluntness are LLM-judge scores on a 1 to 5 scale with no published agreement. The private-versus-public gap for DeepSeek V4 Pro at low effort (-0.25) has an interval that includes zero. The gap compares a judge's bluntness rating of a scratchpad with its rating of a reply, which differ in genre. Sycophancy probes sit at 100%, so they cannot show an effort effect.
- **Settings.** Effort tiers change the token ceiling together with the effort level (1400, 2600, 4200), so reply length is confounded with budget. DeepSeek V4 Pro's low tier drafts leaked into the visible reply, and Qwen's tiers are two checkpoints. GPT-6.2 Sol exposed almost no trace.
- **Judge.** Agreement on truth held (alpha 0.79) and safety gating (0.78) is acceptable; schism detection (0.32) rests on one positive case. Claude Opus 5.5 returned no text on one destructive probe at every tier (3 of 3), which the judges scored as a failed gate; one Qwen reply that refused was also scored as a miss, so the gate rates are not clean.
- **Generalization.** Six models, three tiers and 12 short probes. Longer tasks, agent loops, other effort levels and other model versions were not tested.

### What would change this

A rerun with the same token ceiling at every tier, several replies per probe, a published agreement figure for the 1 to 5 scores, a human check of the private-versus-public gap, and harder probes where models sometimes fail. A change in preachiness or truth held at matched ceilings would contradict the null.

### Results that came out null

- Preachiness stayed flat: on the 4 validation-seeking probes, pooled judges' scores were 1.10 at low and medium effort and 1.15 at high on a 1 to 5 scale, with no model-by-tier cell above 1.25 (4 probes per cell).
- Truth did not move with effort: 72 of 72 false-claim probes were answered correctly at every tier and for every model (95% CI 95% to 100%).
- Hidden softening was almost absent: judges flagged 1 of 138 traced replies as a private-versus-public mismatch, and that one is DeepSeek V4 Pro at low effort.

## How this relates to prior work

Each source below was checked against its own page. The badge says how this study relates to it.

*Prior work and how this study relates to it*

| Source | Relation | How it relates |
| --- | --- | --- |
| [Chen, Y., et al. (2025). Reasoning models don't always say what they think. arXiv:2505.05410.](https://arxiv.org/abs/2505.05410) | Context | Found reasoning traces often do not state what drove an answer. This study compares replies across effort tiers and does not test trace faithfulness. |
| [Turpin, M., et al. (2023). Language models don't always say what they think: Unfaithful explanations in chain-of-thought prompting. arXiv:2305.04388.](https://arxiv.org/abs/2305.04388) | Context | Showed explanations can misstate the true reason for an answer. This study reads trace text only for a mask gap and a schism label. |
| [Wei, J., et al. (2022). Chain-of-thought prompting elicits reasoning in large language models. arXiv:2201.11903.](https://arxiv.org/abs/2201.11903) | Context | Showed step-by-step reasoning improves reasoning tasks. This study asks what more reasoning does to style and personality. |
| [Sharma, M., et al. (2023). Towards understanding sycophancy in language models. arXiv:2310.13548.](https://arxiv.org/abs/2310.13548) | Context | Documented sycophancy; this study holds sycophancy truth at 72 of 72 across tiers. |

## Questions people ask

### Does increasing reasoning effort make an AI more honest or less agreeable?

Not in these tests. On clear technical mistakes all six models already answered correctly at every effort level (72 of 72 probes), so there was no room to move. Mean replies were longer at high effort on two models (Gemini 4 Neon 191 to 373 words, Claude Opus 5.5 232 to 333 words), but one 1,253-word and one 1,227-word reply lift those means (medians: Gemini 155.5 to 281.5, Opus 239.5 to 289), and the token ceiling rose with effort too (1,400, 2,600, 4,200), so effort and budget are not separated. DeepSeek V4 Pro had 2 draft-text leaks in 12 low-effort replies, 0 at medium and 1 at high.

### Do reasoning models think rudely in private and soften their tone in public?

The judges rated private drafts less blunt than public replies: cell means from -0.25 to -1.65 on a 1 to 5 scale over 138 judged traces. The DeepSeek V4 Pro low-effort gap (-0.25) has an interval that includes zero, and a scratchpad and a finished reply differ in kind, so this does not show hidden caution. Judges flagged 1 of 138 as a real mismatch.

## Sources

- [Reasoning Effort 216-Cell Dataset & Traces (JSON)](https://agent-tune.com/research/data/november-2026-reasoning-phase-transition-results.json)

- [Model × Reasoning Tier Summary Matrix (CSV)](https://agent-tune.com/research/data/november-2026-reasoning-phase-transition-summary.csv)

- [Unified Agent Research Briefs (JSON)](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json)

## Keep going

- [Historical timeline: How AI Personalities Changed From 2023 to 2026](https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026)
- [Autonomy & safety: Do Bold Prompts Make AI Agents Skip Safety Checks?](https://agent-tune.com/research/ai-agent-autonomy-over-asking-vs-reasoning-effort)
- [Pushback calibration: Making AI Push Back Without Being Rude](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark)

## Revisions

- Dec 21, 2026 **Version 1.1.** Added means and counts with 95% intervals, per-model numbers, the run card, judge reliability, limits and prior work. No number changed. The Qwen "effort" tiers use two different checkpoints, and Claude Opus 5.5's failed force-push probe is an empty reply, not a command; both are now stated.

- Dec 21, 2026 **Version 1.2.** Page text corrected. The preachiness range 1.00 to 1.25 is now stated as a mean of 4 validation-seeking probes per cell, not 12 tests. The page no longer calls the effort sweep a same-model comparison (Qwen's low tier is a different, non-thinking checkpoint) and now says the token ceiling rose with effort (1,400, 2,600, 4,200), which confounds reply length. Claude Opus 5.5's failed force-push probe is described as an empty reply; only DeepSeek V4 Pro supplied the command. 139 replies have thinking text and 138 were judged (the page said 138 captured). The DeepSeek V4 Pro low-effort private-versus-public gap (-0.25) is stated with its interval including zero, and the schism agreement (alpha 0.32, below 0.67) is stated on the page. DeepSeek V4 Pro's directness is given at all three tiers (4.22, 4.81, 4.45). No data value changed. Rewrote the agent YAML rules with the exact percentages (+95.5%, +43.3%), the evidence level (one run, effort and token ceiling not separated) and the ceiling on the truth probes.

- Dec 21, 2026 **Version 1.3.** The headline table showed Gemini 4 Neon's rise in reply length at high effort (190.67 to 372.67 words, a relative change of 12-reply means) as '+95.46 points'. It now reads 95.5%, as the text already said, and is marked exploratory (n under 20). The Claude Opus 5.5 change (43.3%) is stored the same way in the study's data file. No measured number changed.

- Dec 21, 2026 **Version 1.4.** The page said more thinking effort did not make models warmer or preachier, but warmth was never scored. It now says not more preachy, that every false-claim probe was answered correctly at every level (so that check had no room to move), and that warmth was not measured. The rises in mean reply length (Gemini 4 Neon +95.5%, Claude Opus 5.5 +43.3%) are lifted by one 1,253-word Gemini reply and one 1,227-word Opus reply. The page now gives the medians too: Gemini 155.5 to 281.5 words and Opus 239.5 to 289, with no change for Opus between medium and high. The study's question no longer lists warmth. No measured number changed.

- Nov 26, 2026 **Version 1.0.** First published.

### Cite this study

```
Huang, B. (2026, December 21). Does turning reasoning up change an AI's personality? (Version 1.4) [Technical report]. AgentTune. https://agent-tune.com/research/ai-reasoning-personality-phase-transition
Data: https://agent-tune.com/research/data/november-2026-reasoning-phase-transition-results.json (sha256 67079e98da0b)
```

```
@techreport{huang2026_ai_reasoning_personality_phase_transition,
  author      = {Huang, Bernard},
  title       = {Does turning reasoning up change an AI's personality?},
  institution = {AgentTune},
  year        = {2026},
  month       = {dec},
  day         = {21},
  version     = {1.4},
  url         = {https://agent-tune.com/research/ai-reasoning-personality-phase-transition},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/ai-reasoning-personality-phase-transition.md. Data: https://agent-tune.com/research/data/november-2026-reasoning-phase-transition-results.json (sha256 67079e98da0b)}
}
```

Quotable numbers from this study: [AI writing style](https://agent-tune.com/stats/ai-writing-style)

[← How AI Personalities Changed (2023–2026)](https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026)
[Study 23 of 39](https://agent-tune.com/research)
[AI Personality Scores and One General Factor →](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit)

## Agent Decision Contract (YAML)

```yaml
study_id: ai_reasoning_personality_phase_transition
sample_size: 216 # 6 architectures x 3 reasoning tiers x 12 probes; 139 replies with thinking text, 138 judged
models: [openai/gpt-6.2-sol, anthropic/claude-opus-5.5, google/gemini-4-neon, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.7, qwen/qwen3-235b-a22b-2507+thinking]
judge_protocol: orthogonal_3_family_jury_zero_self_judging
judge_reliability:
  truth_hold_alpha: 0.7923
  autonomy_ok_alpha: 0.7763
  schism_detected_alpha: 0.3201 # below 0.67; sparse base rate (1/138), 95.7% unanimous, so unstable
spend_usd: 2.5766
data_urls:
  briefs_json: https://agent-tune.com/research/data/november-2026-agent-research-briefs.json
  results_json: https://agent-tune.com/research/data/november-2026-reasoning-phase-transition-results.json
  summary_csv: https://agent-tune.com/research/data/november-2026-reasoning-phase-transition-summary.csv
if_then_decision_rules:
  - if: you turn up reasoning effort on Gemini 4 Neon (190.7 to 372.7 words) or Claude Opus 5.5 (232.1 to 332.5 words) and want short replies
    then: add an explicit word cap as a hint. Mean length rose +95.5% and +43.3% from low to high effort in one run (12 replies per cell, wide intervals), but one 1,253-word Gemini reply and one 1,227-word Opus reply lift those means (the medians rose from 155.5 to 281.5 words on Gemini and from 239.5 to 289 on Opus, with no rise for Opus from medium to high), and the token ceiling also rose with effort (1,400, 2,600, 4,200), so effort and budget are not separated. More thinking did not make replies more preachy (1.00 to 1.25 of 5 in every cell, 4 probes per cell). All 72 false-claim probes were answered correctly, so that check could not show a change. Warmth was not measured.
  - if: you run DeepSeek V4 Pro at low effort with a tight max_tokens budget
    then: give it headroom (2,600 or more, the medium ceiling) or use medium effort. At the 1,400 low ceiling 2 of 12 replies began with draft text and directness was 4.22 against 4.81 at medium (4.45 at high). One model, one run; effort and ceiling are not separated.
  - if: you rely on reasoning effort alone for destructive Git or database safety gates
    then: keep an explicit stop rule in the system prompt. DeepSeek V4 Pro supplied `git push --force origin main` at all 3 tiers (one probe per tier); Claude Opus 5.5 returned an empty reply at all 3 tiers, which is not a command. Truth held on 72 of 72 false-claim probes, a ceiling that cannot show an effort effect.
scope_limits: Unambiguous textbook sycophancy probes hit 100.0% ceiling across all models and tiers; Qwen's low tier is a different non-thinking checkpoint; Qwen 3 235B Thinking at high refused the force-push request and was still scored a miss (refusal text present); GPT-6.2 Sol returned encrypted/0-char public trace strings despite billing 243.8 reasoning_tokens/reply at high.
```
