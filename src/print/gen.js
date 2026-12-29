// 使い方: NODE_PATH=$(npm root -g) node gen.js 出力フォルダ [単元ごとのPDFを入れるフォルダ]
// 2つ目を付けると uNN-text.pdf（テキスト）・uNN-test.pdf（確認テスト）・uNN-ans.pdf（答えと解き方）も作る
const fs=require('fs'),path=require('path');const LS=require('./lessons.js');const OUT=process.argv[2]||'out';
const {chromium}=require('playwright');
function tx(s){return s
 .replace(/([一-龠々ァ-ヶー]+)《([^》]+)》/g,'<ruby>$1<rt>$2</rt></ruby>')
 .replace(/\*\*(.+?)\*\*/g,'<b>$1</b>')
 .replace(/\{([^{}\/]+)\/([^{}]+)\}/g,'<span class="fr"><i>$1</i><i>$2</i></span>')
 .replace(/√\(([^)]+)\)/g,'√<span class="rt">$1</span>')
 .replace(/\n/g,'<br>')}
const tb=(t,c='')=>`<table class="${c}">${t.map((r,i)=>'<tr>'+r.map((x,j)=>`<${(c?i==0:j==0)?'th':'td'}>${tx(x)}</${(c?i==0:j==0)?'th':'td'}>`).join('')+'</tr>').join('')}</table>`;
// 選択肢の順：先頭の正解を、単元と問番号から決まる位置へ
const NUM='①②③④';
function opt(l,i){const q=l.qs[i];const n=q.c.length,pos=(l.no*3+i*7+(i>>1))%n;const o=q.c.slice(1);o.splice(pos,0,q.c[0]);return{o,pos}}
const ans=(l,i)=>{const q=l.qs[i];return q.c?NUM[opt(l,i).pos]+'　'+q.c[0]:q.a};
const short=(l,i)=>{const q=l.qs[i];return q.c?NUM[opt(l,i).pos]:q.a.replace(/\n/g,'　')};
const head=(l,kind,cls='')=>`<header><div class="hl"><span class="sc">江原予備校</span> 高認物理 <em class="${cls}">${kind}</em></div><div class="nm">名前<u></u>日付<u class="s"></u>${cls?'得点<u class="s"></u>':''}</div></header>
<div class="ti"><span class="no">第${l.no}単元</span><h1>${l.t}</h1><span class="sub">${l.sub}</span></div>`;
const foot=(a,b)=>`<footer><span>江原予備校　〜 わかる・できる・自信がつく 〜</span><span>${a}</span><span>${b}</span></footer>`;
function front(l){return `<section class="pg" data-id="${l.no}表"><div class="in">${head(l,'テキスト')}<div class="fit">
${l.body.map((b,i)=>`<div class="bl"><h2><span>${i+1}</span><div>${tx(b.h)}</div></h2><div class="${b.f?'two':''}"><p>${tx(b.p)}</p>${b.f?`<div class="fg">${b.f}</div>`:''}</div>${b.tb?tb(b.tb):''}${b.tb3?tb(b.tb3,'hd'):''}</div>`).join('')}
<div class="bx try"><h3>いっしょにやってみよう</h3><p>${tx(l.ex.q)}</p><p class="s"><b class="k">解き方</b>${tx(l.ex.s)}</p></div>
<div class="row"><div class="bx sum"><h3>まとめ</h3><ul>${l.sum.map(x=>`<li>${tx(x)}</li>`).join('')}</ul></div><div class="bx kako"><h3>過去問では</h3><p>${tx(l.kako)}</p></div></div>
</div>${foot('裏は確認テストです。',`第${l.no}単元　表`)}</div></section>`}
function card(l,i){const q=l.qs[i];const o=q.c&&opt(l,i).o;const sh=o&&Math.max(...o.map(x=>x.replace(/\{|\}/g,'').length))<=9;
 return `<div class="q ${q.k?'kk':''}"><div class="qn">${i+1}${q.k?'<small>高認ではこう出る</small>':''}</div><p>${tx(q.q)}</p>${q.f?`<div class="fg">${q.f}</div>`:''}${o?`<ol class="${sh?'sh':''}">${o.map((x,j)=>`<li><b>${NUM[j]}</b>${tx(x)}</li>`).join('')}</ol>`:''}<div class="sp"></div><div class="an">答え<u></u></div></div>`}
