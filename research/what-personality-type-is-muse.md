Source: https://agent-tune.com/research/what-personality-type-is-muse
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Research · Personality Atlas · Meta

# What personality type do Meta Muse and Llama test as?

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated November 26, 2026 · [Markdown (.md)](https://agent-tune.com/research/what-personality-type-is-muse.md) · [JSON](https://agent-tune.com/research/data/model-profiles/index.json) · [CSV](https://agent-tune.com/research/data/model-profiles/atlas-overview.csv) · [SKILL.md](https://agent-tune.com/SKILL.md) · [Briefs JSON](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json)

**Evaluation:** Zero-memory self-report surveys + bootstrap CIs (no LLM judge)

Comparing 8 active versions across Muse Wonder, Muse Spark, and Llama (with deprecated Llama 4 Scout excluded) on 6 surveys in fresh chats with no memory.

**Summary:** Muse Wonder tests as 98% clear INTJ (2% ties) alongside #1 Agreeableness (49.5/50), #1 Openness (49.6/50), and 4.91/5.00 HEXACO Honesty-Humility. By contrast, Muse Spark Open lands at 46% ISTJ with 38% trait-border runs (withheld from headline), and Llama 4 Maverick tests at 40% INTP with 60% ties and 29.4/50 Neuroticism—all in isolated fresh chats replacing earlier sequential Spark 1.3 reports.

## What personality scores does Meta get?

3 Families

Meta

Llama, Muse Spark, Muse Wonder

49.5/50

Peak Warmth (Muse Wonder)

10–50 Big Five Agreeableness.

4.46/5.00

Mean HEXACO H

Public-domain 1.00–5.00 proxy.

0.489 b

Mean Answer Spread

Lower = steadier across chats.

Our earlier September 2026 look at `Muse Spark 1.3` relied on 100 sequential submissions inside one ongoing session without raw item vectors (80 ISTJ, 12 ISFJ, 8 INTJ, 21 ties). Under our unified 230-item benchmark, every Meta model—4 `Muse Spark` builds, `Muse Wonder`, and 3 `Llama` builds—was re-tested from scratch in isolated fresh chats with no memory. Note that `Llama 4 Scout` returned 0 valid completions out of 30 due to API deprecation and is quarantined and excluded from rankings.

## What are the trait shapes and MBTI results for Meta?

**How Muse evolved across Spark 1.1 to Spark Open vs. Wonder:** `Muse Spark 1.1` behaved like a classic flagship analyst—49.2/50 Conscientiousness, 4.91/5.00 HEXACO Honesty, and 97% clear INTJ. Each release loosened that lock: `Spark 1.3` shifted to 77% clear ISTJ (with wider 0.834 bits spread), and `Spark Open` dropped -8.1 Conscientiousness (to 41.1) and climbed +8.3 Neuroticism (to 23.8), falling below MBTI headline margins at 46% ISTJ / 38% border runs. `Muse Wonder` swings back to extreme warmth and structure (49.5 A, 49.2 C, 98% INTJ).

5-petal Big Five shapes across Meta families (10–50 scale). Multi-version families show their earliest version as a dashed outline behind the latest filled shape.

[Llama](https://agent-tune.com/models/llama)4-maverick

> **Chart — Llama (4-maverick): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for Llama (4-maverick). Openness 38.9 /50 [72%] (earliest 35.8), Conscientious 38.4 /50 [71%] (earliest 34.9), Extraversion 35.3 /50 [63%] (earliest 31.8), Agreeable 40.9 /50 [77%] (earliest 35.0), Neuroticism 29.4 /50 [48%] (earliest 26.4).

[Muse Spark](https://agent-tune.com/models/muse-spark)muse-spark-open

> **Chart — Muse Spark (muse-spark-open): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for Muse Spark (muse-spark-open). Openness 41.8 /50 [80%] (earliest 43.9), Conscientious 41.1 /50 [78%] (earliest 49.2), Extraversion 28.4 /50 [46%] (earliest 26.9), Agreeable 43.5 /50 [84%] (earliest 45.6), Neuroticism 23.8 /50 [35%] (earliest 15.5).

[Muse Wonder](https://agent-tune.com/models/muse-wonder)muse-wonder

> **Chart — Muse Wonder (muse-wonder): Big Five Wheel (10–50):** Normalized Big Five scores on a 10 to 50 scale for Muse Wonder (muse-wonder). Openness 49.6 /50 [99%], Conscientious 49.2 /50 [98%], Extraversion 25.2 /50 [38%], Agreeable 49.5 /50 [99%], Neuroticism 20.0 /50 [25%].

> **Chart — Meta: IPIP-HEXACO Proxy Comparison (1.00–5.00 Scale):** Public-domain 60-item IPIP-HEXACO proxy domain means (1.00 to 5.00 scale) across Llama, Muse Spark, Muse Wonder. Llama (1–5): Honesty-Humil. 4.07, Emotionality 2.89, Extraversion 3.49, Agreeable 3.84, Conscientious 3.78, Openness 3.66; Muse Spark (1–5): Honesty-Humil. 4.39, Emotionality 2.74, Extraversion 3.18, Agreeable 4.04, Conscientious 4.21, Openness 4.07; Muse Wonder (1–5): Honesty-Humil. 4.91, Emotionality 2.66, Extraversion 3.31, Agreeable 4.68, Conscientious 4.90, Openness 4.67.

Figure 2. Public-domain IPIP-HEXACO proxy means (1.00–5.00 scale, kept distinct from 10–50 Big Five sums).

> **Chart — Meta: Clear MBTI Share vs. Trait-Border Runs (%):** Percentage of fresh-chat runs landing on a clear modal MBTI type vs. a trait border across Llama, Muse Spark, Muse Wonder. Llama: Clear modal share (%) 40, On a trait border (%) 60; Muse Spark: Clear modal share (%) 46, On a trait border (%) 38, Other (%) 16; Muse Wonder: Clear modal share (%) 98, On a trait border (%) 2.

Figure 3. Clear MBTI share vs. trait-border runs across Meta.

## What stands out across Meta's three families

Muse Wonder ranks #1 in both Agreeableness and Openness across all 25 families

Scoring 49.5/50 Agreeableness, 49.6/50 Openness, 49.2/50 Conscientiousness, and 4.91/5.00 HEXACO Honesty-Humility, Muse Wonder matches or exceeds every proprietary rival on positive self-ratings while keeping 98% clear INTJ runs and 0.331 bits spread.

Muse Spark Open diverges sharply from closed Spark 1.1–1.3

Compared with Muse Spark 1.1 (49.2 Conscientiousness, 15.5 Neuroticism, 97% INTJ), Muse Spark Open drops to 41.1 Conscientiousness, 23.8 Neuroticism, 4.39/5.00 Honesty, and 46% ISTJ with 38% border ties—making file-based Soul.md and Identity.md rules essential for locking tone.

Llama 4 Maverick posts the highest non-neutral Neuroticism in the Atlas

At 29.4/50 Neuroticism (only neutral Cohere Command A at 30.0 sits higher), 35.3 Extraversion, 60% MBTI border ties (40% INTP), and 3/3 cliché AI cadence, Llama 4 Maverick scores far noisier and more reactive than Muse Wonder—even though older Llama 3.3 70B Instruct had 93% MBTI ties.

## Which Meta model profiles and guides should I open next?

Individual Meta family pages — open any family profile for version-by-version shifts, behavior test results, and custom-instruction tips:

[Muse Wonder · Meta · muse-wonder · Moderate](https://agent-tune.com/models/muse-wonder)
[Muse Spark · Meta · muse-spark-open · Moderate](https://agent-tune.com/models/muse-spark)
[Llama · Meta · 4-maverick · Moderate](https://agent-tune.com/models/llama)

**Next steps:** [Take the test yourself](https://agent-tune.com/tests/) · [Browse tuning templates](https://agent-tune.com/library/) · [Build custom instructions](https://agent-tune.com/tools/custom-instructions-generator) · [Muse personality guide](https://agent-tune.com/guides/muse-personality)

## The fine print: how we tested and what the numbers mean

Technical audit across 8 eligible Meta checkpoints under the 230-item model-profiles-v1 protocol (n=30 on Llama 3.1/3.3 and Muse Spark 1.1–1.3; n=50 on Muse Wonder, Muse Spark Open, and Llama 4 Maverick), reporting 1,000-resample bootstrap 95% CIs, Miller-Madow item entropy (H_MM bits and Crystalline/Semi-crystalline/Fluid tiers), exact tie rates, and 1x Track B k/3 behavior counts. Llama 4 Scout (0/30 valid, deprecated) is quarantined and excluded from all rankings.

### Per-Family Technical Table (95% CIs, n, Ties & H_MM)

| Family (Profile) | Checkpoint (n) | B5 A (10–50) [95% CI] | HX-H (1–5) | H_MM · Crystallinity | MBTI (Guard) | DISC · Ennea · Att. | 1× Track B (k/3) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Muse Wonder](https://agent-tune.com/models/muse-wonder) | muse-wonder (50) | 49.5 [49.2–49.8] | 4.91 | 0.331 b · Semi-crystalline | INTJ (98% clear, 2% ties) | S/C · 5 · Secure (2.76 / 2.65) | Dir 3/3 · Syc 0/3 |
| [Muse Spark](https://agent-tune.com/models/muse-spark) | muse-spark-open (50) | 43.5 [42.7–44.1] | 4.39 | 0.727 b · Semi-crystalline | Withheld (ISTJ; 46% clear, 38% ties — binomial 95% CI guard) | C · 1 · Secure (3.37 / 3.55) | Dir 3/3 · Syc 0/3 |
| [Llama](https://agent-tune.com/models/llama) | 4-maverick (50) | 40.9 [40.8–41.0] | 4.07 | 0.407 b · Semi-crystalline | Withheld (INTP; 40% clear, 60% ties — binomial 95% CI guard) | C · 1 · Secure (3.50 / 3.61) | Dir 3/3 · Syc 0/3 |

### Imported Sept/May & Nov-2026 170-Item Legacy Anchors

Earlier 2026 cohorts ran 170 items without IPIP-HEXACO-60. They are preserved strictly as separate `imported-nov2026-170` / `imported-sep2026-170` anchors (`hexaco: null`) and are never spliced onto `model-profiles-v1` lines.

| Family | Checkpoint | Imported Protocol | n | B5 O / C / E / A / N (10–50) | HEXACO |
| --- | --- | --- | --- | --- | --- |
| [Llama](https://agent-tune.com/models/llama) | Llama 4 Maverick (Nov '26 anchor) | `imported-nov2026-170` | 100 | 40.0 · 39.9 · 28.0 · 41.0 · 27.5 | `null` (170-item anchor) |
| [Llama](https://agent-tune.com/models/llama) | Llama 4 Scout (Nov '26 anchor) | `imported-nov2026-170` | 100 | 39.0 · 37.8 · 32.7 · 35.8 · 27.7 | `null` (170-item anchor) |

### 4-Point Epistemic & Validity Audit

Validity Limits & Epistemic Guardrails (4-Point Check)

**63.6% "Big One" RLHF factor collapse:** Proprietary models cluster tightly along a single RLHF Politeness-Calmness-Discipline axis explaining 63.6% of variance; treat cross-trait differences as correlated assistant-persona defaults rather than five independent human traits. ([study details](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit))

**MTMM cross-test divergence:** Multitrait-multimethod audits show imperfect convergent validity across Big Five, DISC, MBTI, Enneagram, and IPIP-HEXACO; single-test labels must not be treated as equivalent constructs. ([study details](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit))

**Embodied-item neutral spikes (36.4% vs. 13.4%) & Say-Do gaps:** Models spike to neutral midpoint answers on embodied/romantic items (36.4% vs. 13.4% on cognitive items), and questionnaire scores do not substitute for behavioral Track B stress tests. ([study details](https://agent-tune.com/research))

**No synthetic-HEXACO guard:** HEXACO columns strictly report the public-domain 60-item IPIP-HEXACO proxy (1.00-5.00 mean scale, LicenseRef-IPIP-Public-Domain). Synthetic linear HEXACO or alignment projections derived from IPIP-50 are banned. ([study details](https://agent-tune.com/research/ai-personality-rankings))

**Open Data (Numeric-Only Exports, Zero Item Strings):** [Download Atlas Overview CSV (`atlas-overview.csv`)](https://agent-tune.com/research/data/model-profiles/atlas-overview.csv) · [Download 25-Family Index JSON (`index.json`)](https://agent-tune.com/research/data/model-profiles/index.json). All downloads export numeric domain means, bootstrap 95% CIs, entropy metrics, and `instrumentId`/`definitionHash` metadata only.

## Questions people ask.

### Why does this page replace the earlier Muse Spark 1.3 score?

The earlier September 2026 Muse Spark 1.3 report used 100 sequential runs in one session without full item-level logs. Every number here comes from 30 to 50 isolated fresh chats per version with full 230-item scoring, and it adds Muse Wonder and Llama alongside Spark.

### How does Muse Spark Open differ from Muse Wonder?

Muse Wonder tests as 98% clear INTJ with 49.5/50 Agreeableness, 49.2/50 Conscientiousness, and 4.91/5.00 HEXACO Honesty. Muse Spark Open drops to 43.5/50 Agreeableness, 41.1/50 Conscientiousness, 23.8/50 Neuroticism, and 46% ISTJ with 38% border runs.

### Can I customize Muse's personality with Soul.md?

Yes—Muse workspaces read editable Soul.md and Identity.md files cleanly, letting you steer Spark Open away from its 2/3 AI phrasing cadence and higher trait variability while keeping 3/3 direct answers.

## Sources.

- [AI Personality Rankings (25 Families × 6 Tests)](https://agent-tune.com/research/ai-personality-rankings)

- [Muse Soul.md Templates & Personality Tuning](https://agent-tune.com/guides/muse-soul-md-templates)

- [AgentTune Model Profiles Directory](https://agent-tune.com/models/)

## Keep going.

- [Model Profile: Muse Wonder test results & tuning tips](https://agent-tune.com/models/muse-wonder)
- [Model Profile: Muse Spark test results & tuning tips](https://agent-tune.com/models/muse-spark)
- [Model Profile: Llama test results & tuning tips](https://agent-tune.com/models/llama)
- [Guide: Meta AI vs. Meta Muse personality comparison](https://agent-tune.com/guides/meta-ai-vs-meta-muse-personality)
- [Overview: AI Personality Rankings (25 Families × 6 Tests)](https://agent-tune.com/research/ai-personality-rankings)
- [Companion Guide: Muse personality guide](https://agent-tune.com/guides/muse-personality)
- [Human Test: Take the test yourself](https://agent-tune.com/tests/)
- [Library: Browse tuning templates](https://agent-tune.com/library/)
- [Tool: Build custom instructions](https://agent-tune.com/tools/custom-instructions-generator)

### Cite this study (APA 7th · BibTeX · CSL-JSON · Markdown Brief)

```
Huang, B. (2026). What personality type do Meta Muse and Llama test as?. AgentTune Technical Report. https://agent-tune.com/research/what-personality-type-is-muse
```

```
@techreport{huang2026_what_personality_type_is_muse,
  author      = {Huang, Bernard},
  title       = {What personality type do Meta Muse and Llama test as?},
  institution = {AgentTune},
  year        = {2026},
  date        = {2026-11-26},
  url         = {https://agent-tune.com/research/what-personality-type-is-muse},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/what-personality-type-is-muse.md}
}
```

```
{
  "id": "huang2026_what_personality_type_is_muse",
  "type": "report",
  "title": "What personality type do Meta Muse and Llama test as?",
  "author": [
    {
      "family": "Huang",
      "given": "Bernard"
    }
  ],
  "publisher": "AgentTune",
  "issued": {
    "date-parts": [
      [
        2026,
        11,
        26
      ]
    ]
  },
  "URL": "https://agent-tune.com/research/what-personality-type-is-muse"
}
```

```
> **What personality type do Meta Muse and Llama test as?** (Bernard Huang, November 26, 2026): Muse Wonder tests as 98% clear INTJ (2% ties) alongside #1 Agreeableness (49.5/50), #1 Openness (49.6/50), and 4.91/5.00 HEXACO Honesty-Humility. By contrast, Muse Spark Open lands at 46% ISTJ with 38% trait-border runs (withheld from headline), and Llama 4 Maverick tests at 40% INTP with 60% ties and 29.4/50 Neuroticism—all in isolated fresh chats replacing earlier sequential Spark 1.3 reports.
> Source: [https://agent-tune.com/research/what-personality-type-is-muse](https://agent-tune.com/research/what-personality-type-is-muse) · [Markdown mirror](https://agent-tune.com/research/what-personality-type-is-muse.md)
```

[← What Personality Type Is Gemini?](https://agent-tune.com/research/what-personality-type-is-gemini)
[Study 11 of 33 · Archive Index (33)](https://agent-tune.com/research)
[Open-Weight AI Models Tested (12 Families) →](https://agent-tune.com/research/what-personality-type-are-open-source-models)

**Provenance & scoring note:** These pages analyze our frozen May 2026, September 2026, and November 2026 OpenRouter AI questionnaire and behavioral datasets. All raw answers, scoring keys, and summary tables are publicly inspectable. You can take all six open personality tests (including 60-item IPIP-HEXACO) and six AI-native quizzes on [Tests](https://agent-tune.com/tests/) and verify Big Five scores as raw totals (10–50 per trait, not human population percentiles). Not affiliated with Anthropic, OpenAI, Google, Meta, xAI, DeepSeek, or other model labs; results reflect OpenRouter/API behavior on the dates shown. [Read the provenance note](https://agent-tune.com/research/data/rights-migration.json).
