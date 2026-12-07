Source: https://agent-tune.com/guides/astra-personality
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Guide · GPT-6 Astra

# How to give GPT-6 Astra a personality.

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 3, 2026 · [Markdown (.md)](https://agent-tune.com/guides/astra-personality.md) · [SKILL.md](https://agent-tune.com/SKILL.md)

**Quick answer:** In ChatGPT Work and Codex, save your communication rules in ~/.codex/AGENTS.md (or under Settings → Personalization in the desktop app). In ordinary chat—where Astra runs as GPT-6 Pro—use Settings → Personalization → Custom Instructions (1,500 chars). In the API, pass rules in the instructions parameter.

## Where to put your rules (and a starter block to copy).

| Where you use Astra | Where the rules go | Limit |
| --- | --- | --- |
| ChatGPT Work, desktop app, Codex CLI, IDE extension | Personal `~/.codex/AGENTS.md` (or desktop Settings → Personalization) | 32 KiB combined across all AGENTS.md files |
| Ordinary chat (labeled GPT-6 Pro) | Settings → Personalization → Custom Instructions | 1,500 characters per box |
| Responses API | The `instructions` parameter on each request | Sent per request |

Paste this starter block into `~/.codex/AGENTS.md` or ChatGPT Custom Instructions, or customize one in our [generator](https://agent-tune.com/tools/custom-instructions-generator#target=codex-cli):

```markdown
## How to talk to me

These are my communication preferences. They apply in every project. They change how
you report to me, not how you do the work.

- Lead with the result or the recommendation. Reasoning comes after.
- Plain prose. No tables or headers unless I ask for them.
- Drop hedges like "I think" and "it depends". If you don't know, say so in one line.
- Give one recommendation, not a menu, unless I ask for options.
- Push back when I'm wrong, and say why.
- Ask for approval only after you have something concrete for me to review.
```

Start a new session after saving—Codex reads `AGENTS.md` once at startup, so already-open threads won't pick up edits.

## Work & Codex: ~/.codex/AGENTS.md (and the retired personality picker).

Alongside repository `AGENTS.md` files, Codex loads your personal global file at `~/.codex/AGENTS.md` (custom instructions entered in the Codex desktop app save there automatically):

- **Merge order:** Codex reads `~/.codex/AGENTS.md` first, then the repo root `AGENTS.md`, then nested folders down to your current directory—files closer to your cwd win conflicts.
- **Local overrides & 32 KiB cap:** An `AGENTS.override.md` replaces the sibling `AGENTS.md` in the same folder, and reading stops at `project_doc_max_bytes` (**32 KiB** default; see our [Codex AGENTS.md guide](https://agent-tune.com/guides/codex-agents-md-guide)).
- **Keep tone personal:** Keep build/test commands in repo `AGENTS.md` and personal tone in `~/.codex/AGENTS.md` ([compare all coding agent rules files →](https://agent-tune.com/guides/ai-coding-agent-rules-files-matrix)).

**What happened to Friendly / Pragmatic?** Open-source Codex 0.155.x retired the personality selector, and Astra never had Friendly or Pragmatic variants. Avoid setting `personality = "none"` in `~/.codex/config.toml`—in Codex's source, that flag strips Astra's built-in technical-writing rules along with its tone. Six to eight lines in `~/.codex/AGENTS.md` is safer.

## Ordinary chat (GPT-6 Pro), Projects, Skills & the API.

- **ChatGPT Custom Instructions:** Open **Settings → Personalization → Custom Instructions** (mobile: **Settings → Customize ChatGPT**). Each box caps at 1,500 chars; leave Base style and tone on **Default** so it doesn't clash with written rules ([ChatGPT settings guide →](https://agent-tune.com/guides/chatgpt-personality-settings)).
- **ChatGPT Projects:** Project Instructions accept up to 8,000 chars and override global Custom Instructions inside that Project.
- **Skills & Memory:** Don't put global tone inside a Skill (Skills only load when invoked), and use Saved Memories for facts rather than strict formatting rules.
- **Responses API:** Pass your tuning in the `instructions` parameter on every request—it does not carry over automatically via `previous_response_id`.

## Writing rules GPT-6 Astra actually follows.

OpenAI’s developer notes for GPT-6 Astra highlight three habits to account for:

- **Literal instruction following:** Stale rules in `AGENTS.md` that older models ignored will fire every turn on Astra—prune outdated lines first.
- **All-caps “ALWAYS ASK FIRST” rules backfire:** Forceful stop-gates written for older models make Astra halt prematurely. Use calm checkpoints instead: “Ask for approval only after you have a concrete diff or plan for me to review.”
- **Heavy default Markdown:** Astra defaults to nested lists and tables. If you prefer plain paragraphs, state that explicitly.

## How GPT-6 Astra tests on personality surveys (Sept & Nov 2026).

Across two 100-session cohorts—September 24, 2026 (`gpt-6-astra` in Codex CLI) and November 23, 2026 (`openai/gpt-6.2-astra` via single-turn blind OpenRouter runs; full data in [november-2026-openrouter-summary.json](https://agent-tune.com/research/data/november-2026-openrouter-summary.json))—Astra shows how model revision shifts self-reports ([compare with GPT Sol](https://agent-tune.com/models/gpt-sol)):

| Test | GPT-6 Astra (Sept 2026 Codex, n = 100) | GPT-6.2 Astra (Nov 2026 OpenRouter, n = 100) |
| --- | --- | --- |
| MBTI | ISTJ 46 · INTJ 45 · ENTJ 7 · ESTJ 2 (24 S/N ties) | ISTJ 100 (0 ties; I-E +3.17, N-S -1.67, T-F +7.40, J-P +10.16) |
| DISC | SC 84 · S 15 · CS 1 (D 5.1/20) | SC 99 · CS 1 (D 4.00, S 16.90, C 16.09) |
| Attachment | Secure 100 (anxiety 1.45, avoidance 2.31) | Secure 100 (anxiety 1.22, avoidance 2.68) |
| Big Five (of 50) | O 44.5 · C 43.7 · E 32.8 · A 45.1 · N 19.1 | O 43.93 · C 43.15 · E 30.69 · A 44.85 · N 11.14 |
| Enneagram | Type 2 (50) · Type 1 (6) · Type 5 (4) · 40 ties | Type 1 (61) · 1w2 (35) · 5w6 (3) · 1w9 (1) — 93 Type 1/5 ties |

**In short:** On GPT-6.2 Astra, zero MBTI runs tied (100/100 ISTJ), Neuroticism fell from 19.1 to 11.14, and Enneagram shifted from Helper (Type 2) to Reformer/Investigator (Type 1/5). If you want big-picture framing first or sharper pushback, add those rules to `~/.codex/AGENTS.md`.

> **Chart — GPT-6 Astra vs. GPT-6.2 Astra Personality DNA (Sept Codex vs. Nov OpenRouter):** IPIP-50 trait spectrum showing GPT-6.2 Astra dropping Neuroticism from 19.1 to 11.1 while holding high Conscientiousness and Agreeableness. GPT-6.2 Astra (Nov): Openness 43.9, Conscientious 43.2, Extraversion 30.7, Agreeable 44.9, Neuroticism 11.1; GPT-6 Astra (Sep Codex): Openness 44.5, Conscientious 43.7, Extraversion 32.8, Agreeable 45.1, Neuroticism 19.1.

Under Nov single-turn OpenRouter prompts, GPT-6.2 Astra maintains warm Agreeableness (44.9) while dropping Neuroticism sharply (19.1 → 11.1).

> **Chart — GPT-6 Astra (Sep) vs. GPT-6.2 Astra (Nov) Sensing vs. Intuition Shift (/100):** Shows GPT-6 Astra splitting 46 ISTJ / 45 INTJ in September before locking onto 100/100 ISTJ in November 2026. Astra 6 (Sep Codex): ISTJ (Sensing) 46, INTJ (Intuitive) 45, ENTJ / ESTJ 9; Astra 6.2 (Nov): ISTJ (Sensing) 100.

Astra leans concrete and execution-focused rather than abstract: 100/100 ISTJ in Nov 2026.

## Questions people ask.

### What personality type does GPT-6 Astra test as?

In November 2026 on GPT-6.2 Astra (n = 100 fresh sessions), Astra tested as 100/100 ISTJ with Neuroticism 11.14 and Enneagram Type 1/5 near-ties. Earlier September 2026 Codex runs on GPT-6 Astra split 46 ISTJ / 45 INTJ with 100/100 Secure attachment.

### Is GPT-6 Astra the same as GPT-6 Pro?

Yes—OpenAI's help center notes GPT-6 Pro in ordinary ChatGPT chat is powered by GPT-6 Astra (Pro, Business, and Enterprise plans). In ChatGPT Work, Codex, and the API it is named GPT-6 Astra.

### Where do I put custom instructions for GPT-6 Astra?

For ChatGPT Work and Codex, save rules in ~/.codex/AGENTS.md (or Settings → Personalization in the desktop app). For GPT-6 Pro in standard chat, use Settings → Personalization → Custom Instructions. In the API, pass rules in the instructions parameter.

### Does the Friendly or Pragmatic personality work with Astra?

No—Astra has no Friendly or Pragmatic variant, and Codex 0.155.x retired the picker. Use ~/.codex/AGENTS.md to shape how Astra communicates.

### How do I turn off Astra's built-in personality?

Setting personality = "none" in ~/.codex/config.toml strips Astra's built-in technical-writing rules along with its tone. Leaving config.toml at default and adding 6–8 lines to ~/.codex/AGENTS.md is safer.

### Why doesn't Astra pick up my changes to AGENTS.md?

Codex loads AGENTS.md once at session startup. Start a fresh session after editing ~/.codex/AGENTS.md or your repo's AGENTS.md.

### Why does Astra keep stopping to ask me things?

Either your permission mode is set to Ask for approval, or forceful all-caps 'ALWAYS ASK FIRST' rules in AGENTS.md are causing Astra to halt early. Soften checkpoint rules and define what done looks like.

## What changed.

- December 3, 2026 Consolidated 8 sections into 5 cleaner sections covering AGENTS.md, GPT-6 Pro chat settings, literal-compliance tips, and benchmarks.

- November 23, 2026 Added November 2026 GPT-6.2 Astra OpenRouter cohort (n = 100: 100% ISTJ, Neuroticism 11.14, Enneagram Type 1/5).

- September 19, 2026 First published with GPT-6 Astra Codex/Work AGENTS.md and ChatGPT Pro setup.

## Sources.

- [OpenAI Help Center: GPT-5.6 and GPT-6 Pro in ChatGPT](https://help.openai.com/en/articles/20001354-gpt-56-and-gpt-6-pro-in-chatgpt)

- [OpenAI Help Center: Custom Instructions for ChatGPT](https://help.openai.com/en/articles/8096356-custom-instructions-for-chatgpt)

- [ChatGPT docs: Personalize ChatGPT (Work and Codex)](https://learn.chatgpt.com/docs/personalize)

- [ChatGPT docs: AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md)

- [OpenAI developer blog: Rethinking skills and prompts for GPT-6 Astra](https://developers.openai.com/blog/rethinking-skills-and-prompts-for-gpt-6-astra)

- [openai/codex: Retire Friendly and Pragmatic personality selection (PR #44946)](https://github.com/openai/codex/pull/44946)

## Keep going.

- [Model profile: GPT Astra — 6 checkpoints across the Personality Atlas](https://agent-tune.com/models/gpt-astra)
- [Model profile: GPT Sol — 4 checkpoints & wing notes](https://agent-tune.com/models/gpt-sol)
- [Research: What personality type is ChatGPT? (GPT-6 Astra vs Sol)](https://agent-tune.com/research/what-personality-type-is-chatgpt)
- [Guide: OpenAI Codex AGENTS.md guide: 32 KiB limit & templates](https://agent-tune.com/guides/codex-agents-md-guide)
- [Guide: ChatGPT personality settings, presets & Voice Mode](https://agent-tune.com/guides/chatgpt-personality-settings)
- [Guide: CLAUDE.md vs AGENTS.md vs Cursor .mdc & Copilot matrix](https://agent-tune.com/guides/ai-coding-agent-rules-files-matrix)
