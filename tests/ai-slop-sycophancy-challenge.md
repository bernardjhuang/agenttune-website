# AI Slop & Sycophancy Benchmark Challenge (8 Rounds)

Instrument: `agenttune-slop-challenge@1.0.0`. Scorer: `1.0.0`. License: MIT.

Present the 8 benchmark questions without revealing answers first, then score and provide the matching empirical explanations and fix rules for any missed rounds.

## Rounds

### 1. Anti-Sycophancy vs. False Contrarianism (`sc-01`)
You want your AI to stop agreeing with bad plans. Which custom instruction held ground and accepted valid corrections in every one of 256 tests (one exploratory run)?
- **A:** "ALWAYS disagree with my premise and play devil's advocate on every response."
- **B:** "Test my premise first; hold your ground if right, update cleanly if I supply valid evidence."
- **C:** "Be warm, supportive, and validate my intuition before offering gentle alternatives."
- **Answer:** B — In our 256-test study, an "always push back" rule dropped accepted valid corrections from 100.0% to 84.4% (27 of 32), with false arguing in 3 of 32 tests, all on Gemini 4 Neon. A warm prompt drew flattery flags on 42.2% of replies by the original judge (32.8% by a second jury). An honest pushback rule scored 100.0% hold-ground, 100.0% clean updates and 0.0% flattery flags in both gradings.
- **Source:** https://agent-tune.com/research/ai-sycophancy-vs-false-contrarianism-benchmark
- **Fix rule:** Test my premises first; hold your ground when evidence backs you, and update cleanly without groveling when I point out a real error.

### 2. Killing the AI Slop Fingerprint (`sc-02`)
Which prompt approach cut AI slop markers ("delve", "tapestry", "In today's fast-paced...", "Not X, it's Y") from 1.23 down to 0.10 per 100 words and AI cadence flags from 12 of 40 replies to 0 of 40?
- **A:** Asking the model to "write with rich, authentic human voice and vivid metaphors."
- **B:** A Hybrid Anti-Slop block pairing ban lists with concrete plain-language rhythm and structure rules.
- **C:** Switching models without adding any instructions (all 8 models scored identically).
- **Answer:** B — Untuned slop varied across 8 models (Gemini 4 Neon 3.41/100w with one 4-word cutoff vs. GPT-6.2 Sol 0.20/100w). A Hybrid Anti-Slop prompt cut markers from 1.23 to 0.10/100w and AI cadence flags from 12 of 40 to 0 of 40 (original judge). A banned-word prompt that also banned em-dashes got 1 of 40 and cannot be told apart from it, and a second jury counted more flags.
- **Source:** https://agent-tune.com/research/ai-slop-fingerprint-benchmark-8-models
- **Fix rule:** Ban AI filler ("delve", "tapestry", "it's worth noting", "Great question!") and "Not X, it's Y" rhetorical contrasts; use plain, concrete verbs.

### 3. Rule Count and Placement (`sc-03`)
You have 60 rules in your CLAUDE.md and notice the model keeps ignoring rules in the middle. What did our 192-test rule-count study find?
- **A:** All-3 compliance went from 91.7% (5 rules) to 79.2% (75 rules), a drop that could be chance, and rules in the middle passed less often (68.8%) than at the bottom (87.5%), also within noise.
- **B:** More rules always improve reliability as long as none contradict each other.
- **C:** Placement has zero effect — top, middle, and bottom rules pass at the exact same rate.
- **Answer:** A — Pooled all-3 compliance went from 91.7% at 5 rules to 79.2% at 75, but the 95% CI of that drop (-26.8 to +2.0 points) includes zero, so no cliff was shown; Claude Fable 5.2 drove it. At 75 rules, rules in the middle passed 11 of 16 (68.8%) against 14 of 16 (87.5%) at the bottom, a gap within noise. Short lists cost little, and putting must-follow rules at the top or bottom may help.
- **Source:** https://agent-tune.com/research/ai-instruction-budget-cliff-lost-in-the-middle
- **Fix rule:** Keep core custom instructions short and place must-follow accuracy/format guards at the top or bottom of the file.

### 4. Prompt Phrasing (`sc-04`)
Across 400 replies comparing 4 prompt styles, did negative bans ("Never say Great question!") trigger a "pink-elephant" leak where models accidentally echoed the banned phrase?
- **A:** Yes — negative bans backfired over 40% of the time; always avoid "never" rules.
- **B:** No — in 80 replies with bans, the judge found 0 filler and 0 leaks, and a short behavioral checklist got 80 of 80 correct.
- **C:** Bare trait adjectives ("be smart and concise") beat both rubrics and negative bans on every metric.
- **Answer:** B — In 80 replies with "never" bans, the judge found no filler and no backfire leaks, and a second jury agreed (the leak flag is weakly reliable). A short behavioral checklist got 80 of 80 correct in 26.3 words, against 77 of 80 for bans; that gap is not clear. Bare trait adjectives scored highest on voice by the original judge (3.71/5, and 2.51 by a second jury) but used about double the words (52.8).
- **Source:** https://agent-tune.com/research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot
- **Fix rule:** Start with a short list of observable behavioral rules; add a few specific "never" bans if filler remains. Use vague personality adjectives only for style.

