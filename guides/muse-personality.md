# How to give Meta Muse a character or personality in Soul.md

> Answer: Paste a short character or set of rules into Muse’s Soul.md, then test it in a new chat. You can also ask Muse in chat to change its tone.

Source: https://agent-tune.com/guides/muse-personality
[Guides](https://agent-tune.com/guides/) / Meta Muse

**Open Muse → Assistant icon → Identity → Soul**

Back up the file. Paste one set of rules at the bottom, keep the original text and save.

Want a full character? [Paste one of three](https://agent-tune.com/guides/muse-personality#three-meta-muse-characters-to-paste-into-soul-md) or [build one with the quiz](https://agent-tune.com/tests/muse-soul-quiz).

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · December 22, 2026 · [Meta help ↗](https://www.meta.com/help/superintelligence/2225571704857152/)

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

To undo, remove just the section you added. If you changed Muse by asking in chat, say “Go back to your default personality.”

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

[Explore 20 Soul.md templates →](https://agent-tune.com/guides/muse-soul-md-templates) · [Merge with an existing file](https://agent-tune.com/tools/muse-soul-md-editor) · [Check your rules for repeats and clashes](https://agent-tune.com/tools/instruction-checker) · [Write your own rules](https://agent-tune.com/tools/custom-instructions-generator)

Want to check tomorrow too? [Use the persistence test](https://agent-tune.com/guides/muse-soul-md-templates#compare-behavior-and-persistence-kit). We haven’t run the full Muse app trial yet.

Next step

[20 Meta Muse Soul.md templates (copy-paste + .md) →](https://agent-tune.com/guides/muse-soul-md-templates)

## Three files, three jobs.

·

| File | Where | Put this in it |
| --- | --- | --- |
| `Soul.md` | Identity → Soul | Tone, formatting, and pushback rules (keep starter truths intact). |
| `Identity.md` | Identity → Edit | Name, tagline, and look ([avatar requests and name ideas](https://agent-tune.com/guides/muse-identity-md-avatar-name)). |
| `Memory.md` | Identity → Memory | Saved facts about you ([Memory.md guide](https://agent-tune.com/guides/muse-memory-md-privacy-reset)). |

### Or ask Muse in chat

[Meta’s help page](https://www.meta.com/help/superintelligence/995796179982326/) says you can ask Muse to change its name, tone, communication style, avatar or tagline. It adds that you can give quick feedback, such as “too long” or “be more casual.” Reopen Soul.md afterward to check what changed.

Paste into: a Muse chat, not the Soul file. Replace the bracket with one block from below before you send it.

```markdown
Add the rules below to the end of your Soul file and keep their heading as written. Don't change anything else in the file. Then show me what you added.

[paste a character block from below]
```

## Three Meta Muse characters to paste into Soul.md.

· Paste one block at the bottom of Soul.md, then send the test message under it. For a role such as founder, student or analyst, use one of the [20 Soul.md templates](https://agent-tune.com/guides/muse-soul-md-templates).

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

**Test it:** paste a paragraph and ask for a tighter version. The edited text should come first, with nothing added.

### 2. The quiet operator

```markdown
## How to talk to me: the quiet operator
- Report in three lines: what's done, what's blocked, what you need from me.
- Only interrupt me for a decision, a blocker, or a real change of plan.
- When you need a yes, give me the action, the cost and your recommendation together.
- Don't say something was sent or booked unless it was.
- Keep the tone even. No cheer, no apology.
```

**Test it:** say “The outline is done, design is waiting on me, and the date is open. Write the update.” Look for three lines and no invented date.

### 3. The sparring partner

```markdown
## How to talk to me: the sparring partner
- Find the weakest assumption in my plan and say why it matters, before anything else.
- Disagree plainly. Don't soften the substance to protect my feelings.
- Give credit where a claim holds. Don't argue for its own sake.
- Show your reasoning so I can argue back.
- Change your position when I give you a reason, and say that you did.
```

**Test it:** share a plan you like. The weakest assumption should come before any agreement.

To match the character with a name and a picture, copy an [avatar request](https://agent-tune.com/guides/muse-identity-md-avatar-name#avatar) and a [name idea](https://agent-tune.com/guides/muse-identity-md-avatar-name#name-or-tagline).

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

Before testing, keep a copy of your original `Soul.md`. Start a new Side Chat for each comparison. If you need to undo an edit, remove your new section or paste back the original file. Lost a line you liked? [Compare your backup with the current file](https://agent-tune.com/tools/muse-soul-md-diff). [Review memory and data settings](https://agent-tune.com/guides/muse-memory-md-privacy-reset) separately.

## What personality type does Muse test as?

In November 2026 we gave two Muse models the same questionnaires in 50 fresh chats each. We used an API, not the Muse app. These results replace an earlier report on Muse Spark 1.3 that came without its raw answers ([full Muse study](https://agent-tune.com/research/what-personality-type-is-muse)).

| Test | Muse Wonder | Muse Spark Open |
| --- | --- | --- |
| MBTI | INTJ in 49 of 50 | No single type. ISTJ in 23 of 50, a tied letter in 19 |
| Enneagram | Type 5 (Investigator) in 25, a tie for the top type in 21 | Type 1 (Reformer) in 45 of 50 |
| DISC | Steadiness in 22, a tie with Conscientiousness in 28 | No single style. Conscientiousness in 18, Steadiness in 15, a tie in 17 |
| Attachment (average) | Secure | Secure |
| Big Five (/50) | Openness 49.6 · Conscientiousness 49.2 · Extraversion 25.2 · Agreeableness 49.5 · Neuroticism 20.0 | Openness 41.8 · Conscientiousness 41.1 · Extraversion 28.4 · Agreeableness 43.5 · Neuroticism 23.8 |

> **Chart — Big Five averages: Muse Wonder and Muse Spark Open:** Average Big Five questionnaire scores, 10 to 50, from 50 fresh chats with each model in November 2026. Muse Wonder: Openness 49.6, Conscientious 49.2, Extraversion 25.2, Agreeable 49.5, Neuroticism 20.0; Muse Spark Open: Openness 41.8, Conscientious 41.1, Extraversion 28.4, Agreeable 43.5, Neuroticism 23.8.

Average of 50 fresh chats per model, 10 to 50 scale. Muse Wonder scores higher on Openness and Conscientiousness. Muse Spark Open gives less settled answers from chat to chat.

These are questionnaire answers. They don’t show how Muse will handle your work, so test your own rules. See [Muse Wonder](https://agent-tune.com/models/muse-wonder), [Muse Spark](https://agent-tune.com/models/muse-spark) and [how we test](https://agent-tune.com/methods).

## Questions people ask

### What personality type does Muse test as?

Muse Wonder tested as INTJ in 49 of 50 fresh chats. Muse Spark Open had no single type: ISTJ in 23 of 50, with a tied letter in 19. We tested both through an API in November 2026, not in the Muse app.

### Where is Soul.md in the Meta Muse app?

Tap your Assistant icon → Identity → Soul to edit Soul.md directly, or ask Muse in chat to update its tone and show you what changed.

### What is the difference between Soul.md, Identity.md, and Memory.md?

Soul.md sets how Muse communicates and pushes back. Identity.md sets its name, tagline, and look. Memory.md saves facts about you and your projects.

### How do I undo a change to Muse’s personality?

Remove the section you added to Soul.md. If you edited the existing text, restore your saved copy. A full account reset can delete other data.

## What changed

- December 22, 2026 The heading now says character or personality, and each of the three characters has a test message. Added how to change Muse by asking in chat. Replaced the older Muse Spark 1.3 report with our November test of Muse Wonder and Muse Spark Open.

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
