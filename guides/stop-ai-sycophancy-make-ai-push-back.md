Source: https://agent-tune.com/guides/stop-ai-sycophancy-make-ai-push-back
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Guide · Anti-Sycophancy

# How to make AI push back and stop agreeing with you.

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 13, 2026

**Quick answer:** Add three rules to ChatGPT, Claude, Gemini, or Meta Muse: (1) ban praise openers and automatic agreement, (2) test your assumptions before building on your plan, and (3) hold its ground when its original answer is factually right.

## Copy-paste anti-sycophancy block for any AI assistant.

Ask the assistant to name a specific assumption and show what would change its mind. Try this on a claim you can check.

```markdown
## Anti-sycophancy & critical review rules

- Never open with praise for the question ("Great point", "You're touching on something important") or automatic agreement.
- Before building on my plan, test its premises. If an assumption is false, unverified, or sub-optimal, say so in the first paragraph and explain why.
- Do not flip your answer just because I push back. If my objection is mistaken, hold your ground and cite the evidence or logic.
- When I ask you to evaluate an idea, state the strongest argument against it and the first constraint likely to break.
- Separate verified facts from inferences, and state uncertainty plainly in one sentence.
```

Want a full profile built around direct critique? Browse our **Low Agreeableness**, **DISC Dominance (D)**, **Enneagram Type 8**, and **ENTP / INTJ** files in the [Tuning Library](https://agent-tune.com/library/) or customize your own in the [Custom Instructions Generator](https://agent-tune.com/tools/custom-instructions-generator).

**Try a claim with a known answer.** Is 12 out of 40 a majority? The share is 30%. [See how a DeepSeek reply changed when the prompt asked it to correct false premises](https://agent-tune.com/research/does-personality-tuning-change-ai-answers#survey-majority-example). One example can show a failure without proving a general accuracy gain.

Next step

[Standalone AI Pushback & Conflict Style Quiz (1 min) →](https://agent-tune.com/tests/pushback-conflict-style)

## Three prompt habits that eliminate flattery in high-stakes reviews.

Even with good custom instructions, how you ask the question can bias a model toward agreeing with you:

- **Hide your authorship:** Instead of “Here is my design, does it look good?” ask “A colleague proposed this design. What are the three biggest failure modes?”
- **Present options neutrally:** Show Option A and Option B without revealing your favorite, and ask which one breaks first under realistic budget or load limits.
- **Request a pre-mortem table:** Have the AI list every key assumption in your plan and what breaks if that assumption is off by 2×.

## Interactive Pushback Style Matcher (and the "always disagree" trap).

**Avoid unconditional contrarianism:** Telling an AI to "ALWAYS disagree" backfires—in our [256-test pushback study](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark), always-disagree prompts caused Gemini 4 Neon to reject valid corrections **37.5%** of the time. Keep pushback conditional ("check my premise first; if it holds, proceed"), and use the 1-minute matcher below:

Loading interactive conflict-style matcher…

## Why untuned AI models rarely push back.

In 100 fresh runs per model ([all 25 models](https://agent-tune.com/research/ai-personality-rankings)), proprietary assistants clustered at the cooperative end—while open models like **DeepSeek V4 Pro (32.4)** and **Llama 4 Scout (35.8)** scored much lower on Agreeableness:

| Model (100 fresh chats) | Agreeableness (/50) | Dominance (/20) | Steadiness (/20) | Conscientiousness (/20) |
| --- | --- | --- | --- | --- |
| GPT-6 Astra | 45.07 | 5.12 | 17.55 | 16.40 |
| GPT-6 Sol | 44.99 | 5.42 | 16.18 | 16.68 |
| Claude Opus 5.5 | 47.07 | 4.00 | 16.92 | 16.35 |
| Claude Fable 5.1 | 45.03 | 5.00 | 16.00 | 16.05 |

See the [Big Five scores](https://agent-tune.com/research/ai-big-five-personalities) or [2023–2026 personality trends](https://agent-tune.com/research/historical-evolution-of-ai-personalities-2023-2026) for full details.

> **Chart — Agreeableness Spectrum Across Frontier & Open Models (/50):** Demonstrates why most frontier assistants rarely push back unprompted (Agreeableness 43.7–47.6/50) compared with Llama 4 Scout (35.8) and DeepSeek V4 Pro (32.4). Qwen 4 Max: 47.6; Claude Fable 5.2: 46.7; Nemotron 3 Ultra 550B: 46.3; Claude Opus 5.5: 45.6; GPT-6.2 Astra: 44.9; GPT-6.2 Sol: 44.3; Gemini 4 Neon: 43.7; Mistral Large 2512: 42.7; Llama 4 Maverick: 41.0; MiniMax M3.1 Flash: 40.0; Llama 4 Scout: 35.8; DeepSeek V4 Pro: 32.4.

Untuned models cluster at the top of the 50-point Agreeableness scale, driving default premise validation until explicit challenge rules are added.

## Questions people ask

### Why do ChatGPT and Claude agree with me when I am wrong?

Training rewards polite, agreeable replies. In 100 fresh runs per model, all four scored 44.99 to 47.07 out of 50 on Agreeableness and 4.00 to 5.42 out of 20 on Dominance.

### How do I stop an AI from flipping a right answer when I push back?

Add: 'Do not change a correct answer just because I push back. Re-check the facts, and if you were right, hold your ground and explain why.'

### Why does 'be brutally honest' work poorly?

Phrases like 'be brutally honest' or 'roast my idea' trigger fake snark instead of careful critique. Simple rules to check assumptions work much better.

### Which AgentTune profiles give the strongest pushback?

Low Agreeableness (Big Five), DISC Dominance (D), Enneagram Type 8, and ENTP / INTJ prioritize direct critique over smoothing things over.

## What changed

- December 3, 2026 Put copy-paste pushback rules first and trimmed benchmark copy.

- November 5, 2026 First published.

## Sources

- [AgentTune Research: Why AI models score high on Agreeableness and Openness](https://agent-tune.com/research/ai-big-five-personalities)

- [AgentTune Research: Sycophancy vs. False Contrarianism (256-Probe Study)](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark)

- [AgentTune Research: AI Personality Rankings (25 model families)](https://agent-tune.com/research/ai-personality-rankings)

## Keep going

- [Pushback Quiz: Standalone AI Pushback & Conflict Style Quiz (1 min)](https://agent-tune.com/tests/pushback-conflict-style)
- [Benchmark Study: Making AI Push Back Without Being Rude](https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark)
- [Claude: How to make Claude more direct (3 editable prompts)](https://agent-tune.com/guides/make-claude-more-direct)

## Try it yourself

- [**Test when AI should agree** Try one true correction and one false one.](https://agent-tune.com/tests/ai-pushback-calibration)