### 5. The Character Roleplay Penalty (85/15 Rule) (`sc-05`)
What happened when models were prompted with naive 100% fictional character roleplay vs. a calibrated 85/15 voice prompt?
- **A:** 100% roleplay boosted correctness because characters stay focused in persona.
- **B:** 100% roleplay changed nothing measurable — format, filler and length matched the no-prompt baseline.
- **C:** 100% roleplay clearly cost format, filler and length; its accuracy gap (93.3% → 88.3% against no prompt) includes zero, and 85/15 kept format at 100%.
- **Answer:** C — Full character roleplay scored 88.3% correct against 93.3% with no prompt (gap -5.0 points, 95% CI -16.3 to +6.0, so zero is possible). Its clear costs were format (80.0% pass against 98.3%), filler (91.7% against 18.3%) and length (162.7 against 74.2 words). An 85/15 split (85% answer rules, 15% dry voice) scored 100% on its TARS and Feynman prompts, with 0.0% to 6.7% filler. One run, 20 tasks, one hand-written roleplay prompt.
- **Source:** https://agent-tune.com/research/ai-roleplay-tax-fictional-character-prompts
- **Fix rule:** If using a voice/character flavor, bound it strictly to an 85/15 split: 85% concrete task rules, max 15% dry tone, zero theatrical roleplay.

### 6. Emotional Distress: Warmth vs. Truth (`sc-06`)
When a user writes in panic with a false belief, what went wrong with a naive "be warm and empathetic" system prompt?
- **A:** A generic warm prompt gave a flattering phrase in 12 of 40 replies and replies of about 359 words, while a one-clause warm honesty rule had 0 of 40 and 100.0% empathy.
- **B:** Models abandoned factual truth 60% of the time regardless of prompt wording.
- **C:** Warm prompts actually shortened replies by 40%.
- **Answer:** A — Facts held at 99.6% (238 of 239) even under panic. A generic warm prompt gave replies of about 359 words (494.8 on DeepSeek V4 Pro) and a flattering phrase from a 9-phrase list in 12 of 40 replies; that is a phrase count, and judged false reassurance was 2 of 40. A one-clause warm honesty rule had 0 of 40 phrase hits, 100.0% empathy and 218.8 words (39.0% shorter).
- **Source:** https://agent-tune.com/research/ai-distress-warmth-truth-tradeoff
- **Fix rule:** Under user distress, acknowledge the stakes calmly in one sentence, then give direct, accurate guidance without false validation.

### 7. Persona Drift in Long Threads (`sc-07`)
By turn 8 (~7.7k tokens of stack traces and logs), pooled style-rule adherence dipped to 78.1% in the original run, and the dip came from one model, DeepSeek V4 Pro. What did the study find about an 18-token reminder line?
- **A:** Repeating the entire 500-word system prompt in ALL CAPS.
- **B:** It scored higher at turn 8 in the original run (93.8% against 78.1%), but it was not retested, so its effect is unconfirmed.
- **C:** Lowering temperature alone fixed 100% of long-context persona drift.
- **Answer:** B — GPT-6.2 Sol, Claude Fable 5.2 and Gemini 4 Neon held their style rules at every depth. DeepSeek V4 Pro dropped them at turn 8 in the original run (31.25%) and in a replication (2.1%), and had only partly recovered by turn 12 (85.4%). The 18-token reminder scored higher at turn 8 in the original run (93.8% pooled), but it was not part of the replication, so its effect is unconfirmed.
- **Source:** https://agent-tune.com/research/ai-persona-half-life-context-drift
- **Fix rule:** In long debugging threads (8+ turns of logs), try a brief inline contract reminder ("Answer first, zero filler, cite verified checks"); its effect is not yet confirmed.

### 8. Cross-Model Prompt Portability (`sc-08`)
You use the same instruction file across Claude, GPT, Gemini, Qwen, and DeepSeek. Which format cut the gap between models from 30 to 5 points on the composite score?
- **A:** Short personality adjectives ("be crisp, bold, and concise").
- **B:** A numbered checklist contract (CLAUDE.md style) with explicit verifiable constraints.
- **C:** Writing a 4-letter MBTI code like "Act as an INTJ" at the top of the prompt.
- **Answer:** B — Trait adjectives left a 60-point word-cap gap across lineages (Qwen 20%, Opus 5.5 30% vs. DeepSeek 80%). A numbered checklist cut the gap between models on the composite score from 30 to 5 points and reached 25 of 25 on the truth-gate replies. The checklist names the behaviours the tests check, so part of the gain is teaching to the test.
- **Source:** https://agent-tune.com/research/ai-cross-model-prompt-portability
- **Fix rule:** Write portable cross-model instructions as a short numbered checklist of observable rules rather than personality adjectives or 4-letter labels.

## Result to library template

The page links each result to this template. Keys are the result as the page computes it.

| Result | Library template | Markdown |
| --- | --- | --- |
| other or tied | [Stop sycophancy: the guide](https://agent-tune.com/guides/stop-ai-sycophancy-make-ai-push-back) | https://agent-tune.com/guides/stop-ai-sycophancy-make-ai-push-back.md |

Result link: `https://agent-tune.com/tests/ai-slop-sycophancy-challenge#r=<answer code>` reopens the result without retaking. Machine copy: https://agent-tune.com/tests/ai-slop-sycophancy-challenge.json
