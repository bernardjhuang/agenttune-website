Source: https://agent-tune.com/guides/grok-personality-settings
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Guide · xAI Grok

# How to change Grok’s personality on X and grok.com.

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 12, 2026 ·

**Quick answer:** Open Settings → Customize Grok on grok.com or X to pick a built-in mode or paste custom instructions (~4,000 characters). For a named assistant with its own profile, create a Grok Bot and paste rules into Edit Profile → Description.

## Where to change Grok’s personality (X, grok.com & Grok Bots).

| Surface | Where to find it | Behavior |
| --- | --- | --- |
| `grok.com` or X chat | Settings → Customize Grok | Global rules (~4,000 chars) for every new chat. |
| Built-in modes & Voice | Mode / Voice picker in chat | One-tap presets (Concise, Socratic, Fun, or Voice personas). |
| Custom Grok Bot | Bot menu → Edit Profile → Description ([16 profiles →](https://agent-tune.com/guides/grokbot-personality)) | Persistent character for a standalone bot. |
| xAI API | `system` message per request | Per-call prompt ([API & agent tools →](https://agent-tune.com/agents)). |

Paste this starter into **Settings → Customize Grok**, or tailor it in the [Custom Instructions Generator](https://agent-tune.com/tools/custom-instructions-generator#model=grok-4-7&target=grok):

```markdown
## Communication preferences

- Lead with the direct answer in sentence one.
- Separate verified facts from speculation.
- Keep tone clear and matter-of-fact; skip forced banter and intros.
- Use plain prose; add tables only when comparing 3+ options.
- Challenge weak assumptions directly and explain why.
```

## 6 copy-paste Grok custom personality prompts.

Copy any preset into **Settings → Customize Grok** (or browse all 43 [library templates](https://agent-tune.com/library/)):

### 1. Neutral Technical Editor

```markdown
- Plain, neutral technical prose. No jokes, slang, emojis, or snark.
- Cite exact commands or primary docs; flag anything unverified.
- Put the fix in paragraph one, then explain why.
```

### 2. Live X & News Fact-Checker

```markdown
- Separate official announcements from commentary and rumors.
- Include exact timestamps or dates on fast-moving news.
- Flag conflicting claims rather than picking the loudest view.
```

### 3. Socratic Study Partner

```markdown
- Explain the core idea briefly, then ask me to predict the next step.
- Point out the assumption I missed instead of giving away the full answer.
- Keep turns under 150 words unless I ask for more.
```

### 4. Warm & Balanced Advisor

```markdown
- Note my constraint in one sentence before giving options.
- Show two realistic paths with concrete tradeoffs.
- Disagree respectfully with evidence when my idea adds avoidable risk.
```

### 5. Anti-Sycophancy Strategist

```markdown
- Never agree just to be polite. Name the strongest counterargument first.
- Separate fatal flaws from minor fixes.
- Give one clear pick instead of a hedged menu.
```

### 6. Concise Executive Brief

```markdown
- Start with a 2-sentence verdict, then 3 bullets max for evidence.
- Cut qualifiers, disclaimers, and closing offers.
- State exact numbers, owners, or next actions.
```

## Grok Voice Mode (Ara, Rex, Sal, Eve, Leo) & .md downloads.

Pick from five core voices in Grok Voice Mode on iOS, Android, and `grok.com`:

| Voice | Style & Accent | Best for |
| --- | --- | --- |
| Ara | Female · US · Warm | Everyday Q&A |
| Rex | Male · US · Direct | Decisions and critique |
| Sal | Male · US · Conversational | Back-and-forth planning |
| Eve | Female · British · Energetic | Creative brainstorming |
| Leo | Male · British · Structured | Briefings & reviews |

Loading interactive Grok voice matcher…

Downloads: [no-snark-analyst.md](https://agent-tune.com/resources/grok/no-snark-analyst.md) · [anti-sycophant-debater.md](https://agent-tune.com/resources/grok/anti-sycophant-debater.md) · [grokbot-teammate-engineer.md](https://agent-tune.com/resources/grok/grokbot-teammate-engineer.md) · [grokbot-news-synthesizer.md](https://agent-tune.com/resources/grok/grokbot-news-synthesizer.md)

## What Grok’s default personality tests as (Grok 4.7 vs. 4.6).

Grok has a reputation for sarcasm, yet across **100 fresh chats** ([Grok profile →](https://agent-tune.com/models/grok) · [how we tested](https://agent-tune.com/methods)), Grok 4.7's Agreeableness jumped from 33/50 (Grok 4.6) to **44.9/50**—nearly as polite as ChatGPT and Claude. So explicit pushback rules matter just as much on Grok 4.7 as on peers.

- **Grok 4.7 (Nov 2026, n=100):** 82 INTJ / 18 ISTJ, Enneagram **5w6 (78)**, DISC **SC (75)**, Big Five **O 41.3 · C 44.6 · E 26.2 · A 44.9 · N 14.8**, **96/100 Secure**.
- **Grok 4.6 (Sept 2026):** INTJ, Type 5, DISC C, **Agreeableness 33.0/50**, Avoidance 4.06.

> **Chart — Grok Personality DNA (Grok 4.7 Nov n=100 vs. Grok 4.6 Sep reported):** Trait comparison showing Grok 4.7 warming on Agreeableness (44.9 vs 33) and calming on Neuroticism (14.8 vs 19). Grok 4.7 (Nov n=100): Openness 41.3, Conscientious 44.6, Extraversion 26.2, Agreeable 44.9, Neuroticism 14.8; Grok 4.6 (Sep reported): Openness 46.0, Conscientious 42.0, Extraversion 24.0, Agreeable 33.0, Neuroticism 19.0.

Pair Grok 4.7’s higher Agreeableness (44.9) with explicit pushback rules so it doesn’t default to polite agreement.

## Questions people ask

### How do I change Grok's personality without creating a Grok Bot?

Open Settings → Customize Grok on grok.com or X to set account-wide rules, or paste a short communication block at the start of a new chat.

### What is the difference between Grok settings and a Grok Bot?

Settings → Customize Grok shapes how standard Grok replies across everyday chats. A Grok Bot is a saved cloud assistant with its own name and Description.

### How do I make Grok stop using slang or sarcasm?

Add one line: 'Use plain, neutral prose. Skip jokes, slang, and banter, and lead with the verified answer.'

### Why did Grok 4.6 score Avoidant on the attachment test?

In its September 2026 self-report, Grok 4.6 scored 4.06 on a 1-to-7 avoidance scale where 4.00 is the cutoff—one point over the line.

## What changed

- November 16, 2026 Added built-in Grok modes vs Settings → Customize Grok (~4,000-character custom instructions) breakdown and 5 additional copyable presets.

- November 5, 2026 First published covering ordinary Grok chat settings on X and grok.com vs custom Grok Bots.

## Sources

- [AgentTune: How to give a Grok Bot a personality](https://agent-tune.com/guides/grokbot-personality)

- [AgentTune: Grok model personality profile](https://agent-tune.com/models/grok)

## Keep going

- [Guide: How to give a Grok Bot a personality](https://agent-tune.com/guides/grokbot-personality)
- [Model profile: Grok — 4.7, 4.6 & 4.3 data & analysis](https://agent-tune.com/models/grok)
- [Guide: How to make AI push back and stop agreeing with you](https://agent-tune.com/guides/stop-ai-sycophancy-make-ai-push-back)
