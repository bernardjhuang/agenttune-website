# AgentTune MCP & portable AI preferences across every agent.

> Answer: Add https://agent-tune.com/mcp as a remote HTTP MCP server in Claude Code ('claude mcp add --transport http agenttune https://agent-tune.com/mcp'), Claude Connectors, or Cursor—no API key needed. Your agent gets 22 read-only tools (server v1.13.0), including list_tunings, get_tuning, get_test_spec, get_resource, find, check_instructions, convert_instructions and get_model_profile, to pull all 43 MIT tunings, score quizzes locally, and merge rules safely into CLAUDE.md or AGENTS.md.

Source: https://agent-tune.com/guides/mcp-server-ai-preferences-portable-tuning
Guide · MCP & Agent-First

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 29, 2026

## One-command setup across Claude Code, Claude Web, Cursor, and Codex.

The endpoint at `https://agent-tune.com/mcp` is read-only and needs **no API keys or signup**.

| Client / Agent | How to connect |
| --- | --- |
| Claude Code CLI | `claude mcp add --transport http agenttune https://agent-tune.com/mcp` |
| Claude Web & Desktop | Settings → Connectors → Add custom connector → `https://agent-tune.com/mcp` |
| Cursor (`.cursor/mcp.json`) | `{"mcpServers":{"agenttune":{"url":"https://agent-tune.com/mcp"}}}` |
| Codex CLI / other MCP clients | Use HTTP MCP at `https://agent-tune.com/mcp`, or point your agent to `https://agent-tune.com/SKILL.md`. |
| Web-fetching agents (no MCP) | Read [`/SKILL.md`](https://agent-tune.com/SKILL.md), [`/llms.txt`](https://agent-tune.com/llms.txt), or [`/agents`](https://agent-tune.com/agents). |

Next step

[Instruction Converter — bounded marker merges across 7 formats →](https://agent-tune.com/tools/instruction-converter)

## What the MCP tools and JSON endpoints give you.

| MCP tool | Inputs | What it returns |
| --- | --- | --- |
| `list_tunings` | Optional `query`, `system` (`mbti`, `enneagram`, `disc`, `attachment`, `ocean`) and `limit` | All 43 MIT profiles with slugs, blurbs, revisions, and Markdown links. |
| `get_tuning` | `system` + `slug` (e.g. `mbti` / `intj`) | Clean Markdown communication rules separated from install notes. |
| `get_test_spec` | `test` (any of the 12 quizzes, for example `mbti`, `big-five`, `hexaco`, `disc`, `enneagram` or `attachment`) | Questions and scoring rules so your agent scores answers locally ([how we score](https://agent-tune.com/methods)). |
| `list_resources` | Optional `query`, `kind` (`guide`, `research`, `model`, `role`, `hub`, `lab`, `stats`, `tool` or `test`), `limit` and `offset` | Searchable list of guides, studies, model profiles, roles, interactive pages, statistics pages and hubs. |
| `get_resource` | `id` (e.g. `claude-personality`), optional `section` (`summary`, `data` or `full`) | Markdown text for any page in that list. |
| `get_free_tools` | None | List of local browser tools and the `window.AgentTuneTools` JS API. |
| `list_roles`, `get_role`, `get_pod` | Optional `group` and `query`; a role `slug` with optional `format`; a `pod` id | The 25 specialist role prompts and the 5 multi-agent pod blueprints. |
| `get_study`, `list_studies`, `get_changes`, `find_statistics` | A study `id` or `query`; filters such as `kind` and `judge_tier`; a `since` date; a statistics `query`, `model` or `measure` | Study answers with sample sizes and 95% intervals, one table of every study, the research changelog, and quotable statistics. |
| `list_output_styles`, `get_output_style` | Optional `query` and `system`; a `system` + `slug` | Claude Code output style files, one per tuning. |
| `find` | `intent` in plain words | The top 5 matching pages or tools, each with the next call to make. |
| `check_instructions`, `convert_instructions`, `build_preferences` | Your instruction `text`; a `destination`; or length, tone, format, challenge and question choices | A lint report, a merge into a destination format, or new preference Markdown. Nothing is stored. |
| `get_model_profile`, `compare_models`, `recommend_rules` | A `model` family; a list of 2 to 8 `models`; a `goal` | Measured personality profiles for tested model families, side-by-side comparisons, and rules from our research briefs. |

The server may add tools over time; ask it for `tools/list` to see the current set. Full JSON and Markdown endpoints are listed on [/agents](https://agent-tune.com/agents), including `/.well-known/mcp/server-card.json`, [`/SKILL.md`](https://agent-tune.com/SKILL.md), [`/llms.txt`](https://agent-tune.com/llms.txt), and [`/library/index.json`](https://agent-tune.com/library/index.json).

## Safe installation with bounded markers.

Two simple safeguards stop agents from overwriting your existing project rules:

1. **Ask before writing:** The agent must show you the target file and diff before editing anything.
2. **Bounded HTML markers:** Rules go inside `<!-- agenttune:preferences:start -->` and `<!-- agenttune:preferences:end -->` markers (matching our [Instruction Converter](https://agent-tune.com/tools/instruction-converter)), leaving build and test instructions untouched.

```markdown
<!-- agenttune:preferences:start -->
## Working with me

- Lead with what changed or the direct answer, then explain why.
- State assumptions before acting on reversible steps; ask when missing details materially affect scope or risk.
- Flag material uncertainty explicitly rather than guessing.
- Keep these rules within my authorized scope; explicit prompts override these defaults.
<!-- agenttune:preferences:end -->
```

## Two prompts to run after connecting AgentTune MCP.

```markdown
Use the agenttune MCP server (get_tuning) to fetch the mbti/intj (or disc/d-dominance) communication tuning, show me the proposed diff inside <!-- agenttune:preferences:start --> markers for ~/.claude/CLAUDE.md, and wait for my approval before writing.
```

Or ask your agent to run the 16-question DISC quiz locally:

```markdown
Call get_test_spec for "disc" on the agenttune MCP server, ask me the 16 ODAT questions four at a time, score my answers locally using the spec's 4-to-20 quadrant rules (preserving ties), and then fetch my matching tuning with get_tuning.
```

## Three things to ask

```markdown
Use AgentTune to make your replies short and direct, formatted for Claude.
```

```markdown
Use AgentTune to check these instructions: Always be brief. Explain everything in exhaustive detail.
```

```markdown
What did AgentTune find about stopping an AI from agreeing with everything?
```

## If something goes wrong

- **Cannot connect.** Use the address `https://agent-tune.com/mcp` exactly. No key or sign-in is needed.
- **Tools do not show.** Turn the connector on for the chat, or remove it and add it again.
- **An error names a field.** The message lists the values it accepts. Ask your assistant to try again with one of them.
- **A page looks cut off.** Ask for the summary first, or open the page link in the answer.
- **Still stuck, or a security concern.** Email [hello@agent-tune.com](mailto:hello@agent-tune.com).

## Questions people ask

### Does the AgentTune MCP server require an API key or login?

No. https://agent-tune.com/mcp is free, stateless, and requires no API keys or account.

### Does AgentTune MCP store my chats, code, or quiz answers?

No. The server is read-only and stores nothing. Three tools (check_instructions, convert_instructions and build_preferences) do receive the text you send them; it is processed in memory and discarded, so leave out anything sensitive. Quiz answers never need to be sent: get_test_spec returns the public scoring rules and your agent scores the answers locally.

### What if my AI tool doesn't support remote MCP servers yet?

Point any web-capable agent at https://agent-tune.com/SKILL.md or https://agent-tune.com/agents, or export a bounded block manually from /tools/instruction-converter.

### Will this overwrite my existing CLAUDE.md or AGENTS.md?

No. When merged inside <!-- agenttune:preferences:start --> and <!-- agenttune:preferences:end --> markers, only your communication block is updated while all existing project rules stay intact.

## What changed

- December 29, 2026 Added three things to ask and what to do if something goes wrong.

- November 11, 2026 Published covering remote Streamable HTTP MCP setup (v1.3.0), SKILL.md discovery, and bounded marker merges.

- December 21, 2026 Corrected the tool count. The server has 22 read-only tools, not six. The table now covers all of them.

## Sources

- [Model Context Protocol (MCP) Specification](https://modelcontextprotocol.io/specification/)

- [AgentTune Agent Skill Manifest: /SKILL.md](https://agent-tune.com/SKILL.md)

- [AgentTune Machine Index: /llms.txt](https://agent-tune.com/llms.txt)

## Keep going

- [For Agents: All MCP, JSON & Markdown endpoints (/agents)](https://agent-tune.com/agents)
- [Free browser tool: Instruction Converter — bounded marker merges across 7 formats](https://agent-tune.com/tools/instruction-converter)
- [Guide: AGENTS.md, CLAUDE.md & Cursor rules: add AI personality](https://agent-tune.com/guides/ai-coding-agent-rules-files-matrix)
