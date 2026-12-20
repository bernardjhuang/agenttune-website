'use strict';
const fs=require('node:fs');
const path=require('node:path');
const {navigation}=require('./navigation');
const {plain,markdown}=require('./enhance-pages');
const registry=require('./lab-registry');
const ROOT=path.join(__dirname,'..');
const base='https://agent-tune.com';
const esc=text=>String(text).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const sectionLinks={research:['Research','/research'],guides:['Guides','/guides/'],tools:['Tools','/tools/'],tests:['Tests','/tests/']};
const DEFAULT_DATE='2026-12-15';
const shortDate=d=>new Date(d+'T12:00:00Z').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'});
function render(entry,spec) {
 const {slug,section,key}=entry;
 if(spec.route!=='/'+key||!spec.widget||!spec.body||!spec.sources.length||!spec.related.length)throw Error('Incomplete activity '+slug);
 const url=base+spec.route;
 const date=spec.date||DEFAULT_DATE;
 const title=plain(spec.h1);
 const [label,href]=sectionLinks[section];
 const image=base+'/og/'+key+'.png';
 const org={'@type':'Organization',name:'AgentTune',url:base+'/'};
 const graph=[{'@type':'WebPage',name:title,url,description:spec.description,inLanguage:'en',datePublished:date,dateModified:date,
   author:org,publisher:org,image,citation:spec.sources.map(s=>new URL(s.href,url).href)},
   {'@type':'BreadcrumbList',itemListElement:[['Home','/'],[label,href],[title,spec.route]].map(([name,route],i)=>({'@type':'ListItem',position:i+1,name,item:base+route}))}];
 const links=rows=>rows.map(s=>`<li><a href="${esc(s.href)}">${esc(s.label)}</a></li>`).join('\n');
 const css='resources/labs/'+slug+'.css';
 const script='resources/labs/'+slug+'.js';
 const signal=Array.from({length:17},(_,i)=>{
   const h=Math.round(4+Math.sin((i+1)*Math.PI/18)*(10+9*Math.sin((i+entry.number)*1.6)));
   return `M${2+i*4} ${12-h/2}v${h}`;
 }).join('');
 return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(spec.title)}</title>
  <meta name="description" content="${esc(spec.description)}">
  <link rel="canonical" href="${url}">
  <link rel="alternate" type="text/markdown" title="Read in Markdown" href="${url}.md">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="AgentTune">
  <meta property="og:title" content="${esc(spec.title)}">
  <meta property="og:description" content="${esc(spec.description)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${image}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${esc(title)} — AgentTune">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(spec.title)}">
  <meta name="twitter:description" content="${esc(spec.description)}">
  <meta name="twitter:image" content="${image}">
  <script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph}).replace(/</g,'\\u003c')}</script>
  <link rel="stylesheet" href="/styles.css">
  <link rel="stylesheet" href="/resources/labs/base.css">
  ${fs.existsSync(path.join(ROOT,css))?`<link rel="stylesheet" href="/${css}">`:''}
  <script defer src="/consent.js"></script>
  <script defer src="/${script}"></script>
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <div class="page">
    ${navigation(spec.route)}
    <main id="main" class="lab-page" data-lab="${slug}" tabindex="-1">
      <header class="lab-lead">
        <div>
          <div class="lab-eyebrow"><a href="${href}">${label}</a><span aria-hidden="true"> / </span>${esc(spec.eyebrow)}</div>
          <h1>${spec.h1}</h1>
        </div>
        <div class="lab-deck">
          <p>${esc(spec.intro)}</p>
          <div class="lab-meta"><svg aria-hidden="true" width="54" height="22" viewBox="0 0 68 24"><path d="${signal}" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg><span>${esc(spec.status)}</span></div>
        </div>
      </header>
      <!--widget-begin-->
      <section class="lab-panel" id="workbench" aria-labelledby="workbench-title">
        <h2 id="workbench-title">${esc(spec.panelTitle)}</h2>
        <noscript><p>Enable JavaScript for interactive controls, or <a href="#explanation">read the examples and method</a>.</p></noscript>
        ${spec.widget}
      </section>
      <!--widget-end-->
      <div id="lab-consent"></div>
      <div class="lab-reading" id="explanation">
        <article class="lab-copy">
          ${spec.body.replace(/<h2>(.*?)<\/h2>/g,(_,heading)=>{
            const id=plain(heading).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
            return `<h2 id="section-${id}">${heading}</h2>`;
          })}
        </article>
        <aside class="lab-aside" aria-label="References and related pages">
          <section>
            <h2>Sources</h2>
            <ul>${links(spec.sources)}</ul>
          </section>
          <section>
            <h2>Try next</h2>
            <ul>${links(spec.related)}</ul>
          </section>
          <p>By <a href="/about">AgentTune</a> · <time datetime="${date}">${shortDate(date)}</time></p>
          <p><a href="${spec.route}.md">Read in Markdown</a></p>
        </aside>
      </div>
    </main>
    <footer class="hp2-footer">
      <span>AgentTune · Independent AI research and open templates</span>
      <div><a href="/about">About</a><a href="/methods">Methods</a><a href="/agents">For agents</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a></div>
    </footer>
  </div>
</body>
</html>
`.replace(/[ \t]+\n/g,'\n');
}
function build(entries=registry){
 for(const e of entries){
   const s=require('./labs/'+e.slug);
   const html=render(e,s);
   fs.writeFileSync(path.join(ROOT,e.key+'.html'),html);
   fs.writeFileSync(path.join(ROOT,e.key+'.md'),markdown(html,base+s.route));
 }
 console.log('Rendered '+entries.length+' interactive pages and their Markdown.');
}
module.exports={render,build};
if(require.main===module){
 const only=process.argv.slice(2);
 if(only.some(n=>!registry.some(e=>n===e.slug)))throw Error('Unknown lab slug');
 build(only.length?registry.filter(e=>only.includes(e.slug)):registry);
}
