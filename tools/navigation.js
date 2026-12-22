'use strict';

function navigation(route) {
  function link(href, label, section = href) {
    const current = route === href ? ' aria-current="page"' :
      route.startsWith(section) ? ' class="is-section"' : '';
    return `<a href="${href}"${current}>${label}</a>`;
  }
  return `<nav class="nav" aria-label="Primary">
  <a class="brand" href="/">
    <svg class="brand-mark" width="25" height="32" viewBox="0 0 26 34" aria-hidden="true"><path d="M4 2V15A9 9 0 0 0 22 15V2M13 24V33" fill="none" stroke="currentColor" stroke-width="3.4"/><circle cx="13" cy="10" r="4" fill="var(--accent)"/></svg>AgentTune
  </a>
  <button type="button" class="nav-menu" aria-expanded="false" aria-controls="site-links">Menu</button>
  <div class="nav-links" id="site-links">
    ${link('/guides/','Guides')}
    ${link('/library/','Templates')}
    ${link('/models/','Models')}
    ${link('/research','Research')}
    ${link('/stats/','Stats')}
    <details class="nav-tools"><summary>Tools</summary>
      <div class="nav-tool-list">
        ${link('/tools/custom-instructions-generator','Instructions generator')}
        ${link('/tools/claude-md-generator','CLAUDE.md generator')}
        ${link('/tools/muse-soul-md-editor','Muse Soul.md editor')}
        ${link('/tools/instruction-checker','Check instructions')}
        ${link('/tools/instruction-test-bench','Compare real replies')}
        ${link('/guides/ai-custom-instructions-character-limits','Count characters and bytes')}
        ${link('/tests/','Quizzes: help me choose')}
        ${link('/tools/','All free tools →')}
      </div>
    </details>
    <a class="nav-mobile-link" href="/tests/">Quizzes</a>
    <a class="nav-agents" href="/agents">For agents</a>
    <a class="nav-mobile-link" href="https://github.com/bernardjhuang/agenttune" rel="noopener">GitHub ↗</a>
  </div>
  <button type="button" class="nav-search-btn" data-open-cmdk aria-label="Search guides, templates, models and studies" aria-haspopup="dialog">
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg><span>Search</span><kbd aria-hidden="true">/</kbd>
  </button>
  <a class="nav-build" href="/tools/custom-instructions-generator">Build instructions <span aria-hidden="true">→</span></a>
</nav>`;
}
function applyNavigation(html,route) {
  if (!/<nav\b[^>]*class="nav"/.test(html)) return html;
  let out=html.replace(/<nav\b[^>]*class="nav"[^>]*>[\s\S]*?<\/nav>/,navigation(route));
  if (!out.includes('src="/resources/tools/navigation.js')) out=out.replace('</head>','<link rel="stylesheet" href="/resources/tools/navigation.css"><script defer src="/resources/tools/navigation.js"></script></head>');
  return out;
}

// One footer on every page: section index, the page's machine copy, then legal.
const FOOTER_RE=/<footer\b[^>]*class="(?:footer|hp2-footer|lib-footer|site-footer)"[^>]*>[\s\S]*?<\/footer>/;
function siteFooter(mdHref) {
  const md=mdHref?`<a href="${mdHref}" rel="nofollow">This page as Markdown</a> · `:'';
  return `<footer class="site-footer">
      <nav class="site-footer-hubs" aria-label="Site sections"><a href="/guides/">Guides</a><a href="/library/">Templates</a><a href="/models/">Models</a><a href="/tests/">Quizzes</a><a href="/research">Research</a><a href="/stats/">Stats</a><a href="/tools/">Tools</a></nav>
      <p class="site-footer-machine"><span>For agents:</span> ${md}<a href="/llms.txt" rel="nofollow">llms.txt</a> · <a href="/agents">MCP server and data files</a></p>
      <p class="site-footer-legal"><span>AgentTune · Independent AI behavior research and open templates (MIT) · Not affiliated with any AI lab.</span><span><a href="/about">About</a> · <a href="/methods">Methods</a> · <a href="https://github.com/bernardjhuang/agenttune" rel="noopener">GitHub ↗</a> · <a href="/privacy">Privacy</a> · <a href="/terms">Terms</a></span></p>
    </footer>`;
}
function applyFooter(html) {
  if (!FOOTER_RE.test(html)) return html;
  const alt=/<link\b[^>]*rel="alternate"[^>]*type="text\/markdown"[^>]*href="https:\/\/agent-tune\.com(\/[^"]+)"/i.exec(html)||/<link\b[^>]*href="https:\/\/agent-tune\.com(\/[^"]+\.md)"[^>]*rel="alternate"[^>]*type="text\/markdown"/i.exec(html);
  return html.replace(FOOTER_RE,siteFooter(alt?alt[1]:''));
}
module.exports={navigation,applyNavigation,siteFooter,applyFooter};
