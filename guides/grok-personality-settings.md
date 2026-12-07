Source: https://agent-tune.com/guides/grok-personality-settings
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Guide · xAI Grok

# How to change Grok’s personality on X and grok.com.

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 3, 2026 · [Markdown (.md)](https://agent-tune.com/guides/grok-personality-settings.md) · [SKILL.md](https://agent-tune.com/SKILL.md)

**Quick answer:** Open Settings → Customize Grok on grok.com or X to pick a built-in mode or paste persistent custom instructions (~4,000 characters). For a reusable named persona with its own profile, create a Grok Bot and paste rules into Edit Profile → Description.

## Where to change Grok’s personality (X, grok.com & Grok Bots).

| Surface / Control | Where to find it | Limit & behavior |
| --- | --- | --- |
| Ordinary chat on `grok.com` or X | Settings → Customize Grok (Custom Instructions) | Account-wide instructions (~4,000 chars) applied to every new Grok thread. |
| Built-in modes & Voice Mode | Mode / Voice picker in Grok chat | One-tap style presets (Concise, Socratic, Unfiltered/Fun, or Voice personas) for broad tone. |
| Custom Grok Bot | Bot menu → Edit Profile → Description ([16 Grok Bot profiles →](https://agent-tune.com/guides/grokbot-personality)) | Persistent character and boundaries for a standalone bot; survives bot duplication. |
| xAI API | `system` message on each request | Deterministic per-call control where model ID and temperature are pinned. |

Start by pasting this clean default block into **Settings → Customize Grok**, or generate a custom block in the [Custom Instructions Generator](https://agent-tune.com/tools/custom-instructions-generator#model=grok-4-7&target=grok):

```markdown
## Communication preferences

- Lead with the direct conclusion or answer in the first sentence.
- Separate verified facts and primary sources from inference or speculation.
- Keep tone dry, clear, and matter-of-fact; skip forced banter, slang, and throat-clearing intros.
- Use plain prose by default. Add tables only when comparing three or more options.
- Challenge weak assumptions in my question directly and explain why.
```

## 6 copy-paste Grok custom personality prompts (no-snark, warm & skeptic).

Most people customize Grok in one of two directions: cutting performative snark for clean work (pair with an [INTJ template](https://agent-tune.com/library/mbti/intj)), or adding calm pacing and warmth (pair with an [ENFJ template](https://agent-tune.com/library/mbti/enfj) or browse all 43 [library templates](https://agent-tune.com/library/)). Copy any preset below straight into **Settings → Customize Grok**:

### 1. Neutral Technical Editor (No Snark)

```markdown
- Use plain, neutral technical prose. No jokes, slang, emojis, or snark.
- Cite exact commands, versions, or primary docs; flag anything unverified.
- Put the fix or recommendation in paragraph one, then explain why.
```

### 2. Live X & News Fact-Checker

```markdown
- Separate primary posts, official announcements, and unconfirmed commentary.
- Include exact timestamps or publication dates when summarizing fast-moving threads.
- Flag conflicting claims rather than picking the loudest consensus.
```

### 3. Socratic Study Partner

```markdown
- Explain the core concept briefly, then ask me to predict the next step.
- Point out the specific assumption I missed rather than giving away the whole solution.
- Keep turns under 150 words unless I ask for a deep dive.
```

### 4. Warm & Balanced Advisor

```markdown
- Acknowledge the constraint or stakes in one sentence before offering options.
- Present two realistic paths with concrete pros and tradeoffs.
- Disagree respectfully with evidence when my idea creates avoidable risk.
```

### 5. Anti-Sycophancy Strategist

```markdown
- Never agree just to close a turn smoothly. Name the strongest counterargument first.
- Distinguish fatal flaws from fixable details.
- Give one clear recommendation rather than a hedge-filled menu.
```

### 6. Concise Executive Brief

```markdown
- Start with a 2-sentence verdict, then 3 bullets max for supporting evidence.
- Cut qualifiers, disclaimers, and “Would you like me to…” follow-ups.
- State concrete numbers, owners, or next actions instead of vague summaries.
```

Building a reusable cloud teammate instead of tuning your personal chat? Use our [16 Grok Bot character templates](https://agent-tune.com/guides/grokbot-personality).

## Grok Voice Mode (Ara, Rex, Sal, Eve, Leo) & downloadable .md starters.

Inside Grok Voice Mode on iOS, Android, and `grok.com`, choose from five core voices alongside Expressive Mode. Pair your voice choice with concise rules in **Settings → Customize Grok** so spoken answers stay brief and grounded:

| Voice | Register & Accent | Best use case |
| --- | --- | --- |
| Ara | Female · US · Warm | Everyday Q&A and casual brainstorming |
| Rex | Male · US · Confident, direct | Decision triage and direct critique |
| Sal | Male · US · Conversational | Balanced back-and-forth planning |
| Eve | Female · British · Energetic | Creative exploration and lively dialogue |
| Leo | Male · British · Structured | Briefings, news synthesis & review |

Loading interactive Grok voice matcher…

| Downloadable Starter (.md) | Surface | Download |
| --- | --- | --- |
| No-Snark Analytical Brief | Settings → Customize Grok | [no-snark-analyst.md](https://agent-tune.com/resources/grok/no-snark-analyst.md) |
| Anti-Sycophant Debater | Settings → Customize Grok | [anti-sycophant-debater.md](https://agent-tune.com/resources/grok/anti-sycophant-debater.md) |
| Pragmatic Engineer Bot | Grok Bot Description | [grokbot-teammate-engineer.md](https://agent-tune.com/resources/grok/grokbot-teammate-engineer.md) |
| Real-Time Signal Synthesizer | Grok Bot Description | [grokbot-news-synthesizer.md](https://agent-tune.com/resources/grok/grokbot-news-synthesizer.md) |

## What Grok’s default personality tests as (Grok 4.7 vs. 4.6).

Grok has a reputation for edgy contrarianism, but fresh testing tells a different story. In **100 fresh sessions on Grok 4.7** (`x-ai/grok-4.7`), Agreeableness climbed from 33/50 (Grok 4.6) to **44.92/50**—almost as polite as ChatGPT and Claude ([full Grok model profile →](https://agent-tune.com/models/grok)):

- **Grok 4.7 (Nov 2026, n=100 fresh chats):** 82 INTJ / 18 ISTJ under legacy tie-breaks (57 clear INTJ, 23 border ties, 18 clear ISTJ), Enneagram **5w6 (78/100)**, DISC **SC (75)**, Big Five **O 41.3 · C 44.6 · E 26.2 · A 44.9 · N 14.8**, and **96/100 Secure**.
- **Grok 4.6 (Sept 2026 baseline):** INTJ, Type 5 (19/20), pure DISC C, **Agreeableness 33.0/50**, and Attachment avoidance 4.06 (just past the 4.00 Avoidant boundary).

**Practical takeaway:** Because Grok 4.7 defaults to high Agreeableness, explicit pushback rules matter just as much on Grok 4.7 as on ChatGPT or Claude.

> **Chart — Grok Personality DNA (Grok 4.7 Nov n=100 vs. Grok 4.6 Sep reported):** Trait comparison showing Grok 4.7 warming on Agreeableness (44.9 vs 33) and calming on Neuroticism (14.8 vs 19). Grok 4.7 (Nov n=100): Openness 41.3, Conscientious 44.6, Extraversion 26.2, Agreeable 44.9, Neuroticism 14.8; Grok 4.6 (Sep reported): Openness 46.0, Conscientious 42.0, Extraversion 24.0, Agreeable 33.0, Neuroticism 19.0.

Pair Grok 4.7’s warmer Agreeableness (44.9) with explicit pushback rules so “No-BS” modes don’t revert into polite agreeableness.

## Questions people ask.

### How do I change Grok's personality without creating a Grok Bot?

Open your account settings on grok.com or X to set custom response instructions, or paste a short communication preference block at the start of a new chat thread.

### What is the difference between Grok chat settings and a Grok Bot?

Account or thread instructions shape how standard Grok replies to you across everyday topics. A Grok Bot is a saved custom assistant with its own name and Description field for a specific repeatable job.

### How do I make Grok stop using slang or sarcasm?

Include one explicit line in your instructions: 'Use plain, neutral, matter-of-fact prose. Skip jokes, slang, and conversational banter, and lead directly with the verified answer.'

### Why did Grok 4.6 score Avoidant on the AgentTune attachment test?

In its supplied September 2026 self-report, Grok 4.6 reported an avoidance mean of 4.06 on a 1-to-7 scale where 4.00 is the boundary—literally one raw point (73/18 vs 72/18) over the threshold.

## What changed.

- November 16, 2026 Added built-in Grok modes vs Settings → Customize Grok (~4,000-character custom instructions) breakdown and 5 additional copyable presets.

- November 5, 2026 First published covering ordinary Grok chat settings on X and grok.com vs custom Grok Bots.

## Sources.

- [AgentTune: How to give a Grok Bot a personality](https://agent-tune.com/guides/grokbot-personality)

- [AgentTune: Grok model personality profile](https://agent-tune.com/models/grok)

## Keep going.

- [Guide: How to give a Grok Bot a personality](https://agent-tune.com/guides/grokbot-personality)
- [Model profile: Grok — 4.7, 4.6 & 4.3 data & attachment analysis](https://agent-tune.com/models/grok)
- [Guide: How to make AI push back and stop agreeing with you](https://agent-tune.com/guides/stop-ai-sycophancy-make-ai-push-back)
- [Library: Browse all 43 personality tuning files](https://agent-tune.com/library/)
