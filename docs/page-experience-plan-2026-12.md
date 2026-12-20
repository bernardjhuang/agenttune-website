# Page experience plan (December 2026)

Goal: every page serves the intent a person or agent arrives with, in the first screen, with the evidence one step away.
Source: eight audits on December 20, 2026 (hubs, studies, guides, model profiles, quizzes, tools and labs, library, agent access).
URLs do not change. Brand rules in `docs/BRAND_GUIDELINES.md` still apply (two chart hues, 2px radius, no shadows, no pills, ink primary buttons).

## Principles

1. **Answer first.** The first screen states the answer: a verdict sentence, the key numbers, or the thing to copy. Definitions, history and method come later.
2. **One primary action per page,** matched to why people come: copy the rules, take the quiz, tune this model, download the data. Everything else is a text link.
3. **Evidence on demand.** Long tables, per-model detail, method and limits stay on the page (crawlable, in the `.md`) but sit behind a `<details>` with a plain label such as "Show all 25 rows". A section keeps its `<h2>` visible.
4. **Phone first for data.** No sideways page scroll at 375px. Charts fit 343px or switch to rows. Tables over five columns scroll inside their own frame with a sticky first column, or become stacked rows.
5. **One component grammar.** The same summary box, key-findings ledger, action row, "Try this" block, disclosure, copy block and footer everywhere. Area stylesheets refine them; they do not invent new ones.
6. **Agent parity.** The `.md` mirror follows the page order and starts with the answer. Every page names its machine copy (the shared footer does this). Counts come from data, never from hand-typed numbers.
7. **Wayfinding by intent.** Hubs lead with "what do you want to do", then a filter, then the list. Every page ends with one next step.

## Shared components (built; use them)

The article renderer `buildPage` in `tools/build-guides.js` renders guides, study pages, Atlas pages and model profiles. Its opening now reads these optional spec fields:

| Field | Renders | Notes |
|---|---|---|
| `verdict` | The summary box text | One or two plain sentences, 25 to 45 words, few numbers. Falls back to `answer`. Keep `answer` for metadata. |
| `keyFindings: [{value, label, note?, href?, hrefLabel?}]` | Key-findings ledger under the summary (max 4) | `value` is the number ("8 of 17"), `label` the plain meaning. `href` links to the chart or table that proves it. If absent, a `research-stat-strip` that opens one of the first two sections is lifted here automatically. |
| `actions: [{label, href, secondary?}]` | Button row under the findings | First is primary (ink), rest secondary. If absent and `tryThis` exists, "Try the fix ↓" is added. |
| `tryThis: {title, prompt, intro?, dest?, limit?, testedOn?, href?, hrefLabel?, cta?, kind?}` | A copyable "Try this" block right after the opening, above the contents list | Uses `.guide-snippet` so it gets a Copy button. `dest` is where to paste it. |
| `sections[i].collapse` (string or true), `sections[i].lead`, `sections[i].open` | The section's content inside `<details class="section-more">`; `lead` HTML stays visible above it | Use for method, limits, long tables, per-model breakdowns, definitions. |
| `nextStep: {label, href, kicker?, note?}` | A next-step line after the first section | Mainly guides. |
| `promptModel` | The "Adapt these prompts for another model" picker, now after the first section | Guides. |

Study and model pages also get a data line ("Data and citation: Raw data (JSON) · CSV · Markdown · Cite · How we tested") from `jsonHref`, `csvHref` and the slug. The cite drawer has `id="cite"`. The dateline no longer shows a stray "· ·" and read time counts tables and charts.

Hubs use one header pattern (`.hub-header` with `.hub-kicker`, `.hub-title`, `.hub-verdict`, `.hub-actions`; markup in the comment above its CSS). `parseStatStrip`, `keyFindingsHtml` and `tryThisHtml` are exported from `tools/build-guides.js` for reuse.

CSS for these components is at the end of `styles.css` ("Shared page-experience components"). Area stylesheets load last on their pages (see `areaSheet` in `tools/enhance-pages.js`):

