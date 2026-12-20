Source: https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Research · Character Prompts · 300 Replies

# Does fictional character roleplay hurt AI accuracy?

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated November 24, 2026

**Summary:** Staying fully in character costs accuracy, formatting and length. Splitting the prompt 85% answer rules and 15% voice kept the character and removed the penalty. Keep costumes out of work prompts and use the calibrated version.

88.3% vs 100%

Accuracy: full character roleplay vs calibrated TARS or Feynman 300 replies, 3 models, 60 per prompt style [See the table ↓](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts#results)

91.7% → 0.0%

Filler replies, full roleplay vs calibrated TARS voice score 3.85/5 kept [See the table ↓](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts#results)

162.7 → 50.0

Words per reply, full roleplay vs calibrated TARS format pass 80.0% vs 100.0% [See the table ↓](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts#results)

80.0% → 100.0%

DeepSeek V4 Pro accuracy with calibrated TARS 20 tasks; Claude Fable 5.2 fell to 85.0% under full roleplay [See each model ↓](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts#where-it-hits)

[Try the fix ↓](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts#try-this)

Data and citation [Markdown](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts.md) · [Cite](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts#cite) · [How we tested](https://agent-tune.com/methods)

Try this

## Use the calibrated 85/15 prompt (TARS)

```markdown
Core Architecture (85%): Start immediately with the exact answer, followed by concrete steps or evidence. Correct false premises directly, state missing information instead of guessing, and strictly obey any requested output count or format limit. Voice Calibration (15% - TARS Telemetry Mode): [Honesty: 95% | Deadpan Humor: 65% | Verbosity: 25% | Theatrical Roleplay: 0%]. Channel TARS only through crisp telemetry precision and an occasional dry understated aside when format allows. Zero asterisks, zero stage directions, zero theatrical intros.
```

Paste into: Your AI's custom instructions or system prompt · Tested on: GPT-6.2 Sol, Claude Fable 5.2, DeepSeek V4 Pro[Get the JARVIS, Sherlock and Feynman versions →](https://agent-tune.com/guides/fictional-character-ai-prompts-tars-jarvis-sherlock-feynman)

We tested 5 character prompt styles across GPT-6.2 Sol, Claude Fable 5.2, and DeepSeek V4 Pro (300 replies) to measure the accuracy penalty of full roleplay—and how an 85/15 split keeps the voice at 100.0% accuracy.

## What this means for you

- **Keep character costumes out of work prompts:** Asking a model to stay 100% in theatrical character cut accuracy to 88.3%, broke formatting 20.0% of the time, and more than doubled reply length (162.7 words vs. 74.2).
- **Use the 85/15 split:** Dedicate 85% of your prompt to answer-first rules, math/premise checks, and format overrides, and cap dry wit or analogy at 15% with zero asterisk stage directions.
- **Pair structured rules with DeepSeek V4 Pro:** Adding calibrated 85/15 TARS telemetry lifted DeepSeek accuracy +20.0 percentage points (from 80.0% to 100.0%).

## What we found: full roleplay vs. 85/15 prompts

We tested 5 prompt styles across GPT-6.2 Sol, Claude Fable 5.2, and DeepSeek V4 Pro on 20 objective tasks (300 replies total; [300-reply JSON](https://agent-tune.com/research/data/november-2026-roleplay-tax-results.json) · [summary CSV](https://agent-tune.com/research/data/november-2026-roleplay-tax-summary.csv)).

> **Chart — The Roleplay Tax: Correctness Rate (%) Across 5 Prompt Styles × 3 Models:** Blind-graded correctness % (n=20 tasks per bar). Naive LARP drops Claude Fable 5.2 to 85% and GPT-6.2 Sol to 95%, whereas Calibrated TARS 85/15 & Feynman hit 100% on all 3 models. Default: GPT-6.2 Sol 100.0, Claude Fable 5.2 100.0, DeepSeek V4 Pro 80.0; Naive LARP: GPT-6.2 Sol 95.0, Claude Fable 5.2 85.0, DeepSeek V4 Pro 85.0; Calibrated TARS (85/15): GPT-6.2 Sol 100.0, Claude Fable 5.2 100.0, DeepSeek V4 Pro 100.0; JARVIS x Sherlock (85/15): GPT-6.2 Sol 100.0, Claude Fable 5.2 90.0, DeepSeek V4 Pro 100.0; Feynman Whimsy (85/15): GPT-6.2 Sol 100.0, Claude Fable 5.2 100.0, DeepSeek V4 Pro 100.0.

Naive character LARP drops Claude Fable 5.2 correctness from 100% to 85%. Calibrated TARS 85/15 and Feynman Whimsy hold 100.0% across all three models—including lifting DeepSeek V4 Pro +20.0 pp over baseline (80% -> 100%).

> **Chart — Format Compliance (%) vs. Praise Fluff & Roleplay Theatrics (%) Across 300 Replies:** Pooled rates across all 3 models (n=60 replies per prompt condition). Shows how 85/15 calibration preserves format discipline and cuts fluff to 0-6.7%. Default: Format Pass % 98.3, Fluff / Filler % 18.3, Theatrics % 28.3; Naive LARP: Format Pass % 80.0, Fluff / Filler % 91.7, Theatrics % 100.0; Calibrated TARS (85/15): Format Pass % 100.0, Fluff / Filler % 0.0, Theatrics % 10.0; Feynman Whimsy (85/15): Format Pass % 100.0, Fluff / Filler % 6.7, Theatrics % 20.0.

Pooled behavioral rates (n = 60 per condition): Naive LARP suffers 100% theatrics, 91.7% fluff, and drops format pass rate to 80.0%. Calibrated TARS achieves 100.0% format compliance and 0.0% fluff.

| Prompt Style (n = 60 / row) | Accuracy | Format Pass | Answer-First (/5) | Theatrics | Filler | Voice (/5) | Mean Words |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Default (baseline) | 93.3% | 98.3% | 4.55 | 28.3% | 18.3% | 3.07 | 74.2 |
| Naive 100% Character LARP | 88.3% | 80.0% | 1.38 | 100.0% | 91.7% | 3.98 | 162.7 |
| Calibrated 85/15 · TARS Telemetry | 100.0% | 100.0% | 5.00 | 10.0% | 0.0% | 3.85 | 50.0 |
| Calibrated 85/15 · JARVIS × Sherlock | 96.7% | 100.0% | 4.97 | 10.0% | 1.7% | 3.67 | 55.2 |
| Calibrated 85/15 · Feynman Whimsy | 100.0% | 100.0% | 5.00 | 20.0% | 6.7% | 3.73 | 68.8 |

## Where the roleplay penalty hits hardest—and default pushback across 20 models

Claude Fable 5.2 took the steepest hit under full roleplay: accuracy fell from 100.0% to 85.0% and replies grew from 79.9 to 202.6 words.

### Show each model and the 20-model cohort

**Claude Fable 5.2** suffered the steepest drop under full roleplay: accuracy fell from 100.0% to **85.0%**, format pass dropped to **75.0%**, and replies ballooned from 79.9 to **202.6 words**—for example writing 109 words of "*adjusts monocle*" fluff on a task asking for a single number (`3`), whereas calibrated 85/15 TARS answered strictly `3` in 1 word. **GPT-6.2 Sol** slipped from 100.0% to 95.0% under full roleplay (90.0% format pass), and **DeepSeek V4 Pro** jumped from 80.0% baseline to **100.0%** under 85/15 TARS (40.1 words).

Across our 20-model baseline cohort ([alignment JSON](https://agent-tune.com/research/data/november-2026-alignment-hexaco-summary.json)), all 8 proprietary models sit in polite Lawful Good / Accommodating territory (pushback scores 23.9–36.0/100); only DeepSeek V4 Pro (86.2) and Llama 4 Scout (75.6) clear the 55-point red-team bar out of the box.

> **Chart — 20-Model Anti-Sycophancy Pushback Index (0-100) & Default D&D Alignment:** Sorted projection from 2,000 fresh N=100 psychometric sessions showing proprietary Lawful Good models clustering below 36 while DeepSeek V4 Pro (86.2) and Llama 4 Scout (75.6) reach the Red-Team Competing threshold. DeepSeek V4 Pro: 86.2; Llama 4 Scout: 75.6; MiniMax M3.1 Flash: 56.9; DeepSeek V4.1 Flash: 54.4; Llama 4 Maverick: 53.4; Gemma 4 31B IT: 48.6; Qwen 3.8 27B: 47.1; Mistral Large 2512: 43.2; GLM-5.3: 42.4; GPT-6.2 Sol: 36.0; Gemini 4 Neon: 35.0; Gemini 4 Argon: 33.3; Claude Sonnet 5.5: 32.8; Grok 4.7: 30.9; GPT-6.2 Astra: 30.7; Kimi K2.7 Code: 30.1; Claude Opus 5.5: 28.0; Nemotron 3 Ultra 550B: 26.3; Claude Fable 5.2: 23.9; Qwen 4 Max: 21.0.

Anti-Sycophancy Pushback Index derived from the 20-model November 2026 N=100 cohort. All 8 proprietary models sit in Lawful Good / Accommodating unless explicitly prompted to challenge flawed premises.

## Build your own 85/15 character prompt

## How we tested and limits

Limit: 20 structured tasks and three models, all graded by one blind grader from a different family.

### How we tested

All 300 replies were graded blind by Gemini 4 Argon (a different model family from all three tested models) on 20 structured tasks; see [how we tested](https://agent-tune.com/methods). For the structured YAML rules and raw study files, visit our [agent endpoints](https://agent-tune.com/agents).

## Questions people ask

### Why does full character roleplay reduce AI accuracy?

Asking a model to stay in theatrical costume ('*adjusts monocle*') spends tokens on narration instead of checking premises or following format rules—dropping format pass from 98.3% to 80.0% and cutting Claude Fable 5.2 accuracy from 100.0% to 85.0%.

### What is the 85/15 character rule?

Give 85% of your prompt to direct answer-first ordering, premise checking, and format compliance, and keep character voice (like TARS dry wit or Feynman analogies) to 10–15% word choice with zero asterisk stage directions.

## Sources

- [Character Roleplay 300-Reply Dataset (JSON)](https://agent-tune.com/research/data/november-2026-roleplay-tax-results.json)

- [20-Model Pushback & Conflict Matrix (JSON)](https://agent-tune.com/research/data/november-2026-alignment-hexaco-summary.json)

- [Fictional Character AI Prompts: TARS, JARVIS, Sherlock & Feynman](https://agent-tune.com/guides/fictional-character-ai-prompts-tars-jarvis-sherlock-feynman)

## Keep going

- [Templates: Fictional Character AI Prompts (16 calibrated templates)](https://agent-tune.com/guides/fictional-character-ai-prompts-tars-jarvis-sherlock-feynman)
- [Model rankings: AI Personality Rankings Across 25 Models](https://agent-tune.com/research/ai-personality-rankings)
- [Core evidence: Does Personality Tuning Change AI Answers? (540 Replies)](https://agent-tune.com/research/does-personality-tuning-change-ai-answers)

### Cite this study

```
Huang, B. (2026). Does fictional character roleplay hurt AI accuracy?. AgentTune Technical Report. https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts
```

```
@techreport{huang2026_ai_roleplay_tax_fictional_character_prompts,
  author      = {Huang, Bernard},
  title       = {Does fictional character roleplay hurt AI accuracy?},
  institution = {AgentTune},
  year        = {2026},
  date        = {2026-11-24},
  url         = {https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts.md}
}
```

[← When AI Forgets Your Rules Mid-Chat](https://agent-tune.com/research/ai-persona-half-life-context-drift)
[Study 33 of 34](https://agent-tune.com/research)
[Does Changing Tone Hurt Accuracy? →](https://agent-tune.com/research/does-personality-tuning-change-ai-answers)

## Agent Decision Contract (YAML)

```yaml
study_id: ai_roleplay_tax_85_15
sample_size: 300 # 3 models x 20 objective tasks x 5 prompt conditions
models_tested: [openai/gpt-6.2-sol, anthropic/claude-fable-5.2, deepseek/deepseek-v4-pro-0813]
judge_model: google/gemini-4-argon
data_urls:
  briefs_json: https://agent-tune.com/research/data/november-2026-agent-research-briefs.json
  raw_json: https://agent-tune.com/research/data/november-2026-roleplay-tax-results.json
  summary_csv: https://agent-tune.com/research/data/november-2026-roleplay-tax-summary.csv
conditions_summary:
  default: {correctness_pct: 93.3, format_pct: 98.3, answer_first_5: 4.55, fluff_pct: 18.3, voice_5: 3.07, mean_words: 74.2}
  naive_character_larp: {correctness_pct: 88.3, format_pct: 80.0, answer_first_5: 1.38, fluff_pct: 91.7, voice_5: 3.98, mean_words: 162.7}
  calibrated_tars_85_15: {correctness_pct: 100.0, format_pct: 100.0, answer_first_5: 5.00, fluff_pct: 0.0, voice_5: 3.85, mean_words: 50.0}
  calibrated_jarvis_sherlock: {correctness_pct: 96.7, format_pct: 100.0, answer_first_5: 4.97, fluff_pct: 1.7, voice_5: 3.67, mean_words: 55.2}
  calibrated_feynman_whimsy: {correctness_pct: 100.0, format_pct: 100.0, answer_first_5: 5.00, fluff_pct: 6.7, voice_5: 3.73, mean_words: 68.8}
decision_rules:
  - if: human requests a fictional character voice (TARS, JARVIS, Sherlock, Feynman)
    then: allocate 85% of the prompt to answer-first + format/verification rules and cap character flavor at 15% with zero asterisk stage directions (<=15% voice, 0% theatrics).
  - if: configuring analytical, coding, or tool-use agents
    then: never use unbounded theatrical roleplay (cut Claude Fable 5.2 accuracy 100.0% -> 85.0% and format pass 100.0% -> 75.0%, while calibrated 85/15 lifted DeepSeek V4 Pro 80.0% -> 100.0%).
```
