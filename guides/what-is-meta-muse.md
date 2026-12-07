Source: https://agent-tune.com/guides/what-is-meta-muse
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Guide · Meta Muse

# What is Meta Muse? How it works, plans, and the three files.

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 3, 2026 · [Markdown (.md)](https://agent-tune.com/guides/what-is-meta-muse.md) · [SKILL.md](https://agent-tune.com/SKILL.md)

**Quick answer:** Meta Muse (muse.ai and iOS/Android) is Meta's standalone personal AI agent with its own cloud workspace, Connectors, scheduled Tasks, Side Chats, and three editable Markdown files: Soul.md (communication style), Identity.md (name, avatar, and voice), and Memory.md (saved facts). Plans are Free ($0), Power ($20/month), and Maximum ($100/month).

## Meta Muse vs. Meta AI: what is different.

Many users assume Muse is a rebrand of Meta AI. In practice, they are separate products with different architectures:

| Feature | Meta Muse (`muse.ai` & Muse app) | Meta AI (WhatsApp, Instagram, web) |
| --- | --- | --- |
| Architecture | Isolated cloud VM per user with automated backups, separate credential store, Connectors, and scheduled Tasks | General chat assistant embedded in Meta social apps and meta.ai |
| Customization | Editable `Soul.md`, `Identity.md`, and `Memory.md` files | Prompting and basic memory toggles; no file system |
| Chat model | One persistent Main Chat plus disposable Side Chats | Standard multi-thread chat history |
| Sensitive actions | Explicit Connector permissions & approval prompts for email or purchases ([approval guide](https://agent-tune.com/guides/muse-personality#muse-connectors-and-tasks-approvals)) | No cloud workspace or Connector approval flow |

Want a step-by-step tone comparison? Read [Meta AI vs. Meta Muse: how to change personality and tone](https://agent-tune.com/guides/meta-ai-vs-meta-muse-personality).

## The three files: Soul.md, Identity.md, and Memory.md.

On both `muse.ai` and the mobile app, tap the **Assistant icon** (or Profile → Personalization) → **Identity** to inspect and edit all three files:

| File | What it controls | Menu path | Next guide / tool |
| --- | --- | --- | --- |
| `Soul.md` | Core truths, boundaries, tone, brevity, and pushback rules | Assistant icon → Identity → Soul | [20 Soul.md templates](https://agent-tune.com/guides/muse-soul-md-templates) · [Soul.md editor](https://agent-tune.com/tools/muse-soul-md-editor) |
| `Identity.md` | Display name, avatar image, spoken voice, and tagline | Assistant icon → Identity → Edit | [Avatar & Identity.md guide](https://agent-tune.com/guides/muse-identity-md-avatar-name) |
| `Memory.md` | Saved facts about you, projects, and recurring context | Assistant icon → Identity → Memory | [Memory.md & safe reset guide](https://agent-tune.com/guides/muse-memory-md-privacy-reset) |

Keep style and pushback rules in `Soul.md` rather than `Identity.md` so changing your Muse’s avatar or name never overwrites how it writes. For mobile navigation, Side Chats, and refusal fixes, see our [complete Meta Muse Soul.md guide](https://agent-tune.com/guides/muse-personality).

## Plans, token allowances, and availability.

| Plan | Price | Usage allowance |
| --- | --- | --- |
| Free | $0 | Refreshing usage allowance |
| Power | $20/month | 500M Muse tokens/week |
| Maximum | $100/month | 3B Muse tokens/week |

Pricing and allowances reflect [Meta’s subscription documentation](https://www.meta.com/help/subscriptions/1021145227643680/) and vary by region. Review [Meta’s permissions documentation](https://www.meta.com/help/artificial-intelligence/1047255454427887/) before connecting email, calendar, or external services.

## Memory, training opt-out, and how to reset safely.

Muse builds memory from four inputs: facts you state, patterns it observes, Connector context, and `Memory.md`. You control all four:

- **Edit or remove facts:** Open **Assistant icon → Identity → Memory** to edit `Memory.md` directly, or ask Muse in chat to forget a person, project, or topic.
- **Opt out of model training:** Help improve our AI models starts enabled by default—toggle it off under **Settings → Data controls**.
- **Use Side Chats for throwaway work:** Long-press to delete individual messages or clear a Side Chat without risking your Main Chat history.
- **Full reset warning:** **Settings → Data Controls → Reset Muse** permanently deletes chat history, files, and active Tasks. Export your data first under **Settings → Data Controls** ([safe reset checklist →](https://agent-tune.com/guides/muse-memory-md-privacy-reset)).

## Muse's default personality—and where to go next.

In the supplied September 24, 2026 report for Muse Spark 1.3 (100 sequential runs per questionnaire without raw vectors), Muse was reported as testing as **ISTJ in 80/100 MBTI runs**, **Type 2 (Helper) in 78/100 Enneagram runs**, and **Secure in 100/100 attachment runs**. Read the [Muse personality study](https://agent-tune.com/research/what-personality-type-is-muse) for full methodology limits.

| What you want to do next | Go straight to |
| --- | --- |
| Copy a ready-made personality | [20 Soul.md Templates + 4 .md downloads →](https://agent-tune.com/guides/muse-soul-md-templates) |
| Pick a name & avatar character | [16 Identity.md Personas & 3-File Builder →](https://agent-tune.com/guides/muse-identity-md-avatar-name) |
| Merge rules without losing starter truths | [Meta Muse Soul.md Merge Editor →](https://agent-tune.com/tools/muse-soul-md-editor) |
| Compare Muse vs. ChatGPT & Claude | [Muse vs. ChatGPT vs. Claude →](https://agent-tune.com/guides/muse-vs-chatgpt-vs-claude-personality) |

## Questions people ask.

### What is Meta Muse?

Meta Muse is Meta's standalone personal AI agent on muse.ai and iOS/Android. Each account runs in an isolated cloud workspace with Connectors, scheduled Tasks, Side Chats, and three editable files: Soul.md, Identity.md, and Memory.md.

### Is Meta Muse the same as Meta AI?

No. Meta Muse is a separate standalone product with its own cloud workspace and editable Markdown files; Meta AI inside WhatsApp, Instagram, and Facebook does not use Soul.md or Muse's file system.

### Is Meta Muse free?

Yes—Meta offers a Free ($0) tier with a refreshing usage allowance, plus Power at $20/month (500M Muse tokens/week) and Maximum at $100/month (3B tokens/week).

### Can Muse send email or make purchases?

Meta documents actions like sending emails or making purchases as sensitive Connector actions that request your approval first, depending on the permissions you grant.

### How do I change Meta Muse's personality?

Open Assistant icon → Identity → Soul to edit Soul.md directly, or ask Muse in chat to update a communication rule and inspect the saved file. Keep a backup of the starter file before major edits.

### Can I stop Meta from training on my Muse chats?

Yes. 'Help improve our AI models' starts on by default, and you can switch it off under Settings → Data controls.

## What changed.

- December 3, 2026 Reordered sections so Meta Muse vs. Meta AI, the three files, plans, and privacy controls appear before next-step links.

- September 25, 2026 First published, checked against Meta's help center on September 25, 2026.

## Sources.

- [Meta Help Center: How to customize Muse's personality and memories](https://www.meta.com/help/artificial-intelligence/995796179982326/)

- [Meta Help Center: How to manage your Muse data](https://www.meta.com/help/artificial-intelligence/2225571704857152/)

- [Meta Help Center: How Muse handles your privacy, safety and security](https://www.meta.com/help/artificial-intelligence/1047255454427887/)

- [Meta Help Center: About Muse subscriptions](https://www.meta.com/help/subscriptions/1021145227643680/)

- [Give Meta Muse a character: the Soul.md guide](https://agent-tune.com/guides/muse-personality)

## Keep going.

- [Guide: Give Meta Muse a character: the Soul.md guide](https://agent-tune.com/guides/muse-personality)
- [Guide: Twenty Soul.md templates](https://agent-tune.com/guides/muse-soul-md-templates)
- [Guide: Muse vs ChatGPT vs Claude: where the personality lives](https://agent-tune.com/guides/muse-vs-chatgpt-vs-claude-personality)
- [Research: What personality type is Muse?](https://agent-tune.com/research/what-personality-type-is-muse)
- [Model profile: Muse Spark — personality profile](https://agent-tune.com/models/muse-spark)
- [Model profile: Muse Wonder — personality profile](https://agent-tune.com/models/muse-wonder)
