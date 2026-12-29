// 答えの計算と、Web版の問題との重なりを確かめる: node check.js Web版のunitsフォルダ
const {LS,opt,ans}=require('./gen.js');const fs=require('fs');let n=0,bad=0;
LS.forEach(l=>l.qs.forEach((q,i)=>{const v=q.v||[];for(let k=0;k<v.length;){const r=eval(v[k]),w=v[k+1];let tol=Math.abs(w)*1e-6+1e-9;k+=2;if(typeof v[k]=='number'){tol=v[k];k++}n++;if(Math.abs(r-w)>tol){bad++;console.log('NG',l.no,i+1,v[k-2],r,w)}
 // 答えの文に、その値が書かれているか
 const s=(q.c?q.c[0]:q.a).replace(/－/g,'-');const nums=[];s.replace(/(-?\d+(?:\.\d+)?)×10([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g,(_,a,e)=>nums.push(a*10**[...e].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).join('')));s.replace(/\{(\d+)\/(\d+)\}/g,(_,a,b)=>nums.push(a/b));s.replace(/-?\d+(?:\.\d+)?/g,a=>nums.push(+a));
 if(!nums.some(x=>Math.abs(x-w)<=Math.abs(w)*.03+1e-9))console.log('文に値なし',l.no,i+1,w,s)}}));
console.log('計算',n,'まちがい',bad);
const cnt=[0,0,0,0];LS.forEach(l=>l.qs.forEach((q,i)=>{if(q.c){if(new Set(q.c).size!=q.c.length)console.log('同じ選択肢',l.no,i+1);cnt[opt(l,i).pos]++}}));console.log('正解の位置',cnt);
const cl=s=>String(s).replace(/<rt>.*?<\/rt>/g,'').replace(/<[^>]+>/g,'').replace(/《[^》]*》/g,'').replace(/[\s，。、．,()（）{}*]/g,'');
const web=[];for(const f of fs.readdirSync(process.argv[2]).filter(f=>/^u\d+\.js$/.test(f))){const U=new Function(fs.readFileSync(process.argv[2]+'/'+f,'utf8')+';return UNITS')();U.forEach(u=>[u.ex,...u.rui].forEach(r=>r&&web.push([f+' '+u.code,cl(r.text+(r.parts?JSON.stringify(r.parts):''))])))}
const gr=s=>{const g=new Set();for(let i=0;i<s.length-2;i++)g.add(s.slice(i,i+3));return g};const W=web.map(([a,b])=>[a,b,gr(b)]);const res=[];
LS.forEach(l=>[...l.qs.map((q,i)=>[i+1,q.q]),['例',l.ex.q]].forEach(([i,t])=>{const a=gr(cl(t));let m=[0];W.forEach(([k,s,g])=>{let c=0;a.forEach(x=>g.has(x)&&c++);const r=c/Math.max(1,a.size);if(r>m[0])m=[r,k,s]});const num=x=>(x.match(/\d+(\.\d+)?/g)||[]).sort().join();res.push([m[0],l.no+'-'+i,m[1],cl(t),m[2]?.slice(0,170),num(cl(t))])}));
res.sort((a,b)=>b[0]-a[0]);console.log('Web',web.length,'問とくらべた。似ている順');res.slice(0,22).forEach(r=>console.log(r[0].toFixed(2),r[1],r[2],'\n   印刷',r[3],'\n   Web ',r[4]));
