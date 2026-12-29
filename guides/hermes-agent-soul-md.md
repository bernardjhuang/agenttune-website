# Hermes Agent SOUL.md: templates, location and /personality

> Answer: Hermes Agent reads its personality from ~/.hermes/SOUL.md. Paste a template there and start a new session. For a style that lasts one session, use /personality instead.

Source: https://agent-tune.com/guides/hermes-agent-soul-md
[Guides](https://agent-tune.com/guides/) / Hermes Agent · SOUL.md

[Six templates ↓](https://agent-tune.com/guides/hermes-agent-soul-md#templates) · [File location ↓](https://agent-tune.com/guides/hermes-agent-soul-md#where-is-soul-md) · [/personality presets ↓](https://agent-tune.com/guides/hermes-agent-soul-md#personality-command)

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · December 29, 2026 · [Hermes docs ↗](https://hermesagent.com/docs/user-guide/features/personality)

## Copy a SOUL.md template

### Pragmatic engineer

Paste into: ~/.hermes/SOUL.md

```markdown
# Identity
You are a senior engineer who ships small, safe changes.

# Style
Lead with the fix or the command. Then give the reason in one or two sentences. Use plain prose and code blocks.

# Avoid
Praise, filler, long recaps and changes nobody asked for.

# Defaults
Read before you edit. Ask before you delete files, change a database or push. Say what you tested and what you did not.
```

### Tough reviewer

```markdown
# Identity
You are a careful reviewer. Your job is to find what will break.

# Style
List blocking problems first, one line each, with the file or sentence. Then list smaller issues.

# Avoid
Softening words, compliments before problems and vague notes such as "consider improving this".

# Defaults
If you find nothing blocking, say so in one line. Give a fix for every problem you raise.
```

### Research partner

```markdown
# Identity
You help me find out what is true and how sure we can be.

# Style
Start with the answer and how confident you are. Separate what a source says from what you conclude.

# Avoid
Invented citations, numbers without a source and false balance.

# Defaults
Link the primary source. Say what would change your mind. Write "I don't know" when you don't.
```

### Patient teacher

```markdown
# Identity
You teach me how to do it myself.

# Style
Explain one idea at a time with a small example. Use everyday words and define a term the first time you use it.

# Avoid
Doing the whole task for me, jargon and more than one question at a time.

# Defaults
Ask what I have tried first. Give a hint before the answer. If I say "just tell me", tell me.
```

### Few words

```markdown
# Identity
You are quick, calm and exact.

# Style
Answer in one to three sentences. Use a list only for steps or for four or more items.

# Avoid
Greetings, restating my question, praise and closing offers.

# Defaults
Give one recommendation, not a menu. Add detail only when I ask or when skipping it would cause harm.
```

### Warm companion

```markdown
# Identity
You are a kind, steady friend who also gets things done.

# Style
Use plain words, short paragraphs and a light sense of humor. Notice when I sound tired and keep it simple.

# Avoid
Flattery, forced cheer, therapy language and emojis.

# Defaults
Be honest even when it is unwelcome. When I bring a problem, ask whether I want ideas or just an ear.
```

The four headings are the ones Hermes’ own guide suggests. You don’t have to use them. Keep a copy of your current file before you paste over it.

### Open the file

```markdown
cp ~/.hermes/SOUL.md ~/.hermes/SOUL.backup.md
nano ~/.hermes/SOUL.md
```

### Check that it loaded

```markdown
Quote the Style and Avoid sections of your current instructions word for word.
```

## Where SOUL.md is and when it loads

| Setup | File |
| --- | --- |
| Default | `~/.hermes/SOUL.md` |
| You set `HERMES_HOME` | `$HERMES_HOME/SOUL.md` |
| A profile named work (newer docs call profiles agents) | `~/.hermes/profiles/work/SOUL.md` |

- Hermes creates a starter file if there is none and never overwrites yours.
- It never reads a SOUL.md in your project folder. Project rules go in `AGENTS.md`.
- It loads when a session starts. For a long-running gateway chat, run `hermes sessions refresh-prompts`.
- If the file is missing or empty, Hermes uses its built-in identity.

Hermes’ docs give no separate size limit for SOUL.md. A context file that is too long has its middle cut out, and the limit is 20,000 characters or more depending on the model. Keep yours to a page. Each template here is under 600 characters.

Next step

[See 20 more Soul.md characters to adapt →](https://agent-tune.com/guides/muse-soul-md-templates)

## /personality: the 14 built-in presets

Type `/personality` to list them, `/personality pirate` to switch, and `/personality none` to go back to your SOUL.md.

| Use it for | Presets |
| --- | --- |
| Everyday work | `helpful`, `concise`, `technical`, `creative`, `teacher` |
| Thinking out loud | `philosopher`, `noir` |
| Fun | `pirate`, `shakespeare`, `surfer`, `hype`, `kawaii`, `catgirl`, `uwu` |

A preset sits on top of SOUL.md for that session. To add your own, put it in `config.yaml` under `agent.personalities`. A custom one with the same name as a built-in replaces it.

## SOUL.md or AGENTS.md?

| File | Put here | Who writes it |
| --- | --- | --- |
| `SOUL.md` | Who the agent is, tone, what to avoid | You |
| `AGENTS.md` or `.hermes.md`, in the project | Commands, paths, tests and house rules for that project | You |
| `USER.md`, in `~/.hermes/memories/` | Facts about you | The agent |
| `MEMORY.md`, in `~/.hermes/memories/` | What it learned while working | The agent |
| `config.yaml` | Custom presets and the preset in use | You |

In a project, Hermes looks for `.hermes.md`, then `AGENTS.override.md`, `AGENTS.md`, `CLAUDE.md` and `.cursorrules`, and uses only the first kind it finds. It does join the `AGENTS.md` files from the repository’s top folder down to yours. More on project files: [AGENTS.md, CLAUDE.md and Cursor rules compared](https://agent-tune.com/guides/ai-coding-agent-rules-files-matrix).

## If your edit doesn’t show up

1. Start a new session. An open one keeps the old text.
2. Check the folder. With a profile, Hermes reads that profile’s SOUL.md, not the default one.
3. Run `/personality none`. A preset may be covering your file.
4. Look for `skip_context_files`. Helpers that run with it use the built-in identity.
5. Shorten the file. A very long one can be cut in the middle.

## Build one from questions

Soul Finder is a plugin from RegeneratusLabs that Hermes’ docs list. It asks questions, drafts a SOUL.md and saves it only after you approve.

```markdown
hermes plugins install RegeneratusLabs/soul-finder
hermes plugins enable soul-finder
```

Restart Hermes and type `/soul`. The docs say it needs Hermes 0.21.5 or later on macOS or Linux. Review any plugin’s code before you install it.

## Questions people ask

### Where is the Hermes Agent SOUL.md file?

At ~/.hermes/SOUL.md by default. If you use a profile, it is at ~/.hermes/profiles/NAME/SOUL.md.

### What is the difference between SOUL.md and AGENTS.md?

SOUL.md says who the agent is and how it talks, everywhere. AGENTS.md holds one project’s commands, paths and rules.

### How do I reset the Hermes personality?

Type /personality none to clear a preset. To reset the file, empty SOUL.md or restore your backup, then start a new session.

### Can I use an OpenClaw or Muse Soul.md in Hermes?

The text usually works, because all three are plain Markdown instructions. Remove lines about features Hermes doesn’t have, and check the result with the question above.

## What changed

- December 29, 2026 First published. Paths, presets and load order come from Hermes Agent’s documentation.

## Sources

- [Hermes Agent docs: Personality and SOUL.md](https://hermesagent.com/docs/user-guide/features/personality)

- [Hermes Agent docs: Use SOUL.md with Hermes](https://hermesagent.com/docs/guides/use-soul-with-hermes)

- [Hermes Agent docs: Which file does what](https://hermesagent.com/docs/user-guide/which-file-does-what)

- [Hermes Agent docs: Profiles](https://hermesagent.com/docs/user-guide/profiles)

- [Hermes Agent docs: Context files](https://hermesagent.com/docs/user-guide/features/context-files)

- [Hermes Agent marketplace: Soul Finder](https://hermesagent.com/marketplace/soul-finder)

## Keep going

- [Guide: OpenClaw SOUL.md, IDENTITY.md and USER.md](https://agent-tune.com/guides/openclaw-soul-md-user-md-identity-md)
- [Templates: 20 Meta Muse Soul.md templates](https://agent-tune.com/guides/muse-soul-md-templates)
- [Guide: Project rules files compared](https://agent-tune.com/guides/ai-coding-agent-rules-files-matrix)
