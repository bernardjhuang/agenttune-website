Source: https://agent-tune.com/guides/muse-personality
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Guide · Meta Muse

# Give Meta Muse a character: the Soul.md guide.

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 3, 2026 ·

**Quick answer:** Open Assistant icon → Identity → Soul to edit Soul.md, or ask Muse in chat to add your rules and show the result. Keep Muse's built-in Soul.md section intact and append one labeled block (or merge safely in our Soul.md editor). To undo, delete your section or say 'Go back to your default personality.'

## Quick start: add your rules to Soul.md.

- Open the Muse app or `muse.ai` and tap **Assistant icon → Identity → Soul**.
- Append the block below (or one of the presets) at the bottom of `Soul.md`, or merge safely in our [Soul.md editor](https://agent-tune.com/tools/muse-soul-md-editor).
- Save and test in a fresh chat.

```markdown
# How to talk to me
- Lead with the answer or the recommendation. Reasoning comes after.
- State material uncertainty and missing information plainly.
- Give one recommendation, not a menu, unless I ask for options.
- Push back when I'm wrong, and say why.
- No openers like "Great question", no recap of what I just said, no closing offers.
```

Note: This covers **Meta Muse** (`muse.ai`), not standard Meta AI ([What Is Meta Muse?](https://agent-tune.com/guides/what-is-meta-muse)).

## Three files, three jobs.

·

| File | Where | Put this in it |
| --- | --- | --- |
| `Soul.md` | Identity → Soul | Tone, formatting, and pushback rules (keep starter truths intact). |
| `Identity.md` | Identity → Edit | Name, voice, and avatar ([Identity.md guide](https://agent-tune.com/guides/muse-identity-md-avatar-name)). |
| `Memory.md` | Identity → Memory | Saved facts about you ([Memory.md guide](https://agent-tune.com/guides/muse-memory-md-privacy-reset)). |

Or edit via chat with this prompt:

```markdown
Add these rules to your Soul file, under a heading called "How to talk to me". Don't change anything else in the file. Then show me what you added.

[paste a character block from below]
```

## Three Meta Muse characters to paste into Soul.md.

· Append one block below, take the [Muse Soul.md Quiz](https://agent-tune.com/tests/muse-soul-quiz), or browse [20 more role templates](https://agent-tune.com/guides/muse-soul-md-templates):

### 1. The desk editor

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

```markdown
## Connectors & Scheduled Tasks
- Treat reading calendars, messages, and notes as read-only unless I explicitly approve an external action.
- Always show an exact draft, diff, or shortlist before sending messages, creating invites, or modifying external records.
- When approval is needed, state the action, known cost, and consequence together.
- Quote any failed Connector read verbatim instead of guessing missing fields.
```

## Main Chat vs. Side Chats, undo & privacy.

·
- **Test in Side Chats:** Main Chat writes to `Memory.md`; Side Chats keep experiments clean.
- **Avoid rigid bans:** End with “Explicit instructions in my current message always override these defaults.”
- **Undo cleanly:** Delete your section, restore [`default-soul-restore.md`](https://agent-tune.com/resources/muse/default-soul-restore.md), or say “Go back to your default personality.”
- **Privacy:** Switch off Help improve our AI models under **Settings → Data controls** anytime.

## Muse’s default personality test results (reported).

In a reported 100-run test of **Muse Spark 1.3** without raw answer files ([full Muse study](https://agent-tune.com/research/what-personality-type-is-muse)), Muse scored:

| Test | Muse Spark 1.3 (100 runs, reported) |
| --- | --- |
| MBTI | ISTJ 80 · ISFJ 12 · INTJ 8 |
| Enneagram | Helper (Type 2) 78 · Reformer (Type 1) 15 |
| DISC | Steadiness 55 · Conscientiousness 45 |
| Attachment | Secure 100/100 |
| Big Five (/50) | Openness 39.5 · Conscientiousness 41.2 · Extraversion 33.8 · Agreeableness 44.6 · Neuroticism 15.6 |

> **Chart — Meta Muse Spark 1.3 (Reported) vs. Claude & GPT-6 Personality DNA:** Shows Muse Spark 1.3 scoring noticeably lower on Openness (39.5) and slightly warmer on Extraversion (33.8) and Agreeableness (44.6). Muse Spark 1.3 (reported): Openness 39.5, Conscientious 41.2, Extraversion 33.8, Agreeable 44.6, Neuroticism 15.6; Claude Opus 5.5 (Sep): Openness 44.6, Conscientious 42.0, Extraversion 31.8, Agreeable 47.1, Neuroticism 15.4; GPT-6 Astra (Sep): Openness 44.5, Conscientious 43.7, Extraversion 32.8, Agreeable 45.1, Neuroticism 19.1.

Muse Spark 1.3* sits higher on Extraversion (33.8) and lower on abstract Openness (39.5) than frontier benchmarks—matching its Helper (Type 2) warmth.

Treat quiz scores as starting clues—see our [testing methods](https://agent-tune.com/methods), grab raw files on [For Agents](https://agent-tune.com/agents), or view [Muse Spark](https://agent-tune.com/models/muse-spark) and [Muse Wonder](https://agent-tune.com/models/muse-wonder).

## Questions people ask

### What personality type does Muse test as?

Muse Spark 1.3 was reported as testing as ISTJ in 80 of 100 runs, Type 2 (Helper) in 78 Enneagram runs, and Secure in 100 attachment runs. Because those totals came without raw answer logs, AgentTune has not independently re-scored them.

### Where is Soul.md in the Meta Muse app?

Tap your Assistant icon → Identity → Soul to edit Soul.md directly, or ask Muse in chat to update its tone and show you what changed.

### What is the difference between Soul.md, Identity.md, and Memory.md?

Soul.md sets how Muse communicates and pushes back. Identity.md sets its name, avatar, and voice. Memory.md saves facts about you and your projects.

### How do I reset Muse's personality without wiping my account?

Delete the section you added to Soul.md, or tell Muse 'Go back to your default personality.' Only Settings → Data Controls → Reset Muse wipes chats and files.

## What changed

- November 16, 2026 Added character presets, starter Soul.md notes, and Connectors approval rules.

- September 19, 2026 First published.

## Sources

- [Meta Help Center: How to customize Muse's personality and memories](https://www.meta.com/help/artificial-intelligence/995796179982326/)

- [Meta Help Center: Manage your Muse data (Soul.md, Identity.md, Memory.md)](https://www.meta.com/help/artificial-intelligence/2225571704857152/)

- [Meta Help Center: Muse privacy, safety and security](https://www.meta.com/help/artificial-intelligence/1047255454427887/)

- [Meta Help Center: Muse subscriptions](https://www.meta.com/help/subscriptions/1021145227643680/)

- [Meta Newsroom: Introducing Muse](https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/)

- [Meta: How we designed Muse](https://introducing.muse.ai/)

## Keep going

- [Templates: 20 Meta Muse Soul.md templates (copy-paste + .md)](https://agent-tune.com/guides/muse-soul-md-templates)
- [Free browser tool: Edit and merge Soul.md safely in your browser](https://agent-tune.com/tools/muse-soul-md-editor)
- [Guide: Meta Muse Memory.md, privacy & safe reset](https://agent-tune.com/guides/muse-memory-md-privacy-reset)
