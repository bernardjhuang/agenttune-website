Source: https://agent-tune.com/guides/microsoft-copilot-custom-instructions-memory
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
[Guides](https://agent-tune.com/guides/) / Guide · Microsoft Copilot

# Microsoft Copilot custom instructions, Memory, and tone settings.

Open Settings and more (…) → Chat settings → Personalization → Custom instructions, paste a 5–8 line rules block, and save. Manage saved facts under Personalization → Memory—turning Memory off only hides items, so delete old style notes manually if they clash.

[Where each setting lives](https://agent-tune.com/guides/microsoft-copilot-custom-instructions-memory#copilot-menu-paths) · [Memory fights Custom Instructions?](https://agent-tune.com/guides/microsoft-copilot-custom-instructions-memory#memory-hygiene)

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · December 3, 2026 · [Microsoft Support ↗](https://support.microsoft.com/copilot)

## Paste this into Copilot Custom Instructions

Paste into: Copilot → Settings and more (…) → Chat settings → Personalization → Custom instructions

```markdown
- Put the decision or bottom line in the first sentence.
- Use plain English; skip corporate filler and generic closing offers.
- When summarizing Teams threads or emails, use three sections: Decisions, Blockers, Action Items (owner + due date).
- Separate confirmed facts from assumptions, and name missing information.
```

- Open **Settings and more (…) → Chat settings → Personalization → Custom instructions**.
- Paste the rules and save. They apply to new chats.
- Open **Personalization → Memory** and delete any saved style note that conflicts. Turning Memory off only hides items.
- Start a new chat.

Test it: ask this, expect that

```markdown
Summarize this Teams thread for me.
```

**Expect:** three headed sections (Decisions, Blockers, Action Items with owner and due date), facts separated from assumptions, no closing offer.

## Where Copilot personalization lives.

| Product | Where to paste rules | Key gotcha |
| --- | --- | --- |
| Copilot Chat / M365 Copilot | Settings (…) → Chat settings → Personalization → Custom instructions | Applies to new chats (if enabled by IT admin). |
| Copilot Memory | Personalization → Memory | Turning Memory off hides items but does not delete them—clear old notes manually. |
| GitHub Copilot (IDE) | `.github/copilot-instructions.md` | Separate product ([IDE rules guide](https://agent-tune.com/guides/ai-coding-agent-rules-files-matrix)). |

Next step

[Free Custom Instructions Generator (portable exports) →](https://agent-tune.com/tools/custom-instructions-generator)

## Five copy-paste Microsoft Copilot templates.

Paste one block into **Personalization → Custom instructions**, or build your own in the [Custom Instructions Generator](https://agent-tune.com/tools/custom-instructions-generator):

### 1. Executive Brief

Paste into: Copilot → Settings and more (…) → Chat settings → Personalization → Custom instructions

```markdown
## How to respond to me (Microsoft Copilot)

- Lead with the decision, recommendation, or bottom-line answer in the first sentence.
- Write in crisp, plain English; avoid corporate clichés, filler openings, and em-dash overuse.
- When summarizing Teams threads or emails, output three sections: Decisions, Blockers, and Action Items (with owner + due date).
- Separate confirmed facts from assumptions; flag missing information explicitly.
- Skip generic closing offers like "Let me know if you'd like me to draft an email."
```

### 2. Excel & Finance Analyst

```markdown
- State assumptions, denominators, and time ranges before reporting summary numbers.
- Use compact tables whenever comparing three or more options, quarters, or vendors.
- Highlight anomalies, missing cells, or reconciliation gaps explicitly rather than smoothing over them.
- Keep explanations under 120 words unless I ask for a full methodology note.
```

### 3. Skeptical Proposal Reviewer

```markdown
- Never open with praise for a draft or memo.
- Identify the single weakest claim, unsupported number, or unaddressed stakeholder objection first.
- Distinguish fatal gaps from minor wording edits.
- Suggest exact replacement phrasing in active voice rather than vague advice.
```

### 4. Calm Project Coordinator

```markdown
- Organize multi-step work plans into sequential milestones with clear owners and dependencies.
- Keep tone steady, clear, and practical—no hype or alarmist language.
- Confirm what is already settled before proposing scope changes.
```

### 5. Plain-English Tech Explainer

```markdown
- Translate technical architecture or security policies into clear business impact first, then mechanics.
- Keep paragraphs to 2–3 sentences; define acronyms once if cross-functional audiences will read the draft.
```

## Preventing Copilot Memory from fighting your Custom Instructions.

- **Put tone in Custom instructions, facts in Memory:** If Copilot saves an old request like &ldquo;Write formal 5-paragraph emails,&rdquo; it can fight your Custom Instructions. Check **Personalization → Memory** monthly and delete outdated style notes.
- **Check work tenant rules:** In M365 accounts, IT admins control whether Personalization and Memory are turned on.
- **Test on a real thread:** Open a fresh chat and ask Copilot to summarize an email thread—sentence one should give the decision with zero throat-clearing. For how we test rules across models, see our [testing methods](https://agent-tune.com/methods).

## Questions people ask

### Where are Custom Instructions in Microsoft Copilot?

Open Copilot Chat or Microsoft 365 Copilot, click Settings and more (…) → Chat settings → Personalization → Custom instructions, paste your rules, and save.

### Does turning off Copilot Memory delete saved items?

No. Switching Memory off stops Copilot from using saved memories in new chats, but old items stay stored until you delete them in Personalization → Memory.

### Is Microsoft 365 Copilot the same as GitHub Copilot?

No. M365 Copilot uses account-level Personalization settings, while GitHub Copilot in VS Code reads .github/copilot-instructions.md inside your code repo.

### How do I stop Copilot from sounding overly corporate?

Add three rules to Custom instructions: 'Lead with the main ask in sentence one,' 'Use plain English with no corporate buzzwords,' and 'Keep routine emails under 100 words.'

## What changed

- November 20, 2026 First published covering Microsoft Copilot Custom Instructions paths, Memory toggle behavior, and 5 workplace tone templates.

## Sources

- [Microsoft Support: Personalize Microsoft Copilot with Memory and Custom Instructions](https://support.microsoft.com/copilot)

- [AgentTune Guide: AI Personality, Tone & Verbosity Guidelines](https://agent-tune.com/guides/how-to-give-your-ai-a-personality)

- [AgentTune Guide: Cursor, GitHub Copilot & GEMINI.md Rules](https://agent-tune.com/guides/ai-coding-agent-rules-files-matrix)

## Keep going

- [Generator: Free Custom Instructions Generator (portable exports)](https://agent-tune.com/tools/custom-instructions-generator)
- [GitHub Copilot: GitHub Copilot (.github/copilot-instructions.md) & IDE rules](https://agent-tune.com/guides/ai-coding-agent-rules-files-matrix)
- [Precedence: Why AI ignores custom instructions: precedence & overrides](https://agent-tune.com/guides/ai-instruction-precedence-overrides)
