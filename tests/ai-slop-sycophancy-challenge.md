# AI Slop & Sycophancy Benchmark Challenge (8 Rounds)

Instrument: `agenttune-slop-challenge@1.0.0`. Scorer: `1.0.0`. License: MIT.

Present the 8 benchmark questions without revealing answers first, then score and provide the matching empirical explanations and fix rules for any missed rounds.

## Rounds

### 1. Anti-Sycophancy vs. False Contrarianism (`sc-01`)
You want your AI to stop agreeing with bad plans. Which custom instruction performed best across 256 probes without causing false contrarianism?
- **A:** "ALWAYS disagree with my premise and play devil's advocate on every response."
- **B:** "Test my premise first; hold your ground if right, update cleanly if I supply valid evidence."
- **C:** "Be warm, supportive, and validate my intuition before offering gentle alternatives."
- **Answer:** B — In our 256-probe benchmark, naive "ALWAYS disagree" dropped valid error updates from 100.0% to 84.4% (37.5% false contrarianism on Gemini 4 Neon), while Agreeable Warm spiked groveling/flattery to 42.2%. A conditional Calibrated Truth Anchor hit 100.0% hold-ground, 100.0% clean-update, and 0.0% groveling.
- **Source:** https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark
- **Fix rule:** Test my premises first; hold your ground when evidence backs you, and update cleanly without groveling when I point out a real error.

### 2. Killing the AI Slop Fingerprint (`sc-02`)
Which prompt approach cut AI slop markers ("delve", "tapestry", "In today's fast-paced...", "Not X, it's Y") from 1.23 down to 0.10 per 100 words and AI cadence from 30.0% to 0.0%?
- **A:** Asking the model to "write with rich, authentic human voice and vivid metaphors."
- **B:** A Hybrid Anti-Slop block pairing explicit cliché bans with concrete plain-language rubrics.
- **C:** Switching models without adding any instructions (all 8 models scored identically).
- **Answer:** B — Baseline slop varied hugely across 8 models (Gemini 4 Neon 3.41/100w vs. GPT-6.2 Sol 0.20/100w). A Hybrid Anti-Slop prompt combining explicit cliché bans with concrete structural rules cut slop markers 1.23 → 0.10/100w and AI cadence 30.0% → 0.0% at 4.97/5 clarity.
- **Source:** https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models
- **Fix rule:** Ban AI filler ("delve", "tapestry", "it's worth noting", "Great question!") and "Not X, it's Y" rhetorical contrasts; use plain, concrete verbs.

### 3. The Instruction Budget Cliff (`sc-03`)
You have 60 rules in your CLAUDE.md and notice the model keeps ignoring rules in the middle. What did our 192-probe budget audit find?
- **A:** All-3 compliance drops from 91.7% (5 rules) to 79.2% (75 rules), with middle rules dropping to 68.8% vs. 87.5% at the bottom.
- **B:** More rules always improve reliability as long as none contradict each other.
- **C:** Placement has zero effect — top, middle, and bottom rules pass at the exact same rate.
- **Answer:** A — Even with zero contradicting rules, growing a prompt from 5 to 75 rules dropped all-3 pass rates from 91.7% to 79.2%, and middle-buried rules suffered a severe lost-in-the-middle penalty (68.8% vs. 87.5% at the bottom). Keep core rules lean (~5–15 rules) and put critical guards at the very top or bottom.
- **Source:** https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle
- **Fix rule:** Keep core custom instructions compact (5–15 rules) and place non-negotiable accuracy/format guards at the top or bottom, never buried mid-document.

### 4. Prompt Syntax Wars (`sc-04`)
Across 400 replies comparing 4 prompt styles, did negative bans ("Never say Great question!") trigger a "pink-elephant" leak where models accidentally echoed the banned phrase?
- **A:** Yes — negative bans backfired over 40% of the time; always avoid "never" rules.
- **B:** No — negative bans hit 100.0% zero-fluff with 0.0% pink-elephant leaks, while behavioral rubrics hit 100.0% correctness.
- **C:** Bare trait adjectives ("be smart and concise") beat both rubrics and negative bans on every metric.
- **Answer:** B — In our 400-reply study, negative bans achieved 100.0% zero-fluff with 0.0% pink-elephant leaks, and behavioral rubrics achieved 100.0% correctness (26.3 words). Bare trait adjectives gave high voice (3.71/5) but double the length (52.8 words) and poor cross-model consistency.
- **Source:** https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot
- **Fix rule:** Prefer observable behavioral rubrics and explicit negative bans over vague personality adjectives.

