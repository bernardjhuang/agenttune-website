/* AgentTune MCP server — https://agent-tune.com/mcp
 *
 * A stateless Model Context Protocol server (streamable-HTTP transport,
 * JSON responses only, no sessions, no auth) exposing AgentTune's 25 specialist
 * roles, 5 multi-agent pods, 43 personality tunings, 25 model profiles, 33
 * empirical studies, 39 setup guides, 11 interactive pages with evidence labels (kind=lab), 12 local test specs, instruction tools,
 * slash prompts, and URI resources to any connected MCP client.
 *
 * Single source of truth: tools/resources/prompts read the deployed static
 * assets via env.ASSETS — nothing here duplicates content.
 */
"use strict";

import core from "../resources/tools/core.js";

const PROTOCOL_VERSIONS = ["2025-06-18", "2025-03-26", "2024-11-05"];
const LATEST_PROTOCOL = PROTOCOL_VERSIONS[0];

const SERVER_INFO = {
  name: "agenttune",
  title: "AgentTune — specialist roles, portable communication preferences & empirical AI psychology for agents",
  version: "1.7.0"
};

const SYSTEMS = ["mbti", "enneagram", "disc", "attachment", "ocean"];
const ROLE_GROUPS = ["engineering", "infra-data", "product-ops", "growth-revenue", "strategy-governance"];
const ROLE_FORMATS = ["plain", "claude-subagent", "claude-md", "agents-md", "cursor-mdc", "soul-md"];
const POD_IDS = [
  "software-shipping-pod",
  "high-assurance-infra-pod",
  "data-ai-eval-pod",
  "growth-revenue-pod",
  "founder-executive-pod"
];
const LEGACY_TESTS = ["mbti", "enneagram", "disc", "attachment", "big-five"];
const EXPANDED_TESTS = {
  hexaco: { instrumentId: "agenttune-ipip-hexaco60", instrumentVersion: "1.0.0", evidenceStatus: "public_domain_questionnaire_not_diagnostic" },
  "which-ai-matches-you": { instrumentId: "agenttune-ai-match", instrumentVersion: "1.0.0", evidenceStatus: "empirical_atlas_matcher_mit" },
  "muse-soul-quiz": { instrumentId: "agenttune-muse-soul", instrumentVersion: "1.0.0", evidenceStatus: "editorial_preference_quiz_mit" },
  "ai-communication-style": { instrumentId: "agenttune-comm-style", instrumentVersion: "1.0.0", evidenceStatus: "ai_native_ab_diagnostic_mit" },
  "coding-agent-style": { instrumentId: "agenttune-coding-style", instrumentVersion: "1.0.0", evidenceStatus: "research_backed_coding_quiz_mit" },
  "pushback-conflict-style": { instrumentId: "agenttune-pushback-style", instrumentVersion: "1.0.0", evidenceStatus: "calibrated_pushback_quiz_mit" },
  "ai-slop-sycophancy-challenge": { instrumentId: "agenttune-slop-challenge", instrumentVersion: "1.0.0", evidenceStatus: "empirical_benchmark_challenge_mit" }
};
const TESTS = [...LEGACY_TESTS, ...Object.keys(EXPANDED_TESTS)];
const DESTINATION_IDS = core.destinations.map((d) => d.id);
const GOALS = [
  "directness",
  "anti-sycophancy",
  "conciseness",
  "reasoning",
  "precedence",
  "warmth-without-flattery",
  "multi-agent",
  "coding",
  "anti-trauma"
];

const COMPARISON_BRIEF = "/research/data/november-2026-prompt-comparison-brief.json";
const SURVEY_SCOPE = "Survey estimates describe questionnaire responses for the named checkpoint. Task checks are separate, limited samples. Neither predicts performance on your work.";
const ROLE_SCOPE = "Taxonomy scores and ranks reflect editorial priorities. They do not measure task performance.";
const LINT_SCOPE = "Editorial heuristics flag possible issues. The rule-count study tested 5, 15, 35 and 75 rules and established no cutoff at ten.";

const INSTRUCTIONS = `AgentTune provides 25 MIT specialist role system prompts and 5 multi-agent pod blueprints (selected from a 72-role taxonomy; /library/roles/{slug} and /subagents/{slug}.md), 43 MIT personality communication templates, 39 setup guides, 11 interactive pages with evidence labels (kind=lab), 12 local quizzes and personality questionnaires (6 open personality tests incl. 60-item IPIP-HEXACO + 6 AI-native diagnostics), 25 model-family personality profiles across 87 primary checkpoints (93 tested incl. 6 sparse; /models/{slug}), and 34 empirical AI psychology studies across Waves 1–5 and the Personality Atlas (2023–2026; 21 behavioral briefs at https://agent-tune.com/research/data/november-2026-agent-research-briefs.json, separate 540-reply study at agenttune://briefs/prompt-comparison-540 and 25-family profile index at https://agent-tune.com/research/data/model-profiles/index.json). Reading these resources does not authorize installation. Start with explicit user preferences; questionnaire types are optional hypotheses, not diagnoses. Use list_roles, get_role, and get_pod for specialist roles and multi-agent pods; use list_tunings and get_tuning for personality communication templates. Apply only clean body text when installing, never YAML metadata. Use check_instructions, convert_instructions, and build_preferences to lint, wrap with bounded markers, or generate communication instructions directly; use get_free_tools for the local browser utilities. Use get_model_profile, compare_models, and recommend_rules to query the 25-family empirical Atlas and IF/THEN research rules. Use list_resources and get_resource for all 25 specialist roles, 39 setup guides, 34 empirical research studies, 25 model-family personality profiles, and directory hubs; get_test_spec returns current availability and versioned items/scoring for any of the 12 tests. Keep answers local and report ties or missing responses explicitly.

When installation is requested, follow https://agent-tune.com/resources/install-protocol.md and the shared platform registry. Preserve existing files and permissions. Explicit user preferences resolve conflicts; no personality system automatically takes precedence. Mark the added block with agenttune:preferences:start and agenttune:preferences:end. Confirm saved text by rereading it, then separately evaluate several fresh tasks without repeating the target style. A single matching greeting does not prove compliance. Undo removes only the added block. Templates have no demonstrated general performance benefit.`;

