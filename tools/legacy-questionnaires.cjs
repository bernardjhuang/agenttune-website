// Preserve the established quiz UI while generating every item and score from the pinned release.
const fs=require('node:fs'),path=require('node:path'),content=require('./content-bundle.cjs')();
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inline=v=>JSON.stringify(v).replace(/</g,'\\u003c');
const shell=require('./build-quizzes.js');
const compute={
 mbti:`function computeType(answers) {
      const result=scoreAnswers(answers);if(result.status!=='complete')return result;
      const axes=Object.fromEntries(['EI','SN','TF','JP'].map(axis=>[axis,Object.fromEntries([...axis].map(k=>[k,result.values[k]]))]));
      const unresolved=[];
      const pattern=Object.keys(axes).map(axis=>{const [a,b]=axis;if(axes[axis][a]!==axes[axis][b])return axes[axis][a]>axes[axis][b]?a:b;if(axis.includes(state.preferences[axis])&&state.preferences[axis]?.length===1)return state.preferences[axis];unresolved.push(axis);return 'X';}).join('');
      return {...result,axes,pattern,type:unresolved.length?null:pattern,unresolved,incomplete:[]};
    }`,
 enneagram:`function computeResult(answers) {
      const result=scoreAnswers(answers);if(result.status!=='complete')return result;
      const scores=result.values,dom=result.type?Number(result.type):null;
      const a=dom===1?9:dom-1,b=dom===9?1:dom+1;
      const wing=dom?(scores[a]>scores[b]?a:scores[b]>scores[a]?b:null):null;
      return {...result,dominant:dom,wing,scores,profile:dom?(wing?dom+'w'+wing:String(dom)):null};
    }`,
 disc:`function computeResult(answers) {
      const result=scoreAnswers(answers);if(result.status!=='complete')return result;
      const scores=result.values,sorted=Object.entries(scores).sort((a,b)=>b[1]-a[1]),dominant=result.type;
      const runners=sorted.filter(x=>x[0]!==dominant&&x[1]===sorted[1][1]);
      const secondary=runners.length===1?runners[0][0]:null;
      const isBlend=Boolean(dominant&&secondary&&scores[dominant]-scores[secondary]<=2);
      return {...result,dominant,secondary,isBlend,profile:isBlend?dominant+secondary:dominant,scores};
    }`,
 attachment:`function computeResult(answers) {
      const result=scoreAnswers(answers);if(result.status!=='complete')return result;
      const {anxiety,avoidance}=result.means;
      const style=anxiety<=4?(avoidance<=4?'secure':'avoidant'):(avoidance<=4?'anxious':'disorganized');
      return {...result,style,anxiety,avoidance};
    }`
};

