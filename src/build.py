#!/usr/bin/env python3
"""GAMBA物理から必要なパターンを取り出して、高認GAMBA物理を組み立てる。
使い方: python3 -I src/build.py <gamba_seito のフォルダー> <出力先>"""
import re,os,sys,json,shutil,glob,subprocess
SRC,OUT=sys.argv[1],sys.argv[2]; HERE=os.path.dirname(os.path.abspath(__file__))
PAGES=['buttai-undou','tsuriai','undouhouteishiki','shigoto-energy','nami','oto','netsu','kitai','bunshi','denkai','kairo','denryu','yudou','kouryu']
VX=dict(zip(PAGES,['buttai','tsuriai','undou','energy','nami','oto','netsu','kitai','bunshi','denkai','kairo','denryu','yudou','kouryu']))
ALL={};FIG={};PG={};css={};CAP={};LEG={};app=None
for n in PAGES:
    s=open(f'{SRC}/butsuri-{n}.html',encoding='utf-8').read()
    U,e=json.JSONDecoder().raw_decode(s,s.index('const UNITS=')+12)
    F,e2=json.JSONDecoder().raw_decode(s,s.index('const FIG=')+10)
    for u in U: assert u['code'] not in ALL,u['code']; ALL[u['code']]=u;PG[u['code']]=n
    for k,v in F.items():
        assert FIG.get(k,v)==v,k; FIG[k]=v
    st=re.findall(r'<style>(.*?)</style>',s,re.S); css[n]=st
    m=re.search(r'const FIGCAP=(.*?);',s); wave=n in('nami','oto')
    CAP[n]='解き方の図' if wave else json.loads(m.group(1).replace("'",'"')) if m else '力の図（ピンク＝力，青＝加速度）'
    i=s.index('図の見方：'); LEG[n]='' if wave else s[i:s.index('</div>',i)].rstrip('"\'+').replace('\\"','"')
    if n=='kouryu': i=s.index('const $='); app=s[i:s.index('</script>',i)]
os.makedirs(OUT,exist_ok=True)
# vxp/kounin（J1〜J12 の声。tools/build.js で作る）は消さずに残す
for d in ('assets','units'):
    shutil.rmtree(f'{OUT}/{d}',ignore_errors=True); os.makedirs(f'{OUT}/{d}')
os.makedirs(f'{OUT}/vxp',exist_ok=True)
for x in os.listdir(f'{OUT}/vxp'):
    y=f'{OUT}/vxp/{x}'
    if x!='kounin': shutil.rmtree(y) if os.path.isdir(y) else os.remove(y)
json.dump(ALL,open('/tmp/an/all.json','w'))
js="const ALL=JSON.parse(require('fs').readFileSync('/tmp/an/all.json','utf8'));console.log(JSON.stringify({plan:require('%s/plan.js'),neu:require('%s/new.js')(ALL)}))"%(HERE,HERE)
r=json.loads(subprocess.run(['node','-e',js],capture_output=True,text=True,check=True).stdout)
NEW={u['code']:u for u in r['neu']}
# ---- 見た目 ----
k1,k2=css['buttai-undou'][0],css['kouryu'][0]
strip_ff=lambda c:re.sub(r'@font-face\{.*?\}(?=[@.])','',c,flags=re.S)
open(f'{OUT}/assets/katex.css','w').write(strip_ff(k1)+k2)
open(f'{OUT}/assets/style.css','w').write(css['kouryu'][1]+open(f'{HERE}/extra.css').read())
# ---- 表示のしくみ（元のページのものに、進み具合の保存などを足す）----
def rep(a,b,cnt=1):
    global app
    assert app.count(a)>=1,a[:60]; app=app.replace(a,b) if cnt==0 else app.replace(a,b,cnt)
