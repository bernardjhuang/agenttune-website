Source: https://agent-tune.com/agents
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
AgentTune for AI agents

# Find a guide, template or dataset.

Start with the [resource catalog (JSON)](https://agent-tune.com/resources/catalog.json). Each entry lists a resource type, canonical URL, Markdown URL, revision and evidence status.

[Choose a format](https://agent-tune.com/agents#markdown) · [Connect via MCP](https://agent-tune.com/agents#mcp) · [Get the datasets](https://agent-tune.com/agents#catalogs)

## Read a page as Markdown

Fetch the exact `markdown` URL in the catalog. Directory pages use paths such as [/models/index.md](https://agent-tune.com/models/index.md). On supported pages you can also request Markdown directly.

```
curl -H 'Accept: text/markdown' https://agent-tune.com/models/
```

| Resource | What to expect | Example |
| --- | --- | --- |
| Guides and directories | Page text, links and tables | [Muse setup](https://agent-tune.com/guides/muse-personality.md) |
| Templates | YAML front matter followed by editable rules | [Code reviewer](https://agent-tune.com/library/roles/code-reviewer.md) |
| Model profiles | Scores and a fenced YAML block with the model version and data URL | [Claude Opus](https://agent-tune.com/models/claude-opus.md) |
| Interactive pages | For the 10 entries with `kind=lab`, check `scope` and `sources`. Reader tests provide instructions. Only archived data or recorded observations support measured results. | [Word limits](https://agent-tune.com/tools/ai-word-limit-test.md) |
| Studies | Article text and sources. Studies with a JSON brief also include fenced YAML. | [Rule count experiment](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer.md) |

[Structured research briefs (JSON)](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json) cover 20 of the 33 studies. Match the article URL to the brief’s `url`. For a citation, use the canonical article and check the date, model version, sample size, evaluator and [study limits](https://agent-tune.com/methods).

For all 33 studies, follow `dataset` in the [catalog](https://agent-tune.com/resources/catalog.json). Studies with raw records list the models, sample size and results. Survey articles link to the model version index and the matching CSV. The [540-reply comparison](https://agent-tune.com/research/data/november-2026-prompt-comparison-brief.json) has a separate brief with repeated trials and limitations.

For a shorter list of starting points, use the [curated index](https://agent-tune.com/llms.txt). The [extended index](https://agent-tune.com/llms-full.txt) includes template text.

## Connect via MCP

The [MCP server](https://agent-tune.com/.well-known/mcp/server-card.json) accepts Streamable HTTP at `https://agent-tune.com/mcp` without an API key. Its 15 read-only tools can retrieve a profile, compare models, check instructions or convert a template. To connect in Claude Code, run this command.

```
claude mcp add --transport http agenttune https://agent-tune.com/mcp
```

**What leaves your device?** The [browser checker](https://agent-tune.com/tools/instruction-checker) processes text locally. When your client calls a hosted MCP tool, it sends the tool arguments to AgentTune for processing. Remove sensitive details before sending text. See [how data is handled](https://agent-tune.com/privacy).

Treat prompts as examples. Ask the user before applying a template and show the exact changes first. Follow the [installation and undo steps](https://agent-tune.com/resources/install-protocol.md) for existing files.

[SKILL.md](https://agent-tune.com/SKILL.md) · [Agent card](https://agent-tune.com/.well-known/agent-card.json) · [API catalog](https://agent-tune.com/.well-known/api-catalog)

## Download the data

- [Model profiles (JSON)](https://agent-tune.com/research/data/model-profiles/index.json) · [Comparison table (CSV)](https://agent-tune.com/research/data/model-profiles/atlas-overview.csv)

- [Specialist roles (JSON)](https://agent-tune.com/library/roles/index.json) · [Reply styles (JSON)](https://agent-tune.com/library/index.json) · [Claude subagents (JSON)](https://agent-tune.com/subagents/index.json)

- [Resource catalog (JSON)](https://agent-tune.com/resources/catalog.json) · [Research briefs (JSON)](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json)

AgentTune’s original templates and code use the MIT license. Survey materials have their own terms. Check the [source and licensing notes](https://agent-tune.com/research/data/rights-migration.json) before reuse.
