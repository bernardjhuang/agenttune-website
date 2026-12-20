Source: https://agent-tune.com/guides/mcp-server-ai-preferences-portable-tuning
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Guide · MCP & Agent-First

# AgentTune MCP & portable AI preferences across every agent.

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated November 17, 2026

**Quick answer:** Add https://agent-tune.com/mcp as a remote HTTP MCP server in Claude Code ('claude mcp add --transport http agenttune https://agent-tune.com/mcp'), Claude Connectors, or Cursor—no API key needed. Your agent gets six read-only tools (list_tunings, get_tuning, get_test_spec, list_resources, get_resource, get_free_tools) to pull all 43 MIT tunings, score quizzes locally, and merge rules safely into CLAUDE.md or AGENTS.md.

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

## What the 6 MCP tools and JSON endpoints give you.

| MCP tool | Inputs | What it returns |
| --- | --- | --- |
| `list_tunings` | Optional `system` (`mbti`, `enneagram`, `disc`, `attachment`, `ocean`) | All 43 MIT profiles with slugs, blurbs, revisions, and Markdown links. |
| `get_tuning` | `system` + `slug` (e.g. `mbti` / `intj`) | Clean Markdown communication rules separated from install notes. |
| `get_test_spec` | `test` (`mbti`, `enneagram`, `disc`, `attachment`, `big-five`) | Questions and scoring rules so your agent scores answers locally ([how we score](https://agent-tune.com/methods)). |
| `list_resources` | Optional `kind` (`guide` or `research`) and `query` | Searchable list of all setup guides and research studies. |
| `get_resource` | `id` (e.g. `claude-personality`) | Full Markdown text for any guide or study. |
| `get_free_tools` | None | List of local browser tools and the `window.AgentTuneTools` JS API. |

Full JSON and Markdown endpoints are listed on [/agents](https://agent-tune.com/agents), including `/.well-known/mcp/server-card.json`, [`/SKILL.md`](https://agent-tune.com/SKILL.md), [`/llms.txt`](https://agent-tune.com/llms.txt), and [`/library/index.json`](https://agent-tune.com/library/index.json).

## Safe installation with bounded markers.

Two simple safeguards stop agents from overwriting your existing project rules:

- **Ask before writing:** The agent must show you the target file and diff before editing anything.
- **Bounded HTML markers:** Rules go inside `<!-- agenttune:preferences:start -->` and `<!-- agenttune:preferences:end -->` markers (matching our [Instruction Converter](https://agent-tune.com/tools/instruction-converter)), leaving build and test instructions untouched.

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

## Questions people ask

### Does the AgentTune MCP server require an API key or login?

No. https://agent-tune.com/mcp is free, stateless, and requires no API keys or account.

### Does AgentTune MCP store my chats, code, or quiz answers?

No. The server is strictly read-only and never accepts personal text or quiz answers: get_test_spec sends the public scoring rules so your agent scores answers locally.

### What if my AI tool doesn't support remote MCP servers yet?

Point any web-capable agent at https://agent-tune.com/SKILL.md or https://agent-tune.com/agents, or export a bounded block manually from /tools/instruction-converter.

### Will this overwrite my existing CLAUDE.md or AGENTS.md?

No. When merged inside <!-- agenttune:preferences:start --> and <!-- agenttune:preferences:end --> markers, only your communication block is updated while all existing project rules stay intact.

## What changed

- November 11, 2026 Published covering remote Streamable HTTP MCP setup (v1.3.0), SKILL.md discovery, and bounded marker merges.

## Sources

- [Model Context Protocol (MCP) Specification](https://modelcontextprotocol.io/specification/)

- [AgentTune Agent Skill Manifest: /SKILL.md](https://agent-tune.com/SKILL.md)

- [AgentTune Machine Index: /llms.txt](https://agent-tune.com/llms.txt)

## Keep going

- [For Agents: All MCP, JSON & Markdown endpoints (/agents)](https://agent-tune.com/agents)
- [Free browser tool: Instruction Converter — bounded marker merges across 7 formats](https://agent-tune.com/tools/instruction-converter)
- [Guide: AGENTS.md, CLAUDE.md & Cursor rules: add AI personality](https://agent-tune.com/guides/ai-coding-agent-rules-files-matrix)
