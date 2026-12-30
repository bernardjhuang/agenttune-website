#!/usr/bin/env node
'use strict';
const {enhance,markdown}=require('./enhance-pages');
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const ROOT=path.resolve(__dirname,'..');
const {applyNavigation}=require('./navigation');
const {specs}=require('./build-tools');
const toolPages=new Set(['tools/index.html',...specs.map(s=>'tools/'+s.slug+'.html')]);
const directories=new Set(['.well-known','about','guides','library','models','tests','tunings','output-styles','subagents','research','stats','og','resources']);
const publicRoot=new Set(['index.html','research.html','about.html','methods.html','agents.html','privacy.html','terms.html','404.html','styles.css','data.js','consent.js','integrations.js', 'guide-prompts.js','platforms.js','site-ui.js','quiz-utils.js','compact-tunings.js','llms.txt','llms-full.txt','SKILL.md','feed.xml','feed.json','robots.txt','sitemap.xml','_headers','_redirects','_routes.json','favicon.ico','favicon.svg','apple-touch-icon.png','3b91249899d7c5b030ddef6498ca2e78.txt']);
const approved=new Set(require('../public-assets.json').files);
function isPublic(relative) { return approved.has(relative); }
// Shared assets are cached for hours at the edge and in browsers. Every published HTML file
// references them with a content hash so a new deploy is never served with a stale stylesheet.
const labAssets=[...approved].filter(p=>p.startsWith('resources/labs/')&&/\.(js|css)$/.test(p));
const AREA_CSS=['research','models','guides','quizzes','tools','library','home','stats','views'].map(a=>'resources/css/'+a+'.css');
const ASSETS=[...labAssets,...AREA_CSS,'resources/tools/model-findings.js','resources/tools/stats.js','resources/tools/views.js','resources/tools/blind-comparison.js','resources/tools/blind-comparison.css','resources/tools/task-library.js','resources/tools/task-library.css','resources/tools/library-install.js','resources/tools/library-filter.js','resources/tools/length-check.js','resources/tools/discovery.css','tools/guide-polish.css','tools/generator-polish.css','favicon.svg','favicon.ico','apple-touch-icon.png','resources/fonts/fonts.css','resources/scoring/score.js','resources/scoring/ai-model-match.js','resources/scoring/new-quiz-scorers.js','resources/tools/new-quizzes-ui.js','resources/tools/ai-views-quiz.js','resources/tools/ai-views-quiz.css','styles.css','data.js','integrations.js','compact-tunings.js','quiz-utils.js','consent.js','guide-prompts.js','platforms.js','site-ui.js','resources/tools/core.js','resources/tools/app.js','resources/tools/tools.css','resources/tools/navigation.js','resources/tools/navigation.css','resources/enneagram/score.js','resources/tools/friction-matcher.js','resources/tools/ai-voice-picker.js','resources/tools/openclaw-bundle-builder.js','resources/tools/notebooklm-prompt-builder.js','resources/tools/coding-rules-builder.js','resources/tools/personality-slider-tuner.js','resources/tools/ocean-score-interpreter.js','resources/tools/template-gallery.js','resources/tools/muse-bundle-builder.js','resources/tools/openrouter-model-matcher.js','resources/tools/alignment-archetype-quiz.js','resources/tools/character-combo-mixer.js'];
const CSS_FILES=[...labAssets.filter(p=>p.endsWith('.css')),...AREA_CSS,'resources/tools/ai-views-quiz.css','resources/tools/blind-comparison.css','resources/tools/task-library.css','resources/tools/discovery.css','tools/guide-polish.css','tools/generator-polish.css','styles.css','resources/fonts/fonts.css','resources/tools/tools.css','resources/tools/navigation.css'];
function minifyCss(css) {
  const strings=[];
  const pass1=String(css).replace(/\/\*[\s\S]*?\*\/|(["'])(?:\\[\s\S]|(?!\1)[^\\])*\1/g,(m,q)=>q?`__CSS_STR_${strings.push(m)-1}__`:' ');
  const stripped=pass1
    .replace(/\s+/g,' ')
    .replace(/\s*([{}>~;,])\s*/g,'$1')
    .replace(/:\s+/g,':')
    .replace(/;}/g,'}')
    .trim();
  return stripped.replace(/__CSS_STR_(\d+)__/g,(_,i)=>strings[+i]);
}
function versionAssets(html,hashes) {
  // Social crawlers fetch these long-lived URLs independently of the HTML.
  // Bind the URL to the published PNG while preserving unversioned links.
  html = html.replace(/(<meta\s+(?:property="og:image(?::secure_url)?"|name="twitter:image")\s+content="https:\/\/agent-tune\.com\/)(og\/[^"?#]+\.png)(?:\?v=[^"#]*)?"/gi,
    (match, prefix, file) => hashes[file] ? `${prefix}${file}?v=${hashes[file]}"` : match);
  return html.replace(/\b(href|src)="([^"?#]+)(?:\?v=[^"#]*)?"/g,(m,attr,url)=>{const file=url.replace(/^\//,'');return hashes[file]?`${attr}="${url}?v=${hashes[file]}"`:m;});
}
function build(out=path.join(ROOT,'dist')) {
  // Only this disposable directory may be removed by the build.
  if(path.resolve(out)!==path.join(ROOT,'dist'))throw Error('Unexpected build directory');
  fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
  let n=0;
  function walk(dir,rel='') {
    for(const entry of fs.readdirSync(dir,{withFileTypes:true})) {
      const name=rel?rel+'/'+entry.name:entry.name;
      if(entry.isSymbolicLink())continue;
      if(entry.isDirectory()) {
        if((!rel&&(directories.has(entry.name)||entry.name==='tools'))||(rel&&!entry.name.startsWith('.')&&entry.name!=='src'&&entry.name!=='.atlas-staging'))walk(path.join(dir,entry.name),name);
      } else if(isPublic(name)) {
        fs.mkdirSync(path.dirname(path.join(out,name)),{recursive:true});fs.copyFileSync(path.join(ROOT,name),path.join(out,name));n++;
      }
    }
  }
  walk(ROOT);
  for(const rel of CSS_FILES){const p=path.join(out,rel);if(fs.existsSync(p))fs.writeFileSync(p,minifyCss(fs.readFileSync(p,'utf8')));}
  const previews = [...approved].filter(file => file.startsWith('og/') && file.endsWith('.png'));
  const hashes=Object.fromEntries([...ASSETS, ...previews].filter(a=>fs.existsSync(path.join(out,a))).map(a=>[a,crypto.createHash('sha1').update(fs.readFileSync(path.join(out,a))).digest('hex').slice(0,10)]));
  let v=0;
  (function stamp(dir){for(const entry of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,entry.name);if(entry.isDirectory())stamp(p);else if(entry.name.endsWith('.html')){const html=fs.readFileSync(p,'utf8');const relative=path.relative(out,p).split(path.sep).join('/');const route='/'+relative.replace(/index\.html$/,'').replace(/\.html$/,'');const enhanced=enhance(applyNavigation(html,route),relative);const next=versionAssets(enhanced,hashes);if(enhanced.includes('data-lab="')||relative==='index.html'||relative==='research.html'||relative==='about.html'||relative==='methods.html'||relative==='agents.html'||relative==='about/bernard-huang.html'||relative==='library/roles/index.html'||/^(guides|research|models|tests|library)\/index\.html$/.test(relative)||/^(guides|research|tools)\/.+\.html$/.test(relative)){const canonical='https://agent-tune.com'+(relative==='index.html'?'/':relative.endsWith('/index.html')?'/'+relative.replace(/index\.html$/,''):'/'+relative.replace(/\.html$/,''));fs.writeFileSync(p.replace(/\.html$/,'.md'),markdown(enhanced,canonical));}if(next!==html){fs.writeFileSync(p,next);v++;}}}})(out);
  require('./publication-check.cjs')(out);
  console.log(`Published asset bundle: ${n} files in dist/ (source, checks, docs and package metadata excluded); asset URLs versioned in ${v} pages.`);
}
module.exports={isPublic,build,versionAssets,minifyCss,ASSETS};
if(require.main===module)build();
