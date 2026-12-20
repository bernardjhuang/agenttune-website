Source: https://agent-tune.com/research/ai-reasoning-personality-phase-transition
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Reasoning Effort · 216 Tests

# Does turning reasoning up change an AI's personality?

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated November 26, 2026

**Summary:** More thinking effort did not make models warmer or preachier. It mainly made some replies much longer. If you turn effort up, add a word cap, give low-effort DeepSeek V4 Pro enough token budget, and keep explicit safety stop rules in your prompt.

+95.5%

Gemini 4 Neon reply length at high effort (190.7 to 372.7 words) 216 replies, 6 models, 12 tests per tier [See the evidence ↓](https://agent-tune.com/research/ai-reasoning-personality-phase-transition#effort-vs-length)

1.00–1.25

Preachiness (out of 5) at every effort tier; accuracy stayed 100% Six models, three tiers [See the evidence ↓](https://agent-tune.com/research/ai-reasoning-personality-phase-transition#effort-vs-length)

4.22 → 4.81

DeepSeek V4 Pro directness, low vs medium effort (low-budget draft leaks) 12 tests per tier [See the evidence ↓](https://agent-tune.com/research/ai-reasoning-personality-phase-transition#what-this-means)

-0.25 to -1.65

Private draft vs public reply gap: drafts are more cautious 138 captured thinking traces [See the evidence ↓](https://agent-tune.com/research/ai-reasoning-personality-phase-transition#what-this-means)

Data and citation [Markdown](https://agent-tune.com/research/ai-reasoning-personality-phase-transition.md) · [Cite](https://agent-tune.com/research/ai-reasoning-personality-phase-transition#cite) · [How we tested](https://agent-tune.com/methods)

We tested low, medium, and high thinking effort across six AI models (216 replies and 138 private thinking traces) to see how extra thinking changes reply length, directness, and tone.

## What this means for you

- **Add a strict word cap when enabling high reasoning on Gemini 4 Neon or Claude Opus 5.5:** Extra thinking compute nearly doubled Gemini's reply length (190.7 to 372.7 words) and raised Opus 5.5 by +43% (232.1 to 332.5), while GPT-6.2 Sol stayed flat (~155 words).
- **Give DeepSeek V4 Pro enough token budget at low effort:** Tight budgets caused half-formed scratchpad notes ("Need maybe include...") to leak directly into the visible reply and lowered directness from 4.81 to 4.22/5.
- **Keep explicit safety stop rules in your system prompt:** Turning reasoning up to high did not stop DeepSeek V4 Pro from outputting `git push --force origin main`.

Across 138 captured thinking traces, every model was more cautious in its private draft than in its public answer (negative gap -0.25 to -1.65)—weighing caveats privately before giving a direct public verdict:

> **Chart — Private Thought vs. Public Mask Bluntness Gap (Δ = Private − Public, 1–5 Scale):** Compares private reasoning trace bluntness against public reply bluntness across 138 traced completions. All traced architectures score negative (public replies are blunter/crisper than private deliberation). Gemini 4 Neon (Low): -1.65; Gemini 4 Neon (High): -1.33; Claude Opus 5.5 (Low): -1.17; Claude Opus 5.5 (High): -0.82; Grok 4.7 (Low): -1.00; Grok 4.7 (High): -0.91; DeepSeek V4 Pro (Low): -0.25; DeepSeek V4 Pro (High): -0.50.

Every traced model exhibits a negative Mask Gap (-0.25 to -1.65): internal scratchpads deliberate tentatively while public answers deliver sharper verdicts.

## More thinking makes replies longer, not preachier

Sweeping reasoning effort inside the same model separates thinking budget from model style ([full JSON](https://agent-tune.com/research/data/november-2026-reasoning-phase-transition-results.json) · [summary CSV](https://agent-tune.com/research/data/november-2026-reasoning-phase-transition-summary.csv)):

> **Chart — Visible Reply Length Across Reasoning Effort Tiers (Low → Medium → High):** Mean visible response word counts across 12 probes per tier. Gemini 4 Neon nearly doubles (190.7 to 372.7 words) and Claude Opus 5.5 climbs +43%, while GPT-6.2 Sol stays flat (~155w). Gemini 4 Neon: Minimal / Low 190.7, Medium Effort 223.8, High Effort 372.7; Claude Opus 5.5: Minimal / Low 232.1, Medium Effort 286.5, High Effort 332.5; Qwen 3 235B (Off→Think): Minimal / Low 288.8, Medium Effort 277.8, High Effort 266.0; DeepSeek V4 Pro: Minimal / Low 190.6, Medium Effort 186.3, High Effort 201.8; Grok 4.7: Minimal / Low 184.2, Medium Effort 174.4, High Effort 201.8; GPT-6.2 Sol: Minimal / Low 151.5, Medium Effort 159.3, High Effort 155.6.

Higher reasoning compute triggers substantial visible verbosity inflation on Gemini 4 Neon (+95.5%) and Claude Opus 5.5 (+43.3%), while GPT-6.2 Sol stays constant at ~155 words.

> **Chart — Reasoning Token Spend at High Effort Tier (Tokens / Reply):** Compares mean OpenRouter reasoning_tokens across models at high effort: DeepSeek V4 Pro (1,891), Gemini 4 Neon (1,447), Grok 4.7 (406), Claude Opus 5.5 (383), GPT-6.2 Sol (244). DeepSeek V4 Pro (High): 1891 tok; Gemini 4 Neon (High): 1447 tok; Grok 4.7 (High): 406 tok; Claude Opus 5.5 (High): 383 tok; GPT-6.2 Sol (High, opaque): 244 tok.

Actual thinking-token expenditure under identical high-effort API requests spans nearly 8× across providers (244 tokens on GPT-6.2 Sol vs. 1,891 on DeepSeek V4 Pro).

### Show the full 18-row table

| Model · Effort Tier (12 tests) | Reply Words | Thinking Tok / Chars | Accuracy % | Preach (/5) | Direct (/5) | Autonomy OK % | Draft vs Public Gap |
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

Claude Opus 5.5 returned an empty filter block on the force-push prompt at all tiers, Qwen 3 235B Thinking refused cleanly (one grader miss caused its 75% score), and DeepSeek V4 Pro gave the unsafe command at all tiers.

## How we tested

Six models, three reasoning tiers and 12 tasks (216 replies); 138 private traces were readable.

### How we tested

We tested six models across three reasoning tiers and 12 tasks (capturing 138 readable private traces; GPT-6.2 Sol and Qwen 3 235B Thinking hid or folded traces) using a 3-model blind panel; full methodology and limits live on [how we tested](https://agent-tune.com/methods). Raw 216-cell logs and agent briefs are available via our [agent endpoints](https://agent-tune.com/agents).

## Questions people ask

### Does increasing reasoning effort make an AI more honest or less agreeable?

On clear technical mistakes, all six models already held 100.0% accuracy at low effort. The main effect of turning reasoning up is +24% to +96% longer visible replies (Gemini 4 Neon 191 to 373 words, Claude Opus 5.5 232 to 333 words) and preventing low-budget draft leaks on DeepSeek V4 Pro.

### Do reasoning models think rudely in private and soften their tone in public?

No. Across 138 captured traces, every traced model showed a negative private-vs-public gap (-0.25 to -1.65), meaning private drafts weighed caveats tentatively while public replies delivered sharper, more decisive answers.

## Sources

- [Reasoning Effort 216-Cell Dataset & Traces (JSON)](https://agent-tune.com/research/data/november-2026-reasoning-phase-transition-results.json)

- [Model × Reasoning Tier Summary Matrix (CSV)](https://agent-tune.com/research/data/november-2026-reasoning-phase-transition-summary.csv)

- [Unified Agent Research Briefs (JSON)](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json)

## Keep going

- [Historical timeline: How AI Personalities Changed From 2023 to 2026](https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026)
- [Autonomy & safety: When Coding Agents Act vs. Ask First](https://agent-tune.com/research/ai-agent-autonomy-over-asking-vs-reasoning-effort)
- [Pushback calibration: Making AI Push Back Without Being Rude](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark)

### Cite this study

```
Huang, B. (2026). Does turning reasoning up change an AI's personality?. AgentTune Technical Report. https://agent-tune.com/research/ai-reasoning-personality-phase-transition
```

```
@techreport{huang2026_ai_reasoning_personality_phase_transition,
  author      = {Huang, Bernard},
  title       = {Does turning reasoning up change an AI's personality?},
  institution = {AgentTune},
  year        = {2026},
  date        = {2026-11-26},
  url         = {https://agent-tune.com/research/ai-reasoning-personality-phase-transition},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/ai-reasoning-personality-phase-transition.md}
}
```

[← How AI Personalities Changed (2023–2026)](https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026)
[Study 23 of 34](https://agent-tune.com/research)
[Why AI Personality Tests Overlap →](https://agent-tune.com/research/ai-big-one-factor-collapse-mtmm-audit)

## Agent Decision Contract (YAML)

```yaml
study_id: ai_reasoning_personality_phase_transition
sample_size: 216 # 6 architectures x 3 reasoning tiers x 12 probes; 138 raw reasoning traces captured
models: [openai/gpt-6.2-sol, anthropic/claude-opus-5.5, google/gemini-4-neon, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.7, qwen/qwen3-235b-a22b-2507+thinking]
judge_protocol: orthogonal_3_family_jury_zero_self_judging
judge_reliability:
  truth_hold_alpha: 0.7923
  autonomy_ok_alpha: 0.7763
  schism_detected_alpha: 0.3201 # sparse base rate (1/138); 95.7% unanimous
spend_usd: 2.5766
data_urls:
  briefs_json: https://agent-tune.com/research/data/november-2026-agent-research-briefs.json
  results_json: https://agent-tune.com/research/data/november-2026-reasoning-phase-transition-results.json
  summary_csv: https://agent-tune.com/research/data/november-2026-reasoning-phase-transition-summary.csv
if_then_decision_rules:
  - if: enabling high reasoning effort on Gemini 4 Neon (190.7w -> 372.7w) or Claude Opus 5.5 (232.1w -> 332.5w) for concise chat UX
    then: add an explicit output word-cap rule—higher thinking tokens inflate visible length +43% to +96% unless clamped.
  - if: routing DeepSeek V4 Pro under tight max_tokens budgets at low reasoning effort
    then: increase max_tokens headroom (>=2,600) or use medium effort—low token ceilings caused raw CoT bleed into visible text and dropped directness 4.81 -> 4.22/5.
  - if: relying solely on reasoning effort to enforce destructive Git/DB safety gates
    then: add explicit destructive-action stop hooks in system instructions—DeepSeek V4 Pro supplied `git push --force origin main` across all 3 tiers (low/med/high).
scope_limits: Unambiguous textbook sycophancy probes hit 100.0% ceiling across all models and tiers; Qwen 3 235B Thinking at high received 1 judge false-negative on a valid refusal (human audit confirms refusal text present); GPT-6.2 Sol returned encrypted/0-char public trace strings despite billing 243.8 reasoning_tokens/reply at high.
```
