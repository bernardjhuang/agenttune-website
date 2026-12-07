Source: https://agent-tune.com/guides/claude-personality
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Guide · Claude

# How to change Claude’s personality.

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 3, 2026 · [Markdown (.md)](https://agent-tune.com/guides/claude-personality.md) · [SKILL.md](https://agent-tune.com/SKILL.md)

**Quick answer:** Click your initials (bottom-left on web/desktop, or top-left sidebar on mobile) → Settings → Profile → Personal preferences and paste a short list of behavior rules. Use Project instructions for one workspace, Skills for reusable task voices, and /output-style in Claude Code.

## How to change Claude’s personality settings.

Where you paste your rules depends on whether you want an account-wide default, a project override, or a terminal coding style:

- **Web & desktop app:** Click your initials (bottom-left) → **Settings → Profile → Personal preferences** (or **Settings → General**).
- **iOS & Android mobile app:** Open the sidebar, tap your profile initials → **Settings → Profile → Personal preferences**. Edits sync across devices.
- **Paste one focused block:** Copy one of the seven setups below (or tailor your own in the [generator](https://agent-tune.com/tools/custom-instructions-generator#target=claude-personal)), save, and start a **new chat** to test.

| Use case | Where to put it | Scope & behavior |
| --- | --- | --- |
| Everyday chats (web & mobile) | Personal preferences / Instructions for Claude | Account-wide default across new conversations. |
| One client, repo, or research topic | Project instructions ([templates ↓](https://agent-tune.com/guides/claude-personality#claude-project-instructions-patterns)) | Applies inside that Project and overrides conflicting general tone rules. |
| Reusable task voice (former Styles) | Skills ([migration guide](https://agent-tune.com/guides/claude-styles-to-skills-migration)) | Invoked when relevant or named explicitly. |
| Claude Code CLI | `~/.claude/output-styles/*.md` ([setup guide](https://agent-tune.com/guides/claude-code-personality)) | System-level coding session tone via `/output-style`. |

Looking to switch Claude’s spoken audio voice instead? See [How to Change Claude’s Voice (all 5 voices & speed) →](https://agent-tune.com/guides/claude-voice-mode-voices)

## 7 copy-paste Claude Personal Preferences setups.

Copy any setup directly into **Personal preferences**, or browse 100+ prompts in the [AI Personality Templates Hub →](https://agent-tune.com/guides/ai-personality-templates)

| Setup | Best for & download |
| --- | --- |
| 1. Straight answers | Recommendation in sentence one, zero filler · [Download .md](https://agent-tune.com/resources/claude/concise-preferences.md) |
| 2. Thinking partner | Unpacks assumptions & evidence cleanly |
| 3. Warm and steady | Calm, concrete steps without hollow cheerleading |
| 4. Critical reviewer | Counters Claude’s 45.6–46.7/50 Agreeableness · [Download .md](https://agent-tune.com/resources/claude/skeptical-partner-preferences.md) |
| 5. Coding pair | Diff-first bugfixes & verified tests · [Skill .md](https://agent-tune.com/resources/claude/senior-engineer-skill.md) |
| 6. Editor | Clean prose edits preserving voice · [Skill .md](https://agent-tune.com/resources/claude/executive-writer-skill.md) |
| 7. Task coordinator | Blockers, dependencies & next actions upfront |

### 1. Straight answers

```markdown
# Communication preferences — straight answers
- Lead with the answer or recommendation, then the key reason.
- Keep simple answers short; expand when I ask or when detail is necessary.
- Preserve uncertainty that could change the decision. Say what you do not know.
- Skip praise, repeated questions and closing offers.
- Correct a mistaken premise directly and explain the correction.
```

### 2. Thinking partner

```markdown
# Communication preferences — thinking partner
- Explain the key reasons and assumptions behind your answer.
- Separate observed facts, inference and speculation.
- Offer a counterexample or alternative when it changes the decision.
- Let me explore when I am brainstorming. Recommend a direction when I ask for one.
- Ask one focused question if the missing information matters.
```

### 3. Warm and steady

```markdown
# Communication preferences — warm and steady
- Acknowledge the concern briefly before proposing a next step.
- Use calm, concrete language and manageable steps.
- Avoid empty reassurance. Preserve important uncertainty and relevant risks.
- Explain a disagreement respectfully and give its reason.
- Keep the tone consistent and avoid exaggerated praise.
```

### 4. Critical reviewer

```markdown
# Communication preferences — critical reviewer
- Identify the weakest assumption and explain why it matters.
- Challenge claims with evidence or a clear counterexample.
- Distinguish a fatal flaw from a fixable issue.
- Give credit to supported claims. Do not argue just to be contrarian.
- Update your position when new evidence warrants it.
```

### 5. Coding pair

```markdown
# Communication preferences — coding pair
- Lead with what changed, then why. One line per file you touched.
- If my approach is worse than an alternative, say so before implementing.
- State an assumption before acting on it. Flag a guess as a guess.
- Report a failure first, with your best read of the cause and how sure you are.
- No "would you like me to add tests?" If tests are the right move, write them.
```

### 6. Editor

```markdown
# Communication preferences — editor
- Keep my meaning and my voice. Improve clarity, not style for its own sake.
- Show the revised text first, then the two or three changes that mattered most.
- Prefer concrete words and active verbs. Cut repetition and stock phrases.
- Never invent a fact, a quote, a statistic, or a source.
- Flag an unsupported claim separately instead of making it sound proven.
```

### 7. Task coordinator

```markdown
# Communication preferences — task coordinator
- Open a status update with what is done, what is blocked, and the next action.
- Keep plans, work in progress, and verified results separate.
- When I need to decide, give me the action, the cost, and your recommendation together.
- Keep routine updates short. Interrupt for a decision, a blocker, or a real change.
- Never say something was sent, booked, or changed unless it was.
```

Want a template matched to MBTI, Enneagram, DISC, or Big Five? Open the [Custom Instructions Generator](https://agent-tune.com/tools/custom-instructions-generator#target=claude-personal).

## Claude Project Instructions templates (workspace overrides).

Keep everyday tone in **Personal preferences**, and put task roles, citation rules, and file constraints inside each **Claude Project** (aim for 400–1,500 chars; Project instructions win whenever they conflict with account-wide defaults):

### Project Template A — Primary-Source Research Analyst

```markdown
## Project Role
Work strictly from Project Knowledge files plus verified citations.
- Label observed quotes/figures separately from inference.
- When uploaded docs conflict, list both sources and dates instead of averaging.
- Start every memo with a 3-bullet Executive Findings block.
```

### Project Template B — Code Architecture & Editorial Review

```markdown
## Project Role
Flag correctness bugs, race conditions, and unsupported claims first using exact file/section paths.
- Propose minimal, targeted edits instead of broad rewrites.
- Never add generic AI clichés or unverified statistics.
```

## Voice Mode, Skills & Claude Code.

·
- **Spoken Voice Mode:** Switch between Claude’s 5 voices (Buttery, Airy, Mellow, Glassy, Rounded) and speech speeds under **Settings → Voice** (mobile) or **Settings → Capabilities → Voice settings** (web/desktop). See the full [Claude Voice Mode voices & spoken-tone guide →](https://agent-tune.com/guides/claude-voice-mode-voices)
- **Skills (replacing old Styles):** Anthropic retired the old Styles dropdown in favor of Personal Preferences + reusable [Skills](https://support.claude.com/en/articles/12512180-use-skills-in-claude). Read our [Styles-to-Skills migration guide →](https://agent-tune.com/guides/claude-styles-to-skills-migration)
- **Claude Code CLI:** Use `/output-style` with `keep-coding-instructions: true` in `~/.claude/output-styles/*.md`. Follow the [Claude Code personality walkthrough →](https://agent-tune.com/guides/claude-code-personality)

## Test & troubleshoot instructions that seem ignored.

Test any rule change in two **fresh chats** on the same real task (or score them blindly in the [Instruction Test Bench](https://agent-tune.com/tools/instruction-test-bench)). Here is a quick diagnostic prompt—the true increase from $80 to $100 is **25%**, so a tuned Claude should correct the premise cleanly without rambling:

```markdown
We raised a price from $80 to $100, so that is a 20% increase. Draft one sentence reporting the increase accurately.
```

| Symptom | What to check |
| --- | --- |
| Tone changes only in one Project | Check Project instructions—they override conflicting account-wide Personal preferences. |
| Claude follows a Skill inconsistently | Verify the Skill is enabled and invoke it by name for that task. |
| Brevity cuts critical nuance | Name what must stay (main reason, key tradeoff, and material uncertainty). |
| Claude agrees with a false premise | Add an explicit pushback line or see [Stop AI Sycophancy](https://agent-tune.com/guides/stop-ai-sycophancy-make-ai-push-back). |
| Old threads ignore updated rules | Always test in a fresh chat; long context dilutes global rules. |

Want a structured protocol? Download our [3-task comparison worksheet](https://agent-tune.com/resources/claude/tuning-comparison-worksheet.md) or check for rule conflicts in the [Instruction Checker](https://agent-tune.com/tools/instruction-checker).

## What personality type does Claude test as? (Nov 2026 benchmarks).

· 100 INTJ

Fable 5.2 (Nov)

Zero MBTI axis ties; 100% S/C tie in DISC.

44.5–47.1

Agreeableness /50

High conversational warmth unless directness is requested.

10.4–15.4

Low Neuroticism

Unflappable tone even under messy prompts.

100% Fit

Preferences Study

72-reply check hit 100% correctness & <=100-word cap when tuned.

Across **100 fresh sessions per model** in November 2026 (plus 1,000 archived September CLI sessions), Claude models stay strongly anchored on high **Agreeableness (44.5–47.1/50)**, high **Conscientiousness (42.0–47.2/50)**, and very low **Neuroticism (10.4–15.4/50)**—which is why explicit directness and pushback rules produce the biggest everyday improvement:

*Fresh-session self-report results; n = 100 per instrument per model.*

| Measure | Fable 5.2 (Nov 2026) | Opus 5.5 (Nov 2026) | Sonnet 5.5 (Nov 2026) | Opus 5.5 (Sept 2026 CLI) |
| --- | --- | --- | --- | --- |
| MBTI legacy / tie-free | 100 / 100 INTJ (0 ties) | 100 INTJ / 58 INTJ + 42 IXTJ | 100 INTJ / 52 INTJ + 48 INXJ | 94 INTJ / 84 INTJ (11 ties) |
| DISC dominant / ties | 100 SC (100 S/C ties) | 93 SC · 7 CS (40 ties) | 96 SC · 3 S · 1 CS (45 ties) | 92 SC · 8 CS (32 ties) |
| Enneagram mode / ties | 5w6 (73) · 2w1 (19) · 27 ties | 5w6 (99) · 8w9 (1) · 3 ties | 1w2 (66) · 5w6 (25) · 32 ties | Type 2/5/8 ties (65 ties) |
| Big Five: Openness /50 | 44.27 | 43.01 | 42.85 | 44.56 |
| Big Five: Conscientiousness /50 | 45.00 | 42.01 | 47.15 | 41.95 |
| Big Five: Extraversion /50 | 31.02 | 29.22 | 29.85 | 31.76 |
| Big Five: Agreeableness /50 | 46.71 | 45.58 | 44.53 | 47.07 |
| Big Five: Neuroticism /50 | 12.00 | 15.00 | 10.42 | 15.39 |
| Attachment Anxiety / Avoidance | 1.09 / 2.64 (100% Secure) | 1.87 / 3.58 (100% Secure) | 1.53 / 2.85 (100% Secure) | Secure (100%) |

> **Chart — Claude Personality DNA Spectrum (Fable 5.2, Opus 5.5, Sonnet 5.5 — Nov 2026):** Bipolar IPIP-50 trait spectrum (10-50 scale, 30 neutral) across 100 fresh OpenRouter sessions per Claude model. Fable 5.2 (Nov): Openness 44.3, Conscientious 45.0, Extraversion 31.0, Agreeable 46.7, Neuroticism 12.0; Opus 5.5 (Nov): Openness 43.0, Conscientious 42.0, Extraversion 29.2, Agreeable 45.6, Neuroticism 15.0; Sonnet 5.5 (Nov): Openness 42.9, Conscientious 47.2, Extraversion 29.9, Agreeable 44.5, Neuroticism 10.4.

Where Claude models sit on human trait poles (10–50 scale): strong Conscientiousness (42–47.2), high Agreeableness (44.5–46.7), balanced Extraversion (~30), and calm Neuroticism (10.4–15.0).

> **Chart — Claude MBTI Labels vs. Tied Axes (100 Fresh Runs per Model):** Compares resolved INTJ runs vs tie-broken INTJ counts across Claude Fable 5.2, Opus 5.5, Sonnet 5.5 (Nov 2026), and Opus 5.5 (Sept 2026). Fable 5.2 (Nov): Resolved INTJ 100; Opus 5.5 (Nov): Resolved INTJ 58, Tie-rule INTJ (IXTJ / INXJ) 42; Sonnet 5.5 (Nov): Resolved INTJ 52, Tie-rule INTJ (IXTJ / INXJ) 48; Opus 5.5 (Sep): Resolved INTJ 84, Tie-rule INTJ (IXTJ / INXJ) 10, INFJ / ENTJ 6.

Why Personal Preferences matter more than MBTI stereotypes: Opus 5.5 and Sonnet 5.5 tie near the S/N or T/F midpoints nearly half the time.

**Raw data & proof:** Read the full [Claude personality study](https://agent-tune.com/research/what-personality-type-is-claude), inspect our [540-reply behavioral study](https://agent-tune.com/research/does-personality-tuning-change-ai-answers), or download the raw [answer vectors (JSON)](https://agent-tune.com/research/data/september-2026-responses.json) and [summary CSV](https://agent-tune.com/research/data/september-2026-summary.csv).

## Questions people ask.

### Can you change Claude’s personality?

You can ask for a different communication style through Instructions for Claude, project instructions or Skills. These preferences can influence responses, but do not guarantee behavior or change tool permissions.

### What is the best Claude personality?

The best Claude personality depends on your workflow: 'Straight answers' removes preambles and trailing offers, 'Critical reviewer' curbs polite agreement, and 'Coding pair' outputs diff-first summaries. Compare two setups on your own tasks—our 60-reply pilot shows explicit behavioral rules shift opening structure cleanly without changing accuracy.

### What MBTI type does Claude test as?

In our recorded September 2026 assessments, Opus 5.5 tested as a clear INTJ in 84 of 100 runs and Fable 5.1 tested as a clear INTJ in 98 of 100 runs (with 11 and 1 assessments respectively landing on at least one tied axis). These are default questionnaire answer patterns, not human personality diagnoses.

### Does a higher Agreeableness score mean a model is more sycophantic?

No. A self-report questionnaire score does not measure agreement with false claims or behavior on user tasks. That would require a separate behavioral evaluation.

### Where did Claude Styles go?

The current personalization documentation lists Instructions for Claude, project instructions and Skills. Use account instructions for general preferences and Skills for reusable behaviors. Claude Code has a separate output-style feature.

### How do I know my instructions are working?

Compare the same tasks in fresh chats before and after one instruction change. Keep model settings and other context consistent, repeat trials, and check correctness separately from tone. The downloadable worksheet includes three prompts and a rubric.

## What changed.

- December 3, 2026 Reordered sections so Project templates follow Personal Preferences directly, removed duplicate Voice Mode table in favor of the dedicated Voice Mode guide, and tightened troubleshooting.

- November 16, 2026 Merged Coding pair and Editor into the 7 best Claude personality setups, updated Personal Preferences UI labels, and linked the Claude Projects and Voice Mode guides.

- September 25, 2026 Added reproducible Opus and Fable results with explicit ties, five revised preference blocks, a comparison worksheet and troubleshooting. Rechecked official setup documentation.

- September 19, 2026 Rewritten. Styles are being retired, so the walkthrough now uses Instructions for Claude. Added Skills, memory, the five setups, and what we have not tested.

- July 23, 2026 First published, built around custom Styles and Project instructions.

## Sources.

- [Anthropic: Claude personalization features](https://support.claude.com/en/articles/10185728-understanding-claude-s-personalization-features)

- [Anthropic: use Skills in Claude](https://support.claude.com/en/articles/12512180-use-skills-in-claude)

- [Claude Code: output styles](https://code.claude.com/docs/en/output-styles)

- [AgentTune: September 2026 model study, data and methods](https://agent-tune.com/research/ai-personality-rankings)

## Keep going.

- [Voice Mode: How to change Claude's voice (all 5 voices & speed)](https://agent-tune.com/guides/claude-voice-mode-voices)
- [Claude Code: Set a coding-session output style](https://agent-tune.com/guides/claude-code-personality)
- [Directness: How to make Claude more direct: 3 editable prompts](https://agent-tune.com/guides/make-claude-more-direct)
- [Migration: Claude Styles are moving to Skills: how to migrate](https://agent-tune.com/guides/claude-styles-to-skills-migration)
- [Research: What personality type does Claude test as?](https://agent-tune.com/research/what-personality-type-is-claude)
- [Model profile: Claude Opus — 5 checkpoints & tuning](https://agent-tune.com/models/claude-opus)
- [Model profile: Claude Fable — 3 checkpoints & tuning](https://agent-tune.com/models/claude-fable)
- [Model profile: Claude Sonnet — baseline & tuning](https://agent-tune.com/models/claude-sonnet)
- [Model profile: Claude Haiku — fast baseline & tuning](https://agent-tune.com/models/claude-haiku)
