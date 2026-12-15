'use strict';
const labs=require('./lab-registry');
// Keep activities out of the study and quiz counts, and off unrelated pages.
const hubs={
 'index.html':['Try it on a real task','<section class="home-band" aria-labelledby="hp2-tests-h2">'],
 'research.html':['Run your own comparison','<section class="hub-articles"'],
 'guides/index.html':['Test a setting','<h2 class="h-sub guides-section-label">Common tasks'],
 'tests/index.html':['Test an assistant','<section style="margin-top: 36px;" aria-labelledby="atlas-compare-heading">'],
 'tools/index.html':['Check a draft or compare files','<section class="tools-prose">']
};
module.exports=function linkLabs(html,file){
 if(html.includes('id="try-labs"'))return html;
 const hub=hubs[file];
 const entries=labs.filter(e=>file==='index.html'?[1,2,7].includes(e.number):
    hub?file.startsWith(e.section):e.parents.includes(file.replace(/\.html$/,'')));
 if(!entries.length)return html;
 const links=entries.map(e=>`<li><a href="/${e.key}"><strong>${e.label}</strong> <span>${e.summary}</span></a></li>`).join('\n');
 const section=`<section class="lab-links${hub?' lab-hub':''}" aria-labelledby="try-labs">
  <h2 id="try-labs">${hub?hub[0]:'Try it yourself'}</h2>
  <ul>${links}</ul>
</section>\n`;
 const anchor=hub?hub[1]:'</main>';
 if(!html.includes(anchor))throw Error('Missing activity placement in '+file);
 return html.replace('</head>','<link rel="stylesheet" href="/resources/labs/links.css">\n</head>').replace(anchor,()=>section+anchor);
};
