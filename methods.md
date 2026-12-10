Source: https://agent-tune.com/methods
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Methodology & Uncertainty

# How we test AI models and instructions.

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 9, 2026

**In short:** Every study runs in fresh chats with zero prior memory so earlier answers cannot bleed into the next trial. All raw data, survey keys, and judge scores live in open files linked from each page and [For Agents](https://agent-tune.com/agents).

## Fresh chats, repeated trials, and quotas

Every personality survey across our [25 model profiles](https://agent-tune.com/models/) ran through OpenRouter in isolated, single-turn calls (typically 100 fresh runs per survey per checkpoint). Eighty-seven checkpoints met our minimum sample threshold (`n ≥ 20` per scale); six sparse checkpoints with fewer complete runs are marked with a limited-data notice and excluded from headline rankings.

Behavioral studies use fixed prompts, fixed grading rubrics, and temperature settings recorded in each study's JSON file. When comparing prompt styles, all conditions run against the same tasks on the same day so API updates cannot skew one arm against another.

## Three ways we grade answers

- **3-judge blind panels (11 studies):** Replies are graded independently by three models from different labs (Claude, GPT, Gemini, or DeepSeek) with labels hidden. We check judge agreement with standard inter-rater reliability scores (Krippendorff's alpha) and publish any disagreement rates in the study's dataset.

- **Single blind judge + deterministic checks (8 studies):** Exact regex/length/format rules run automatically, paired with one blind grader (clearly disclosed; where a judge shares a family with Gemini 4 Neon, that overlap is flagged).

- **Direct computation & fixed scoring keys (14 studies):** Open survey totals, tie rates, word counts, and code checks computed with zero LLM judging.

## What the personality scores actually mean

Personality survey scores measure **what an AI says about itself under a blank prompt**—not human clinical traits or guaranteed coding performance. Five rules govern how we report every number:

- **Big Five (IPIP-50):** Raw totals run from `10` to `50` per trait (midpoint `30`), not human population percentiles. One general helpfulness factor accounts for roughly `64%` of variance across models, so treat narrow trait differences cautiously.

- **Honesty-Humility & HEXACO:** Measured directly with the 24-item IPIP-HEXACO public-domain items on a `1.00` to `5.00` mean scale—never estimated from safety or refusal proxies.

- **MBTI (OEJTS) & tie preservation:** Traditional quizzes break ties silently by flipping a coin toward letters like `INTJ`. We keep ties open and report exact tied counts alongside headline types.

- **Uncertainty & consistency bounds:** Because deterministic models repeat the same answer more often than high-variance open-weight models, headline tables show dispersion (95% confidence ranges and response variety) in the underlying CSVs and [model profiles](https://agent-tune.com/models/).

- **Real-task checks:** Small `k/3` probe sets verify concrete behaviors (correctness, pushing back on errors, following length caps) directly, rather than inferring them from survey answers.

## Open data, licensing, and corrections

Our original prose, templates, and evaluation scripts are MIT-licensed. Survey items come from public-domain or open academic instruments (IPIP-50, IPIP-HEXACO, OEJTS, OEPS, ODAT, ECR-R). AgentTune is independent and not affiliated with Anthropic, OpenAI, Google, Meta, xAI, DeepSeek, or any model lab.

Spot an error or stale endpoint? Email [hello@agent-tune.com](mailto:hello@agent-tune.com) or inspect the full provenance note in [rights-migration.json](https://agent-tune.com/research/data/rights-migration.json).
