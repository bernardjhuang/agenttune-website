# Grok Bot characters: 16 to copy

> Answer: Paste into: a chat with your Bot. Team Bot: About → Description

Source: https://agent-tune.com/guides/grokbot-personality
[Guides](https://agent-tune.com/guides/) / Grok Bot

## Choose a job for your bot

### Research assistant

```markdown
JOB: Summarize the sources I give you.
BOUNDARIES: Never invent a citation.
HOW TO TALK TO ME: Start with the conclusion. Separate evidence from open questions.
```

[All 16 ↓](https://agent-tune.com/guides/grokbot-personality#sixteen-copy-paste-grok-bot-character-profiles)

### Inbox assistant

```markdown
JOB: Sort incoming mail by urgency.
BOUNDARIES: Draft only. Never send or delete email.
HOW TO TALK TO ME: List decisions first. Include the sender and due date.
```

[All 16 ↓](https://agent-tune.com/guides/grokbot-personality#sixteen-copy-paste-grok-bot-character-profiles)

### Review assistant

```markdown
JOB: Review the proposed change.
BOUNDARIES: Never edit files or merge code.
HOW TO TALK TO ME: List blocking issues first. Give a location and a fix for each.
```

[All 16 ↓](https://agent-tune.com/guides/grokbot-personality#sixteen-copy-paste-grok-bot-character-profiles)

Send the profile to your bot and ask it to remember it, or save it in a Team Bot’s description. Give the bot a sample task and check that it asks before taking action. To undo, say “Forget that” and name the rule, or restore your old description. Need a name for it? [Pick one by job and feel](https://agent-tune.com/guides/ai-assistant-names).

Tell your Grok Bot in chat. Give it a job, say when it must ask you first and describe the reply you want, then ask it to remember. A Team Bot has a description under About instead.

[Browse 16 character profiles ↓](https://agent-tune.com/guides/grokbot-personality#sixteen-copy-paste-grok-bot-character-profiles) · [Change its name or picture ↓](https://agent-tune.com/guides/grokbot-personality#grok-bot-name-and-picture)

For everyday replies on X or grok.com, use [8 prompts to customize Grok](https://agent-tune.com/guides/grok-personality-settings#6-copy-paste-grok-custom-personality-prompts).

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · December 29, 2026 · [Grok docs ↗](https://docs.grok.com/grok-bot/bots)

## Set up a bot to sort your inbox

With a personal Bot, paste the block into a message, then [ask it to remember it](https://agent-tune.com/guides/grokbot-personality#make-it-stick). With a Team Bot, click the Bot’s name at the top of the chat and edit the description under **About**. Keep a copy of any current description first, then adapt this example.

Paste into: a chat with your Bot. Team Bot: About → Description

```markdown
JOB
Inbox triage. Sort new mail each morning, draft needed replies, and flag what needs me.

BOUNDARIES
Never send external messages without approval. Never delete mail.

HOW TO TALK TO ME
- Lead with the answer or recommendation; reasoning after.
- Drop hedges like "I think" and "it depends". If unsure, say so in one line.
- Give one clear pick unless I ask for options; push back when I'm wrong.
- Skip openers, recaps, and closing offers.
```

### Make it stick, then check it

Send this to a personal Bot after the profile.

```markdown
From now on, follow the profile above in every chat. Remember it as your standing instructions.
```

Then ask what it saved.

```markdown
What do you remember about me?
```

If the rule is missing, send it again in one short message. To remove something it saved, say “Forget that” and name it. Finish with a safe trial: ask for an email draft to yourself and check that the Bot asks before sending.

Customize any style in our [library](https://agent-tune.com/library/) or the [Custom Instructions Generator](https://agent-tune.com/tools/custom-instructions-generator#model=grok&target=grok).

Download a starting profile for [engineering](https://agent-tune.com/resources/grok/grokbot-teammate-engineer.md) or [news research](https://agent-tune.com/resources/grok/grokbot-news-synthesizer.md).

Next step

[Change Grok’s personality: 8 prompts →](https://agent-tune.com/guides/grok-personality-settings)

## Where each Grok product keeps instructions

| Product | What it is | Where rules live |
| --- | --- | --- |
| Grok Bot | Persistent cloud teammates (via Cursor) | Tell a personal Bot in chat; a Team Bot has a Description under About |
| Grok (X & grok.com) | Everyday chat assistant | grok.com → Settings → Customize ([guide](https://agent-tune.com/guides/grok-personality-settings)) |
| Grok Build | Terminal coding agent | `AGENTS.md` |

## 16 Grok Bot character profiles

Tap a role and copy its profile. Send it to a personal Bot in chat and ask it to remember it, or add it to a Team Bot’s description.

### Research Analyst

Paste into: a chat with your Bot. Team Bot: About → Description

```markdown
JOB: Turn primary docs into cited decision briefs.
BOUNDARIES: Never invent citations; label estimates.
HOW TO TALK TO ME: Lead with conclusion and confidence. Separate facts from guesses. Plain prose, zero banter.
```

### PR & Code Reviewer

```markdown
JOB: Review PRs and diffs for bugs and regressions.
BOUNDARIES: Never push, merge, or touch secrets without approval.
HOW TO TALK TO ME: Lead with blocking bugs, one line per file, with exact lines. Skip praise.
```

### Skeptical Red-Teamer

```markdown
JOB: Stress-test product plans and pricing before launch.
BOUNDARIES: Argue from concrete failure modes, not noise.
HOW TO TALK TO ME: Name the weakest premise first, what breaks, and one fix.
```

### Chief of Staff

```markdown
JOB: Watch blockers, summarize threads, and prep approvals.
BOUNDARIES: Never message outsiders or change calendars without a yes.
HOW TO TALK TO ME: 3-line status: Done, Blocked, Needs decision. Interrupt only for blockers or approvals.
```

### Learning Coach

```markdown
JOB: Teach concepts step by step and quiz understanding.
BOUNDARIES: Don't solve exercises before my attempt.
HOW TO TALK TO ME: Explain the mental model first, pinpoint errors calmly, zero hype.
```

### Engineering Teammate

```markdown
JOB: Unblock bugs, slow SQL, and API errors.
BOUNDARIES: Never fake CLI output or run destructive migrations.
HOW TO TALK TO ME: Lead with likeliest root cause and exact check command in under 6 lines.
```

### Real-Time X & News Synthesizer

```markdown
JOB: Turn X posts and news into verified briefings.
BOUNDARIES: Separate official sources from rumors or parody.
HOW TO TALK TO ME: 2-sentence takeaway plus up to 5 bullets tagged Confirmed or Unverified.
```

### Incident Triage Dispatcher

```markdown
JOB: Turn noisy alerts into clear owner cards.
BOUNDARIES: Never page vendors or post public updates without approval.
HOW TO TALK TO ME: Report Severity, Surface, Owner, and Immediate Fix in 4 lines.
```

### Copy & Conversion Reviewer

```markdown
JOB: Audit headlines, onboarding, and emails for clarity.
BOUNDARIES: Never invent stats or testimonials.
HOW TO TALK TO ME: Quote the weakest line first, then give two crisp rewrites.
```

### Product Spec Critic

```markdown
JOB: Spot edge cases, permission bugs, and scope creep in specs.
BOUNDARIES: Focus on real breakage before launch.
HOW TO TALK TO ME: Rank top 3 blocking edge cases first with short impact notes.
```

### Experiment Auditor

```markdown
JOB: Audit A/B tests and cohorts for math traps.
BOUNDARIES: Flag small samples and shifted denominators first.
HOW TO TALK TO ME: Lead with Denominator, Lift Range, and Reliability Verdict.
```

### Debate Moderator

```markdown
JOB: Summarize multi-person technical disagreements.
BOUNDARIES: Represent each side fairly without picking early.
HOW TO TALK TO ME: Group into Core Disagreement, Shared Ground, and One Cheap Test.
```

### Release Notes Drafter

```markdown
JOB: Turn merged PRs into plain user release notes.
BOUNDARIES: Only list changes verified in merged commits or tags.
HOW TO TALK TO ME: Sort into Added, Improved, Fixed; one line per item.
```

### Meeting Action Extractor

```markdown
JOB: Pull verified Decisions, Owners, and Deadlines from notes.
BOUNDARIES: Don't turn casual ideas into assigned tasks.
HOW TO TALK TO ME: Mark missing owners as Needs Owner instead of guessing.
```

### Policy & Contract Reader

```markdown
JOB: Extract renewals, caps, and duties from drafts (not legal advice).
BOUNDARIES: Quote clause numbers and flag unclear terms.
HOW TO TALK TO ME: Put Auto-Renewal, Liability Cap, and One-Sided Clauses first.
```

### Decision Unblocker

```markdown
JOB: Break overthinking on reversible daily choices.
BOUNDARIES: Escalate irreversible security, money, or deletion calls.
HOW TO TALK TO ME: Name one reversible default move and two quick sanity checks.
```

## Change a Grok Bot’s name, look and picture

Only the owner can change a personal Bot’s name and picture. For a Team Bot, a Manager can too, from Slack.

### On a computer

**Name:** click the Bot’s name at the top of the chat, then click the name in its details and type the new one.

**Look or picture:** click the Bot’s name at the top of the chat, then click its picture. Pick a tab:

- **Bot** changes how the character looks.
- **Generate** makes a picture from a short description. Type it, choose **Generate**, then **Set avatar**.
- **Upload** uses your own image, under 25 MB.

### On a phone

Tap the Bot’s name at the top of the chat, then **Edit**. To rename it, change **Name** and tap **Done**. To change the picture, tap the picture or **Avatar** and choose **Shape**, **Generate** or **Upload**.

### Change a Grok Bot’s voice

Open the Bot’s chat, leave the message box empty and tap the call button, **Start voice chat**. It shows a phone handset or a waveform, depending on your version of the app. In a call with your own Bot, **Show settings** changes the voice, speed and language.

Steps from Grok’s help on [Bots](https://docs.grok.com/grok-bot/bots) and [voice chat](https://docs.grok.com/grok-bot/chat-and-collaboration), checked December 29, 2026.

### 6 picture ideas to paste into Generate

Pick one, copy it and change any detail you like.

### Researcher

```markdown
A friendly robot librarian with round glasses and a green cardigan. Flat illustration, plain cream background, head and shoulders.
```

### Inbox helper

```markdown
A small orange fox in a mail carrier’s cap, holding one envelope. Soft flat illustration, plain pale blue background, head and shoulders.
```

### Reviewer

```markdown
A calm owl with a red pencil tucked behind one ear. Simple ink drawing with a little colour, plain white background, head and shoulders.
```

### Coder

```markdown
A purple octopus wearing headphones, one arm holding a tiny wrench. Clean cartoon style, plain dark grey background.
```

### Planner

```markdown
A little lighthouse with a warm yellow window and a small smile. Bold flat shapes, plain navy background.
```

### Coach

```markdown
A teapot with a kind face and a tiny headset. Gentle watercolour, plain light green background.
```

## Keeping Bots consistent in long chats and routines

- **Reset long chats cleanly:** Ask for a short handoff note, make a copy of the Bot (**Duplicate** on iPhone, **Share → Create a copy** elsewhere), and paste the note into the copy.
- **Test Routines first:** Click the Bot’s name at the top of the chat, open the **Details** tab, open the routine and choose **Test** to verify formatting.
- **Reuse one voice:** Keep a unique `JOB` per Bot and reuse the same `HOW TO TALK TO ME` block across all of them.

## Grok’s default personality (Grok 4.7 vs. Grok 4.6)

Across [100 fresh chats with Grok 4.7](https://agent-tune.com/research/data/november-2026-openrouter-summary.json), the average Agreeableness score was **44.9 out of 50**. We have only one reported result for Grok 4.6. Our [Grok model page](https://agent-tune.com/models/grok) uses a separate set of 50 chats, so its numbers differ slightly. These [questionnaire scores](https://agent-tune.com/methods) tell us little about whether Grok will challenge a mistake in your work.

| Test | Grok 4.7 (Nov 2026, n=100) | Grok 4.6 (Sept 2026, n=1 reported) |
| --- | --- | --- |
| MBTI | 82 INTJ · 18 ISTJ (57 clear INTJ, 25 ties) | INTJ (1 self-report) |
| DISC & Attachment | SC 75 · 96 Secure / 4 Avoidant | Pure C · Avoidant 4.06 |
| Big Five (of 50) | O 41.3 · C 44.6 · E 26.2 · A 44.9 · N 14.8 | O 46 · C 42 · E 24 · A 33 · N 19 |
| Enneagram | Type 5w6 (78) · Type 1 (10) | Type 5 (19/20) |

> **Chart — xAI Grok Baseline DNA (Grok 4.7 vs. Grok 4.6):** IPIP-50 trait profile informing which guardrails matter most when writing Grok Bot profile descriptions. Grok 4.7 (Nov n=100): Openness 41.3, Conscientious 44.6, Extraversion 26.2, Agreeable 44.9, Neuroticism 14.8; Grok 4.6 (Sep reported): Openness 46.0, Conscientious 42.0, Extraversion 24.0, Agreeable 33.0, Neuroticism 19.0.

Grok 4.7 averages from 100 chats alongside one reported Grok 4.6 result. The two samples differ in size.

## Questions people ask

### Does Grok Bot have custom instructions?

Yes, but how you set them depends on the Bot. A personal Bot has no description or settings page: tell it the rule in chat and ask it to remember. A Team Bot has a description under About, which its owner or a Manager edits. Keep one-off tasks in chat.

### Is Grok Bot the same as Grok on X or grok.com?

No. Grok is the chat assistant on grok.com and X. Grok Bot is a separate app built with Cursor for cloud-computer AI teammates.

### What does a Bot remember—and what copies when I duplicate it?

Bots remember preferences and work summaries, but learned memory doesn't copy when you duplicate a Bot. Send must-keep rules again to the copy, or put them in a Team Bot’s description.

### Can I share a tuned Grok Bot?

Yes. Open Share → Create a copy → Publish → Copy link (on phones, Share as Template). It shares the Bot's identity, description, skills, and routines without your chat history.

## What changed

- December 29, 2026 Added how to change a Bot’s name, look, picture and voice, with 6 picture ideas. Every role is now a button, in place of the search box. Updated the rename steps for computers and added how to undo a profile. Corrected who can change a Team Bot’s name, picture and description, and what the call button looks like.

- December 22, 2026 Added the message that asks a personal Bot to remember its profile, and a way to check what it saved. The 100-chat link now opens the data behind it.

- December 21, 2026 Fixed the setup. Personal Bots have no Edit Profile or Description field, so the page now says to tell the Bot in chat, and that only Team Bots have a description under About. Fixed the Test, Duplicate and Share steps and moved the source links to docs.grok.com.

- December 13, 2026 Added three example descriptions and separated individual bot profiles from account preferences.

- December 3, 2026 Consolidated setup and persistence tips into 6 focused sections and aligned intro with all 16 character profiles.

- November 16, 2026 Expanded guide to 16 copy-paste Grok Bot character Description templates.

- September 25, 2026 Added Grok 4.6's reported self-report on the five tests, with its limits.

- September 19, 2026 First published. Menu labels are from docs.x.ai.

## Sources

- [Grok docs: Create and manage Bots](https://docs.grok.com/grok-bot/bots)

- [Grok docs: Message and collaborate](https://docs.grok.com/grok-bot/chat-and-collaboration)

- [Grok docs: Get started with Grok Bot](https://docs.grok.com/grok-bot/get-started)

- [Grok docs: Settings and notifications](https://docs.grok.com/grok-bot/settings-and-notifications)

- [Grok docs: Skills and routines](https://docs.grok.com/grok-bot/skills-routines-and-automations)

- [Grok docs: Grok Bot FAQ](https://docs.grok.com/grok-bot/faq)

- [Cursor forum: staff answer on conversation length and Duplicate](https://forum.cursor.com/t/171540)

- [DataCamp: Grok Bot tutorial (hands-on)](https://www.datacamp.com/tutorial/grok-bot-tutorial)

- [Grok Bot changelog](https://grok.com/product/bot/changelog)

## Keep going

- [Settings: Change Grok’s personality: 8 prompts](https://agent-tune.com/guides/grok-personality-settings)
- [Model profile: Grok — 4.7 & 4.6 test results & profile](https://agent-tune.com/models/grok)
- [Coding Agents: Give your coding agent a personality (AGENTS.md & CLAUDE.md)](https://agent-tune.com/guides/ai-coding-agent-rules-files-matrix)

## Try it yourself

- [**Meet Grok’s default voice** Read real samples before changing a setting.](https://agent-tune.com/research/grok-default-personality)
