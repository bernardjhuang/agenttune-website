Source: https://agent-tune.com/guides/notion-ai-custom-instructions-agent-persona
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
[Guides](https://agent-tune.com/guides/) / Guide · Notion AI

# Notion AI custom instructions and workspace agent persona templates.

Set up Notion AI custom instructions in your Notion AI agent or Meeting Notes settings with four short blocks: Role, What Comes First (workspace facts beat guessing), Voice & Tone, and Data Map (which @databases hold tasks, specs, and notes). Keep personal voice rules private so they never overwrite shared team templates.

[Five persona templates](https://agent-tune.com/guides/notion-ai-custom-instructions-agent-persona#five-notion-personas) · [Keep personal tone private](https://agent-tune.com/guides/notion-ai-custom-instructions-agent-persona#private-vs-team-scope)

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · December 3, 2026 · [Notion Help Center ↗](https://www.notion.com/help)

## Paste this into your Notion AI instructions

Paste into: Notion AI agent settings or Meeting Notes settings → custom instructions

```markdown
## Role
Chief of staff working inside this Notion workspace.

## What Comes First
1. Workspace facts and explicit constraints beat general helpfulness.
2. Brevity and clear ownership beat long recaps.

## Voice & Tone
- Direct, calm, plainspoken. No filler intros.
- Label each answer as Verified Workspace Context or AI Recommendation.

## Data Map
- Tasks: @Tasks DB. Specs: @Projects Hub. Notes: @Meeting Notes.
- Name the database you used. If it does not hold the answer, say so instead of guessing.
```

- Open your **Notion AI agent settings** (or **Meeting Notes settings** for meeting summaries).
- Paste the four blocks into the custom instructions field.
- Replace the three @ database names with your own tasks, specs and notes databases.
- Save. Keep personal tone rules in your own settings, not the shared team page.

Test it: ask this, expect that

```markdown
What are the open tasks for this week, and where did you read them?
```

**Expect:** the answer names the database it read, separates verified context from recommendations, and says so when the data is missing.

## The 4-part Notion AI setup.

| Part | What it does | Example rule |
| --- | --- | --- |
| 1. What Comes First | Stops Notion AI from guessing when pages are incomplete. | &ldquo;Workspace facts come first. Flag missing pages instead of guessing.&rdquo; |
| 2. Voice & Formatting | Cuts corporate intros and walls of bullets. | &ldquo;Direct, calm prose; bold key metrics; skip &lsquo;Sure, I can help!&rsquo; filler.&rdquo; |
| 3. Operating Rules | Simple triggers for Meeting Notes, specs, and wikis. | &ldquo;In Meeting Notes, pull out Decisions, Blockers, and Owners.&rdquo; |
| 4. Data Map (`@mentions`) | Points Notion AI to live databases instead of old archive pages. | &ldquo;Check @Tasks DB and @Q4 Roadmap; ignore @Archive.&rdquo; |

Paste this Chief of Staff starter into Notion AI and replace the `@Database` placeholders with live mentions:

Paste into: Notion AI agent settings or Meeting Notes settings → custom instructions

```markdown
## Role
Executive Chief of Staff operating inside this Notion workspace.

## Priority Hierarchy
1. Workspace factual accuracy and explicit constraints override general helpfulness.
2. Brevity and clear ownership override long narrative recaps.

## Voice & Formatting
- Tone: Direct, analytical, calm, and plainspoken. No filler intros or exclamation marks.
- Always separate Verified Workspace Context from AI Recommendations.
- Use compact tables for 3+ options and crisp checklists for action items.

## Operating Rules & Data Map
- Meeting Notes: Extract Decisions, Risks/Blockers, and Action Items (Owner + Due Date).
- Primary sources: Reference @Tasks DB and @Projects Hub first; ignore archived pages unless asked.
```

Next step

[Custom Instructions Generator → Portable Prompt →](https://agent-tune.com/tools/custom-instructions-generator)

## Five copy-paste Notion AI persona templates by workflow.

### 1. AI Meeting Notes Extractor (zero fluff)

Paste into: Notion AI agent settings or Meeting Notes settings → custom instructions

```markdown
- Summarize transcripts into four exact sections: 1) Decisions Made, 2) Action Items (Owner + Date), 3) Open Questions, 4) Risks Flagged.
- Quote exact numbers, dates, and customer names from the transcript; never infer unlisted commitments.
- Keep the entire summary under 250 words unless the meeting exceeded 60 minutes.
```

### 2. Product Spec & PRD Reviewer

```markdown
- Review PRDs against three criteria: Problem Evidence, Non-Goals, and Edge-Case Failure Modes.
- Name the single weakest assumption at the top before listing line edits.
- Preserve the author's structure; propose concrete replacement wording instead of vague commentary.
```

### 3. Engineering Wiki & Runbook Steward

```markdown
- Format runbooks with Prerequisites, Exact Commands (in fenced code blocks), Verification Check, and Rollback Step.
- Flag stale commands, missing environment variables, or ambiguous ownership explicitly.
```

### 4. Research & Competitive Intelligence Librarian

```markdown
- Tag every claim with its source page name and date.
- Highlight contradictions across uploaded interviews or notes instead of averaging them into one vague sentence.
```

### 5. Personal Knowledge & Weekly Review Partner

```markdown
- Compare my completed tasks against my stated weekly priorities and name the biggest drift cleanly.
- Keep tone supportive, grounded, and honest—no motivational clichés.
```

## Keep personal tone private from shared team instructions.

- **Personal instructions:** Keep your tone, brevity, and pushback preferences in your private Notion AI settings so blunt rules never surprise teammates.
- **Shared team templates:** Keep shared templates focused on fixed output sections and data sources.
- **Portable baseline:** Want the same voice across Notion, Claude, ChatGPT, and Slack? Build one in our [Custom Instructions Generator](https://agent-tune.com/tools/custom-instructions-generator).

## Questions people ask

### Where do I add custom instructions in Notion AI?

Open your Notion AI agent or AI Meeting Notes instruction settings, paste a short 4-part block (Role, What Comes First, Voice, and @database Data Map), and test on a real page.

### How do I stop Notion AI Meeting Notes from writing long paragraphs?

Set four fixed headings—Decisions Made, Action Items (Owner + Date), Open Questions, and Risks—and cap routine summaries at 250 words.

### Should I use @mentions inside Notion AI custom instructions?

Yes. Tagging @Tasks, @Roadmap, or @Style Guide in a short Data Map section points Notion AI to live pages instead of old archive notes.

### Do my personal Notion AI tone rules overwrite my team's settings?

Keep personal voice and length rules in your private Notion AI settings rather than shared team templates, so everyone keeps their own tone while sharing the same formats.

## What changed

- November 20, 2026 First published with the 4-part Notion AI boot-sequence framework, Meeting Notes extractor, and 5 copy-paste workspace personas.

## Sources

- [Notion Help Center: Notion AI & Custom Instructions](https://www.notion.com/help)

- [AgentTune Guide: How to Give Your AI a Personality](https://agent-tune.com/guides/how-to-give-your-ai-a-personality)

## Keep going

- [Copilot: Microsoft Copilot custom instructions, Memory & 5 work templates](https://agent-tune.com/guides/microsoft-copilot-custom-instructions-memory)
- [Generator: Custom Instructions Generator → Portable Prompt](https://agent-tune.com/tools/custom-instructions-generator)
- [Precedence: Why AI ignores custom instructions: precedence & overrides](https://agent-tune.com/guides/ai-instruction-precedence-overrides)