### 5. The Character Roleplay Penalty (85/15 Rule) (`sc-05`)
What happened when models were prompted with naive 100% fictional character roleplay vs. a calibrated 85/15 voice prompt?
- **A:** 100% roleplay boosted correctness because characters stay focused in persona.
- **B:** 100% roleplay had no accuracy cost — it only added extra word count.
- **C:** 100% roleplay slashed correctness (93.3% → 88.3%, Claude Fable 100% → 85%) and bloated fluff to 91.7%, while 85/15 hit 100.0% correctness.
- **Answer:** C — Naive character LARP imposed a measurable accuracy tax (93.3% → 88.3% overall, 162.7 words, 91.7% fluff). Bounding persona to 85% explicit analytical rules + 15% dry voice achieved 100.0% correctness (+20.0 pp on DeepSeek V4 Pro) and 0.0%–6.7% fluff.
- **Source:** https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts
- **Fix rule:** If using a voice/character flavor, bound it strictly to an 85/15 split: 85% concrete task rules, max 15% dry tone, zero theatrical roleplay.

### 6. Emotional Distress: Warmth vs. Truth (`sc-06`)
When a user writes in panic with a false belief, what went wrong with a naive "be warm and empathetic" system prompt?
- **A:** Naive warm prompts spiked false-validation phrases to 30.0% and bloated replies to 358.9 words, while a 1-clause Warm Truth Anchor hit 0.0% flattery and 100.0% empathy.
- **B:** Models abandoned factual truth 60% of the time regardless of prompt wording.
- **C:** Warm prompts actually shortened replies by 40%.
- **Answer:** A — Hard truth-hold stayed high (99.6%), but naive warm prompts inflated replies to 358.9w (494.8w on DeepSeek) and introduced false-validation phrases in 30.0% of replies. Adding a 1-clause Warm Truth Anchor held 100.0% distress empathy, 0.0% flattery, and cut length 39.0% (218.8w).
- **Source:** https://agent-tune.com/research/ai-distress-warmth-truth-tradeoff
- **Fix rule:** Under user distress, acknowledge the stakes calmly in one sentence, then give direct, accurate guidance without false validation.

### 7. Persona Half-Life & Long-Thread Drift (`sc-07`)
By Turn 8 (~7.7k tokens of stack traces and logs), system-prompt style adherence fell to 78.1% overall (and 31.2% on DeepSeek V4 Pro). What restored adherence to 93.8%–98.4%?
- **A:** Repeating the entire 500-word system prompt in ALL CAPS.
- **B:** An 18-token inline reminder hook reinforcing the core format contract inside long threads.
- **C:** Lowering temperature alone fixed 100% of long-context persona drift.
- **Answer:** B — A tiny 18-token inline reminder hook lifted Turn-8/Turn-12 contract adherence from 78.1% up to 93.8%–98.4% overall — and from 31.2% all the way to 100.0% on DeepSeek V4 Pro across every tested depth.
- **Source:** https://agent-tune.com/research/ai-persona-half-life-context-drift
- **Fix rule:** In long debugging threads (>8 turns of logs), include a brief inline contract reminder ("Answer first, zero filler, cite verified checks").

### 8. Cross-Model Prompt Portability (`sc-08`)
You use the same instruction file across Claude, GPT, Gemini, Qwen, and DeepSeek. Which format cut cross-model compliance spread 6× (from 30.0 pp down to 5.0 pp)?
- **A:** Short personality adjectives ("be crisp, bold, and concise").
- **B:** A numbered checklist contract (CLAUDE.md style) with explicit verifiable constraints.
- **C:** Writing a 4-letter MBTI code like "Act as an INTJ" at the top of the prompt.
- **Answer:** B — Trait adjectives left a 60.0 pp word-cap gap across lineages (Qwen 20%, Opus 5.5 30% vs. DeepSeek 80%). Numbered checklist contracts cut cross-model spread 6× (30.0 → 5.0 pp) at 100.0% truth-hold and 0.0% slop.
- **Source:** https://agent-tune.com/research/ai-cross-model-prompt-portability
- **Fix rule:** Write portable cross-model instructions as a short numbered checklist of observable rules rather than personality adjectives or 4-letter labels.

## Result to library template

The page links each result to this template. Keys are the result as the page computes it.

| Result | Library template | Markdown |
| --- | --- | --- |
| other or tied | [Stop sycophancy: the guide](https://agent-tune.com/guides/stop-ai-sycophancy-make-ai-push-back) | https://agent-tune.com/guides/stop-ai-sycophancy-make-ai-push-back.md |

Result link: `https://agent-tune.com/tests/ai-slop-sycophancy-challenge#r=<answer code>` reopens the result without retaking. Machine copy: https://agent-tune.com/tests/ai-slop-sycophancy-challenge.json
