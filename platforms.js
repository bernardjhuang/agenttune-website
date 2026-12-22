/* Shared installation registry: the picker, downloadable metadata and agent docs use this file. */
(function(root, factory) { const registry=factory(); if(typeof module==='object' && module.exports) module.exports=registry; else root.ATPlatforms=registry; })(typeof window!=='undefined'?window:globalThis, function(){
  // Choices are model families, named as on /models/, so a new version never makes the picker out of date.
  // `aliases` keeps links and saved drafts made with the older version-based ids working.
  const models = [
    { id: "any", name: "Any model", fullName: "your AI assistant", preferred: "anywhere",
      note: "Use a general communication profile, then adjust it after a few real tasks.",
      rules: ["Match the depth and format to the task. Lead with the useful answer.", "Ask for clarification when missing information would materially change the result."] },
    { id: "muse", profile: "muse-spark", name: "Muse", fullName: "Meta Muse", preferred: "muse",
      targets: ["muse", "anywhere"],
      note: "Shape Muse's everyday communication with a small, editable set of preferences.",
      rules: ["Keep everyday replies easy to act on, with a clear next step when useful.", "Treat these as communication preferences; keep existing task permissions and boundaries intact."] },
    { id: "gpt-astra", aliases: ["astra-6"], profile: "gpt-astra", name: "GPT Astra", fullName: "GPT Astra", preferred: "codex-cli",
      targets: ["codex-cli", "chatgpt-projects", "chatgpt-custom", "cursor", "windsurf", "api", "anywhere", "mcp", "hermes", "openclaw"],
      note: "Give GPT Astra a clear outcome and room to follow through on the work you've authorized.",
      rules: ["Follow through on the authorized task. Ask only when an unresolved detail materially changes scope, correctness, or permission.", "Lead with the result. Use plain prose and only as much structure and verification as the task needs."] },
    { id: "gpt-sol", aliases: ["sol-6"], profile: "gpt-sol", name: "GPT Sol", fullName: "GPT Sol", preferred: "codex-cli",
      targets: ["codex-cli", "chatgpt-projects", "chatgpt-custom", "cursor", "windsurf", "api", "anywhere", "mcp", "hermes", "openclaw"],
      note: "Give GPT Sol the goal, constraints, and expected deliverable in a compact brief.",
      rules: ["Use the stated goal, constraints, and deliverable to guide the work. Ask about material gaps.", "Keep the answer proportionate to the task; include useful evidence and the next action when needed."] },
    { id: "claude-fable", aliases: ["fable-5-1"], profile: "claude-fable", name: "Claude Fable", fullName: "Claude Fable", preferred: "claude-ai",
      targets: ["claude-personal", "claude-ai", "claude-md", "claude-code", "claude-subagent", "cursor", "windsurf", "api", "anywhere", "mcp", "hermes", "openclaw"],
      note: "Give Claude Fable explicit scope and an output format; request checkpoints for longer work.",
      rules: ["Honor the requested scope and output format. Use supplied examples and context to resolve ambiguity.", "For longer tasks, give brief updates at meaningful checkpoints. Finish with the result, verification, and any unresolved issue."] },
    { id: "claude-opus", aliases: ["opus-5-5"], profile: "claude-opus", name: "Claude Opus", fullName: "Claude Opus", preferred: "claude-ai",
      targets: ["claude-personal", "claude-ai", "claude-md", "claude-code", "claude-subagent", "cursor", "windsurf", "api", "anywhere", "mcp", "hermes", "openclaw"],
      note: "Set the scope and desired depth for Claude Opus, then let the tuning shape delivery.",
      rules: ["Follow the requested scope and output format. State reasonable assumptions when they affect the result.", "Keep detail proportionate to the decision; include supporting evidence and unresolved uncertainty when relevant."] },
    { id: "gemini-pro", aliases: ["gemini-neon"], profile: "gemini-pro", name: "Gemini Pro & Neon", fullName: "Gemini Pro & Neon", preferred: "gemini-gems",
      targets: ["gemini-gems", "gemini-code-assist", "cursor", "windsurf", "api", "anywhere", "mcp", "openclaw"],
      note: "Cap high-reasoning verbosity explicitly on Gemini Pro and Neon, and strip warm-up filler.",
      rules: ["Keep final answers concise even when using high reasoning effort internally; skip introductory filler.", "Lead with concrete facts, tradeoffs, and the recommended next action."] },
    { id: "grok", aliases: ["grok-4-7"], profile: "grok", name: "Grok", fullName: "Grok", preferred: "grok",
      targets: ["grok", "cursor", "windsurf", "api", "anywhere", "mcp", "hermes", "openclaw"],
      note: "Give Grok a concrete task and the evidence you expect in the answer.",
      rules: ["Distinguish verified facts from inferences and unresolved uncertainty. Cite sources when the task calls for verification.", "Stay within the requested scope, check the result, and summarize the outcome concisely."] },
    { id: "deepseek-pro", aliases: ["deepseek-v4"], profile: "deepseek-pro", name: "DeepSeek Pro", fullName: "DeepSeek Pro", preferred: "anywhere",
      targets: ["anywhere", "codex-cli", "claude-md", "cursor", "windsurf", "api", "mcp", "openclaw"],
      note: "Anchor DeepSeek Pro with numbered Markdown checklists to hold format across long threads.",
      rules: ["Follow numbered output checklists strictly and keep reasoning scratchpads separate from final prose.", "Verify edge cases and state material uncertainty before concluding."] }
  ];

  const destinations = [
    { id: "anywhere", name: "Any chat", sub: "Try it in one conversation.", badge: "Chat",
      steps: 'Start a new chat with your chosen model and paste this prompt. Follow it with your task. For persistent preferences, use a supported saved-instructions destination.' },
    { id: "muse", name: "Muse · saved preferences", sub: "A focused section in Soul.md.", badge: "Personal",
      steps: 'Paste this request into Muse and review the proposed change. It asks Muse to update only “How to work with me” in Soul.md, preserving other preferences. <a href="/guides/muse-personality">Muse setup guide →</a>' },
    { id: "codex-cli", name: "Codex · personal instructions", sub: "An appendable AGENTS.md section.", badge: "Coding",
      steps: 'Add this section to <code>~/.codex/AGENTS.md</code> for your personal defaults, or to a project’s <code>AGENTS.md</code> for shared project preferences. Preserve existing instructions, then start a new task. <a href="/guides/astra-personality">Codex setup guide →</a>' },
    { id: "chatgpt-projects", name: "ChatGPT · project instructions", sub: "Preferences for one project.", badge: "Project",
      steps: 'Open the project and choose <strong>••• → Project settings → Instructions</strong>. Add this block and save, then start a chat in that project. Project instructions replace your custom instructions there.' },
    { id: "chatgpt-custom", name: "ChatGPT · custom instructions", sub: "Personal communication defaults.", badge: "Personal",
      steps: 'On the web, open <strong>Settings → Personalization → Custom instructions</strong> and add this compact block. On a phone, open <strong>Settings → Customize ChatGPT</strong>. This export stays within 1,500 characters, the Free and Go limit; paid plans allow 5,000. Use project instructions or a new chat for the full tuning.' },
    { id: "claude-personal", name: "Claude · account instructions", sub: "Your defaults across conversations.", badge: "Personal",
      steps: 'Click your initials, then open <strong>Settings → Your Claude → Instructions</strong> and add this block. In the older layout it is <strong>Settings → Account → Instructions for Claude</strong>. Review it alongside existing preferences. <a href="https://support.claude.com/en/articles/10185728-use-claude-s-personalization-features">Official personalization guide →</a>' },
    { id: "claude-ai", name: "Claude · project instructions", sub: "Preferences for one project.", badge: "Project",
      steps: 'Open a Claude project and add this block to its instructions. Choose your model in Claude separately, then start a project chat. <a href="/guides/claude-personality">Claude setup guide →</a>' },
    { id: "claude-md", name: "Claude Code · CLAUDE.md", sub: "An appendable CLAUDE.md section.", badge: "Coding",
      steps: 'Merge this bounded section into your project’s <code>CLAUDE.md</code> or personal <code>~/.claude/CLAUDE.md</code>, preserving existing build, test, and repository rules. <a href="/guides/claude-code-personality">Claude Code setup guide →</a>' },
    { id: "claude-code", name: "Claude Code · output style", sub: "A reusable communication style.", badge: "Coding",
      steps: 'Save this as <code>~/.claude/output-styles/agenttune.md</code> and select it with <code>/output-style</code>. If that file exists, preserve its header and other instructions; update only the marked AgentTune block. The header keeps Claude Code’s coding instructions enabled. <a href="/guides/claude-code-personality">Claude Code setup guide →</a>' },
    { id: "claude-subagent", name: "Claude Code · subagent", sub: ".claude/agents/agenttune.md", badge: "Coding",
      steps: 'Save this file in <code>.claude/agents/agenttune.md</code> (or browse 25 role-specific subagents on <a href="/library/roles/">Specialist Roles →</a>), preserving existing project agents.' },
    { id: "grok", name: "Grok · chat or Bot", sub: "A chat prompt, or a message your Bot remembers.", badge: "Chat",
      steps: 'Paste this in a new Grok chat, or send it to your Grok Bot in its own chat, starting with “From now on, …”, and ask it to remember it. For a team Bot, the owner can add it to the Bot’s description under About. A prompt cannot switch models. <a href="/guides/grokbot-personality">Grok Bot setup guide →</a>' },
    { id: "cursor", name: "Cursor · project rule", sub: ".cursor/rules/agenttune.mdc", badge: "Coding",
      steps: 'Save this in <code>.cursor/rules/agenttune.mdc</code>. Merge with any existing file. This always-on project rule can be shared with collaborators, so use preferences appropriate for the project.' },
    { id: "windsurf", name: "Devin Desktop (formerly Windsurf) · workspace rule", sub: ".devin/rules/agenttune.md", badge: "Coding",
      steps: 'Save or merge this section in <code>.devin/rules/agenttune.md</code> alongside existing workspace rules. Devin Desktop still reads the older <code>.windsurf/rules/</code> folder too. <a href="/guides/ai-coding-agent-rules-files-matrix">Coding rules matrix →</a>' },
    { id: "copilot", name: "GitHub Copilot · repository instructions", sub: ".github/copilot-instructions.md", badge: "Coding",
      steps: 'Append this section to <code>.github/copilot-instructions.md</code>, preserving existing repository instructions. Use preferences appropriate for everyone sharing this project.' },
    { id: "gemini-gems", name: "Gemini · skill instructions", sub: "A reusable skill. Personal Gems became skills in December 2026.", badge: "Personal",
      steps: 'In the Gemini web app, open <strong>Customize → Skills → Create → Create manually</strong>. Add a name, a description and this block as the instructions, then choose Create. Work and school accounts keep Gems until 2027. For everyday replies, use <strong>Settings → Personal Intelligence → Instructions for Gemini</strong>. <a href="/guides/gemini-personality">Gemini setup guide →</a>' },
    { id: "gemini-code-assist", name: "Gemini CLI · GEMINI.md", sub: "A Markdown communication section.", badge: "Coding",
      steps: 'Append this section to your project’s <code>GEMINI.md</code> or personal <code>~/.gemini/GEMINI.md</code>. Preserve existing instructions and reload the context.' },
    { id: "hermes", name: "Hermes · persona", sub: "Communication preferences for your persona.", badge: "Agent",
      steps: 'Add this block to your Hermes persona alongside its role. Preserve existing instructions and select the model separately.' },
    { id: "openclaw", name: "OpenClaw · AGENTS.md", sub: "An appendable workspace section.", badge: "Agent",
      steps: 'Add this section to the workspace’s <code>AGENTS.md</code>. Keep existing identity, permissions, and task instructions.' },
    { id: "api", name: "API · instruction text", sub: "Use your provider’s instruction field.", badge: "Developer",
      steps: 'Send this text using OpenAI Responses <code>instructions</code>, Anthropic’s <code>system</code> field, Gemini <code>systemInstruction</code>, or an OpenRouter system message. Set the model ID separately; this is prompt text, not a complete API request.' },
    { id: "mcp", name: "MCP · connect AgentTune", sub: "22 tools + prompts & URI resources.", badge: "Connector",
      steps: 'Run the Claude Code command below, or add <code>{"mcpServers":{"agenttune":{"url":"https://agent-tune.com/mcp"}}}</code> in Cursor (<code>.cursor/mcp.json</code>) or Claude Desktop, or run <code>codex mcp add agenttune --url https://agent-tune.com/mcp</code>. <a href="/guides/mcp-server-ai-preferences-portable-tuning">MCP setup guide →</a>' }
  ];
  const apps = [
    {id:'any', name:'Any chat', targets:['anywhere'], models:['any','deepseek-pro']},
    {id:'chatgpt', name:'ChatGPT', targets:['chatgpt-custom','chatgpt-projects','anywhere'], models:['any','gpt-astra','gpt-sol']},
    {id:'claude', name:'Claude', targets:['claude-personal','claude-ai','anywhere'], models:['any','claude-fable','claude-opus']},
    {id:'muse', name:'Meta Muse', targets:['muse','anywhere'], models:['any','muse']},
    {id:'coding', name:'Coding assistant', targets:['claude-md','codex-cli','claude-code','claude-subagent','cursor','windsurf','copilot','gemini-code-assist','hermes','openclaw'], models:models.map(m=>m.id)},
    {id:'grok', name:'Grok', targets:['grok','anywhere'], models:['any','grok']},
    {id:'gemini', name:'Gemini', targets:['gemini-gems','gemini-code-assist','anywhere'], models:['any','gemini-pro']},
    {id:'api', name:'API or MCP', targets:['api','mcp'], models:models.map(m=>m.id)}
  ];
  const sources = {
    chatgpt:'https://learn.chatgpt.com/docs/personalize',
    claude:'https://support.claude.com/en/articles/10185728-use-claude-s-personalization-features',
    muse:'https://www.meta.com/help/artificial-intelligence/2225571704857152/',
    coding:'https://learn.chatgpt.com/docs/agent-configuration/agents-md',
    api:'https://modelcontextprotocol.io/specification/2025-06-18/server/tools'
  };
const fileDestinations=[
{id:'plain',name:'Any chat · this conversation',filename:'preferences.md',help:'Paste into a chat when you want these preferences used. This does not create saved memory.'},
{id:'chatgpt',name:'ChatGPT · custom instructions',filename:'custom-instructions.md',help:'Review in Settings → Personalization → Custom instructions. Controls and limits can vary by client.'},
{id:'claude',name:'Claude · account instructions',filename:'claude-instructions.md',help:'Review in Settings → Your Claude → Instructions. Use project instructions instead for project-specific context.'},
{id:'project',name:'ChatGPT or Claude · project instructions',filename:'project-instructions.md',help:'Add to the selected project’s instructions. Preserve the project’s existing context and requirements.'},
{id:'muse',name:'Muse · Soul.md',filename:'Soul.md',help:'Review in Muse’s Assistant Identity settings. Soul.md describes communication style; keep personal facts in Memory.md.'},
{id:'claude-code',name:'Claude Code · CLAUDE.md',filename:'CLAUDE.md',help:'Merge into the intended project’s CLAUDE.md. Keep existing repository instructions. Review scope before saving.'},
{id:'codex',name:'Codex · AGENTS.md',filename:'AGENTS.md',help:'Merge into AGENTS.md at the intended scope. A project file and personal instructions have different reach.'},
{id:'api',name:'API · JSON instruction payload',filename:'instructions.json',help:'Generic JSON with an instructions field. Adapt to your provider’s documented request schema; this is not a complete API request.'}
];
  return {version:'2026-12-21.1', reviewed:'2026-12-21', apps, models, destinations, fileDestinations, sources};
});
