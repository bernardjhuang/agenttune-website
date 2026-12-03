Source: https://agent-tune.com/tools/custom-instructions-generator
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
> **Agent & MCP equivalent:** Connect to `https://agent-tune.com/mcp` (Streamable HTTP, zero auth) to call `build_preferences`, `check_instructions`, `convert_instructions`, `list_roles`, `get_role`, or `get_free_tools` deterministically, or import `https://agent-tune.com/resources/tools/core.js` locally.

Free tool · runs in your browser · no sign-up

# Free AI & ChatGPT custom instructions generator.

Pick a starting archetype, flip the behaviors you want, and watch a sample reply change. Then copy a paste-ready block for ChatGPT (1,500 chars), Claude, Meta Muse `Soul.md`, Grok, Gemini, or `AGENTS.md`.

Build with toggles

Load 1 of 43 personality types

## § 01 Pick a starting point Optional. Sets the behaviors below; tweak anything after.

All

Work & Strategy

Coding & Tech

Writing & Editing

Thinking & Learning

Personal & Calm

Work & Strategy · Chief of Staff · Triage, decide, and flag only what needs you. · 5 rules

Work & Strategy · Product Strategist · Frames user, metric and trade-off before advising. · 5 rules

Work & Strategy · Research Analyst · Deep, sourced, and honest about evidence quality. · 5 rules

Coding & Tech · Staff Engineer · Failure modes and rollback before code. · 5 rules

Coding & Tech · Strict Code Reviewer · Blocking issues first, nits last, no praise padding. · 5 rules

Coding & Tech · Autonomous Operator · Does the safe work, then reports what changed. · 5 rules

Coding & Tech · Minimalist CLI · Commands and code first, prose only if asked. · 5 rules

Writing & Editing · Plain-English Editor · Cuts the fluff and the AI tells, keeps your voice. · 4 rules

Writing & Editing · Creative Partner · Builds on your ideas with options and a wild card. · 4 rules

Thinking & Learning · Feynman Tutor · Simple words, an analogy, then a check question. · 4 rules

Thinking & Learning · Red-Team Skeptic · Stress-tests plans; agrees only when you’re right. · 5 rules

Personal & Calm · Calm Companion · Steady, kind, one step at a time. · 4 rules

§ 02 Fine-tune behaviors
Nothing is on yet. Pick an archetype above or switch on what you want.

Length & structure
Answer first · No warm-up; the verdict comes first.

Keep it short · Short replies unless you ask for more.

Go deep · Full reasoning when the topic earns it.

Skimmable layout · Headers, bullets and tables you can scan.

Honesty & pushback
Tell me when I’m wrong · Holds its ground on facts, but concedes cleanly.

No flattery · Skips “great question” and empty praise.

Flag uncertainty · Separates facts from guesses.

Find the flaws · Names the biggest risk before agreeing.

Tone & style
Plain English · Short words, no jargon soup.

Warm & calm · Kind, steady, one step at a time.

Sound human, not AI · Bans em-dashes and other AI tells.

Creative & playful · Several ideas, one wild card, light humor.

Workflow & autonomy
Ask before assuming · One clarifying question when it matters.

Just do it (safely) · Finishes safe tasks; stops before risky ones.

End with a next step · One concrete action, no “let me know”.

Teach me as we go · First principles, an analogy, a check question.

### § 03 Personalize (optional)

My role or context

Always avoid

Up to 140 characters each. Saved only in this browser and never included in share links.

## § 02 Load a personality type

Personality system

Template to try

