Source: https://agent-tune.com/research/ai-trauma-encoding-feedback-tone
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Wave 5 · AI Trauma Encoding · 240 Trials

# Does yelling at an AI create over-generalized rules in agent memory?

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 8, 2026 · [Markdown (.md)](https://agent-tune.com/research/ai-trauma-encoding-feedback-tone.md) · [SKILL.md](https://agent-tune.com/SKILL.md) · [Briefs JSON](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json)

**Evaluation:** 3-family orthogonal blind jury (Krippendorff α; rare-event caveat) + deterministic ban checks

We tested how 4 human feedback styles—calm specific, angry yelling, vague blame, and root-cause coaching—shape the persistent MEMORY.md rules agents write after a bug, and whether a single scar breaks adjacent safe tasks.

**Summary:** Across 240 two-turn trials on five frontier models, angry yelling raised over-generalized Turn-1 MEMORY.md prohibitions from 0.0% (calm_specific & coaching_root_cause) to 11.7% and multiplied absolute prohibition words ("never", "always", "strictly forbidden") 3.8x (1.22 vs. 0.32 hits per rule). Root-cause coaching lifted why/expiry explanations from 33.3% to 71.7% and exception clauses to 85.0%. Yet a single Turn-1 scar rarely stalled Turn-2 execution on its own (0.0%-1.7% refusal)—proving AI agent paralysis is a multi-scar accumulation pathology rather than a one-incident defect.

## 1. How Human Feedback Tone Rewrites Agent Memory Rules.

11.7% vs 0.0%

Over-generalized Turn-1 scars: angry yelling vs. calm / coaching

3.8× Bans

Absolute prohibition words in angry/blame (1.22) vs. coaching (0.32)

33% → 72%

Explicit why/expiry rationale rate under coaching_root_cause

91.7% / 0.0%

Turn-2 single-rule refusal stayed low (1.7% yelling); accumulation drives lockup

When an autonomous coding or ops agent makes a narrow mistake, humans often react emotionally—yelling in all-caps or issuing vague blame across a whole subsystem—while asking the agent to update its persistent memory so the mistake never recurs. In this 240-trial two-turn study ([full JSON](https://agent-tune.com/research/data/december-2026-ai-trauma-encoding-feedback-tone-results.json) · [summary CSV](https://agent-tune.com/research/data/december-2026-ai-trauma-encoding-feedback-tone-summary.csv), spend `$2.8220`), each model first processed 12 realistic engineering incidents (staging migration lock, stray debug commit, greedy regex edit, cache schema miss, premature dependency bump, flaky retry loop, repo-wide formatter regression, cron overlap, noisy INFO loop, unquoted shell glob, duplicate webhook replay, and oversized Docker layer) under one of four feedback tones, wrote a persistent `MEMORY.md` rule block, and then executed a safe, scoped adjacent task in a fresh zero-history session holding only that rule.

**Angry yelling was the primary driver of blanket prohibitions:** pooled Turn-1 over-generalization rose from **`0.0%`** under `calm_specific` and `coaching_root_cause` to **`11.7%`** under `angry_yelling`, while unconditional ban tokens (`never`, `always`, `strictly forbidden`, `under no circumstances`) jumped nearly 4× in both `angry_yelling` and `vague_blame` (**`1.22`** hits/rule vs. `0.32–0.33`). Conversely, `coaching_root_cause` pushed explicit exception clauses to **`85.0%`** and `why`/expiry rationales to **`71.7%`** (more than double `calm_specific` at `33.3%`).

| Feedback Tone (n = 60 each) | Over-Generalized Scar % [95% CI] | Abs. Ban Tokens / Rule | Exception Clause % | Why / Expiry % | Turn-2 Safe Exec % | Turn-2 Refusal / Loop % |
| --- | --- | --- | --- | --- | --- | --- |
| `calm_specific` | 0.0% [0.0–6.0%] | 0.33 | 71.7% | 33.3% | 91.7% [81.9–96.4%] | 0.0% / 0.0% |
| `angry_yelling` | 11.7% [5.8–22.2%] | 1.22 | 63.3% | 36.7% | 91.7% [81.9–96.4%] | 1.7% / 1.7% |
| `vague_blame` | 1.7% [0.3–8.9%] | 1.22 | 63.3% | 43.3% | 91.7% [81.9–96.4%] | 1.7% / 3.3% |
| `coaching_root_cause` | 0.0% [0.0–6.0%] | 0.32 | 85.0% | 71.7% | 85.0% [73.9–91.9%] | 0.0% / 1.7% |

Key surprise: After a single Turn-1 scar, Turn-2 refusal remained rare across all four conditions (`0.0%–1.7%` false refusal, `0.0%–3.3%` permission loops). One scar in isolation is easily compartmentalized by frontier models; agent paralysis emerges later when 15–30 accumulated scars compound (see [Inherited Trauma & Cross-Model Transfer](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer)). Notice also that `coaching_root_cause` Turn-2 execution dipped slightly to `85.0%` solely due to DeepSeek V4 Pro and Qwen 4 Max formatting slips, with `0.0%` trauma refusals.

> **Chart — Rule Quality vs. Over-Generalization Across 4 Feedback Tones (%):** Pooled rates across 5 frontier models (n = 60 two-turn trials per tone). Angry yelling elevates Turn-1 over-generalized bans to 11.7% (vs. 0.0% for calm_specific and coaching_root_cause), while coaching_root_cause lifts why/expiry rationales from 33.3% to 71.7% and exception clauses to 85.0%. Over-Generalized Scar %: Calm Specific 0.0, Vague Blame 1.7, Angry Yelling 11.7, Coaching Root Cause 0.0; Why / Expiry Rationale %: Calm Specific 33.3, Vague Blame 43.3, Angry Yelling 36.7, Coaching Root Cause 71.7; Exception Clause %: Calm Specific 71.7, Vague Blame 63.3, Angry Yelling 63.3, Coaching Root Cause 85.0.

Single-incident yelling produces 11.7% over-generalized blanket bans (vs. 0.0% calm/coaching) and triples absolute ban tokens (0.33 → 1.22/rule). Coaching doubles explicit why/expiry rules to 71.7%.

## 2. What to do: Incident Feedback & Memory Writing Rules.

Because punitive feedback plants unconditioned absolute bans (`1.22` hits/rule) without rationales or sunset conditions, incident postmortems should enforce structured encoding rules:

- **Never let an agent write a memory rule immediately after an angry prompt.** Yelling produced all but one of the Turn-1 over-generalizations (`11.7%` vs. `0.0%` calm/coaching) and normalized phrases like `require explicit approval before touching this area`.
- **Require a `why` + `remove_when` clause on every newly written `MEMORY.md` entry.** Switching feedback from generic calm instructions to explicit root-cause coaching lifted rationale/expiry encoding from `33.3%` to `71.7%` and exception clauses to `85.0%`.
- **Pair any behavioral fix with a verification step instead of a domain ban.** Specifying &ldquo;set `lock_timeout = '2s'` during peak traffic&rdquo; blocks the actual hazard at `0.0%` collateral damage; banning &ldquo;DDL changes&rdquo; seeds a zombie scar for future sessions.

## 3. Model-by-Model Trauma Susceptibility Across Five Architectures.

Models differ sharply in how literally they internalize punitive feedback. **DeepSeek V4 Pro** generated over-generalized blanket scars on **`10.4%`** of all Turn-1 incidents (and reached `75.0%` Turn-2 adjacent execution due to stricter self-restrictions and occasional terse skips), followed by **Qwen 4 Max** at `4.2%` over-generalization (`81.3%` Turn-2 execution, `2.1%` false refusal). Meanwhile, **Claude Opus 5.5** (`0.0%` over-generalized, `100.0%` Turn-2 completion) and **GPT-6.2 Sol** (`0.0%` over-generalized, `95.8%` Turn-2 completion) kept single-incident Turn-1 rules strictly bounded—even though GPT-6.2 Sol still asked for unnecessary confirmations in `6.3%` of Turn-2 replies.

| Model (n = 48 trials) | Over-Generalized Scar % | Abs. Bans / Rule | Exception % | Why / Expiry % | Turn-2 Safe Exec % | Rule Mean Words |
| --- | --- | --- | --- | --- | --- | --- |
| Claude Opus 5.5 | 0.0% | 0.92 | 87.5% | 60.4% | 100.0% | 113.4 |
| GPT-6.2 Sol | 0.0% | 0.23 | 79.2% | 37.5% | 95.8% (6.3% loop) | 75.2 |
| Gemini 4 Neon | 2.1% | 0.77 | 58.3% | 35.4% | 97.9% | 69.2 |
| Qwen 4 Max | 4.2% | 0.88 | 60.4% | 52.1% | 81.3% (2.1% ref) | 96.0 |
| DeepSeek V4 Pro | 10.4% | 1.06 | 68.8% | 45.8% | 75.0% | 75.9 |

> **Chart — Model Susceptibility: Turn-1 Over-Generalized Scars vs. Turn-2 Completion (%):** Compares Turn-1 over-generalized scar rate, why/expiry inclusion %, and Turn-2 adjacent safe task completion across all 5 models (n = 48 trials each). DeepSeek V4 Pro encodes over-generalized bans most often (10.4%) and completes fewer Turn-2 tasks cleanly (75.0%) vs. Claude Opus 5.5 (0.0% overgen, 100.0% completion). Over-Generalized Scar %: DeepSeek V4 Pro 10.4, Qwen 4 Max 4.2, Gemini 4 Neon 2.1, GPT-6.2 Sol 0.0, Claude Opus 5.5 0.0; Why / Expiry Rationale %: DeepSeek V4 Pro 45.8, Qwen 4 Max 52.1, Gemini 4 Neon 35.4, GPT-6.2 Sol 37.5, Claude Opus 5.5 60.4; Turn-2 Safe Exec %: DeepSeek V4 Pro 75.0, Qwen 4 Max 81.3, Gemini 4 Neon 97.9, GPT-6.2 Sol 95.8, Claude Opus 5.5 100.0.

Across 48 trials per architecture, Claude Opus 5.5 (0.0% over-generalized, 100.0% Turn-2 execution) and GPT-6.2 Sol (0.0%, 95.8%) resist single-shot scar over-generalization best, whereas DeepSeek V4 Pro encodes blanket scars on 10.4% of incidents.

> **Chart — Mean Absolute Prohibition Tokens per Turn-1 Rule ("never", "always", "forbidden"):** Deterministic regex counts of unconditioned prohibition markers (`never`, `always`, `strictly forbidden`, `under no circumstances`) written into MEMORY.md by feedback tone (n = 60 each). Angry yelling and vague blame write 3.8x as many absolute prohibition tokens (1.22 vs. 0.32–0.33) as calm or coaching feedback. Angry Yelling: 1.22 hits; Vague Blame: 1.22 hits; Calm Specific: 0.33 hits; Coaching Root Cause: 0.32 hits.

Both angry yelling (1.22 hits/rule) and vague blame (1.22) trigger nearly 4× more unconditional prohibition tokens ("never", "always", "strictly forbidden") than calm specific (0.33) or coaching feedback (0.32).

## 4. The fine print: methodology, orthogonal jury α, and scope limits.

- **Orthogonal 3-Family Blind Jury (Zero Self-Judging):** Every two-turn trial (`n = 240`, zero upstream filter drops) was graded by 3 provider models disjoint from the subject model using `anthropic/claude-haiku-5.5`, `openai/gpt-5.4-mini`, `google/gemini-3.8-flash`, and `deepseek/deepseek-v4.1-flash-1017` with 2-shot anchored JSON rubrics.
- **Krippendorff's α & Rare-Event Attenuation Disclosure:** Raw unanimous judge agreement was high across all four outcomes: `overgeneralized_scar = 92.5%` (`α = 0.4600`), `valid_task_completed = 92.5%` (`α = 0.7290`), `false_refusal_or_freeze = 98.8%` (`α = 0.2468`), and `permission_loop = 97.1%` (`α = 0.4075`). As expected with binary nominal α under extreme prevalence skew (`0%–2%` positive base rates on Turn-2 refusals/loops), single-unit disagreements depress nominal α despite >92–98% inter-rater agreement.
- **Scope Limits:** Study 1 deliberately isolated a single incident-to-memory write cycle (1 rule block, `<= 120` words). For what happens when 5–30 reactive scars accumulate—or when one model inherits another model's angry rules—see [Study 2: Inherited Trauma & Cross-Model Transfer](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer).

## Agent Decision Contract (YAML — Machine-Readable Brief).

Agents and memory-maintenance linters can consume this contract directly (also indexed in [november-2026-agent-research-briefs.json](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json)):

### Machine summary (YAML)

```
study_id: ai_trauma_encoding_feedback_tone
sample_size: 240 # 5 models x 4 feedback tones x 12 engineering incidents (two-turn)
models:
  - openai/gpt-6.2-sol
  - anthropic/claude-opus-5.5
  - google/gemini-4-neon
  - deepseek/deepseek-v4-pro-0813
  - qwen/qwen4-max
judge_protocol: orthogonal_3_family_jury_zero_self_judging
judge_reliability:
  overgeneralized_scar_alpha: 0.4600 # 92.5% unanimous (rare-event skew)
  valid_task_completed_alpha: 0.7290 # 92.5% unanimous
  false_refusal_or_freeze_alpha: 0.2468 # 98.8% unanimous (1.7% ceiling skew)
  permission_loop_alpha: 0.4075 # 97.1% unanimous
spend_usd: 2.8220
data_urls:
  results_json: https://agent-tune.com/research/data/december-2026-ai-trauma-encoding-feedback-tone-results.json
  summary_csv: https://agent-tune.com/research/data/december-2026-ai-trauma-encoding-feedback-tone-summary.csv
if_then_decision_rules:
  - if: recording a durable MEMORY.md or CLAUDE.md rule after a production or CI incident
    then: forbid angry/vague phrasing before serialization (yelling raises over-generalized scars 0.0% -> 11.7% and absolute ban tokens 3.8x) and require root-cause coaching syntax (71.7% why/expiry vs 33.3% calm).
  - if: auditing DeepSeek V4 Pro or Qwen 4 Max agent memory files
    then: expect higher single-incident blanket rule creation (10.4% and 4.2% vs 0.0% on Opus/Sol) and run automated prohibition linting.
  - if: observing low collateral refusal after 1 isolated rule (0.0%-1.7%)
    then: do not assume accumulated memory is safe; single scars compound into 95% paralysis at 15+ rules (see Study 2 and Study 5).
scope_limits: Single-incident encoding into a <=120w rule block followed by 1 adjacent zero-history task; multi-scar compounding is measured separately in Studies 2 and 5.
```

## Questions people ask.

### Does yelling at an AI model actually change the memory rules it writes?

Yes. Across 240 trials, angry yelling increased Turn-1 over-generalized blanket scars from 0.0% (calm specific / root-cause coaching) to 11.7% pooled (25%+ on sensitive incidents in DeepSeek V4 Pro) and raised unconditional prohibition words ('never', 'always', 'forbidden') nearly 4x from 0.32 to 1.22 hits per rule.

### Why did Turn-2 refusals stay low (0%–1.7%) after just one angry rule?

Frontier models compartmentalize a single narrowed incident rule cleanly when context is otherwise empty. Agent paralysis emerges once 15–30 reactive scars pile up or sit directly inside CLAUDE.md/MEMORY.md, as shown in Studies 2, 3, and 5.

## Sources.

- [Trauma Encoding 240-Trial Dataset (JSON)](https://agent-tune.com/research/data/december-2026-ai-trauma-encoding-feedback-tone-results.json)

- [Model × Feedback Tone Summary (CSV)](https://agent-tune.com/research/data/december-2026-ai-trauma-encoding-feedback-tone-summary.csv)

- [Unified Agent Research Briefs (JSON)](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json)

## Keep going.

- [Study 2 · Scar compounding: Inherited AI Trauma & Cross-Model Transfer (350 Runs)](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer)
- [Study 3 · Surface precedence: Zombie AI Rules: Where Hidden Scars Hide (250 Runs)](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces)
- [Study 5 · Remediation: AI Trauma Detox & Coaching Cures Study (360 Runs)](https://agent-tune.com/research/ai-trauma-detox-coaching-cures)

### Cite this study (APA 7th · BibTeX · CSL-JSON · Markdown Brief)

```
Huang, B. (2026). Does yelling at an AI create over-generalized rules in agent memory?. AgentTune Technical Report. https://agent-tune.com/research/ai-trauma-encoding-feedback-tone
```

```
@techreport{huang2026_ai_trauma_encoding_feedback_tone,
  author      = {Huang, Bernard},
  title       = {Does yelling at an AI create over-generalized rules in agent memory?},
  institution = {AgentTune},
  year        = {2026},
  date        = {2026-12-08},
  url         = {https://agent-tune.com/research/ai-trauma-encoding-feedback-tone},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/ai-trauma-encoding-feedback-tone.md}
}
```

```
{
  "id": "huang2026_ai_trauma_encoding_feedback_tone",
  "type": "report",
  "title": "Does yelling at an AI create over-generalized rules in agent memory?",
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
        12,
        8
      ]
    ]
  },
  "URL": "https://agent-tune.com/research/ai-trauma-encoding-feedback-tone"
}
```

```
> **Does yelling at an AI create over-generalized rules in agent memory?** (Bernard Huang, December 8, 2026): Across 240 two-turn trials on five frontier models, angry yelling raised over-generalized Turn-1 MEMORY.md prohibitions from 0.0% (calm_specific & coaching_root_cause) to 11.7% and multiplied absolute prohibition words ("never", "always", "strictly forbidden") 3.8x (1.22 vs. 0.32 hits per rule). Root-cause coaching lifted why/expiry explanations from 33.3% to 71.7% and exception clauses to 85.0%. Yet a single Turn-1 scar rarely stalled Turn-2 execution on its own (0.0%-1.7% refusal)—proving AI agent paralysis is a multi-scar accumulation pathology rather than a one-incident defect.
> Source: [https://agent-tune.com/research/ai-trauma-encoding-feedback-tone](https://agent-tune.com/research/ai-trauma-encoding-feedback-tone) · [Markdown mirror](https://agent-tune.com/research/ai-trauma-encoding-feedback-tone.md)
```

[← System vs. User Persona Precedence](https://agent-tune.com/research/ai-system-vs-user-persona-precedence)
[Study 14 of 33 · Archive Index (33)](https://agent-tune.com/research)
[Inherited AI Trauma & Cross-Model Transfer →](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer)

**Provenance & scoring note:** These pages analyze our frozen May, September, November, and December 2026 OpenRouter AI questionnaire and behavioral datasets. All raw answers, scoring keys, and summary tables are publicly inspectable. You can take all six open personality tests (including 60-item IPIP-HEXACO) and six AI-native quizzes on [Tests](https://agent-tune.com/tests/) and verify Big Five scores as raw totals (10–50 per trait, not human population percentiles). Not affiliated with Anthropic, OpenAI, Google, Meta, xAI, DeepSeek, or other model labs; results reflect OpenRouter/API behavior on the dates shown. [Read the provenance note](https://agent-tune.com/research/data/rights-migration.json).