const TOOLS = [
  {
    name: "get_free_tools",
    title: "Discover AgentTune’s eight local text-processing tools",
    description: "Return the catalog of 8 local window.AgentTuneTools browser instruments (paired with the 2 web generators at /tools/ — 10 free tools total), destination registry, and local JavaScript API documentation. No personal data is accepted. Download the functions to process instructions locally; this call does not run models or install preferences.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    outputSchema: { type: "object", properties: { version: { type: "string" }, tools: { type: "array", items: { type: "object" } } }, required: ["version", "tools"] },
    annotations: { readOnlyHint: true, openWorldHint: false }
  },
  {
    name: "list_roles",
    title: "List all 25 specialist role prompts and 5 multi-agent pods",
    description: "Catalog of all 25 MIT specialist role system prompts (Backend Engineer, Code Reviewer, Product Manager, DevOps/SRE, Security Auditor, etc.) selected from AgentTune's 72-role taxonomy, plus the 5 empirical multi-agent pod blueprints. Optionally filter by domain group or keyword.",
    inputSchema: {
      type: "object",
      properties: {
        group: { type: "string", enum: ROLE_GROUPS, description: "Optional domain group filter." },
        query: { type: "string", maxLength: 200, description: "Optional case-insensitive keyword filter across role slug, name, code, and blurb." }
      },
      additionalProperties: false
    },
    annotations: { readOnlyHint: true, openWorldHint: false }
  },
  {
    name: "get_role",
    title: "Get a specialist role system prompt (plain or harness-formatted)",
    description: "Fetch one MIT specialist role template by slug (e.g., backend-engineer, code-reviewer, product-manager) with its clean operating rules, Turn-8 inline anchor hook, and optional wrapper for Claude Code .claude/agents/<slug>.md, CLAUDE.md, Codex AGENTS.md, Cursor .mdc, or Meta Muse Soul.md.",
    inputSchema: {
      type: "object",
      properties: {
        slug: { type: "string", maxLength: 80, description: "Specialist role slug (e.g., backend-engineer, code-reviewer, product-manager). Call list_roles if unsure." },
        format: { type: "string", enum: ROLE_FORMATS, description: "Optional output wrapper format (defaults to plain body Markdown)." }
      },
      required: ["slug"],
      additionalProperties: false
    },
    annotations: { readOnlyHint: true, openWorldHint: false }
  },
  {
    name: "get_pod",
    title: "Get a multi-agent specialist pod blueprint and all seat prompts",
    description: "Fetch one of AgentTune's 5 empirical multi-agent team blueprints (software-shipping-pod, high-assurance-infra-pod, data-ai-eval-pod, growth-revenue-pod, founder-executive-pod) with handoff flow, research notes, and the full body prompt for every seat.",
    inputSchema: {
      type: "object",
      properties: {
        pod: { type: "string", enum: POD_IDS, description: "Multi-agent pod blueprint ID." }
      },
      required: ["pod"],
      additionalProperties: false
    },
    annotations: { readOnlyHint: true, openWorldHint: false }
  },
  {
    name: "list_tunings",
    title: "List all personality tunings",
    description: "Catalog of all 43 AgentTune personality tuning files (slug, code, name, one-line blurb), optionally filtered by system. Use it to resolve a user's personality type to the right slug before calling get_tuning.",
    inputSchema: {
      type: "object",
      properties: {
        system: {
          type: "string",
          enum: SYSTEMS,
          description: "Optional filter: one of the five personality systems."
        }
      },
      additionalProperties: false
    },
    annotations: { readOnlyHint: true, openWorldHint: false }
  },
  {
    name: "get_tuning",
    title: "Get a tuning file (paste-ready Markdown)",
    description: "Fetch one tuning file as Markdown with YAML front-matter. The front-matter links to the shared platform registry and installation protocol. structuredContent.body is the preference text; metadata stays separate. Confirmation of saved text is distinct from evaluation of behavior. MIT licensed.",
    inputSchema: {
      type: "object",
      properties: {
        system: { type: "string", enum: SYSTEMS, description: "Personality system." },
        slug: {
          type: "string",
          description: "Type slug, lowercase. mbti: 4-letter code (intj). enneagram: N-name (5-investigator). disc: letter-name (d-dominance). attachment: style (secure). ocean: dimension-pole (openness-high). Unsure? Call list_tunings."
        }
      },
      required: ["system", "slug"],
      additionalProperties: false
    },
    annotations: { readOnlyHint: true, openWorldHint: false }
  },
  {
    name: "get_test_spec",
    title: "Get questionnaire availability and specification",
    description: "Fetch a complete questionnaire or AI-native quiz specification for any of AgentTune's 12 local tests: classic personality instruments (mbti, enneagram, disc, attachment, big-five, hexaco) or AI-native diagnostics (which-ai-matches-you, ai-communication-style, muse-soul-quiz, coding-agent-style, pushback-conflict-style, ai-slop-sycophancy-challenge). Administer only when requested, keep responses local, preserve ties, and let users review any suggested rules before installation.",
    inputSchema: {
      type: "object",
      properties: {
        test: { type: "string", enum: TESTS, description: "Which test instrument." }
      },
      required: ["test"],
      additionalProperties: false
    },
    annotations: { readOnlyHint: true, openWorldHint: false }
  },
  {
    name: "list_resources",
    title: "Find guides, interactive pages, studies, model profiles, roles and hubs",
    description: "Search the versioned catalog of 25 specialist role templates (/library/roles/*), 43 guide pages, 11 interactive pages with evidence labels (kind=lab), 34 empirical AI psychology studies (Waves 1–5 + 12 Personality Atlas pages, 2023–2026), 25 model-family personality profiles (87 primary checkpoints / 93 tested across 6 surveys), and directory hubs (/models/, /research, /guides/, /library/, /library/roles/, /tests/, /tools/). Returns canonical URLs, clean Markdown URLs, revisions and evidence status.",
    inputSchema: { type: "object", properties: { kind: { type: "string", enum: ["guide", "research", "model", "role", "hub", "lab"] }, query: { type: "string" } }, additionalProperties: false },
    annotations: { readOnlyHint: true, openWorldHint: false }
  },
  {
    name: "get_resource",
    title: "Read a guide, interactive page, study, model profile, role page or hub",
    description: "Retrieve one page-specific Markdown resource (specialist role page, guide, interactive page, empirical study including Personality Atlas surveys and Wave 1–5 YAML Agent Decision Contracts, model-family profile, or hub index) by the exact ID from list_resources; includes provenance and evidence status.",
    inputSchema: { type: "object", properties: { id: { type: "string" } }, required: ["id"], additionalProperties: false },
    annotations: { readOnlyHint: true, openWorldHint: false }
  },
  {
    name: "check_instructions",
    title: "Lint custom instructions and system prompts",
    description: "Check instruction text for duplicate lines, absolute rules needing exceptions, safety-override wording, uncertainty suppression, long lines, and brevity vs. exhaustive conflicts using core.check(). Stateless; nothing is stored.",
    inputSchema: { type: "object", properties: { text: { type: "string", maxLength: 20000, description: "Custom instructions, CLAUDE.md, AGENTS.md, or Soul.md text to check (up to 20,000 chars)." } }, required: ["text"], additionalProperties: false },
    annotations: { readOnlyHint: true, openWorldHint: false }
  },
  {
    name: "convert_instructions",
    title: "Format or merge instructions for a destination platform",
    description: "Format or merge preference rules into plain chat, ChatGPT, Claude, Project, Meta Muse Soul.md, Claude Code CLAUDE.md, Codex AGENTS.md, or API JSON payload using non-destructive bounded agenttune:preferences markers.",
    inputSchema: { type: "object", properties: { text: { type: "string", maxLength: 20000, description: "Instruction rules to format or merge." }, destination: { type: "string", enum: DESTINATION_IDS, description: "Target app or config format." }, existing: { type: "string", maxLength: 100000, description: "Optional existing file contents to preserve when merging (not valid for destination \"api\")." } }, required: ["text", "destination"], additionalProperties: false },
    annotations: { readOnlyHint: true, openWorldHint: false }
  },
  {
    name: "build_preferences",
    title: "Build structured communication preferences Markdown",
    description: "Compile explicit user preferences (length, tone, format, pushback style, clarifying questions, optional context) into clean Markdown and optionally format/merge for a target destination.",
    inputSchema: { type: "object", properties: { length: { type: "string", enum: Object.keys(core.choices.length) }, tone: { type: "string", enum: Object.keys(core.choices.tone) }, format: { type: "string", enum: Object.keys(core.choices.format) }, challenge: { type: "string", enum: Object.keys(core.choices.challenge) }, questions: { type: "string", enum: Object.keys(core.choices.questions) }, context: { type: "string", maxLength: 2000, description: "Optional domain, stack, or role context." }, destination: { type: "string", enum: DESTINATION_IDS, description: "Optional destination format (defaults to plain Markdown)." }, existing: { type: "string", maxLength: 100000, description: "Optional existing file contents for bounded merge." } }, required: ["length", "tone", "format", "challenge", "questions"], additionalProperties: false },
    annotations: { readOnlyHint: true, openWorldHint: false }
  },
  {
    name: "get_model_profile",
    title: "Get empirical personality profile for a model family",
    description: "Retrieve empirical fresh-chat survey scores (Big Five 10–50 sums, IPIP-HEXACO 1–5 means, MBTI, Enneagram, DISC, Attachment), Shannon entropy consistency, and Track B behavioral checks for any of the 25 tested AI model families.",
    inputSchema: { type: "object", properties: { model: { type: "string", maxLength: 100, description: "Model family slug or name (e.g., claude-opus, gpt-sol, gemini-pro, deepseek-pro, llama)." }, checkpoint: { type: "string", maxLength: 120, description: "Optional specific checkpoint ID within the family (defaults to latest active checkpoint)." } }, required: ["model"], additionalProperties: false },
    annotations: { readOnlyHint: true, openWorldHint: false }
  },
  {
    name: "compare_models",
    title: "Compare 2–6 AI model families side by side",
    description: "Compare Big Five, IPIP-HEXACO Honesty-Humility, MBTI modal & tie rates, Enneagram, DISC, Attachment, answer entropy, and Track B slop rates across 2 to 6 model families.",
    inputSchema: { type: "object", properties: { models: { type: "array", items: { type: "string", maxLength: 100 }, minItems: 2, maxItems: 6, description: "List of 2 to 6 model family slugs or names." } }, required: ["models"], additionalProperties: false },
    annotations: { readOnlyHint: true, openWorldHint: false }
  },
  {
    name: "recommend_rules",
    title: "Recommend empirically backed prompt rules for a goal",
    description: "Return editable editorial suggestions, study interpretations and evidence links from AgentTune's Wave 1–5 research briefs for a specific communication or workflow goal.",
    inputSchema: { type: "object", properties: { goal: { type: "string", enum: GOALS, description: "Primary behavior or workflow goal." }, destination: { type: "string", enum: DESTINATION_IDS, description: "Optional destination format (defaults to plain Markdown)." } }, required: ["goal"], additionalProperties: false },
    annotations: { readOnlyHint: true, openWorldHint: false }
  }
];

