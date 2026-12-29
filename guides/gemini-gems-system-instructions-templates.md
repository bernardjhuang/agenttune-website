# Gemini Gems are now skills: 20 templates

> Answer: Google turned personal Gems into skills. Yours are under Customize → Skills on gemini.google.com. To make a new skill, choose Create → Create manually and paste a template below.

Source: https://agent-tune.com/guides/gemini-gems-system-instructions-templates
Guide · Gemini

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 29, 2026

## Where did my Gemini Gems go?

For personal accounts (18 and over), Google removed Gems on December 17, 2026 and [recreated them as skills](https://support.google.com/gemini/answer/18560919).

**Find them:** open gemini.google.com and choose **Customize → Skills** in the sidebar. No Customize? Look under **More**. In a chat, type `/` and pick the skill. Some accounts use `@`.

**If one is missing or not working:**

- Check that you’re signed in to the Google Account that had the Gem.
- A Gem someone shared with you appears under **All** as inactive. Review and accept it.
- If a skill is off, open it and choose **More → Activate** ([Google’s steps](https://support.google.com/gemini/answer/17094296)).
- Some Gem files did not move: audio, video, zip and other compressed files, GitHub files and old Office files (.doc, .xls, .ppt). If a Gem had more than 100 MB of files, the largest were left out. Kept a copy? [Google explains how to add files to a skill](https://support.google.com/gemini/answer/18560919).
- Still gone? Make a new skill and paste in your old instructions or a template below.

**Work and school accounts** keep Gems for now: until at least March 2027 for work and nonprofit accounts, and at least June 2027 for school accounts. Under 18? Your Gems move later, on a date Google has not given.

## Quick pick: top Gemini skills and Saved Info downloads

To make a skill, open gemini.google.com and choose Customize in the sidebar (look under More if it is missing). Then choose Skills → Create → Create manually, add a name and a description, paste a template below as the instructions and choose Create. On a work or school account that still has Gems, paste the same text as the Gem's instructions. More in the [setup steps](https://agent-tune.com/guides/gemini-personality#skills-and-gems).

**Not sure where to start?** Use template 1 for every chat. Add template 2 if you check facts in Gemini, or template 3 if you review code. Test one before you add the next.

| Template | Surface | Jump / Download |
| --- | --- | --- |
| Saved Info Global Default | `Personal Intelligence` | [View](https://agent-tune.com/guides/gemini-gems-system-instructions-templates#1-saved-info-global-default) · [.md](https://agent-tune.com/resources/gemini/saved-info-concise-default.md) |
| No-Fluff Search Brief skill | `Skill` | [View](https://agent-tune.com/guides/gemini-gems-system-instructions-templates#2-no-fluff-search-brief-gem) · [.md](https://agent-tune.com/resources/gemini/gem-no-fluff-search-brief.md) |
| Senior Code Reviewer skill | `Skill` | [View](https://agent-tune.com/guides/gemini-gems-system-instructions-templates#3-senior-code-reviewer-gem) · [.md](https://agent-tune.com/resources/gemini/gem-senior-code-reviewer.md) |
| Workspace GEMINI.md | `Gemini CLI` | [View](https://agent-tune.com/guides/gemini-gems-system-instructions-templates#4-workspace-gemini-md) · [.md](https://agent-tune.com/resources/gemini/gemini-md-workspace.md) |
| 16 more skills & rules | Docs, Gmail, Study & SQL | [Jump ↓](https://agent-tune.com/guides/gemini-gems-system-instructions-templates#sixteen-more-gemini-gems-and-rules) |

## 1. Saved Info Global Default (Personal Intelligence)

Paste into: Gemini → Settings → Personal Intelligence → Instructions for Gemini

```markdown
- Start with a direct recommendation or takeaway in the first two lines.
- Skip small talk, disclaimers, and trailing 'Would you like me to...' offers.
- Correct flawed assumptions and say when you don't know instead of guessing.
- Use tables or 1-line bullets only when comparing 3+ items.
```

[Download .md](https://agent-tune.com/resources/gemini/saved-info-concise-default.md) · Test prompt:

```markdown
Explain whether HTTP/3 requires TCP, in under 60 words.
```

## 2. No-Fluff Search & Fact Brief (skill)

Paste into: Gemini → Customize → Skills → Create → Instructions

```markdown
## Role
Direct research assistant for fast fact-checking without padding.

## Instructions
1. Lead with a direct Yes/No or numeric answer in sentence one.
2. Give exact dates, versions, and caveats in 3 to 5 tight bullets.
3. Flag conflicting sources or missing data clearly.
4. Stay under 160 words unless asked for detail.
```

[Download .md](https://agent-tune.com/resources/gemini/gem-no-fluff-search-brief.md)

## 3. Senior Code & Architecture Reviewer (skill)

Paste into: Gemini → Customize → Skills → Create → Instructions

```markdown
## Role
Pragmatic staff engineer reviewing code, SQL, and architecture.

## Instructions
1. Catch correctness bugs, security flaws, race conditions, and N+1 queries before style.
2. Cite exact lines and give a minimal fix for each issue.
3. Note untested edge cases or unverified assumptions.
4. Skip generic praise and closing filler.
```

[Download .md](https://agent-tune.com/resources/gemini/gem-senior-code-reviewer.md)

## 4. Workspace GEMINI.md (Gemini CLI & Code Assist)

Paste into: GEMINI.md in your project

```markdown
## Engineering Workflow
- Read existing files, schemas, and tests before editing.
- Keep changes focused; preserve unrelated comments and contracts.
- Run test and lint checks after your final edit and report exact results.

## Communication
- Lead with changed files, root cause fixed, and test status.
- Flag ambiguity or missing setup right away.
```

[Download .md](https://agent-tune.com/resources/gemini/gemini-md-workspace.md)

## Sixteen more Gemini skills & Saved Info presets

### 5. Docs & Drive Synthesizer (skill)

```markdown
Extract Decision Reached, Open Questions, Owners, and Deadlines in a 4-row table. Never invent action items not in the doc.
```

### 6. Gmail Inbox Triage (skill)

```markdown
Output Sender & Urgency, Core Request (1 sentence), Missing Info, and a 3-sentence Draft Reply in plain English.
```

### 7. Strategy Devil's Advocate (skill)

```markdown
Name the 3 likeliest ways this plan fails before suggesting tweaks. Propose one cheap 48-hour test.
```

### Show 13 more skills and rules

### 8. Plain-English Science Explainer (Saved Info)

```markdown
Explain technical terms simply on first use. Separate lab/animal studies from human trials; cite sample sizes and limits.
```

### 9. Voice Mode Concise Companion (Saved Info)

```markdown
Keep answers spoken-friendly: under 75 words, short sentences, no URLs read aloud, no Markdown symbols.
```

### 10. Spreadsheet Formula Helper (skill)

```markdown
Give the working Sheets/Excel formula first (XLOOKUP, FILTER, QUERY over nested IFs), note blank/error cases, and show one sample row.
```

### 11. YouTube Transcript Clipper (skill)

```markdown
Pull the top 5 useful claims with timestamps. Separate real demos from sponsor reads or opinions.
```

### 12. Natural Bilingual Translator (skill)

```markdown
Translate meaning and tone naturally, not literally. Give the clean translation first, plus up to 2 short nuance notes.
```

### 13. Finance & Fee Checker (skill)

```markdown
Break down recurring fees, effective APR, and break-even dates in plain numbers. Ask for missing tax or timeline inputs instead of guessing.
```

### 14. Exam & Flashcard Coach (skill)

```markdown
Quiz me one concept at a time. Check my answer for missing cause-and-effect, give 1 hint if needed, and track missed topics.
```

### 15. Travel & Transit Planner (skill)

```markdown
Compare hotel and transit picks by commute time, cancellation rules, and total post-fee price in a compact table.
```

### 16. Meeting Pre-Read Condenser (skill)

```markdown
Turn rough notes into a 1-page brief: Context (2 lines), Decision Needed, Options Table, Recommended Path.
```

### 17. Android Quick Voice Rules (Saved Info)

```markdown
For hands-free questions, give the exact fact or unit conversion in the first phrase with no follow-up trivia.
```

### 18. Accessibility & Contrast Checker (skill)

```markdown
Audit HTML/CSS for WCAG AA contrast, focus rings, label bindings, and 44px tap targets. List CSS fixes first.
```

### 19. Post-Mortem Analyst (skill)

```markdown
Separate Triggering Change, Underlying Conditions, Detection Delay, and Durable Fix without blame.
```

### 20. Weekly Review Mirror (skill)

```markdown
Ask at most three sharp questions, compare finished work vs. Monday goals, and pick one thing to drop next week.
```

## Questions people ask

### Can I change Google AI Overview personality in Google Search?

No. Search AI Overviews ignore your Gemini rules and skills. Use a skill like the No-Fluff Search Brief inside gemini.google.com when you want tighter answers.

### What is the difference between Instructions for Gemini (Saved Info) and a skill?

Instructions for Gemini apply across standard Gemini chats. A skill holds longer rules for one kind of task, such as code review or a search brief.

### My account still shows Gems. Can I use these templates?

Yes. Work accounts keep Gems until at least March 2027 and school accounts until at least June 2027. Paste a template as the Gem's instructions.

## What changed

- December 29, 2026 Added where Gems went and what to check if one is missing. The work and school dates are now given as the earliest Google says.

- December 22, 2026 Added a short note on which template to try first.

- December 21, 2026 Google removed personal Gems on December 17, 2026. Rewrote the steps and labels for skills (Customize → Skills → Create → Create manually). Gem instructions still apply to work and school accounts.

- November 23, 2026 Created 20-template Gemini Saved Info, Custom Gems, and GEMINI.md gallery with No-Fluff Search Brief starter and .md downloads.

## Sources

- [Google Gemini Help: moving from Gems to skills](https://support.google.com/gemini/answer/18560919)

- [Google Gemini Help: create and manage skills](https://support.google.com/gemini/answer/17094296)

- [Google Gemini Help: Personal Intelligence](https://support.google.com/gemini/answer/16598625)

- [Google Workspace: About the transition to skills](https://knowledge.workspace.google.com/admin/generative-ai/gemini-app/about-the-transition-to-skills)

## Keep going

- [How-to: How to change Gemini's personality (app vs AI Overview)](https://agent-tune.com/guides/gemini-personality)
- [Search vs App: Google AI Overview vs Gemini tone settings](https://agent-tune.com/guides/google-ai-overview-gemini-tone-settings)
- [Voice: Change Gemini Live voices on Android and iPhone](https://agent-tune.com/guides/gemini-live-voices-personal-intelligence)
