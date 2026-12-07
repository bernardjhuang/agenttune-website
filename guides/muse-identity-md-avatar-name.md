Source: https://agent-tune.com/guides/muse-identity-md-avatar-name
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Guide · Meta Muse

# How to change Meta Muse’s avatar, name, and Identity.md.

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 3, 2026 · [Markdown (.md)](https://agent-tune.com/guides/muse-identity-md-avatar-name.md) · [SKILL.md](https://agent-tune.com/SKILL.md)

**Quick answer:** To change Meta Muse's avatar, name, or voice on mobile or muse.ai, tap your Assistant icon → Identity → Edit (Identity.md), or ask Muse in chat to update only Identity.md without touching Soul.md.

## Three ways to change Muse's avatar, name, or voice.

| Method | Where to tap / type | What it changes & gotcha to avoid |
| --- | --- | --- |
| Visual Avatar & Identity sheet (iOS, Android, `muse.ai`) | Tap the Assistant icon (Muse's avatar at top of chat or sidebar) → Identity → Edit | Swaps Muse's visual avatar, display name, tagline, and voice preset without touching `Soul.md`. |
| Direct `Identity.md` edit | Assistant icon → Identity → Edit (Markdown view) | Edits Name, Role, Vibe, Avatar style, and Tagline in plain Markdown. Save a copy first. |
| Chat command (quick rename) | In Main Chat, name `Identity.md` explicitly and forbid editing `Soul.md` or `Memory.md`. | Muse updates the file and shows a diff—inspect `Identity.md` afterward to verify. |

Safe copy-paste chat command when renaming Muse or changing its avatar:

```markdown
Update only Identity.md. Change your display name to "Ada", update your avatar vibe to "clean monochrome geometric mark", and keep your role description to one sentence: "Personal research and writing assistant." Do not modify Soul.md or Memory.md.
```

## Interactive 3-file kit builder & copy-paste Identity.md templates.

Build a coordinated `Identity.md` + `Soul.md` + `Memory.md` starter kit below, or copy one of the clean Markdown templates directly:

### Minimal work assistant

```markdown
# Identity

- Name: Atlas
- Role: Technical research and synthesis assistant
- Voice: Calm, neutral studio voice
- Avatar style: Clean geometric mark, dark slate background
- Boundaries: Follow Soul.md for all formatting, length, and tone rules.
```

### Direct study and review partner

```markdown
# Identity

- Name: Clara
- Role: Critical reading and argument review partner
- Voice: Clear, measured conversational voice
- Avatar style: Minimal monochrome portrait
- Boundaries: Defer to Soul.md for how to structure answers and critique drafts.
```

**Ready-to-import downloads:** [Chief of Staff (.md)](https://agent-tune.com/resources/muse/identity-chief-of-staff.md) · [Coding Partner (.md)](https://agent-tune.com/resources/muse/identity-coding-partner.md) · [Rook — Skeptical Strategist (.md)](https://agent-tune.com/resources/muse/identity-skeptical-advisor.md) · [Bea — Concise Daily (.md)](https://agent-tune.com/resources/muse/identity-concise-daily.md)

## Why Identity.md must stay separate from Soul.md & Memory.md.

Give each Assistant Identity file one clear job so avatar edits never erase your communication rules:

| File | What it controls | What to keep out of it |
| --- | --- | --- |
| `Identity.md` | Display name, avatar appearance, spoken voice preset, and a one-line role label. | Formatting rules, length caps, tone rules, and personal facts about you. |
| `Soul.md` | How Muse speaks and works with you: directness, prose vs lists, pushback, and pacing. | Avatar prompts, voice selection, and personal history. |
| `Memory.md` | Facts about you, active projects, recurring tools, and ongoing context across chats. | Communication style rules or one-off task instructions. |

Once `Identity.md` is set, paste your behavioral rules into the How to work with me section of `Soul.md` (see [20 Soul.md templates](https://agent-tune.com/guides/muse-soul-md-templates) or merge safely with the [Soul.md Merge Editor](https://agent-tune.com/tools/muse-soul-md-editor)):

```markdown
## How to work with me

- Lead with the direct answer or recommendation in the first sentence.
- Use plain prose by default. Add lists or tables only when comparing three or more items.
- Skip flattery, throat-clearing openers, and generic sign-offs.
- Point out flawed assumptions in my plan before executing it.
- State uncertainty plainly in one line when a fact cannot be verified.
```

## Questions people ask.

### Where do I change Meta Muse's name and avatar?

Tap the Assistant icon (Muse's avatar) → Identity → Edit (or Settings → Personalization → Assistant Identity) to update the visual avatar, name, voice, or Identity.md text. You can also ask Muse in chat to update only Identity.md.

### What is the difference between Identity.md and Soul.md in Meta Muse?

Identity.md controls who the assistant is on screen: its display name, avatar, voice, and one-line role. Soul.md controls how the assistant communicates with you—tone, brevity, formatting, and pushback.

### Why did changing my Muse avatar reset my communication rules?

If you stored tone or formatting rules inside Identity.md, asking Muse to regenerate its identity or avatar can overwrite the entire file. Keep communication rules inside the How to work with me section of Soul.md instead.

### Can I edit Identity.md without touching Memory.md?

Yes. Tell Muse in chat to update only Identity.md and leave Soul.md and Memory.md unchanged, or edit Identity.md directly in the Assistant Identity pane.

## What changed.

- December 3, 2026 Removed self-link, moved interactive 3-file kit builder and templates up, and consolidated file boundary + Soul.md pairing guidance.

- November 5, 2026 First published with side-by-side boundaries for Identity.md, Soul.md, and Memory.md.

## Sources.

- [Meta Help Center: Personalize your assistant in Meta Muse](https://www.meta.com/help/artificial-intelligence/2225571704857152/)

- [AgentTune: How to give Meta Muse a personality](https://agent-tune.com/guides/muse-personality)

- [AgentTune: Meta Muse Soul.md templates](https://agent-tune.com/guides/muse-soul-md-templates)

## Keep going.

- [Guide: How to give Meta Muse a personality (Soul.md)](https://agent-tune.com/guides/muse-personality)
- [Templates: Meta Muse Soul.md templates (20 copy-paste profiles)](https://agent-tune.com/guides/muse-soul-md-templates)
- [Tool: Meta Muse Soul.md Merge Editor](https://agent-tune.com/tools/muse-soul-md-editor)
- [Guide: Meta Muse Memory.md, privacy, and how to reset safely](https://agent-tune.com/guides/muse-memory-md-privacy-reset)
- [Comparison: Meta AI vs Meta Muse: how to change personality and tone](https://agent-tune.com/guides/meta-ai-vs-meta-muse-personality)
- [Research: What personality type is Meta Muse?](https://agent-tune.com/research/what-personality-type-is-muse)
