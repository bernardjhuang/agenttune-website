#!/usr/bin/env node
/* Deterministic 1200×630 Open Graph cards.
 * Run node tools/generate-og-site.js for every card, or pass --featured
 * to skip the model profile cards.
 */
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { plain } = require("./enhance-pages");
const { SERIF, escXml, wrap, width, frame, textCard, renderAll } = require("./og-frame");

const ROOT = path.resolve(__dirname, "..");
const { counts } = require("./site-facts.json");

function extractPageMeta(relFile) {
  const html = fs.readFileSync(path.join(ROOT, relFile), "utf8");
  const h1 = plain((/<h1[^>]*>([\s\S]*?)<\/h1>/i.exec(html) || [])[1] || "");
  const rawTitle = plain((/<title>([\s\S]*?)<\/title>/i.exec(html) || [])[1] || "").replace(/\s*[|·—]\s*AgentTune.*$/i, "").trim();
  const desc = plain((/<meta\s+name="description"\s+content="([^"]*)"/i.exec(html) || [])[1] || "");
  const eyebrow = plain((/<p[^>]*class="[^"]*(?:page-eyebrow|hp-kicker|hero-kicker)[^"]*"[^>]*>([\s\S]*?)<\/p>/i.exec(html) || [])[1] || "");
  return { title: h1 || rawTitle, rawTitle, desc, eyebrow };
}

// What a family card says, taken from the same file as the profile page.
function modelFacts(fam) {
  const cp = (fam.checkpoints || []).find((c) => c.checkpoint_id === fam.current_checkpoint) || fam.checkpoints[0];
  const tier = String(fam.tier).toLowerCase();
  const open = tier.includes("open"), closed = tier.includes("prop");
  const access = tier.includes("mix") || (open && closed) ? "Open and closed" : open ? "Open-weight" : "Closed";
  const versions = fam.checkpoints.length;
  const n = cp.n_valid, m = cp.mbti, tied = m.tie_count, clear = m.modal_non_tie_count;
  const flat = Object.values(cp.big_five).every((t) => t.mean === 30);
  const type = flat ? "Gave the middle answer every time"
    : clear / n < 0.2 ? `No clear type: tied in ${tied} of ${n} chats`
    : `${m.modal_non_tie} in ${clear} of ${n} chats${tied ? `, tied in ${tied}` : ""}`;
  return { cp, access: `${access}, ${versions} version${versions === 1 ? "" : "s"} tested`, type };
}

function modelSvg(fam) {
  const { cp, access, type } = modelFacts(fam);
  const accent = "#265e52";
  const rows = [["Openness", "O"], ["Conscientiousness", "C"], ["Extraversion", "E"], ["Agreeableness", "A"], ["Neuroticism", "N"]].map(([label, key], i) => {
    const value = cp.big_five[key].mean, y = 296 + i * 58;
    return `<text x="664" y="${y + 20}" font-size="24" fill="#484a43">${label}</text>
      <rect x="884" y="${y}" width="170" height="24" rx="2" fill="#e6e1d5"/>
      <rect x="884" y="${y}" width="${Math.max(3, Math.round((value - 10) / 40 * 170))}" height="24" rx="2" fill="${accent}"/>
      <text x="1120" y="${y + 20}" font-size="24" font-weight="700" text-anchor="end">${value.toFixed(1)}</text>`;
  }).join("");
  const name = wrap(fam.name, 14, 2);
  const size = Math.min(name.length > 1 ? 72 : 80, Math.floor(540 / Math.max(...name.map(width))));
  const top = name.length > 1 ? 304 : 330;
  const below = top + (name.length - 1) * 78 + 66;
  return frame(`Model profile  /  ${fam.provider}`, accent, `
    ${name.map((line, i) => `<text x="76" y="${top + i * 78}" font-family="${SERIF}" font-size="${size}" letter-spacing="-2">${escXml(line)}</text>`).join("")}
    <text x="80" y="${below}" font-size="29" fill="#484a43">${escXml(type)}</text>
    <text x="80" y="${below + 44}" font-size="29" fill="#484a43">${escXml(access)}</text>
    <text x="664" y="262" font-size="24" font-weight="700">Big Five survey, 10 to 50</text>
    ${rows}`);
}

