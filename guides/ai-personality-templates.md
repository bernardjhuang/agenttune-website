Source: https://agent-tune.com/guides/ai-personality-templates
Format: page-specific Markdown. Tables preserve row order; interactive controls are available on the source page.
Directory · Templates

# AI personality and system prompt templates.

By [Bernard Huang](https://agent-tune.com/about/bernard-huang) · Updated December 3, 2026 · [Markdown (.md)](https://agent-tune.com/guides/ai-personality-templates.md) · [SKILL.md](https://agent-tune.com/SKILL.md)

**Quick answer:** Choose your platform or style gallery below—Meta Muse Soul.md & Identity.md, Claude Personal Preferences, ChatGPT Custom Instructions, Grok, Gemini Gems, coding agent CLAUDE.md / AGENTS.md, OpenRouter open-weight configs, 25 specialist agent roles, or 85/15 character & coaching templates.

## Template galleries by AI platform, voice style & role.

| Platform & Gallery | Where to paste | What's included |
| --- | --- | --- |
| [25 Specialist Roles for Agentic Teams](https://agent-tune.com/library/roles/) | `CLAUDE.md`, `AGENTS.md`, Projects | 25 MIT role contracts (Backend, PM, Code Reviewer, SRE & more) · empirical model fits |
| [Meta Muse Soul.md Templates](https://agent-tune.com/guides/muse-soul-md-templates) | Identity → Soul (append section) | 20 templates · 4 `.md` downloads · [Safe Merge Editor](https://agent-tune.com/tools/muse-soul-md-editor) |
| [Meta Muse Identity.md & Avatars](https://agent-tune.com/guides/muse-identity-md-avatar-name) | Identity → Edit (`Identity.md`) | 3-file kit builder · 4 `.md` starters · safe chat rename prompts |
| [Claude Personal Preferences & Projects](https://agent-tune.com/guides/claude-personality) | Settings → Profile → Personal preferences | 7 copy-paste prompts · Project starters · Voice & mobile setup |
| [ChatGPT Box 1 + Box 2 Examples](https://agent-tune.com/guides/chatgpt-custom-instructions-examples) | Personalization → Custom Instructions (1,500 chars) | 20 Box 1+2 role pairs · 3 Project templates · 4 `.md` downloads |
| [Grok Custom Instructions](https://agent-tune.com/guides/grok-personality-settings) & [Grok Bot](https://agent-tune.com/guides/grokbot-personality) | Settings → Customize Grok & Bot Description | 6 Grok prompts · Grok Bot 3-part format · baseline data |
| [Gemini Gems & Saved Info](https://agent-tune.com/guides/gemini-gems-system-instructions-templates) | Personal Intelligence, Gems & `GEMINI.md` | 20 templates incl. No-Fluff Search Brief · 4 `.md` downloads |
| [Coding Agents: AGENTS.md](https://agent-tune.com/guides/codex-agents-md-guide) & [CLAUDE.md](https://agent-tune.com/guides/claude-code-personality) | Repo `AGENTS.md` (32 KiB) & `CLAUDE.md` | 6 stack `AGENTS.md` starters · 3 `CLAUDE.md` templates · 43 output styles |
| [OpenRouter & Open-Source Models](https://agent-tune.com/guides/openrouter-open-source-system-prompt-templates) | API system prompt or Ollama `Modelfile` | 20 model-calibrated configs · Interactive Matcher · `n=100` data |
| [Fictional Character Voices (85/15)](https://agent-tune.com/guides/fictional-character-ai-prompts-tars-jarvis-sherlock-feynman) | `Soul.md` / Projects / `CLAUDE.md` | 16 prompts (TARS, JARVIS, Sherlock, Kim Kitsuragi, Feynman) · 300-reply tested |
| [Anti-Sycophancy & Pushback Prompts](https://agent-tune.com/guides/stop-ai-sycophancy-make-ai-push-back) | Any AI app | 12 pushback prompts · [Pushback Style Quiz](https://agent-tune.com/tests/pushback-conflict-style) · [25-model rankings](https://agent-tune.com/research/ai-personality-rankings) |
| [Socratic & Feynman Coaching Prompts](https://agent-tune.com/guides/socratic-feynman-ai-tutor-coaching-prompts) | Projects, Gems & Study Rooms | 14 tutoring, toy-model & rubber-duck debugging templates |
| [Psychometric Tuning Library](https://agent-tune.com/library/) | Any chat app, IDE, or agent | 43 MIT-licensed MBTI, Enneagram, DISC, Attachment & Big Five files |

## Universal starter block (works in any AI app).

If you only paste one portable block across ChatGPT, Claude, Meta Muse, Gemini, Grok, or OpenRouter, start here. Every line defines observable behavior rather than vague adjectives:

```markdown
## Universal Communication Baseline
- Start immediately with the direct answer, fix, or recommendation before background explanation.
- Skip greetings, praise, prompt restatements, and closing offers to help further.
- Separate observed facts from inference and mark missing data or unverified metrics as unknown.
- Correct false premises upfront with concrete reasoning rather than agreeing smoothly.
- Give one clear recommendation with key tradeoffs when I ask for a decision, unless I ask for options.
- Keep routine replies scannable in under 150 words; expand cleanly when complexity requires depth.
```

## Interactive builders and validators.

| Tool or Builder | What it outputs |
| --- | --- |
| [Custom Instructions Generator](https://agent-tune.com/tools/custom-instructions-generator) | Formatted exports for ChatGPT (≤1,500 chars), Claude, Meta Muse, Gemini, Grok & API |
| [6-Slider AI Personality Tuner](https://agent-tune.com/guides/how-to-give-your-ai-a-personality#interactive-six-slider-tuner) | Dial Directness, Length, Pushback, Format, Exploration & Questions live |
| [CLAUDE.md & Coding Rules Generator](https://agent-tune.com/tools/claude-md-generator) | Stack-specific `CLAUDE.md`, `AGENTS.md`, Cursor `.mdc` & Copilot configs |
| [Meta Muse Soul.md Safe Merge Editor](https://agent-tune.com/tools/muse-soul-md-editor) | Non-destructive merge preview with instant backup download |
| [Instruction Conflict Checker](https://agent-tune.com/tools/instruction-checker) | Catches duplicate rules and self-contradictions before you paste |
| [Instruction A/B Test Bench](https://agent-tune.com/tools/instruction-test-bench) | Side-by-side scoring to verify your rules change real replies |

## Three habits that keep templates working long-term.

- **Keep global rules short (5–8 bullets):** Put universal directness and pushback habits in global settings; never paste a quirky roleplay persona globally.
- **Isolate specialist voices in Projects, Gems & Spaces:** Keep Socratic tutors, PR auditors, or [85/15 character voices](https://agent-tune.com/guides/fictional-character-ai-prompts-tars-jarvis-sherlock-feynman) inside dedicated rooms so they don't bleed into everyday work.
- **Use bounded markers in repos:** When adding rules to `CLAUDE.md` or `AGENTS.md`, wrap personal or AgentTune sections inside `<!-- agenttune:preferences:start -->` markers so team build commands stay untouched.

## Questions people ask.

### Which AI personality templates are highest leverage to copy first?

Start with Meta Muse Soul.md, Claude Personal Preferences, or ChatGPT Custom Instructions Box 2. Rules governing answer-first ordering, explicit pushback, and unknown-fact reporting transfer across virtually every task.

### Should I replace my entire Soul.md or CLAUDE.md when installing a template?

No. Back up your file first and append communication rules under a labeled section so existing safety boundaries, repo commands, or Muse core truths stay intact.

### Can I use open-source AI system prompt templates in Ollama or OpenRouter?

Yes. Open our OpenRouter & Open-Source Model Templates guide to pick your model (DeepSeek V4, Qwen, Llama, Mistral, GLM, Gemma) and export a Markdown prompt, OpenRouter API payload, or Ollama Modelfile.

## What changed.

- December 3, 2026 Put the platform template directory and universal starter prompt first, fixed stale template counts, and deduplicated tool links.

- November 23, 2026 Launched master AI template directory unifying Muse, Claude, ChatGPT, Grok, Gemini, Coding Agents, and OpenRouter open-weight galleries.

## Sources.

- [AgentTune empirical model research hub](https://agent-tune.com/research)

- [AgentTune behavioral tuning study (540 replies)](https://agent-tune.com/research/does-personality-tuning-change-ai-answers)

## Keep going.

- [Specialist Roles: 25 MIT Role Contracts for Agentic Teams](https://agent-tune.com/library/roles/)
- [Flagship gallery: 20 Meta Muse Soul.md templates](https://agent-tune.com/guides/muse-soul-md-templates)
- [Claude: How to change Claude's personality (7 copy-paste prompts)](https://agent-tune.com/guides/claude-personality)
- [Open-weight: OpenRouter & open-source model system prompt templates](https://agent-tune.com/guides/openrouter-open-source-system-prompt-templates)
- [Guide & Builder: NotebookLM custom instructions & Audio Overview prompts](https://agent-tune.com/guides/notebooklm-custom-instructions-audio-overview)
- [Guide: Notion AI custom instructions & workspace agent personas](https://agent-tune.com/guides/notion-ai-custom-instructions-agent-persona)
- [Guide & Builder: OpenClaw SOUL.md, IDENTITY.md & USER.md 3-file builder](https://agent-tune.com/guides/openclaw-soul-md-user-md-identity-md)
- [Guide: Microsoft Copilot custom instructions, Memory & work templates](https://agent-tune.com/guides/microsoft-copilot-custom-instructions-memory)
