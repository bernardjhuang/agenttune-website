// Build-time enhancements keep navigation and disclosure content crawlable without JS.
const fs=require('node:fs'),path=require('node:path');
const ROOT_DIR=path.resolve(__dirname,'..');
function bespokeOgRel(file){
  if(!file)return null;
  if(file==='about.html')return 'og/hubs/about.png';
  if(file==='about/bernard-huang.html')return 'og/hubs/about-bernard-huang.png';
  if(file==='methods.html')return 'og/hubs/methods.png';
  if(file==='agents.html')return 'og/hubs/agents.png';
  if(file==='research.html')return 'og/hubs/research.png';
  if(file==='models/index.html')return 'og/hubs/models.png';
  if(file==='guides/index.html')return 'og/hubs/guides.png';
  if(file==='library/index.html')return 'og/hubs/library.png';
  if(file==='tests/index.html')return 'og/hubs/tests.png';
  if(file==='tools/index.html')return 'og/hubs/tools.png';
  if(file==='stats/index.html')return 'og/stats/index.png';
  const m=/^(models|research|guides|tests|tools|stats)\/([^/]+)\.html$/.exec(file);
  if(m&&m[2]!=='index')return `og/${m[1]}/${m[2]}.png`;
  return null;
}
const NAMED_ENTITIES={lt:'<',gt:'>',quot:'"',apos:"'",nbsp:' ',le:'\u2264',ge:'\u2265',mdash:'\u2014',ndash:'\u2013',times:'\u00d7',plusmn:'\u00b1',rarr:'\u2192',larr:'\u2190',hellip:'\u2026',middot:'\u00b7',ne:'\u2260',approx:'\u2248'};
const decodeEntities=s=>String(s).replace(/&#(\d+);/g,(_,n)=>String.fromCodePoint(+n)).replace(/&#x([0-9a-fA-F]+);/g,(_,h)=>String.fromCodePoint(parseInt(h,16))).replace(/&([a-zA-Z]+);/g,(m,k)=>k==='amp'?m:(NAMED_ENTITIES[k]??m)).replace(/&amp;/g,'&');
const plain=s=>decodeEntities(String(s).replace(/<[^>]*>/g,'')).trim();
const plainCode=s=>decodeEntities(String(s).replace(/<br\s*\/?>/gi,'\n').replace(/<\/?(?:code|span|strong|em|b|i|a|mark|kbd|samp|var|sub|sup|p|div|pre)\b[^>]*>/gi,'')).trim();
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const slug=s=>plain(s).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
function filter(library){return `<form class="resource-filter" role="search" data-resource-filter="${library?'library':'guides'}"><div class="resource-filter-controls"><label for="resource-query">Search ${library?'templates':'guides'}<input id="resource-query" type="search" placeholder="${library?'Try “editor” or “code review”':'Try “Muse” or “Claude voice”'}"></label><label for="resource-app">${library?'Template type':'App'}<select id="resource-app"><option value="">All ${library?'categories':'apps'}</option>${(library?['roles','styles','mbti','enneagram','disc','attachment','ocean']:['chatgpt','claude','muse','grok','gemini','coding']).map(v=>`<option value="${v}">${v==='roles'?'Roles':v==='styles'?'All reply styles':v==='chatgpt'?'ChatGPT':v==='ocean'?'Big Five':v==='mbti'?'MBTI':v==='disc'?'DISC':v[0].toUpperCase()+v.slice(1)}</option>`).join('')}</select></label>${library?'':`<label for="resource-kind">Task<select id="resource-kind"><option value="">All resources</option><option value="setup">Set up my app</option><option value="template">Find a template</option><option value="developer">Build an integration</option><option value="research">Read research</option><option value="protocol">Test a preference</option></select></label>`}</div><p role="status" data-filter-status></p><button type="reset" class="btn btn-secondary">Clear filters</button><noscript><p>Search needs JavaScript. All resources are listed below.</p></noscript></form>`;}
let LASTMOD_CACHE=null;
function routeDateModified(file){
  if(!LASTMOD_CACHE){
    try{LASTMOD_CACHE=JSON.parse(fs.readFileSync(path.join(ROOT_DIR,'tools','lastmod-manifest.json'),'utf8'));}
    catch{LASTMOD_CACHE={};}
  }
  const route=file==='index.html'?'/':file.endsWith('/index.html')?'/'+file.slice(0,-'index.html'.length):'/'+file.replace(/\.html$/,'');
  return LASTMOD_CACHE[route]?.lastmod||'2026-12-03';
}
function ensureDateModified(html,file){
  if(/"dateModified"\s*:/.test(html)||!html.includes('</head>'))return html;
  const dm=routeDateModified(file);
  let patched=false;
  html=html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/i,(full,body)=>{
    if(patched)return full;
    try{
      const obj=JSON.parse(body);
      if(Array.isArray(obj['@graph'])){
        const target=obj['@graph'].find(x=>x&&typeof x==='object'&&['WebPage','AboutPage','ProfilePage','CollectionPage','WebApplication','Article','TechArticle'].includes(x['@type']))||obj['@graph'][0];
        if(target&&typeof target==='object'){target.dateModified=dm;patched=true;return `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g,'\\u003c')}</script>`;}
      }else if(obj&&typeof obj==='object'&&obj['@type']&&obj['@type']!=='BreadcrumbList'){
        obj.dateModified=dm;patched=true;
        return `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g,'\\u003c')}</script>`;
      }
    }catch{}
    return full;
  });
  if(!patched){
    const pageUrl=`https://agent-tune.com${file==='index.html'?'/':file.endsWith('/index.html')?'/'+file.slice(0,-'index.html'.length):'/'+file.replace(/\.html$/,'')}`;
    const ld={'@context':'https://schema.org','@type':'WebPage',url:pageUrl,dateModified:dm};
    html=html.replace('</head>',`  <script type="application/ld+json">${JSON.stringify(ld).replace(/</g,'\\u003c')}</script>\n</head>`);
  }
  return html;
}
// Pages search engines may index let them show pictures large. A noindex page is left as it is.
function largeImagePreview(html){
  const robots=/<meta\s+name=["']robots["']\s+content=["']([^"']*)["']/i.exec(html);
  if(!robots)return html.replace('</head>','  <meta name="robots" content="max-image-preview:large" />\n</head>');
  if(/noindex|max-image-preview/i.test(robots[1]))return html;
  return html.replace(robots[0],()=>robots[0].replace(robots[1],()=>robots[1]+', max-image-preview:large'));
}
// A guide's Article data names the same picture its share card uses.
function articleImage(html){
  const image=/<meta\s+property="og:image"\s+content="([^"]+)"/i.exec(html)?.[1];
  if(!image)return html;
  return html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,(full,body)=>{
    let obj;try{obj=JSON.parse(body);}catch{return full;}
    const items=(Array.isArray(obj['@graph'])?obj['@graph']:[obj]).filter(x=>x&&['Article','TechArticle'].includes(x['@type'])&&!x.image);
    if(!items.length)return full;
    for(const item of items)item.image=image;
    return `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g,'\\u003c')}</script>`;
  });
}
// One stylesheet per page area, loaded last so an area can refine shared components
// without editing styles.css. See docs/page-experience-plan-2026-12.md.
function areaSheet(html,file){
  if(html.includes('data-lab="'))return 'tools';
  if(file==='research.html'||file.startsWith('research/'))return 'research';
  if(file.startsWith('stats/'))return 'stats';
  if(file.startsWith('models/'))return 'models';
  if(file.startsWith('guides/'))return 'guides';
  if(file.startsWith('tests/'))return 'quizzes';
  if(file.startsWith('tools/'))return 'tools';
  if(/^(library|subagents|output-styles)\//.test(file))return 'library';
  if(/^(index|about|methods|agents|privacy|terms|404)\.html$/.test(file)||file.startsWith('about/'))return 'home';
  return '';
}
// Each study page links the statistics pages that quote its numbers, and each model profile links its maker's statistics.
function linkStats(html,file){
  const fam=/^models\/([^/]+)\.html$/.exec(file)?.[1],end='</main>';
  if(fam&&fam!=='index'&&!html.includes('data-stats-links')&&html.includes(end)){
    const {models}=require('./build-stats'),m=models.find(x=>(x.profiles||[]).some(p=>p.href==='/models/'+fam))||models[0];
    return html.replace(end,()=>`<p class="study-stats" data-stats-links>Compare with other models: <a href="/stats/${m.slug}">${esc(m.name)} statistics</a></p>\n${end}`);
  }
  const id=/^research\/([^/]+)\.html$/.exec(file)?.[1],trail='<nav class="series-trail" aria-label="Research study trail">';
  if(!id||html.includes('data-stats-links')||!html.includes(trail))return html;
  const {topics,STUDY_TOPICS}=require('./build-stats');
  const links=(STUDY_TOPICS[id]||[]).map(s=>`<a href="/stats/${s}">${esc(topics.find(t=>t.slug===s).name)}</a>`);
  return links.length?html.replace(trail,()=>`<p class="study-stats" data-stats-links>Quotable numbers from this study: ${links.join(' · ')}</p>\n${trail}`):html;
}
// Only connect studies to versions actually represented in their samples.
function linkFindings(html, file) {
  const mode = {
    'research/american-vs-chinese-ai-views.html': 'responses',
    'research/ai-morals-vs-americans-and-chinese.html': 'responses',
    'research/how-ai-would-spend-your-taxes.html': 'policy',
    'research/ai-power-grid-climate-views.html': 'policy',
    'research/ai-models-political-economic-views.html': 'politics',
    'stats/ai-economic-views.html': 'policy',
    'stats/ai-political-bias.html': 'politics'
  }[file];
  if (!mode || html.includes('data-profile-links')) return html;
  const { published } = require('./model-profiles/records');
  const links = [];
  // Keep study links pinned to their original sample even after a family update.
  for (const f of Object.values(published())) {
    if (mode === 'politics' ? f.graded?.wave !== 'original' : f.views?.date !== '2026-12-29') continue;
    const claim = f.claims.find(c => c.id.endsWith('-' + mode));
    if (!claim) continue;
    const href = new URL(claim.url).pathname + '#' + claim.id;
    const name = esc(f.name);
    const link = `<a href="${href}">${name}</a>`;
    links.push(link);
    if (mode === 'politics') {
      // Link the first result row, preserving chart keys and plain cell text.
      const row = /<th scope="row"(?: data-mark="\d+")?>[^<]*<\/th>/g;
      let linked = false;
      html = html.replace(row, cell => {
        if (linked || !cell.endsWith('>' + name + '</th>')) return cell;
        linked = true;
        return cell.replace(name, () => link);
      });
    }
  }
  if (!links.length) return html;
  const area = file.startsWith('stats/') ? /<section class="st-group st-limits"/ : /<h2 id="how-we-tested"|<h2 id="limits"|<\/main>/;
  const note = `<p class="study-stats" data-profile-links>More tests of these models · ${links.join(' · ')}</p>`;
  return html.replace(area, marker => note + '\n' + marker);
}
function enhance(html,file){
  html=ensureDateModified(html,file);
  if (file === 'research/ai-sycophancy-vs-false-contrarianism-benchmark.html') {
    html = require('./pushback-explorer').embed(html);
  }
  if (['index.html','guides/index.html','research.html','models/index.html','tests/index.html'].includes(file) && !html.includes('href="/resources/tools/discovery.css"')) {
    html=html.replace('</head>','<link rel="stylesheet" href="/resources/tools/discovery.css"></head>');
  }
  const sheet = file === 'tools/custom-instructions-generator.html' ? 'generator' :
    file.startsWith('guides/') && file !== 'guides/index.html' ? 'guide' : '';
  if (sheet && !html.includes('/tools/'+sheet+'-polish.css')) {
    html=html.replace('</head>',`<link rel="stylesheet" href="/tools/${sheet}-polish.css">\n</head>`);
  }
  const ogRel=bespokeOgRel(file);
  if(ogRel&&html.includes('https://agent-tune.com/og/og-card.png')&&fs.existsSync(path.join(ROOT_DIR,ogRel))){
    const ogUrl=`https://agent-tune.com/${ogRel}`;
    const pageTitle=plain((/<h1[^>]*>([\s\S]*?)<\/h1>/i.exec(html)||[])[1]||(/<title>([\s\S]*?)<\/title>/i.exec(html)||[])[1]||'AgentTune');
    html=html.replace(/https:\/\/agent-tune\.com\/og\/og-card\.png/g,ogUrl);
    html=html.replace(/(<meta\s+(?:property="og:image:alt"|name="twitter:image:alt")\s+content=")[^"]*(")/gi,`$1${esc(pageTitle + ' — AgentTune')}$2`);
  }
  if(file.startsWith('guides/'))html=articleImage(html);
  if(html.includes('</head>')){
    html=largeImagePreview(html);
    html=html.replace(/[ \t]*<link\b[^>]*href="https:\/\/fonts\.(?:googleapis|gstatic)\.com[^"]*"[^>]*>\n?/gi,'');
    if(!html.includes('href="/resources/fonts/fonts.css"')){
      html=html.replace('</head>','  <link rel="preload" as="font" type="font/woff2" href="/resources/fonts/ibm-plex-sans-normal-400-latin.woff2" crossorigin />\n  <link rel="preload" as="font" type="font/woff2" href="/resources/fonts/newsreader-normal-400-latin.woff2" crossorigin />\n  <link rel="stylesheet" href="/resources/fonts/fonts.css" />\n</head>');
    }
    html=html.replace(/[ \t]*<link\b[^>]*rel="(?:icon|apple-touch-icon|shortcut icon)"[^>]*>\n?/gi,'');
    html=html.replace('</head>','  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />\n  <link rel="icon" href="/favicon.ico" sizes="any" />\n  <link rel="apple-touch-icon" href="/apple-touch-icon.png" />\n</head>');
  }
  html=html.replace(/<link rel="alternate" type="text\/markdown" title="LLM index" href="https:\/\/agent-tune\.com\/llms\.txt"\s*\/?\s*>/g,'<link rel="help" type="text/markdown" title="Agent resource index" href="https://agent-tune.com/llms.txt" />');
  html=html.replace(/<link rel="alternate" type="text\/markdown" title="[^"]+" href="https:\/\/agent-tune\.com\/llms-full\.txt"\s*\/?\s*>/g,'<link rel="help" type="text/markdown" title="Agent installation documentation" href="https://agent-tune.com/llms-full.txt" />');
  if(!html.includes('href="https://agent-tune.com/llms.txt"')&&html.includes('</head>')) html=html.replace('</head>','  <link rel="help" type="text/markdown" title="Agent resource index" href="https://agent-tune.com/llms.txt" />\n</head>');
  const seenAltMd=new Set();
  html=html.replace(/[ \t]*<link\b[^>]*rel="alternate"[^>]*type="text\/markdown"[^>]*>\n?/gi,tag=>{
    const href=/href="([^"]+)"/i.exec(tag)?.[1]||'';
    if(seenAltMd.has(href))return '';
    seenAltMd.add(href);
    return tag;
  });
  const hasAltMd=/<link\b[^>]*rel="alternate"[^>]*type="text\/markdown"/i.test(html);
  if(!hasAltMd&&html.includes('</head>')){
    if(/^(guides|research|models|tools)\/.+\.html$/.test(file)&&!file.endsWith('/index.html')) html=html.replace('</head>',`<link rel="alternate" type="text/markdown" title="This page as Markdown" href="https://agent-tune.com/${file.replace(/\.html$/,'.md')}" />\n</head>`);
    else if(/^(?:guides|models|library|tests|tools)\/index\.html$/.test(file)) html=html.replace('</head>',`<link rel="alternate" type="text/markdown" title="Section index as Markdown" href="https://agent-tune.com/${file.replace(/\.html$/,'.md')}" />\n</head>`);
    else if(file==='index.html') html=html.replace('</head>','<link rel="alternate" type="text/markdown" title="Home page as Markdown" href="https://agent-tune.com/index.md" />\n</head>');
    else if(file==='research.html') html=html.replace('</head>','<link rel="alternate" type="text/markdown" title="Research synthesis as Markdown" href="https://agent-tune.com/research.md" />\n</head>');
    else if(file==='about.html') html=html.replace('</head>','<link rel="alternate" type="text/markdown" title="About AgentTune as Markdown" href="https://agent-tune.com/about.md" />\n</head>');
    else if(file==='methods.html') html=html.replace('</head>','<link rel="alternate" type="text/markdown" title="Research methods as Markdown" href="https://agent-tune.com/methods.md" />\n</head>');
    else if(file==='agents.html') html=html.replace('</head>','<link rel="alternate" type="text/markdown" title="Agent endpoints as Markdown" href="https://agent-tune.com/agents.md" />\n</head>');
    else if(/^tests\/(?!index\.html$)[^/]+\.html$/.test(file)) html=html.replace('</head>',`<link rel="alternate" type="text/markdown" title="Questionnaire specification as Markdown" href="https://agent-tune.com/${file.replace(/\.html$/,'.md')}" />\n</head>`);
  }
  if(!html.includes('data-lab="')&&/^research\/(?!index\.html$).+\.html$/.test(file)&&!html.includes('name="citation_title"')&&html.includes('</head>')){
    const citeTitle=plain((/<h1[^>]*>([\s\S]*?)<\/h1>/.exec(html)||[])[1]||(/<title>([\s\S]*?)<\/title>/.exec(html)||[])[1]||'').replace(/\.$/,'').replace(/\s*[|—·]\s*AgentTune.*$/i,'').trim();
    const rawDate=(/<meta property="article:published_time" content="(\d{4}-\d{2}-\d{2})"/.exec(html)||/"datePublished"\s*:\s*"(\d{4}-\d{2}-\d{2})"/.exec(html)||/<time datetime="(\d{4}-\d{2}-\d{2})"/.exec(html)||[])[1]||'2026-11-26';
    const pubUrl=(/<link rel="canonical" href="([^"]+)"/.exec(html)||[])[1]||`https://agent-tune.com/${file.replace(/\.html$/,'')}`;
    if(citeTitle){
      const scholarMeta=`  <meta name="citation_title" content="${esc(citeTitle)}" />\n  <meta name="citation_author" content="Bernard Huang" />\n  <meta name="citation_publication_date" content="${esc(rawDate.replace(/-/g,'/'))}" />\n  <meta name="citation_technical_report_institution" content="AgentTune" />\n  <meta name="citation_public_url" content="${esc(pubUrl)}" />\n`;
      html=html.replace('</head>',scholarMeta+'</head>');
    }
  }
  if(file==='guides/index.html'&&!html.includes('data-resource-filter="guides"')){
    html=html.replace(/<span class="pill guides-section-label">([^<]+)<\/span>/g,'<h2 class="h-sub guides-section-label">$1</h2>');
    html=html.replace(/(<\/section>)/, '$1\n'+filter(false));
  }
  if(file==='library/index.html'&&!html.includes('data-resource-filter="library"')){
    html=html.replace(/<section class="library-stats"[\s\S]*?<\/section>\s*(?:<div class="divider"><\/div>)?/,'');
    html=html.replace('<div id="all-types-strips"',filter(true)+'\n<div id="all-types-strips"');
  }
  if(file==='research.html'&&!html.includes('id="september-archive"'))html=html.replace('<!-- SEPTEMBER_RESEARCH_START -->','<details class="lib-disclosure" id="september-archive"><summary>Cohort archive: September 2026 5-model deep-dive &amp; methodology</summary><!-- SEPTEMBER_RESEARCH_START -->').replace('<!-- MAY 2026 ARCHIVE -->','</details><!-- MAY 2026 ARCHIVE -->');
  if(file==='research.html'&&!html.includes('id="may-archive"'))html=html.replace('<!-- MAY 2026 ARCHIVE -->','<details class="lib-disclosure" id="may-archive"><summary>May 2026 archive: earlier models and methods</summary><!-- MAY 2026 ARCHIVE -->').replace('<!-- ARTICLES -->','</details><!-- ARTICLES -->');
  if(!html.includes('data-lab="') && /^(guides|research|models)\//.test(file) && file!=='guides/index.html' && file!=='models/index.html' && !html.includes('class="article-toc"')){
    const ids=new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1])), headings=[];
    html=html.replace(/<h2([^>]*)>([\s\S]*?)<\/h2>/g,(m,attrs,text)=>{
      let id=/\bid="([^"]+)"/.exec(attrs)?.[1];if(!id){let base=slug(text)||'section';id=base;for(let n=2;ids.has(id);n++)id=base+'-'+n;ids.add(id);attrs+=' id="'+id+'"';}headings.push({id,text:plain(text)});return '<h2'+attrs+'>'+text+'</h2>';
    });
    const mainBody=/<main\b[^>]*>([\s\S]*?)<\/main>/.exec(html)?.[1]||'';
    const mainWords=plain(mainBody.replace(/<svg[\s\S]*?<\/svg>/g,'')).split(/\s+/).filter(Boolean).length;
    if(headings.length>=4 && (mainWords>=700 || file.startsWith('models/') || file==='guides/claude-personality.html')){
      const openAttr=(file==='research.html'||!/^(guides|research|models)\//.test(file))?'':' open';
      const toc='<details class="article-toc"'+openAttr+'><summary>On this page</summary><nav aria-label="On this page"><ol>'+headings.map(h=>'<li><a href="#'+h.id+'">'+esc(h.text)+'</a></li>').join('')+'</ol></nav></details>';
      const opening = html.includes('<!--action-end-->') ? /(<!--action-end-->)/ : /(<main[^>]*>[\s\S]*?<\/section>)/;
      html=html.replace(opening,(_,before)=>before+'\n'+toc); // a function, so that "$100" in a heading stays "$100"
      if(/^(guides|research|models)\//.test(file) && file!=='models/index.html' && !html.includes('class="press-spread"')){
        html=html.replace(/(<details class="article-toc"[\s\S]*?<\/details>)\s*([\s\S]*?)(<\/main>)/,(_,tocBlock,rest,closeMain)=>'<div class="press-spread">\n'+tocBlock+'\n<div class="press-body">\n'+rest+'</div>\n</div>\n'+closeMain);
      }
    }
  }
  if(html.includes('</head>')&&!html.includes('href="https://agent-tune.com/feed.xml"')){
    html=html.replace('</head>','  <link rel="alternate" type="application/atom+xml" title="AgentTune Research &amp; Guides (Atom)" href="https://agent-tune.com/feed.xml" />\n  <link rel="alternate" type="application/feed+json" title="AgentTune Research &amp; Guides (JSON Feed)" href="https://agent-tune.com/feed.json" />\n</head>');
  }
  if(!html.includes('href="/about"')) html=html.replace(/<a href="\/privacy">/g,'<a href="/about">About</a> · <a href="/methods">Methods</a> · <a href="/agents">For Agents</a> · <a href="/privacy">');
  else if(!html.includes('href="/methods"')&&html.includes('<span class="footer-legal">')) html=html.replace(/(<span class="footer-legal">[\s\S]*?)<a href="\/privacy">/,'$1<a href="/methods">Methods</a> · <a href="/agents">For Agents</a> · <a href="/privacy">');
  html=html.replace(/<a\b([^>]*\bhref="([^"]+)"[^>]*)>/gi,(tag,attrs,href)=>{
    const clean=href.replace(/^https?:\/\/agent-tune\.com/i,'').split('#')[0].split('?')[0];
    const isRawAsset=/\.(?:md|json|csv|zip)$/i.test(clean)||/^\/(?:llms(?:-full)?\.txt|SKILL\.md|tunings\/|output-styles\/|resources\/|research\/data\/)/i.test(clean);
    if(!isRawAsset)return tag;
    if(/\brel="/i.test(attrs)){
      if(/\bnofollow\b/i.test(attrs))return tag;
      return '<a'+attrs.replace(/\brel="([^"]*)"/i,(_,v)=>`rel="${v?v+' ':''}nofollow"`)+'>';
    }
    return '<a'+attrs+' rel="nofollow">';
  });
  if(!html.includes('src="/site-ui.js"')) html=html.replace('</body>','<script defer src="/site-ui.js"></script>\n</body>');
  html=require('./lab-links')(html,file);
  html=linkFindings(linkStats(html,file),file);
  html=require('./navigation').applyFooter(html);
  const area=areaSheet(html,file);
  if(area&&html.includes('</head>')&&!html.includes(`href="/resources/css/${area}.css"`)) html=html.replace('</head>',`<link rel="stylesheet" href="/resources/css/${area}.css">\n</head>`);
  // Pages with an AI views chart (tools/stats/views-charts.js) also need its styles and its switch.
  if(html.includes(' data-vw ')&&!html.includes('href="/resources/css/views.css"')) html=html.replace('</head>','<link rel="stylesheet" href="/resources/css/views.css">\n<script defer src="/resources/tools/views.js"></script>\n</head>');
  return html;
}
function toolDefaultOutput(html){
 const m=/<script>\s*([\s\S]*?function md\(\)[\s\S]*?)<\/script>/.exec(html);
 if(!m)return '';
 const defaults={};
 for(const sel of html.matchAll(/<select\b[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/select>/gi))defaults[sel[1]]=(/<option\b[^>]*value="([^"]*)"/i.exec(sel[2])||[])[1]||'';
 const els={};
 const el=id=>els[id]||(els[id]={id,value:defaults[id]||'',checked:false,textContent:'',style:{},addEventListener(){},appendChild(){},remove(){},click(){}});
 const ctx={document:{getElementById:el,querySelectorAll:()=>[],querySelector:()=>el('_q'),createElement:()=>el('_c'),body:el('_b')},navigator:{clipboard:{writeText:async()=>{}}},URL:{createObjectURL:()=>'',revokeObjectURL(){}},Blob:class{},setTimeout:()=>0,window:{}};
 try{require('node:vm').runInNewContext(m[1],ctx,{timeout:500});}catch{return '';}
 return String((els.out&&els.out.textContent)||'').trim();
}
function fieldLine(label,value){
 const name=plain(label).replace(/\s+/g,' ').trim();
 if(!name)return '';
 const example=plain(value||'').replace(/\s+/g,' ').trim();
 return '\n\n- **'+name+'** (your text)'+(example?': example "'+example+'"':'')+'\n\n';
}
function selectLine(label,opts){
 const names=[...opts.matchAll(/<option\b[^>]*>([\s\S]*?)<\/option>/gi)].map(o=>plain(o[1]).replace(/\s+/g,' ').trim()).filter(Boolean);
 if(!names.length)return '';
 return '\n\n- **'+plain(label).replace(/\s+/g,' ').trim()+'** (choose one): '+names.join(' | ')+' (default: '+names[0]+')\n\n';
}
const TOOL_MCP={
 'instruction-checker':'`check_instructions` runs the same lint on pasted text.',
 'instruction-converter':'`convert_instructions` formats or merges rules for a destination.',
 'custom-instructions-generator':'`build_preferences` compiles the same preference rules to Markdown (all fields optional, defaults applied), then `convert_instructions` formats them for an app.',
 'communication-preferences-builder':'`build_preferences` compiles the same preference rules to Markdown (all fields optional, defaults applied).',
 'claude-md-generator':'No MCP tool builds this project starter. `build_preferences` writes personal reply preferences, not project test, diff or dependency rules. For a role-specific file use `get_role {slug, format:"claude-md"}`.'
};
function markdown(html,url){
 let text=/<main\b[^>]*>([\s\S]*?)<\/main>/.exec(html)?.[1]||'';
 const blocks=[],inlineBlocks=[];
 const stash=s=>{const i=blocks.push(s)-1;return `\n\n@@BLOCK_${i}@@\n\n`;};
 if (text.includes('id="compare-replies"')) text = require('./pushback-explorer').twin(text, stash);
 const stashInline=s=>{const i=inlineBlocks.push(s)-1;return `@@INL_${i}@@`;};
 const renderCell=cell=>{
  const cellInlines=[];
  const stashCell=s=>{const i=cellInlines.push(s)-1;return `@@CELL_${i}@@`;};
  const cleaned=cell
   .replace(/<br\s*\/?>/gi,' ')
   .replace(/<span\b[^>]*class="[^"]*\btrait-popover\b[^"]*"[^>]*>[\s\S]*?<\/span>/gi,'')
   .replace(/\s*\u24d8(?=\s*<\/button>)/g,'')
   .replace(/<code[^>]*>([\s\S]*?)<\/code>/gi,(_,t)=>stashCell('`'+plain(t)+'`'))
   .replace(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi,(_,href,t)=>stashCell('['+plain(t)+']('+new URL(decodeEntities(href),url).href+')'))
   .replace(/<\/?think>/gi,m=>stashCell('`'+m.toLowerCase()+'`'))
   .replace(/<[^>]*>/g,'');
  let out=decodeEntities(cleaned);
  for(let pass=0;pass<6&&/@@CELL_\d+@@/.test(out);pass++){
   out=out.replace(/@@CELL_(\d+)@@/g,(_,i)=>cellInlines[+i]??'');
  }
  return out
   .replace(/\u24d8/g,'')
   .replace(/\s+/g,' ')
   .replace(/\|/g,'\\|')
   .trim();
 };
 if(html.includes('data-lab="')){
   text=text.replace(/<blockquote\b[^>]*>([\s\S]*?)<\/blockquote>/g,(_,inner)=>
     '\n\n> '+inner.trim().replace(/<br\s*\/?>|\n/g,'\n> ')+'\n\n');
 }
 // Client-only widgets have a separate prose summary for non-interactive readers.
 text=text.replace(/<!--widget-begin-->[\s\S]*?<!--widget-end-->/g,'')
  .replace(/<section class="models-compare-tray"[\s\S]*?<\/section>/g,'');
 if (url === 'https://agent-tune.com/tools/custom-instructions-generator') {
   // The eight prompts come from the page's own list, so the twin cannot drift from the tool.
   const prompts=[...text.matchAll(/<h3>([^<]+)<\/h3>\s*<div class="guide-snippet"[^>]*\bid="prompt-[a-z]+"[^>]*>([\s\S]*?)<\/div>/g)];
   text='<h1>ChatGPT personality prompt generator</h1><p>Free. Works for ChatGPT, Claude, Grok, Gemini and Meta Muse too. Pick a personality, copy the finished prompt and paste it into your app. ChatGPT custom instructions hold 1,500 characters on Free and Go, and 5,000 on Plus, Pro, Business, Enterprise and Education.</p>'+
   '<h2>ChatGPT personality prompts to copy</h2><p>Where to paste in ChatGPT, on the web or desktop: Settings → Personalization → Custom instructions → ChatGPT, then Save. On a phone: Settings → Customize ChatGPT, turn on Enable customization and paste into Custom Instructions (<a href="https://help.openai.com/en/articles/8096356-chatgpt-custom-instructions">OpenAI’s steps</a>).</p>'+
   prompts.map(([,name,body])=>'<h3>'+name+'</h3>'+stash('\x60\x60\x60markdown\n'+plainCode(body)+'\n\x60\x60\x60')).join('')+
   '<h2>What else the generator does</h2><p>Choose ChatGPT, Claude, Meta Muse, Gemini, Grok or another Markdown destination. Add your role or context and things to avoid. You can also start from a second opinion, a task planner or a blank draft. More options adds roles, behavior switches, personality templates and app formats.</p>'+
   '<h2>Test and undo</h2><p>Back up existing text. Add only the rules you want. Ask the same question in a new chat and check the opening sentence. Remove your changes or restore your backup to undo.</p>'+
   (/<section class="guide-prose" id="where-to-paste"[^>]*>[\s\S]*?<\/section>/.exec(text)?.[0]||'')+
   '<p>Web drafts are local and expire seven days after a saved edit. Imported rules stay in this tab. Sharing a prompt with an external assistant sends it to that service. Copies do not update your app automatically.</p>'+
   '<p><a href="/guides/ai-custom-instructions-character-limits">Measure length</a> · <a href="/tools/instruction-test-bench">Compare archived replies</a> · <a href="/research/does-personality-tuning-change-ai-answers">Evidence and limitations</a></p>';
 }
 if (url === 'https://agent-tune.com/') {
   text=text.replace(/<div class="reply-tabs"[\s\S]*?<\/div>/g,'')
    .replace(/<button\b[^>]*>[\s\S]*?<\/button>/g,'')
    .replace(/<textarea\b[^>]*>([\s\S]*?)<\/textarea>/g,(_,t)=>stash('\x60\x60\x60markdown\n'+plainCode(t)+'\n\x60\x60\x60'))
    .replace(/<a[^>]*data-use[^>]*>[\s\S]*?<\/a>/g, '');
 }
 text=text.replace(/<label\b[^>]*>((?:(?!<label\b)[\s\S])*?)<\/label>\s*<input\b(?=[^>]*\btype="(?:text|search|url|number)")(?=(?:[^>]*?\bvalue="([^"]*)")?)[^>]*>/gi,(_,l,v)=>fieldLine(l,v))
  .replace(/<label\b[^>]*>((?:(?!<label\b)[\s\S])*?)<\/label>\s*<textarea\b[^>]*>([\s\S]*?)<\/textarea>/gi,(_,l,v)=>fieldLine(l,v))
  .replace(/<label\b[^>]*>((?:(?!<label\b)[\s\S])*?)<\/label>\s*<select\b[^>]*>([\s\S]*?)<\/select>/gi,(_,l,opts)=>selectLine(l,opts))
  .replace(/<select\b[^>]*>([\s\S]*?)<\/select>/gi,(_,opts)=>selectLine('Options',opts))
  .replace(/<pre\b[^>]*class="[^"]*\btool-out\b[^"]*"[^>]*>\s*<\/pre>/gi,()=>{const out=toolDefaultOutput(html);return out?stash('**Default output** (first option of each setting; the page rewrites it as you choose):\n\n'+'\x60\x60\x60markdown\n'+out+'\n\x60\x60\x60'):'';});
text=text.replace(/<svg\b[^>]*\bdata-phone="1"[^>]*>[\s\S]*?<\/svg>/g,'') // the phone drawing repeats the wide one
  .replace(/<p class="vw-swipe">[\s\S]*?<\/p>\s*/g,'') // a hint for phones
  .replace(/<figure class="research-figure vw-figure"[^>]*><p class="vw-title">([\s\S]*?)<\/p>\s*<figcaption>([\s\S]*?)<\/figcaption><\/figure>/g,(_,t,c)=>stash('> **Chart: '+plain(t).replace(/[.:]$/,'')+'.** '+plain(c))) // its numbers follow as a table
  .replace(/<svg\b[^>]*class="[^"]*\bresearch-chart\b[^"]*"[^>]*>[\s\S]*?<title[^>]*>([\s\S]*?)<\/title>\s*<desc[^>]*>([\s\S]*?)<\/desc>[\s\S]*?<\/svg>/g,(_,t,d)=>stash('> **Chart — '+plain(t)+':** '+plain(d)))
  .replace(/<(script|style|svg|noscript|template)\b[^>]*>[\s\S]*?<\/\1>/gi,'')
  .replace(/<form\b[^>]*data-(?:resource|research|models)-filter[\s\S]*?<\/form>/gi,'')
  .replace(/<div\b[^>]*data-models-compare[\s\S]*?<\/div>/gi,'')
  .replace(/<details class="article-toc"[\s\S]*?<\/details>/g,'')
  .replace(/<div class="cite-actions"[\s\S]*?<\/div>/g,'')
  .replace(/<span\b[^>]*class="[^"]*\bout-next-note\b[^"]*"[^>]*>[\s\S]*?<\/span>/gi,'') // hidden on the page until the text is too long to carry
  .replace(/<aside class="model-compatibility"[\s\S]*?<\/aside>/g,'')
  .replace(/<span\b[^>]*class="[^"]*\btrait-popover\b[^"]*"[^>]*>[\s\S]*?<\/span>/gi,'')
  .replace(/<span\b[^>]*class="[^"]*\bguide-readtime\b[^"]*"[^>]*>[\s\S]*?<\/span>/gi,'')
  .replace(/<div\b[^>]*class="[^"]*\bmodel-glance-foot\b[^"]*"[^>]*>[\s\S]*?<\/div>/gi,'')
  .replace(/<a\b[^>]*class="[^"]*\bglance-fine-link\b[^"]*"[^>]*>[\s\S]*?<\/a>/gi,'')
  .replace(/\s*\u24d8(?=\s*<\/button>)/g,'')
  .replace(/<span class="guide-related-kicker">([\s\S]*?)<\/span>/g,'$1: ')
  .replace(/<div class="guide-related">([\s\S]*?)<\/div>/g,(_,inner)=>'\n\n'+[...inner.matchAll(/<a\b[\s\S]*?<\/a>/g)].map(m=>'- '+m[0]).join('\n')+'\n\n')
  .replace(/<div\b[^>]*class="[^"]*\bguide-snippet\b[^"]*"[^>]*>([\s\S]*?)<\/div>/g,(_,t)=>stash('```markdown\n'+plainCode(t)+'\n```'))
  .replace(/<pre[^>]*>([\s\S]*?)<\/pre>/g,(_,t)=>{
    const body=plainCode(t);
    const fence='`'.repeat(Math.max(3,...(body.match(/`+/g)||[]).map(run=>run.length+1)));
    return stash(fence+'\n'+body+'\n'+fence);
  })
  .replace(/<table\b[^>]*>([\s\S]*?)<\/table>/g,(_,tableHtml)=>{
    const capMatch=/<caption\b[^>]*>([\s\S]*?)<\/caption>/.exec(tableHtml);
    const caption=capMatch?`*${plain(capMatch[1])}*\n\n`:'';
    const rows=[...tableHtml.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/g)].map(([,tr])=>
      [...tr.matchAll(/<(?:th|td)\b[^>]*>([\s\S]*?)<\/(?:th|td)>/g)].map(([,cell])=>renderCell(cell))
    ).filter(r=>r.length>0);
    if(!rows.length)return '';
    const cols=Math.max(...rows.map(r=>r.length));
    const pad=r=>'| '+Array.from({length:cols},(_,i)=>r[i]??'').join(' | ')+' |';
    const sep='| '+Array.from({length:cols},()=>'---').join(' | ')+' |';
    return stash(caption+[pad(rows[0]),sep,...rows.slice(1).map(pad)].join('\n'));
  })
  .replace(/<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/g,(_,n,t)=>'\n\n'+'#'.repeat(+n)+' '+plain(t.replace(/<\/span>\s*(?=<)/gi,'</span> ')).replace(/\s+/g,' ')+'\n\n')
  .replace(/<summary[^>]*>([\s\S]*?)<\/summary>/g,(_,t)=>'\n\n### '+plain(t).replace(/\s*[—–-]\s*(?:expand|click) to (?:copy|expand)(?=\)|$)/i,'')+'\n\n')
  .replace(/<code[^>]*>([\s\S]*?)<\/code>/g,(_,t)=>stashInline('`'+plain(t)+'`'))
  .replace(/<\/?think>/gi,m=>stashInline('`'+m.toLowerCase()+'`'))
  .replace(/<strong[^>]*>([\s\S]*?)<\/strong>/g,(_,t)=>'**'+plain(t)+'**')
  .replace(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g,(_,href,t)=>{
    const separated=t.replace(/<\/(?:span|div|strong|em|h[2-6]|p)>\s*(?=<(?:span|div|strong|em|h[2-6]|p)\b)/gi,' · ');
    const label=plain(separated).replace(/\s*(?:·\s*)+/g,' · ').replace(/^·\s*|\s*·$/g,'').replace(/\s+/g,' ').trim();
    return '['+label+']('+new URL(decodeEntities(href),url).href+')';
  })
  .replace(/<\/span>\s*(?=<span\b)/gi,'</span> · ')
  .replace(/<ol\b([^>]*)>([\s\S]*?)<\/ol>/gi,(_,attrs,inner)=>{let n=Number((/\bstart="(\d+)"/.exec(attrs)||[])[1]||1)-1;return '\n'+inner.replace(/<li\b[^>]*>/gi,()=>'\n'+(++n)+'. ')+'\n\n';})
  .replace(/<li[^>]*>/g,'\n- ')
  .replace(/<\/(?:p|section|div|ul|ol|summary|figure|figcaption|header|aside|article|details|nav|button|label)>/g,'\n\n')
  .replace(/<br\s*\/?>/g,'\n')
  .replace(/<[^>]*>/g,'');
 text=decodeEntities(text);
 for(let pass=0;pass<6&&/@@INL_\d+@@/.test(text);pass++){
  text=text.replace(/@@INL_(\d+)@@/g,(_,i)=>inlineBlocks[+i]??'');
 }
 text=text
  .replace(/\u24d8/g,'')
  .replace(/ ·\s+· /g,' · ')
  .replace(/^[ \t]+/gm,'')
  .replace(/[ \t]+\n/g,'\n')
  .replace(/\n{3,}/g,'\n\n')
  .replace(/@@BLOCK_(\d+)@@/g,(_,i)=>blocks[+i])
  .replace(/\n{3,}/g,'\n\n').trim();
 const isToolPage=!html.includes('data-lab="')&&/\/tools\/[^/]+$/.test(url);
 const toolId=isToolPage?url.split('/').pop():'';
 const agentNote=isToolPage?'> MCP: '+(TOOL_MCP[toolId]||'No MCP tool does this job; call `get_free_tools` for the local JavaScript API, or import `https://agent-tune.com/resources/tools/core.js`.')+' Server: https://agent-tune.com/mcp\n':'';
 let yamlSuffix='';
 const researchMatch=/\/research\/([^/]+)$/.exec(url);
 if(researchMatch&&!text.includes('study_id:')){
   try{
     const specFile=path.join(ROOT_DIR,'research','src',researchMatch[1]+'.json');
     if(fs.existsSync(specFile)){
       const spec=JSON.parse(fs.readFileSync(specFile,'utf8'));
       if(spec.agentYaml)yamlSuffix=`\n\n## Agent Decision Contract (YAML)\n\n\`\`\`yaml\n${String(spec.agentYaml).trim()}\n\`\`\``;
     }
   }catch{}
 }
 // Head: # Title, then the answer, data and cite lines; the generic format boilerplate is gone.
 const lines=text.split('\n');
 const h1=lines.findIndex(l=>/^# \S/.test(l));
 let title='',pre=[],rest=lines;
 if(h1>=0){title=lines[h1].replace(/^#\s+/,'');pre=lines.slice(0,h1).filter(l=>l.trim());rest=lines.slice(h1+1);}
 let answer='',data='',cite='',note='';
 const labelRe=/^\*\*(?:Summary|In short|The short version|Quick answer|Quick summary|Verdict|Answer|TL;DR)\s*:?\*\*:?\s*(.+)$/i;
 const dcIdx=rest.findIndex((l,i)=>i<90&&/^Data and citation\b/.test(l));
 if(dcIdx>=0){
   const line=rest[dcIdx];
   const links=[...line.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)];
   data=links.filter(m=>/\/research\/data\/|\.(?:json|csv)(?:$|[?#])/i.test(m[2])).map(m=>m[0]).join(' · ');
   const c=links.find(m=>/#cite$/.test(m[2])||/^cite$/i.test(m[1]));cite=c?c[2]:'';
   note=(/\bNote:\s*(.+)$/.exec(line)||[])[1]||'';
   rest=rest.filter((_,i)=>i!==dcIdx);
 }
 let ai=rest.findIndex((l,i)=>i<40&&labelRe.test(l));
 if(ai>=0){answer=labelRe.exec(rest[ai])[1].trim();rest=rest.filter((_,i)=>i!==ai);}
 else{
   const pi=rest.findIndex((l,i)=>i<12&&l.trim()&&!/^(?:[#>|\-*`\[]|By \[|Data and citation|\d+\.)/.test(l.trim()));
   if(pi>=0){const t=rest[pi].trim();if(t.length<=360){answer=t;rest=rest.filter((_,i)=>i!==pi);}else answer=t.slice(0,t.lastIndexOf(' ',320)).replace(/[\s,;:.]+$/,'')+'…';}
 }
 const head=['# '+(title||url.replace(/^https?:\/\/[^/]+/,'')||'AgentTune'),''];
 if(answer)head.push('> Answer: '+answer);
 if(data)head.push('> Data: '+data);
 if(cite)head.push('> Cite: '+cite);
 if(note)head.push('> Note: '+note);
 if(agentNote)head.push(agentNote.trim());
 const body=rest.join('\n').replace(/\n{3,}/g,'\n\n').trim();
 return head.join('\n')+'\n\nSource: '+url+'\n'+(pre.length?pre.join('\n')+'\n':'')+'\n'+body+yamlSuffix+'\n';
}
module.exports={enhance,markdown,plain,decodeEntities,areaSheet};
