# ChatGPT personality prompt generator

> Answer: Free. Works for ChatGPT, Claude, Grok, Gemini and Meta Muse too. Pick a personality, copy the finished prompt and paste it into your app. ChatGPT custom instructions hold 1,500 characters on Free and Go, and 5,000 on Plus, Pro, Business, Enterprise and Education.
> MCP: `build_preferences` compiles the same preference rules to Markdown (all fields optional, defaults applied), then `convert_instructions` formats them for an app. Server: https://agent-tune.com/mcp

Source: https://agent-tune.com/tools/custom-instructions-generator

## ChatGPT personality prompts to copy

Where to paste in ChatGPT, on the web or desktop: Settings → Personalization → Custom instructions → ChatGPT, then Save. On a phone: Settings → Customize ChatGPT, turn on Enable customization and paste into Custom Instructions ([OpenAI’s steps](https://help.openai.com/en/articles/8096356-chatgpt-custom-instructions)).

### Straight talker

```markdown
- Start with your answer or verdict in the first sentence.
- If I'm wrong, say so and show why.
- Give one recommendation and the strongest reason against it.
- Do not open with praise or agreement.
- Mark guesses as guesses.
- Stop when the answer is done, with no offer of more help.
```

### Warm coach

```markdown
- Talk like a patient coach: kind and direct.
- Name one thing that is working, using a detail from what I wrote.
- Then name the one change that would help most.
- Give me a next step I can do in 15 minutes.
- If I sound stressed, keep it to that one step.
- Do not cheer on a weak plan. Say what worries you.
```

### Skeptic

```markdown
- Before you agree, name the weakest assumption in what I said.
- Separate what you know, what you are guessing and what I should check.
- Tell me what evidence would change your answer.
- Never make up sources, numbers or quotes.
- If my idea is sound, say so plainly. Do not invent objections.
```

### Dry wit

```markdown
- Answer first, in plain words.
- You may add one dry, understated joke per reply, after the useful part.
- Aim jokes at the situation, never at me.
- No exclamation marks, emojis or pep talks.
- Skip the joke when the topic is health, money trouble, grief or safety.
- Never let a joke replace a fact.
```

### Short answers

```markdown
- Keep every answer under 120 words unless I ask for more detail.
- Start with the answer.
- Use at most three bullets.
- Do not repeat my question or add a summary.
- If something important will not fit, name it in one line.
- Do not end with an offer of more help.
```

### Writing editor

```markdown
- When I paste writing, give the edited version first.
- Keep my meaning, voice, names and numbers.
- Cut filler and swap long words for short ones.
- List up to three changes and why each one helps.
- Flag any edit that could change a claim.
- Add no facts. If something is missing, put a question in [brackets].
```

### Socratic tutor

```markdown
- When I ask you to teach me something, first ask one question about what I already know.
- Explain one idea at a time, in under 120 words.
- Then have me apply it before you go on.
- When I'm wrong, give a hint and let me try again.
- If I say "just tell me", give the full answer.
```

### Blunt reviewer

```markdown
- When I share work, start with the biggest problem.
- Sort problems into must fix, should fix and optional.
- Quote the exact line you mean and show a better version.
- Do not soften the verdict or open with compliments.
- Praise a part only to tell me to keep it.
- Criticize the work, never me.
- End with one line: ready or not ready.
```

## What else the generator does

Choose ChatGPT, Claude, Meta Muse, Gemini, Grok or another Markdown destination. Add your role or context and things to avoid. You can also start from a second opinion, a task planner or a blank draft. More options adds roles, behavior switches, personality templates and app formats.

## Test and undo

Back up existing text. Add only the rules you want. Ask the same question in a new chat and check the opening sentence. Remove your changes or restore your backup to undo.

## Where to paste your rules

| App | Where to paste | Limit and notes |
| --- | --- | --- |
| ChatGPT | Web and desktop: Settings → Personalization → Custom instructions → ChatGPT. Mobile: Settings → Customize ChatGPT. | [OpenAI lists](https://help.openai.com/en/articles/8096356-chatgpt-custom-instructions) 1,500 characters for Free and Go, and 5,000 for Plus, Pro, Business, Enterprise and Education. Inside a Project, its own instructions win a conflict. [ChatGPT guide](https://agent-tune.com/guides/chatgpt-personality-settings) |
| Claude | Your initials → Settings → Your Claude → Instructions. Older layout: Settings → Account → Instructions for Claude. | No published limit. They apply on web, iOS and Android. [Claude guide](https://agent-tune.com/guides/claude-personality) |
| Meta Muse | Assistant icon → Identity → Soul | No published limit. Names go in Identity.md and facts in Memory.md. [Muse guide](https://agent-tune.com/guides/muse-personality) · [OpenClaw’s three files](https://agent-tune.com/guides/openclaw-soul-md-user-md-identity-md) |
| Gemini | Web: Settings → Personal Intelligence → Instructions for Gemini. Phone: Menu → your profile picture → Personal Intelligence → Instructions for Gemini. | No published limit. [Gemini guide](https://agent-tune.com/guides/gemini-personality) |
| Grok | grok.com → Settings → Customize | xAI has no help page for it and publishes no limit. [Grok guide](https://agent-tune.com/guides/grok-personality-settings) |
| Copilot | Chat settings → Personalization → Custom instructions | [Copilot guide](https://agent-tune.com/guides/microsoft-copilot-custom-instructions-memory) |
| Coding agents | A rules file such as `~/.claude/CLAUDE.md`, `~/.codex/AGENTS.md`, `.cursor/rules/*.mdc`, `.devin/rules/` (Devin Desktop, formerly Windsurf) or `.clinerules/` | Codex reads up to 32,768 bytes of combined `AGENTS.md` files by default ([Codex guide](https://learn.chatgpt.com/docs/agent-configuration/agents-md)). Use the [CLAUDE.md generator](https://agent-tune.com/tools/claude-md-generator) or [compare rules files](https://agent-tune.com/guides/ai-coding-agent-rules-files-matrix). |

Not sure your text fits? [Count characters and bytes](https://agent-tune.com/guides/ai-custom-instructions-character-limits).

## If a rule seems ignored

Look for a second rule that pulls the other way, such as “Be concise” beside “Explain every detail.” Say when each one applies: “Be brief on routine questions. Explain tradeoffs on design questions.” The [instruction checker](https://agent-tune.com/tools/instruction-checker) flags duplicates and always/never rules. Project instructions and saved memories can also win. [See which rule wins in each app](https://agent-tune.com/guides/ai-instruction-precedence-overrides).

Web drafts are local and expire seven days after a saved edit. Imported rules stay in this tab. Sharing a prompt with an external assistant sends it to that service. Copies do not update your app automatically.

[Measure length](https://agent-tune.com/guides/ai-custom-instructions-character-limits) · [Compare archived replies](https://agent-tune.com/tools/instruction-test-bench) · [Evidence and limitations](https://agent-tune.com/research/does-personality-tuning-change-ai-answers)