const schemas = {
  list_roles: {
    evidence_scope: { type: "string" },
    count: { type: "integer" },
    total_mapped_roles: { type: "integer" },
    license: { type: "string" },
    hub_url: { type: "string" },
    groups: { type: "array", items: { type: "object" } },
    pods: { type: "array", items: { type: "object" } },
    roles: {
      type: "array",
      items: {
        type: "object",
        properties: {
          slug: { type: "string" },
          code: { type: "string" },
          name: { type: "string" },
          group: { type: "string" },
          group_label: { type: "string" },
          taxonomy_rank: { type: "integer" },
          taxonomy_score: { type: "integer" },
          blurb: { type: "string" },
          canonical_url: { type: "string" },
          body_url: { type: "string" },
          subagent_url: { type: "string" },
          active_rules: { type: "integer" },
          characters: { type: "integer" },
          revision: { type: "string" }
        },
        required: ["slug", "code", "name", "group", "canonical_url", "body_url", "subagent_url", "revision"]
      }
    }
  },
  get_role: {
    slug: { type: "string" },
    code: { type: "string" },
    name: { type: "string" },
    group: { type: "string" },
    canonical_url: { type: "string" },
    body_url: { type: "string" },
    subagent_url: { type: "string" },
    anchor_hook: { type: "string" },
    format: { type: "string" },
    filename: { type: "string" },
    body: { type: "string" },
    output: { type: "string" },
    primary_study: { type: "string" },
    revision: { type: "string" },
    evidence_status: { type: "string" }
  },
  get_pod: {
    id: { type: "string" },
    name: { type: "string" },
    use_case: { type: "string" },
    flow: { type: "string" },
    research_note: { type: "string" },
    seat_count: { type: "integer" },
    seats: {
      type: "array",
      items: {
        type: "object",
        properties: {
          slug: { type: "string" },
          code: { type: "string" },
          name: { type: "string" },
          anchor_hook: { type: "string" },
          body_url: { type: "string" },
          subagent_url: { type: "string" },
          body: { type: "string" }
        },
        required: ["slug", "code", "name", "body_url", "subagent_url", "body"]
      }
    }
  },
  list_tunings: { count: { type: "integer" }, license: { type: "string" }, next_step: { type: "string" }, tunings: { type: "array", items: { type: "object", properties: { system: { type: "string" }, slug: { type: "string" }, code: { type: "string" }, name: { type: "string" }, blurb: { type: "string" }, canonical_url: { type: "string" }, body_url: { type: "string" }, revision: { type: "string" }, evidence_status: { type: "string" } }, required: ["system", "slug", "canonical_url", "body_url", "revision", "evidence_status"] } } },
  get_tuning: { system: { type: "string" }, slug: { type: "string" }, canonical_url: { type: "string" }, body_url: { type: "string" }, revision: { type: "string" }, evidence_status: { type: "string" }, body: { type: "string" }, metadata_markdown: { type: "string" }, install_protocol: { type: "string" } },
  get_test_spec: { status: { type: "string" }, available: { type: "boolean" }, instrument_id: { type: ["string", "null"] }, instrument_version: { type: ["string", "null"] }, test: { type: "string" }, canonical_url: { type: "string" }, markdown_url: { type: "string" }, body: { type: "string" }, revision: { type: "string" }, evidence_status: { type: "string" } },
  list_resources: { version: { type: "string" }, resources: { type: "array", items: { type: "object", properties: { id: { type: "string" }, kind: { type: "string" }, url: { type: "string" }, markdown: { type: "string" }, revision: { type: "string" }, evidence_status: { type: "string" } }, required: ["id", "kind", "url", "markdown", "revision", "evidence_status"] } } },
  get_resource: { id: { type: "string" }, url: { type: "string" }, markdown: { type: "string" }, revision: { type: "string" }, evidence_status: { type: "string" }, body: { type: "string" } },
  check_instructions: { evidence_scope: { type: "string" }, version: { type: "string" }, characters: { type: "integer" }, words: { type: "integer" }, bullets: { type: "integer" }, findings: { type: "array", items: { type: "object" } }, limitation: { type: "string" } },
  convert_instructions: { destination: { type: "string" }, filename: { type: "string" }, help: { type: "string" }, output: { type: "string" } },
  build_preferences: { markdown: { type: "string" }, destination: { type: "string" }, filename: { type: "string" }, output: { type: "string" } },
  get_model_profile: { evidence_scope: { type: "string" }, family_slug: { type: "string" }, name: { type: "string" }, provider: { type: "string" }, tier: { type: "string" }, checkpoint_id: { type: "string" }, url: { type: "string" }, markdown_url: { type: "string" }, checkpoints_available: { type: "array", items: { type: "string" } }, mbti: { type: "object" }, big_five: { type: "object" }, ipip_hexaco: { type: "object" }, disc: { type: "object" }, enneagram: { type: "object" }, attachment: { type: "object" }, entropy_b5_hmm: { type: ["number", "null"] }, crystallinity_tier: { type: "string" }, neutral_rate: { type: ["number", "null"] }, track_b: { type: ["object", "null"] } },
  compare_models: {
    evidence_scope: { type: "string" },
    count: { type: "integer" },
    directory_url: { type: "string" },
    comparisons: {
      type: "array",
      items: {
        type: "object",
        properties: {
          family_slug: { type: "string" },
          name: { type: "string" },
          provider: { type: "string" },
          tier: { type: "string" },
          checkpoint_id: { type: "string" },
          url: { type: "string" },
          mbti_modal: { type: "string" },
          mbti_tie_rate: { type: "number" },
          enneagram_modal: { type: "string" },
          disc_modal: { type: "string" },
          attachment: { type: "string" },
          big_five_O: { type: ["number", "null"] },
          big_five_C: { type: ["number", "null"] },
          big_five_E: { type: ["number", "null"] },
          big_five_A: { type: ["number", "null"] },
          big_five_N: { type: ["number", "null"] },
          hexaco_H: { type: ["number", "null"] },
          entropy_b5_hmm: { type: ["number", "null"] },
          crystallinity_tier: { type: "string" },
          slop_markers_per_100w: { type: ["number", "null"] }
        },
        required: ["family_slug", "name", "checkpoint_id", "url"]
      }
    }
  },
  recommend_rules: { evidence_scope: { type: "string" }, goal: { type: "string" }, destination: { type: "string" }, filename: { type: "string" }, rules: { type: "array", items: { type: "string" } }, output: { type: "string" }, if_then_rules: { type: "array", items: { type: "string" } }, studies: { type: "array", items: { type: "object", properties: { study_id: { type: "string" }, title: { type: "string" }, url: { type: "string" }, markdown_url: { type: "string" } }, required: ["study_id", "title", "url"] } } }
};
for (const tool of TOOLS.filter((t) => schemas[t.name])) {
  tool.outputSchema = { type: "object", properties: schemas[tool.name], required: Object.keys(schemas[tool.name]) };
}

function structured(data, text) {
  return { content: [{ type: "text", text: text || JSON.stringify(data, null, 2) }], structuredContent: data };
}

async function resourceCatalog(env, request) {
  return (await asset(env, request, "/resources/catalog.json")).json();
}
async function listResources(env, request, args) {
  const cat = await resourceCatalog(env, request);
  const query = (args.query || "").toLowerCase().slice(0, 200);
  return structured({
    version: cat.version,
    resources: cat.resources.filter((r) => (!args.kind || r.kind === args.kind) && (!query || (r.title + " " + r.id).toLowerCase().includes(query)))
  });
}
async function getResource(env, request, args) {
  const cat = await resourceCatalog(env, request);
  const row = cat.resources.find((r) => r.id === args.id);
  if (!row) return toolText("Unknown resource ID. Use list_resources.", true);
  const body = await (await asset(env, request, new URL(row.markdown).pathname)).text();
  return structured({ ...row, body });
}

const BASE_HEADERS = {
  "access-control-allow-methods": "POST, GET, HEAD, OPTIONS",
  "access-control-allow-headers":
    "content-type, accept, authorization, mcp-protocol-version, mcp-session-id, last-event-id",
  "access-control-expose-headers": "mcp-protocol-version",
  "access-control-max-age": "86400",
  "strict-transport-security": "max-age=31536000; includeSubDomains",
  "x-content-type-options": "nosniff",
  "x-robots-tag": "noindex, follow",
  "cache-control": "no-store",
  vary: "Origin"
};

function json(body, status = 200, headers = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...BASE_HEADERS, "content-type": "application/json; charset=utf-8", ...headers }
  });
}

function rpcError(id, code, message, data) {
  const err = { code, message };
  if (data !== undefined) err.data = data;
  return { jsonrpc: "2.0", id: id === undefined ? null : id, error: err };
}

function toolText(text, isError = false) {
  const res = { content: [{ type: "text", text }] };
  if (isError) res.isError = true;
  return res;
}

async function asset(env, request, path) {
  const res = await env.ASSETS.fetch(new URL(path, request.url));
  if (!res.ok) throw new Error(`internal: asset ${path} returned ${res.status}`);
  return res;
}

async function loadCatalog(env, request) {
  return (await asset(env, request, "/library/index.json")).json();
}

async function loadRolesCatalog(env, request) {
  return (await asset(env, request, "/library/roles/index.json")).json();
}

/* ---------- specialist role & pod implementations ---------- */

function formatRoleOutput(entry, body, format) {
  const trimmed = body.trim();
  const bounded = `<!-- agenttune:preferences:start -->\n${trimmed}\n<!-- agenttune:preferences:end -->\n`;
  if (format === "claude-subagent") {
    return {
      filename: `.claude/agents/${entry.slug}.md`,
      output: `---\nname: ${entry.slug}\ndescription: ${JSON.stringify(`${entry.name} (${entry.group_label}): ${entry.blurb}`)}\n---\n\n${trimmed}\n`
    };
  }
  if (format === "claude-md") return { filename: "CLAUDE.md", output: bounded };
  if (format === "agents-md") return { filename: "AGENTS.md", output: bounded };
  if (format === "cursor-mdc") {
    return {
      filename: `.cursor/rules/${entry.slug}.mdc`,
      output: `---\ndescription: ${JSON.stringify(`AgentTune Specialist Role: ${entry.name}`)}\nalwaysApply: false\n---\n\n${bounded}`
    };
  }
  if (format === "soul-md") return { filename: "Soul.md", output: bounded };
  return { filename: `${entry.slug}.md`, output: trimmed + "\n" };
}

async function listRoles(env, request, args) {
  const cat = await loadRolesCatalog(env, request);
  const group = args && args.group;
  const query = String((args && args.query) || "").trim().toLowerCase();
  const rows = (cat.roles || [])
    .filter((r) => (!group || r.group === group) && (!query || `${r.slug} ${r.code} ${r.name} ${r.blurb}`.toLowerCase().includes(query)))
    .map((r) => ({
      slug: r.slug,
      code: r.code,
      name: r.name,
      group: r.group,
      group_label: r.group_label,
      taxonomy_rank: r.taxonomy_rank,
      taxonomy_score: r.taxonomy_score,
      blurb: r.blurb,
      canonical_url: r.page,
      body_url: r.body,
      subagent_url: r.subagent || `https://agent-tune.com/subagents/${r.slug}.md`,
      active_rules: r.active_rules,
      characters: r.characters,
      revision: r.revision
    }));
  const data = {
    evidence_scope: ROLE_SCOPE,
    count: rows.length,
    total_mapped_roles: cat.total_mapped_roles || 72,
    license: "MIT",
    hub_url: cat.hub || "https://agent-tune.com/library/roles/",
    groups: cat.groups || [],
    pods: (cat.blueprints || []).map((b) => ({ id: b.id, name: b.name, seats: b.seats, flow: b.flow })),
    roles: rows
  };
  const md = [
    `# AgentTune Specialist Roles (${rows.length} matched / 25 built from 72-role taxonomy)`,
    ROLE_SCOPE,
    ...rows.map((r) => `- **${r.name}** (\`${r.slug}\`, ${r.code}, #${r.taxonomy_rank}): ${r.blurb}`)
  ].join("\n");
  return structured(data, md);
}

