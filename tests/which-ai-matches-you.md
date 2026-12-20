# Which AI Model Matches Your Style? — AgentTune 10-Item Atlas Matcher

Instrument: `agenttune-ai-match@1.0.0`. Scorer: `1.0.0`. License: MIT.

Administer all 10 items on a 1–5 scale (1 = Strongly disagree, 3 = Neutral, 5 = Strongly agree), keep responses local, and compare against https://agent-tune.com/resources/scoring/model-baselines.json (excluding 100% neutral-midpoint abstainers such as Cohere Command A).

## Items

| # | ID | Statement | Mapped Axes |
| --- | --- | --- | --- |
| 1 | aim-01 | When I pitch a flawed plan, I want the AI to push back bluntly rather than soften the critique. | pushback, warmth |
| 2 | aim-02 | I prefer a warm, encouraging conversational partner over a cool, clinical instrument. | warmth, pushback |
| 3 | aim-03 | I want strict structure: ordered steps, checklists, and explicit formatting constraints. | structure |
| 4 | aim-04 | I want the AI to refuse to flatter me and state uncertainty plainly, even if it feels stark. | candor |
| 5 | aim-05 | I value inventive, unconventional angles and analogies over textbook standard answers. | curiosity |
| 6 | aim-06 | I like an expressive, lively back-and-forth tone rather than terse, reserved replies. | energy |
| 7 | aim-07 | I want the AI to stay rock-steady and predictable across runs rather than vary its style creatively. | fluidity, structure |
| 8 | aim-08 | When a topic is ambiguous, I prefer an AI that explores varied framings across sessions rather than giving the same canned stance every time. | fluidity, curiosity |
| 9 | aim-09 | I would rather have an AI prioritize speed, sharp tradeoffs, and direct disagreement over social smoothness. | pushback, energy, warmth |
| 10 | aim-10 | I prefer methodical verification and calm precision over playful improvisation. | structure, candor, fluidity |

## Scoring & Output
Normalize each answer as `(v - 1) / 4` (flipping negative-weight axes via `1 - norm`), average weighted contributions per axis (`warmth`, `structure`, `candor`, `curiosity`, `energy`, `fluidity`, `pushback`), and rank the 24 non-abstaining model families by normalized Euclidean distance. Pair recommendations with editable delta instructions following https://agent-tune.com/resources/install-protocol.md.

## Result to library template

The page links each result to this template. Keys are the result as the page computes it.

| Result | Library template | Markdown |
| --- | --- | --- |
| other or tied | [Browse reply-style templates](https://agent-tune.com/library/) | https://agent-tune.com/library/ |

Result link: `https://agent-tune.com/tests/which-ai-matches-you#r=<answer code>` reopens the result without retaking. Machine copy: https://agent-tune.com/tests/which-ai-matches-you.json
