
/* ===== 高認GAMBA物理のページ ===== */
const KEY='kounin-gamba-butsuri-v1';
let REC={};try{REC=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){}
function saveSolved(p){const u=UNITS.find(u=>u.rui.includes(p));if(!u)return;const a=REC[u.code]=REC[u.code]||[0,0,0];a[u.rui.indexOf(p)]=1;try{localStorage.setItem(KEY,JSON.stringify(REC))}catch(e){}mark(u.code)}
function mark(c){const n=(REC[c]||[]).reduce((a,b)=>a+b,0),t=document.querySelector('.tc[data-c="'+c+'"]');if(!t)return;t.classList.toggle('did',n>=3);$('.ck',t).textContent=n>=3?'✓ できた！':n?n+'／3問':''}
(function(){
  const main=$('#main'),nav=$('#nav');
  $('#no').textContent='高認GAMBA物理 ／ '+PAGE.field+' ／ 第'+PAGE.no+'単元';$('#ttl').textContent=PAGE.t;$('#sub').textContent=PAGE.s;
  main.appendChild(H('<div class="point"><b class="h">高認ではこう出る</b><br>'+PAGE.ex+'<div class="yomi">読み方：'+PAGE.y.map(([a,b])=>'<span>'+a+'（'+b+'）</span>').join('')+'</div></div>'));
  main.appendChild(H('<div class="prn"><b class="h">🖨 江原予備校テキスト（見る・印刷する）</b><div>'+[['text','📄 テキスト'],['test','✏️ 確認テスト'],['ans','✅ 答えと解き方']].map(([k,t])=>'<a href="pdf/'+PAGE.id+'-'+k+'.pdf" target="_blank" rel="noopener">'+t+'</a>').join('')+'</div><small>それぞれA4で1枚です。開いた画面から，そのまま印刷できます。</small></div>'));
  const tag=u=>(u.opt?'<span class="tag opt">もう一歩</span>':'')+(u.neu?'<span class="tag neu">高認用に追加</span>':'');
  main.appendChild(H('<section class="ch" id="toc"><h2>目次　どのパターンから始める？</h2><div class="lead">上から順に進めば大丈夫です。'+(UNITS.some(u=>u.opt)?'<span class="tag opt" style="margin:0 4px">もう一歩</span>は，余力があるときに取り組みましょう。':'')+'</div><div class="toc">'+UNITS.map(u=>'<a class="tc" data-c="'+u.code+'" href="#'+u.code+'">'+(u.ex.fig?'<div class="ti">'+FIGHTML(u.ex,0)+'</div>':'')+'<div class="tt"><b>'+u.code+'</b> '+(SHORT[u.code]||'')+tag(u)+'</div><div class="td">'+u.title+'</div><div class="ck"></div></a>').join('')+'</div></section>'));
  PAGE.legs.forEach(l=>main.appendChild(H('<div class="legend">'+l+'</div>')));
  UNITS.forEach(u=>{
    nav.appendChild(H('<a href="#'+u.code+'"><b>'+u.code+'</b> '+SHORT[u.code]+'</a>'));
    const s=H('<section class="ch" id="'+u.code+'"><h2>'+u.code+'　'+esc(u.title)+tag(u)+'</h2></section>');main.appendChild(s);s.appendChild(H('<div style="text-align:right;font-size:14px"><a href="#toc">▲ 目次にもどる</a></div>'));
    if(u.opt)s.appendChild(H('<div class="optnote">ここは少しむずかしい内容です。とばして先に進んでもかまいません。</div>'));
    s.appendChild(H('<div class="key">'+esc(u.box[0].replace(/^【[^】]*】\s*/,''))+'</div>'));
    s.appendChild(H('<div class="method">'+u.box.slice(1).map(t=>'<div>'+esc(t)+'</div>').join('')+'</div>'));
    if(u.intro)[].concat(u.intro).forEach(it=>s.appendChild(H(intro1(it))));
    (WMAP[u.code]||[]).forEach(k=>mountWidget(s,k));
    mountExample(s,u);
    mountGroup(s,'類題（例題と同じ考え方で）','pr',u.rui.slice(0,2),'類題');
    mountGroup(s,'確認問題','ck',u.rui.slice(2),'確認');
    mark(u.code);
  });
  bumpProg();
  if(location.hash){const e=document.getElementById(location.hash.slice(1));if(e)setTimeout(()=>e.scrollIntoView(),60)}
})();
