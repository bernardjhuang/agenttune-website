# How to edit Soul.md in Meta Muse

> Answer: Tell Muse how to reply. Try shorter answers, tighter edits or a second opinion.

Source: https://agent-tune.com/guides/muse-personality
[Guides](https://agent-tune.com/guides/) / Meta Muse

**Open Muse → Assistant icon → Identity → Soul**

Back up the file. Paste one set of rules at the bottom, keep the original text and save.

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · December 21, 2026 · [Meta help ↗](https://www.meta.com/help/superintelligence/2225571704857152/)

## Pick a reply style

### Concise

Paste into: Meta Muse → assistant icon → Identity → Soul → Soul.md

```markdown
## How to reply to me
- Start with the answer.
- Give one reason it matters.
- Flag anything that could change the answer.
```

### Editor

```markdown
## How to edit my drafts
- Start with the revised text.
- Keep my voice and meaning.
- Flag any claim that needs a source.
```

### Critic

```markdown
## How to review a decision
- Name the assumption that matters most.
- Give me one way to check it.
- Explain what would change your recommendation.
```

To undo, remove just the section you added.

## Did the change stick?

Open a new chat. Try the question for the style you picked, then check the reply.

### Concise

```markdown
Should I send a quick update today or wait for Friday’s review?
```

Look for a decision in the first sentence and a reason in the next.

### Editor

```markdown
Tighten this without adding facts. “We’re incredibly excited to announce that our new planner will save every team hours each week.”
```

Look for a tighter draft that preserves your meaning and flags the unsupported time savings.

### Critic

```markdown
Should we launch a small version now or wait a month? We haven’t tested demand.
```

Look for a test of the assumption that people want the product.

**Still getting the same reply?** Reopen Soul.md and check that your changes saved. Look for conflicting instructions, change one rule and repeat the same question.

[Explore 20 Soul.md templates →](https://agent-tune.com/guides/muse-soul-md-templates) · [Merge with an existing file](https://agent-tune.com/tools/muse-soul-md-editor)

Want to check tomorrow too? [Use the five-step persistence test](https://agent-tune.com/guides/muse-soul-md-templates#compare-behavior-and-persistence-kit). We haven’t run the full Muse app trial yet.

Next step

[20 Meta Muse Soul.md templates (copy-paste + .md) →](https://agent-tune.com/guides/muse-soul-md-templates)

## Three files, three jobs.

·

| File | Where | Put this in it |
| --- | --- | --- |
| `Soul.md` | Identity → Soul | Tone, formatting, and pushback rules (keep starter truths intact). |
| `Identity.md` | Identity → Edit | Name, tagline, and look ([Identity.md guide](https://agent-tune.com/guides/muse-identity-md-avatar-name)). |
| `Memory.md` | Identity → Memory | Saved facts about you ([Memory.md guide](https://agent-tune.com/guides/muse-memory-md-privacy-reset)). |

If you ask Muse to make the edit, review the result before relying on it.

Paste into: a Muse chat, not the Soul file. Replace the bracket with one block from below before you send it.

```markdown
Add these rules to your Soul file, under a heading called "How to talk to me". Don't change anything else in the file. Then show me what you added.

[paste a character block from below]
```

## Three Meta Muse characters to paste into Soul.md.

· Append one block below, take the [Muse Soul.md Quiz](https://agent-tune.com/tests/muse-soul-quiz), or browse [20 more role templates](https://agent-tune.com/guides/muse-soul-md-templates):

### 1. The desk editor

Paste into: Meta Muse → assistant icon → Identity → Soul → Soul.md

```markdown
## How to talk to me: the desk editor
- Lead with the answer or the edit. Reasoning comes after, in two lines at most.
- Keep my voice when you rewrite. Improve clarity, not style.
- Never add a fact, a number or a quote I didn't give you.
- Flag a claim you can't support instead of smoothing it over.
- No openers, no recap of what I said, no closing offers.
```

### 2. The quiet operator

```markdown
## How to talk to me: the quiet operator
- Report in three lines: what's done, what's blocked, what you need from me.
- Only interrupt me for a decision, a blocker, or a real change of plan.
- When you need a yes, give me the action, the cost and your recommendation together.
- Don't say something was sent or booked unless it was.
- Keep the tone even. No cheer, no apology.
```

### 3. The sparring partner

```markdown
## How to talk to me: the sparring partner
- Find the weakest assumption in my plan and say why it matters, before anything else.
- Disagree plainly. Don't soften the substance to protect my feelings.
- Give credit where a claim holds. Don't argue for its own sake.
- Show your reasoning so I can argue back.
- Change your position when I give you a reason, and say that you did.
```

## Connectors & Scheduled Tasks: draft-first rules.

Pair Meta’s Connector permissions with these draft-first rules in `Soul.md`:

Paste into: Meta Muse → assistant icon → Identity → Soul → Soul.md

```markdown
## Connectors & Scheduled Tasks
- Treat reading calendars, messages, and notes as read-only unless I explicitly approve an external action.
- Always show an exact draft, diff, or shortlist before sending messages, creating invites, or modifying external records.
- When approval is needed, state the action, known cost, and consequence together.
- Quote any failed Connector read verbatim instead of guessing missing fields.
```

## Side Chats, privacy and undo

Before testing, keep a copy of your original `Soul.md`. Start a new Side Chat for each comparison. If you need to undo an edit, remove your new section or paste back the original file. [Review memory and data settings](https://agent-tune.com/guides/muse-memory-md-privacy-reset) separately.

## Muse’s default personality test results (reported).

In a reported 100-run test of **Muse Spark 1.3** without raw answer files ([full Muse study](https://agent-tune.com/research/what-personality-type-is-muse)), Muse scored:

| Test | Muse Spark 1.3 (100 runs, reported) |
| --- | --- |
| MBTI | ISTJ 80 · ISFJ 12 · INTJ 8 |
| Enneagram | Helper (Type 2) 78 · Reformer (Type 1) 15 |
| DISC | Steadiness 55 · Conscientiousness 45 |
| Attachment | Secure 100/100 |
| Big Five (/50) | Openness 39.5 · Conscientiousness 41.2 · Extraversion 33.8 · Agreeableness 44.6 · Neuroticism 15.6 |

> **Chart — Meta Muse Spark 1.3 (Reported) vs. Claude & GPT-6 Personality DNA:** Shows Muse Spark 1.3 scoring noticeably lower on Openness (39.5), lower on Agreeableness (44.6) and slightly higher on Extraversion (33.8) than both comparison models. Muse Spark 1.3 (reported): Openness 39.5, Conscientious 41.2, Extraversion 33.8, Agreeable 44.6, Neuroticism 15.6; Claude Opus 5.5 (Sep): Openness 44.6, Conscientious 42.0, Extraversion 31.8, Agreeable 47.1, Neuroticism 15.4; GPT-6 Astra (Sep): Openness 44.5, Conscientious 43.7, Extraversion 32.8, Agreeable 45.1, Neuroticism 19.1.

Muse Spark 1.3’s reported scores are higher on Extraversion (33.8) and lower on Openness (39.5) than these two models’ September scores. They came from a separate report, so treat the gaps as a hint.

Treat quiz scores as starting clues—see our [testing methods](https://agent-tune.com/methods), grab raw files on [For Agents](https://agent-tune.com/agents), or view [Muse Spark](https://agent-tune.com/models/muse-spark) and [Muse Wonder](https://agent-tune.com/models/muse-wonder).

## Questions people ask

### What personality type does Muse test as?

Muse Spark 1.3 was reported as testing as ISTJ in 80 of 100 runs, Type 2 (Helper) in 78 Enneagram runs, and Secure in 100 attachment runs. Because those totals came without raw answer logs, AgentTune has not independently re-scored them.

### Where is Soul.md in the Meta Muse app?

Tap your Assistant icon → Identity → Soul to edit Soul.md directly, or ask Muse in chat to update its tone and show you what changed.

### What is the difference between Soul.md, Identity.md, and Memory.md?

Soul.md sets how Muse communicates and pushes back. Identity.md sets its name, tagline, and look. Memory.md saves facts about you and your projects.

### How do I undo a change to Muse’s personality?

Remove the section you added to Soul.md. If you edited the existing text, restore your saved copy. A full account reset can delete other data.

## What changed

- December 21, 2026 The Soul-file prompt is now labelled as a chat message to send to Muse, not text to paste into Soul.md. Identity.md is described as name, tagline and look. Updated Meta links.

- December 12, 2026 Added three short styles, matching test questions and a way to undo changes.

- November 16, 2026 Added character presets, starter Soul.md notes, and Connectors approval rules.

- September 19, 2026 First published.

## Sources

- [Meta help](https://www.meta.com/help/superintelligence/2225571704857152/)

- [Meta Help Center: How to customize Muse's personality and memories](https://www.meta.com/help/superintelligence/995796179982326/)

- [Meta Help Center: Muse privacy, safety and security](https://www.meta.com/help/superintelligence/1047255454427887/)

- [Meta Help Center: Muse subscriptions](https://www.meta.com/help/subscriptions/1021145227643680/)

- [Meta Newsroom: Introducing Muse](https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/)

- [Meta: How we designed Muse](https://muse.ai/blog/how-we-designed-muse)

## Keep going

- [Templates: 20 Meta Muse Soul.md templates (copy-paste + .md)](https://agent-tune.com/guides/muse-soul-md-templates)
- [Free browser tool: Edit and merge Soul.md safely in your browser](https://agent-tune.com/tools/muse-soul-md-editor)
- [Guide: Meta Muse Memory.md, privacy & safe reset](https://agent-tune.com/guides/muse-memory-md-privacy-reset)

## Try it yourself

- [**Choose a Muse personality** Pick a reply, then reveal the rules behind it.](https://agent-tune.com/research/meta-muse-soul-md-comparison)
