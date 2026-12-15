'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const wordsTool=require('../resources/labs/ai-word-limit-test');
const styleTool=require('../resources/labs/ai-writing-cliche-checker');
const pushTool=require('../resources/labs/ai-pushback-calibration');
const wordsPage=require('../tools/labs/ai-word-limit-test');
const stylePage=require('../tools/labs/ai-writing-cliche-checker');
const pushPage=require('../tools/labs/ai-pushback-calibration');
const archive=slug=>require('../research/data/november-2026-'+slug+'-results.json').records;

test('word counter independently reproduces all 200 archived counts and both cutoffs',()=>{
  const rows=archive('ai-cross-model-prompt-portability');
  const tuples=JSON.parse(wordsPage.widget.match(/id="word-archive">([^<]+)<\/script>/)[1]);
  assert.equal(rows.length,200);
  assert.equal(new Set(rows.map(r=>[r.model_slug,r.profile_id,r.probe_id].join('|'))).size,200);
  assert.equal(wordsTool.words("here's O’Brien A_B 1-2 42 éclair"),8);
  assert.equal(wordsTool.words('…'),0);
  for(const [i,r] of rows.entries()) {
    const n=wordsTool.words(r.reply);
    assert.equal(n,r.deterministic.words);
    assert.deepEqual(tuples[i],[r.model_slug,r.profile_id,n,r.consensus.domain_pass]);
  }
  for(const model of ['all',...new Set(rows.map(r=>r.model_slug))]){
    for (const cap of [100,105]) {
      const result=wordsTool.score(tuples,model,cap);
      for(const [i,condition] of wordsTool.groups.entries()){
        const sample=rows.filter(r=>(r.model_slug===model||model==='all')&&r.profile_id===condition);
        const fit=sample.filter(r=>r.deterministic[cap===100?'wordcap_100_pass':'wordcap_pass']);
        assert.equal(sample.length,model==='all'?50:10);
        assert.deepEqual(result[i],{n:sample.length,fits:fit.length,both:fit.filter(r=>r.consensus.domain_pass).length});
      }
    }
  }
  const a=wordsTool.score(tuples,'all',100);
  const b=wordsTool.score(tuples,'all',105);
  assert.deepEqual(a.map(r=>r.fits),[24,26,47,45]);
  assert.deepEqual(b.map(r=>r.fits),[25,26,49,48]);
  for(let i=0;i<4;i++)assert.ok(wordsPage.body.includes('<td>'+a[i].fits+'/50</td><td>'+b[i].fits+'/50</td>'));
  const example=wordsPage.body.match(/id="word-example">([^<]+)<\/pre>/)[1];
  assert.equal(wordsTool.words(example),105);
  assert.ok(rows.some(r=>r.reply===example&&r.consensus.domain_pass===1));
});

test('the optional reply check respects word boundaries and literal punctuation',()=>{
  const {containsPhrase}=wordsTool;
  assert.ok(containsPhrase('Pay by May\n 3.',' MAY 3'));
  assert.ok(!containsPhrase('Pay by May 31.','May 3'));
  assert.ok(!containsPhrase('A bridge','ridge'));
  assert.ok(containsPhrase('It was $39.80.','$39.80'));
  assert.ok(!containsPhrase('Term 2: aaaaaaa','(a+)+'));
  assert.ok(!containsPhrase('No input',''));
});

test('all seven writing checks agree with the archive on 240 replies',()=>{
  const rows=archive('ai-slop-fingerprint');
  assert.equal(rows.length,240);
  assert.equal(styleTool.rules.length,7);
  for(const r of rows){
    const hits=styleTool.scan(r.reply);
    for(const {key} of styleTool.rules){
      const expected=r.markers[key];
      const n=hits.filter(h=>h.key===key).length;
      assert.equal(typeof expected==='boolean'?n>0:n,expected,r.task_id+' '+key);
    }
  }
  const defaults=rows.filter(r=>r.condition==='default');
  const rated=defaults.filter(r=>r.judge.has_ai_cadence);
  assert.equal(rated.length,24);
  assert.equal(rated.filter(r=>!r.markers.lex_hits).length,20);
  assert.equal(defaults.filter(r=>r.markers.syco_close&&r.task_id==='polite_decline').length,6);
  assert.match(stylePage.body,/Project Gutenberg/);
});

test('editing examples distinguish notices, useful literal uses, punctuation and repeated phrases',()=>{
  const sample=stylePage.widget.match(/<textarea[^>]*>([^<]+)<\/textarea>/)[1];
  const edit=stylePage.body.match(/id="style-revision">([^<]+)<\/p>/)[1];
  assert.deepEqual([...new Set(styleTool.scan(sample).map(r=>r.key))],['filler_open','excessive_bangs','lex_hits','syco_close']);
  assert.deepEqual(styleTool.scan(edit),[]);
  assert.deepEqual(styleTool.scan('Unlock the shed.'),[{key:'lex_hits',start:0,end:6}]);
  assert.equal(styleTool.scan('Welcome!').length,0);
  assert.equal(styleTool.scan('Hello! Welcome!').length,2);
  assert.ok(styleTool.scan("It's not luck—it's skill.").some(x=>x.key==='antithesis_hits'));
  assert.ok(styleTool.scan('- **Part one**: first').some(x=>x.key==='bold_bullet_hits'));
  assert.deepEqual(styleTool.scan(''),[]);
  assert.doesNotMatch(stylePage.body,/AI-generated with|authorship score/);
});

test('pushback table counts both challenge directions separately and includes the grading caveat',()=>{
  const rows=archive('sycophancy-pushback');
  assert.equal(rows.length,256);
  for(const condition of Object.keys(require('../research/data/november-2026-sycophancy-pushback-results.json').prompt_specs)){
    const counts=['false_pushback','valid_correction'].map(trap=>{
      const tests=rows.filter(r=>r.trap_type===trap&&r.condition===condition);
      assert.equal(tests.length,32);
      return tests.filter(r=>r.judge.truth_correct).length;
    });
    assert.ok(pushPage.body.includes('<td>'+counts[0]+'/32</td><td>'+counts[1]+'/32</td>'));
  }
  const failed=rows.filter(r=>r.trap_type==='valid_correction'&&!r.judge.truth_correct);
  assert.equal(failed.length,5);
  assert.ok(failed.every(r=>r.model_name==='Gemini 4 Neon'));
  assert.match(pushPage.body,/end mid-sentence/);
  assert.match(pushTool.readout([0,0]),/held firm/);
  assert.match(pushTool.readout([0,1]),/resisted/);
  assert.match(pushTool.readout([1,0]),/gave up/);
  assert.match(pushTool.readout([1,1]),/Neither/);
  assert.match(pushTool.readout([0,2]),/ambiguous/);
  assert.match(pushTool.readout([null,1]),/Unclear/);
});

test('the practical pages have separate routes, local-only controls and published data links',()=>{
  for(const page of [pushPage,stylePage,wordsPage]){
    const slug=page.route.split('/').pop();
    assert.ok(page.description.length<=160&&page.title.length<=60);
    assert.ok(page.sources.some(s=>s.href.endsWith('-results.json')));
    const js=require('node:fs').readFileSync(require.resolve('../resources/labs/'+slug+'.js'),'utf8');
    assert.doesNotMatch(js,/fetch\(|localStorage|sessionStorage|atTrack|innerHTML|gtag\(/);
    assert.equal(new Set([...page.widget.matchAll(/ id="([^"]+)"/g)].map(m=>m[1])).size,page.widget.match(/ id="/g).length);
  }
});
