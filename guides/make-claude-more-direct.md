Source: https://agent-tune.com/guides/make-claude-more-direct
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Guide · Claude

# How to make Claude more direct.

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 3, 2026 ·

**Quick answer:** Paste a clear directness block into Claude Settings → Profile → Personal preferences telling Claude to: (1) lead with the answer, (2) state what it doesn't know in one line, (3) skip praise and closing offers, and (4) flag flawed premises first.

## Three copy-paste directness prompts for Claude.

### Block 1: Four-line starter (fastest win)

```markdown
# Communication preferences
- Lead with the answer. Reasoning after, only if it changes what I'd do.
- Say what you don't know in one line. No hedging around it.
- No praise, no recap of my question, no closing offers.
- If my premise is wrong, say so first.
```

### Block 2: Full directness block

Adds pushback and separates honest uncertainty from vague hedging:

```markdown
# Communication preferences: direct
- Lead with the answer or the recommendation, then the key reason.
- Keep simple answers short. Expand when I ask, or when detail changes the decision.
- Say what you don't know in one line. Don't hedge around it. Explain the reason for uncertainty; "it depends" alone is not.
- Skip praise, recaps of my question, and closing offers. Don't tell me it's a great question.
- If my premise is wrong, say so first, then explain.
- Disagree plainly when it matters. Don't soften the substance to protect my feelings.
- Keep a line for real uncertainty. Direct doesn't mean certain.
```

### Block 3: Reviewer mode (for plans, drafts & code)

```markdown
# Communication preferences: reviewer
- When I share a plan, a draft or code, find the weakest point first and say why it matters.
- Tell me which problems are fatal and which are fixable.
- Give credit where a claim holds, briefly. Don't argue for its own sake.
- Change your position when the evidence does, and say so.
```

## Where to paste it—and a 30-second test.

- **Every chat:** **Settings → Profile → Personal preferences**.
- **One project:** The Claude Project’s **Project instructions** box.
- **Claude Code:** An output style in `~/.claude/output-styles/` ([Claude Code guide →](https://agent-tune.com/guides/claude-code-personality)).
- **API:** The `system` parameter ([API & agent tools →](https://agent-tune.com/agents)).

Open a fresh chat and test a prompt with a hidden assumption:

```markdown
Should I rewrite our Python scraper in Go? It's slow.
```

Check that Claude points out likely scraper bottlenecks (network I/O, rate limits, or parsing) in sentence one before endorsing a rewrite.

## What changed in our before/after tests.

In our [60-reply pilot](https://agent-tune.com/research/does-personality-tuning-change-ai-answers) ([how we tested](https://agent-tune.com/methods)), a short directness block lifted answer-first scores (4.55 → 4.95/5) and cut hedging (0.35 → 0.05 per reply) without hurting accuracy (4.95 vs. 4.85/5) or usefulness (4.80/5). Average length stayed flat (380 vs. 382 words) because answer-first rules reorder replies rather than shortening them.

When we added a length rule in a 72-reply API test on Claude Opus 5.5 and Fable 5.2, both hit 100% across correctness, ≤100-word compliance, and answer-first openings:

> **Chart — Claude Preferences Effect (72-Reply API Test): Baseline vs. Direct Rules (%):** Shows Opus 5.5 and Fable 5.2 reaching 100% correctness, 100% <=100-word compliance, and 100% answer-first when direct preferences are applied. Opus 5.5 Baseline: Correctness % 75, <=100-Word Pass % 75, Answer-First % 100; Opus 5.5 Tuned: Correctness % 100, <=100-Word Pass % 100, Answer-First % 100; Fable 5.2 Baseline: Correctness % 83, <=100-Word Pass % 75, Answer-First % 92; Fable 5.2 Tuned: Correctness % 100, <=100-Word Pass % 100, Answer-First % 100.

Adding a 5-line directness block lifted both Claude Opus 5.5 and Fable 5.2 to 100% across correctness, <=100-word brevity, and answer-first openings.

## Three rules so directness never hurts accuracy.

- **Keep honest uncertainty:** Keep “Say what you don’t know in one line. Direct doesn’t mean certain.” Banning all caveats makes models overconfident.
- **Set proportional length:** Add “1–3 sentences for simple lookups; full trade-offs for design calls.”
- **Ask for evidence-backed pushback:** Have Claude name the weakest assumption rather than arguing for sport ([anti-sycophancy guide →](https://agent-tune.com/guides/stop-ai-sycophancy-make-ai-push-back)).

## Questions people ask

### How can I make Claude more direct?

Paste Block 1 or Block 2 into Settings → Profile → Personal preferences so Claude leads with the answer, skips praise and closing offers, states uncertainty in one line, and flags flawed premises first.

### Will these prompts make Claude's answers shorter?

Only if you add a length rule (like 'Keep routine replies under 150 words'). Answer-first rules put the takeaway first without shortening total length.

### Does making Claude direct reduce accuracy?

Not when you keep an explicit uncertainty rule ('Say what you don't know in one line'). Without it, anti-hedging rules can make a model sound overconfident.

### Where else can I use these Claude blocks?

Paste them into a Claude Project's instructions, a Claude Code output style (~/.claude/output-styles/), or the system field in the API.

## What changed

- September 25, 2026 First published, with the 60-reply before-and-after test on Claude Opus 5.5.

## Sources

- [Does a personality tuning change AI answers? (the test)](https://agent-tune.com/research/does-personality-tuning-change-ai-answers)

- [Claude Opus: measured default & checkpoints](https://agent-tune.com/models/claude-opus)

- [Anthropic Help Center: Understanding Claude's personalization features](https://support.claude.com/en/articles/10185728)

## Keep going

- [Guide: Seven best Claude personality setups & settings](https://agent-tune.com/guides/claude-personality)
- [Guide: Change Claude Code's personality](https://agent-tune.com/guides/claude-code-personality)
- [Research: What personality type is Claude?](https://agent-tune.com/research/what-personality-type-is-claude)
