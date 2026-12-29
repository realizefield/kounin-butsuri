"""確認用（アーティファクト）の形にまとめる：site → preview。声は vxp/<v>-a.js に入れ、ファイル数をへらす。"""
import os,re,glob,base64,json,shutil,sys
S,O=sys.argv[1],sys.argv[2];shutil.rmtree(O,ignore_errors=True);os.makedirs(O+'/assets');os.makedirs(O+'/vxp')
for f in ('app.js','style.css','katex.css'):shutil.copy(f'{S}/assets/{f}',f'{O}/assets/')
shutil.copy(S+'/index.html',O)
e=open(S+'/vxp/engine.js').read()
a="LIB+U+'/'+key+'-'+j+'.mp3?'+d.H[j]";b="LIB+U+'/'+key+'-'+(j+1)+'.mp3?'+d.H[j+1]"
assert e.count(a)==1 and e.count(b)==1
e=e.replace(a,"SRC(U+'/'+key+'-'+j)").replace(b,"SRC(U+'/'+key+'-'+(j+1))").replace("V.open=open;","function SRC(k){var x=(window.VXA||{})[k];return x?'data:audio/mpeg;base64,'+x:'';}\nV.open=open;")
open(O+'/vxp/engine.js','w').write(e)
for d in glob.glob(S+'/vxp/*/'):
    v=os.path.basename(d[:-1])
    open(f'{O}/vxp/{v}.js','w').write(open(f'{S}/vxp/les-{v}.js').read()+'\n'+open(d+'t.js').read())
    open(f'{O}/vxp/{v}-a.js','w').write('window.VXA=Object.assign(window.VXA||{},'+json.dumps({v+'/'+os.path.basename(m)[:-4]:base64.b64encode(open(m,'rb').read()).decode() for m in glob.glob(d+'*.mp3')})+');')
for f in glob.glob(S+'/u*.html'):
    s=open(f).read();i=os.path.basename(f)[:-5]
    s=s.replace(f'<script src="units/{i}.js"></script>',lambda m=None:'') if 0 else s.replace(f'<script src="units/{i}.js"></script>','<script>'+open(f'{S}/units/{i}.js').read().replace('</script','<\\/script')+'</script>')
    s=re.sub(r'<script src="vxp/les-(\w+)\.js"></script><script src="vxp/\w+/t\.js"></script>',r'<script src="vxp/\1.js"></script><script async src="vxp/\1-a.js"></script>',s)
    open(f'{O}/{i}.html','w').write(s)
