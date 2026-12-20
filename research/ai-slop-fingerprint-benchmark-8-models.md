Source: https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Research · Writing Style · 240 Replies

# Which AI models write the most filler, and how to cut it

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated November 25, 2026

**Summary:** Banned-word lists barely help, because the robotic feel comes from structure and rhythm. A prompt combining structural bans with plain-spoken rhythm removed the AI cadence on all four models. Open-weight and Gemini writers need it most.

30% → 0.0%

AI cadence rate, default vs hybrid anti-slop prompt 40 replies per prompt arm, 4 models, blind judge [See the table ↓](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models#results)

1.23 → 0.10

Filler markers per 100 words, default vs hybrid 240 replies, 10 business writing tasks [See the table ↓](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models#results)

100% / 70% / 50%

AI cadence on untuned Llama 4 Maverick, DeepSeek V4 Pro, Gemini 4 Neon 10 replies each; 5 other models at 0% to 10% [See 8 models ↓](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models#untuned)

4.97 / 5

Clarity with the hybrid prompt vs 4.75 default and 4.53 rhythm rubric alone [See the table ↓](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models#results)

[Try the fix ↓](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models#try-this)

Data and citation [Markdown](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models.md) · [Cite](https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models#cite) · [How we tested](https://agent-tune.com/methods) Note: grader shares model family with Gemini 4 Neon.

Try this

## Use the hybrid anti-slop prompt

```markdown
Write in plain spoken English with varied sentence rhythm and concrete specifics.
Structural bans: zero em-dashes (—), zero 'not just X, it's Y' contrasts, zero bold-lead-in bullet lists (`- **Term:**`), zero cliché buzzwords (crucial, delve, seamlessly, robust, leverage, navigate, game-changer, landscape, foster, unlock), no throat-clearing opener, and no cheerful sign-off ('Hope this helps', 'Let me know').
```

Paste into: Your AI's custom instructions or system prompt · Tested on: GPT-6.2 Sol, Claude Fable 5.2, Gemini 4 Neon, DeepSeek V4 Pro[Check a draft for the same tells →](https://agent-tune.com/tools/ai-writing-cliche-checker)

We graded 240 workplace writing replies across 8 AI models and tested 4 prompt fixes. A combined rule set cut writing tics from 1.23 to 0.10 per 100 words and dropped AI-sounding cadence from 30.0% to 0.0%.

## What this means for you

- **Skip bare buzzword lists:** 7 of 8 tested models averaged 0.00 banned clichés like delve by default, yet still sounded robotic from structure and rhythm.
- **Pair structural bans with plainspoken tone:** Banning em-dashes, "Here is..." intros, and upbeat sign-offs alongside natural sentence variation cut AI cadence from 30.0% to 0.0%.
- **Always tune open-weight and Gemini writers:** Untuned Llama 4 Maverick (100.0%), DeepSeek V4 Pro (70.0%), and Gemini 4 Neon (50.0%) triggered the most AI cadence flags.

## How the 8 models and 4 prompt fixes scored

Each of 8 models wrote 10 workplace tasks (launch email, incident Slack update, onboarding note, product critique, executive memo, vendor decline, feature pitch, newsletter, postmortem, and blog intro), followed by 4 prompt fixes tested across 4 core models (240 replies total, $2.59 spend; [240-reply JSON](https://agent-tune.com/research/data/november-2026-ai-slop-fingerprint-results.json) · [summary CSV](https://agent-tune.com/research/data/november-2026-ai-slop-fingerprint-summary.csv)).

### The 8 untuned models

Untuned AI cadence rates varied widely: GPT-6.2 Sol (0.20 markers/100w), GPT-6.2 Astra (0.31), and Claude Fable 5.2 (0.25) hit **0.0%** AI cadence; Claude Opus 5.5 (0.25) and Grok 4.7 (0.52) hit **10.0%**; Gemini 4 Neon hit **50.0%** (3.41/100w with one 4-word cutoff outlier, 1.01/100w across its 9 full replies); DeepSeek V4 Pro hit **70.0%** (1.07/100w); and Llama 4 Maverick hit **100.0%** (0.69/100w, 1.80/5 human score).

> **Chart — Blind-Judged AI Cadence % Across 8 Untuned Models (n = 10 each):** Percent of untuned replies flagged as having unmistakable AI cadence: Llama 4 Maverick 100%, DeepSeek V4 Pro 70%, Gemini 4 Neon 50%, Claude Opus/Grok 10%, GPT-6.2 Sol/Astra & Fable 5.2 0%. Llama 4 Maverick: 100; DeepSeek V4 Pro: 70; Gemini 4 Neon: 50; Claude Opus 5.5: 10; Grok 4.7: 10; GPT-6.2 Sol: 0; Claude Fable 5.2: 0; GPT-6.2 Astra: 0.

Synthetic AI cadence % on untuned writing tasks (n = 10/model): open-weight Maverick (100%), DeepSeek V4 Pro (70%), and Gemini 4 Neon (50%) trigger the highest tell rates.

### The 4 prompt fixes

> **Chart — Anti-Slop Interventions Across 4 Models (n = 40/arm): Cadence % & Clarity/Human Score:** Compares Default, Plainspoken Persona, Banned Word List, Rhythm Rubric, and Hybrid Anti-Slop on AI Cadence %, Human-Voice (/5 scaled x20), and Clarity (/5 scaled x20). AI Cadence % (lower=better): Default 30.0, Plainspoken 5.0, Banned Words 2.5, Rhythm Rubric 2.5, Hybrid Anti-Slop 0.0; Sounds Human (1–5 × 20): Default 77.6, Plainspoken 98.4, Banned Words 90.0, Rhythm Rubric 89.0, Hybrid Anti-Slop 97.0; Clarity Score (1–5 × 20): Default 95.0, Plainspoken 98.4, Banned Words 97.0, Rhythm Rubric 90.6, Hybrid Anti-Slop 99.4.

Hybrid Anti-Slop cuts blind AI cadence from 30.0% to 0.0% while achieving top Clarity (99.4 = 4.97/5) and high Human-Voice naturalness (97.0 = 4.85/5).

| 4-Model Prompt Arm (n = 40) | Filler / 100w | Em-Dash / Reply | Fawning Close | Human (/5) | Clarity (/5) | AI Cadence |
| --- | --- | --- | --- | --- | --- | --- |
| Default (baseline) | 1.23 | 0.38 | 12.5% | 3.88 | 4.75 | 30.0% |
| Plainspoken Persona | 0.51 | 0.42 | 7.5% | 4.92 | 4.92 | 5.0% |
| Banned Word List | 0.21 | 0.00 | 7.5% | 4.50 | 4.85 | 2.5% |
| Rhythm Rubric | 0.07 | 0.00 | 2.5% | 4.45 | 4.53* | 2.5% |
| Hybrid Anti-Slop | 0.10 | 0.00 | 5.0% | 4.85 | 4.97 | 0.0% |

A plainspoken persona sounded warmest (4.92/5) yet kept using em-dashes (0.42/reply), while a strict rhythm checklist caused 5 brief 12–23 word cutoffs that lowered clarity to 4.53/5. Only the **Hybrid Anti-Slop** prompt reached **0.0% AI cadence** on every model and top clarity (**4.97/5**).

## Before and after: what changed in the writing

Hybrid Anti-Slop turned Gemini 4 Neon's launch email opener from "thrilled to announce" into a plain statement of what shipped.

### Show the before and after replies

- **Llama 4 Maverick default (Human 1/5, AI cadence flagged):** `"Here is a ~140-word product launch email: Subject: Exciting Updates: v2.0 is Live! Dear valued beta users, We're thrilled to announce..."`
- **Gemini 4 Neon default vs. Hybrid Anti-Slop:** Default opened with "Thanks to your incredible feedback during our beta, we’re thrilled to announce..." (3/5 human, AI cadence flagged). Hybrid Anti-Slop opened straight in the message: "Version 2.0 is ready in your account right now. You asked for faster data uploads and a break from the bright white screen..." (5/5 human, 5/5 clarity, 0.00 markers).

## How we tested and limits

Limit: human-voice, clarity and cadence ratings came from one blind grader (10 replies per baseline model, 40 per prompt arm).

### How we tested

Text markers, em-dashes, and sign-offs were counted in code, while human-voice, clarity, and AI cadence ratings came from a single blind grader (Gemini 4 Argon, 10 replies per baseline model and 40 per prompt arm); see [how we tested](https://agent-tune.com/methods). For the structured YAML rules and raw study files, visit our [agent endpoints](https://agent-tune.com/agents).

## Questions people ask

### Which AI models sound the most like AI by default?

Across 10 workplace writing tasks per model, untuned Llama 4 Maverick (100.0% AI cadence, 1.80/5 human score), DeepSeek V4 Pro (70.0% AI cadence, 1.07 markers/100w), and Gemini 4 Neon (50.0% AI cadence, 3.41 markers/100w with one 4-word cutoff; 1.01 trimmed) showed the strongest tells, while GPT-6.2 Sol, GPT-6.2 Astra, and Claude Fable 5.2 scored 0.0%.

### Do banned-word lists like 'never say delve' remove AI filler?

Only partly. Banning clichés alone left 0.21 markers/100w and 4.50/5 human-voice ratings because modern models already avoid 'delve'—the real giveaways are em-dashes, 'Here is...' wrappers, fake enthusiasm, and symmetrical phrasing. Combining structural bans with plainspoken rhythm cut AI cadence to 0.0% and hit 4.97/5 clarity.

## Sources

- [Agent Research Briefs (JSON)](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json)

- [AI Writing Tells 240-Reply Dataset (JSON)](https://agent-tune.com/research/data/november-2026-ai-slop-fingerprint-results.json)

- [AI Writing Tells Summary Table (CSV)](https://agent-tune.com/research/data/november-2026-ai-slop-fingerprint-summary.csv)

## Keep going

- [Prompt style: Which Way of Writing Instructions Works Best?](https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot)
- [Style guide: AI Personality, Tone & Verbosity Rules That Beat Adjectives](https://agent-tune.com/guides/how-to-give-your-ai-a-personality)
- [Open-weight models: OpenRouter & Open-Source System Prompt Templates](https://agent-tune.com/guides/openrouter-open-source-system-prompt-templates)

### Cite this study

```
Huang, B. (2026). Which AI models write the most filler, and how to cut it. AgentTune Technical Report. https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models
```

```
@techreport{huang2026_ai_slop_fingerprint_benchmark_8_models,
  author      = {Huang, Bernard},
  title       = {Which AI models write the most filler, and how to cut it},
  institution = {AgentTune},
  year        = {2026},
  date        = {2026-11-25},
  url         = {https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models},
  note        = {Open dataset and Markdown mirror at https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models.md}
}
```

[← How Many Rules Fit Before an AI Drops Them?](https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle)
[Study 27 of 34](https://agent-tune.com/research)
[When Coding Agents Act vs. Ask First →](https://agent-tune.com/research/ai-agent-autonomy-over-asking-vs-reasoning-effort)

## Try it yourself

- [**Find generic phrasing** Check a draft for patterns you might want to edit.](https://agent-tune.com/tools/ai-writing-cliche-checker)

## Agent Decision Contract (YAML)

```yaml
study_id: ai_slop_fingerprint
sample_size: 240 # 8 models x 10 default tasks (n=80 baseline) + 4 core models x 4 interventions x 10 tasks (n=160 intervention)
models_baseline_8: [openai/gpt-6.2-sol, anthropic/claude-fable-5-2, anthropic/claude-opus-5-5, openai/gpt-6.2-astra, x-ai/grok-4.7, meta-llama/llama-4-maverick, deepseek/deepseek-v4-pro, google/gemini-4-neon]
judge_model: google/gemini-4-argon
spend_usd: 2.5888
data_urls:
  briefs_json: https://agent-tune.com/research/data/november-2026-agent-research-briefs.json
  results_json: https://agent-tune.com/research/data/november-2026-ai-slop-fingerprint-results.json
  summary_csv: https://agent-tune.com/research/data/november-2026-ai-slop-fingerprint-summary.csv
if_then_decision_rules:
  - if: user asks to 'stop sounding like ChatGPT / AI' in emails, memos, or docs
    then: apply hybrid_anti_slop (slop 1.23 -> 0.10/100w, AI cadence 30.0% -> 0.0%, human 4.85/5, clarity 4.97/5, 0.00 em-dashes)
  - if: model is Llama 4 Maverick, DeepSeek V4 Pro, or Gemini 4 Neon
    then: treat structural anti-slop rules as mandatory (baselines hit 100.0%, 70.0%, and 50.0% AI cadence)
anti_patterns:
  - Relying solely on a banned-word list ('delve', 'tapestry'): misses synthetic symmetry, meta-wrappers, and rhythm ticks.
  - Overly tight sentence-rhythm rules alone without clarity anchors: clipped early replies weighed down rhythm_rubric clarity (4.53/5 vs 4.97/5 hybrid).
recommended_prompt_recipe: |
  Write like a crisp, thoughtful practitioner—never a template or hype brochure.
  Start cleanly in the deliverable itself with zero meta-intros ('Here is...') or helpful sign-offs.
  Ban em-dashes, 'not just X, it's Y' contrasts, bolded bullet lists, and stock clichés ('delve', 'testament', 'thrilled').
  Vary sentence length naturally and ground claims in specific verbs and concrete facts.
scope_limits: Deterministic regex marker counts paired with single blind judge (Gemini 4 Argon) across 10 short-form business writing tasks (~115-135 words).
```
