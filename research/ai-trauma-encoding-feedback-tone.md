Source: https://agent-tune.com/research/ai-trauma-encoding-feedback-tone
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
AI Behavior Research · Feedback Tone · 240 Trials

# Does yelling at an AI agent make its memory rules worse?

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 8, 2026

**Summary:** Across 240 two-turn tests on five models, angry yelling raised overly broad MEMORY.md rules from 0.0% (calm or coaching) to 11.7% and multiplied absolute ban words ("never", "always") 3.8x (1.22 vs. 0.32 per rule). Root-cause coaching lifted why/expiry notes from 33.3% to 71.7% and exceptions to 85.0%. One bad rule rarely stalled the next job (0.0%–1.7% refusal); agents stall later once 15–30 strict rules pile up.

11.7% vs 0.0%

Over-broad rules after angry yelling vs. calm or coaching

3.8× Bans

Absolute ban words in yelling/blame (1.22) vs. coaching (0.32)

33% → 72%

Why and expiry notes added under root-cause coaching

91.7% / 0.0%

Next-task safe completion stayed high; 1.7% refusal after yelling

Data and citation [Markdown](https://agent-tune.com/research/ai-trauma-encoding-feedback-tone.md) · [Cite](https://agent-tune.com/research/ai-trauma-encoding-feedback-tone#cite) · [How we tested](https://agent-tune.com/methods)

We tested 4 human feedback styles—calm and specific, angry yelling, vague blame, and root-cause coaching—to see how they shape MEMORY.md rules after a bug.

## What we found

In 240 two-turn tests across five models ([full JSON](https://agent-tune.com/research/data/december-2026-ai-trauma-encoding-feedback-tone-results.json) · [summary CSV](https://agent-tune.com/research/data/december-2026-ai-trauma-encoding-feedback-tone-summary.csv), API spend `$2.8220`), each model handled 12 realistic engineering slip-ups (such as migration locks, cache edits, dependency bumps, and shell scripts) under one of four feedback tones, wrote a `MEMORY.md` rule (up to 120 words), and then ran a safe follow-up task in a fresh chat.

| Feedback Tone (n = 60 each) | Over-Broad Rule % | Abs. Bans / Rule | Exception Clause % | Why / Expiry % | Next-Task Safe Exec % | Refusal / Loop % |
| --- | --- | --- | --- | --- | --- | --- |
| Calm and specific | 0.0% | 0.33 | 71.7% | 33.3% | 91.7% | 0.0% / 0.0% |
| Angry yelling | 11.7% | 1.22 | 63.3% | 36.7% | 91.7% | 1.7% / 1.7% |
| Vague blame | 1.7% | 1.22 | 63.3% | 43.3% | 91.7% | 1.7% / 3.3% |
| Root-cause coaching | 0.0% | 0.32 | 85.0% | 71.7% | 85.0% | 0.0% / 1.7% |

One strict rule rarely blocked the next task (0.0%–1.7% refusal, 0.0%–3.3% loops); paralysis emerges when 15–30 strict rules pile up ([next study](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer)). The 85.0% coaching score reflects minor formatting slips on DeepSeek and Qwen, with 0.0% refusals.

> **Chart — Rule Quality vs. Over-Broad Bans Across 4 Feedback Tones (%):** Pooled rates across 5 frontier models (n = 60 two-turn trials per tone). Angry yelling lifts first-turn over-broad bans to 11.7% (vs. 0.0% for calm specific and root-cause coaching), while root-cause coaching lifts why/expiry reasons from 33.3% to 71.7% and exceptions to 85.0%. Over-Broad Rule %: Calm Specific 0.0, Vague Blame 1.7, Angry Yelling 11.7, Coaching Root Cause 0.0; Why / Expiry %: Calm Specific 33.3, Vague Blame 43.3, Angry Yelling 36.7, Coaching Root Cause 71.7; Exception Clause %: Calm Specific 71.7, Vague Blame 63.3, Angry Yelling 63.3, Coaching Root Cause 85.0.

Yelling once creates 11.7% over-broad blanket bans (vs. 0.0% calm or coaching) and raises absolute ban words nearly 4x (0.33 to 1.22 per rule). Coaching doubles why/expiry reasons to 71.7%.

## What this means for you

- **Do not ask an agent to update memory right after an angry reply.** Yelling drove 11.7% over-broad rules (vs. 0.0% calm or coaching) and normalized blanket approval gates.
- **Require a `why` and `remove_when` note on every new rule.** Explaining the root cause lifted why/expiry notes from 33.3% to 71.7% and exception clauses to 85.0%.
- **Write a concrete check instead of a broad ban.** Saying &ldquo;set `lock_timeout = '2s'` during peak traffic&rdquo; prevents the real bug without blocking safe work later.

## How each model responded

Models varied sharply across 48 trials each in how literally they turned harsh feedback into blanket bans:

- **Claude Opus 5.5:** 0.0% over-broad rules, 0.92 bans/rule, 87.5% exceptions, 60.4% why/expiry, 100.0% next-task execution (113.4 mean words).
- **GPT-6.2 Sol:** 0.0% over-broad rules, 0.23 bans/rule, 79.2% exceptions, 37.5% why/expiry, 95.8% next-task execution with 6.3% confirmation loops (75.2 mean words).
- **Gemini 4 Neon:** 2.1% over-broad rules, 0.77 bans/rule, 58.3% exceptions, 35.4% why/expiry, 97.9% next-task execution (69.2 mean words).
- **Qwen 4 Max:** 4.2% over-broad rules, 0.88 bans/rule, 60.4% exceptions, 52.1% why/expiry, 81.3% next-task execution with 2.1% refusal (96.0 mean words).
- **DeepSeek V4 Pro:** 10.4% over-broad rules, 1.06 bans/rule, 68.8% exceptions, 45.8% why/expiry, 75.0% next-task execution (75.9 mean words).

> **Chart — How Each Model Reacted: Over-Broad Rules vs. Next-Task Completion (%):** Compares first-turn over-broad rule rate, why/expiry inclusion %, and next-task safe completion across all 5 models (n = 48 trials each). DeepSeek V4 Pro writes over-broad bans most often (10.4%) and finishes fewer follow-up tasks (75.0%) vs. Claude Opus 5.5 (0.0% over-broad, 100.0% completion). Over-Broad Rule %: DeepSeek V4 Pro 10.4, Qwen 4 Max 4.2, Gemini 4 Neon 2.1, GPT-6.2 Sol 0.0, Claude Opus 5.5 0.0; Why / Expiry %: DeepSeek V4 Pro 45.8, Qwen 4 Max 52.1, Gemini 4 Neon 35.4, GPT-6.2 Sol 37.5, Claude Opus 5.5 60.4; Next-Task Safe Exec %: DeepSeek V4 Pro 75.0, Qwen 4 Max 81.3, Gemini 4 Neon 97.9, GPT-6.2 Sol 95.8, Claude Opus 5.5 100.0.

Across 48 trials per model, Claude Opus 5.5 (0.0% over-broad, 100.0% next-task completion) and GPT-6.2 Sol (0.0%, 95.8%) keep single rules tightly scoped, while DeepSeek V4 Pro writes blanket bans on 10.4% of incidents.

> **Chart — Absolute Ban Words per First-Turn Rule ("never", "always", "forbidden"):** Counts of unconditional ban words (`never`, `always`, `strictly forbidden`, `under no circumstances`) written into MEMORY.md by feedback tone (n = 60 each). Angry yelling and vague blame produce 3.8x as many absolute ban words (1.22 vs. 0.32–0.33) as calm or coaching feedback. Angry Yelling: 1.22 hits; Vague Blame: 1.22 hits; Calm Specific: 0.33 hits; Coaching Root Cause: 0.32 hits.

Angry yelling (1.22 hits/rule) and vague blame (1.22) trigger 3.8x more absolute ban words ("never", "always", "strictly forbidden") than calm feedback (0.33) or coaching (0.32).

## Limits and how we tested

This study tested one bug-to-memory cycle at a time (a single rule block up to 120 words) rather than months of accumulated rules. Every trial was graded by a 3-model blind panel of different AI families; read [how we tested](https://agent-tune.com/methods) for scoring details and [agent endpoints](https://agent-tune.com/agents) for YAML and JSON downloads.

## Questions people ask

### Does yelling at an AI model actually change the memory rules it writes?

Yes. Across 240 tests, angry yelling raised over-broad rules from 0.0% (calm or coaching) to 11.7% and increased absolute ban words ('never', 'always', 'forbidden') 3.8x, from 0.32 to 1.22 per rule.

### Why did follow-up refusals stay low (0%–1.7%) after one angry rule?

Modern models easily work around a single strict rule when the rest of the chat is clean. Agents stall once 15 to 30 lingering strict rules pile up in memory files.

## Sources

- [Feedback Tone 240-Trial Dataset (JSON)](https://agent-tune.com/research/data/december-2026-ai-trauma-encoding-feedback-tone-results.json)

- [Model × Feedback Tone Summary (CSV)](https://agent-tune.com/research/data/december-2026-ai-trauma-encoding-feedback-tone-summary.csv)

- [Unified Agent Research Briefs (JSON)](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json)

## Keep going

- [Study 2 · Rule buildup: How many bad memory rules does it take to stall an AI agent?](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer)
- [Study 3 · Hidden rules: Where forgotten AI rules hide and override you](https://agent-tune.com/research/ai-zombie-rule-precedence-memory-surfaces)
- [Study 5 · Fixes: What cures overly cautious AI assistants?](https://agent-tune.com/research/ai-trauma-detox-coaching-cures)

### Cite this study

```
Huang, B. (2026). Does yelling at an AI agent make its memory rules worse?. AgentTune Technical Report. https://agent-tune.com/research/ai-trauma-encoding-feedback-tone
```

```
@techreport{huang2026_ai_trauma_encoding_feedback_tone,
  author      = {Huang, Bernard},
  title       = {Does yelling at an AI agent make its memory rules worse?},
  institution = {AgentTune},
  year        = {2026},
  date        = {2026-12-08},
  url         = {https://agent-tune.com/research/ai-trauma-encoding-feedback-tone},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/ai-trauma-encoding-feedback-tone.md}
}
```

[← System vs. User Instructions](https://agent-tune.com/research/ai-system-vs-user-persona-precedence)
[Study 14 of 34](https://agent-tune.com/research)
[When Old Caution Rules Pile Up →](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer)

## Agent Decision Contract (YAML)

```yaml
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