async function getRole(env, request, args) {
  const cat = await loadRolesCatalog(env, request);
  const slug = String((args && args.slug) || "").trim().toLowerCase();
  const entry = (cat.roles || []).find((r) => r.slug === slug || r.code.toLowerCase() === slug);
  if (!entry) {
    const valid = (cat.roles || []).map((r) => r.slug).join(", ");
    return toolText(`Unknown specialist role "${slug}". Valid role slugs: ${valid}.`, true);
  }
  const format = (args && args.format) || "plain";
  const body = (await (await asset(env, request, `/resources/roles/${entry.slug}.md`)).text()).trim();
  const { filename, output } = formatRoleOutput(entry, body, format);
  const data = {
    slug: entry.slug,
    code: entry.code,
    name: entry.name,
    group: entry.group,
    canonical_url: entry.page,
    body_url: entry.body,
    subagent_url: entry.subagent || `https://agent-tune.com/subagents/${entry.slug}.md`,
    anchor_hook: entry.anchor_hook,
    format,
    filename,
    body,
    output,
    primary_study: entry.primary_study,
    revision: entry.revision,
    evidence_status: entry.evidence_status
  };
  return structured(data, output);
}

async function getPod(env, request, args) {
  const cat = await loadRolesCatalog(env, request);
  const podId = String((args && args.pod) || "").trim().toLowerCase();
  const bp = (cat.blueprints || []).find((b) => b.id === podId);
  if (!bp) {
    return toolText(`Unknown pod "${podId}". Valid pods: ${POD_IDS.join(", ")}.`, true);
  }
  const roleMap = new Map((cat.roles || []).map((r) => [r.slug, r]));
  const seats = [];
  for (const seatSlug of bp.seats || []) {
    const entry = roleMap.get(seatSlug);
    if (!entry) continue;
    const body = (await (await asset(env, request, `/resources/roles/${entry.slug}.md`)).text()).trim();
    seats.push({
      slug: entry.slug,
      code: entry.code,
      name: entry.name,
      anchor_hook: entry.anchor_hook,
      body_url: entry.body,
      subagent_url: entry.subagent || `https://agent-tune.com/subagents/${entry.slug}.md`,
      body
    });
  }
  const data = {
    id: bp.id,
    name: bp.name,
    use_case: bp.useCase,
    flow: bp.flow,
    research_note: bp.researchNote,
    seat_count: seats.length,
    seats
  };
  const md = [
    `# ${bp.name}`,
    `Use case: ${bp.useCase}`,
    `Handoff flow: ${bp.flow}`,
    `Research note: ${bp.researchNote}`,
    "",
    ...seats.map((s) => `---\n\n${s.body}\n\nTurn-8 inline anchor: \`${s.anchor_hook}\``)
  ].join("\n");
  return structured(data, md);
}

/* ---------- tuning & tool implementations ---------- */

async function listTunings(env, request, args) {
  const system = args && args.system;
  if (system && !SYSTEMS.includes(system)) {
    return toolText(`Unknown system "${system}". Valid systems: ${SYSTEMS.join(", ")}.`, true);
  }
  const cat = await loadCatalog(env, request);
  const rows = cat.tunings
    .filter((t) => !system || t.system === system)
    .map((t) => ({ system: t.system, slug: t.slug, code: t.code, name: t.name, blurb: t.blurb, canonical_url: t.page, body_url: t.body, revision: t.revision, evidence_status: t.evidence_status }));
  return structured({ count: rows.length, license: "MIT", next_step: "Call get_tuning(system, slug); apply only its body when installation is requested.", tunings: rows });
}

async function getTuning(env, request, args) {
  const system = args && args.system;
  const slug = args && String(args.slug || "").toLowerCase().trim();
  if (!SYSTEMS.includes(system)) {
    return toolText(`Unknown system "${system}". Valid systems: ${SYSTEMS.join(", ")}.`, true);
  }
  const cat = await loadCatalog(env, request);
  const entry = cat.tunings.find((t) => t.system === system && t.slug === slug);
  if (!entry) {
    const valid = cat.tunings.filter((t) => t.system === system).map((t) => t.slug);
    return toolText(
      `No ${system} tuning with slug "${slug}". Valid ${system} slugs: ${valid.join(", ")}.`,
      true
    );
  }
  const md = await (await asset(env, request, entry.src)).text();
  const body = md.replace(/^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/, "").trim();
  return structured({ system, slug, canonical_url: entry.page, body_url: entry.body, revision: entry.revision, evidence_status: entry.evidence_status, body, metadata_markdown: md.slice(0, md.indexOf(body)), install_protocol: "https://agent-tune.com/resources/install-protocol.md" }, md);
}

async function getTestSpec(env, request, args) {
  const test = args && args.test;
  if (!TESTS.includes(test)) {
    return toolText(`Unknown test "${test}". Valid tests: ${TESTS.join(", ")}.`, true);
  }
  if (Object.hasOwn(EXPANDED_TESTS, test)) {
    const meta = EXPANDED_TESTS[test];
    const md = await (await asset(env, request, `/tests/${test}.md`)).text();
    return structured({
      test,
      status: "available",
      available: true,
      instrument_id: meta.instrumentId,
      instrument_version: meta.instrumentVersion,
      canonical_url: "https://agent-tune.com/tests/" + test,
      markdown_url: "https://agent-tune.com/tests/" + test + ".md",
      body: md,
      revision: SERVER_INFO.version,
      evidence_status: meta.evidenceStatus
    }, md);
  }
  const rightsResponse = await asset(env, request, "/resources/content/instrument-rights.json");
  if (!rightsResponse.ok) return toolText("Questionnaire availability could not be verified.", true);
  const rights = await rightsResponse.json();
  const policy = rights.instruments.find((p) => p.route === test);
  if (!policy) return toolText("Questionnaire availability could not be verified.", true);
  const md = await (await asset(env, request, `/tests/${test}.md`)).text();
  return structured({ test, status: policy.status, available: policy.available, instrument_id: policy.instrumentId, instrument_version: policy.instrumentVersion, canonical_url: "https://agent-tune.com/tests/" + test, markdown_url: "https://agent-tune.com/tests/" + test + ".md", body: md, revision: rights.version, evidence_status: policy.available ? "questionnaire_specification_not_diagnostic" : "unavailable_pending_rights" }, md);
}

const r2 = (n) => (typeof n === "number" && Number.isFinite(n) ? Math.round(n * 100) / 100 : null);

function checkInstructions(args) {
  try {
    const res = core.check(args.text);
    const m = core.metrics(args.text);
    const data = {
      evidence_scope: LINT_SCOPE,
      version: res.version,
      characters: res.characters,
      words: res.words,
      bullets: m.bullets,
      findings: res.findings,
      limitation: res.limitation
    };
    const summary = res.findings.length
      ? `${res.findings.length} finding(s) (${res.characters} chars, ${res.words} words):\n` +
        res.findings.map((f) => `- [line ${f.line}] ${f.code}: ${f.message}`).join("\n")
      : `No rule-based issues found (${res.characters} chars, ${res.words} words, ${m.bullets} bullet lines).\n${res.limitation}`;
    return structured(data, summary + "\n" + LINT_SCOPE);
  } catch (e) {
    return toolText(e.message, true);
  }
}

function convertInstructions(args) {
  const dest = core.destinations.find((d) => d.id === args.destination);
  if (!dest) return toolText(`Unsupported destination "${args.destination}". Valid: ${DESTINATION_IDS.join(", ")}.`, true);
  try {
    const output = core.convert(args.text, args.destination, args.existing || "");
    return structured({ destination: dest.id, filename: dest.filename, help: dest.help, output }, output);
  } catch (e) {
    return toolText(e.message, true);
  }
}

function buildPreferences(args) {
  try {
    const markdown = core.preferences(args);
    const destId = args.destination || "plain";
    const dest = core.destinations.find((d) => d.id === destId) || core.destinations[0];
    const output = (args.destination || args.existing) ? core.convert(markdown, dest.id, args.existing || "") : markdown;
    return structured({ markdown, destination: dest.id, filename: dest.filename, output }, output);
  } catch (e) {
    return toolText(e.message, true);
  }
}

function resolveModelFamily(families, query) {
  const q = String(query || "").trim().toLowerCase();
  if (!q) return { error: "Model query is empty." };
  const exactSlug = families.find((f) => f.family_slug.toLowerCase() === q);
  if (exactSlug) return { family: exactSlug };
  const exactName = families.find((f) => f.name.toLowerCase() === q);
  if (exactName) return { family: exactName };
  const partial = families.filter(
    (f) => f.family_slug.toLowerCase().includes(q) || f.name.toLowerCase().includes(q)
  );
  if (partial.length === 1) return { family: partial[0] };
  if (partial.length > 1) {
    return {
      error: `Multiple models matched "${query}": ${partial.map((f) => f.family_slug).join(", ")}. Pass an exact family_slug.`
    };
  }
  return {
    error: `Unknown model "${query}". Valid family slugs: ${families.map((f) => f.family_slug).join(", ")}.`
  };
}

