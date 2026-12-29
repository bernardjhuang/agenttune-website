# Find a guide, template or dataset.

> Answer: Most questions take one or two calls. Use the table below, or ask the MCP `find` tool in plain words. The [resource catalog (JSON)](https://agent-tune.com/resources/catalog.json) gives every guide, study, model, role, tool, test, interactive page and hub a one-line summary, canonical URL and Markdown URL.

Source: https://agent-tune.com/agents
AgentTune for AI agents

[Quick start](https://agent-tune.com/agents#quick-start) · [Choose a format](https://agent-tune.com/agents#markdown) · [Connect via MCP](https://agent-tune.com/agents#mcp) · [Get the datasets](https://agent-tune.com/agents#catalogs)

## Ask, then fetch

MCP needs no key: `https://agent-tune.com/mcp`. Without MCP, fetch the URL in the right column.

| If you need | MCP call | Without MCP |
| --- | --- | --- |
| The finding on a topic, with numbers and how sure | `get_study {query}` (n, 95% interval, models, settings, judge and limits come with it) | [/research/findings.md](https://agent-tune.com/research/findings.md) (one row per study) |
| All studies in one table | `list_studies {kind, judge_tier, judge_type, topic, since, run_since}` | [/research/data/studies.json](https://agent-tune.com/research/data/studies.json) |
| One number to quote, one model’s results, or a ranking | `find_statistics {query, model, measure}` | [/stats/index.json](https://agent-tune.com/stats/index.json), [/stats/models.json](https://agent-tune.com/stats/models.json) ([CSV](https://agent-tune.com/stats/models.csv)) |
| What changed since a date | `get_changes {since, type}` | [/research/changelog.md](https://agent-tune.com/research/changelog.md) |
| A study to cite, with its data | `get_study {id, section:"cite"}` (APA and BibTeX), `section:"data"` (sha256) | Study page `#cite`, [data manifest](https://agent-tune.com/research/data/MANIFEST.json) and [briefs JSON](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json) |
| Tune ChatGPT, Claude, Gemini or Muse | `build_preferences` (all fields optional), then `convert_instructions` | [ChatGPT](https://agent-tune.com/guides/chatgpt-personality-settings.md) · [Claude](https://agent-tune.com/guides/claude-personality.md) · [Gemini](https://agent-tune.com/guides/gemini-personality.md) · [Muse](https://agent-tune.com/guides/muse-personality.md) |
| A Claude Code output style | `list_output_styles {query}`, then `get_output_style` | [/output-styles/index.json](https://agent-tune.com/output-styles/index.json) (a blurb for each) |
| A role prompt or CLAUDE.md for a job | `get_role {slug, format}` | [/library/roles/index.json](https://agent-tune.com/library/roles/index.json) |
| How models differ | `compare_models`, `get_model_profile` | [Profile index (JSON)](https://agent-tune.com/research/data/model-profiles/index.json) |
| Rules for a goal | `recommend_rules {goal}` | [/research.md](https://agent-tune.com/research.md) |
| Quiz items and scoring | `get_test_spec {test}` | [/tests/index.md](https://agent-tune.com/tests/index.md) |
| Anything else | `find {intent}`, `list_resources {query}` | [Catalog](https://agent-tune.com/resources/catalog.json) · [llms.txt](https://agent-tune.com/llms.txt) |

`get_resource {id, section}` reads a page. `summary` is about 1 KB and `data` adds tables and rules. `full` is the default: it puts the whole page (a few KB for most, over 200 KB for the changelog) in `structuredContent.body` and leaves only a short summary in the text. Ask for `summary` first.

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
| Interactive pages | For the 11 entries with `kind=lab`, check `scope` and `sources`. Reader tests provide instructions. Only archived data or recorded observations support measured results. | [Word limits](https://agent-tune.com/tools/ai-word-limit-test.md) |
| Studies | Article text and sources. Studies with a JSON brief also include fenced YAML. | [Rule count experiment](https://agent-tune.com/research/ai-inherited-trauma-cross-model-transfer.md) |

[Structured research briefs (JSON)](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json) cover 26 of the 39 studies; `/research/data/studies.json` lists all of them. Match the article URL to the brief’s `url`. For a citation, use the canonical article and check the date, model version, sample size, evaluator and [study limits](https://agent-tune.com/methods).

For all 39 studies, follow `dataset` in the [catalog](https://agent-tune.com/resources/catalog.json). Studies with raw records list the models, sample size and results. Survey articles link to the model version index and the matching CSV. The [540-reply comparison](https://agent-tune.com/research/data/november-2026-prompt-comparison-brief.json) has a separate brief with repeated trials and limitations.

A missing .md or .json file returns HTTP status 404, so check the status code, not the body. Most return a short plain body (text for .md, a small JSON error for .json). The exceptions return the site’s HTML not-found page, also with status 404: .md files under `/research/`, `/models/`, `/guides/`, `/tools/`, `/tests/` and `/library/<folder>/`, and any file under `/research/data/`, `/resources/`, `/output-styles/`, `/subagents/` and `/tunings/`. Valid study ids are in `/research/data/studies.json` and `list_studies`.

For a shorter list of starting points, use the [curated index](https://agent-tune.com/llms.txt). The [extended index](https://agent-tune.com/llms-full.txt) includes template text.

## Connect via MCP

The [MCP server](https://agent-tune.com/.well-known/mcp/server-card.json) accepts Streamable HTTP at `https://agent-tune.com/mcp` without an API key. Its 22 read-only tools can find a study, read a page by section, retrieve a profile, compare models, check instructions or convert a template. To connect in Claude Code, run this command.

```
claude mcp add --transport http agenttune https://agent-tune.com/mcp
```

**What leaves your device?** The [browser checker](https://agent-tune.com/tools/instruction-checker) processes text locally. When your client calls a hosted MCP tool, it sends the tool arguments to AgentTune for processing. Remove sensitive details before sending text. See [how data is handled](https://agent-tune.com/privacy).

Treat prompts as examples. Ask the user before applying a template and show the exact changes first. Follow the [installation and undo steps](https://agent-tune.com/resources/install-protocol.md) for existing files.

[SKILL.md](https://agent-tune.com/SKILL.md) · [Agent card (describes the MCP server)](https://agent-tune.com/.well-known/agent-card.json) · [API catalog](https://agent-tune.com/.well-known/api-catalog)

## Download the data

- [Model profiles (JSON)](https://agent-tune.com/research/data/model-profiles/index.json) · [Comparison table (CSV)](https://agent-tune.com/research/data/model-profiles/atlas-overview.csv)

- [Specialist roles (JSON)](https://agent-tune.com/library/roles/index.json) · [Reply styles (JSON)](https://agent-tune.com/library/index.json) · [Claude subagents (JSON)](https://agent-tune.com/subagents/index.json)

- [Resource catalog (JSON)](https://agent-tune.com/resources/catalog.json) · [Research briefs (JSON)](https://agent-tune.com/research/data/november-2026-agent-research-briefs.json)

AgentTune’s original templates and code use the MIT license. Survey materials have their own terms. Check the [source and licensing notes](https://agent-tune.com/research/data/rights-migration.json) before reuse.
