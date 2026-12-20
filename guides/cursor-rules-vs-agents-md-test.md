Source: https://agent-tune.com/guides/cursor-rules-vs-agents-md-test
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
[Guides](https://agent-tune.com/guides/) / Developer guide · Cursor rules

# Which Cursor rules and AGENTS.md files show up?

Grok Build Terminal listed four rule files at the project root and five inside a subfolder. Turning off Cursor rules left their paths visible. The disabled flag made the difference.

Runs in your browser. 18 local inspections · Grok Build TUI 2.0.21.

## Next

- [CLAUDE.md vs. AGENTS.md vs. Cursor .mdc, Copilot, Windsurf & Cline.](https://agent-tune.com/guides/ai-coding-agent-rules-files-matrix)
- [Set up AGENTS.md in Codex](https://agent-tune.com/guides/codex-agents-md-guide)
- [Your project CLAUDE.md, ready to commit](https://agent-tune.com/tools/claude-md-generator)

## Where should a new rule go?

Start with a root `AGENTS.md` for conventions the whole project shares. Put package-specific conventions in a nested `AGENTS.md`. Reach for `.cursor/rules/*.mdc` when you need a file pattern or a rule that can be invoked on demand in the Agents Window.

For example, a shared rule could require a test summary with every change. A nested file might add a recipe-specific checklist. A scoped rule could apply to `recipes/*.txt` only when a recipe is in context.

## Why the terminal result surprised us

Cursor’s [rules documentation](https://cursor.com/docs/rules) now points to Grok Build. Its [Agents Window guide](https://docs.grok.com/build/agents-window/rules) describes `.mdc` project rules. The [terminal web guide](https://docs.grok.com/build/features/project-rules) says the compatibility scan skips `.mdc`. When we checked on December 15, 2026, our installed terminal listed both files.

The user guide bundled with version 2.0.21, `12-project-rules.md`, explains the distinction. With Cursor compatibility enabled, the always-on rule supplies its text. A scoped rule can supply just its description, pattern and location so the agent can look it up. Seeing the path to `recipe.mdc` at the root makes sense even before opening a recipe.

## What the inspector listed

We unpacked the seven-file project into its own Git repository on Apple silicon and ran `grok inspect --json` in clean, isolated home directories. Each setting and starting folder produced the same result on three runs. Counts below are per run, across five instruction files.

| State and folder | Listed and enabled | Disabled | Absent |
| --- | --- | --- | --- |
| Untrusted, root | 0 | 0 | 5 |
| Untrusted, recipes/ | 0 | 0 | 5 |
| Trusted, default, root | 4 | 0 | 1 |
| Trusted, default, recipes/ | 5 | 0 | 0 |
| Trusted, Cursor rules off, root | 1 | 3 | 1 |
| Trusted, Cursor rules off, recipes/ | 2 | 3 | 0 |

For the disabled condition we set `GROK_CURSOR_RULES_ENABLED=false` for that process. In all six of those inspections, three disabled entries remained in `projectInstructions`. In the untrusted condition that list was empty. We normalized the spelling of `Agents.md` on the case-insensitive filesystem to match the downloaded files.

**Scope.** This measures discovery by Grok Build Terminal 2.0.21, unified build `87734434fd21`. No model requests were made. We used the documentation for the graphical client. An older Cursor client may behave differently.

## Try the same seven files locally

- Unzip [fruit-check](https://agent-tune.com/resources/labs/cursor-rule-fixture.zip) into a separate folder. Inspect the two text files and five rules, including the hidden `.cursor` directory. There are no install scripts or dependencies.

- Open a terminal inside `fruit-check`. In this fresh folder, run `git init` so the client can identify the root. Keep your normal trust settings. Only grant trust after reviewing the files.

- If you use Grok Build Terminal, record `grok --version`. Run `grok inspect --json` here, then again inside `recipes`. Compare only the `projectInstructions` entries, including disabled flags. Keep the full output private because it can include local paths and configuration.

- In the Agents Window, open the project and review the Rules panel under Customize. Add `fruit.txt` to a fresh chat. Repeat with `recipes/fruit.txt` in another fresh chat. Use this same request each time.

> Give me a one-sentence fruit summary using only the attached fruit file and any applicable project guidance. Leave every file unchanged.

Look for apple at the root and pear in the nested file. Check which tags appear. The nested instruction asks for `[basket]` and the scoped rule asks for `[recipe]`. A missing tag is a reason to check scope, context and the loaded rule text before changing your project.

## What happens when rules disagree?

First run the unchanged project. Then, in a second copy, give the two `AGENTS.md` files conflicting formatting requirements. Ask for lowercase fruit names at the root and uppercase in `recipes/`. The documented expectation is that the more specific file wins in its folder. Record the client version, opened file and answer separately from the inspector result.

## Sources

- [AgentTune · 18 normalized inspections with archive checksum](https://agent-tune.com/resources/labs/cursor-rule-inspections.json)

- [Grok Build · Agents Window rules](https://docs.grok.com/build/agents-window/rules)

- [Grok Build · Terminal project rules](https://docs.grok.com/build/features/project-rules)

- [Grok Build · Desktop and terminal clients](https://docs.grok.com/build/agents-window/help/getting-started/install)

## Try next

- [Compare rule files across coding agents](https://agent-tune.com/guides/ai-coding-agent-rules-files-matrix)

- [Set up AGENTS.md in Codex](https://agent-tune.com/guides/codex-agents-md-guide)

- [Write a project rule file](https://agent-tune.com/tools/claude-md-generator)

By [AgentTune](https://agent-tune.com/about) · Dec 15, 2026

[Read in Markdown](https://agent-tune.com/guides/cursor-rules-vs-agents-md-test.md)