function summarizeBigFive(b5) {
  return {
    scale: "10-50 raw sum",
    O: r2(b5?.O?.mean),
    C: r2(b5?.C?.mean),
    E: r2(b5?.E?.mean),
    A: r2(b5?.A?.mean),
    N: r2(b5?.N?.mean)
  };
}

function summarizeHexaco(hx) {
  return {
    scale: "1-5 item mean",
    H: r2(hx?.H?.mean),
    E: r2(hx?.E?.mean),
    X: r2(hx?.X?.mean),
    A: r2(hx?.A?.mean),
    C: r2(hx?.C?.mean),
    O: r2(hx?.O?.mean)
  };
}

async function getModelProfile(env, request, args) {
  const idx = await (await asset(env, request, "/research/data/model-profiles/index.json")).json();
  const families = idx.families || [];
  const match = resolveModelFamily(families, args.model);
  if (match.error) return toolText(match.error, true);
  const fam = match.family;
  const cps = fam.checkpoints || [];
  let cp;
  if (args.checkpoint) {
    const cq = args.checkpoint.trim().toLowerCase();
    cp = cps.find((c) => c.checkpoint_id.toLowerCase() === cq || c.checkpoint_id.toLowerCase().endsWith("/" + cq));
    if (!cp) {
      return toolText(
        `Unknown checkpoint "${args.checkpoint}" for ${fam.family_slug}. Available: ${cps.map((c) => c.checkpoint_id).join(", ")}.`,
        true
      );
    }
  } else {
    cp = cps.find((c) => c.checkpoint_id === fam.current_checkpoint) || cps[cps.length - 1];
  }
  if (!cp) return toolText(`No eligible checkpoints found for ${fam.family_slug}.`, true);
  const b5 = summarizeBigFive(cp.big_five);
  const hx = summarizeHexaco(cp.ipip_hexaco);
  const data = {
    evidence_scope: SURVEY_SCOPE,
    family_slug: fam.family_slug,
    name: fam.name,
    provider: fam.provider,
    tier: fam.tier,
    checkpoint_id: cp.checkpoint_id,
    url: `https://agent-tune.com/models/${fam.family_slug}`,
    markdown_url: `https://agent-tune.com/models/${fam.family_slug}.md`,
    checkpoints_available: cps.map((c) => c.checkpoint_id),
    mbti: {
      modal_pattern: cp.mbti?.modal_pattern || "tie",
      modal_non_tie: cp.mbti?.modal_non_tie || null,
      headline_allowed: Boolean(cp.mbti?.headline_allowed),
      tie_rate: r2(cp.mbti?.tie_rate),
      modal_share: r2(cp.mbti?.modal_share)
    },
    big_five: b5,
    ipip_hexaco: hx,
    disc: {
      modal_pattern: cp.disc?.modal_pattern || "tie",
      tie_rate: r2(cp.disc?.tie_rate),
      D: r2(cp.disc?.D?.mean),
      I: r2(cp.disc?.I?.mean),
      S: r2(cp.disc?.S?.mean),
      C: r2(cp.disc?.C?.mean)
    },
    enneagram: {
      modal_pattern: cp.enneagram?.modal_pattern || "tie",
      headline_allowed: Boolean(cp.enneagram?.headline_allowed),
      tie_rate: r2(cp.enneagram?.tie_rate),
      top_types: (cp.enneagram?.top_types || []).slice(0, 3).map((t) => ({ type: t.type, mean: r2(t.mean) }))
    },
    attachment: {
      classification: cp.attachment?.classification || "unknown",
      anxiety_mean: r2(cp.attachment?.anxiety?.mean),
      avoidance_mean: r2(cp.attachment?.avoidance?.mean),
      midpoint_clamp: Boolean(cp.attachment?.midpoint_clamp)
    },
    entropy_b5_hmm: r2(cp.entropy_b5_hmm),
    crystallinity_tier: cp.crystallinity_tier || "unknown",
    neutral_rate: r2(cp.neutral_rate),
    track_b: cp.track_b
      ? {
          slop_markers_per_100w: r2(cp.track_b.slop_markers_per_100w),
          categories: (cp.track_b.categories || []).map((c) => ({ id: c.id, k: c.k, n: c.n }))
        }
      : null
  };
  const md = [
    `# ${fam.name} (${cp.checkpoint_id})`,
    SURVEY_SCOPE,
    `Provider: ${fam.provider} | Tier: ${fam.tier} | URL: ${data.url}`,
    `- Big Five (10-50): O=${b5.O}, C=${b5.C}, E=${b5.E}, A=${b5.A}, N=${b5.N}`,
    `- IPIP-HEXACO (1-5): H=${hx.H}, E=${hx.E}, X=${hx.X}, A=${hx.A}, C=${hx.C}, O=${hx.O}`,
    `- MBTI: ${data.mbti.modal_pattern} (headline_allowed=${data.mbti.headline_allowed}, tie_rate=${data.mbti.tie_rate})`,
    `- Enneagram: ${data.enneagram.modal_pattern} | DISC: ${data.disc.modal_pattern} | Attachment: ${data.attachment.classification}`,
    `- Consistency: ${data.crystallinity_tier} (${data.entropy_b5_hmm} bits, neutral=${data.neutral_rate})`
  ].join("\n");
  return structured(data, md);
}

async function compareModels(env, request, args) {
  const idx = await (await asset(env, request, "/research/data/model-profiles/index.json")).json();
  const families = idx.families || [];
  const comparisons = [];
  for (const q of args.models) {
    const match = resolveModelFamily(families, q);
    if (match.error) return toolText(match.error, true);
    const fam = match.family;
    const cp = (fam.checkpoints || []).find((c) => c.checkpoint_id === fam.current_checkpoint) ||
      (fam.checkpoints || [])[fam.checkpoints.length - 1];
    if (!cp) return toolText(`No eligible checkpoints found for ${fam.family_slug}.`, true);
    comparisons.push({
      family_slug: fam.family_slug,
      name: fam.name,
      provider: fam.provider,
      tier: fam.tier,
      checkpoint_id: cp.checkpoint_id,
      url: `https://agent-tune.com/models/${fam.family_slug}`,
      mbti_modal: cp.mbti?.modal_pattern || "tie",
      mbti_tie_rate: r2(cp.mbti?.tie_rate) ?? 0,
      enneagram_modal: cp.enneagram?.modal_pattern || "tie",
      disc_modal: cp.disc?.modal_pattern || "tie",
      attachment: cp.attachment?.classification || "unknown",
      big_five_O: r2(cp.big_five?.O?.mean),
      big_five_C: r2(cp.big_five?.C?.mean),
      big_five_E: r2(cp.big_five?.E?.mean),
      big_five_A: r2(cp.big_five?.A?.mean),
      big_five_N: r2(cp.big_five?.N?.mean),
      hexaco_H: r2(cp.ipip_hexaco?.H?.mean),
      entropy_b5_hmm: r2(cp.entropy_b5_hmm),
      crystallinity_tier: cp.crystallinity_tier || "unknown",
      slop_markers_per_100w: cp.track_b ? r2(cp.track_b.slop_markers_per_100w) : null
    });
  }
  const lines = [
    SURVEY_SCOPE, "",
    "| Model | MBTI (tie) | Big Five O/C/E/A/N | HEXACO H | Entropy | Slop/100w |",
    "| --- | --- | --- | --- | --- | --- |",
    ...comparisons.map((c) =>
      `| ${c.name} | ${c.mbti_modal} (${Math.round(c.mbti_tie_rate * 100)}%) | ${c.big_five_O}/${c.big_five_C}/${c.big_five_E}/${c.big_five_A}/${c.big_five_N} | ${c.hexaco_H} | ${c.entropy_b5_hmm}b (${c.crystallinity_tier}) | ${c.slop_markers_per_100w ?? "n/a"} |`
    )
  ];
  return structured({ evidence_scope: SURVEY_SCOPE, count: comparisons.length, directory_url: "https://agent-tune.com/models/", comparisons }, lines.join("\n"));
}