rep('const SHORT={','const SHORT={'+''.join(f"{c}:{json.dumps(u['short'],ensure_ascii=False)}," for c,u in NEW.items()))
i=app.index('(function(){\n  const main'); app=app[:i]
rep('const FIGHTML=(q,md)',open(f'{HERE}/newfig.js').read()+'\nconst FIGHTML=(q,md)')
rep("(md?'<div class=\"figcap\">点線をおろして，x成分・y成分に分けよう</div>':'')","(md&&/^f3/.test(q.fig)?'<div class=\"figcap\">点線をおろして，x成分・y成分に分けよう</div>':'')")
rep("SOLVED++;bumpProg();","SOLVED++;bumpProg();saveSolved(p);")
rep("IMG(q.figAns,FIGCAP)","IMG(q.figAns,PAGE.caps[q.figAns])")
open(f'{OUT}/assets/app.js','w').write(app+open(f'{HERE}/page.js').read())
# ---- 単元 ----
n=0;units=[];used={}
for f in r['plan']:
    for u in f['us']:
        n+=1;id=f'u{n:02d}';pats=[];figs={};caps={};legs=[]
        for c in u['c'].split():
            opt=c.endswith('*');c=c.rstrip('*');p=dict(NEW.get(c) or ALL[c]);p['opt']=opt;p['neu']=c in NEW;p['box']=[b for b in p['box'] if 'コンデンサーとは' not in b]
            assert all(q['parts'][k]['opts'][0]==q['parts'][k]['a'] for q in p['rui'] for k in range(len(q['parts']))),c
            assert len(p['rui'])==3
            for q in [p['ex'],*p['rui'],*([p['intro']] if isinstance(p.get('intro'),dict) else p.get('intro') or [])]:
                for k in ('fig','figAns'):
                    if q.get(k) in FIG: figs[q[k]]=FIG[q[k]]
            pats.append(p)
            if c in PG:
                for q in [p['ex'],*p['rui']]: caps[q.get('figAns')]=CAP[PG[c]]
                if LEG[PG[c]] not in legs+['']: legs.append(LEG[PG[c]])
            if c in PG: used.setdefault(PG[c],set()).add(c)
        vs=sorted({VX[PG[p['code']]] for p in pats if p['code'] in PG})+(['kounin'] if any(p['neu'] for p in pats) else [])
        U=dict(id=id,no=n,field=f['f'],t=u['t'],s=u['s'],ex=u['ex'],y=[w.split('=') for w in u['y'].split(',')],vx=vs,codes=[[p['code'],p['opt']] for p in pats])
        units.append(U)
        open(f'{OUT}/units/{id}.js','w').write('const PAGE='+json.dumps({**U,'caps':caps,'legs':legs},ensure_ascii=False)+';\nconst UNITS='+json.dumps(pats,ensure_ascii=False)+';\nconst FIG='+json.dumps(figs)+';\n')
for U in units:
    nx=units[U['no']] if U['no']<len(units) else None
    open(f"{OUT}/{U['id']}.html",'w').write(open(f'{HERE}/unit.html').read().replace('{{T}}',U['t']).replace('{{ID}}',U['id']).replace('{{NEXT}}',f'<a href="{nx["id"]}.html">次の単元：{nx["t"]} ▶</a>' if nx else '').replace('{{PREV}}',f'<a href="{units[U["no"]-2]["id"]}.html">◀ 前の単元</a>' if U['no']>1 else '').replace('{{VX}}',('<script src="vxp/engine.js"></script>'+''.join(f'<script src="vxp/les-{v}.js"></script><script src="vxp/{v}/t.js"></script>' for v in U['vx'])) if U['vx'] else ''))
open(f'{OUT}/index.html','w').write(open(f'{HERE}/index.html').read().replace('{{UNITS}}',json.dumps(units,ensure_ascii=False)).replace('{{SHORT}}',re.search(r'const SHORT=\{.*?\};',app,re.S).group(0)))
# ---- 声 ----
TK=json.loads(re.search(r'=(\{.*\});\n',open(f'{OUT}/vxp/kounin/t.js').read()).group(1)); assert set(TK)==set(NEW),set(NEW)^set(TK)
shutil.copy(f'{HERE}/les-kounin.js',f'{OUT}/vxp/')
shutil.copy(f'{SRC}/vxp/engine.js',f'{OUT}/vxp/')
nm=0
for pg,cs in used.items():
    v=VX[pg];os.makedirs(f'{OUT}/vxp/{v}');shutil.copy(f'{SRC}/vxp/les-{v}.js',f'{OUT}/vxp/')
    t=open(f'{SRC}/vxp/{v}/t.js').read();TM,e=json.JSONDecoder().raw_decode(t,t.index(']=')+2);tail=t[e:]
    K={k:x for k,x in TM.items() if k.split('_')[0] in cs}
    miss=cs-{k.split('_')[0] for k in K}
    if miss: print('声なし',miss)
    open(f'{OUT}/vxp/{v}/t.js','w').write(f'VXP.TM["{v}"]='+json.dumps(K,ensure_ascii=False)+tail)
    for k,x in K.items():
        for j in range(len(x['D'])): shutil.copy(f'{SRC}/vxp/{v}/{k}-{j}.mp3',f'{OUT}/vxp/{v}/');nm+=1
print('単元',n,'パターン',sum(len(u['codes']) for u in units),'うち新',len(NEW),'問題',sum(len(u['codes']) for u in units)*4,'mp3',nm)
