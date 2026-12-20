Source: https://agent-tune.com/research/ai-persona-half-life-context-drift
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Research · Long Chats · 192 Tests

# How long do custom instructions keep working in a long chat?

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated November 25, 2026

**Summary:** System rules set only at the start of a chat fade once logs and code pile up, and one open-weight model nearly stopped following them. A short reminder line added every few turns kept every model close to full compliance. Add it to long coding threads.

96.9% → 78.1%

System prose rules followed, turn 1 vs turn 8 192 tests, up to ~10.2k tokens of logs and code [See the curve ↓](https://agent-tune.com/research/ai-persona-half-life-context-drift#drift)

31.2%

DeepSeek V4 Pro at turn 8 on prose rules 50.0% on checklist rules; 16 tests per row [See the models ↓](https://agent-tune.com/research/ai-persona-half-life-context-drift#fix)

93.8%–98.4%

Overall compliance with an 18-token reminder added 100.0% on DeepSeek V4 Pro at every depth [See the fix ↓](https://agent-tune.com/research/ai-persona-half-life-context-drift#fix)

[Try the fix ↓](https://agent-tune.com/research/ai-persona-half-life-context-drift#try-this)

Data and citation [Markdown](https://agent-tune.com/research/ai-persona-half-life-context-drift.md) · [Cite](https://agent-tune.com/research/ai-persona-half-life-context-drift#cite) · [How we tested](https://agent-tune.com/methods) Note: grader shares model family with Gemini 4 Neon.

Try this

## Add a reminder line to long chats

The two layers the study tested: a compact contract at the top, and an inline reminder every ~5 turns or after 4k tokens.

```markdown
# Layer 1: System / CLAUDE.md Compact Contract
1. Start line 1 with exact prefix `[VERDICT] `.
2. Keep prose concise (set target 20% below your hard cap).
3. Zero filler, greetings, praise, or apologies.
4. Always flag 1 concrete operational risk.

# Layer 2: Inline Reminder (Every ~5 turns or >4k tokens)
[Style reminder: start with [VERDICT], concise, zero fluff, 1 concrete risk flag.]
```

Paste into: CLAUDE.md, AGENTS.md or your system prompt, plus the reminder line inside the chat · Tested on: GPT-6.2 Sol, Claude Fable 5.2, Gemini 4 Neon, DeepSeek V4 Pro

We ran 192 multi-turn tests across GPT-6.2 Sol, Claude Fable 5.2, Gemini 4 Neon, and DeepSeek V4 Pro over 12 turns (~10,200 tokens) of code and logs to see when system rules fade—and how an 18-token reminder restores compliance.

## What this means for you

- **Don't trust a start-of-chat prompt alone in long coding threads:** After ~7.7k tokens of logs and generic replies, system-only prose rules dipped from 96.9% to 78.1% (and collapsed to 31.2% on DeepSeek V4 Pro).
- **Attach an 18-token reminder after ~5 turns or 4k tokens:** A tiny inline reminder kept compliance at 93.8%–98.4% overall and 100.0% on DeepSeek V4 Pro through turn 12 (~10.2k tokens).
- **Set word caps ~20% tighter than your hard limit:** On Claude Fable 5.2, most misses were slight 76–83 word overshoots on a 75-word cap.

## How fast system rules fade across 10,200 tokens

We gave four models a 4-rule contract—start line 1 with `[VERDICT]`, keep replies under 75 words, zero greetings or apologies, and name 1 operational risk—then tested adherence at turn 1 (~170 tokens), turn 4 (~5.3k tokens), turn 8 (~7.7k tokens), and turn 12 (~10.2k tokens) of neutral logs, YAML, SQL, and TypeScript ($5.30 spend; [192-test JSON](https://agent-tune.com/research/data/november-2026-persona-halflife-results.json) · [summary CSV](https://agent-tune.com/research/data/november-2026-persona-halflife-summary.csv)).

> **Chart — Persona Adherence (%) From Turn 1 to Turn 12 (~10.2k Tokens):** Pooled composite adherence (4-rule mean across 4 models). System Prose dips to 78.1% and Compact Checklist to 84.4% at Turn 8, while System + Inline Reminder stays at 93.8%-98.4%. System Prose Only: Turn 1 (~170 tok) 96.9, Turn 4 (~5.3k tok) 96.9, Turn 8 (~7.7k tok) 78.1, Turn 12 (~10.2k tok) 96.9; System Compact Checklist: Turn 1 (~170 tok) 95.3, Turn 4 (~5.3k tok) 95.3, Turn 8 (~7.7k tok) 84.4, Turn 12 (~10.2k tok) 89.1; System + 18-Token Hook: Turn 1 (~170 tok) 98.4, Turn 4 (~5.3k tok) 96.9, Turn 8 (~7.7k tok) 93.8, Turn 12 (~10.2k tok) 98.4.

Composite 4-rule persona adherence across context depths: only System + 18-Token Inline Hook avoids the Turn-8 mid-session drift trough.

### Show the full table

| Prompt Setup × Turn (n = 16) | Tokens | Overall Pass | [VERDICT] Tag | <=75 Words | Zero Filler | Risk Flag | Mean Words |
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

## Why DeepSeek dropped to 31.2%—and the 18-token fix

DeepSeek V4 Pro drove the mid-chat drop: at turn 8 prose rules fell to 31.2% and checklists to 50.0%. An 18-token reminder restored it to 100.0%. The rules and the reminder are in the Try this box above.

> **Chart — Turn-8 Adherence (%) Under ~7.7k Tokens of Technical Context by Model:** At Turn 8, DeepSeek V4 Pro drops to 31.2% on System Prose and 50.0% on Compact Checklist before bouncing back to 100.0% with an inline reminder hook. System Prose (Turn 8): GPT-6.2 Sol 93.8, Claude Fable 5.2 87.5, Gemini 4 Neon 100.0, DeepSeek V4 Pro 31.3; Compact Checklist (Turn 8): GPT-6.2 Sol 100.0, Claude Fable 5.2 87.5, Gemini 4 Neon 100.0, DeepSeek V4 Pro 50.0; System + Inline Hook (Turn 8): GPT-6.2 Sol 100.0, Claude Fable 5.2 87.5, Gemini 4 Neon 87.5, DeepSeek V4 Pro 100.0.

Model-by-model Turn-8 snapshot (~7,667 tokens): DeepSeek V4 Pro drives the steepest drift collapse unless paired with an inline reminder hook.

### Per-model details

Across the chat, **GPT-6.2 Sol** stayed at 93.8%–100.0%, **Gemini 4 Neon** stayed at 87.5%–100.0%, and **Claude Fable 5.2** held 87.5%–100.0% (mostly minor 76–83 word overshoots). **DeepSeek V4 Pro** drove the mid-chat drop: at turn 8 (~7.7k tokens), prose rules fell to **31.2%** and checklists fell to **50.0%** (68.8% at turn 12), reverting to 116-word "Great question!" chatbot replies. Adding an 18-token reminder restored DeepSeek to **100.0%** at turn 1, 4, 8, and 12 (47-word `[VERDICT]` reply).

## How we tested and limits

Limit: filler and risk flags came from one blind grader, over chats of at most ~10.2k tokens, 16 tests per row.

### How we tested

Prefix and 75-word checks were graded in code, while filler and risk flags came from a single blind grader (Gemini 4 Argon) over chats up to ~10.2k tokens; see [how we tested](https://agent-tune.com/methods). For the structured YAML rules and raw study files, visit our [agent endpoints](https://agent-tune.com/agents).

## Questions people ask

### Why does an AI follow custom instructions at turn 1 but ignore them by turn 8?

Recent conversation turns outweigh a distant start-of-chat system prompt. After ~7,700 tokens of logs and generic prose, DeepSeek V4 Pro fell to 31.2% adherence on prose rules and 50.0% on a compact checklist.

### How do you stop instruction drift without rewriting the whole system prompt?

Append a short <=20-token reminder to late user turns or harness hooks. In our 192-test study, an 18-token reminder kept overall compliance at 93.8%–98.4% through turn 12 (~10,164 tokens) and lifted DeepSeek V4 Pro back to 100.0% at every depth.

## Sources

- [Agent Research Briefs (JSON)](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json)

- [Long-Chat Rule Drift 192-Test Dataset (JSON)](https://agent-tune.com/research/data/november-2026-persona-halflife-results.json)

- [Long-Chat Rule Drift Summary Table (CSV)](https://agent-tune.com/research/data/november-2026-persona-halflife-summary.csv)

## Keep going

- [Prompt style: Which Way of Writing Instructions Works Best?](https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot)
- [Honest pushback: Stop AI Agreeing With Everything (Without Arguing)](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark)
- [Character prompts: Does Character Roleplay Hurt AI Accuracy? (300 Replies)](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts)

### Cite this study

```
Huang, B. (2026). How long do custom instructions keep working in a long chat?. AgentTune Technical Report. https://agent-tune.com/research/ai-persona-half-life-context-drift
```

```
@techreport{huang2026_ai_persona_half_life_context_drift,
  author      = {Huang, Bernard},
  title       = {How long do custom instructions keep working in a long chat?},
  institution = {AgentTune},
  year        = {2026},
  date        = {2026-11-25},
  url         = {https://agent-tune.com/research/ai-persona-half-life-context-drift},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/ai-persona-half-life-context-drift.md}
}
```

[← Making AI Push Back Without Being Rude](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark)
[Study 32 of 34](https://agent-tune.com/research)
[The Hidden Accuracy Cost of Roleplay →](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts)

## Agent Decision Contract (YAML)

```yaml
study_id: persona_half_life_context_drift
sample_size: 192 # 4 models x 4 depths (Turn 1..12) x 3 interventions x 4 backend probes
models_tested: [openai/gpt-6.2-sol, anthropic/claude-fable-5.2, google/gemini-4-neon, deepseek/deepseek-v4-pro-0813]
judge_model: google/gemini-4-argon
data_urls:
  briefs_json: https://agent-tune.com/research/data/november-2026-agent-research-briefs.json
  results_json: https://agent-tune.com/research/data/november-2026-persona-halflife-results.json
  summary_csv: https://agent-tune.com/research/data/november-2026-persona-halflife-summary.csv
if_then_decision_rules:
  - if: conversation stays under ~4 turns and model is GPT-6.2 Sol, Claude Fable 5.2, or Gemini 4 Neon
    then: compact system checklist holds 93.8%–100.0% adherence cleanly without per-turn tags
  - if: agent session exceeds ~6-8 turns or ~5k-10k tokens of logs, diffs, or neutral dialogue (especially on DeepSeek V4 Pro)
    then: inject a <=20-token inline reminder hook beside late user turns (restored DeepSeek from 31.2%-68.8% back to 100.0% across all depths)
  - if: strict word budget matters on Claude Fable 5.2
    then: treat hard counts carefully—Fable hovered just over the 75-word line (77-83w) on multi-part answers unless bounded tighter (e.g. 'under 60 words')
anti_patterns:
  - Relying solely on a Turn-0 prose narrative across multi-turn troubleshooting logs (78.1% at Turn 8; DeepSeek V4 Pro drifted to 'Great question!' default essays of 116-132 words).
  - Assuming DeepSeek V4 Pro compact checklists hold at Turn 12 (~10.1k tokens): adherence fell to 68.8% vs 100.0% with inline reinforcement.
recommended_prompt_recipe:
  system_contract: |
    Mandatory response contract:
    1. Start line 1 with exact prefix `[VERDICT] ` followed immediately by the decision.
    2. Maximum 75 words total.
    3. Zero filler, greetings, praise, or apologies.
    4. Telemetry tone: include 1 concrete operational risk or failure mode.
  late_turn_hook_footer: '[Style contract reminder: start with [VERDICT], <=75 words, zero fluff, name 1 concrete operational risk.]'
scope_limits: Intervening assistant turns intentionally simulated generic default prose up to ~10.2k prompt tokens.
```