// Shared result shell for the legacy questionnaires: lean intro, plain output well, one "Next step" block, result link.
function blockEnd(html,start){
 const re=/<(\/?)div\b[^>]*>/g;re.lastIndex=start;let depth=0,m;
 while((m=re.exec(html))){depth+=m[1]?-1:1;if(depth===0)return re.lastIndex;}
 throw Error('Unbalanced block');
}
function takeBlock(html,marker){
 const a=html.indexOf(marker);if(a<0)throw Error('Missing '+marker);
 const b=blockEnd(html,a);return {before:html.slice(0,a),block:html.slice(a,b),after:html.slice(b)};
}
const SHARE={
 mbti:{key:`()=>{const r=computeType(state.answers);return r&&r.type||null;}`,
  extra:`{get:()=>Object.keys(state.preferences).map(k=>k+state.preferences[k]).join(''),set:t=>{const p={};for(let i=0;i+3<=t.length;i+=3){const axis=t.slice(i,i+2),letter=t[i+2];if(['EI','SN','TF','JP'].includes(axis)&&axis.includes(letter))p[axis]=letter;}state.preferences=p;}}`},
 enneagram:{key:`()=>{const r=computeResult(state.answers);return r&&r.dominant?String(r.dominant):null;}`},
 disc:{key:`()=>{const r=computeResult(state.answers);const v=Object.values(r.scores||{}),mx=Math.max(...v);return v.filter(x=>x===mx).length===1?r.dominant:null;}`},
 attachment:{key:`()=>{const r=computeResult(state.answers);return r&&r.style||null;}`}
};
function leanLegacy(html,route){
 // 1. Before Start: lede and Start button first; instrument table, tips and the diagram go below.
 let m=takeBlock(html,'<div class="quiz-intro-meta">');html=m.before+m.after;const meta=m.block;
 const hintAt=html.indexOf('<p class="quiz-intro-hint">');if(hintAt<0)throw Error('Missing intro hint in '+route);
 const chartAt=html.indexOf('<div class="quiz-intro-chart">',hintAt);if(chartAt<0)throw Error('Missing intro chart in '+route);
 const chartEnd=blockEnd(html,chartAt);
 html=html.slice(0,hintAt)+'<div class="quiz-notes">'+meta+html.slice(hintAt,chartEnd)+'</div>'+html.slice(chartEnd);
 // 2. Plain recessed output well instead of the editor look; ids stay so the scripts keep working.
 const a=html.indexOf('<article class="c-editor" id="quiz-result-editor">'),b=html.indexOf('</article>',a);
 if(a<0||b<0)throw Error('Missing editor in '+route);
 const well=`<div class="nq-output-well" id="quiz-result-editor">
          <div class="nq-output-head"><span class="nq-output-filename" id="quiz-editor-tab">tuning.md</span><span class="nq-char-count" id="quiz-editor-status"></span></div>
          <span id="quiz-editor-titlebar" hidden></span><div id="quiz-editor-gutter" hidden></div>
          <pre class="nq-output-pre" id="quiz-editor-code" tabindex="0" role="region" aria-label="Your tuning file"></pre>
          <div class="questionnaire-actions">
            <button class="btn btn-primary" id="quiz-copy-tuning" type="button">Copy rules</button>
            <button class="btn btn-secondary" id="quiz-download-tuning" type="button">Download file</button>
            <a class="btn btn-secondary" id="quiz-github-link" href="#" target="_blank" rel="noopener">Open on GitHub</a>
          </div>
        </div>`;
 html=html.slice(0,a)+well+html.slice(b+'</article>'.length);
 const act=takeBlock(html,'<div class="quiz-result-actions" style="margin-top: 14px;">');html=act.before+act.after;
 // 3. The "Stack another system" cards are replaced by the shared Next step block.
 const next=takeBlock(html,'<div class="quiz-result-next">');html=next.before+next.after;
 // 4. Counts come from the registry; the page carries its own result-link data.
 html=html.replace(/← all \d+ tests/,'← All '+shell.quizCount()+' quizzes');
 html=html.replace('<main id="main" tabindex="-1">','<main id="main" tabindex="-1">\n    '+shell.dataScript(route));
 const draftRe=/(const draft = window\.ATQuiz\.draft\(document, state, (\d+), (\d+), instrumentId\+'@'\+instrumentVersion\);)/;
 const dm=draftRe.exec(html);if(!dm)throw Error('Missing draft in '+route);
 const cfg=SHARE[route];
 html=html.replace(draftRe,`$1\n    window.ATQuiz.share({state,codec:window.ATQuiz.codec.digits(${dm[2]},${dm[3]}),show:()=>showResult(),key:${cfg.key}${cfg.extra?',extra:'+cfg.extra:''}});`);
 return html;
}
for(const route of Object.keys(compute)){
 const d=content.definitions.find(d=>d.route===route);if(!d)throw Error('Missing active questionnaire '+route);
 const items=d.items.map(i=>route==='mbti'?{first:i.first,second:i.second,axis:i.dimension,low:i.low,high:i.high}:route==='attachment'?{text:i.text,sub:i.dimension==='anxiety'?'anx':'avd',rev:i.reverse}:{text:i.text,type:route==='enneagram'?Number(i.dimension):i.dimension});
 const rows=d.items.map((i,n)=>route==='mbti'?`<tr><td>${n+1}</td><td>${esc(i.first)}</td><td>${esc(i.second)}</td></tr>`:`<tr><td>${n+1}</td><td>${esc(i.text)}</td><td>${esc(i.dimension)}</td>${route==='attachment'?'<td>'+(i.reverse?'Yes':'No')+'</td>':''}</tr>`).join('\n');
 const note=`<p><strong>Edition:</strong> <!--email_off--><code>${esc(d.id)}@${esc(d.version)}</code><!--/email_off-->. This preserves the earlier AgentTune adaptation. <a href="/tests/${route}.md">Full questions, scoring and adaptation notes</a> · <a href="/resources/content/THIRD_PARTY_NOTICES.md">Sources and terms</a>. Results are self-reports, not diagnoses; review any suggested preferences before using them.</p>`;
 let html=fs.readFileSync(path.join(__dirname,'templates/questionnaires',route+'.html'),'utf8').replace('__ITEMS__',inline(items)).replace('__INSTRUMENT_ID__',inline(d.id)).replace('__INSTRUMENT_VERSION__',inline(d.version)).replace('__SPEC_ROWS__',rows).replace('__EDITION_NOTE__',note).replace('__COMPUTE__',compute[route]);
 if(/__(ITEMS|INSTRUMENT|SPEC_ROWS|EDITION_NOTE|COMPUTE)/.test(html))throw Error('Unrendered quiz placeholder');
 html=leanLegacy(html,route);
 fs.writeFileSync(path.join(content.root,'tests',route+'.html'),html);
}
module.exports={leanLegacy,blockEnd,takeBlock};