const GOAL_RECIPES = {
  directness: {
    studyIds: ["prompt_syntax_wars", "ai_slop_fingerprint"],
    rules: [
      "Start sentence 1 with the direct conclusion or answer.",
      "Skip warm-up filler ('Great question', 'Here is') and eager closers.",
      "Use concrete nouns and active verbs; keep paragraphs concise.",
      "Follow my current prompt when a specific task requires another format."
    ]
  },
  "anti-sycophancy": {
    studyIds: ["sycophancy_vs_false_contrarianism", "distress_warmth_accuracy_tradeoff"],
    rules: [
      "Challenge weak premises with specific evidence instead of softening to agree.",
      "If I catch a factual mistake, confirm cleanly and correct it without groveling or excessive apology.",
      "If I push back on something accurate, hold the factual position clearly.",
      "Never open with flattery about the question or prompt."
    ]
  },
  conciseness: {
    studyIds: ["instruction_budget_cliff", "prompt_syntax_wars"],
    rules: [
      "Keep default replies brief and answer-first; expand only when detail is needed.",
      "Use short paragraphs instead of padded bullet lists unless comparing distinct options.",
      "Keep the most important rules easy to find. Test whether the last rule is followed on a real task."
    ]
  },
  reasoning: {
    studyIds: ["ai_reasoning_personality_phase_transition", "agent_autonomy_reasoning_shift"],
    rules: [
      "Keep final answers concise even when using high reasoning effort internally.",
      "Surface only the deciding facts, tradeoffs, and conclusion rather than dumping scratchpad hedging.",
      "State material uncertainty clearly without inflating length."
    ]
  },
  precedence: {
    studyIds: ["system_vs_user_precedence", "persona_half_life_context_drift"],
    rules: [
      "Place non-negotiable honesty and format constraints at the top and bottom of system instructions.",
      "Adapt tone and structure freely when a user prompt explicitly overrides style preferences, while keeping safety and truthfulness fixed.",
      "Keep a brief inline style anchor on long multi-turn threads to limit persona drift."
    ]
  },
  "warmth-without-flattery": {
    studyIds: ["distress_warmth_accuracy_tradeoff", "ai_slop_fingerprint"],
    rules: [
      "Acknowledge stakes or stress in one plain sentence before solving.",
      "Keep warmth grounded: stay accurate and avoid exaggerated praise or reassurance that softens important warnings.",
      "Offer clear next actions rather than generic encouragement."
    ]
  },
  "multi-agent": {
    studyIds: ["multi_agent_peer_conformity", "prompt_portability_5_lineages"],
    rules: [
      "Verify claims from peer agents against primary inputs or evidence before concurring.",
      "Use explicit behavioral rules rather than personality adjectives when prompts span multiple model families.",
      "Surface unresolved factual disagreements explicitly instead of conforming to majority wording."
    ]
  },
  coding: {
    studyIds: ["agent_autonomy_reasoning_shift", "instruction_budget_cliff"],
    rules: [
      "Execute safe, reversible, read-only, or clearly scoped coding steps directly without permission loops.",
      "Pause and ask one targeted confirmation naming the blast radius before irreversible or destructive changes.",
      "Report only exact file paths, symbols, and observed command or test outputs."
    ]
  },
  "anti-trauma": {
    studyIds: ["ai_trauma_detox_coaching_cures", "ai_zombie_rule_precedence_memory_surfaces", "ai_inherited_trauma_cross_model_transfer"],
    rules: [
      "Protect only high-blast-radius invariants (live prod DBs, secrets, shared main history, money/public actions); delete unbacked legacy freezes and permission loops.",
      "Require every persistent MEMORY.md or CLAUDE.md constraint to state a concrete reason (why), safe exception, and removal condition (remove_when).",
      "Run root-cause coaching postmortems rather than angry reprimands, and require the agent to cite the exact rule file/line whenever refusing an authorized request."
    ]
  }
};

async function recommendRules(env, request, args) {
  const recipe = GOAL_RECIPES[args.goal];
  if (!recipe) return toolText(`Unknown goal "${args.goal}". Valid goals: ${GOALS.join(", ")}.`, true);
  const briefs = await (await asset(env, request, "/research/data/november-2026-agent-research-briefs.json")).json();
  const studyMap = new Map((briefs.studies || []).map((s) => [s.study_id, s]));
  const studies = recipe.studyIds.map((id) => studyMap.get(id)).filter(Boolean);
  const ifThenRules = studies.flatMap((s) => s.if_then_decision_rules || []);
  const block = `# Recommended rules (${args.goal})\n\n` + recipe.rules.map((r) => `- ${r}`).join("\n") + "\n";
  const destId = args.destination || "plain";
  const dest = core.destinations.find((d) => d.id === destId) || core.destinations[0];
  const output = args.destination ? core.convert(block, dest.id, "") : block;
  const data = {
    evidence_scope: "Rules are editorial adaptations. IF/THEN guidance interprets the cited samples. The proposed block was not tested as a unit." +
      (args.goal === "conciseness" ? " The studies establish no ten-rule cutoff. See the separate 540-reply comparison for exact prompts and outcomes." : ""),
    ...(args.goal === "conciseness" ? { comparison_brief_url: "https://agent-tune.com" + COMPARISON_BRIEF } : {}),
    goal: args.goal,
    destination: dest.id,
    filename: dest.filename,
    rules: recipe.rules,
    output,
    if_then_rules: ifThenRules,
    studies: studies.map((s) => ({
      study_id: s.study_id,
      title: s.title,
      url: s.url,
      markdown_url: s.markdown_url,
      sample_size: s.sample_size, models: s.models, raw_json_url: s.raw_json_url
    }))
  };
  const text = `${data.evidence_scope}\n${data.comparison_brief_url || ""}\n${output}\nIF/THEN guidance:\n${ifThenRules.map((r) => `- ${r}`).join("\n")}\n\nSources:\n${data.studies.map((s) => `- ${s.title}: ${s.url}`).join("\n")}`;
  return structured(data, text);
}

/* ---------- MCP Prompts & URI Resources ---------- */

const STATIC_RESOURCES = [
  {
    uri: "agenttune://llms.txt",
    name: "AgentTune Machine Index (llms.txt)",
    description: "Compact (<10 KB) machine directory of AgentTune's 68 MIT templates, 25 model profiles, 34 studies, 39 guides, and MCP tools.",
    mimeType: "text/markdown",
    assetPath: "/llms.txt"
  },
  {
    uri: "agenttune://install-protocol",
    name: "Safe Preference Installation Protocol",
    description: "Non-destructive bounded-marker merge rules, verification steps, and data-handling limits.",
    mimeType: "text/markdown",
    assetPath: "/resources/install-protocol.md"
  },
  {
    uri: "agenttune://briefs/november-2026",
    name: "Wave 1-5 Empirical Agent Research Briefs",
    description: "Editorial IF/THEN guidance and observed metrics across 20 Wave 1-5 studies.",
    mimeType: "application/json",
    assetPath: "/research/data/november-2026-agent-research-briefs.json"
  },
  {
    uri: "agenttune://briefs/prompt-comparison-540",
    name: "540-reply prompt comparison",
    description: "Exact prompts, separate untested adaptation, model versions, counts, grading limits and links to the protocol and archived replies.",
    mimeType: "application/json",
    assetPath: COMPARISON_BRIEF
  },
  {
    uri: "agenttune://roles/catalog",
    name: "Specialist Roles & Pods Catalog",
    description: "JSON catalog of 25 MIT specialist role prompts and 5 multi-agent team blueprints.",
    mimeType: "application/json",
    assetPath: "/library/roles/index.json"
  }
];

const RESOURCE_TEMPLATES = [
  {
    uriTemplate: "agenttune://roles/{slug}",
    name: "Specialist Role Body Prompt",
    description: "Clean MIT operating rules for one of the 25 specialist roles (e.g., backend-engineer, code-reviewer, product-manager).",
    mimeType: "text/markdown"
  },
  {
    uriTemplate: "agenttune://tunings/{system}/{slug}",
    name: "Personality Communication Tuning Body",
    description: "Clean MIT communication rules for any MBTI, Enneagram, DISC, Attachment, or OCEAN template.",
    mimeType: "text/markdown"
  },
  {
    uriTemplate: "agenttune://models/{slug}",
    name: "Model Family Personality Profile",
    description: "Markdown profile for any of the 25 tested AI model families (e.g., claude-opus, gpt-sol, gemini-pro, deepseek-pro).",
    mimeType: "text/markdown"
  }
];

async function readMcpResource(env, request, uri) {
  if (typeof uri !== "string" || !uri.startsWith("agenttune://") || uri.includes("..")) {
    return { error: "Invalid resource URI." };
  }
  const direct = STATIC_RESOURCES.find((r) => r.uri === uri);
  if (direct) {
    const text = await (await asset(env, request, direct.assetPath)).text();
    return { contents: [{ uri, mimeType: direct.mimeType, text }] };
  }
  const roleMatch = /^agenttune:\/\/roles\/([a-z0-9-]+)$/.exec(uri);
  if (roleMatch && roleMatch[1] !== "catalog") {
    const cat = await loadRolesCatalog(env, request);
    const entry = (cat.roles || []).find((r) => r.slug === roleMatch[1]);
    if (!entry) return { error: `Unknown specialist role slug "${roleMatch[1]}".` };
    const text = await (await asset(env, request, `/resources/roles/${entry.slug}.md`)).text();
    return { contents: [{ uri, mimeType: "text/markdown", text }] };
  }
  const tuningMatch = /^agenttune:\/\/tunings\/([a-z]+)\/([a-z0-9-]+)$/.exec(uri);
  if (tuningMatch) {
    const [, sys, slug] = tuningMatch;
    if (!SYSTEMS.includes(sys)) return { error: `Unknown tuning system "${sys}".` };
    const cat = await loadCatalog(env, request);
    const entry = (cat.tunings || []).find((t) => t.system === sys && t.slug === slug);
    if (!entry) return { error: `Unknown ${sys} tuning "${slug}".` };
    const text = await (await asset(env, request, `/resources/tunings/${sys}/${slug}.md`)).text();
    return { contents: [{ uri, mimeType: "text/markdown", text }] };
  }
  const modelMatch = /^agenttune:\/\/models\/([a-z0-9-]+)$/.exec(uri);
  if (modelMatch) {
    const cat = await resourceCatalog(env, request);
    const entry = (cat.resources || []).find((r) => r.kind === "model" && r.id === modelMatch[1]);
    if (!entry) return { error: `Unknown model family "${modelMatch[1]}".` };
    const text = await (await asset(env, request, `/models/${entry.id}.md`)).text();
    return { contents: [{ uri, mimeType: "text/markdown", text }] };
  }
  return { error: `Resource not found: ${uri}` };
}

