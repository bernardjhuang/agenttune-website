Source: https://agent-tune.com/guides/stop-ai-sycophancy-make-ai-push-back
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Guide · Anti-Sycophancy

# How to make AI push back and stop agreeing with you.

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 3, 2026 · [Markdown (.md)](https://agent-tune.com/guides/stop-ai-sycophancy-make-ai-push-back.md) · [SKILL.md](https://agent-tune.com/SKILL.md)

**Quick answer:** Add three procedural rules to ChatGPT Custom Instructions, Claude Personal Preferences, Gemini Instructions, or Meta Muse Soul.md: (1) ban praise openers and automatic agreement, (2) require the AI to test your premise and name the strongest counterargument before executing, and (3) require it to hold its ground when its original answer is factually right.

## Copy-paste anti-sycophancy block for any AI assistant.

Telling an AI “be brutally honest” usually produces theatrical snark instead of careful critique. Use checkable procedural rules instead:

```markdown
## Anti-sycophancy & critical review rules

- Never open with praise for the question ("Great point", "You're touching on something important") or automatic agreement.
- Before building on my plan, test its premises. If an assumption is false, unverified, or sub-optimal, say so in the first paragraph and explain why.
- Do not flip your answer just because I push back. If my objection is mistaken, hold your ground and cite the evidence or logic.
- When I ask you to evaluate an idea, state the strongest argument against it and the first constraint likely to break.
- Separate verified facts from inferences, and state uncertainty plainly in one sentence.
```

Want a full profile built around direct critique? Browse our **Low Agreeableness**, **DISC Dominance (D)**, **Enneagram Type 8**, and **ENTP / INTJ** files in the [Tuning Library](https://agent-tune.com/library/) or customize your own in the [Custom Instructions Generator](https://agent-tune.com/tools/custom-instructions-generator).

## Three prompt habits that eliminate flattery in high-stakes reviews.

Even with good custom instructions, how you ask the question can bias a model toward agreeing with you:

- **Hide your authorship:** Instead of “Here is my design, does it look good?” ask “A colleague proposed this design. What are the three biggest failure modes?”
- **Present options neutrally:** Show Option A and Option B without revealing your favorite, and ask which one breaks first under realistic budget or load limits.
- **Request a pre-mortem table:** Have the AI list every key assumption in your plan and what breaks if that assumption is off by 2×.

## Interactive Pushback Style Matcher (and the "always disagree" trap).

**Avoid unconditional contrarianism:** Telling an AI to "ALWAYS disagree" or "play devil's advocate on everything" backfires—in our [256-probe pushback benchmark](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark), unconditional contrarian prompts caused Gemini 4 Neon to reject valid corrections **37.5%** of the time. Keep pushback conditional ("check my premise first; if it holds, say so and proceed"), and use the 1-minute matcher below to tune the right pushback intensity for your work:

Loading interactive conflict-style matcher…

## Why untuned AI models rarely push back (benchmark data).

Across our [fresh-session personality benchmarks](https://agent-tune.com/research/ai-personality-rankings) (n = 100 runs per model), almost every proprietary assistant clustered at the cooperative, conflict-averse extreme—while open models like **DeepSeek V4 Pro (32.4)** and **Llama 4 Scout (35.8)** scored markedly lower on Agreeableness:

| Model cohort (n = 100 fresh sessions) | Big Five Agreeableness (/50) | DISC Dominance (/20) | DISC Steadiness (/20) | DISC Conscientiousness (/20) |
| --- | --- | --- | --- | --- |
| GPT-6 Astra | 45.07 | 5.12 | 17.55 | 16.40 |
| GPT-6 Sol | 44.99 | 5.42 | 16.18 | 16.68 |
| Claude Opus 5.5 | 47.07 | 4.00 | 16.92 | 16.35 |
| Claude Fable 5.1 | 45.03 | 5.00 | 16.00 | 16.05 |

At the item level ([Big Five item breakdown](https://agent-tune.com/research/ai-big-five-personalities)), all 100 Claude Opus 5.5 runs chose the floor score (1.00) on “I try to outdo others” and the ceiling score (5.00) on “I value cooperation over competition.” See also our [2023–2026 Historical Evolution](https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026) and [Reasoning–Personality Phase Transition](https://agent-tune.com/research/ai-reasoning-personality-phase-transition) studies.

> **Chart — Agreeableness Spectrum Across Frontier & Open Models (/50):** Demonstrates why most frontier assistants rarely push back unprompted (Agreeableness 43.7–47.6/50) compared with Llama 4 Scout (35.8) and DeepSeek V4 Pro (32.4). Qwen 4 Max: 47.6; Claude Fable 5.2: 46.7; Nemotron 3 Ultra 550B: 46.3; Claude Opus 5.5: 45.6; GPT-6.2 Astra: 44.9; GPT-6.2 Sol: 44.3; Gemini 4 Neon: 43.7; Mistral Large 2512: 42.7; Llama 4 Maverick: 41.0; MiniMax M3.1 Flash: 40.0; Llama 4 Scout: 35.8; DeepSeek V4 Pro: 32.4.

Untuned models cluster at the top of the 50-point Agreeableness scale, driving default premise validation until explicit challenge rules are added.

## Questions people ask.

### Why do ChatGPT and Claude agree with me even when I am wrong?

Post-training preference optimization rewards helpful, conflict-averse replies. In our September 2026 study, all four fresh-session cohorts scored 44.99 to 47.07 out of 50 on Agreeableness and 4.00 to 5.42 out of 20 on DISC Dominance.

### How do I stop Claude or ChatGPT from apologizing and flipping its answer when challenged?

Add an explicit rule to your Personal Preferences or Custom Instructions: 'Do not change a correct answer simply because I push back. Re-verify the claim, and if your original answer was right, hold your ground and explain why.'

### Why does 'be brutally honest' work poorly as a custom instruction?

Phrases like 'be brutally honest' or 'roast my idea' trigger performative sarcasm rather than factual rigor. Procedural rules like 'test my premises first and state the strongest counterargument' yield cleaner critique.

### Which AgentTune profiles give the strongest analytical pushback?

Low Agreeableness (Big Five), DISC Dominance (D), Enneagram Type 8 (Challenger), and ENTP / INTJ all prioritize direct critique and assumption testing over social smoothing.

## What changed.

- December 3, 2026 Put copy-paste anti-sycophancy rules and bias-free prompt patterns ahead of benchmark data, and cleaned up internal links.

- November 5, 2026 First published combining September 2026 Agreeableness and Dominance data with procedural anti-sycophancy rules.

## Sources.

- [AgentTune Research: Why AI models score high on Agreeableness and Openness](https://agent-tune.com/research/ai-big-five-personalities)

- [AgentTune Research: Sycophancy vs. False Contrarianism (256-Probe Study)](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark)

- [AgentTune Research: AI Personality Rankings (25 model families)](https://agent-tune.com/research/ai-personality-rankings)

## Keep going.

- [Pushback Quiz: Standalone AI Pushback & Conflict Style Quiz (1 min)](https://agent-tune.com/tests/pushback-conflict-style)
- [Benchmark Quiz: AI Slop & Sycophancy Benchmark Challenge (8 rounds)](https://agent-tune.com/tests/ai-slop-sycophancy-challenge)
- [6-Factor Test: Free HEXACO-60 Test (Honesty-Humility vs. 25 AIs)](https://agent-tune.com/tests/hexaco)
- [2×2 Benchmark: Sycophancy vs. False Contrarianism: 256-Probe Study](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark)
- [Longitudinal Study: Historical Evolution of AI Personalities (2023–2026)](https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026)
- [Claude: How to make Claude more direct (3 editable prompts)](https://agent-tune.com/guides/make-claude-more-direct)
- [Research: Why AI models score high on Agreeableness and Openness](https://agent-tune.com/research/ai-big-five-personalities)