| Stylesheet | Pages |
|---|---|
| `resources/css/research.css` | `research.html`, `/research/*` (not labs) |
| `resources/css/models.css` | `/models/*` |
| `resources/css/guides.css` | `/guides/*` (after `tools/guide-polish.css`) |
| `resources/css/quizzes.css` | `/tests/*` |
| `resources/css/tools.css` | `/tools/*` and every lab (`data-lab` pages) |
| `resources/css/library.css` | `/library/*`, `/subagents/*`, `/output-styles/*` |
| `resources/css/home.css` | home, about, methods, agents, privacy, terms, 404 |

Navigation and footer are applied at publish time (`tools/navigation.js`): primary nav is Guides, Templates, Models, Research, Tools (with quizzes and the blind comparison inside), plus a quiet "For agents" link. Every page gets one footer: section links, the page's Markdown copy, llms.txt and MCP, then legal. Builders may keep emitting their old `<footer class="footer|hp2-footer|lib-footer">`; it is replaced.

## Page types: the target experience

### Study pages (34) and the research hub
- Opening: H1 as the question or finding, `verdict`, 3 to 4 `keyFindings` linked to their proof, action row (Try the fix, data). Every study with a practical takeaway gets a `tryThis`.
- Order: findings → what to do → one chart per claim (sorted horizontal bars, direct labels, two hues, fits a phone) → detailed tables (collapsed when over 8 rows) → per-model breakdown (collapsed) → method and limits (collapsed, one visible line of limits) → FAQ → cite and data → sources.
- Atlas pages (MBTI, Big Five, DISC, Enneagram, HEXACO, attachment, "what personality type is X", rankings, open-source, history, tuning): generated verdict and four findings from the data; definitions collapsed to two sentences; per-model chart walls collapsed.
- Legacy pages (Grok default personality, ChatGPT characteristics, Muse Soul.md, Muse usage) get the same opening.
- Hub: filter and sort directly under the header, newest marker, first 12 cards then "Show all", one line for "run your own comparison".

### Model profiles (25) and the model directory
- Opening: "What [model] is like to work with": a three-bullet plain verdict (what it does well, where it pushes back or fails, who it suits), behaviour spot-check results where they exist, and two actions: tune it (generator), compare it (directory compare with this model preselected).
- Then: how to get the best out of it (top rules + copy block), scores at a glance in one chart type, a small comparison with its nearest peers, and the rest collapsed (version history, survey-by-survey charts, fine print).
- Directory: "Which AI model fits how you work?" with a chooser strip (quiz plus shortcuts), one compact filter row, cards with a verdict and three plain traits, a sticky compare tray, and a sortable at-a-glance table.

### Guides (41)
- Setup and platform guides: answer, then the primary copy block with destination and character limit, then numbered steps with the exact menu path, then "test it" with a prompt to copy. Then the setting table, more templates (three shown, rest collapsed), why it works, troubleshooting, FAQ.
- Template collections: picker, first template, the rest grouped and collapsed after three.
- Comparisons: "Use X if…, use Y if…" verdict and a small decision table before the interactive evidence.
- Copy blocks carry `data-dest` and `data-limit`; the Copy button names the app; the count warns when over the limit; the `.md` puts "Paste into: …" above each fenced block.

### Quizzes (13) and the quiz hub
- Before start: one line and the Start button; notes and item tables below. "Clear saved progress" only when progress exists.
- Result: one result shell for every quiz, a next-step block (matching template, generator, one related quiz) and a shareable result link.
- Hub: intent cards first, then compact rows with time, item count and what you get. Machine copy: `tests/<slug>.json` and `tests/index.json`.

### Tools and labs
- Every tool opens with a working example already filled in. One output panel component: "Paste into" with steps, a limit meter per app, Copy and Save, then "Next: check for conflicts / convert". Sticky Copy bar on phones.
- Brand alignment: 2px radius, recessed wells, no shadows, ink primary buttons; green only for verified or revised states.
- The test bench is named for what it is (a blind comparison of archived replies).