function back(l){const st=l.stems||{};const seg=(a,b)=>`<div class="g">${l.qs.slice(a,b).map((_,k)=>card(l,a+k)).join('')}</div>`;
 const stem=s=>`<div class="stem"><b>${s.h}</b><p>${tx(s.p)}</p>${s.tb?tb(s.tb):''}</div>`;
 return `<section class="pg bk" data-id="${l.no}裏"><div class="in">${head(l,'確認テスト','r')}<div class="fit">${l.note?`<p class="note">${l.note}</p>`:''}
${[0,4].map(a=>(st[a]?stem(st[a]):'')+seg(a,a+4)).join('')}</div>
<div class="ud"><b>答え</b>　${l.qs.map((q,i)=>`<span><b>${i+1}</b> ${tx(short(l,i))}</span>`).join('　')}</div>${foot('くわしい解き方は「答えと解き方」にあります。',`第${l.no}単元　裏`)}</div></section>`}
const css=`@page{size:A4;margin:0}*{box-sizing:border-box;margin:0;padding:0}
body{font-family:"Zen Maru Gothic","IPAGothic",sans-serif;font-weight:500;color:#1d2433;line-height:1.6;font-feature-settings:"palt" 0}
.pg{width:210mm;height:297mm;padding:10mm 12mm 8mm;page-break-after:always;overflow:hidden}.in{height:100%;display:flex;flex-direction:column}
header{display:flex;justify-content:space-between;align-items:flex-end;font-size:10pt;font-weight:700;color:#1f3a68}header em{font-style:normal;background:#1f3a68;color:#fff;border-radius:3px;padding:0 7px;margin-left:5px}header em.r{background:#D6006F}
.nm{font-size:9pt;color:#444}.nm u{display:inline-block;width:32mm;border-bottom:1px solid #888;margin:0 3mm 0 1mm;text-decoration:none}.nm u.s{width:16mm}
.ti{display:flex;align-items:center;gap:3mm;border-bottom:2.5px solid #1f3a68;padding:1.5mm 0 1.5mm;margin-bottom:2.5mm}.no{background:#D6006F;color:#fff;border-radius:20px;font-weight:700;font-size:10pt;padding:.3mm 3.5mm;white-space:nowrap}h1{font-size:17pt;font-weight:900;color:#1f3a68;line-height:1.25}.sub{font-size:9.5pt;color:#556}
.fit{flex:1;min-height:0;display:flex;flex-direction:column;justify-content:space-between;gap:.5em;font-size:var(--f,11pt)}
h2{font-size:1.1em;color:#1f3a68;font-weight:900;line-height:1.75;display:flex;align-items:center;gap:.4em}h2>span{background:#1f3a68;color:#fff;border-radius:50%;width:1.45em;height:1.45em;font-size:.82em;line-height:1.45em;text-align:center;flex:none}
.bl>div>p,.bl>p{padding-left:.3em}.two{display:flex;gap:4mm;align-items:center}.two p{flex:1}.two .fg{flex:0 0 74mm}.fg svg{width:100%;display:block;margin:auto}.fg text{font-family:"Zen Maru Gothic","IPAGothic"}
b{font-weight:900;color:#B00058}ruby rt{font-size:.5em;font-weight:500;color:#445}
.fr{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.15;font-size:.86em;margin:0 .15em}.fr i{font-style:normal;padding:0 .25em}.fr i:first-child{border-bottom:1.2px solid currentColor}.rt{display:inline-block;border-top:1.3px solid currentColor;padding:0 .1em;line-height:1;margin-left:-.12em}
table{border-collapse:collapse;font-size:.94em;margin:.3em 0 0 .3em}td,th{border:1px solid #9fb0cb;padding:.12em .8em;font-weight:500;text-align:left}th{background:#e6edf8;color:#1f3a68;font-weight:700}.hd td,.hd th{text-align:center}
.bx{border-radius:3mm;padding:2mm 4mm}.bx h3{font-size:1em;font-weight:900;margin-bottom:.1em}.try{background:#fff6dc;border:1.4px solid #e5b93c}.try h3{color:#8a5b00}.try .k{background:#8a5b00;color:#fff;border-radius:3px;font-size:.85em;padding:0 .5em;margin-right:.6em}.try .s{margin-top:.2em}
.row{display:flex;gap:3mm}.sum{flex:1.35;background:#e9f1fc;border:1.4px solid #7fa3d6}.sum h3{color:#1f3a68}.sum li{margin-left:1.1em}.kako{flex:1;background:#fdeaf3;border:1.4px solid #e79abf}.kako h3{color:#B00058}.kako p{font-size:.92em}
footer{display:flex;justify-content:space-between;font-size:8pt;color:#667;border-top:1px solid #c5cddb;padding-top:1mm;margin-top:2mm}
.bk .fit{gap:2mm;justify-content:flex-start}.g{flex:1 1 auto;display:grid;grid-template-columns:1fr 1fr;gap:2mm 3mm;grid-auto-rows:auto;align-content:stretch}
.q{border:1.2px solid #b9c6dc;border-radius:2.5mm;padding:1.6mm 3mm 1.5mm;display:flex;flex-direction:column}.q.kk{border:1.8px solid #D6006F;background:#fffafd}.qn{color:#fff;background:#1f3a68;align-self:flex-start;border-radius:3px;padding:0 .6em;font-weight:900;font-size:.95em;line-height:1.45}.kk .qn{background:#D6006F}.qn small{font-size:.8em;margin-left:.6em}
.q p{margin-top:.2em;line-height:1.55}.q .fg{margin:1mm 0}.q .fg svg{max-height:36mm}.sp{flex:1;min-height:var(--sp,8mm)}.q:has(ol) .sp{min-height:1mm}.an{font-size:.85em;color:#667;text-align:right}.an u{display:inline-block;width:38mm;border-bottom:1px solid #889;margin-left:2mm;height:1.2em;text-decoration:none}
ol{list-style:none;margin:.2em 0 0 .2em;line-height:1.5}ol b{color:#1f3a68;margin-right:.4em}ol.sh{display:grid;grid-template-columns:1fr 1fr}
.note{font-size:.92em;color:#445}.stem{background:#eef3fb;border:1.4px solid #7fa3d6;border-radius:2.5mm;padding:1.5mm 3.5mm}.stem b{color:#1f3a68}
.ud{transform:rotate(180deg);font-size:7.6pt;color:#444;border-bottom:1px dashed #aab;padding-bottom:1mm;margin-top:2mm;line-height:1.55}.ud b{color:#1f3a68}.ud span{display:inline-block}
.a2 .fit{display:block;columns:2;column-gap:7mm;column-fill:auto;font-size:9.3pt;line-height:1.55}.u{margin-bottom:3mm}.u h2{border-bottom:2px solid #1f3a68;margin-bottom:1mm;font-size:11pt;break-after:avoid}.u h2 em{font-style:normal;background:#D6006F;color:#fff;border-radius:10px;font-size:8.5pt;padding:0 2.5mm;line-height:1.7}.i{break-inside:avoid;margin-bottom:1.4mm;padding-left:1.7em;position:relative}.i>s{position:absolute;left:0;text-decoration:none;font-weight:900;color:#1f3a68}.i .e{color:#333}
`;
const fonts='<link href="https://fonts.googleapis.com/css2?family=Zen+Maru+Gothic:wght@500;700;900&display=block" rel="stylesheet">';
const doc=(t,b)=>`<!DOCTYPE html><html lang="ja"><meta charset="utf-8"><title>${t}</title>${fonts}<style>${css}</style><body>${b}</body></html>`;
const unit=l=>`<div class="u"><h2><em>第${l.no}単元</em>${l.t}</h2>${l.qs.map((q,i)=>`<div class="i"><s>${i+1}</s><b>${tx(ans(l,i))}</b><div class="e">${tx(q.e)}</div></div>`).join('')}</div>`;
module.exports={LS,opt,ans};
if(require.main===module)(async()=>{fs.mkdirSync(OUT,{recursive:true});
 const b=await chromium.launch();const p=await b.newPage({viewport:{width:794,height:1123}});
 const T1='高認物理_テキストと確認問題_全19単元',T2='高認物理_答えと解き方';
 const go=async(n,h)=>{const f=path.resolve('/tmp/'+n+'.html');fs.writeFileSync(f,h);await p.goto('file://'+f,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
  console.log(n,'font',await p.evaluate(()=>[...document.fonts].filter(f=>f.status=='loaded').length))};
 await go('t1',doc(T1,LS.map(l=>front(l)+back(l)).join('')));
 console.log(JSON.stringify(await p.evaluate(()=>[...document.querySelectorAll('.pg')].map(pg=>{const f=pg.querySelector('.fit'),bk=pg.classList.contains('bk');
  const over=()=>f.scrollHeight>f.clientHeight+1||[...f.children].reduce((s,c)=>s+c.offsetHeight,0)>f.clientHeight||[...f.children].at(-1).getBoundingClientRect().bottom>f.getBoundingClientRect().bottom+1;
  let z=bk?11:12.4;f.style.setProperty('--f',z+'pt');let sp=bk?16:0;f.style.setProperty('--sp',sp+'mm');
  while(over()&&(z>8||sp>5)){if(bk&&sp>9)sp-=1;else if(z>9.6||sp<=5)z-=.1;else sp-=1;f.style.setProperty('--f',z+'pt');f.style.setProperty('--sp',sp+'mm')}
  const wide=[...pg.querySelectorAll('*')].filter(e=>e.getBoundingClientRect().right>pg.getBoundingClientRect().right-40).filter(e=>!['HEADER','FOOTER'].includes(e.tagName)).length;
  return pg.dataset.id+':'+z.toFixed(1)+(bk?'/'+sp:'')+(over()?' OVER':'')+(wide?' wide'+wide:'')}))));
 await p.pdf({path:`${OUT}/${T1}.pdf`,preferCSSPageSize:true,printBackground:true});
 const UD=process.argv[3];if(UD){fs.mkdirSync(UD,{recursive:true});for(const l of LS)for(const [k,n] of [['text',1],['test',2]])await p.pdf({path:`${UD}/u${String(l.no).padStart(2,'0')}-${k}.pdf`,preferCSSPageSize:true,printBackground:true,pageRanges:String(l.no*2-2+n)})}
 // 答え：1ページに2単元（あふれたら1単元ずつ送る）
 const pages=[];for(let i=0;i<LS.length;i+=2)pages.push(LS.slice(i,i+2));
 await go('t2',doc(T2,pages.map((g,i)=>`<section class="pg a2" data-id="答${i+1}"><div class="in"><header><div class="hl"><span class="sc">江原予備校</span> 高認物理 <em>答えと解き方</em></div><div>第${g[0].no}単元${g[1]?`・第${g[1].no}単元`:''}</div></header><div class="ti" style="padding:.5mm"></div><div class="fit">${g.map((l,k)=>k?unit(l).replace('class="u"','class="u" style="break-before:column"'):unit(l)).join('')}</div>${foot('まちがえた問題は，テキストの表にもどって読み直そう。',`${i+1} / ${pages.length}`)}</div></section>`).join('')));
 console.log(JSON.stringify(await p.evaluate(()=>[...document.querySelectorAll('.pg')].map(pg=>{const f=pg.querySelector('.fit');let z=13;f.style.fontSize=z+'pt';while(f.scrollWidth>f.clientWidth+1&&z>7.5){z-=.1;f.style.fontSize=z+'pt'}return pg.dataset.id+':'+z.toFixed(1)+(f.scrollWidth>f.clientWidth+1?' OVER':'')}))));
 await p.pdf({path:`${OUT}/${T2}.pdf`,preferCSSPageSize:true,printBackground:true});
 if(UD){await go('t3',doc(T2,LS.map(l=>`<section class="pg a2" data-id="答${l.no}"><div class="in">${head(l,'答えと解き方').replace(/<div class="nm">.*?<\/div><\/header>/,'</header>')}<div class="fit" style="columns:1">${unit(l).replace(/<h2>.*?<\/h2>/,'')}</div>${foot('まちがえた問題は，テキストにもどって読み直そう。',`第${l.no}単元　答え`)}</div></section>`).join('')));
  console.log(JSON.stringify(await p.evaluate(()=>[...document.querySelectorAll('.pg')].map(pg=>{const f=pg.querySelector('.fit');let z=14;const o=()=>f.scrollHeight>f.clientHeight+1||f.scrollWidth>f.clientWidth+1;f.style.fontSize=z+'pt';while(o()&&z>9){z-=.1;f.style.fontSize=z+'pt'}return pg.dataset.id+':'+z.toFixed(1)+(o()?' OVER':'')}))));
  for(const l of LS)await p.pdf({path:`${UD}/u${String(l.no).padStart(2,'0')}-ans.pdf`,preferCSSPageSize:true,printBackground:true,pageRanges:String(l.no)})}
await b.close()})();
