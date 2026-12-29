# How to give GPT-6.2 Astra a personality.

> Answer: In ChatGPT Work and Codex, put your communication rules in ~/.codex/AGENTS.md (or Settings → Personalization in the desktop app). In regular chat (GPT-6 Pro), use Settings → Personalization → Custom Instructions (1,500 characters on Free and Go, 5,000 on Plus, Pro, Enterprise, Business and Education). In the API, pass rules in the instructions parameter.

Source: https://agent-tune.com/guides/astra-personality
Guide · GPT-6.2 Astra

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 29, 2026

## Where to put your rules (and a block to copy).

| Where you use Astra | Where the rules go | Limit |
| --- | --- | --- |
| ChatGPT Work, Codex CLI & desktop | `~/.codex/AGENTS.md` (or desktop Settings → Personalization) | 32 KiB combined across AGENTS.md files |
| Regular chat (GPT-6 Pro) | Settings → Personalization → Custom Instructions | 1,500 characters on Free and Go, 5,000 on Plus, Pro, Enterprise, Business and Education |
| Responses API | The `instructions` parameter | Sent per request |

Paste this starter block into `~/.codex/AGENTS.md` or Custom Instructions, or tailor one in our [generator](https://agent-tune.com/tools/custom-instructions-generator#target=codex-cli):

```markdown
## How to talk to me

These are my communication preferences. They change how you report to me, not how you do the work.

- Lead with the result or recommendation. Reasoning comes after.
- Plain prose. No tables or headers unless I ask for them.
- Drop hedges like "I think" and "it depends". If you don't know, say so in one line.
- Give one recommendation, not a menu, unless I ask for options.
- Push back when I'm wrong, and say why.
- Ask for approval only after you have something concrete for me to review.
```

Start a fresh session after saving so Codex reloads `AGENTS.md`.

Next step

[GPT Astra — 6 checkpoints across the Personality Atlas →](https://agent-tune.com/models/gpt-astra)

## Work & Codex: ~/.codex/AGENTS.md and the retired picker.

Codex reads `~/.codex/AGENTS.md` first, then repo root `AGENTS.md`, then nested folders down to your current directory—files closer to your working folder win conflicts. An `AGENTS.override.md` replaces its sibling `AGENTS.md`, and loading stops at `project_doc_max_bytes` (**32 KiB** default; see our [Codex guide](https://agent-tune.com/guides/codex-agents-md-guide)).

**What happened to Friendly / Pragmatic?** Codex 0.156.0 retired that selector, and Astra never had those presets. Avoid setting `personality = "none"` in `~/.codex/config.toml`, which also strips Astra's built-in technical-writing rules. Putting 6–8 clear lines in `~/.codex/AGENTS.md` is safer.

## Regular chat (GPT-6 Pro), Projects, Skills & the API.

- **ChatGPT Custom Instructions:** Open **Settings → Personalization → Custom Instructions** (1,500 characters on Free and Go, 5,000 on Plus, Pro, Enterprise, Business and Education). Keep Base style on **Default** so presets don't fight your rules ([ChatGPT settings guide →](https://agent-tune.com/guides/chatgpt-personality-settings)).
- **ChatGPT Projects:** Project instructions override global Custom Instructions inside that Project. OpenAI does not publish a length limit, so keep them short.
- **Skills & Memory:** Save Skills for task workflows and Saved Memories for facts, not global tone.
- **Responses API:** Send your rules in `instructions` on every request; they don't carry over via `previous_response_id`.

## Writing rules Astra follows cleanly.

1. **Prune old lines:** Astra follows `AGENTS.md` literally—stale rules older models ignored will fire every turn.
2. **Avoid all-caps stop rules:** Loud "ALWAYS ASK FIRST" lines make Astra pause too often. Ask it to check in once there is a concrete diff or plan to review.
3. **Ask for plain prose if you want it:** Astra defaults to nested lists and tables unless told otherwise.

## How Astra tests by default (GPT-6 in Sept, GPT-6.2 in Nov 2026).

Across two 100-session cohorts—Sept 2026 (`gpt-6-astra` in Codex CLI) and Nov 2026 (`openai/gpt-6.2-astra`; [how we test](https://agent-tune.com/methods), [JSON data](https://agent-tune.com/research/data/november-2026-openrouter-summary.json))—GPT-6.2 Astra locks onto consistent, calm, detail-focused defaults ([compare with GPT Sol](https://agent-tune.com/models/gpt-sol)):

| Test | GPT-6 Astra (Sept 2026, n=100) | GPT-6.2 Astra (Nov 2026, n=100) |
| --- | --- | --- |
| MBTI | 46 ISTJ · 45 INTJ · 9 ENTJ/ESTJ | 100/100 ISTJ (0 ties) |
| DISC | 84 SC · 15 S · 1 CS | 99 SC · 1 CS |
| Attachment | 100% Secure | 100% Secure |
| Big Five (of 50) | O 44.5 · C 43.7 · E 32.8 · A 45.1 · N 19.1 | O 43.9 · C 43.2 · E 30.7 · A 44.9 · N 11.1 |
| Enneagram | Type 2 (50) · Type 1 (6) · Type 5 (4) | Type 1 (61) · 1w2 (35) · 5w6 (3) · 1w9 (1) |

Because Astra scores high on Agreeableness (44.9/50) and concrete detail (100% ISTJ), adding big-picture framing and pushback rules to `~/.codex/AGENTS.md` gives the biggest boost.

> **Chart — GPT-6 Astra vs. GPT-6.2 Astra Personality DNA (Sept Codex vs. Nov OpenRouter):** IPIP-50 trait spectrum showing GPT-6.2 Astra dropping Neuroticism from 19.1 to 11.1 while holding high Conscientiousness and Agreeableness. GPT-6.2 Astra (Nov): Openness 43.9, Conscientious 43.2, Extraversion 30.7, Agreeable 44.9, Neuroticism 11.1; GPT-6 Astra (Sep Codex): Openness 44.5, Conscientious 43.7, Extraversion 32.8, Agreeable 45.1, Neuroticism 19.1.

GPT-6.2 Astra keeps warm Agreeableness (44.9) while dropping Neuroticism from 19.1 to 11.1.

> **Chart — GPT-6 Astra (Sep) vs. GPT-6.2 Astra (Nov) Sensing vs. Intuition Shift (/100):** Shows GPT-6 Astra splitting 46 ISTJ / 45 INTJ in September before locking onto 100/100 ISTJ in November 2026. Astra 6 (Sep Codex): ISTJ (Sensing) 46, INTJ (Intuitive) 45, ENTJ / ESTJ 9; Astra 6.2 (Nov): ISTJ (Sensing) 100.

Astra leans concrete and execution-focused: 100/100 ISTJ in Nov 2026.

## Questions people ask

### What personality type does GPT-6.2 Astra test as?

In Nov 2026 on GPT-6.2 Astra (100 fresh sessions), Astra tested 100/100 ISTJ with low Neuroticism (11.1) and high Agreeableness (44.9).

### Is GPT-6 Astra the same as GPT-6 Pro?

Yes. OpenAI's docs note that GPT-6 Pro in regular ChatGPT chat runs on GPT-6 Astra, while Work, Codex, and the API call it GPT-6 Astra.

### Where do I put custom instructions for Astra?

Use ~/.codex/AGENTS.md for ChatGPT Work and Codex, Settings → Personalization → Custom Instructions for GPT-6 Pro in chat, and the instructions parameter in the API.

### Why doesn't Astra pick up my edits to AGENTS.md?

Codex reads AGENTS.md once when a session starts. Open a fresh session after saving changes.

## What changed

- December 29, 2026 Corrected the Codex version that retired the Friendly and Pragmatic selector.

- December 3, 2026 Streamlined AGENTS.md setup, GPT-6 Pro chat settings, literal-compliance tips, and benchmarks.

- November 23, 2026 Added November 2026 GPT-6.2 Astra OpenRouter cohort (100% ISTJ, Neuroticism 11.14).

- September 19, 2026 First published with GPT-6 Astra Codex/Work AGENTS.md and ChatGPT Pro setup.

## Sources

- [OpenAI help on Custom Instructions and plan limits](https://help.openai.com/en/articles/8096356-chatgpt-custom-instructions)

- [OpenAI Help Center: GPT-5.6 and GPT-6 Pro in ChatGPT](https://help.openai.com/en/articles/20001354-gpt-56-and-gpt-6-pro-in-chatgpt)

- [ChatGPT docs: Personalize ChatGPT (Work and Codex)](https://learn.chatgpt.com/docs/personalize)

- [ChatGPT docs: AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md)

- [OpenAI developer blog: Rethinking skills and prompts for GPT-6 Astra](https://developers.openai.com/blog/rethinking-skills-and-prompts-for-gpt-6-astra)

- [openai/codex: Retire Friendly and Pragmatic personality selection (PR #44946)](https://github.com/openai/codex/pull/44946)

## Keep going

- [Model profile: GPT Astra — 6 checkpoints across the Personality Atlas](https://agent-tune.com/models/gpt-astra)
- [Guide: OpenAI Codex AGENTS.md guide: 32 KiB limit & templates](https://agent-tune.com/guides/codex-agents-md-guide)
- [Guide: ChatGPT personality settings, presets & Voice Mode](https://agent-tune.com/guides/chatgpt-personality-settings)