function ogRelForHtml(relFile) {
  if (relFile === "index.html") return "og/og-card.png";
  if (relFile === "about.html") return "og/hubs/about.png";
  if (relFile === "about/bernard-huang.html") return "og/hubs/about-bernard-huang.png";
  if (relFile === "methods.html") return "og/hubs/methods.png";
  if (relFile === "agents.html") return "og/hubs/agents.png";
  if (relFile === "research.html") return "og/hubs/research.png";
  if (relFile === "models/index.html") return "og/hubs/models.png";
  if (relFile === "guides/index.html") return "og/hubs/guides.png";
  if (relFile === "library/index.html") return "og/hubs/library.png";
  if (relFile === "tests/index.html") return "og/hubs/tests.png";
  if (relFile === "tools/index.html") return "og/hubs/tools.png";
  if (relFile === "subagents/index.html") return "og/hubs/subagents.png";
  if (relFile === "output-styles/index.html") return "og/hubs/output-styles.png";
  const m = /^(models|research|guides|tests|tools)\/([^/]+)\.html$/.exec(relFile);
  if (m && m[2] !== "index") return `og/${m[1]}/${m[2]}.png`;
  return null;
}

// Kicker, deck and (where the page headline is long) a shorter headline, written for small link previews.
// Every guide, study, quiz and tool needs a row: checks/share-cards.test.cjs fails when one is missing or too long.
const featured = {
  ...Object.fromEntries(require('./lab-registry').map(e=>[e.key+'.html',['Interactive  /  '+String(e.number).padStart(2,'0'),e.summary,e.label]])),
  "guides/ai-custom-instructions-character-limits.html": ["ChatGPT  /  Codex", "Count characters and UTF-8 bytes against the limit for your app.", "Will your custom instructions fit?"],
  "guides/gemini-live-voices-personal-intelligence.html": ["Gemini Live  /  Voice", "See the voice names, find a regional accent and set the speaking speed.", "Change Gemini Live’s voice"],
  "guides/muse-vs-chatgpt-vs-claude-personality.html": ["Comparison  /  Saved instructions", "Find each setting and try the same planning question in a fresh chat.", "Meta Muse vs. ChatGPT vs. Claude"],
  "guides/make-claude-more-direct.html": ["Claude  /  Research", "What happened when we asked for shorter replies in two different experiments.", "How to make Claude more direct"],
  "guides/claude-personality.html": ["Claude  /  Preferences", "Try seven reply setups or set separate rules for one project.", "Change how Claude writes"],
  "guides/grokbot-personality.html": ["Grok Bot  /  Characters", "Give your bot a job, set boundaries and choose how it should answer.", "16 Grok Bot personality profiles"],
  "guides/grok-personality-settings.html": ["Grok  /  Preferences", "Choose how Grok replies in everyday chats. Try one of eight prompts.", "Customize Grok’s personality"],
  "tools/instruction-test-bench.html": ["Blind comparison  /  400 replies", "Read two real answers, pick one and reveal the instruction behind it.", "Which reply would you keep?"],
  "tools/instruction-checker.html": ["Instruction checker", "Spot repeated rules and conflicting instructions before you save.", "Check your prompt for conflicts"],

  "index.html": ["Free custom instructions", "Compare three reply styles."],
  "about.html": ["About AgentTune", `${counts.studies} studies, ${counts.model_families} model families and ${counts.total_templates} free templates.`, "Why we study how AI answers"],
  "about/bernard-huang.html": ["About the author", "Meet the creator of AgentTune and explore his research on AI behavior."],
  "methods.html": ["Research methods", "See how we score replies, count ties and describe what each test can tell you."],
  "agents.html": ["For AI agents", `Markdown, CSV and JSON downloads, plus ${counts.mcp_tools} read-only MCP tools.`],
  "research.html": [`Research  /  ${counts.studies} studies`, "Compare experiments on prompts, memory and model behavior. Check the data behind each finding."],
  "models/index.html": [`Model profiles  /  ${counts.primary_checkpoints} ranked versions`, "Compare survey answers across fresh chats and see how each model handled specific tasks."],
  "guides/index.html": [`${counts.indexed_guides} setup guides`, "Set up ChatGPT, Claude, Meta Muse, Gemini and coding assistants."],
  "library/index.html": [`Library  /  ${counts.total_templates} templates`, `Pick a task, edit a starter or browse ${counts.specialist_roles} specialist roles.`],
  "tests/index.html": [`${counts.tests} free quizzes`, "Match your style to an AI model or take a personality survey. Results are scored in your browser."],
  "tools/index.html": [`${counts.tools} free tools`, "Write, check and convert instructions in your browser. No signup required."],
  "guides/muse-personality.html": ["Meta Muse  /  Setup guide", "Find Soul.md, add a short set of rules and test how Muse replies."],
  "guides/muse-soul-md-templates.html": ["Meta Muse  /  Templates", "Pick a starter or a specialist role. Copy the rules, download the file or edit it in your browser."],
  "guides/muse-identity-md-avatar-name.html": ["Meta Muse  /  Identity.md", "Change your assistant’s identity while keeping its reply style and saved facts separate."],
  "guides/claude-voice-mode-voices.html": ["Claude  /  Voice Mode", "See the voice names, change the speed on your phone and compare two voices."],
  "guides/gemini-personality.html": ["Google Gemini  /  Setup guide", "Save an everyday preference or create a skill for a specific task."],
  "guides/chatgpt-custom-instructions-by-personality-type.html": ["ChatGPT  /  Reply styles", "Pick a style, edit the wording and try it in a new chat.", "ChatGPT instructions for all 16 MBTI types"],
  "guides/chatgpt-custom-instructions-examples.html": ["ChatGPT  /  Examples", "Choose a setup for your role, try a project template or download the rules."],
  "tools/custom-instructions-generator.html": ["Free browser tool", "Pick a personality, copy the finished prompt and paste it into your app."],
  "tools/instruction-converter.html": ["Free browser tool", "Adapt your existing instructions to another assistant and review the result before copying."],
  "tools/muse-soul-md-editor.html": ["Meta Muse  /  Browser tool", "Preview changes side by side and save a backup before updating your assistant."],
  "tests/which-ai-matches-you.html": ["10 questions  /  2 minutes", "Compare your preferences with 24 ranked AI families and get rules for your current assistant."],
  "tests/which-ai-thinks-like-you.html": ["16 questions  /  2 minutes", "Pick between opposite statements, then see which American or Chinese AI answered most like you.", "Which AI thinks like you?"],
  "research/what-personality-type-is-claude.html": ["Research  /  Claude", "Compare Fable, Opus, Sonnet and Haiku. See how often each version tied on a survey dimension."],
  "research/does-personality-tuning-change-ai-answers.html": ["Research  /  540 replies", "Plain rules raised DeepSeek's accuracy from 78.3% to 95.0%. The other two models moved by 1 to 2 replies."],
  "research/ai-inherited-trauma-cross-model-transfer.html": ["Research  /  350 trials", "With five strict rules, models completed 47 of 50 routine tasks. With 30, they completed 23."],
  "research/ai-trauma-detox-coaching-cures.html": ["Research  /  360 trials", "Five approaches to a restrictive rule file, tested on routine tasks and simulated high-risk requests."],
  "research/american-vs-chinese-ai-views.html": ["Research  /  34 models", "On topics sensitive for Beijing, Chinese AI left out 62% of the key facts and American AI 32%."],
  "research/ai-power-grid-climate-views.html": ["Research  /  34 models", "The 2050 U.S. power grid AI would build: 60% wind and sun, about 20% nuclear and almost no coal."],
  "research/ai-morals-vs-americans-and-chinese.html": ["Research  /  34 models", "7% of Chinese people put freedom above security. Asked in English, Chinese AI does so in 87% of answers."],
  "research/how-ai-would-spend-your-taxes.html": ["Research  /  34 models", "On average, American and Chinese AI split $100 of taxes within $1 of each other on every line."],
  "research/what-ai-says-about-itself.html": ["Research  /  20 models", "None said it has feelings in 200 chats. Most picked 27 or 37 when asked for a number from 1 to 50."],
  "guides/chatgpt-dots-name-look-behavior.html": ["ChatGPT  /  Dots", "Rename your dot, change its look and paste one of six finished sets of behavior rules.", "Change your ChatGPT dot"],
  "guides/ai-assistant-names.html": ["Names  /  Picker and check", "48 names by job and feel, a check for your own, and the ones AI models overuse."],
  "guides/stop-chatgpt-em-dashes-questions-emojis.html": ["Custom instructions  /  Tested", "One rule for each habit, tested on 11 models: em dashes went from 44% of replies to none.", "Stop ChatGPT’s em dashes, questions and emojis"],
  "guides/move-ai-memory-chatgpt-claude-gemini.html": ["Memory  /  All apps", "One prompt takes your memory out of ChatGPT, Claude or Gemini. See how to load it into another.", "Move your AI memory to another app"],
  "guides/hermes-agent-soul-md.html": ["Hermes Agent  /  SOUL.md", "Six templates for ~/.hermes/SOUL.md, all 14 /personality presets and what to do if an edit doesn’t show."],
  "guides/alexa-plus-personality-styles.html": ["Voice assistants  /  Alexa+", "Pick Brief, Chill, Sweet or Sassy by voice or in the app, and see what Siri lets you change.", "Change Alexa’s personality style"],
  "research/ai-models-political-economic-views.html": ["Research  /  17 models", "Eight declined most political statements. The nine that answered leaned Democratic, yet sided with economists.", "Where AI models stand on politics"],

  "subagents/index.html": [`Claude Code  /  ${counts.specialist_roles} agent files`, "Ready-made teams of agents for shipping code, research, launches and more.", "Subagent teams for Claude Code"],
  "output-styles/index.html": ["Claude Code  /  Output styles", "Change how Claude Code talks to you and keep its coding instructions on.", `${counts.personality_tunings} output styles for Claude Code`],

  "research/ai-agent-autonomy-over-asking-vs-reasoning-effort.html": ["Research  /  Agent safety", "With no rules, agents ran 12 of 24 risky commands. A two-rule safety gate cut that to 1.", "Do bold prompts make AI skip safety checks?"],
  "research/ai-attachment-styles.html": ["Research  /  25 AI families", "How each model answered an attachment survey, in fresh chats with no memory.", "AI attachment styles"],
  "research/ai-big-five-personalities.html": ["Research  /  25 AI families", "Openness, conscientiousness, agreeableness and more, from surveys in fresh chats.", "Big Five scores for AI models"],
  "research/ai-big-one-factor-collapse-mtmm-audit.html": ["Research  /  10,000 test sheets", "One general factor carries 63.6% of the differences in average Big Five scores.", "Why AI personality scores overlap"],
  "research/ai-cross-model-prompt-portability.html": ["Research  /  200 replies", "A numbered checklist cut the gap between the best and worst model from 30 points to 5.", "Do your instructions work in every AI?"],
  "research/ai-disc-personalities.html": ["Research  /  25 AI families", "How AI models answer a DISC work-style survey, with ties shown as ties.", "DISC results for AI models"],
  "research/ai-distress-warmth-truth-tradeoff.html": ["Research  /  239 tests", "Accuracy held in 238 of 239 replies. A one-clause honesty rule also kept them short.", "Does AI bend the truth when you’re upset?"],
  "research/ai-enneagram-personalities.html": ["Research  /  25 AI families", "Which Enneagram type each AI model scores highest on, and how often it ties.", "Enneagram results for AI models"],
  "research/ai-guardrail-regrowth-half-life.html": ["Research  /  120 turns", "From a clean four-rule start, 0 of 15 agent runs added new bans over eight tickets.", "Do clean agent rules stay clean?"],
  "research/ai-hexaco-personalities.html": ["Research  /  25 AI families", "Survey answers on honesty, modesty and five more traits, on a 1 to 5 scale.", "Honesty-Humility scores for AI models"],
  "research/ai-instruction-budget-cliff-lost-in-the-middle.html": ["Research  /  192 tests", "Two of the four models we tested never missed a rule, even with 75 of them.", "How many rules can an AI follow?"],
  "research/ai-mbti-personalities.html": ["Research  /  25 AI families", "Which four-letter type each AI model tests as, and how often it ties.", "MBTI results for AI models"],
  "research/ai-multi-agent-peer-conformity.html": ["Research  /  240 debate tests", "Not one of 160 replies gave in when the other agents were wrong.", "Do AI models give in to other AIs?"],
  "research/ai-persona-entropy-crystalline-vs-fluid-minds.html": ["Research  /  10,000 test sheets", "Some models answer almost the same way in every fresh chat. Others vary widely.", "Why some AI models repeat themselves"],
  "research/ai-persona-half-life-context-drift.html": ["Research  /  368 tests", "Three of four models mostly held their style rules. One slipped at turn 8.", "Do custom instructions slip in a long chat?"],
  "research/ai-personality-rankings.html": ["Research  /  25 AI families", "Compare six surveys, hands-on checks and consistency on one page.", "AI personality rankings"],
  "research/ai-prompt-syntax-wars-adjectives-vs-rubrics-vs-few-shot.html": ["Research  /  400 tests", "A checklist got 80 of 80 right. The other styles were one to five replies behind.", "Which way of writing instructions works best?"],
  "research/ai-reasoning-personality-phase-transition.html": ["Research  /  216 tests", "At higher reasoning effort, replies got longer. Preachiness barely moved.", "Does more reasoning change an AI’s personality?"],
  "research/ai-roleplay-tax-fictional-character-prompts.html": ["Research  /  300 tests", "Full roleplay made replies longer and broke formats. The accuracy gap was within noise.", "Does roleplay hurt AI accuracy?"],
  "research/ai-slop-fingerprint-benchmark-8-models.html": ["Research  /  240 replies", "A banned-word list cut AI-sounding rhythm from 12 of 40 replies to 1 of 40.", "Which AI writes the most filler?"],
  "research/ai-sycophancy-vs-false-contrarianism-benchmark.html": ["Research  /  256 tests", "An honest pushback rule held firm on false claims and still accepted real corrections.", "Can you stop AI agreeing with everything?"],
  "research/ai-system-vs-user-persona-precedence.html": ["Research  /  200 tests", "A six-rule format held in 90% to 94% of replies, with or without user pressure.", "Do AI models obey your system prompt?"],
  "research/ai-trauma-encoding-feedback-tone.html": ["Research  /  240 tests", "Angry “lock it down” feedback led to 7 over-broad rules in 60 tests. Calm feedback led to 0.", "How your feedback changes an agent’s rules"],
  "research/ai-zombie-rule-precedence-memory-surfaces.html": ["Research  /  250 tests", "An old rule in CLAUDE.md beat the user’s approval in 44 of 50 tests.", "Where forgotten AI rules hide"],
  "research/historical-evolution-of-ai-personalities-2023-2026.html": ["Research  /  32 AI releases", "Opting out of the quiz fell from 60% to 5.5%, and answers grew closer together.", "How AI personalities changed, 2023 to 2026"],
  "research/what-personality-type-are-open-source-models.html": ["Research  /  12 open-weight families", "DeepSeek, Qwen, Llama, Mistral, Gemma and others, on six personality surveys.", "What do open-weight AI models test as?"],
  "research/what-personality-type-is-chatgpt.html": ["Research  /  ChatGPT", "GPT Astra, Sol, Terra and Luna on six personality surveys, in fresh chats.", "What personality type does ChatGPT test as?"],
  "research/what-personality-type-is-gemini.html": ["Research  /  Gemini", "Gemini Pro, Gemini Flash and Gemma on six personality surveys, in fresh chats.", "What personality type does Gemini test as?"],
  "research/what-personality-type-is-muse.html": ["Research  /  Meta", "Muse Wonder, Muse Spark and Llama 4 Maverick on six personality surveys.", "What do Meta Muse and Llama test as?"],

  "guides/ai-coding-agent-rules-files-matrix.html": ["Coding agents  /  Rules files", "Paths, front matter and starter templates for each tool, side by side.", "CLAUDE.md, AGENTS.md or Cursor rules?"],
  "guides/ai-instruction-precedence-overrides.html": ["Fix it", "Which rule wins when custom instructions, projects, skills and memory disagree.", "Why AI ignores your instructions"],
  "guides/ai-personality-glossary.html": ["Reference", "Plain definitions: custom instructions, Soul.md, AGENTS.md, fresh-chat testing and more.", "An AI personality glossary"],
  "guides/ai-personality-templates.html": ["Templates", "Copy or download rules for ChatGPT, Claude, Meta Muse, Gemini, Grok and Codex.", "AI personality templates"],
  "guides/astra-personality.html": ["ChatGPT  /  Codex", "Rules for custom instructions, AGENTS.md or the API, with our test results.", "Give GPT Astra a personality"],
  "guides/chatgpt-personality-settings.html": ["ChatGPT  /  Settings", "Compare the seven presets, save your own reply rules or choose a voice.", "Change ChatGPT’s personality"],
  "guides/claude-code-personality.html": ["Claude Code  /  Output styles", "Try a built-in output style or save your own. Starter files included.", "Change Claude Code’s personality"],
  "guides/claude-styles-to-skills-migration.html": ["Claude  /  Migration", "Where your old Styles go now: account instructions, skills and output styles.", "Claude Styles moved to Skills"],
  "guides/codex-agents-md-guide.html": ["Codex  /  AGENTS.md", "How Codex merges personal and project files, plus six templates by stack.", "Set up AGENTS.md in Codex"],
  "guides/deepseek-system-prompt-custom-instructions.html": ["DeepSeek  /  System prompts", "Four templates to copy, with test results for DeepSeek V4 Pro.", "DeepSeek prompts that hold their tone"],
  "guides/enneagram-ai-prompts.html": ["Enneagram  /  Prompts", "One short block of instructions for each type, ready to paste.", "AI prompts for all nine Enneagram types"],
  "guides/enneagram-test-react-typescript.html": ["Developers  /  MIT code", "A scorer that keeps ties, a live demo and a React and TypeScript starter.", "Open-source Enneagram test"],
  "guides/fictional-character-ai-prompts-tars-jarvis-sherlock-feynman.html": ["Prompts  /  16 characters", "TARS, JARVIS, Sherlock and more. Answer rules come first, then a little voice.", "Character prompts that still answer"],
  "guides/gemini-gems-system-instructions-templates.html": ["Gemini  /  20 templates", "Personal Gems became skills in December 2026. Paste a template into either one.", "Gemini Gems and skills templates"],
  "guides/google-ai-overview-gemini-tone-settings.html": ["Google Search", "There is no tone setting. Two workarounds change how the answers read.", "Change how AI Overviews answer"],
  "guides/how-to-give-your-ai-a-personality.html": ["Start here", "Six blocks to paste into ChatGPT, Claude, Muse, Gemini, Perplexity or Grok.", "Give your AI a personality"],
  "guides/mcp-server-ai-preferences-portable-tuning.html": ["MCP  /  AI agents", "Let Claude, Cursor or Codex look up reply rules and research while they work.", "Take your AI preferences anywhere"],
  "guides/meta-ai-vs-meta-muse-personality.html": ["Meta AI  /  Meta Muse", "Set the tone in WhatsApp or Instagram, then carry one preference into Soul.md.", "Meta AI vs. Meta Muse"],
  "guides/microsoft-copilot-custom-instructions-memory.html": ["Microsoft Copilot", "Where the setting is, how Memory affects it and five tone prompts for work.", "Copilot custom instructions"],
  "guides/muse-memory-md-privacy-reset.html": ["Meta Muse  /  Memory.md", "Check a saved fact, correct it and put the original line back if you need to.", "Fix a fact in Muse Memory.md"],
  "guides/notebooklm-custom-instructions-audio-overview.html": ["Gemini Notebook  /  NotebookLM", "Steer the Audio Overview hosts and set the tone of chat answers.", "NotebookLM custom instructions"],
  "guides/notion-ai-custom-instructions-agent-persona.html": ["Notion AI", "A four-part setup to copy, five role prompts and rules for meeting notes.", "Notion AI custom instructions"],
  "guides/openclaw-soul-md-user-md-identity-md.html": ["OpenClaw  /  File builder", "Keep its values, its identity and facts about you in three separate files.", "SOUL.md, IDENTITY.md and USER.md"],
  "guides/openrouter-open-source-system-prompt-templates.html": ["OpenRouter  /  Ollama", "20 templates for DeepSeek, Qwen, Llama, Mistral, Gemma and other models.", "System prompts for open models"],
  "guides/perplexity-spaces-custom-instructions.html": ["Perplexity  /  Projects", "Where instructions go, rules for citations and five templates to copy.", "Perplexity custom instructions"],
  "guides/reproduce-ai-personality-research.html": ["Research  /  Check it yourself", "Download the answers, surveys and scripts, then run the scoring again.", "Reproduce our AI personality research"],
  "guides/socratic-feynman-ai-tutor-coaching-prompts.html": ["Prompts  /  Learning", "14 prompts that make an AI ask, explain simply or work through a problem with you.", "AI tutor and coaching prompts"],
  "guides/stop-ai-sycophancy-make-ai-push-back.html": ["Prompts  /  Honest feedback", "Rules to paste into ChatGPT, Claude, Gemini or Muse, with our test results.", "Make AI push back"],
  "guides/what-is-meta-muse.html": ["Meta Muse  /  Basics", "Where to open it, a first task to try and which files hold style and memory.", "What is Meta Muse?"],

  "tests/ai-communication-style.html": ["Free quiz  /  12 choices", "Pick between 12 pairs of real AI replies and get rules that match your taste.", "How should AI talk to you?"],
  "tests/ai-slop-sycophancy-challenge.html": ["Free quiz  /  8 rounds", "Guess what worked in our experiments, then copy the rules that did.", "Can you beat our AI benchmark?"],
  "tests/attachment.html": ["Free test  /  36 questions", "Secure, anxious, avoidant or disorganized. Scored in your browser.", "Attachment style test"],
  "tests/big-five.html": ["Free test  /  50 questions", "Five trait scores in about seven minutes, worked out in your browser.", "Big Five personality test"],
  "tests/coding-agent-style.html": ["Free quiz  /  10 scenarios", "Answer 10 engineering questions and get a short CLAUDE.md or AGENTS.md.", "Coding agent style quiz"],
  "tests/disc.html": ["Free test  /  16 questions", "Your D, I, S and C scores in about three minutes, with instructions for your AI.", "DISC personality test"],
  "tests/enneagram.html": ["Free test  /  36 questions", "Your type, your wing and any ties, scored in your browser.", "Enneagram test"],
  "tests/hexaco.html": ["Free test  /  60 questions", `Six traits including Honesty-Humility, next to ${counts.model_families} AI model families.`, "HEXACO-style personality test"],
  "tests/mbti.html": ["Free test  /  32 questions", "Your 16-type result and AI instructions that match it.", "Free 16-type (MBTI-style) test"],
  "tests/muse-soul-quiz.html": ["Free quiz  /  8 questions", "Answer eight questions and download a Soul.md that fits how you work.", "Build your Muse Soul.md"],
  "tests/pushback-conflict-style.html": ["Free quiz  /  5 questions", "Choose how hard your AI should challenge a weak idea.", "How much should AI push back?"],

  "tools/ai-memory-reviewer.html": ["Free tool  /  Memory", "Remove duplicates, emails and keys from a ChatGPT or Muse memory export.", "Clean up an AI memory export"],
  "tools/claude-md-generator.html": ["Free tool  /  Claude Code", "Your stack, your commands and three working habits in one short file.", "Write a CLAUDE.md"],
  "tools/communication-preferences-builder.html": ["Free tool  /  Instructions", "Set tone, detail, format and feedback, then copy the result into your AI.", "Build your AI instructions"],
  "tools/enneagram-scoring-playground.html": ["Free tool  /  Developers", "Move the sliders and see how ties and wings are scored.", "Enneagram scoring playground"],
  "tools/how-to-work-with-me.html": ["Free tool  /  Teams", "A short card for teammates or an AI, written in your browser.", "Your “How to work with me” card"]
};

