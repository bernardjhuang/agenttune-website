# How to change Claude’s personality

> Answer: Paste into: Claude → your initials → Settings → Your Claude → Instructions

Source: https://agent-tune.com/guides/claude-personality
[Guides](https://agent-tune.com/guides/) / Claude

## Try one preference

### Get a direct answer

```markdown
Give me your recommendation first. Explain the main reason in one sentence. If you’re unsure, say what would change your answer.
```

[All 7 ↓](https://agent-tune.com/guides/claude-personality#five-claude-personality-setups-to-try)

### Keep my writing voice

```markdown
Return the edited paragraph first. Keep my voice and meaning. Flag claims that need a source.
```

[All 7 ↓](https://agent-tune.com/guides/claude-personality#five-claude-personality-setups-to-try)

### Ask for pushback

```markdown
Name the weakest assumption in my plan. Give one reason it might fail and a small test I can run before committing.
```

[All 7 ↓](https://agent-tune.com/guides/claude-personality#five-claude-personality-setups-to-try)

In our test, one set of brevity rules made Claude Fable 5.2 write more. [See what made replies shorter](https://agent-tune.com/guides/make-claude-more-direct#when-claude-wrote-more).

Open your initials → Settings → Your Claude → Instructions. Paste one rule, save it and start a new chat.

[Match one of 7 prompts to your job ↓](https://agent-tune.com/guides/claude-personality#five-claude-personality-setups-to-try) · [Rules for one Project](https://agent-tune.com/guides/claude-personality#claude-project-instructions-patterns)

Want a different sound? [Change Claude’s spoken voice](https://agent-tune.com/guides/claude-voice-mode-voices).

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · December 29, 2026 · [Claude help ↗](https://support.claude.com/en/articles/10185728-use-claude-s-personalization-features)

## Claude Instructions (personal preferences): 7 examples

On web, desktop or mobile, paste one block into **Instructions** (older layout: Settings → Account → Instructions for Claude; once called personal preferences). Save your current settings first so you can undo the change. You can also [write your own rules](https://agent-tune.com/tools/custom-instructions-generator#target=claude-personal).

| You want | Use | What you should see first |
| --- | --- | --- |
| The answer first, no filler | [1. Straight answers](https://agent-tune.com/guides/claude-personality#claude-straight-answers) | A yes, a no or a recommendation |
| Your reasoning checked | [2. Thinking partner](https://agent-tune.com/guides/claude-personality#claude-thinking-partner) | Facts kept apart from guesses |
| A calm tone for a worry | [3. Warm and steady](https://agent-tune.com/guides/claude-personality#claude-warm-and-steady) | One line about the concern, then steps |
| Flaws found in a plan | [4. Critical reviewer](https://agent-tune.com/guides/claude-personality#claude-critical-reviewer) | The weakest assumption |
| Help with code | [5. Coding pair](https://agent-tune.com/guides/claude-personality#claude-coding-pair) | What changed, file by file |
| Edits that keep your voice | [6. Editor](https://agent-tune.com/guides/claude-personality#claude-editor) | The revised text |
| Status updates | [7. Task coordinator](https://agent-tune.com/guides/claude-personality#claude-task-coordinator) | Done, blocked and next |

### 1. Straight answers (Download .md)

Paste into: Claude → your initials → Settings → Your Claude → Instructions

```markdown
# Communication preferences — straight answers
- Lead with the answer or recommendation, then the key reason.
- Keep simple answers short; expand when asked or when detail changes the choice.
- State what you don't know plainly instead of guessing.
- Skip praise, repeated questions, and closing offers.
- Correct mistaken premises directly and explain why.
```

### 2. Thinking partner

```markdown
# Communication preferences — thinking partner
- Explain the key assumptions behind your answer.
- Separate observed facts, inferences, and guesses.
- Offer a counterexample or alternative when it changes the decision.
- Ask one focused question if missing context would change the answer.
```

### 3. Warm and steady

```markdown
# Communication preferences — warm and steady
- Acknowledge the concern briefly before suggesting a next step.
- Use calm, concrete language and manageable steps.
- Skip hollow reassurance; be honest about real uncertainty and risks.
- Explain disagreements respectfully with clear reasoning.
```

### Show 4 more setups

### 4. Critical reviewer (Download .md)

```markdown
# Communication preferences — critical reviewer
- Name the weakest assumption first and explain why it matters.
- Challenge claims with evidence or a clear counterexample.
- Separate fatal flaws from easy fixes.
- Give credit where evidence holds; update your view when new facts arrive.
```

### 5. Coding pair (Skill .md)

```markdown
# Communication preferences — coding pair
- Lead with what changed and why—one line per file touched.
- Flag a better approach before writing code if mine has flaws.
- Report failures first with root cause; never claim tests passed without running them.
- Write tests when needed instead of asking "would you like me to add tests?"
```

### 6. Editor (Skill .md)

```markdown
# Communication preferences — editor
- Keep my meaning and voice; improve clarity, not style for its own sake.
- Show the revised text first, then the 2–3 edits that mattered most.
- Never invent facts, quotes, or stats; flag unsupported claims separately.
```

### 7. Task coordinator

```markdown
# Communication preferences — task coordinator
- Open status updates with done, blocked, and next action.
- When I need to decide, give the action, cost, and recommendation together.
- Keep routine updates short; never claim something was sent or done unless it was.
```

Next step

[How to change Claude's voice (voice and mobile speed) →](https://agent-tune.com/guides/claude-voice-mode-voices)

## Instructions for one Claude Project

Open the Project you want to change and add the rules to its instructions. Keep preferences for all chats in your Instructions. Use a Project for a client’s writing style or a team’s review checklist.

### Project A — Primary-Source Research

Paste into: Claude → your Project → Project instructions

```markdown
Work strictly from Project Knowledge files and verified citations.
- Separate observed quotes/figures from inference.
- When docs conflict, list both sources and dates instead of averaging.
- Start memos with 3 key findings.
```

### Project B — Code & Editorial Review

```markdown
Flag correctness bugs, race conditions, and unsupported claims first with exact paths.
- Propose minimal, targeted edits instead of broad rewrites.
- Never add generic filler or unverified stats.
```

## Voice Mode, Skills and Claude Code

·
- **Voice Mode:** Open **Settings → Capabilities → Voice settings** on the web or use the gear during a mobile voice chat ([Voice guide →](https://agent-tune.com/guides/claude-voice-mode-voices)).
- **Skills:** Use a [Skill](https://support.claude.com/en/articles/12512180-use-skills-in-claude) for one kind of task, such as a memo or a changelog. Keep everyday tone in Instructions. If you used the old Styles menu, see [where each style fits now](https://agent-tune.com/guides/claude-styles-to-skills-migration).
- **Claude Code:** Run `/output-style concise` to try one of its four built-in styles besides Default. For your own wording, [save a style file](https://agent-tune.com/guides/claude-code-personality) or [browse 43 ready-made styles](https://agent-tune.com/output-styles/). For project rules, [generate a CLAUDE.md](https://agent-tune.com/tools/claude-md-generator).

## Test and fix ignored rules

Ask the same question in two new chats, before and after saving your rules. [Compare the replies blind](https://agent-tune.com/tools/instruction-test-bench#compare). Does Claude correct the percentage and still give you a single sentence?

```markdown
We raised a price from $80 to $100, so that is a 20% increase. Draft one sentence reporting the increase accurately.
```

The increase is **25%**. Divide the $20 increase by the original $80 price.

- **Ignored inside one Project?** Project instructions override conflicting global Instructions.
- **Old chats ignore new rules?** Always test in a fresh chat—long threads anchor old habits.
- **Rules clash?** Check drafts in the [Instruction Checker](https://agent-tune.com/tools/instruction-checker) or download our [comparison worksheet](https://agent-tune.com/resources/claude/tuning-comparison-worksheet.md).

## What personality type does Claude test as? (100-chat test, Nov 2026)

· 100 INTJ

Fable 5.2 (Nov)

Zero MBTI axis ties; 100% S/C tie in DISC.

44.5–46.7

Agreeableness /50

Mean scores across the three models.

10.4–15.0

Neuroticism /50

Mean scores on the same questionnaires.

42 and 48

Tied answers

Opus tied on S/N in 42 runs. Sonnet tied on T/F in 48.

We recorded 100 fresh OpenRouter runs per model in November 2026. A later run of 50 chats per model, used on [the Claude results page](https://agent-tune.com/research/what-personality-type-is-claude), had Opus and Sonnet each tied on at least one letter in 29 of 50 chats and Fable INTJ in all 50. These numbers describe how each model answered a questionnaire. To check whether a preference helps, try it on a task you actually do.

| Measure | Fable 5.2 | Opus 5.5 | Sonnet 5.5 |
| --- | --- | --- | --- |
| MBTI | 100 INTJ | 58 INTJ · 42 ties | 52 INTJ · 48 ties |
| DISC | 100 SC | 93 SC · 7 CS | 96 SC · 3 S · 1 CS |
| Big Five (O / C / E / A / N) | 44.3 / 45.0 / 31.0 / 46.7 / 12.0 | 43.0 / 42.0 / 29.2 / 45.6 / 15.0 | 42.9 / 47.2 / 29.9 / 44.5 / 10.4 |
| Attachment | 100% Secure | 100% Secure | 100% Secure |

> **Chart — Claude Personality DNA Spectrum (Fable 5.2, Opus 5.5, Sonnet 5.5 — Nov 2026):** Bipolar IPIP-50 trait spectrum (10-50 scale, 30 neutral) across 100 fresh OpenRouter sessions per Claude model. Fable 5.2 (Nov): Openness 44.3, Conscientious 45.0, Extraversion 31.0, Agreeable 46.7, Neuroticism 12.0; Opus 5.5 (Nov): Openness 43.0, Conscientious 42.0, Extraversion 29.2, Agreeable 45.6, Neuroticism 15.0; Sonnet 5.5 (Nov): Openness 42.9, Conscientious 47.2, Extraversion 29.9, Agreeable 44.5, Neuroticism 10.4.

Claude models sit high on Conscientiousness (42–47.2) and Agreeableness (44.5–46.7) with very calm Neuroticism (10.4–15.0).

> **Chart — Clear MBTI Type or a Tied Letter, by Claude Version (%):** Share of 100 fresh chats per model that gave a clear INTJ, gave INTJ only after breaking a tie on one letter, or gave another type. Fable 5.2 (Nov): Clear INTJ 100; Opus 5.5 (Nov): Clear INTJ 58, Tied on a letter 42; Sonnet 5.5 (Nov): Clear INTJ 52, Tied on a letter 48; Opus 5.5 (Sep): Clear INTJ 84, Tied on a letter 10, INFJ or ENTJ 6.

Opus tied on Sensing versus Intuition in 42 runs. Sonnet tied on Thinking versus Feeling in 48.

For the November results above, see the [OpenRouter summary](https://agent-tune.com/research/data/november-2026-openrouter-summary.json), [raw replies](https://agent-tune.com/research/data/november-2026-openrouter-responses.json) and [methods](https://agent-tune.com/methods). The comparison row uses the [September study](https://agent-tune.com/research/data/september-2026-summary.csv).

The [Claude model profiles](https://agent-tune.com/research/what-personality-type-is-claude) use a separate sample of 50 November chats for each of these three versions. Compare scores within each sample.

For political answers and rule-following too, see [Claude behavior statistics](https://agent-tune.com/stats/claude).

## Questions people ask

### Can you change Claude’s personality?

Yes. Use Instructions for everyday tone, Project instructions for one workspace, and Skills for repeatable writing formats.

### What is the best Claude personality setup?

Straight answers cuts filler and trailing offers, Critical reviewer dials back polite agreement, and Coding pair puts diffs and verified tests first.

### What MBTI type does Claude test as?

Fable 5.2 tested 100/100 INTJ in Nov 2026, while Opus 5.5 and Sonnet 5.5 split between INTJ and close axis ties.

### Where did Claude Styles go?

Anthropic turned custom styles into Skills, switched off until you turn them on, and removed the Concise, Explanatory and Formal styles. Put everyday tone in Instructions. Claude Code still has /output-style.

## What changed

- December 29, 2026 Named the 7 examples by their old name, personal preferences, as well as Instructions. Said more exactly what happened to Styles.

- December 22, 2026 Added a table that matches each of the 7 prompts to a job and the first thing to look for. Updated the Skills and Claude Code notes to match Anthropic’s current help pages.

- December 13, 2026 Separated written preferences, Project instructions and spoken voice settings. Linked the directness tests.

- December 3, 2026 Streamlined the 7 setups, Project templates, and Nov 2026 benchmark summary.

- November 16, 2026 Merged Coding pair and Editor into the 7 Claude setups and updated Personal Preferences paths.

- September 25, 2026 Added reproducible Opus and Fable results and troubleshooting worksheet.

- September 19, 2026 Updated walkthrough from retired Styles to Personal Preferences and Skills.

- July 23, 2026 First published.

## Sources

- [Anthropic: Claude personalization features](https://support.claude.com/en/articles/10185728-use-claude-s-personalization-features)

- [Anthropic: Styles are moving to skills (archived July 10, 2026)](https://web.archive.org/web/20260710101210/https://support.claude.com/en/articles/10181068-styles-are-moving-to-skills)

- [Anthropic: use Skills in Claude](https://support.claude.com/en/articles/12512180-use-skills-in-claude)

- [Claude Code: output styles](https://code.claude.com/docs/en/output-styles)

- [AgentTune: September 2026 model study, data and methods](https://agent-tune.com/research/ai-personality-rankings)

## Keep going

- [Voice Mode: How to change Claude's voice (voice and mobile speed)](https://agent-tune.com/guides/claude-voice-mode-voices)
- [Claude Code: Set a coding-session output style](https://agent-tune.com/guides/claude-code-personality)
- [Directness: How to make Claude more direct: 3 editable prompts](https://agent-tune.com/guides/make-claude-more-direct)

## Try it yourself

- [**Choose a Claude voice** Compare pace, clarity and listening comfort.](https://agent-tune.com/guides/claude-voice-comparison)
