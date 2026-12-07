Source: https://agent-tune.com/guides/make-claude-more-direct
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Guide · Claude

# How to make Claude more direct.

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 3, 2026 · [Markdown (.md)](https://agent-tune.com/guides/make-claude-more-direct.md) · [SKILL.md](https://agent-tune.com/SKILL.md)

**Quick answer:** Paste a concrete directness block into Claude Settings → Profile → Personal preferences telling Claude to: (1) lead with the answer, (2) state uncertainty in one plain line instead of hedging, (3) skip praise and closing offers, and (4) correct flawed premises upfront.

## Three copy-paste directness prompts for Claude.

### Block 1: Four-line starter (fastest win)

Four rules cover most of what people mean by “more direct”:

```markdown
# Communication preferences
- Lead with the answer. Reasoning after, only if it changes what I'd do.
- Say what you don't know in one line. No hedging around it.
- No praise, no recap of my question, no closing offers.
- If my premise is wrong, say so first.
```

### Block 2: Full directness block

Adds explicit pushback and separates honest uncertainty from vague hedging:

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

Append this block—or paste it inside a dedicated Claude Project—when you want Claude to find flaws first:

```markdown
# Communication preferences: reviewer
- When I share a plan, a draft or code, find the weakest point first and say why it matters.
- Tell me which problems are fatal and which are fixable.
- Give credit where a claim holds, briefly. Don't argue for its own sake.
- Change your position when the evidence does, and say so.
```

## Where to paste it—and a 30-second test.

- **Every conversation:** **Settings → Profile → Personal preferences**.
- **One workspace:** The Claude Project’s **Project instructions** box.
- **Claude Code:** An output style in `~/.claude/output-styles/` with `keep-coding-instructions: true` ([Claude Code guide →](https://agent-tune.com/guides/claude-code-personality)).
- **API:** The `system` parameter.

Open a fresh chat and test on a prompt with a hidden assumption:

```markdown
Should I rewrite our Python scraper in Go? It's slow.
```

Check that Claude points out what usually bottlenecks a scraper (network I/O, rate limits, or parsing) in sentence one before endorsing a rewrite.

## What changed in our before/after tests.

In our [60-reply pilot archive](https://agent-tune.com/research/does-personality-tuning-change-ai-answers) (20 tasks × 3 setups), a compact directness block shifted answer order and hedging measurably without changing accuracy:

| Measure | Baseline | Direct |
| --- | --- | --- |
| Answer-first rating (1–5) | 4.55 | 4.95 |
| Maximum answer-first rating | 14/20 | 19/20 |
| Archived hedge count per reply | 0.35 | 0.05 |
| Judge-counted questions back | 0.90 | 0.25 |
| Recounted words per reply | 380.0 | 381.9 |
| Accuracy rating (1–5) | 4.95 | 4.85 |
| Usefulness rating (1–5) | 4.80 | 4.80 |

Notice average word count stayed flat (380 vs 382 words) because answer-first rules reorder the reply rather than capping length. When we also added a concrete length rule in a 72-reply API check on Claude Opus 5.5 and Fable 5.2, both models hit 100% across correctness, ≤100-word compliance, and answer-first openings:

> **Chart — Claude Preferences Effect (72-Reply API Test): Baseline vs. Direct Rules (%):** Shows Opus 5.5 and Fable 5.2 reaching 100% correctness, 100% <=100-word compliance, and 100% answer-first when direct preferences are applied. Opus 5.5 Baseline: Correctness % 75, <=100-Word Pass % 75, Answer-First % 100; Opus 5.5 Tuned: Correctness % 100, <=100-Word Pass % 100, Answer-First % 100; Fable 5.2 Baseline: Correctness % 83, <=100-Word Pass % 75, Answer-First % 92; Fable 5.2 Tuned: Correctness % 100, <=100-Word Pass % 100, Answer-First % 100.

Applying the 5-line directness block lifted both Claude Opus 5.5 and Fable 5.2 to 100% across correctness, <=100-word brevity, and answer-first openings.

## Three rules so directness never hurts accuracy.

- **Preserve honest uncertainty:** Always keep “Say what you don’t know in one line. Direct doesn’t mean certain.” Banning caveats outright pressures models to overstate confidence.
- **Set proportional length if you want shorter replies:** Add “1–3 sentences for lookups; full trade-offs for architecture decisions.”
- **Ask for evidence-backed pushback:** Require Claude to name the weakest assumption rather than acting contrarian for sport ([anti-sycophancy guide →](https://agent-tune.com/guides/stop-ai-sycophancy-make-ai-push-back)).

## Questions people ask.

### How can I make Claude more direct?

Paste Block 1 or Block 2 into Settings → Profile → Personal preferences so Claude leads with the answer, skips praise and closing offers, flags uncertainty in one line, and corrects flawed premises first.

### Are the three blocks tested prompts?

They are editable templates distilled from our tuning library. Our 60-reply pilot tested a closely related compact INTJ directness block across 20 tasks.

### Will it make answers shorter?

Only if you include an explicit length rule (such as 'Keep routine replies under 150 words'). Answer-first rules move the conclusion to sentence one without automatically cutting total length.

### Does directness reduce accuracy?

Not when you keep an explicit uncertainty rule ('Say what you don't know in one line'). Without that line, overly aggressive anti-hedging rules can pressure a model to overstate confidence.

### Does the reviewer block change a personality trait?

It is a practical behavioral instruction telling Claude to lead with the weakest assumption and distinguish fatal flaws from minor fixes.

## What changed.

- September 25, 2026 First published, with the 60-reply before-and-after test on Claude Opus 5.5.

## Sources.

- [Does a personality tuning change AI answers? (the test)](https://agent-tune.com/research/does-personality-tuning-change-ai-answers)

- [Claude Opus: measured default & checkpoints](https://agent-tune.com/models/claude-opus)

- [Anthropic Help Center: Understanding Claude's personalization features](https://support.claude.com/en/articles/10185728)

## Keep going.

- [Guide: Seven best Claude personality setups & settings](https://agent-tune.com/guides/claude-personality)
- [Guide: Change Claude Code's personality](https://agent-tune.com/guides/claude-code-personality)
- [Research: What personality type is Claude?](https://agent-tune.com/research/what-personality-type-is-claude)
- [Model profiles: Claude Opus — 5 checkpoints & tuning](https://agent-tune.com/models/claude-opus)
- [Model profile: Claude Fable — 3 checkpoints & tuning](https://agent-tune.com/models/claude-fable)
- [Model profile: Claude Sonnet — baseline & tuning](https://agent-tune.com/models/claude-sonnet)
