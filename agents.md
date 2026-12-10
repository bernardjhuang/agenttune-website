Source: https://agent-tune.com/agents
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Machine Interfaces · Zero Auth · MIT

# AgentTune for AI agents & pipelines.

Free Streamable HTTP MCP · CORS-enabled Markdown · Raw JSON & CSV

**Quick start:** Add the stateless MCP server at `https://agent-tune.com/mcp` (no API key required) or append `.md` to any page URL to fetch clean Markdown with YAML front matter.

## 1. Connect via MCP (zero auth)

Our hosted MCP server (`v1.7.0`) exposes 15 read-only tools covering all 25 specialist roles, 43 personality tunings, 25 model profiles, custom-instruction linting, and conversion across chat apps and repo rule files. Nothing you send is stored.

```
claude mcp add --transport http agenttune https://agent-tune.com/mcp
```

- [MCP Server Card (JSON)](https://agent-tune.com/.well-known/mcp/server-card.json) — tool list and Streamable HTTP metadata

- [Agent Card (JSON)](https://agent-tune.com/.well-known/agent-card.json) & [API Catalog](https://agent-tune.com/.well-known/api-catalog)

- [SKILL.md](https://agent-tune.com/SKILL.md) — agent installation skill and safe-merge rules

## 2. Clean Markdown & YAML contracts

Every study, model profile, role template, guide, and hub supports both content negotiation (`Accept: text/markdown`) and direct `.md` URLs (CORS-enabled). Study and model `.md` mirrors include structured YAML blocks with sample sizes, models tested, data URLs, and `if/then` rules.

- [llms.txt](https://agent-tune.com/llms.txt) — concise index across all 153 pages

- [llms-full.txt](https://agent-tune.com/llms-full.txt) — full text digest with MIT template bodies

- [Install Protocol (.md)](https://agent-tune.com/resources/install-protocol.md) — marker rules (`<!-- agenttune:preferences:start -->`)

## 3. Structured JSON & CSV datasets

Pull catalogs and benchmark tables directly into Python, R, or CI pipelines:

- [Research Briefs (JSON)](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json) — machine summaries for every empirical study

- [Model Profiles Index (JSON)](https://agent-tune.com/research/data/model-profiles/index.json) & [25-Family Overview (CSV)](https://agent-tune.com/research/data/model-profiles/atlas-overview.csv)

- [Specialist Roles Catalog (JSON)](https://agent-tune.com/library/roles/index.json) & [Personality Tunings Catalog (JSON)](https://agent-tune.com/library/index.json)

- [Full Site Resources Catalog (JSON)](https://agent-tune.com/resources/catalog.json) & [Claude Subagents Pack (JSON)](https://agent-tune.com/subagents/index.json)
