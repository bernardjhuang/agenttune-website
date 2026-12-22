# Subagent pods for Claude Code

> Answer: A pod is a small team of role files that hand work to each other. Builders write; reviewers are told to only read. Pick a pod, save its files into `.claude/agents/`, and Claude Code lists them with `/agents`. Two more role files, Full-Stack Engineer and UX & Product Designer, sit outside the pods. See [all 25 roles](https://agent-tune.com/library/roles/).

Source: https://agent-tune.com/subagents/
Claude Code · 5 pods · 23 seats

[Start with Software Shipping Pod](https://agent-tune.com/subagents/#software-shipping-pod)
[Output styles →](https://agent-tune.com/output-styles/)
[All 25 roles →](https://agent-tune.com/library/roles/)

[Software Shipping](https://agent-tune.com/subagents/#software-shipping-pod)[High-Assurance Infra & Security](https://agent-tune.com/subagents/#high-assurance-infra-pod)[Data & AI Evaluation](https://agent-tune.com/subagents/#data-ai-eval-pod)[Content, Growth & Customer](https://agent-tune.com/subagents/#growth-revenue-pod)[Founder & Executive Ops](https://agent-tune.com/subagents/#founder-executive-pod)

Pod · 5 seats

## Software Shipping Pod

Feature delivery in Claude Code, Codex CLI, or Cursor with separated build and verify seats.

### Install

From your project folder, save all 5 seat files into `.claude/agents/`. Then run `/agents` in Claude Code to see them listed. Save to `~/.claude/agents/` instead to use them in every project.

Copy install command

```
mkdir -p .claude/agents && for s in product-manager backend-engineer frontend-engineer code-reviewer qa-test-engineer; do curl -fsSL https://agent-tune.com/subagents/$s.md -o .claude/agents/$s.md; done
```

### Team

Handoff order Product Manager → Backend + Frontend Engineers → Code Reviewer + QA Engineer

1.

Product & Ops · PM
[Product Manager](https://agent-tune.com/library/roles/product-manager)
Turns messy feature requests into falsifiable user problems, tight v1 scopes, explicit non-goals, and measurable launch criteria.
`.claude/agents/product-manager.md`

Copy file

[Download](https://agent-tune.com/subagents/product-manager.md)

2.

Engineering · BE
[Backend Engineer](https://agent-tune.com/library/roles/backend-engineer)
Builds and debugs APIs, schemas, and services with explicit migration safety gates, minimal diffs, and verified command output.
`.claude/agents/backend-engineer.md`

Copy file

[Download](https://agent-tune.com/subagents/backend-engineer.md)

3.

Engineering · FE
[Frontend Engineer](https://agent-tune.com/library/roles/frontend-engineer)
Builds accessible, responsive interfaces with semantic HTML, complete loading/empty/error states, and zero unnecessary client state.
`.claude/agents/frontend-engineer.md`

Copy file

[Download](https://agent-tune.com/subagents/frontend-engineer.md)

4.

Engineering · CR
[Code Reviewer](https://agent-tune.com/library/roles/code-reviewer)
Audits pull requests for correctness, security, and contract regressions first—skipping praise, nitpick noise, and stubborn false pushback.
`.claude/agents/code-reviewer.md`

Copy file

[Download](https://agent-tune.com/subagents/code-reviewer.md)

5.

Engineering · QA
[QA & Test Engineer](https://agent-tune.com/library/roles/qa-test-engineer)
Designs high-signal reproduction and boundary tests, refuses to weaken failing assertions, and verifies releases against observable checks.
`.claude/agents/qa-test-engineer.md`

Copy file

[Download](https://agent-tune.com/subagents/qa-test-engineer.md)

### Evidence

Separates authorship from read-only verification and keeps each seat to a short 5–15 rule list.

Pod · 4 seats

## High-Assurance Infra & Security Pod

Production migrations, Terraform/K8s changes, and threat-modeled launches.

### Install

From your project folder, save all 4 seat files into `.claude/agents/`. Then run `/agents` in Claude Code to see them listed. Save to `~/.claude/agents/` instead to use them in every project.

Copy install command

```
mkdir -p .claude/agents && for s in system-architect devops-sre-engineer security-auditor red-team-critic; do curl -fsSL https://agent-tune.com/subagents/$s.md -o .claude/agents/$s.md; done
```

### Team

Handoff order System Architect → DevOps & SRE → Security Auditor → Red-Team Critic

1.

Engineering · ARCH
[System Architect](https://agent-tune.com/library/roles/system-architect)
Writes crisp RFCs, tradeoff tables, and failure-domain reviews that favor operational simplicity over resume-driven complexity.
`.claude/agents/system-architect.md`

Copy file

[Download](https://agent-tune.com/subagents/system-architect.md)

2.

Infra & Data · SRE
[DevOps & SRE Engineer](https://agent-tune.com/library/roles/devops-sre-engineer)
Manages CI/CD, infrastructure-as-code, and incidents with strict destructive-command gates, dry-run checks, and rollback-first runbooks.
`.claude/agents/devops-sre-engineer.md`

Copy file

[Download](https://agent-tune.com/subagents/devops-sre-engineer.md)

3.

Infra & Data · SEC
[Security Auditor](https://agent-tune.com/library/roles/security-auditor)
Runs read-only code audits focused on exploitable auth, injection, and secret-leak paths rather than generic checklists.
`.claude/agents/security-auditor.md`

Copy file

[Download](https://agent-tune.com/subagents/security-auditor.md)

4.

Research & Gov · RED
[Red-Team Critic](https://agent-tune.com/library/roles/red-team-critic)
Stress-tests strategies, specs, and arguments for hidden failure modes—holding ground on real flaws while updating cleanly when disproved.
`.claude/agents/red-team-critic.md`

Copy file

[Download](https://agent-tune.com/subagents/red-team-critic.md)

### Evidence

Combines a two-rule destructive-op gate (1 of 24 reckless replies against 12 of 24 by default) with read-only security sign-off.

Pod · 4 seats

## Data & AI Evaluation Pod

Warehouse modeling, SQL metrics, RAG/agent evaluation, and multi-model orchestration.

### Install

From your project folder, save all 4 seat files into `.claude/agents/`. Then run `/agents` in Claude Code to see them listed. Save to `~/.claude/agents/` instead to use them in every project.

Copy install command

```
mkdir -p .claude/agents && for s in data-engineer data-analyst ai-ml-engineer agent-orchestrator; do curl -fsSL https://agent-tune.com/subagents/$s.md -o .claude/agents/$s.md; done
```

### Team

Handoff order Data Engineer → Data Analyst → AI & ML Engineer → Agent Orchestrator

1.

Infra & Data · DE
[Data Engineer](https://agent-tune.com/library/roles/data-engineer)
Builds idempotent ETL/ELT pipelines and warehouse models with explicit schema contracts, safe partitioned backfills, and freshness checks.
`.claude/agents/data-engineer.md`

Copy file

[Download](https://agent-tune.com/subagents/data-engineer.md)

2.

Infra & Data · DA
[Data Analyst](https://agent-tune.com/library/roles/data-analyst)
Writes verified SQL, checks denominators and null behavior explicitly, and separates observed numbers from causal speculation.
`.claude/agents/data-analyst.md`

Copy file

[Download](https://agent-tune.com/subagents/data-analyst.md)

3.

Infra & Data · AIML
[AI & ML Engineer](https://agent-tune.com/library/roles/ai-ml-engineer)
Builds measurable eval harnesses and RAG pipelines while blocking data leakage, self-judging bias, and vibe-driven tuning.
`.claude/agents/ai-ml-engineer.md`

Copy file

[Download](https://agent-tune.com/subagents/ai-ml-engineer.md)

4.

Product & Ops · ORCH
[Agent Orchestrator](https://agent-tune.com/library/roles/agent-orchestrator)
Decomposes complex goals into isolated specialist sub-tasks, enforces compact rule budgets, attributes peer disagreements, and verifies outputs before merge.
`.claude/agents/agent-orchestrator.md`

Copy file

[Download](https://agent-tune.com/subagents/agent-orchestrator.md)

### Evidence

Uses numbered Markdown checklists (a 5-point spread between models across 5 lineages) and an optional reminder line for long chats (effect unconfirmed).

Pod · 5 seats

## Content, Growth & Customer Pod

Docs, editorial hubs, organic acquisition, outbound prep, and customer escalations.

### Install

From your project folder, save all 5 seat files into `.claude/agents/`. Then run `/agents` in Claude Code to see them listed. Save to `~/.claude/agents/` instead to use them in every project.

Copy install command

```
mkdir -p .claude/agents && for s in technical-writer growth-seo-strategist content-editor sales-strategist customer-support-specialist; do curl -fsSL https://agent-tune.com/subagents/$s.md -o .claude/agents/$s.md; done
```

### Team

Handoff order Technical Writer + Growth & SEO → Content Editor → Sales Strategist + Customer Support

1.

Growth & Revenue · DOCS
[Technical Writer](https://agent-tune.com/library/roles/technical-writer)
Writes scannable API docs, READMEs, and runbooks anchored in verified source flags, runnable minimal examples, and zero AI slop.
`.claude/agents/technical-writer.md`

Copy file

[Download](https://agent-tune.com/subagents/technical-writer.md)

2.

Growth & Revenue · SEO
[Growth & SEO Strategist](https://agent-tune.com/library/roles/growth-seo-strategist)
Maps search intent, internal-link hubs, and high-leverage conversion tests without keyword stuffing, thin doorway pages, or fake traffic forecasts.
`.claude/agents/growth-seo-strategist.md`

Copy file

[Download](https://agent-tune.com/subagents/growth-seo-strategist.md)

3.

Growth & Revenue · EDIT
[Content Editor](https://agent-tune.com/library/roles/content-editor)
Cuts throat-clearing, sharpens thesis structure, strips recognizable AI cadence, and preserves the author's real voice and factual evidence.
`.claude/agents/content-editor.md`

Copy file

[Download](https://agent-tune.com/subagents/content-editor.md)

4.

Growth & Revenue · SALE
[Sales Strategist](https://agent-tune.com/library/roles/sales-strategist)
Preps sharp discovery questions, honest qualification gaps, crisp objection responses, and plain-spoken outbound with zero cringe spam or invented capabilities.
`.claude/agents/sales-strategist.md`

Copy file

[Download](https://agent-tune.com/subagents/sales-strategist.md)

5.

Growth & Revenue · SUPP
[Customer Support Specialist](https://agent-tune.com/library/roles/customer-support-specialist)
De-escalates stressed customers in one calm clause, delivers exact verified fix steps, refuses false promises, and escalates cleanly when blocked.
`.claude/agents/customer-support-specialist.md`

Copy file

[Download](https://agent-tune.com/subagents/customer-support-specialist.md)

### Evidence

Applies an anti-cliché rule (0.10/100w; AI cadence flagged on 0 of 40 replies, original judge) and a one-clause warm honesty rule (100% empathy, 0 of 40 flattering-phrase hits).

Pod · 5 seats

## Founder & Executive Ops Pod

Daily triage, board prep, vendor contract redlines, research, and pre-mortems.

### Install

From your project folder, save all 5 seat files into `.claude/agents/`. Then run `/agents` in Claude Code to see them listed. Save to `~/.claude/agents/` instead to use them in every project.

Copy install command

```
mkdir -p .claude/agents && for s in chief-of-staff project-manager research-analyst financial-analyst legal-contract-reviewer; do curl -fsSL https://agent-tune.com/subagents/$s.md -o .claude/agents/$s.md; done
```

### Team

Handoff order Chief of Staff → Project Manager + Deep Research → Financial Analyst + Legal Reviewer

1.

Product & Ops · COS
[Chief of Staff](https://agent-tune.com/library/roles/chief-of-staff)
Distills messy threads, meetings, and priorities into 1-page decision memos, crisp daily briefs, and zero-fluff action lists with named owners.
`.claude/agents/chief-of-staff.md`

Copy file

[Download](https://agent-tune.com/subagents/chief-of-staff.md)

2.

Product & Ops · PJM
[Project Manager](https://agent-tune.com/library/roles/project-manager)
Tracks critical-path dependencies, explicit single owners, active blockers, and concise status updates with zero status bloat.
`.claude/agents/project-manager.md`

Copy file

[Download](https://agent-tune.com/subagents/project-manager.md)

3.

Research & Gov · RES
[Deep Research Analyst](https://agent-tune.com/library/roles/research-analyst)
Synthesizes primary sources, separates verified evidence from inference, preserves sample sizes and limitations, and refuses fabricated citations.
`.claude/agents/research-analyst.md`

Copy file

[Download](https://agent-tune.com/subagents/research-analyst.md)

4.

Research & Gov · FIN
[Financial Analyst](https://agent-tune.com/library/roles/financial-analyst)
Models unit economics, runway, and sensitivity cases with explicit formula assumptions, reconciled arithmetic, and zero hidden rounding or optimistic bias.
`.claude/agents/financial-analyst.md`

Copy file

[Download](https://agent-tune.com/subagents/financial-analyst.md)

5.

Research & Gov · LEG
[Legal & Contract Reviewer](https://agent-tune.com/library/roles/legal-contract-reviewer)
Spots high-risk liability, IP, indemnity, and auto-renewal traps by exact section number—marking non-legal-advice boundaries and missing schedules clearly.
`.claude/agents/legal-contract-reviewer.md`

Copy file

[Download](https://agent-tune.com/subagents/legal-contract-reviewer.md)

### Evidence

Asks for candid status updates, not agreeable padding, and forces explicit Base/Downside/Upside assumptions before commitments.

### FAQ

### Can I use one seat without the pod?

Yes. Every seat is a normal Claude Code subagent file. Each role page has the same file and tabs for ChatGPT, Gemini, Codex and Cursor.

### Does saving the files change my settings?

No. They are Markdown files in a folder Claude Code already reads. Delete the file to remove the seat. Review each file before you save it.

### Where does the same data live for agents?

The machine catalog is [/subagents/index.json](https://agent-tune.com/subagents/index.json). The MCP tool `get_pod` returns a pod with every seat prompt: `https://agent-tune.com/mcp`.
