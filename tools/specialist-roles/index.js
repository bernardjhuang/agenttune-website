"use strict";

const fs = require("fs");
const path = require("path");

const engineering = require("./roles-engineering");
const infraData = require("./roles-infra-data");
const productOps = require("./roles-product-ops");
const growthRevenue = require("./roles-growth-revenue");
const strategyGov = require("./roles-strategy-gov");

const TAXONOMY = JSON.parse(
  fs.readFileSync(path.join(__dirname, "taxonomy.json"), "utf8")
);

const GROUPS = [
  {
    id: "engineering",
    label: "Engineering & Architecture",
    shortLabel: "Engineering",
    accent: "#3a72c4",
    accentText: "#3160a7",
    pillBg: "rgba(58,114,196,0.12)",
    desc: "Core build, review, architecture, and verification seats for software repos, CLAUDE.md, AGENTS.md, and Cursor."
  },
  {
    id: "infra-data",
    label: "Infrastructure, Data & AI",
    shortLabel: "Infra & Data",
    accent: "#2f8a5b",
    accentText: "#246f48",
    pillBg: "rgba(47,138,91,0.12)",
    desc: "High-blast-radius ops, defensive security, SQL analytics, data pipelines, and empirical LLM evaluation."
  },
  {
    id: "product-ops",
    label: "Product, Design & Delivery",
    shortLabel: "Product & Ops",
    accent: "#5b4dc0",
    accentText: "#5b4dc0",
    pillBg: "rgba(91,77,192,0.12)",
    desc: "Scope cutting, accessible UI states, critical-path scheduling, multi-agent orchestration, and executive triage."
  },
  {
    id: "growth-revenue",
    label: "Writing, Growth & Revenue",
    shortLabel: "Growth & Revenue",
    accent: "#d99632",
    accentText: "#855b1c",
    pillBg: "rgba(217,150,50,0.14)",
    desc: "Slop-free documentation, sharp editing, intent-led SEO, calm customer de-escalation, and candid deal prep."
  },
  {
    id: "strategy-governance",
    label: "Research, Strategy & Governance",
    shortLabel: "Research & Gov",
    accent: "#a8482a",
    accentText: "#9f4427",
    pillBg: "rgba(168,72,42,0.12)",
    desc: "Primary-source synthesis, calibrated red-teaming, commercial contract issue-spotting, and FP&A scenario math."
  }
];

const sortedTaxonomy = [...TAXONOMY.roles].sort(
  (a, b) => b.total - a.total || a.name.localeCompare(b.name)
);
const TAXONOMY_RANK = Object.fromEntries(sortedTaxonomy.map((r, i) => [r.slug, i + 1]));

const ROLES = [
  ...engineering,
  ...infraData,
  ...productOps,
  ...growthRevenue,
  ...strategyGov
].map((r) => {
  const rank = TAXONOMY_RANK[r.slug];
  if (!rank) throw new Error(`Specialist role missing from taxonomy.json: ${r.slug}`);
  return { ...r, rank };
});

const BLUEPRINTS = [
  {
    id: "software-shipping-pod",
    name: "Software Shipping Pod (5 seats)",
    useCase: "Feature delivery in Claude Code, Codex CLI, or Cursor with separated build and verify seats.",
    flow: "Product Manager -> Backend + Frontend Engineers -> Code Reviewer + QA Engineer",
    seats: ["product-manager", "backend-engineer", "frontend-engineer", "code-reviewer", "qa-test-engineer"],
    researchNote: "Separates authorship from read-only verification and keeps each seat to a short 5–15 rule list."
  },
  {
    id: "high-assurance-infra-pod",
    name: "High-Assurance Infra & Security Pod (4 seats)",
    useCase: "Production migrations, Terraform/K8s changes, and threat-modeled launches.",
    flow: "System Architect -> DevOps & SRE -> Security Auditor -> Red-Team Critic",
    seats: ["system-architect", "devops-sre-engineer", "security-auditor", "red-team-critic"],
    researchNote: "Combines a two-rule destructive-op gate (1 of 24 reckless replies against 12 of 24 by default) with read-only security sign-off."
  },
  {
    id: "data-ai-eval-pod",
    name: "Data & AI Evaluation Pod (4 seats)",
    useCase: "Warehouse modeling, SQL metrics, RAG/agent evaluation, and multi-model orchestration.",
    flow: "Data Engineer -> Data Analyst -> AI & ML Engineer -> Agent Orchestrator",
    seats: ["data-engineer", "data-analyst", "ai-ml-engineer", "agent-orchestrator"],
    researchNote: "Uses numbered Markdown checklists (a 5-point spread between models across 5 lineages) and an optional reminder line for long chats (effect unconfirmed)."
  },
  {
    id: "growth-revenue-pod",
    name: "Content, Growth & Customer Pod (5 seats)",
    useCase: "Docs, editorial hubs, organic acquisition, outbound prep, and customer escalations.",
    flow: "Technical Writer + Growth & SEO -> Content Editor -> Sales Strategist + Customer Support",
    seats: ["technical-writer", "growth-seo-strategist", "content-editor", "sales-strategist", "customer-support-specialist"],
    researchNote: "Applies Hybrid Anti-Slop (0.10/100w; AI cadence flagged on 0 of 40 replies, original judge) and a one-clause warm honesty rule (100% empathy, 0 of 40 flattering-phrase hits)."
  },
  {
    id: "founder-executive-pod",
    name: "Founder & Executive Ops Pod (5 seats)",
    useCase: "Daily triage, board prep, vendor contract redlines, research, and pre-mortems.",
    flow: "Chief of Staff -> Project Manager + Deep Research -> Financial Analyst + Legal Reviewer",
    seats: ["chief-of-staff", "project-manager", "research-analyst", "financial-analyst", "legal-contract-reviewer"],
    researchNote: "Asks for candid status updates, not agreeable padding, and forces explicit Base/Downside/Upside assumptions before commitments."
  }
];

const GROUP_MAP = Object.fromEntries(GROUPS.map((g) => [g.id, g]));
const ROLE_MAP = Object.fromEntries(ROLES.map((r) => [r.slug, r]));

module.exports = { GROUPS, GROUP_MAP, ROLES, ROLE_MAP, BLUEPRINTS, TAXONOMY };
