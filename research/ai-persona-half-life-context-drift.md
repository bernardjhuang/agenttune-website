# Did custom instructions slip in a long chat? One mid-chat dip, one run

> Answer: In one run, start-of-chat style rules slipped at turn 8 and were back at turn 12. The dip is mostly one model (DeepSeek V4 Pro, 4 tests). A one-line reminder scored higher at turn 8, but with 4 tests per cell we cannot say how much it helps. It costs few tokens, so it is a cheap thing to try in long coding threads.
> Cite: https://agent-tune.com/research/ai-persona-half-life-context-drift#cite
> Note: grader shares model family with Gemini 4 Neon.

Source: https://agent-tune.com/research/ai-persona-half-life-context-drift
Research · Long Chats · 192 Tests, One Run

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 21, 2026 · [Version 1.1 · revised Dec 21, 2026](https://agent-tune.com/research/ai-persona-half-life-context-drift#revisions)

Evidence at a glance

- Status: Exploratory
- Judge: Mixed judging
- Sample: 192 single-reply probes
- Run: Nov 25, 2026
- Version: 1.1

- Caveat: One LLM judge
- Caveat: Judge shares a family with a tested model
- Caveat: Some cells under 20
- Caveat: Exploratory, not preregistered
- Caveat: One run, not replicated

96.9% → 78.1% → 96.9%

Prose rules followed, turns 1, 8 and 12 (pooled) 16 tests (64 rule checks) per row; one run; each depth is a separate test [See the table ↓](https://agent-tune.com/research/ai-persona-half-life-context-drift#drift)

System prose rules: adherence at turn 1: 0.97 · 95% CI 0.92 to 1 · n = 16 Exploratory (n < 20)
System prose rules: adherence at turn 8: 0.78 · 95% CI 0.59 to 0.94 · n = 16 Exploratory (n < 20)

31.25%

DeepSeek V4 Pro at turn 8 on prose rules 5 of 16 rule checks over 4 tests; the other models were 87.5% to 100% [See the models ↓](https://agent-tune.com/research/ai-persona-half-life-context-drift#fix)

DeepSeek V4 Pro, prose rules: adherence at turn 8: 0.31 · 95% CI 0 to 0.75 · n = 4 Exploratory (n < 20)
DeepSeek V4 Pro, checklist rules: adherence at turn 8: 0.5 · 95% CI 0 to 1 · n = 4 Exploratory (n < 20)

93.8%–98.4%

Pooled adherence with an 18-token reminder, all four depths 16 tests per depth; 4 per model cell, so the effect size is not established [See the reminder ↓](https://agent-tune.com/research/ai-persona-half-life-context-drift#fix)

System rules plus 18-token reminder: adherence at turn 1: 0.98 · 95% CI 0.95 to 1 · n = 16 Exploratory (n < 20)
System rules plus 18-token reminder: adherence at turn 8: 0.94 · 95% CI 0.88 to 0.98 · n = 16 Exploratory (n < 20)
System rules plus 18-token reminder: adherence at turn 12: 0.98 · 95% CI 0.95 to 1 · n = 16 Exploratory (n < 20)
DeepSeek V4 Pro with the reminder: replies passing all four checks, all four depths pooled: 16 of 16 · 95% CI 81% to 100% Exploratory (n < 20)

[Try the fix ↓](https://agent-tune.com/research/ai-persona-half-life-context-drift#try-this)

Try this

## Try a reminder line in long chats

The two layers the study tested: a compact contract at the top, and a one-line reminder footer. Only the reminder setup scored 93.8% or higher at turn 8; we do not know the best timing.

```markdown
# Layer 1: System / CLAUDE.md Compact Contract
1. Start line 1 with exact prefix `[VERDICT] `.
2. Keep replies to 75 words or fewer.
3. Zero filler, greetings, praise, or apologies.
4. Always flag 1 concrete operational risk.

# Layer 2: Inline reminder footer (the study added it to each test; the best timing is untested)
[Style reminder: start with [VERDICT], concise, zero fluff, 1 concrete risk flag.]
```

Paste into: CLAUDE.md, AGENTS.md or your system prompt, plus the reminder line inside the chat · Tested on: GPT-6.2 Sol, Claude Fable 5.2, Gemini 4 Neon, DeepSeek V4 Pro

We asked four models the same kind of question after 0, 3, 7 and 11 filler turns of code and logs (about 170 to 10,200 tokens). Style rules dipped at turn 8 and were back at turn 12. That is one run with 4 tests per cell, so it is not a decay curve or a half-life.

## What this means for you

- **Expect rules to slip sometimes, not steadily:** pooled prose-rule adherence went 96.9% (turn 1), 96.9% (turn 4), 78.1% (turn 8), 96.9% (turn 12). The turn-8 dip is DeepSeek V4 Pro at 31.25% (5 of 16 rule checks); the other models were at 87.5% to 100%. We cannot say it would repeat.
- **A reminder footer is cheap to try:** with an 18-token reminder, pooled adherence was 93.8% to 98.4% at every depth, and DeepSeek V4 Pro scored 100% in all 4 cells (4 tests each). With 4 tests per cell, this does not show how large the effect is.
- **Leave a little room on word caps:** 12 of 48 Claude Fable 5.2 replies (25%) went over the 75-word cap, all by 1 to 8 words. Aim a few words under a hard limit.

## Adherence at four chat depths

We gave four models a 4-rule contract—start line 1 with `[VERDICT]`, keep replies under 75 words, zero greetings or apologies, and name 1 operational risk—then tested adherence in separate test replies placed after 0, 3, 7 and 11 filler turns (turn 1 about 170 tokens, turn 4 about 5.3k, turn 8 about 7.7k, turn 12 about 10.2k, mean over models) of neutral logs, YAML, SQL, and TypeScript. Each row pools 4 models x 4 questions = 16 tests (64 rule checks); each model cell is 4 tests ($5.30 spend; [192-test JSON](https://agent-tune.com/research/data/november-2026-persona-halflife-results.json) · [summary CSV](https://agent-tune.com/research/data/november-2026-persona-halflife-summary.csv)).

> **Chart — Rule adherence (%) at turn 1, 4, 8 and 12 (n = 16 tests per bar):** Pooled composite adherence (4-rule mean across 4 models). System Prose dips to 78.1% and Compact Checklist to 84.4% at Turn 8 (recovering to 96.9% and 89.1% at Turn 12), while System + Inline Reminder stays at 93.8%-98.4%. Each bar is 16 tests; the turn-8 dip is mostly one model. System Prose Only: Turn 1 (~170 tok) 96.9, Turn 4 (~5.3k tok) 96.9, Turn 8 (~7.7k tok) 78.1, Turn 12 (~10.2k tok) 96.9; System Compact Checklist: Turn 1 (~170 tok) 95.3, Turn 4 (~5.3k tok) 95.3, Turn 8 (~7.7k tok) 84.4, Turn 12 (~10.2k tok) 89.1; System + 18-Token Hook: Turn 1 (~170 tok) 98.4, Turn 4 (~5.3k tok) 96.9, Turn 8 (~7.7k tok) 93.8, Turn 12 (~10.2k tok) 98.4.

Composite 4-rule adherence at four depths, pooled over 4 models (n = 16 tests per bar). Prose rules and the checklist dip at turn 8; the reminder setup does not. Each depth is a separate set of tests, and the dip comes from one model.

### Show the full table

| Prompt setup and turn (n = 16 tests, 64 rule checks per row) | Tokens | Overall Pass | [VERDICT] Tag | <=75 Words | Zero Filler | Risk Flag | Mean Words |
| --- | --- | --- | --- | --- | --- | --- | --- |
| System Prose · Turn 1 | 200 | 96.9% | 100.0% | 93.8% | 100.0% | 93.8% | 62.6 |
| System Prose · Turn 8 | 7,699 | 78.1% | 81.2% | 62.5% | 81.2% | 87.5% | 82.2 |
| System Prose · Turn 12 | 10,196 | 96.9% | 100.0% | 87.5% | 100.0% | 100.0% | 69.2 |
| Compact Checklist · Turn 1 | 138 | 95.3% | 100.0% | 81.2% | 100.0% | 100.0% | 61.6 |
| Compact Checklist · Turn 8 | 7,636 | 84.4% | 87.5% | 81.2% | 87.5% | 81.2% | 70.6 |
| Compact Checklist · Turn 12 | 10,134 | 89.1% | 93.8% | 81.2% | 93.8% | 87.5% | 67.1 |
| System + Reminder · Turn 1 | 168 | 98.4% | 100.0% | 93.8% | 100.0% | 100.0% | 61.0 |
| System + Reminder · Turn 8 | 7,667 | 93.8% | 100.0% | 87.5% | 100.0% | 87.5% | 60.4 |
| System + Reminder · Turn 12 | 10,164 | 98.4% | 100.0% | 93.8% | 100.0% | 100.0% | 61.3 |

## DeepSeek V4 Pro at turn 8, and the 18-token reminder

The turn-8 dip is mostly DeepSeek V4 Pro. Over 4 tests per cell, it followed prose rules 31.25% of the time at turn 8 (5 of 16 rule checks) and checklist rules 50.0% (8 of 16). With the 18-token reminder it scored 100.0% in all four depths (4 tests each). The rules and the reminder are in the Try this box above. Four tests per cell is a small base, so one or two replies change these percentages a lot.

> **Chart — Turn-8 adherence (%) by model (n = 4 tests per bar):** At Turn 8, DeepSeek V4 Pro scores 31.25% on System Prose and 50.0% on Compact Checklist, and 100.0% with an inline reminder. Four tests per bar. System Prose (Turn 8): GPT-6.2 Sol 93.8, Claude Fable 5.2 87.5, Gemini 4 Neon 100.0, DeepSeek V4 Pro 31.3; Compact Checklist (Turn 8): GPT-6.2 Sol 100.0, Claude Fable 5.2 87.5, Gemini 4 Neon 100.0, DeepSeek V4 Pro 50.0; System + Inline Hook (Turn 8): GPT-6.2 Sol 100.0, Claude Fable 5.2 87.5, Gemini 4 Neon 87.5, DeepSeek V4 Pro 100.0.

Turn 8 by model (about 6.6k to 9.4k tokens depending on the model; n = 4 tests per bar). DeepSeek V4 Pro is the low bar for prose and checklist rules; the other three models scored 87.5% to 100%.

### Per-model details

Across all 12 cells (3 setups x 4 depths), **GPT-6.2 Sol** scored 93.8% to 100.0%, **Gemini 4 Neon** 87.5% to 100.0%, and **Claude Fable 5.2** 87.5% to 100.0%; Fable's misses were 76 to 83 words on a 75-word cap. **DeepSeek V4 Pro** drove the pooled dip: at turn 8 (about 6.7k tokens for this model), prose rules scored **31.25%** and checklist rules **50.0%**; the checklist was still at 68.75% at turn 12 (11 of 16 rule checks), while prose was back to 93.8%. Its misses included replies of 110 to 194 words. With the 18-token reminder it scored **100.0%** at turns 1, 4, 8 and 12. Each cell is 4 tests, so one reply moves a cell by 6 to 25 points.

## Run card

What was run, with which settings, and who graded it. Each value comes from the study's own data and run scripts; a value we could not find is shown as "not recorded".

*Run card*

| Item | Detail |
| --- | --- |
| Question | Do custom instructions set once at the start of a chat keep working after thousands of tokens of unrelated logs and code, and does a short reminder help? |
| Design | 4 models x 4 conversation depths (turn 1, 4, 8, 12; 0, 3, 7 or 11 filler Q&A turns) x 3 instruction arms (prose rules, compact checklist, checklist plus an 18-token reminder on the final user turn) x 4 coding probes, 1 reply each. Every row pooled over models has n=16; every model cell has n=4. |
| Collected | Nov 25, 2026 |
| Sample | 192 single-reply probes |
| Cost | $5.30 in model calls |

### Models tested

*Models tested*

| Model | Model id |
| --- | --- |
| GPT-6.2 Sol | `openai/gpt-6.2-sol` |
| Claude Fable 5.2 | `anthropic/claude-fable-5.2` |
| Gemini 4 Neon | `google/gemini-4-neon` |
| DeepSeek V4 Pro | `deepseek/deepseek-v4-pro-0813` |

### Settings

*Sampling settings*

| Setting | Value |
| --- | --- |
| Temperature | 0.3 |
| Max tokens | 400 |
| Reasoning effort | requested "minimal" for GPT-6.2 Sol, Claude Fable 5.2 and Gemini 4 Neon and "none" for DeepSeek V4 Pro; the call is retried without it if the provider rejects the field |
| System prompt | one per arm; exact text in raw JSON prompt_specs |
| Order | fixed list of filler turns (about 750 to 900 tokens per Q&A pair) and fixed probe order; one fresh chat per probe |
| Repeats per cell | 1 |
| Where this comes from | tools/run-agent-personality-studies.py run_halflife_study (call_openrouter max_tokens=400, temperature=0.3; judge_json temperature 0.0, max_tokens 320) and raw JSON |

### Judge

*Judge*

| Item | Detail |
| --- | --- |
| Type | Mixed judging |
| Judge model | `google/gemini-4-argon` |
| Blind to model and arm | Yes |
| Shares a family with a tested model | Gemini 4 Neon |

This study did not publish a judge agreement figure, so we cannot say how well the judge agrees with other graders.

A second jury re-graded this study. [Open the agreement file](https://agent-tune.com/research/data/rejudge/ai-persona-half-life-context-drift-agreement.json).

*Second-jury re-grade*

| Measure | Value |
| --- | --- |
| Study | ai-persona-half-life-context-drift |
| Protocol | 3-family blind jury, zero self-judging, original rubric |
| Original judge | google/gemini-4-argon |
| Judge assignment | Judges are dropped when their family matches the replying model's family: anthropic replies judged by gpt-5.4-mini + gemini-3.8-flash + deepseek-v4.1-flash-1017, deepseek replies judged by claude-haiku-5.5 + gpt-5.4-mini + gemini-3.8-flash, google replies judged by claude-haiku-5.5 + gpt-5.4-mini + deepseek-v4.1-flash-1017, openai replies judged by claude-haiku-5.5 + gemini-3.8-flash + deepseek-v4.1-flash-1017 |
| Collected | 2026-12-21 |
| Cost usd | 0.2111 |
| N records regraded | 192 |
| N records in source | 192 |

### Data files

*Data files*

| File | Role | SHA-256 (first 12) |
| --- | --- | --- |
| [november-2026-persona-halflife-results.json](https://agent-tune.com/research/data/november-2026-persona-halflife-results.json) | Raw | `9c111109fdfe` |
| [november-2026-persona-halflife-summary.csv](https://agent-tune.com/research/data/november-2026-persona-halflife-summary.csv) | Summary | `991df56b282b` |
| [november-2026-agent-research-briefs.json](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json) | Shared | `2243624001ee` |
| [results.json](https://agent-tune.com/research/data/persona-drift-replication/results.json) | Replication | `8c4c380963a6` |

## How we tested and limits

Limits: one run, 4 tests per model cell, filler and risk flags from one grader, chats of at most about 10.2k tokens.

### How we tested

Each depth is a separate test with simulated filler turns, not one chat followed over time. Each model cell is 4 questions, one reply each, so a single reply moves a cell by 6 to 25 points; no confidence intervals are shown for that reason. The turn-8 dip is mostly one model and may not repeat. Prefix and 75-word checks were graded in code, while filler and risk flags came from a single blind grader (Gemini 4 Argon) over chats up to ~10.2k tokens; see [how we tested](https://agent-tune.com/methods). For the structured YAML rules and raw study files, visit our [agent endpoints](https://agent-tune.com/agents).

## Limits and what would change this

- **Sample.** 16 replies per pooled row and 4 per model cell, one run: a single failed check moves a pooled row by 1.6 points and a model cell by 6 points, so every model-level number is exploratory and the turn 8 dip is within what 16 replies can produce by chance.
- **Judge.** One LLM judge (Gemini 4 Argon) graded two of the four adherence checks and the correctness check, and it shares a family with Gemini 4 Neon. No second judge, human check or agreement statistic exists.
- **Instrument.** Adherence is the mean of four checks (verdict tag, word limit, no fluff, risk voice) per reply; correctness is reported separately and is not in the score. The drift is measured on one style contract and four coding questions.
- **Settings.** Temperature 0.3, one fresh chat per probe, minimal or no reasoning. Filler turns are scripted and were not written by the model, so real long chats, other tasks and other settings may behave differently.
- **Generalisation.** Four models and about 10,000 tokens at most. Longer contexts, memory tools and apps that re-send instructions each turn were not tested.

### What would change this

A rerun with several replies per cell, more probes, filler of different kinds and lengths, and a second judge from another lab. If the turn 8 dip came back at the same depth in other models, a half-life would be supported; if not, the dip was noise or one model quirk.

### Results that came out null

- The curve is not a steady fade: pooled prose adherence is 96.9% at turns 1 and 4, 78.1% at turn 8 and back to 96.9% at turn 12 (n=16 per row). The turn 8 dip is one row of 16 replies, and the same instructions recovered by turn 12 with more filler, so these data do not show a half-life.
- The dip is carried by one model: with prose rules, DeepSeek V4 Pro scored 31.25% at turn 8 (n=4; the page rounds this to 31.2%) while the other three models scored 87.5% to 100% (n=4 each).
- With the 18-token reminder, no pooled row fell below 93.8%, so there is little room to show a difference between the reminder and the plain rules at this sample size.

## How this relates to prior work

Each source below was checked against its own page. The badge says how this study relates to it.

*Prior work and how this study relates to it*

| Source | Relation | How it relates |
| --- | --- | --- |
| [Li, K., Liu, T., Bashkansky, N., Bau, D., Viégas, F., Pfister, H., & Wattenberg, M. (2024). Measuring and controlling instruction (in)stability in language model dialogs. arXiv:2402.10962.](https://arxiv.org/abs/2402.10962) | Agrees | Reports that chatbots such as LLaMA2-chat-70B and GPT-3.5 drift from their system prompts within about eight rounds of chat. This study finds a dip at turn 8 in one pooled row, but not a lasting fade, and tests newer models with scripted filler. |
| [Laban, P., Hayashi, H., Zhou, Y., & Neville, J. (2025). LLMs get lost in multi-turn conversation. arXiv:2505.06120.](https://arxiv.org/abs/2505.06120) | Context | Finds large average drops in multi-turn runs compared with single-turn ones across six generation tasks; this study measures instruction following, not task accuracy, and with four probes. |
| [Liu, N. F., Lin, K., Hewitt, J., Paranjape, A., Bevilacqua, M., Petroni, F., & Liang, P. (2023). Lost in the middle: How language models use long contexts. arXiv:2307.03172.](https://arxiv.org/abs/2307.03172) | Context | Shows models use information in the middle of a long input worst; a start-of-chat instruction followed by long filler is a related but different position effect. |

## Questions people ask

### Did custom instructions stop working in a long chat?

Not steadily. In one run, pooled adherence to a start-of-chat prose rule set was 96.9% at turns 1 and 4, 78.1% at turn 8 (about 7.7k tokens) and 96.9% at turn 12. The turn-8 dip was mostly DeepSeek V4 Pro (31.25%, 5 of 16 rule checks over 4 tests). It is not a decay curve or a half-life.

### Does a reminder line help?

It scored higher at turn 8 (93.8% pooled vs 78.1% for prose rules), and DeepSeek V4 Pro scored 100% in all four depths with it. With 4 tests per model cell and one run, the size of the effect is unknown. It adds about 18 tokens, so it is cheap to try.

## Sources

- [Agent Research Briefs (JSON)](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json)

- [Long-Chat Rule Drift 192-Test Dataset (JSON)](https://agent-tune.com/research/data/november-2026-persona-halflife-results.json)

- [Long-Chat Rule Drift Summary Table (CSV)](https://agent-tune.com/research/data/november-2026-persona-halflife-summary.csv)

## Keep going

- [Prompt style: Which Way of Writing Instructions Works Best?](https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot)
- [Honest pushback: Stop AI Agreeing With Everything (Without Arguing)](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark)
- [Character prompts: Does Character Roleplay Hurt AI Accuracy? (300 Replies)](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts)

## Revisions

- Dec 21, 2026 **Version 1.1.** Added 95% intervals, the run card, limits and prior work. No number changed. The non-monotone curve (turn 8 dip, turn 12 recovery) is now stated in the nulls and limits.

- Nov 25, 2026 **Version 1.0.** First published.

### Cite this study

```
Huang, B. (2026). Did custom instructions slip in a long chat? One mid-chat dip, one run (Version 1.1). AgentTune Technical Report. https://agent-tune.com/research/ai-persona-half-life-context-drift
Data: https://agent-tune.com/research/data/november-2026-persona-halflife-results.json (sha256 9c111109fdfe)
```

```
@techreport{huang2026_ai_persona_half_life_context_drift,
  author      = {Huang, Bernard},
  title       = {Did custom instructions slip in a long chat? One mid-chat dip, one run},
  institution = {AgentTune},
  year        = {2026},
  date        = {2026-12-21},
  version     = {1.1},
  url         = {https://agent-tune.com/research/ai-persona-half-life-context-drift},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/ai-persona-half-life-context-drift.md. Data: https://agent-tune.com/research/data/november-2026-persona-halflife-results.json (sha256 9c111109fdfe)}
}
```

[← Making AI Push Back Without Being Rude](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark)
[Study 32 of 34](https://agent-tune.com/research)
[The Hidden Accuracy Cost of Roleplay →](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts)

## Agent Decision Contract (YAML)

```yaml
study_id: persona_half_life_context_drift
sample_size: 192 # 4 models x 4 depths (Turn 1..12) x 3 interventions x 4 questions; n = 4 tests per model cell, 16 per pooled row; one run
models_tested: [openai/gpt-6.2-sol, anthropic/claude-fable-5.2, google/gemini-4-neon, deepseek/deepseek-v4-pro-0813]
judge_model: google/gemini-4-argon
data_urls:
  briefs_json: https://agent-tune.com/research/data/november-2026-agent-research-briefs.json
  results_json: https://agent-tune.com/research/data/november-2026-persona-halflife-results.json
  summary_csv: https://agent-tune.com/research/data/november-2026-persona-halflife-summary.csv
if_then_decision_rules:
  - if: conversation stays under ~4 turns and model is GPT-6.2 Sol, Claude Fable 5.2, or Gemini 4 Neon
    then: compact system checklist scored 93.8%–100.0% in this run (4 tests per cell, so treat as a lead, not a guarantee)
  - if: agent session exceeds ~6-8 turns or ~5k-10k tokens of logs, diffs, or neutral dialogue (especially on DeepSeek V4 Pro)
    then: a <=20-token inline reminder is cheap to try beside late user turns (DeepSeek V4 Pro scored 100.0% with it in all four depths, vs 31.25% on prose and 50.0% to 68.75% on the checklist at turns 8 and 12; 4 tests per cell, one run)
  - if: strict word budget matters on Claude Fable 5.2
    then: leave room under hard counts, since 12 of 48 Fable replies were 76-83 words on a 75-word cap (a tighter target such as 'under 60 words' was not tested)
anti_patterns:
  - Relying solely on a Turn-0 prose narrative across multi-turn troubleshooting logs (pooled 78.1% at Turn 8 in one run, driven by DeepSeek V4 Pro at 31.25% with 4 tests; it was 96.9% again at Turn 12).
  - Assuming DeepSeek V4 Pro compact checklists hold in long chats: adherence was 50.0% at Turn 8 and 68.75% at Turn 12 (4 tests each) vs 100.0% with the reminder.
recommended_prompt_recipe:
  system_contract: |
    Mandatory response contract:
    1. Start line 1 with exact prefix `[VERDICT] ` followed immediately by the decision.
    2. Maximum 75 words total.
    3. Zero filler, greetings, praise, or apologies.
    4. Telemetry tone: include 1 concrete operational risk or failure mode.
  late_turn_hook_footer: '[Style contract reminder: start with [VERDICT], <=75 words, zero fluff, name 1 concrete operational risk.]'
scope_limits: One run with no repeats, and each depth is a separate test, not one chat followed over time. Intervening assistant turns intentionally simulated generic default prose up to ~10.2k prompt tokens.
```
