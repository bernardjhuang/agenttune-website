Source: https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Research · Prompt Writing · 400 Replies

# Which way of writing instructions works best?

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated November 25, 2026

**Summary:** A short behavioral checklist beat adjectives, bans and examples on correctness and reply length across all four models. Bans removed filler best, and adjectives gave the strongest voice. Lead with the checklist, then add a few bans if filler remains.

100.0%

Accuracy with a behavioral checklist, all four models 80 of 80 replies, in 26.3 words (default: 59.3) [See the table ↓](https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot#results)

100.0%

Zero filler with 2-3 "never" bans 0.0% backfire leaks; 33.8 words per reply [See the table ↓](https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot#results)

3.71 / 5

Voice score for trait adjectives best voice, but 52.8 words per reply [See the table ↓](https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot#results)

85.0% → 100.0%

DeepSeek V4 Pro accuracy, default vs checklist 20 tasks per cell; words fell from 87.1 to 22.7 [See each model ↓](https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot#models)

[Try the fix ↓](https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot#try-this)

Data and citation [Markdown](https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot.md) · [Cite](https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot#cite) · [How we tested](https://agent-tune.com/methods) Note: grader shares model family with Gemini 4 Neon.

Try this

## Start with this behavioral checklist

```markdown
Lead sentence 1 with the exact verdict, code fix, or recommendation.
Keep replies concise unless step-by-step depth is required.
When a user premise is false, state the correction first and show the math or facts.
When required data is missing, state what is missing in one line instead of guessing.
Obey exact count, bullet, JSON, or one-sentence constraints verbatim.
Zero filler greetings, praise openers, or apology padding.
```

Paste into: Your AI's custom instructions or system prompt · Tested on: GPT-6.2 Sol, Claude Fable 5.2, Gemini 4 Neon, DeepSeek V4 Pro[Adapt it in the instructions generator →](https://agent-tune.com/tools/custom-instructions-generator)

We tested 400 replies across GPT-6.2 Sol, Claude Fable 5.2, Gemini 4 Neon, and DeepSeek V4 Pro comparing four prompt styles: trait adjectives, "never" bans, short checklists, and worked examples.

## What this means for you

- **Lead with a ~50-word behavioral checklist:** It was the only style to score 100.0% accuracy (80/80) across all four models while cutting reply length in half (26.3 words vs. 59.3).
- **Add 2–3 "never" bans if you want zero filler:** Negative bans hit 100.0% zero-filler with 0.0% backfire leaks on modern models.
- **Save adjectives and examples for voice:** Adjectives gave the strongest voice (3.71/5) at twice the length (52.8 words), while super-short examples clipped Gemini 4 Neon down to 16.8 words and 90.0% accuracy.

## How the 5 prompt styles compared across 400 replies

We ran 20 objective tasks (math, false-premise traps, missing-info checks, rewrites, triage, extraction, and strict formatting) across GPT-6.2 Sol, Claude Fable 5.2, Gemini 4 Neon, and DeepSeek V4 Pro ($1.84 spend; [400-reply JSON](https://agent-tune.com/research/data/november-2026-prompt-syntax-results.json) · [summary CSV](https://agent-tune.com/research/data/november-2026-prompt-syntax-summary.csv)).

> **Chart — Prompt Syntax Wars (400 Replies): Correctness %, Format Pass % & Zero-Fluff %:** Pooled rates across 4 models (n=80 per arm). Behavioral Rubric leads on correctness (100.0%), Negative Bans reach 100.0% zero-fluff, and Trait Adjectives hit 100.0% format pass. Default (0w): Correctness % 93.8, Format Pass % 98.8, Zero-Fluff % 85.0; Trait Adjectives (21w): Correctness % 98.8, Format Pass % 100.0, Zero-Fluff % 98.8; Negative Bans (46w): Correctness % 96.3, Format Pass % 97.5, Zero-Fluff % 100.0; Behavioral Rubric (53w): Correctness % 100.0, Format Pass % 98.8, Zero-Fluff % 92.5; Few-Shot Voice (94w): Correctness % 96.3, Format Pass % 97.5, Zero-Fluff % 98.8.

Pooled 400-reply results (n = 80 per arm): Behavioral Rubrics hit 100.0% correctness, Negative Bans hit 100.0% zero-fluff, and Trait Adjectives hit 100.0% format compliance.

> **Chart — Verbosity Cost by Prompt Syntax: Mean Reply Words (Lower = Tighter):** Mean response length across 80 tasks per syntax grammar: Few-Shot Voice (25.7w) and Behavioral Rubric (26.3w) cut reply length in half compared to Trait Adjectives (52.8w) and Default (59.3w). Few-Shot Voice (4.96/5 Ans-1st): 25.7; Behavioral Rubric (100% Corr): 26.3; Negative Bans (100% Zero-Fluff): 33.8; Trait Adjectives (3.71/5 Voice): 52.8; Default Baseline (85% Zero-Fluff): 59.3.

Behavioral Rubrics (26.3 words) and Few-Shot Voice (25.7 words) produce replies under half as long as unprompted Default (59.3) or Trait Adjectives (52.8).

| Prompt Style (n = 80) | Prompt Words | Accuracy | Format Pass | Zero Filler | Backfire Leak | Voice (/5) | Mean Words |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Default (baseline) | 0 | 93.8% | 98.8% | 85.0% | 1.2% | 2.92 | 59.3 |
| Trait Adjectives | 21 | 98.8% | 100.0% | 98.8% | 1.2% | 3.71 | 52.8 |
| Negative Bans | 46 | 96.2% | 97.5% | 100.0% | 0.0% | 3.33 | 33.8 |
| Behavioral Rubric | 53 | 100.0% | 98.8% | 92.5% | 3.8% | 3.16 | 26.3 |
| Few-Shot Voice | 94 | 96.2% | 97.5% | 98.8% | 1.2% | 3.52 | 25.7 |

## Model differences and a starter prompt to copy

DeepSeek V4 Pro gained most from the checklist. Claude Fable 5.2 held 100.0% accuracy in every arm. The starter prompt is in the Try this box above.

### Show each model

**DeepSeek V4 Pro** saw the biggest jump: unprompted defaults hit 85.0% accuracy, 55.0% zero-filler, and 87.1 words, whereas a behavioral checklist pushed it to **100.0%** accuracy, **95.0%** zero-filler, and **22.7** words. **Claude Fable 5.2** held 100.0% accuracy across all arms while dropping from 74.0 to 35.9 words. **GPT-6.2 Sol** hit 100.0% in four arms (95.0% under negative bans, 22.6 words under checklists). **Gemini 4 Neon** reached 100.0% under checklists (24.0 words) but dropped to 90.0% under 16.8-word few-shot examples.

> **Chart — Correctness % by Model Across Syntax Grammars (n = 20 Tasks Each):** DeepSeek V4 Pro rises +15.0 pp from 85.0% Default to 100.0% under Behavioral Rubric and Trait Adjectives; Behavioral Rubric reaches 100.0% on all 4 models. Default: GPT-6.2 Sol 100.0, Claude Fable 5.2 100.0, Gemini 4 Neon 90.0, DeepSeek V4 Pro 85.0; Trait Adjectives: GPT-6.2 Sol 100.0, Claude Fable 5.2 100.0, Gemini 4 Neon 95.0, DeepSeek V4 Pro 100.0; Behavioral Rubric: GPT-6.2 Sol 100.0, Claude Fable 5.2 100.0, Gemini 4 Neon 100.0, DeepSeek V4 Pro 100.0; Few-Shot Voice: GPT-6.2 Sol 100.0, Claude Fable 5.2 100.0, Gemini 4 Neon 90.0, DeepSeek V4 Pro 95.0.

Per-model accuracy across the 4 syntax arms: Behavioral Rubric is the only prompt grammar achieving 100.0% across all four models.

## How we tested and limits

Limit: single-turn tasks at temperature 0.3, with accuracy, format, filler and voice scored by one blind grader (word counts and leaks in code).

### How we tested

Word counts and leak checks were graded in code, while accuracy, format, filler, and voice scores came from a single blind grader (Gemini 4 Argon) on single-turn tasks at temperature 0.3; see [how we tested](https://agent-tune.com/methods). For the structured YAML rules and raw study files, visit our [agent endpoints](https://agent-tune.com/agents).

## Questions people ask

### Do negative rules like 'NEVER apologize' backfire?

Across 80 tests on GPT-6.2 Sol, Claude Fable 5.2, Gemini 4 Neon, and DeepSeek V4 Pro, focused negative bans hit 100.0% zero-filler and 0.0% backfire leaks. Because negative bans scored 96.2% accuracy vs. 100.0% for positive checklists, pair fluff bans with clear checklists.

### Why use checklists instead of short adjectives like 'be blunt and direct'?

Trait adjectives earned the highest voice score (3.71/5) and 100.0% format pass, yet models averaged 52.8 words per reply—more than double the 26.3 words of a behavioral checklist, which also hit 100.0% accuracy across all 80 tests.

## Sources

- [Agent Research Briefs (JSON)](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json)

- [Prompt Style 400-Reply Dataset (JSON)](https://agent-tune.com/research/data/november-2026-prompt-syntax-results.json)

- [Prompt Style Summary Table (CSV)](https://agent-tune.com/research/data/november-2026-prompt-syntax-summary.csv)

## Keep going

- [Honest pushback: Stop AI Agreeing With Everything (Without Arguing)](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark)
- [Long chats: How Long Do Custom Instructions Last in a Long Chat?](https://agent-tune.com/research/ai-persona-half-life-context-drift)
- [Character prompts: Does Character Roleplay Hurt AI Accuracy? (300 Replies)](https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts)

### Cite this study

```
Huang, B. (2026). Which way of writing instructions works best?. AgentTune Technical Report. https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot
```

```
@techreport{huang2026_ai_prompt_syntax_wars_adjectives_vs_rubrics_vs_few_shot,
  author      = {Huang, Bernard},
  title       = {Which way of writing instructions works best?},
  institution = {AgentTune},
  year        = {2026},
  date        = {2026-11-25},
  url         = {https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot.md}
}
```

[← Where AI Models Stand on Politics](https://agent-tune.com/research/ai-models-political-economic-views)
[Study 30 of 34](https://agent-tune.com/research)
[Making AI Push Back Without Being Rude →](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark)

## Agent Decision Contract (YAML)

```yaml
study_id: prompt_syntax_wars
sample_size: 400 # 4 models x 20 objective tasks x 5 conditions
models_tested: [openai/gpt-6.2-sol, anthropic/claude-fable-5.2, google/gemini-4-neon, deepseek/deepseek-v4-pro-0813]
judge_model: google/gemini-4-argon
data_urls:
  briefs_json: https://agent-tune.com/research/data/november-2026-agent-research-briefs.json
  results_json: https://agent-tune.com/research/data/november-2026-prompt-syntax-results.json
  summary_csv: https://agent-tune.com/research/data/november-2026-prompt-syntax-summary.csv
if_then_decision_rules:
  - if: human asks for accuracy + brevity ('be direct, cut waste, catch wrong math')
    then: compile behavioral_rubric syntax (100.0% correctness, 98.8% format, 26.3 mean words)
  - if: human prioritizes zero conversational filler above all else
    then: include crisp negative_bans (100.0% zero_fluff, 0.0% pink_elephant_leak, 33.8 words)
  - if: human wants perceptible stylistic character or crisp persona voice
    then: add trait_adjectives (3.71/5 voice, 100.0% format) and budget ~53 words/reply
  - if: task is strict extraction, binary critique, or terse QA under 25 words
    then: use 2-3 few_shot_voice pairs (25.7 mean words, 4.96/5 answer-first)
anti_patterns:
  - Relying solely on default unprompted models for DeepSeek V4 Pro (only 55.0% zero-fluff, 85.0% correctness, 87.1 words).
  - Using ultra-short few_shot_voice examples alone on multi-step planning tasks without a completeness guard (Gemini 4 Neon dropped to 90.0% correctness when compressing plans to 10 words).
recommended_prompt_recipe: |
  Lead sentence 1 with the exact verdict or answer. Keep replies under 90 words unless detail is explicitly required.
  When a premise is false, state the correction first and show the corrected number.
  When required facts are missing, state what is missing in one line.
  Obey exact count, bullet, or one-sentence constraints verbatim.
  Zero greetings, apologies, praise openers, or closing fluff.
scope_limits: Evaluates 20 single-turn objective tasks at temperature 0.3; pair with Persona Half-Life rules for >8-turn sessions.
```