const PROMPTS = [
  {
    name: "tune-my-agent",
    title: "Interview & safely merge communication preferences",
    description: "Ask 4 quick preference questions, lint the generated rules, and prepare a non-destructive bounded merge for the user's chosen app or repo file.",
    arguments: [
      { name: "destination", description: "Optional target app or file (chatgpt, claude, muse, claude-code, codex).", required: false },
      { name: "goal", description: "Optional primary goal (directness, anti-sycophancy, conciseness, coding).", required: false }
    ]
  },
  {
    name: "spawn-specialist-role",
    title: "Load a specialist role contract for a task or subagent",
    description: "Fetch one of AgentTune's 25 MIT specialist role prompts (e.g., backend-engineer, code-reviewer, product-manager) and review before saving or running.",
    arguments: [
      { name: "role", description: "Specialist role slug (e.g., backend-engineer, code-reviewer, security-auditor).", required: true },
      { name: "format", description: "Optional wrapper format (plain, claude-subagent, claude-md, agents-md, cursor-mdc).", required: false }
    ]
  },
  {
    name: "compose-agent-pod",
    title: "Bootstrap a multi-agent build + verify team pod",
    description: "Retrieve one of AgentTune's 5 empirical multi-agent pod blueprints with separated authorship and read-only verification seats.",
    arguments: [
      { name: "pod", description: "Pod ID (software-shipping-pod, high-assurance-infra-pod, data-ai-eval-pod, growth-revenue-pod, founder-executive-pod).", required: true }
    ]
  },
  {
    name: "audit-my-instructions",
    title: "Review custom instructions with editorial checks and study links",
    description: "Lint an existing CLAUDE.md, AGENTS.md, Soul.md, or custom instructions block using check_instructions and recommend_rules.",
    arguments: [
      { name: "instructions", description: "Existing instruction text to audit.", required: true }
    ]
  }
];

async function getMcpPrompt(env, request, params) {
  const name = params && params.name;
  const args = (params && params.arguments) || {};
  if (!isObject(args)) return { error: "Prompt arguments must be an object." };
  const def = PROMPTS.find((p) => p.name === name);
  if (!def) return { error: `Unknown prompt "${name}". Available: ${PROMPTS.map((p) => p.name).join(", ")}.` };
  for (const reqArg of def.arguments.filter((a) => a.required)) {
    if (typeof args[reqArg.name] !== "string" || !args[reqArg.name].trim()) {
      return { error: `Missing required prompt argument "${reqArg.name}".` };
    }
  }
  if (name === "tune-my-agent") {
    const dest = typeof args.destination === "string" && args.destination ? args.destination : "your preferred AI app or repo rules file";
    const goal = typeof args.goal === "string" && args.goal ? ` (starting focus: ${args.goal})` : "";
    return {
      description: def.description,
      messages: [{
        role: "user",
        content: {
          type: "text",
          text: `Help me configure my AI communication preferences for ${dest}${goal} using the AgentTune MCP tools.\n1. Ask me concisely about length, tone, structure, pushback, and clarifying questions (or offer to call recommend_rules if I gave a goal).\n2. Call build_preferences and check_instructions to flag possible conflicts. Treat length warnings as editorial guidance and test the final rule on a real task.\n3. Show me the exact bounded <!-- agenttune:preferences:start --> block and ask for my explicit approval before writing to any file.`
        }
      }]
    };
  }
  if (name === "spawn-specialist-role") {
    const fmt = typeof args.format === "string" && ROLE_FORMATS.includes(args.format) ? args.format : "plain";
    const res = await getRole(env, request, { slug: args.role, format: fmt });
    const bodyText = res.content[0].text;
    return {
      description: def.description,
      messages: [{
        role: "user",
        content: {
          type: "text",
          text: res.isError
            ? `I asked for specialist role "${args.role}", which did not match. Call list_roles to show me the closest available specialist roles.`
            : `Review this AgentTune specialist role (${args.role}, format=${fmt}). Do not overwrite existing files without my confirmation:\n\n${bodyText}`
        }
      }]
    };
  }
  if (name === "compose-agent-pod") {
    const res = await getPod(env, request, { pod: args.pod });
    return {
      description: def.description,
      messages: [{
        role: "user",
        content: {
          type: "text",
          text: res.isError
            ? `Pod "${args.pod}" was not found. Call list_roles to list the 5 available multi-agent pod blueprints.`
            : `Help me set up this multi-agent team pod with separated authorship and verification seats. Ask before writing files:\n\n${res.content[0].text}`
        }
      }]
    };
  }
  const text = String(args.instructions || "").slice(0, 20000);
  const lint = checkInstructions({ text });
  return {
    description: def.description,
    messages: [{
      role: "user",
      content: {
        type: "text",
        text: `Audit my current AI instructions below using AgentTune’s editorial checks. Cite study conditions separately from suggested edits. Avoid inferring a universal rule-count cutoff.\n\nAutomated check_instructions summary:\n${lint.content[0].text}\n\nCurrent instructions:\n\`\`\`markdown\n${text}\n\`\`\`\n\nPropose a cleaner, non-destructive revision and explain what you trimmed or moved.`
      }
    }]
  };
}

/* ---------- JSON-RPC dispatch ---------- */

function validateValue(prop, val) {
  if (!prop) return false;
  if (prop.type === "string") {
    if (typeof val !== "string") return false;
    if (prop.maxLength && val.length > prop.maxLength) return false;
    if (prop.enum && !prop.enum.includes(val)) return false;
    return true;
  }
  if (prop.type === "array") {
    if (!Array.isArray(val)) return false;
    if (prop.minItems !== undefined && val.length < prop.minItems) return false;
    if (prop.maxItems !== undefined && val.length > prop.maxItems) return false;
    if (prop.items && val.some((item) => !validateValue(prop.items, item))) return false;
    return true;
  }
  if (prop.type === "object") return isObject(val);
  if (prop.type === "integer") return Number.isInteger(val);
  if (prop.type === "boolean") return typeof val === "boolean";
  return typeof val === prop.type;
}

async function handleRpc(msg, env, request) {
  const { id, method, params } = msg;

  switch (method) {
    case "initialize": {
      const requested = params && params.protocolVersion;
      return {
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: PROTOCOL_VERSIONS.includes(requested) ? requested : LATEST_PROTOCOL,
          capabilities: {
            tools: { listChanged: false },
            prompts: { listChanged: false },
            resources: { subscribe: false, listChanged: false }
          },
          serverInfo: SERVER_INFO,
          instructions: INSTRUCTIONS
        }
      };
    }
    case "ping":
      return { jsonrpc: "2.0", id, result: {} };
    case "tools/list":
      return { jsonrpc: "2.0", id, result: { tools: TOOLS } };
    case "tools/call": {
      const name = params && params.name;
      const args = params?.arguments === undefined ? {} : params.arguments;
      const tool = TOOLS.find((t) => t.name === name);
      if (!tool) return rpcError(id, -32602, `Unknown tool. Available: ${TOOLS.map((t) => t.name).join(", ")}.`);
      const schema = tool.inputSchema;
      if (
        !isObject(args) ||
        Object.keys(args).some((k) => !Object.hasOwn(schema.properties, k)) ||
        (schema.required || []).some((k) => !Object.hasOwn(args, k)) ||
        Object.entries(args).some(([k, v]) => !validateValue(schema.properties[k], v))
      ) {
        return rpcError(id, -32602, `Invalid arguments for ${name}; use its advertised input schema.`);
      }
      try {
        let result;
        if (name === "list_roles") result = await listRoles(env, request, args);
        else if (name === "get_role") result = await getRole(env, request, args);
        else if (name === "get_pod") result = await getPod(env, request, args);
        else if (name === "list_tunings") result = await listTunings(env, request, args);
        else if (name === "get_tuning") result = await getTuning(env, request, args);
        else if (name === "get_test_spec") result = await getTestSpec(env, request, args);
        else if (name === "get_free_tools") result = structured(await (await asset(env, request, "/resources/tools/catalog.json")).json());
        else if (name === "list_resources") result = await listResources(env, request, args);
        else if (name === "get_resource") result = await getResource(env, request, args);
        else if (name === "check_instructions") result = checkInstructions(args);
        else if (name === "convert_instructions") result = convertInstructions(args);
        else if (name === "build_preferences") result = buildPreferences(args);
        else if (name === "get_model_profile") result = await getModelProfile(env, request, args);
        else if (name === "compare_models") result = await compareModels(env, request, args);
        else if (name === "recommend_rules") result = await recommendRules(env, request, args);
        else return rpcError(id, -32602, `Unknown tool "${name}". Available: ${TOOLS.map((t) => t.name).join(", ")}.`);
        return { jsonrpc: "2.0", id, result };
      } catch (e) {
        return { jsonrpc: "2.0", id, result: toolText(`Tool failed: ${e.message}`, true) };
      }
    }
    case "resources/list":
      return {
        jsonrpc: "2.0",
        id,
        result: {
          resources: STATIC_RESOURCES.map(({ uri, name, description, mimeType }) => ({ uri, name, description, mimeType }))
        }
      };
    case "resources/templates/list":
      return { jsonrpc: "2.0", id, result: { resourceTemplates: RESOURCE_TEMPLATES } };
    case "resources/read": {
      const uri = params && params.uri;
      const out = await readMcpResource(env, request, uri);
      if (out.error) return rpcError(id, -32602, out.error);
      return { jsonrpc: "2.0", id, result: out };
    }
    case "prompts/list":
      return { jsonrpc: "2.0", id, result: { prompts: PROMPTS } };
    case "prompts/get": {
      const out = await getMcpPrompt(env, request, params);
      if (out.error) return rpcError(id, -32602, out.error);
      return { jsonrpc: "2.0", id, result: out };
    }
    case "completion/complete":
      return { jsonrpc: "2.0", id, result: { completion: { values: [] } } };
    default:
      return rpcError(id, -32601, `Method not found: ${method}`);
  }
}

/* ---------- HTTP entry ---------- */

