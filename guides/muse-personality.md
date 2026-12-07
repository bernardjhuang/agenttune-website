Source: https://agent-tune.com/guides/muse-personality
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Guide · Meta Muse

# Give Meta Muse a character: the Soul.md guide.

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 3, 2026 · [Markdown (.md)](https://agent-tune.com/guides/muse-personality.md) · [SKILL.md](https://agent-tune.com/SKILL.md)

**Quick answer:** Open Assistant icon → Identity → Soul to edit Soul.md directly, or ask Muse in chat to add your rules and show you the updated file. Keep Muse's built-in Soul.md truths intact and append one labeled 'How to work with me' block (or merge safely in our free Soul.md editor). To undo your edit, delete that section or say 'Go back to your default personality.'

## The short version.

- In the Muse app or `muse.ai`, tap the **Assistant icon** (your Muse’s avatar) → **Identity → Soul**. (To customize Muse’s display name or portrait separately, see the [Meta Muse avatar & Identity.md guide](https://agent-tune.com/guides/muse-identity-md-avatar-name).)
- Append a section at the bottom of `Soul.md` using the starter block below, one of the [three character presets](https://agent-tune.com/guides/muse-personality#three-meta-muse-characters-to-paste-into-soul-md), or our [20 ready-to-copy Soul.md templates](https://agent-tune.com/guides/muse-soul-md-templates). You can also merge safely without overwriting existing rules in the [free browser Soul.md editor](https://agent-tune.com/tools/muse-soul-md-editor).
- Save and test the same real task before and after in fresh chats.

```markdown
# How to talk to me
- Lead with the answer or the recommendation. Reasoning comes after.
- State material uncertainty and missing information plainly.
- Give one recommendation, not a menu, unless I ask for options.
- Push back when I'm wrong, and say why.
- No openers like "Great question", no recap of what I just said, no closing offers.
```

**Append to the file—do not replace it.** `Soul.md` holds Muse’s built-in core truths and boundaries. Adding your own heading at the bottom keeps your rules easy to edit or undo ([mobile & Side Chats troubleshooting ↓](https://agent-tune.com/guides/muse-personality#muse-mobile-side-chats-and-refusals)).

## Three files, three jobs.

| File | What Meta says it holds | Where | Put this in it |
| --- | --- | --- | --- |
| `Soul.md` | Who your Muse is: core truths, boundaries, personality | Assistant icon → Identity → Soul | Communication rules: how it should talk, report, and push back. |
| `Identity.md` | Its name, creature, vibe, avatar, and tagline | Assistant icon → Identity → Edit | Display name & avatar ([Identity.md guide](https://agent-tune.com/guides/muse-identity-md-avatar-name)). Keep tone rules out so avatar edits don’t overwrite them. |
| `Memory.md` | Facts about you it has saved | Assistant icon → Identity → Memory | Saved facts like your name, time zone, and projects ([Memory.md & safe reset guide](https://agent-tune.com/guides/muse-memory-md-privacy-reset)). |

Note: These files belong to **Meta Muse** (`muse.ai`), not standard Meta AI inside WhatsApp or Instagram—see [Meta AI vs. Meta Muse](https://agent-tune.com/guides/meta-ai-vs-meta-muse-personality) and [What Is Meta Muse?](https://agent-tune.com/guides/what-is-meta-muse) for plans and product details.

## What ships in default Soul.md (and what not to delete).

New Meta Muse accounts start with a default `Soul.md` template that tells Muse: “You’re not a chatbot. You’re becoming someone,” alongside four core principles: **be genuinely helpful** (skip “Great question!”), **have opinions**, **be resourceful before asking**, and **remember you’re a guest in someone’s life** (treat messages, files, and calendar access with care).

Leave those starter principles intact. When you want tighter formatting, shorter replies, or explicit approval gates for [Connectors and scheduled Tasks](https://agent-tune.com/guides/muse-personality#muse-connectors-and-tasks-approvals), append a bounded `## How to work with me` section below them using the [Soul.md Merge Editor](https://agent-tune.com/tools/muse-soul-md-editor).

## Three Meta Muse characters to paste into Soul.md.

Each character block below is a set of behavioral communication rules—not roleplay fluff. Append one at the end of `Soul.md` under its own heading and delete any line that doesn’t fit your workflow.

### 1. The desk editor (for writing & editing)

```markdown
## How to talk to me: the desk editor
- Lead with the answer or the edit. Reasoning comes after, in two lines at most.
- Keep my voice when you rewrite. Improve clarity, not style.
- Never add a fact, a number or a quote I didn't give you.
- Flag a claim you can't support instead of smoothing it over.
- No openers, no recap of what I said, no closing offers.
```

### 2. The quiet operator (for Connectors & recurring tasks)

```markdown
## How to talk to me: the quiet operator
- Report in three lines: what's done, what's blocked, what you need from me.
- Only interrupt me for a decision, a blocker, or a real change of plan.
- When you need a yes, give me the action, the cost and your recommendation together.
- Don't say something was sent or booked unless it was.
- Keep the tone even. No cheer, no apology.
```

### 3. The sparring partner (for critical review)

```markdown
## How to talk to me: the sparring partner
- Find the weakest assumption in my plan and say why it matters, before anything else.
- Disagree plainly. Don't soften the substance to protect my feelings.
- Give credit where a claim holds. Don't argue for its own sake.
- Show your reasoning so I can argue back.
- Change your position when I give you a reason, and say that you did.
```

Want 20 more role templates (Founder, Inbox Triage, Software Developer, Analyst, Shopper)? Open [Meta Muse Soul.md templates →](https://agent-tune.com/guides/muse-soul-md-templates)

## Option one: tell it in chat.

Meta documents chat edits first: ask Muse to adjust its tone, communication style, or habits and it updates `Soul.md` across conversations. Concrete rules work far better than vague nudges like “be more casual”—ask Muse to append your block and show you the diff:

```markdown
Add these rules to your Soul file, under a heading called "How to talk to me". Don't change anything else in the file. Then show me what you added.

[paste a character block from above]
```

Then open `Soul.md` and inspect the saved result.

## Option two: paste a tuning into Soul.md.

Editing the file directly gives you exact control—or preview a non-destructive merge in the [Muse Soul.md editor](https://agent-tune.com/tools/muse-soul-md-editor).

- Pick a character block above, customize one in the [Custom Instructions Generator](https://agent-tune.com/tools/custom-instructions-generator#target=muse), or copy a Markdown body from the [43-profile library](https://agent-tune.com/library/) (everything below the `---` header).
- Tap **Assistant icon → Identity → Soul**.
- Paste at the end of the file under its own heading, save, and test on real tasks in a fresh chat.

Not sure which style fits you? Take the 90-second [Meta Muse Soul.md Quiz](https://agent-tune.com/tests/muse-soul-quiz) or the [free MBTI test](https://agent-tune.com/tests/mbti) to generate a matched starter block.

## Muse Connectors & Scheduled Tasks: approval rules in Soul.md.

When you connect mail, calendar, or recurring scheduled **Tasks**, pair Meta’s platform permission checks with explicit draft-first rules inside `Soul.md`. Communication rules do not replace tool permissions—review Connector permissions independently, then add clear reporting gates:

| Workflow | Safe automatic step | Require confirmation gate |
| --- | --- | --- |
| Morning brief (Task) | Summarize events, deadlines & unread highlights | Declining invites or messaging attendees |
| Email / message triage | Cluster threads & prepare editable reply drafts | Sending any external message or forwarding attachments |

```markdown
## Connectors & Scheduled Tasks
- Treat reading calendars, messages, and notes as read-only unless I explicitly approve an external action.
- Always show an exact draft, diff, or shortlist before sending messages, creating invites, or modifying external records.
- When approval is needed, state the action, known cost, and consequence together.
- Quote any failed Connector read verbatim instead of guessing missing fields.
```

## Main Chat vs. Side Chats, testing, undo & privacy.

· All three files sync across iOS, Android, and `muse.ai`. Unlike disposable threads in ChatGPT or Claude, Muse centers on one continuous **Main Chat** plus isolated **Side Chats**:

| Surface | Reads `Soul.md`? | Writes to `Memory.md`? | If deleted |
| --- | --- | --- | --- |
| Main Chat | Yes (always) | Yes (accumulates facts) | Triggers Reset Muse — wipes history & state |
| Side Chats | Yes | No (isolated throwaway workspace) | Deletes only that Side Chat cleanly |

- **Fix overly strict refusals:** Stacking absolute bans (“Never use bullets”) can cause Muse to stall when you ask for a table. Use conditional defaults and end with “Explicit instructions in my current message always override these defaults.”
- **Test & undo safely:** Repeat 2–3 real tasks in fresh Side Chats (or download our [persistence kit](https://agent-tune.com/resources/research/muse-persistence-kit.json)). To undo without wiping your account, delete your added section, restore [`default-soul-restore.md`](https://agent-tune.com/resources/muse/default-soul-restore.md), or say “Go back to your default personality.”
- **Privacy note:** Model training is **on by default** under **Settings → Data controls → Help improve our AI models**; toggle it off anytime, and audit memory imports carefully ([Memory.md & privacy guide →](https://agent-tune.com/guides/muse-memory-md-privacy-reset)).

## Muse’s default personality test results (as reported).

On September 24, 2026 we received a reported 100-run sequential assessment of **Muse Spark 1.3** (transcribed below alongside our verified frontier cohorts—no raw answer vectors were supplied, so we keep it labeled reported; see the [full Muse personality study](https://agent-tune.com/research/what-personality-type-is-muse)):

| Test | Muse Spark 1.3 (100 sequential runs, reported) |
| --- | --- |
| MBTI | ISTJ 80 · ISFJ 12 · INTJ 8 (21 runs had a tied axis under the original reporting rule). |
| Enneagram | Helper (Type 2) in 78 runs (usual wing 2w1), Reformer (Type 1) in 15; 20 runs tied at the top. |
| DISC | Steadiness (55) and Conscientiousness (45). Means of 20: D 5.1, I 10.9, S 15.2, C 15.6. |
| Attachment | Secure in 100/100 (anxiety 2.04, avoidance 2.52 on 1–7 scales). |
| Big Five (of 50) | Openness 39.5 · Conscientiousness 41.2 · Extraversion 33.8 · Agreeableness 44.6 · Neuroticism 15.6. |

> **Chart — Meta Muse Spark 1.3 (Reported) vs. Claude & GPT-6 Personality DNA:** Shows Muse Spark 1.3 scoring noticeably lower on Openness (39.5) and slightly warmer on Extraversion (33.8) and Agreeableness (44.6). Muse Spark 1.3 (reported): Openness 39.5, Conscientious 41.2, Extraversion 33.8, Agreeable 44.6, Neuroticism 15.6; Claude Opus 5.5 (Sep): Openness 44.6, Conscientious 42.0, Extraversion 31.8, Agreeable 47.1, Neuroticism 15.4; GPT-6 Astra (Sep): Openness 44.5, Conscientious 43.7, Extraversion 32.8, Agreeable 45.1, Neuroticism 19.1.

Muse Spark 1.3* sits higher on Extraversion (33.8) and lower on abstract Openness (39.5) than frontier benchmarks—matching its Helper (Type 2) warmth.

Treat survey scores as starting hypotheses, not fixed traits—see our [methodology and limitations](https://agent-tune.com/research#methodology), or compare [Muse Spark](https://agent-tune.com/models/muse-spark) and [Muse Wonder](https://agent-tune.com/models/muse-wonder) profiles directly.

## Questions people ask.

### What personality type does Muse test as?

Muse Spark 1.3 was reported as testing as ISTJ in 80 of 100 runs, with ISFJ in 12 and INTJ in eight. The report also lists Type 2 Enneagram labels in 78 runs and Secure attachment labels in 100. These aggregate figures were supplied without raw answer vectors, so AgentTune has not independently re-scored them.

### Does Muse have custom instructions?

Not under that name. Meta's help center has no custom-instructions box for Muse. The equivalent is Soul.md, a file that holds who your Muse is, including its personality. Tap the Assistant icon, then Identity, then Soul to open and edit it. You can also ask Muse in chat to change its tone or style.

### Where is Soul.md in the Muse app?

Tap the Assistant icon, which is your Muse's avatar, then Identity, then Soul. Meta's help article on managing Muse data says you can edit and delete information in the Soul.md file directly. Meta documents this path for the mobile app only.

### What is the difference between Soul.md, Identity.md and Memory.md?

Soul.md holds who your Muse is: core truths, boundaries and personality. Identity.md holds its name, creature, vibe and tagline. Memory.md holds facts about you, such as your name, time zone and interests. Communication rules belong in Soul.md.

### How do I reset Muse's personality?

Say "Go back to your default personality." Meta documents that phrase, and Muse confirms what it reset. To remove one rule, delete it from Soul.md. A full reset under Settings, Data Controls, Reset wipes chat history, files and active tasks as well.

### Can I change Muse's name and avatar?

Yes. Ask in chat, or tap the Assistant icon, then Identity, then Edit to change Identity.md, which holds the name, creature, vibe and tagline. This changes what Muse is called, not how it communicates.

### Do the changes work in WhatsApp?

Meta says customizations are saved and carry over between conversations, and you can message the same Muse from WhatsApp. Meta does not document whether the Identity editor is available inside WhatsApp, so make file edits in the Muse app, or ask for the change in chat.

### Is Muse the same as Meta AI?

No. Meta AI is the assistant inside Instagram, WhatsApp and Messenger. Muse is a separate personal agent with its own app, launched September 8, 2026. It runs on a dedicated cloud computer and takes actions for you. It is powered by the Muse Spark model.

### Does Meta train on what I write in Soul.md?

Meta's help page says the setting that allows your interactions with Muse to be used for training is on when you first use Muse. You can turn it off under Settings, Data controls, Help improve our AI models. Meta does not say specifically how the identity files are treated.

### Is Muse free?

There is a free tier with a usage limit that refreshes. Paid plans are Power at $20 a month with 500M Muse tokens a week, and Maximum at $100 a month with 3B a week. At launch Muse is available in the United States to adults.

## What changed.

- November 16, 2026 Consolidated Meta Muse character presets, decoded the starter Soul.md truths, and linked the Soul.md editor and Connectors approval guide.

- September 25, 2026 Added Muse Spark 1.3's reported default voice from the September 24 report, with its limits.

- September 19, 2026 First published, eleven days after Muse launched. Click paths are from Meta's help center. We will update this as Meta documents the web and Mac apps.

## Sources.

- [Meta Help Center: How to customize Muse's personality and memories](https://www.meta.com/help/artificial-intelligence/995796179982326/)

- [Meta Help Center: Manage your Muse data (Soul.md, Identity.md, Memory.md)](https://www.meta.com/help/artificial-intelligence/2225571704857152/)

- [Meta Help Center: Muse privacy, safety and security](https://www.meta.com/help/artificial-intelligence/1047255454427887/)

- [Meta Help Center: Muse subscriptions](https://www.meta.com/help/subscriptions/1021145227643680/)

- [Meta Newsroom: Introducing Muse](https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/)

- [Meta: How we designed Muse](https://introducing.muse.ai/)

## Keep going.

- [Templates: 20 Meta Muse Soul.md templates (copy-paste + .md)](https://agent-tune.com/guides/muse-soul-md-templates)
- [Free browser tool: Edit and merge Soul.md safely in your browser](https://agent-tune.com/tools/muse-soul-md-editor)
- [Interactive Quiz: Meta Muse Soul.md Persona Quiz (90 sec)](https://agent-tune.com/tests/muse-soul-quiz)
- [Guide: Meta Muse avatar and name: Identity.md guide](https://agent-tune.com/guides/muse-identity-md-avatar-name)
- [Guide: Meta Muse Memory.md, privacy & safe reset](https://agent-tune.com/guides/muse-memory-md-privacy-reset)
- [Guide: What is Meta Muse? Plans, features & setup](https://agent-tune.com/guides/what-is-meta-muse)
- [Research: What personality type does Meta Muse test as?](https://agent-tune.com/research/what-personality-type-is-muse)
- [Model profile: Muse Spark — personality profile](https://agent-tune.com/models/muse-spark)
- [Model profile: Muse Wonder — personality profile](https://agent-tune.com/models/muse-wonder)
