"""Run a file of prompts on OpenRouter and keep every raw reply.
usage: run.py JOBS.jsonl REPLIES.jsonl CAP_USD
job: {"id","model","messages","max_tokens", optional "temperature"}
The key is read from OPENROUTER_API_KEY; it is never printed or written. Finished ids are skipped, so a run can resume."""
import json,os,sys,threading,time,urllib.request,urllib.error
from concurrent.futures import ThreadPoolExecutor,as_completed
KEY=os.environ['OPENROUTER_API_KEY']; jobs=[json.loads(l) for l in open(sys.argv[1])]; OUT=sys.argv[2]; CAP=float(sys.argv[3])
done={}
if os.path.exists(OUT):
    for l in open(OUT):
        r=json.loads(l)
        if r.get('text','').strip(): done[r['id']]=r
spent=sum(r.get('cost') or 0 for r in done.values()); lock=threading.Lock(); out=open(OUT,'a')
assert len({j['id'] for j in jobs})==len(jobs),'duplicate ids'
def call(j):
    global spent
    with lock:
        if spent>=CAP: return j['id'],'cap'
    p={'model':j['model'],'messages':j['messages'],'max_tokens':j['max_tokens']+j.get('room',1500),'usage':{'include':True},'reasoning':{'effort':j.get('effort','minimal')}}
    if 'temperature' in j: p['temperature']=j['temperature']
    err='empty'
    for a in range(4):
        try:
            r=urllib.request.Request('https://openrouter.ai/api/v1/chat/completions',data=json.dumps(p).encode(),headers={'Authorization':'Bearer '+KEY,'Content-Type':'application/json'})
            d=json.load(urllib.request.urlopen(r,timeout=180))
            if 'choices' not in d: raise RuntimeError(json.dumps(d)[:200])
            c=d['choices'][0]; u=d.get('usage') or {}
            rec={'id':j['id'],'model':j['model'],'text':c['message'].get('content') or '','finish':c.get('finish_reason'),'cost':u.get('cost') or 0,'served':d.get('model'),'tokens_in':u.get('prompt_tokens'),'tokens_out':u.get('completion_tokens'),'reasoning_tokens':(u.get('completion_tokens_details') or {}).get('reasoning_tokens'),'sent':{k:p[k] for k in ('max_tokens','temperature','reasoning') if k in p},'at':time.strftime('%Y-%m-%dT%H:%M:%SZ',time.gmtime())}
            with lock:
                spent+=rec['cost']
                if rec['text'].strip(): out.write(json.dumps(rec,ensure_ascii=False)+'\n'); out.flush(); return j['id'],'ok'
            err='empty '+str(rec['finish'])
            if rec['finish']=='length': p['max_tokens']+=1500
        except urllib.error.HTTPError as e:
            body=e.read().decode('utf-8','replace')[:400]; err=f'{e.code} {body[:160]}'
            if e.code==400 and 'temperature' in body and 'temperature' in p: p.pop('temperature'); continue
            if e.code==400 and 'reasoning' in body and 'reasoning' in p:
                if p['reasoning'].get('effort')=='minimal': p['reasoning']={'effort':'low'}
                else: p.pop('reasoning')
                continue
            if e.code in (401,402,403,404): break
        except Exception as e: err=repr(e)[:160]
        time.sleep(2*(a+1))
    return j['id'],err
todo=[j for j in jobs if j['id'] not in done]
print(f'{len(jobs)} jobs, {len(todo)} to run, already ${spent:.3f}, cap ${CAP:.2f}',flush=True)
bad={}; n=0
with ThreadPoolExecutor(24) as ex:
    for f in as_completed([ex.submit(call,j) for j in todo]):
        i,s=f.result(); n+=1
        if s!='ok': bad[i]=s
        if n%200==0: print(n,f'${spent:.3f}',len(bad),'not ok',flush=True)
print(f'finished: {n-len(bad)} ok, {len(bad)} not ok, ${spent:.3f}')
for k in list(bad)[:12]: print('  ',k,bad[k])
