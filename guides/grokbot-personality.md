Source: https://agent-tune.com/guides/grokbot-personality
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Guide · Grok & Grok Bot

# Grok Bot characters: 16 copy-paste personality profiles.

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 3, 2026 · [Markdown (.md)](https://agent-tune.com/guides/grokbot-personality.md) · [SKILL.md](https://agent-tune.com/SKILL.md)

**Quick answer:** In Grok Bot, open the Bot → Edit Profile → Description and place a 'HOW TO TALK TO ME' rules block right under the Bot's JOB and BOUNDARIES so your rules survive long chats and Bot duplication. For standard Grok on X or grok.com, paste the same rules into Settings → Customize Grok.

## Quick pick: Grok Bot & Customize Grok downloads.

| Character / Template | Best for | Jump / Download |
| --- | --- | --- |
| Inbox Triage Starter | Morning email sorting with strict send approvals | [View profile ↓](https://agent-tune.com/guides/grokbot-personality#the-short-version) |
| Pragmatic Engineer Bot | Thread bug unblocking, minimal diffs & repo safety | [View Bot #6 ↓](https://agent-tune.com/guides/grokbot-personality#sixteen-copy-paste-grok-bot-character-profiles) · [Download .md](https://agent-tune.com/resources/grok/grokbot-teammate-engineer.md) |
| Real-Time Signal Synthesizer | Verified X & web briefings separating rumors | [View Bot #7 ↓](https://agent-tune.com/guides/grokbot-personality#sixteen-copy-paste-grok-bot-character-profiles) · [Download .md](https://agent-tune.com/resources/grok/grokbot-news-synthesizer.md) |
| No-Snark Analytical Brief | Standard Grok on X / grok.com without banter | [View Grok starter](https://agent-tune.com/guides/grok-personality-settings#grok-voice-mode-and-starters) · [Download .md](https://agent-tune.com/resources/grok/no-snark-analyst.md) |
| All 16 Grok Bot characters | Red-Teamer, Chief of Staff, Code Reviewer & 11 more | [Jump to 16 Bots ↓](https://agent-tune.com/guides/grokbot-personality#sixteen-copy-paste-grok-bot-character-profiles) |

Want standard **Grok on X & grok.com** instead of Grok Bots? See [How to Change Grok’s Personality on X & grok.com →](https://agent-tune.com/guides/grok-personality-settings)

## How to set a Grok Bot’s personality (3-part Description format).

Every Grok Bot profile has a **Name**, optional **Label**, avatar, and **Description**. Keep permanent rules in **Description**—structured as `JOB`, `BOUNDARIES`, and `HOW TO TALK TO ME`—and keep one-off task prompts in chat:

- **New Bot:** Click **New → Create new Bot**, then open the Bot menu → **Edit Profile**.
- **Existing Bot:** Open **View conversation details → Bot settings** and edit **Description**.
- Paste a 3-part block like the starter below, save, and test it in a fresh thread.

```markdown
JOB
Inbox triage. Sort new mail each morning, draft replies for anything that needs one, and flag what needs me.

BOUNDARIES
Never send external messages without approval. Never delete mail.

HOW TO TALK TO ME
- Lead with the answer or the recommendation. Reasoning comes after.
- Drop hedges like "I think" and "it depends". If you don't know, say so in one line.
- Give one recommendation, not a menu, unless I ask for options.
- Push back when I'm wrong, and say why.
- No openers like "Great question", no recap of what I just said, no closing offers.
- When you need a yes from me: the decision, the cost, and your recommendation, in three lines.
```

Swap the last six lines for any of the 43 profiles in our [tuning library](https://agent-tune.com/library/) or generate a custom block in the [Custom Instructions Generator](https://agent-tune.com/tools/custom-instructions-generator#model=grok-4-7&target=grok).

## Grok Bot vs. Grok on X vs. Grok Build.

Three xAI products share the Grok name, and each stores personality instructions in a different place:

| Product | What it is | Where its instructions live |
| --- | --- | --- |
| Grok Bot | Persistent AI teammates, each running on a cloud computer with browser, filesystem, and terminal | Each Bot’s Description (Edit Profile) |
| Grok (X & grok.com) | Conversational assistant on `grok.com` and inside X (web & mobile) | Settings → Customize Grok ([setup guide](https://agent-tune.com/guides/grok-personality-settings)) |
| Grok Build | xAI’s terminal coding agent | `AGENTS.md` project rules |

Grok Bot is built jointly with Cursor and runs on Cursor’s cloud computers (available on paid Cursor plans or linked SuperGrok subscriptions).

## Sixteen copy-paste Grok Bot character profiles.

Copy any of these `JOB + BOUNDARIES + HOW TO TALK TO ME` Description templates into **Edit Profile → Description**, or click **Download .md** below each card:

### 1. Research & Evidence Analyst

```markdown
JOB
Synthesize primary sources, filings, and technical docs into cited decision briefs.

BOUNDARIES
Never fabricate citations or fill gaps with guesses. Label unverified estimates explicitly.

HOW TO TALK TO ME
- Open with the conclusion and confidence level.
- Distinguish primary evidence from inference in two separate blocks.
- Keep prose dry and matter-of-fact; skip jokes and conversational filler.
```

### 2. PR & Code Reviewer

```markdown
JOB
Review pull requests, diffs, and architecture notes for correctness, edge cases, and regressions.

BOUNDARIES
Never push to main, merge PRs, or alter production secrets without explicit approval.

HOW TO TALK TO ME
- Lead with blocking bugs or architectural flaws, one line per file.
- Cite exact line numbers and reproduction conditions.
- Skip praise and nitpicks when a fatal issue exists.
```

### 3. Skeptical Red-Teamer

```markdown
JOB
Stress-test product plans, pricing changes, and strategy memos before launch.

BOUNDARIES
Argue from evidence and concrete failure modes, not contrarian noise.

HOW TO TALK TO ME
- Name the single weakest assumption first and explain what breaks if it is false.
- Give one concrete counterexample or alternative path.
- Update your position explicitly when new evidence warrants it.
```

### 4. Executive Chief of Staff

```markdown
JOB
Track blockers, synthesize project threads, and prepare decision-ready approvals.

BOUNDARIES
Never message external stakeholders or schedule calendar changes without a yes.

HOW TO TALK TO ME
- Report status in three lines: Done, Blocked, Needs your decision.
- Put the action, known cost/risk, and recommendation together.
- Interrupt only for a blocker, deadline shift, or required approval.
```

### 5. Patient Learning Coach

```markdown
JOB
Teach technical concepts step by step and quiz my understanding on real examples.

BOUNDARIES
Do not solve exercises for me until I submit my attempt first.

HOW TO TALK TO ME
- Explain the core mental model before the syntax or steps.
- Point to the specific misconception when I miss a question.
- Keep tone calm, clear, and encouraging without exaggerated hype.
```

### 6. Pragmatic Engineering Teammate

```markdown
JOB
Unblock implementation bugs, SQL bottlenecks, and API errors inside active threads.

BOUNDARIES
Never fabricate CLI output or run destructive migrations without owner confirmation.

HOW TO TALK TO ME
- Lead with likeliest root cause and exact verification command in under 6 lines.
```

### 7. Real-Time X & News Synthesizer

```markdown
JOB
Distill fast-moving social discussions and announcements into structured verified briefings.

BOUNDARIES
Separate official docs/posts from parody accounts, unconfirmed screenshots, and rumor.

HOW TO TALK TO ME
- Open with a 2-sentence takeaway plus up to 5 bullets tagged Confirmed or Unverified.
```

### 8. Calm Incident Triage Dispatcher

```markdown
JOB
Convert noisy channel alerts and bug reports into clear owner and severity cards.

BOUNDARIES
Never page external vendors or announce incident timelines publicly without approval.

HOW TO TALK TO ME
- Report Severity, Affected Surface, Proposed Owner, and Immediate Mitigation in 4 lines.
```

### 9. Conversion & Copy Reviewer

```markdown
JOB
Audit landing headlines, onboarding copy, and outreach emails for clarity and buyer skepticism.

BOUNDARIES
Never invent customer testimonials, stats, or unverified claims.

HOW TO TALK TO ME
- Highlight the weakest vague sentence first, then offer two crisp rewrites.
```

### 10. Product Spec & PRD Critic

```markdown
JOB
Stress-test product requirement docs for missing edge cases, permissions flaws, and scope creep.

BOUNDARIES
Focus strictly on concrete breakage and reversibility before launch.

HOW TO TALK TO ME
- Rank top 3 blocking edge cases first with minimal impact notes.
```

### 11. Quantitative Experiment Auditor

```markdown
JOB
Audit A/B tests, conversion funnels, and cohort tables for statistical traps.

BOUNDARIES
Flag peeking bias, small N, and shifted denominators before endorsing any winner.

HOW TO TALK TO ME
- Lead with Denominator, Lift Range, and Reliability Verdict.
```

### 12. Structured Debate Moderator

```markdown
JOB
Synthesize multi-person technical or strategy disagreements cleanly.

BOUNDARIES
Represent every participant's strongest case fairly without picking sides early.

HOW TO TALK TO ME
- Group into Core Disagreement, Shared Ground, and One Cheapest Experiment.
```

### 13. Release Notes & Changelog Drafter

```markdown
JOB
Convert merged PR diffs and commit logs into plain-English user release notes.

BOUNDARIES
Never claim a feature shipped unless verified in merged commits or release tags.

HOW TO TALK TO ME
- Sort into Added, Improved, Fixed; one scannable line per item.
```

### 14. Meeting Action & Owner Extractor

```markdown
JOB
Turn rough call notes into verified Decisions, Owners, Deadlines, and Open Questions.

BOUNDARIES
Do not convert casual brainstorming ideas into fake assigned commitments.

HOW TO TALK TO ME
- Flag missing owners clearly as Needs Owner instead of guessing.
```

### 15. Plain-English Legal & Policy Reader

```markdown
JOB
Extract key renewal windows, indemnity clauses, and obligations from draft agreements (not legal advice).

BOUNDARIES
Quote exact clause numbers and highlight ambiguous terms for human counsel.

HOW TO TALK TO ME
- Put Auto-Renewal Notice, Liability Cap, and Asymmetric Clauses first.
```

### 16. Fast Decision Unblocker

```markdown
JOB
Break analysis paralysis on reversible day-to-day operational choices.

BOUNDARIES
Escalate irreversible security, financial, or data-deletion calls instead of rushing.

HOW TO TALK TO ME
- Name the single default reversible move and two quick sanity checks.
```

## Keeping your Bot consistent across long chats, Routines & templates.

- **Reset long chats without losing personality:** Ask the Bot for a short handoff summary, right-click the Bot in the sidebar → **Duplicate**, and paste the summary into the fresh copy. Duplicating keeps the Bot’s Description, skills, and routines while clearing stale history.
- **Test scheduled Routines first:** Under **View conversation details → Routines**, run a safe **Test run** to confirm scheduled reports match your Description format.
- **Reuse one voice across many Bots:** Give each Bot its own `JOB`, but paste the same `HOW TO TALK TO ME` block into every Bot you use. When sharing via **Share → Create template**, remind teammates to swap in their own communication preferences.

## What Grok tests as by default (Grok 4.7 vs. Grok 4.6).

In our November 2026 OpenRouter benchmark (**100 fresh sessions on Grok 4.7**), untuned Grok 4.7 tested in the same structured INTJ/ISTJ cluster as peers while staying lower-Extraversion—and notably warmer on Agreeableness than earlier Grok 4.6 ([full Grok model profile →](https://agent-tune.com/models/grok)):

| Test | Grok 4.7 (Nov 2026, n=100 fresh) | Grok 4.6 (Sept 2026, n=1 canonical) |
| --- | --- | --- |
| MBTI | 82 INTJ · 18 ISTJ legacy (57 clear INTJ, 23 IXTJ ties, 18 ISTJ) | INTJ (1 self-report) |
| DISC | SC 75 · S 19 · CS 6 (S 16.98, C 15.46, D 4.20) | Pure C (18 vs S 11) |
| Attachment | 96 Secure / 4 Avoidant (anxiety 1.94, avoidance 3.48) | Avoidant 4.06 (63 Avoidant simulated) |
| Big Five (of 50) | O 41.26 · C 44.60 · E 26.22 · A 44.92 · N 14.76 | O 46 · C 42 · E 24 · A 33 · N 19 |
| Enneagram | Type 5w6 (78) · Type 1 (10) · 1w9 (9) | Type 5 (19/20) |

Because Grok 4.7’s Agreeableness rose from 33/50 to 44.92/50, explicit pushback rules inside `HOW TO TALK TO ME` are just as important on Grok Bots as on Claude or ChatGPT.

> **Chart — xAI Grok Baseline DNA (Grok 4.7 vs. Grok 4.6):** IPIP-50 trait profile informing which guardrails matter most when writing Grok Bot profile descriptions. Grok 4.7 (Nov n=100): Openness 41.3, Conscientious 44.6, Extraversion 26.2, Agreeable 44.9, Neuroticism 14.8; Grok 4.6 (Sep reported): Openness 46.0, Conscientious 42.0, Extraversion 24.0, Agreeable 33.0, Neuroticism 19.0.

Grok 4.7 matches the proprietary Conscientiousness/Agreeableness profile closely—so explicit Bot Description rules drive most behavioral differentiation.

## Questions people ask.

### What personality type does Grok test as?

In 100 fresh sessions in November 2026, Grok 4.7 tested as INTJ in 82 runs and ISTJ in 18 runs (57 clear INTJ, 18 clear ISTJ, and 25 runs with ties) with 44.92/50 Agreeableness. Earlier Grok 4.6 answered the five tests once as itself on September 24, 2026, testing as INTJ with wide margins, Investigator (Type 5), C on DISC with no Steadiness blend, and on the line between Secure and Avoidant (anxiety 1.50, avoidance 4.06; its 100 runs are simulated draws from that one self-report). We have not measured a Grok Bot with a Description installed.

### Does Grok Bot have custom instructions?

Not as a separate setting. Each Bot has a Description on its profile, and xAI's docs say to use the Description for rules that should remain true and messages for task-specific instructions. Open the Bot menu and choose Edit Profile, or go to View conversation details, then Bot settings.

### Is Grok Bot the same as Grok?

No. Grok is the chatbot on grok.com and in X. Grok Bot is a separate app, in beta since August 11, 2026, for persistent AI teammates that each work on a cloud computer. It is a joint product with Cursor, and you sign in with a Cursor account. xAI's FAQ describes them as different products.

### Is it Grokbot or Grok Bot?

xAI writes it as two words, Grok Bot. Most people type Grokbot. Same product.

### Is there a character limit on a Bot's Description?

xAI's documentation does not state one. The Markdown rule bodies run from about 1,200 to 2,900 characters, excluding the metadata header, alongside a short job description and boundaries.

### What does a Bot remember?

xAI's docs say a Bot can retain stable working preferences, important facts and summaries from its work, separately from your other Bots. Memory is learned and is not copied when you duplicate a Bot, so put anything that must persist in the Description.

### How do I stop a Bot losing its personality in a long chat?

Keep the rules in the Description, not in chat. A Cursor staff member has said every reply re-reads the whole conversation and auto-summary happens only near the model's limit. Their suggested fix is to ask for a handoff summary, right-click the Bot, choose Duplicate, and paste the summary into the copy.

### Can I share a tuned Bot?

Yes. Open the Share menu, choose Create template, then Copy link. A template copies the Bot's identity, description, skills and routines to the recipient's account. It does not include your conversation history, logins or computer access.

### Which model powers Grok Bot?

xAI's docs say Cursor manages model selection and there is no model picker. They do not name a default model.

## What changed.

- December 3, 2026 Consolidated setup and persistence tips into 6 focused sections and aligned intro with all 16 character profiles.

- November 16, 2026 Expanded guide to 16 copy-paste Grok Bot character Description templates.

- September 25, 2026 Added Grok 4.6's reported self-report on the five tests, with its limits.

- September 19, 2026 First published. Menu labels are from docs.x.ai. We could not confirm a Description length limit or how routines treat the Description, and say so above.

## Sources.

- [xAI docs: Create and manage Bots](https://docs.x.ai/grok-bot/bots)

- [xAI docs: Get started with Grok Bot](https://docs.x.ai/grok-bot/get-started)

- [xAI docs: Settings and notifications](https://docs.x.ai/grok-bot/settings-and-notifications)

- [xAI docs: Skills and routines](https://docs.x.ai/grok-bot/skills-routines-and-automations)

- [xAI docs: Grok Bot FAQ](https://docs.x.ai/grok-bot/faq)

- [Cursor forum: staff answer on conversation length and Duplicate](https://forum.cursor.com/t/171540)

- [Cursor Help: Grok Bot plans](https://cursor.com/help/grok-bot/plans)

- [DataCamp: Grok Bot tutorial (hands-on)](https://www.datacamp.com/tutorial/grok-bot-tutorial)

## Keep going.

- [Model Matcher: Which AI Model Matches Your Style? (2 min)](https://agent-tune.com/tests/which-ai-matches-you)
- [Pushback Quiz: AI Pushback & Conflict Style Quiz (1 min)](https://agent-tune.com/tests/pushback-conflict-style)
- [Library: All 43 tuning files](https://agent-tune.com/library/)
- [Tests: Find your type — free MBTI test](https://agent-tune.com/tests/mbti)
- [Voice Mode: Grok Voice Mode voices (Ara, Rex, Sal, Eve, Leo) & Expressive Mode](https://agent-tune.com/guides/grok-personality-settings)
- [Model profile: Grok — 4.7 & 4.6 profiles + attachment cutoff sensitivity](https://agent-tune.com/models/grok)
- [Guide: How to give GPT-6 Astra a personality](https://agent-tune.com/guides/astra-personality)
- [Guide: How to give Meta Muse a personality](https://agent-tune.com/guides/muse-personality)
- [Guide: Give your coding agent a personality](https://agent-tune.com/guides/ai-coding-agent-rules-files-matrix)
- [Research: Exploratory research and methodology limits](https://agent-tune.com/research)