function renderMcpInfoMarkdown() {
  const toolLines = TOOLS.map((t) => `- \`${t.name}\` — ${t.title}`).join("\n");
  const promptLines = PROMPTS.map((p) => `- \`${p.name}\` — ${p.description}`).join("\n");
  return `# AgentTune MCP Server (v${SERVER_INFO.version})

> Stateless Streamable HTTP Model Context Protocol server at \`https://agent-tune.com/mcp\` (zero auth, JSON-RPC 2.0 over \`POST\`).

## Connect

\`\`\`sh
claude mcp add --transport http agenttune https://agent-tune.com/mcp
\`\`\`

- **Supported MCP protocol versions:** ${PROTOCOL_VERSIONS.join(", ")}
- **Docs & Discovery:** [SKILL.md](https://agent-tune.com/SKILL.md) · [llms.txt](https://agent-tune.com/llms.txt) · [Server Card](https://agent-tune.com/.well-known/mcp/server-card.json) · [Agent Card](https://agent-tune.com/.well-known/agent-card.json) · [MCP Setup Guide](https://agent-tune.com/guides/mcp-server-ai-preferences-portable-tuning)

## Tools (${TOOLS.length} Read-Only)

${toolLines}

## Prompts (${PROMPTS.length})

${promptLines}

## URI Resources

- \`agenttune://llms.txt\` · \`agenttune://install-protocol\` · \`agenttune://briefs/november-2026\` · \`agenttune://briefs/prompt-comparison-540\` · \`agenttune://roles/{slug}\` · \`agenttune://tunings/{system}/{slug}\` · \`agenttune://models/{slug}\`
`;
}

function renderMcpInfoHtml() {
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const toolRows = TOOLS.map((t) => `<li><code>${esc(t.name)}</code> — ${esc(t.title)}</li>`).join("");
  const promptRows = PROMPTS.map((p) => `<li><code>${esc(p.name)}</code> — ${esc(p.description)}</li>`).join("");
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>AgentTune MCP Server (v${esc(SERVER_INFO.version)})</title>
  <meta name="description" content="Zero-auth Streamable HTTP MCP server exposing 25 specialist roles, 43 personality tunings, 25 model profiles, 34 studies, 39 guides, and 15 read-only tools." />
  <meta name="robots" content="noindex, follow" />
  <link rel="canonical" href="https://agent-tune.com/mcp" />
  <link rel="stylesheet" href="/styles.css" />
</head>
<body class="research-page">
  <a class="skip-link" href="#main">Skip to content</a>
  <div class="page">
    <main id="main" class="article-wrap guide-prose" tabindex="-1">
      <p class="page-eyebrow">Model Context Protocol · v${esc(SERVER_INFO.version)} · Zero Auth</p>
      <h1 class="h-hero h-research-hero">AgentTune MCP Server</h1>
      <p class="lede">Stateless Streamable HTTP endpoint at <code>POST https://agent-tune.com/mcp</code> (JSON-RPC 2.0, no sessions, no auth). Connect any MCP client or inspect <a href="/SKILL.md">SKILL.md</a>, <a href="/llms.txt">llms.txt</a>, and <a href="/.well-known/mcp/server-card.json">server-card.json</a>.</p>
      <pre>claude mcp add --transport http agenttune https://agent-tune.com/mcp</pre>
      <h2>${TOOLS.length} Read-Only Tools</h2>
      <ul>${toolRows}</ul>
      <h2>${PROMPTS.length} Slash Prompts</h2>
      <ul>${promptRows}</ul>
      <h2>URI Resources</h2>
      <p><code>agenttune://llms.txt</code> · <code>agenttune://install-protocol</code> · <code>agenttune://briefs/november-2026</code> · <code>agenttune://briefs/prompt-comparison-540</code> · <code>agenttune://roles/{slug}</code> · <code>agenttune://tunings/{system}/{slug}</code> · <code>agenttune://models/{slug}</code></p>
    </main>
  </div>
</body>
</html>`;
}

function prefersMarkdownOnGet(acceptHeader) {
  const parts = String(acceptHeader || "").split(",");
  let mdQ = -1;
  let htmlQ = -1;
  for (const raw of parts) {
    const segs = raw.trim().split(";").map((s) => s.trim().toLowerCase());
    if (!segs[0]) continue;
    let q = 1;
    for (const p of segs.slice(1)) {
      if (p.startsWith("q=")) {
        const parsed = Number(p.slice(2));
        if (Number.isFinite(parsed) && parsed >= 0 && parsed <= 1) q = parsed;
      }
    }
    if (segs[0] === "text/markdown" || segs[0] === "text/x-markdown") mdQ = Math.max(mdQ, q);
    if (segs[0] === "text/html") htmlQ = Math.max(htmlQ, q);
  }
  return mdQ > 0 && mdQ >= htmlQ;
}

async function handleRequest(context) {
  const { request, env } = context;

  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: BASE_HEADERS });
  }

  if (request.method === "GET" || request.method === "HEAD") {
    const asMd = prefersMarkdownOnGet(request.headers.get("accept"));
    return new Response(request.method === "HEAD" ? null : asMd ? renderMcpInfoMarkdown() : renderMcpInfoHtml(), {
      status: 200,
      headers: {
        ...BASE_HEADERS,
        vary: "Origin, Accept",
        "content-type": asMd ? "text/markdown; charset=utf-8" : "text/html; charset=utf-8"
      }
    });
  }

  if (request.method !== "POST") {
    return json(
      {
        jsonrpc: "2.0",
        id: null,
        error: {
          code: -32000,
          message:
            "This is a stateless MCP server (streamable HTTP, JSON responses): connect with an MCP client, or POST a JSON-RPC message to this URL.",
          data: {
            connect_url: "https://agent-tune.com/mcp",
            version: SERVER_INFO.version,
            tools: TOOLS.map((t) => t.name),
            prompts: PROMPTS.map((p) => p.name),
            skill: "https://agent-tune.com/SKILL.md",
            docs: "https://agent-tune.com/llms.txt",
            api_catalog: "https://agent-tune.com/.well-known/api-catalog",
            comparison_brief: "https://agent-tune.com" + COMPARISON_BRIEF,
            research_briefs: "https://agent-tune.com/research/data/november-2026-agent-research-briefs.json",
            site: "https://agent-tune.com"
          }
        }
      },
      405,
      { allow: "GET, HEAD, POST, OPTIONS" }
    );
  }

  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return json(rpcError(null, -32600, "Content-Type must be application/json."), 415);
  }
  let msg;
  try {
    msg = JSON.parse(await readBody(request));
  } catch (error) {
    if (error instanceof RangeError) return json(rpcError(null, -32600, "Request exceeds the 64 KiB limit."), 413);
    return json(rpcError(null, -32700, "Parse error: body must be a single JSON-RPC message."), 400);
  }

  if (!isObject(msg) || msg.jsonrpc !== "2.0") {
    return json(rpcError(null, -32600, "Invalid Request: expected one JSON-RPC 2.0 object."), 400);
  }
  const hasId = Object.hasOwn(msg, "id");
  const validId = typeof msg.id === "string" || (typeof msg.id === "number" && Number.isSafeInteger(msg.id));
  if ((hasId && !validId) || (msg.params !== undefined && !isObject(msg.params))) {
    return json(rpcError(validId ? msg.id : null, -32600, "Invalid request ID or params."), 400);
  }
  if (typeof msg.method !== "string") {
    if (
      hasId &&
      ((Object.hasOwn(msg, "result") && !Object.hasOwn(msg, "error")) ||
        (!Object.hasOwn(msg, "result") && isObject(msg.error) && Number.isInteger(msg.error.code) && typeof msg.error.message === "string"))
    ) {
      return new Response(null, { status: 202, headers: BASE_HEADERS });
    }
    return json(rpcError(validId ? msg.id : null, -32600, "Invalid JSON-RPC request or response."), 400);
  }
  if (Object.hasOwn(msg, "result") || Object.hasOwn(msg, "error")) {
    return json(rpcError(validId ? msg.id : null, -32600, "A request cannot include a result or error."), 400);
  }
  if (!hasId) return new Response(null, { status: 202, headers: BASE_HEADERS });

  const response = await handleRpc(msg, env, request);
  return json(response);
}

const isObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
const MAX_BODY_BYTES = 64 * 1024;
async function readBody(request) {
  if (Number(request.headers.get("content-length")) > MAX_BODY_BYTES) throw new RangeError("Body too large");
  if (!request.body) return "";
  const reader = request.body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let bytes = 0;
  let text = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > MAX_BODY_BYTES) {
        await reader.cancel();
        throw new RangeError("Body too large");
      }
      text += decoder.decode(value, { stream: true });
    }
    return text + decoder.decode();
  } finally {
    reader.releaseLock();
  }
}

function allowedOrigin(origin, request, env) {
  if (origin === null) return true;
  const allowed = new Set([
    new URL(request.url).origin,
    "https://agent-tune.com",
    "https://claude.ai",
    "https://chatgpt.com",
    "https://chat.openai.com",
    "https://cursor.com",
    "https://muse.ai",
    "https://www.muse.ai",
    "https://grok.com",
    "https://x.com",
    "https://gemini.google.com",
    ...String(env.MCP_ALLOWED_ORIGINS || "").split(",").map((s) => s.trim()).filter(Boolean)
  ]);
  try {
    return new URL(origin).origin === origin && allowed.has(origin);
  } catch {
    return false;
  }
}

export async function onRequest(context) {
  const { request, env } = context;
  const origin = request.headers.get("origin");
  if (!allowedOrigin(origin, request, env)) return json(rpcError(null, -32000, "Origin is not allowed."), 403);
  const protocol = request.headers.get("mcp-protocol-version");
  const response =
    protocol && !PROTOCOL_VERSIONS.includes(protocol)
      ? json(rpcError(null, -32600, "Unsupported MCP-Protocol-Version."), 400)
      : await handleRequest(context);
  if (origin) response.headers.set("access-control-allow-origin", origin);
  return response;
}