### Library (68 templates, 25 roles, 5 pods, 43 output styles)
- Hub: three-way chooser (I have a job / I want a reply style / I use Claude Code), task chips that open real templates, one filter bar, compact rows with a per-row Copy.
- Template and role pages: effect and before/after first, then per-app install tabs with destination, limit, one Copy and Download; one Copy text per page; editing, rules, research and FAQ collapsed.
- New human pages for pods (`/subagents/`) and output styles (`/output-styles/`), built from the same data as MCP.

### Home, about, methods, agents
- Home keeps the live demo; adds an assistant picker and one "Start here" block; models and quizzes are reachable from the first screens.
- About and methods lead with credentials and what to cite.

### Agent access
- MCP results stop sending every body twice; search matches every word across title, id and summary with paging; new tools for studies and output styles; errors name the field and nearest ids.
- `llms.txt` becomes a router ("ask → fetch"), within its 10,240-byte budget. A `/research/findings.md` digest lists every study's headline number and data link.

## Ownership (parallel work, December 20)

Each area is built on its own branch from the foundation commit and merged here. Only the owner edits these files.

| Area | Owns |
|---|---|
| Foundation (lead) | `tools/build-guides.js` `buildPage` and helpers, `tools/navigation.js`, `tools/enhance-pages.js` `enhance()`, `tools/build-public.js`, `styles.css`, `resources/tools/navigation.css`, `public-assets.json` merges, this plan |
| Research | `research/src/*.json`, `tools/model-profiles/build-atlas.js`, `models/src/atlas/*`, `tools/research-charts.js`, `tools/add-research-charts.js`, `tools/research-legacy.js`, `tools/research-hub.js`, `tools/build-research.js`, `research.html`, `resources/css/research.css` |
| Models | `tools/build-model-profiles.js`, `tools/model-profiles/render-charts.js`, `models/src/*.json` (not atlas), `resources/css/models.css` |
| Guides | `guides/src/*.json`, `guides/index.html` (hand-maintained hub), `guide-prompts.js`, `tools/guide-polish.css`, `resources/css/guides.css` |
| Quizzes | `tools/build-quizzes.js`, `tools/questionnaire-pages.cjs`, `tools/legacy-questionnaires.cjs`, `tools/generate-test-specs.js`, `tools/build-scorers.js`, `quiz-utils.js`, `resources/tools/new-quizzes-ui.js`, `resources/scoring/*`, `tests/*`, `resources/css/quizzes.css` |
| Tools and labs | `tools/*.html` tool pages, `tools/build-tools.js`, `tools/build-labs.js`, `tools/labs/*`, `tools/lab-registry.js`, `resources/labs/*`, `resources/tools/{app.js,tools.css,blind-comparison.*}`, `tools/generator-polish.css`, `resources/css/tools.css` |
| Library | `tools/generate-library.js`, `tools/build-specialist-roles.js`, `tools/library-context.js`, `tools/v2-content.js`, library block of `enhance()`, `resources/tools/task-library.*`, `library/**`, `subagents/**` human pages, `resources/css/library.css` |
| Agent access | `functions/*`, `tools/build-agent-resources.js`, `tools/build-output-styles.js`, `markdown()` in `tools/enhance-pages.js`, `SKILL.md`, `agents.html`, `.well-known/*`, `llms*.txt` |
| Home and trust pages | `index.html`, `about.html`, `about/*`, `methods.html`, `404.html`, `privacy.html`, `terms.html`, `consent.js`, `site-ui.js`, `resources/tools/discovery.css`, `resources/css/home.css` |

## Checks before merge
- `npm run build:content`, then revert churn (`git checkout -- og library/index.json` unless the change is yours), then `LANG=en_US.UTF-8 LC_ALL=en_US.UTF-8 npm test`: all pass. Update a test only when the behaviour it pins changed on purpose; never delete a check to make it pass.
- No page scrolls sideways at 375px; first screen shows the answer or the primary action.
- The `.md` mirror still carries every fact on the page.