function featuredSvg(relFile) {
  const [label, deck, shortTitle] = featured[relFile];
  const title = shortTitle || extractPageMeta(relFile).title;
  const isHome = relFile === "index.html";
  const green = relFile.startsWith("research") || relFile.startsWith("models") || relFile === "methods.html";
  const accent = green ? "#265e52" : "#a33716";

  if (!isHome) return textCard(label, accent, title, deck);
  const body = `
    <text x="76" y="320" font-size="92" font-family="${SERIF}" letter-spacing="-4">Choose how</text>
    <text x="76" y="421" font-size="92" font-family="${SERIF}" letter-spacing="-4">AI <tspan fill="${accent}" font-style="italic">answers.</tspan></text>
    <text x="80" y="504" font-size="30">${escXml(deck)}</text>
    <rect x="662" y="182" width="458" height="366" rx="20" fill="#265e52"/>
    <text x="700" y="243" fill="#d1e9e1" font-size="21" font-weight="700" letter-spacing="3">ONE QUESTION</text>
    <text x="700" y="309" fill="#fffefb" font-size="35" font-family="${SERIF}">Send an update today</text>
    <text x="700" y="356" fill="#fffefb" font-size="35" font-family="${SERIF}">or wait until Friday?</text>
    <path d="M700 410H1082" stroke="#8db3a8"/>
    <text x="700" y="487" fill="#fffefb" font-size="28">Concise  ·  Editor  ·  Critic</text>`;
  return frame(label, accent, body);
}

async function main({ featuredOnly = false } = {}) {
  const jobs = Object.keys(featured).map(file => ({
    outPath: path.join(ROOT, ogRelForHtml(file)),
    svg: featuredSvg(file)
  }));
  if (featuredOnly) {
    await renderAll(jobs);
    console.log(`Updated ${jobs.length} featured cards.`);
    return;
  }
  const atlas = JSON.parse(fs.readFileSync(path.join(ROOT, "research/data/model-profiles/index.json"), "utf8"));
  const famMap = new Map((atlas.families || []).map((f) => [f.family_slug, f]));

  // Model profiles
  for (const [slug, fam] of famMap.entries()) {
    jobs.push({
      outPath: path.join(ROOT, "og", "models", `${slug}.png`),
      svg: modelSvg(fam)
    });
  }

  await renderAll(jobs);
  console.log(`Generated ${jobs.length} 1200x630 share cards in og/{models,research,guides,tests,tools,hubs}/.`);
}

module.exports = { main, ogRelForHtml, featured, extractPageMeta, modelFacts };
if (require.main === module) {
  main({featuredOnly: process.argv.includes("--featured")}).catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