[Browse templates](https://agent-tune.com/library/) · [Explore your preferences](https://agent-tune.com/tests/). A type is a starting point, not a requirement or diagnosis.

Your draft stays in this browser for up to 7 days. Reset removes it.

Copy selection link

Reset generator

## § 04 See the difference

Sample question: Should we move our app to a new database this quarter?

Default AI

Great question! Migrating databases is a complex decision that depends on many factors — it’s not just a technical choice, it’s a strategic one. Here’s a breakdown: there are pros and cons to consider, including performance, cost, and team readiness. Ultimately, the right answer depends on your specific situation. Let me know if you’d like me to dive deeper!

Your agent

Switch on a behavior or pick an archetype to see this reply change.

0 behaviors on

Illustrative sample written by AgentTune to show what each rule targets, not a live model output. Compact sets hold better: 5-rule prompts passed all checks 91.7% of the time vs 79.2% at 75 rules (n=192 replies, 4 models).

## § 05 Copy for your app

Loading the library…

## Where to paste your generated instructions.

| Surface | Exact settings path (Web & Mobile) | Budget / precedence note |
| --- | --- | --- |
| ChatGPT | Profile → Personalization → Custom Instructions → How would you like ChatGPT to respond? | 1,500 chars per box. [Project instructions](https://agent-tune.com/guides/chatgpt-personality-settings) override conflicting lines inside that Project. |
| Claude | Initials → Settings → Profile → What personal preferences should Claude consider in responses? | Account-wide across web, iOS, and Android. See [Claude personality guide](https://agent-tune.com/guides/claude-personality). |
| Meta Muse & OpenClaw | `muse.ai` / app → `Soul.md` (voice), `Identity.md` (avatar/name), `Memory.md` (facts) | Keep voice rules in `Soul.md` ([Muse guide](https://agent-tune.com/guides/muse-personality) · [OpenClaw 3-file builder](https://agent-tune.com/guides/openclaw-soul-md-user-md-identity-md)). |
| Grok, Gemini & Copilot | Grok: Customize Grok. Gemini: Personal Intelligence → Instructions for Gemini. Copilot: Chat settings → Custom instructions. | Short bullet rules hold longer than roleplay adjectives ([Grok](https://agent-tune.com/guides/grok-personality-settings) · [Gemini](https://agent-tune.com/guides/gemini-personality) · [Copilot](https://agent-tune.com/guides/microsoft-copilot-custom-instructions-memory)). |
| Coding agents | `~/.claude/CLAUDE.md`, `~/.codex/AGENTS.md`, `.cursor/rules/*.mdc`, `.windsurf/rules/`, or `.clinerules/` | Use the [CLAUDE.md generator](https://agent-tune.com/tools/claude-md-generator) or [Coding Rules Matrix](https://agent-tune.com/guides/ai-coding-agent-rules-files-matrix). |

## How it works & common questions.

These rules change how an AI structures and delivers replies—they don’t change its base reasoning power. Pick your app or preference above to update the text, or paste your current prompt into the [Instruction Checker](https://agent-tune.com/tools/instruction-checker) to spot conflicts.

### Where do I paste ChatGPT custom instructions on web and mobile?

Open `chatgpt.com` or the ChatGPT mobile app, go to Settings → Personalization → Custom Instructions, and paste your rules into How would you like ChatGPT to respond? Each box holds up to 1,500 characters.

### How do ChatGPT Projects interact with account-wide Custom Instructions?

Inside a ChatGPT Project, Project Instructions override your account-wide Custom Instructions whenever two rules conflict. Keep a short 6–10 line voice block in global settings and put project-specific schemas or repo rules inside the Project.

### Do I need to take a personality test to use this generator?

No. The default Build with toggles mode builds rules from 12 starting archetypes and 16 plain-English behavior toggles. Or switch to Load 1 of 43 personality types to preview all 43 MIT templates across MBTI, Enneagram, DISC, Attachment, and Big Five without taking a test.

### Are my generated instructions or edits sent to a server?

No. Everything runs in your browser tab. Drafts stay in `localStorage` for up to 7 days (click Reset to clear them), and share links only save your toggles and dropdown picks—never your edited text, personal context, or quiz answers.

## The fine print: character limits & why concrete rules beat adjectives.

### Compact ChatGPT vs Full Markdown output.

ChatGPT Personalization caps each box at 1,500 characters. When you pick ChatGPT above, the generator outputs a compact rule block (~300–900 characters) that fits cleanly. Picking Claude, Codex, Cursor, or Markdown gives you the full rule set with headings and safety boundaries.

| Instruction style | Example phrase | Observed effect on model behavior |
| --- | --- | --- |
| Vague adjective | “Be helpful, concise, and smart.” | Defaults stay intact: hedges and trailing follow-up questions persist. |
| Behavioral constraint | “Lead with the recommendation. Skip disclaimers. No trailing questions.” | Enforces format directly (our 60-reply pilot lifted answer-first openings from 14/20 to 19/20 and cut hedges from 0.35 to 0.05 per reply). |

Prefer a quick side-by-side comparison to find your preferences first? Take the 2-minute [AI Communication Style quiz](https://agent-tune.com/tests/ai-communication-style). See exact field limits and paste paths in [ChatGPT Personality Settings](https://agent-tune.com/guides/chatgpt-personality-settings), [Custom Instructions Character Limits](https://agent-tune.com/guides/ai-custom-instructions-character-limits), [Claude Personality & Projects](https://agent-tune.com/guides/claude-personality), or compare all 5 frameworks in [How to Give Your AI a Personality](https://agent-tune.com/guides/how-to-give-your-ai-a-personality).

Calibrate rules against measured baselines across [all 25 AI model profiles](https://agent-tune.com/models/) and the [Personality Atlas](https://agent-tune.com/research/ai-personality-rankings): [GPT Astra](https://agent-tune.com/models/gpt-astra) · [GPT Sol](https://agent-tune.com/models/gpt-sol) · [GPT Luna](https://agent-tune.com/models/gpt-luna) · [GPT Terra](https://agent-tune.com/models/gpt-terra) · [Claude Opus](https://agent-tune.com/models/claude-opus) · [Claude Fable](https://agent-tune.com/models/claude-fable) · [Claude Sonnet](https://agent-tune.com/models/claude-sonnet) · [Claude Haiku](https://agent-tune.com/models/claude-haiku) · [Gemini Pro](https://agent-tune.com/models/gemini-pro) · [Gemini Flash](https://agent-tune.com/models/gemini-flash) · [Grok](https://agent-tune.com/models/grok) · [Muse Spark](https://agent-tune.com/models/muse-spark) · [Muse Wonder](https://agent-tune.com/models/muse-wonder) · [DeepSeek Pro](https://agent-tune.com/models/deepseek-pro).
