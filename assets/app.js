const $=(s,e=document)=>e.querySelector(s);
const H=(html)=>{const d=document.createElement('div');d.innerHTML=html.trim();return d.firstElementChild};
const esc=s=>String(s);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const IMG=(n,cap)=>n&&FIG[n]?'<img src="data:image/png;base64,'+FIG[n]+'" alt="図">'+(cap?'<div class="figcap">'+cap+'</div>':''):'';
const qt=t=>'<div class="qt">'+t.map((s,i)=>'<p class="'+(i&&s.startsWith('(')?'sub':'')+'">'+esc(s)+'</p>').join('')+'</div>';
let TOTAL=0,SOLVED=0;
/* ===== 動かせる図（スライダー） ===== */
const PK='#D6006F',BL='#1F6FB2',GY='#666';
const RAD=d=>d*Math.PI/180, r1=v=>(Math.round(v*10)/10).toFixed(1), r2=v=>{const a=Math.abs(v);return a>=10?String(Math.round(v)):r1(v)};
function svgArrow(x1,y1,x2,y2,c,w=3,dash=''){const L=Math.hypot(x2-x1,y2-y1);if(L<2)return '';const ux=(x2-x1)/L,uy=(y2-y1)/L,h=Math.min(12,L*.6);
  const bx=x2-ux*h,by=y2-uy*h;return `<line x1="${x1}" y1="${y1}" x2="${bx}" y2="${by}" stroke="${c}" stroke-width="${w}" ${dash?`stroke-dasharray="${dash}"`:''}/><polygon points="${x2},${y2} ${bx-uy*h*.45},${by+ux*h*.45} ${bx+uy*h*.45},${by-ux*h*.45}" fill="${c}"/>`;}
const T=(x,y,s,c='#222',sz=15,a='middle')=>`<text x="${x}" y="${y}" fill="${c}" font-size="${sz}" font-weight="700" text-anchor="${a}" stroke="#fff" stroke-width="3" paint-order="stroke">${s}</text>`;
const hatch=(x1,x2,y)=>{let s=`<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="#334" stroke-width="2"/>`;for(let x=x1+4;x<x2;x+=12)s+=`<line x1="${x}" y1="${y}" x2="${x-8}" y2="${y+8}" stroke="#334" stroke-width="1"/>`;return s;};
const SV=(w,h,s)=>`<svg class="fig" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" font-family="BIZ UDGothic,Meiryo,sans-serif">${s}</svg>`;
const W={
 decomp:{title:'力の分解を動かしてみよう',ctl:[['F','力の大きさ F〔N〕',2,20,1,10],['th','角度 θ〔°〕',0,90,5,30]],
  draw(v){const k=11,O=[50,250],F=v.F*k,t=RAD(v.th),fx=F*Math.cos(t),fy=F*Math.sin(t);
   let s=`<line x1="20" y1="250" x2="330" y2="250" stroke="#999"/><line x1="50" y1="275" x2="50" y2="20" stroke="#999"/>`+T(335,255,'x','#666',13,'start')+T(55,18,'y','#666',13,'start');
   s+=`<line x1="${50+fx}" y1="250" x2="${50+fx}" y2="${250-fy}" stroke="#999" stroke-dasharray="4 3"/><line x1="50" y1="${250-fy}" x2="${50+fx}" y2="${250-fy}" stroke="#999" stroke-dasharray="4 3"/>`;
   s+=svgArrow(50,250,50+fx,250,PK,2.5,'6 4')+svgArrow(50,250,50,250-fy,PK,2.5,'6 4')+svgArrow(50,250,50+fx,250-fy,PK,4);
   if(v.th>0&&v.th<90)s+=`<path d="M${50+36} 250 A36 36 0 0 0 ${50+36*Math.cos(t)} ${250-36*Math.sin(t)}" fill="none" stroke="#334"/>`+T(50+52*Math.cos(t/2),250-52*Math.sin(t/2)+5,v.th+'°','#334',13);
   s+=T(50+fx+8,250-fy-8,'F','#D6006F',17,'start')+T(50+fx/2,272,'Fcosθ',PK,14)+T(44,250-fy/2,'Fsinθ',PK,14,'end');
   return SV(360,290,s);},
  info(v){const c=v.F*Math.cos(RAD(v.th)),s=v.F*Math.sin(RAD(v.th));return `水平成分　Fcos${v.th}°＝${v.F}×cos${v.th}°＝<span class="big">${r2(c)} N</span><br>鉛直成分　Fsin${v.th}°＝${v.F}×sin${v.th}°＝<span class="big">${r2(s)} N</span><br><small>θ を大きくすると水平成分は小さく，鉛直成分は大きくなります。θ＝0°と90°のときも確かめよう。</small>`;}},
 floor:{title:'斜めに引くと垂直抗力はどうなる？',ctl:[['F','引く力 F〔N〕',0,40,1,20],['th','角度 θ〔°〕',0,80,5,30]],
  draw(v){const m=5,g=9.8,t=RAD(v.th),N=Math.max(0,m*g-v.F*Math.sin(t)),k=2.4;
   let s=hatch(20,340,190)+`<rect x="110" y="130" width="100" height="60" fill="#fff" stroke="#334" stroke-width="2"/>`+T(158,180,'5.0kg','#222',13);
   const px=210,py=160,L=v.F*k;s+=svgArrow(px,py,px+L*Math.cos(t),py-L*Math.sin(t),PK,4)+T(px+L*Math.cos(t)+8,py-L*Math.sin(t)-4,'F',PK,16,'start');
   s+=svgArrow(px,py,px+L*Math.cos(t),py,PK,2,'5 4')+svgArrow(px,py,px,py-L*Math.sin(t),PK,2,'5 4');
   s+=svgArrow(175,160,175,160+m*g*k,PK,3)+T(183,160+m*g*k,'mg',PK,15,'start');
   s+=svgArrow(135,190,135,190-N*k,PK,3)+T(127,190-N*k+14,'N',PK,16,'end');
   return SV(360,300,s);},
  info(v){const N=5*9.8-v.F*Math.sin(RAD(v.th));return N<0?'<span class="big" style="color:#d6455d">物体が床から浮き上がります！</span>（Fsinθ が mg より大きい）':`鉛直方向のつりあい　N＋Fsinθ＝mg<br>N＝49－${v.F}×sin${v.th}°＝<span class="big">${r2(N)} N</span><br><small>θ を大きくすると，上向きの分力 Fsinθ がふえて，N は小さくなります。</small>`;}},
 slope:{title:'斜面の角度を変えて，重力の分け方を見てみよう',ctl:[['th','斜面の角度 θ〔°〕',5,70,5,30],['m','質量 m〔kg〕',1,3,0.5,2]],
  draw(v){const t=RAD(v.th),O=[30,250],L=290,base=L*Math.cos(t),H=L*Math.sin(t);
   const sc=Math.min(1,200/Math.max(H,1));const b=base*sc,h=H*sc;
   let s=hatch(10,350,250)+`<polygon points="30,250 ${30+b},250 ${30+b},${250-h}" fill="#f2f2f2" stroke="#334" stroke-width="2"/>`;
   const ux=Math.cos(t),uy=-Math.sin(t),nx=-Math.sin(t),ny=-Math.cos(t);const cx=30+b*0.62,cy=250-h*0.62,w=46,hh=30;
   const p=(a,c)=>[cx+ux*a+nx*c,cy+uy*a+ny*c];const P=[p(-w/2,0),p(w/2,0),p(w/2,hh),p(-w/2,hh)];
   s+=`<polygon points="${P.map(q=>q.join(',')).join(' ')}" fill="#fff" stroke="#334" stroke-width="2"/>`;
   const G=p(0,hh/2),mg=v.m*9.8*3.6;
   s+=svgArrow(G[0],G[1],G[0],G[1]+mg,PK,3.5)+T(G[0]-6,G[1]+mg+2,'mg',PK,15,'end');
   const a=mg*Math.sin(t),c=mg*Math.cos(t);
   s+=svgArrow(G[0],G[1],G[0]-ux*a,G[1]-uy*a,PK,2,'5 4')+svgArrow(G[0],G[1],G[0]-nx*c,G[1]-ny*c,PK,2,'5 4');
   s+=T(G[0]-ux*a-10,G[1]-uy*a,'mgsinθ',PK,13,'end')+T(G[0]-nx*c+8,G[1]-ny*c-4,'mgcosθ',PK,13,'start');
   const B=p(-6,0);s+=svgArrow(B[0],B[1],B[0]+nx*c,B[1]+ny*c,PK,3)+T(B[0]+nx*c-6,B[1]+ny*c-4,'N',PK,16,'end');
   s+=`<path d="M70 250 A40 40 0 0 0 ${30+40*Math.cos(t)} ${250-40*Math.sin(t)}" fill="none" stroke="#334"/>`+T(30+58*Math.cos(t/2),250-58*Math.sin(t/2)+5,v.th+'°','#334',13);
   return SV(360,300,s);},
  info(v){const mg=v.m*9.8,t=RAD(v.th);return `重力　mg＝${v.m}×9.8＝${r2(mg)} N<br>斜面に平行（下向き）　mgsin${v.th}°＝<span class="big">${r2(mg*Math.sin(t))} N</span><br>斜面に垂直　mgcos${v.th}°＝<span class="big">${r2(mg*Math.cos(t))} N</span>（＝垂直抗力 N）<br><small>なめらかな斜面をすべり下りる加速度は a＝gsinθ＝<b>${r2(9.8*Math.sin(t))} m/s²</b>。角度を大きくすると，すべらせる力 mgsinθ が大きくなります。</small>`;}},
 fma:{title:'F＝ma を動かしてみよう',ctl:[['F','力 F〔N〕',1,20,1,6],['m','質量 m〔kg〕',0.5,10,0.5,2]],
  draw(v){const a=v.F/v.m,w=40+v.m*12;let s=hatch(10,350,200)+`<rect x="${130-w/2}" y="${200-w*0.7}" width="${w}" height="${w*0.7}" fill="#fff" stroke="#334" stroke-width="2"/>`+T(130,200-w*0.35+5,v.m+'kg','#222',13);
   s+=svgArrow(130+w/2,200-w*0.35,130+w/2+v.F*7,200-w*0.35,PK,4)+T(130+w/2+v.F*7+6,200-w*0.35+5,'F',PK,16,'start');
   const L=Math.min(200,a*12);s+=`<g>${svgArrow(130-w/2,200-w*0.7-28,130-w/2+L,200-w*0.7-28,BL,6)}</g>`+T(130-w/2,200-w*0.7-40,'a','#1F6FB2',16,'start');
   return SV(360,230,s);},
  info(v){return `a＝F÷m＝${v.F}÷${v.m}＝<span class="big">${r2(v.F/v.m)} m/s²</span><br><small>力を大きくすると加速度は大きく，質量を大きくすると加速度は小さくなります。</small>`;}},
 relv1:{title:'相対速度を動かしてみよう（Aから見るとBはどう動く？）',ctl:[['vA','Aの速度 v<sub>A</sub>〔km/h〕（＋が東向き）',-100,100,10,40],['vB','Bの速度 v<sub>B</sub>〔km/h〕（＋が東向き）',-100,100,10,60],['obs','見る人（0＝地面に立つ人，1＝Aに乗った人）',0,1,1,1]],
  draw(v){const k=1.5,P=4,obs=v.obs==1,fA=obs?0:v.vA,fB=obs?v.vB-v.vA:v.vB,fG=obs?-v.vA:0;
   const mv=(f,body,x0)=>{const dx=f*k;return `<g transform="translate(${x0},0)"><g>${body}${dx?`<animateTransform attributeName="transform" type="translate" from="${-dx/2} 0" to="${dx/2} 0" dur="${P}s" repeatCount="indefinite"/>`:''}</g></g>`;};
   const car=(y,c,l)=>`<rect x="-26" y="${y-16}" width="52" height="22" rx="5" fill="${c}" stroke="#334" stroke-width="1.5"/><circle cx="-14" cy="${y+7}" r="5" fill="#334"/><circle cx="14" cy="${y+7}" r="5" fill="#334"/><text x="0" y="${y}" font-size="13" font-weight="700" text-anchor="middle" fill="#fff">${l}</text>`;
   let posts='';for(let x=-60;x<=440;x+=60)posts+=`<line x1="${x}" y1="22" x2="${x}" y2="40" stroke="#4a8a3a" stroke-width="3"/><circle cx="${x}" cy="18" r="9" fill="#7cbf5e"/>`;
   const pd=fG?Math.abs(60/(fG*k/P)).toFixed(2):0;
   let s=`<defs><clipPath id="rv1c"><rect x="0" y="0" width="380" height="130"/></clipPath></defs><g clip-path="url(#rv1c)"><rect x="0" y="40" width="380" height="80" fill="#eef0f3"/>`;
   s+=`<g>${posts}${fG?`<animateTransform attributeName="transform" type="translate" from="0 0" to="${fG>0?60:-60} 0" dur="${pd}s" repeatCount="indefinite"/>`:''}</g>`;
   s+=`<line x1="0" y1="80" x2="380" y2="80" stroke="#fff" stroke-width="3" stroke-dasharray="18 12"/>`;
   s+=mv(fA,car(66,'#555','A'),190)+mv(fB,car(106,PK,'B'),190)+`</g>`;
   s+=T(8,148,obs?'Aに乗った人から見た動き（Aは止まって見える）':'地面から見た動き','#334',13,'start');
   const O=190,q=1.3,yA=185,yB=215,yR=250;
   s+=`<line x1="${O}" y1="165" x2="${O}" y2="262" stroke="#bbb"/>`+T(372,176,'東 →','#777',12,'end');
   s+=svgArrow(O,yA,O+v.vA*q,yA,'#555',3)+T(O+v.vA*q+(v.vA>=0?6:-6),yA+5,'v<tspan font-size="10" dy="4">A</tspan>','#555',13,v.vA>=0?'start':'end');
   s+=svgArrow(O,yB,O+v.vB*q,yB,'#555',3)+T(O+v.vB*q+(v.vB>=0?6:-6),yB+5,'v<tspan font-size="10" dy="4">B</tspan>','#555',13,v.vB>=0?'start':'end');
   s+=`<line x1="${O+v.vA*q}" y1="${yA}" x2="${O+v.vA*q}" y2="${yR}" stroke="${PK}" stroke-dasharray="3 3"/><line x1="${O+v.vB*q}" y1="${yB}" x2="${O+v.vB*q}" y2="${yR}" stroke="${PK}" stroke-dasharray="3 3"/>`;
   const r=v.vB-v.vA;s+=r?svgArrow(O+v.vA*q,yR,O+v.vB*q,yR,PK,4.5):`<circle cx="${O+v.vA*q}" cy="${yR}" r="5" fill="${PK}"/>`;
   s+=T(O+(v.vA+v.vB)*q/2,yR+20,'相対速度 v<tspan font-size="10" dy="4">AB</tspan>',PK,13);
   return SV(380,280,s);},
  info(v){const r=v.vB-v.vA,d=r>0?'東向き':'西向き';const f=x=>x<0?'（'+x+'）':x;
   return `v<sub>AB</sub>＝v<sub>B</sub>－v<sub>A</sub>＝${f(v.vB)}－${f(v.vA)}＝<span class="big">${r>0?'＋':''}${r} km/h</span><br>`+(r?`→ Aから見ると，Bは<b>${d}に${Math.abs(r)} km/h</b>で動いて見えます。`:'→ Aから見ると，Bは<b>止まって</b>見えます。')+
   `<br><small>「見る人」を1にすると，Aは止まって見え，まわりの木は逆向きに流れて見えます。ピンクの矢印は「Aの矢印の先 → Bの矢印の先」です。</small>`;}},
 relv2:{title:'電車から見た雨のふり方を動かしてみよう',ctl:[['vt','電車の速さ〔m/s〕',0,30,1,10],['vr','雨の落ちる速さ〔m/s〕',4,20,1,10]],
  draw(v){const dx=-v.vt/v.vr*40;let st='';for(let i=-4;i<10;i++)for(let j=-4;j<6;j++){const x=i*26+j*dx,y=j*40;st+=`<line x1="${x}" y1="${y}" x2="${x-v.vt/v.vr*14}" y2="${y+14}" stroke="${BL}" stroke-width="2"/>`;}
   const dur=(40/(v.vr*6)).toFixed(2);
   let s=`<defs><clipPath id="rv2c"><rect x="20" y="40" width="160" height="150" rx="8"/></clipPath></defs><rect x="10" y="30" width="180" height="170" rx="12" fill="#f6f6f6" stroke="#334" stroke-width="2"/>`;
   s+=`<g clip-path="url(#rv2c)"><rect x="20" y="40" width="160" height="150" fill="#e8f2fb"/><g transform="translate(40,40)"><g>${st}<animateTransform attributeName="transform" type="translate" from="0 0" to="${dx} 40" dur="${dur}s" repeatCount="indefinite"/></g></g></g>`;
   s+=T(100,220,'電車の窓から見た雨','#334',13)+svgArrow(60,250,60+Math.max(v.vt,0.1)*3,250,'#111',3)+T(64,272,'電車の進む向き','#111',12,'start');
   const O=[300,40],q=7,ry=v.vr*q,rx=-v.vt*q;
   s+=svgArrow(O[0],O[1],O[0],O[1]+ry,BL,3)+T(O[0]+8,O[1]+ry/2,'雨','#1F6FB2',13,'start');
   if(v.vt)s+=svgArrow(O[0],O[1]+ry,O[0]+rx,O[1]+ry,'#555',2.5,'6 4')+T(O[0]+rx/2,O[1]+ry+18,'－電車','#555',12);
   s+=svgArrow(O[0],O[1],O[0]+rx,O[1]+ry,PK,4.5)+T(O[0]+rx/2-8,O[1]+ry/2,'見える雨',PK,13,'end');
   const a=Math.atan2(v.vt,v.vr);if(v.vt)s+=`<path d="M${O[0]} ${O[1]+30} A30 30 0 0 1 ${O[0]-30*Math.sin(a)} ${O[1]+30*Math.cos(a)}" fill="none" stroke="#334"/>`;
   return SV(380,285,s);},
  info(v){const r=Math.hypot(v.vt,v.vr),a=Math.atan2(v.vt,v.vr)*180/Math.PI;
   return `電車から見た雨の速さ＝√(${v.vt}²＋${v.vr}²)＝<span class="big">${r2(r)} m/s</span><br>鉛直方向からのかたむき　<span class="big">${Math.round(a)}°</span>（tanθ＝${v.vt}÷${v.vr}）<br><small>電車から見ると，雨の速度に「電車と逆向きの速度」が加わります。電車を速くすると，雨はますます斜めにふって見えます。電車が止まると（0 m/s），雨はまっすぐ下にふります。</small>`;}},
 boat:{title:'川を渡る船を動かしてみよう（川はば60m）',ctl:[['vb','静水での船の速さ〔m/s〕',1,10,0.5,4],['vr','川の流れの速さ〔m/s〕',0,6,0.5,3],['th','船首の向き（下流側の岸からの角度）〔°〕',30,150,5,90]],
  draw(v){const t=RAD(v.th),ux=v.vb*Math.cos(t)+v.vr,uy=v.vb*Math.sin(t),Y0=230,Y1=50,Hp=Y0-Y1,X0=150;
   const tm=60/uy,drift=ux*tm,px=Hp/60;let ex=X0+drift*px;
   let s=`<rect x="0" y="${Y1}" width="380" height="${Hp}" fill="#dcebf7"/>`+hatch(0,380,Y0)+`<line x1="0" y1="${Y1}" x2="380" y2="${Y1}" stroke="#334" stroke-width="2"/>`;
   for(const yy of [90,150,200])s+=svgArrow(290,yy,290+v.vr*12,yy,'#7aa9d6',2);s+=T(330,72,'流れ','#3A7CC0',12);
   let clip=1;if(ex>370)clip=(370-X0)/(ex-X0);if(ex<10)clip=(10-X0)/(ex-X0);
   s+=`<line x1="${X0}" y1="${Y0}" x2="${X0+(ex-X0)*clip}" y2="${Y0-Hp*clip}" stroke="${PK}" stroke-dasharray="5 4" stroke-width="1.5"/>`;
   const q=16;s+=svgArrow(X0,Y0,X0+v.vb*Math.cos(t)*q,Y0-v.vb*Math.sin(t)*q,'#111',3.5);
   s+=svgArrow(X0+v.vb*Math.cos(t)*q,Y0-v.vb*Math.sin(t)*q,X0+ux*q,Y0-uy*q,BL,2.5,'6 4');
   s+=svgArrow(X0,Y0,X0+ux*q,Y0-uy*q,PK,4.5);
   const dur=Math.min(8,Math.max(2,tm/4)).toFixed(1);
   s+=`<g><polygon points="0,-14 7,6 -7,6" fill="#fff" stroke="#334" stroke-width="1.5" transform="rotate(${90-v.th})"/><animateMotion dur="${dur}s" repeatCount="indefinite" path="M${X0} ${Y0} L${X0+(ex-X0)*clip} ${Y0-Hp*clip}"/></g>`;
   s+=T(10,270,'黒：船の速度　青：流れ　ピンク：岸から見た速度','#334',12,'start');
   return SV(380,280,s);},
  info(v){const t=RAD(v.th),ux=v.vb*Math.cos(t)+v.vr,uy=v.vb*Math.sin(t),tm=60/uy,dr=ux*tm;
   return `岸から見た速さ＝<span class="big">${r2(Math.hypot(ux,uy))} m/s</span><br>渡る時間＝60÷(${v.vb}×sin${v.th}°)＝<span class="big">${r2(tm)} s</span><br>流される距離＝<span class="big">${r2(dr)} m</span>`+(Math.abs(dr)<0.5?'（真向かいに着く！）':dr<0?'（上流側に着く）':'（下流側）')+
   `<br><small>渡る時間を決めるのは「岸に垂直な成分」だけです。船首を真向かい（90°）に向けると一番早く渡れます。真向かいに着きたいときは，船首を上流側に向けて流れを打ち消します。</small>`;}},
 circ:{title:'等速円運動を動かしてみよう（質量0.40kg）',ctl:[['r','半径 r〔m〕',0.2,1.0,0.1,0.8],['w','角速度 ω〔rad/s〕',1,6,0.5,3]],
  draw(v){const C=[190,168],R=v.r*158,vv=v.r*v.w,a=v.r*v.w*v.w,T0=2*Math.PI/v.w,lv=Math.min(140,vv*32),la=Math.min(R-12,12+a*7);
   let s=`<circle cx="${C[0]}" cy="${C[1]}" r="${R}" fill="none" stroke="#999" stroke-dasharray="5 4" stroke-width="1.5"/><circle cx="${C[0]}" cy="${C[1]}" r="3.5" fill="#222"/>`+T(C[0]-10,C[1]+18,'O','#222',13);
   s+=`<g><animateTransform attributeName="transform" type="rotate" from="0 ${C[0]} ${C[1]}" to="-360 ${C[0]} ${C[1]}" dur="${T0.toFixed(2)}s" repeatCount="indefinite"/>`+
    `<line x1="${C[0]}" y1="${C[1]}" x2="${C[0]+R}" y2="${C[1]}" stroke="#bbb" stroke-width="1.2"/>`+
    svgArrow(C[0]+R,C[1],C[0]+R,C[1]-lv,'#111',3.5)+svgArrow(C[0]+R,C[1],C[0]+R-la,C[1],PK,3.5)+
    `<circle cx="${C[0]+R}" cy="${C[1]}" r="9" fill="#fff" stroke="#222" stroke-width="2"/></g>`;
   s+=T(10,342,'黒：速度 v（接線方向）　ピンク：加速度 a（中心向き）','#334',12,'start');
   return SV(380,350,s);},
  info(v){const vv=v.r*v.w,a=v.r*v.w*v.w;
   return `速さ v＝rω＝${v.r}×${v.w}＝<span class="big">${r2(vv)} m/s</span><br>加速度 a＝rω²＝<span class="big">${r2(a)} m/s²</span>（中心向き）<br>周期 T＝2π／ω＝<span class="big">${r2(2*Math.PI/v.w)} s</span><br>向心力 F＝ma＝0.40×${r2(a)}＝<span class="big">${r2(0.4*a)} N</span><br><small>ωを2倍にすると，vは2倍，aとFは4倍になります。rを2倍にすると，v・a・Fはどれも2倍です。</small>`;}},
 cone:{title:'円すい振り子を動かしてみよう（質量0.20kg）',ctl:[['th','糸と鉛直のなす角 θ〔°〕',20,75,5,60],['l','糸の長さ l〔m〕',0.2,1.0,0.1,0.5]],
  draw(v){const t=RAD(v.th),P=[190,30];let L=v.l*240;if(L*Math.sin(t)>170)L=170/Math.sin(t);const r=L*Math.sin(t),cy=P[1]+L*Math.cos(t),b=Math.max(8,r*0.25),T0=2*Math.PI*Math.sqrt(v.l*Math.cos(t)/9.8);
   const xs=[],ys=[];for(let i=0;i<=36;i++){const q=i/36*2*Math.PI;xs.push((P[0]+r*Math.cos(q)).toFixed(1));ys.push((cy+b*Math.sin(q)).toFixed(1));}
   const an=(at,arr)=>`<animate attributeName="${at}" values="${arr.join(';')}" dur="${T0.toFixed(2)}s" repeatCount="indefinite"/>`;
   let s=hatch(130,250,P[1])+`<ellipse cx="${P[0]}" cy="${cy}" rx="${r}" ry="${b}" fill="none" stroke="#999" stroke-dasharray="5 4" stroke-width="1.5"/>`+
    `<line x1="${P[0]}" y1="${P[1]}" x2="${P[0]}" y2="${cy}" stroke="#999" stroke-dasharray="3 3"/>`;
   const B=[P[0]+r,cy],mg=45,Sx=-mg*Math.tan(t);
   s+=`<line x1="${P[0]}" y1="${P[1]}" x2="${B[0]}" y2="${B[1]}" stroke="#ccc" stroke-width="1.2"/>`+svgArrow(B[0],B[1],B[0],B[1]+mg,PK,3)+svgArrow(B[0],B[1],B[0]+Sx,B[1]-mg,PK,3)+svgArrow(B[0],B[1],B[0]+Sx,B[1],PK,2.5,'6 4');
   s+=T(B[0]+14,B[1]+mg,'mg',PK,13,'start')+T(B[0]+Sx-6,B[1]-mg,'S',PK,13,'end')+T(B[0]+Sx/2,B[1]+18,'向心力',PK,12);
   s+=`<line x1="${P[0]}" y1="${P[1]}" x2="${xs[0]}" y2="${ys[0]}" stroke="#222" stroke-width="1.8">${an('x2',xs)}${an('y2',ys)}</line><circle cx="${xs[0]}" cy="${ys[0]}" r="8" fill="#fff" stroke="#222" stroke-width="2">${an('cx',xs)}${an('cy',ys)}</circle>`;
   return SV(380,300,s);},
  info(v){const t=RAD(v.th),r=v.l*Math.sin(t),w=Math.sqrt(9.8/(v.l*Math.cos(t)));
   return `半径 r＝l sinθ＝<span class="big">${r2(r)} m</span><br>張力 S＝mg／cosθ＝<span class="big">${r2(0.2*9.8/Math.cos(t))} N</span><br>角速度 ω＝√(g／l cosθ)＝<span class="big">${r2(w)} rad/s</span>　周期 T＝<span class="big">${r2(2*Math.PI/w)} s</span><br><small>重力 mg と張力 S の合力（水平・中心向き）が向心力です。θを大きくすると速く回ります。周期は「l cosθ（つり下げ点からの高さ）」だけで決まります。</small>`;}},
 vloop:{title:'ループを1周できるか確かめよう（なめらかなレール）',ctl:[['h','はじめの高さ h〔m〕',0.2,3.0,0.1,1.2],['r','ループの半径 r〔m〕',0.2,0.8,0.05,0.4]],
  draw(v){const k=80,G=250,X0=20,Xb=170,O=[270,G-v.r*k],R=v.r*k,H=v.h*k;
   let s=`<path d="M${X0} ${G-H} Q ${X0+60} ${G} ${Xb} ${G} L 370 ${G}" fill="none" stroke="#222" stroke-width="2.5"/>`+hatch(0,380,G+2)+
    `<circle cx="${O[0]}" cy="${O[1]}" r="${R}" fill="none" stroke="#222" stroke-width="2.5"/><circle cx="${X0+6}" cy="${G-H-8}" r="8" fill="#fff" stroke="#222" stroke-width="2"/>`+
    `<line x1="8" y1="${G}" x2="8" y2="${G-H}" stroke="#555"/>`+T(12,G-H/2,'h','#333',14,'start');
   const hl=v.h<=v.r?v.h:(v.h>=2.5*v.r?2*v.r:(2*v.h+v.r)/3);
   let ang=v.h>=2.5*v.r?Math.PI*2:(hl<=v.r?Math.acos(1-hl/v.r):Math.PI-Math.acos(hl/v.r-1));
   const ex=O[0]+R*Math.sin(ang),ey=O[1]+R*Math.cos(ang);
   if(v.h>=2.5*v.r)s+=`<circle cx="${O[0]}" cy="${O[1]}" r="${R}" fill="none" stroke="${PK}" stroke-width="4"/>`;
   else s+=`<path d="M${O[0]} ${O[1]+R} A ${R} ${R} 0 ${ang>Math.PI?1:0} 0 ${ex.toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="${PK}" stroke-width="4"/><circle cx="${ex}" cy="${ey}" r="6" fill="${PK}"/>`;
   s+=`<line x1="20" y1="${G-2.5*v.r*k}" x2="200" y2="${G-2.5*v.r*k}" stroke="${BL}" stroke-dasharray="6 4"/>`+T(22,G-2.5*v.r*k-6,'h＝2.5r',BL,12,'start');
   return SV(380,290,s);},
  info(v){const ok=v.h>=2.5*v.r-1e-9,vt2=2*9.8*(v.h-2*v.r);
   if(ok)return `<span class="big">1周できる！</span><br>最高点の速さ v＝√(2g(h－2r))＝<span class="big">${r2(Math.sqrt(Math.max(0,vt2)))} m/s</span><br>最高点で必要な最小の速さ √(gr)＝${r2(Math.sqrt(9.8*v.r))} m/s<br><small>最高点で mv²／r ≧ mg（N≧0）となる条件から，h ≧ 2.5r＝${r2(2.5*v.r)} m です。</small>`;
   const hl=v.h<=v.r?v.h:(2*v.h+v.r)/3;
   return `<span class="big">1周できない</span>（h＜2.5r＝${r2(2.5*v.r)} m）<br>`+(v.h<=v.r?`高さ ${r2(hl)} m まで上がって，もどってきます。`:`高さ <span class="big">${r2(hl)} m</span> の点でレールからはなれます（N＝0）。`)+`<br><small>1周するには，最高点で重力だけでは足りないくらいの速さ（v≧√(gr)）が必要です。</small>`;}},
 dv:{title:'Δθ を小さくすると Δv はどこを向く？',ctl:[['dth','2点の間の角 Δθ〔°〕',5,90,5,60]],
  draw(v){const C=[120,165],R=95,d=v.dth,a1=-d/2,a2=d/2,L=70,P=a=>[C[0]+R*Math.cos(RAD(a)),C[1]-R*Math.sin(RAD(a))],tg=a=>[-Math.sin(RAD(a)),-Math.cos(RAD(a))];
   let s=`<circle cx="${C[0]}" cy="${C[1]}" r="${R}" fill="none" stroke="#999" stroke-dasharray="5 4" stroke-width="1.5"/><circle cx="${C[0]}" cy="${C[1]}" r="3.5" fill="#222"/>`+T(C[0]-12,C[1]+16,'O','#222',13);
   for(const [a,lb] of [[a1,'v₁'],[a2,'v₂']]){const p=P(a),t=tg(a);s+=`<line x1="${C[0]}" y1="${C[1]}" x2="${p[0]}" y2="${p[1]}" stroke="#ccc"/>`+svgArrow(p[0],p[1],p[0]+t[0]*L*0.7,p[1]+t[1]*L*0.7,'#111',3)+`<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="#fff" stroke="#222" stroke-width="2"/>`+T(p[0]+t[0]*L*0.7+14,p[1]+t[1]*L*0.7,lb,'#111',13);}
   const Q=[300,250],e1=[Q[0]+tg(a1)[0]*L*1.6,Q[1]+tg(a1)[1]*L*1.6],e2=[Q[0]+tg(a2)[0]*L*1.6,Q[1]+tg(a2)[1]*L*1.6];
   s+=svgArrow(Q[0],Q[1],e1[0],e1[1],'#111',3)+svgArrow(Q[0],Q[1],e2[0],e2[1],'#111',3)+svgArrow(e1[0],e1[1],e2[0],e2[1],PK,4)+T(e1[0]+16,e1[1]+4,'v₁','#111',13)+T(e2[0]-4,e2[1]-10,'v₂','#111',13);
   const m=[(e1[0]+e2[0])/2,(e1[1]+e2[1])/2];s+=`<line x1="${m[0]+40}" y1="${m[1]}" x2="${m[0]-50}" y2="${m[1]}" stroke="${BL}" stroke-dasharray="4 4"/>`+T(m[0]+4,m[1]-12,'Δv',PK,14);
   s+=`<line x1="${P(0)[0]+30}" y1="${C[1]}" x2="${C[0]}" y2="${C[1]}" stroke="${BL}" stroke-dasharray="4 4"/>`+T(10,325,'青の点線：2点のまん中から中心へ向かう向き','#334',12,'start');
   return SV(380,335,s);},
  info(v){const t=RAD(v.dth),ex=2*Math.sin(t/2),ap=t;
   return `Δv の大きさ（v＝1 のとき）：<span class="big">${ex.toFixed(3)}</span><br>おうぎ形の弧 vΔθ：<span class="big">${ap.toFixed(3)}</span>　（ずれ ${(Math.abs(ap-ex)/ex*100).toFixed(1)}％）<br><small>ピンクの Δv は，いつも青の点線（2点のまん中から中心へ向かう向き）と平行です。Δθ を小さくすると2点は1つの点に近づくので，その点での速度の変化（加速度）は中心向きになります。大きさも vΔθ に近づくので，a＝vΔθ／Δt＝vω です。</small>`;}},
 shm:{title:'等速円運動の影が単振動になることを見よう',ctl:[['A','振幅 A（円の半径）〔m〕',0.2,1.0,0.1,0.8],['w','角振動数 ω〔rad/s〕',1,6,0.5,2]],
  draw(v){const C=[120,170],R=v.A*110,X=300,T0=2*Math.PI/v.w,dur=T0.toFixed(2)+'s';
   let s=`<circle cx="${C[0]}" cy="${C[1]}" r="${R}" fill="none" stroke="#999" stroke-dasharray="5 4" stroke-width="1.5"/><circle cx="${C[0]}" cy="${C[1]}" r="3" fill="#222"/>`+
    `<line x1="${X}" y1="40" x2="${X}" y2="300" stroke="#222" stroke-width="2"/><line x1="${X-8}" y1="${C[1]}" x2="${X+8}" y2="${C[1]}" stroke="#222"/>`+T(X+14,C[1]+5,'O','#222',12,'start')+
    `<line x1="${X-8}" y1="${C[1]-R}" x2="${X+8}" y2="${C[1]-R}" stroke="#888"/><line x1="${X-8}" y1="${C[1]+R}" x2="${X+8}" y2="${C[1]+R}" stroke="#888"/>`+T(X+14,C[1]-R+5,'A','#666',12,'start')+T(X+14,C[1]+R+5,'－A','#666',12,'start');
   s+=`<g><animateTransform attributeName="transform" type="rotate" from="0 ${C[0]} ${C[1]}" to="-360 ${C[0]} ${C[1]}" dur="${dur}" repeatCount="indefinite"/><line x1="${C[0]}" y1="${C[1]}" x2="${C[0]+R}" y2="${C[1]}" stroke="#bbb"/><circle cx="${C[0]+R}" cy="${C[1]}" r="8" fill="#fff" stroke="#222" stroke-width="2"/></g>`;
   const ys=[];for(let i=0;i<=40;i++)ys.push((C[1]-R*Math.sin(i/40*2*Math.PI)).toFixed(1));
   s+=`<circle cx="${X}" cy="${C[1]}" r="9" fill="${PK}"><animate attributeName="cy" values="${ys.join(';')}" dur="${dur}" repeatCount="indefinite"/></circle>`;
   s+=`<line x1="${C[0]+R}" y1="${C[1]}" x2="${X}" y2="${C[1]}" stroke="${PK}" stroke-dasharray="4 4"><animate attributeName="y1" values="${ys.join(';')}" dur="${dur}" repeatCount="indefinite"/><animate attributeName="y2" values="${ys.join(';')}" dur="${dur}" repeatCount="indefinite"/><animate attributeName="x1" values="${Array.from({length:41},(_,i)=>(C[0]+R*Math.cos(i/40*2*Math.PI)).toFixed(1)).join(';')}" dur="${dur}" repeatCount="indefinite"/></line>`;
   s+=T(10,325,'左：等速円運動　右（ピンク）：その影＝単振動','#334',12,'start');
   return SV(380,335,s);},
  info(v){return `周期 T＝2π／ω＝<span class="big">${r2(2*Math.PI/v.w)} s</span><br>速さの最大値 Aω＝<span class="big">${r2(v.A*v.w)} m/s</span>（中心）<br>加速度の最大値 Aω²＝<span class="big">${r2(v.A*v.w*v.w)} m/s²</span>（端）<br><small>影は中心で一番速く，端で止まって向きを変えます。円の半径を変えても，ω が同じなら周期は同じです。</small>`;}},
 spr:{title:'ばね振り子の周期を確かめよう',ctl:[['m','おもりの質量 m〔kg〕',0.1,2.0,0.1,0.5],['k','ばね定数 k〔N/m〕',5,100,5,20]],
  draw(v){const T0=2*Math.PI*Math.sqrt(v.m/v.k),dur=T0.toFixed(2)+'s',X0=200,A=60,bw=30+v.m*20;
   const xs=[];for(let i=0;i<=40;i++)xs.push((X0+A*Math.cos(i/40*2*Math.PI)).toFixed(1));
   const coil=x=>{let p=`M30 150`;const n=12;for(let i=1;i<=n;i++){p+=` L${(30+(x-30)*i/n).toFixed(1)} ${150+(i%2?-12:12)}`;}return p+` L${x} 150`;};
   let s=`<line x1="30" y1="100" x2="30" y2="190" stroke="#334" stroke-width="3"/>`+hatch(30,370,180+0)+`<line x1="${X0}" y1="95" x2="${X0}" y2="185" stroke="#999" stroke-dasharray="4 4"/>`+T(X0,88,'O（自然の長さ）','#666',11);
   s+=`<path d="${coil(X0+A)}" fill="none" stroke="#222" stroke-width="2"><animate attributeName="d" values="${xs.map(x=>coil(+x)).join(';')}" dur="${dur}" repeatCount="indefinite"/></path>`;
   s+=`<rect x="${X0+A}" y="${180-bw}" width="${bw}" height="${bw}" fill="#fff" stroke="#222" stroke-width="2"><animate attributeName="x" values="${xs.join(';')}" dur="${dur}" repeatCount="indefinite"/></rect>`;
   s+=T(190,240,'T＝'+r2(T0)+' s','#D6006F',20);
   return SV(380,270,s);},
  info(v){const T0=2*Math.PI*Math.sqrt(v.m/v.k);return `周期 T＝2π√(m／k)＝2π√(${v.m}÷${v.k})＝<span class="big">${r2(T0)} s</span><br><small>おもりを重くする（m 大）とゆっくり，かたいばね（k 大）にすると速く振動します。m を4倍にすると周期は2倍です。振幅を変えても周期は変わりません。</small>`;}},
 pnd:{title:'単振り子の周期を確かめよう',ctl:[['l','糸の長さ l〔m〕',0.1,2.0,0.1,1.0],['g','重力加速度 g〔m/s²〕',1.6,20,0.2,9.8]],
  draw(v){const T0=2*Math.PI*Math.sqrt(v.l/v.g),dur=T0.toFixed(2)+'s',P=[190,30],L=40+v.l*110,th=0.3;
   const ang=[];for(let i=0;i<=40;i++)ang.push(th*Math.cos(i/40*2*Math.PI));
   const bx=ang.map(a=>(P[0]+L*Math.sin(a)).toFixed(1)),by=ang.map(a=>(P[1]+L*Math.cos(a)).toFixed(1));
   const an=(at,arr)=>`<animate attributeName="${at}" values="${arr.join(';')}" dur="${dur}" repeatCount="indefinite"/>`;
   let s=hatch(130,250,P[1])+`<line x1="${P[0]}" y1="${P[1]}" x2="${P[0]}" y2="${P[1]+L+15}" stroke="#bbb" stroke-dasharray="4 4"/>`;
   s+=`<line x1="${P[0]}" y1="${P[1]}" x2="${bx[0]}" y2="${by[0]}" stroke="#222" stroke-width="1.8">${an('x2',bx)}${an('y2',by)}</line><circle cx="${bx[0]}" cy="${by[0]}" r="10" fill="#fff" stroke="#222" stroke-width="2">${an('cx',bx)}${an('cy',by)}</circle>`;
   s+=T(300,280,'T＝'+r2(T0)+' s','#D6006F',20);
   return SV(380,300,s);},
  info(v){const T0=2*Math.PI*Math.sqrt(v.l/v.g);return `周期 T＝2π√(l／g)＝<span class="big">${r2(T0)} s</span><br><small>長さを4倍にすると周期は2倍。g を 1.6（月面くらい）にすると，ゆっくり振れます。おもりの質量は式に入っていません。</small>`;}},
 orb:{title:'人工衛星の軌道の高さと，速さ・周期の関係を見よう',ctl:[['n','軌道の半径 r（地球の半径 R の何倍）',1,8,0.5,2]],
  draw(v){const C=[190,165],Rp=22,r=Rp*v.n*0.85+ (v.n==1?2:0),T1=Math.sqrt(v.n**3)*1.5,dur=T1.toFixed(2)+'s';
   let s=`<circle cx="${C[0]}" cy="${C[1]}" r="${Rp}" fill="#CFE3F5" stroke="#222" stroke-width="1.5"/>`+T(C[0],C[1]+4,'地球','#222',10);
   s+=`<circle cx="${C[0]}" cy="${C[1]}" r="${r}" fill="none" stroke="#999" stroke-dasharray="5 4"/>`;
   s+=`<g><animateTransform attributeName="transform" type="rotate" from="0 ${C[0]} ${C[1]}" to="-360 ${C[0]} ${C[1]}" dur="${dur}" repeatCount="indefinite"/><rect x="${C[0]+r-6}" y="${C[1]-6}" width="12" height="12" fill="#fff" stroke="#222" stroke-width="2"/><line x1="${C[0]+r-14}" y1="${C[1]}" x2="${C[0]+r+14}" y2="${C[1]}" stroke="#222" stroke-width="2"/></g>`;
   s+=T(10,325,'ゆっくり回るほど周期が長い（アニメは実際より速い）','#334',12,'start');
   return SV(380,335,s);},
  info(v){const g=9.8,R=6.4e6,r=v.n*R,vv=Math.sqrt(g*R*R/r),T0=2*Math.PI*r/vv;
   return `速さ v＝√(gR²／r)＝<span class="big">${(vv/1000).toFixed(1)} km/s</span><br>周期 T＝2πr／v＝<span class="big">${(T0/3600).toFixed(1)} 時間</span><br><small>r を4倍にすると，速さは1／2倍，周期は8倍になります（T²∝r³）。r＝R（地表すれすれ）の速さ 7.9km/s が第一宇宙速度です。r≒6.6R で周期が約24時間（静止衛星）になります。</small>`;}},
 launch:{title:'真上に打ち上げた物体がどこまで上がるか見よう',ctl:[['v','打ち上げの速さ v₀〔km/s〕',1,13,0.5,8]],
  draw(v){const g=9.8,R=6.4e6,v0=v.v*1000,k=v0*v0/(2*g*R),esc=k>=1,rmax=esc?Infinity:R/(1-k);
   const X=150,Y0=290,Rp=60,sc=Rp,top=30,ypos=r=>Math.max(top,Y0-Rp-(r/R-1)*sc);
   const sf=Y0-Rp,RR=Rp*1.7,hw=Rp*1.6,sg=RR-Math.sqrt(RR*RR-hw*hw);let s=`<path d="M${X-hw} ${sf+sg} A${RR} ${RR} 0 0 1 ${X+hw} ${sf+sg}" fill="#CFE3F5" stroke="#222" stroke-width="1.5"/>`+T(X,sf+40,'地球','#222',12);
   for(let i=1;i<=4;i++){const y=Y0-Rp-i*sc;if(y<top)break;s+=`<line x1="${X-40}" y1="${y}" x2="${X+40}" y2="${y}" stroke="#ddd"/>`+T(X+46,y+4,'高さ '+i+'R','#888',11,'start');}
   const surf=Y0-Rp;let dur,vals;
   if(esc){vals=[surf,top-20];dur='2.5s';s+=T(250,60,'もどってこない！','#D6006F',16);}
   else{const yt=ypos(rmax);dur=(1.2+Math.min(3,(rmax/R-1))*0.8).toFixed(2)+'s';vals=[];for(let i=0;i<=40;i++){const u=Math.sin(i/40*Math.PI);vals.push((surf-(surf-yt)*u).toFixed(1));}
     if(rmax/R-1>4.4)s+=T(250,60,'図の外まで上がる','#D6006F',14);else s+=`<line x1="${X-30}" y1="${yt}" x2="${X+30}" y2="${yt}" stroke="#D6006F" stroke-dasharray="4 3"/>`+T(X-34,yt+4,'最高点','#D6006F',11,'end');}
   s+=`<circle cx="${X}" cy="${surf}" r="7" fill="#fff" stroke="#222" stroke-width="2"><animate attributeName="cy" values="${vals.join(';')}" dur="${dur}" repeatCount="indefinite"/></circle>`;
   return SV(380,335,s);},
  info(v){const g=9.8,R=6.4e6,v0=v.v*1000,k=v0*v0/(2*g*R);
   if(k>=1)return `v₀ が第二宇宙速度 √(2gR)＝<span class="big">11.2 km/s</span> 以上なので，地球の引力をふり切って<b>もどってきません</b>。<br><small>地表での力学的エネルギー K＋U が0以上になっています。</small>`;
   const h=R*k/(1-k),hm=v0*v0/(2*g);
   return `最高点の高さ（万有引力で計算）：<span class="big">${(h/1000).toFixed(0)} km</span><br>mgh で計算した高さ v₀²／2g：${(hm/1000).toFixed(0)} km<br><small>(1／2)v₀²＝gR(1－R／r) から求めます。高く上がるほど引力が弱くなるので，mgh の式より高く上がります。速さを 11.2km/s に近づけると，最高点はどんどん高くなります。</small>`;}},
 kep:{title:'だ円軌道で，近日点で速く遠日点でおそいことを見よう',ctl:[['e','だ円のつぶれぐあい（離心率 e）',0,0.8,0.1,0.6]],
  draw(v){const a=140,e=v.e,b=a*Math.sqrt(1-e*e),C=[190,150],F=[C[0]+a*e,C[1]],N=120,xs=[],ys=[];
   const pos=M=>{let E=M;for(let i=0;i<30;i++)E=E-(E-e*Math.sin(E)-M)/(1-e*Math.cos(E));return [C[0]+a*Math.cos(E),C[1]-b*Math.sin(E)];};
   for(let i=0;i<=N;i++){const p=pos(i/N*2*Math.PI);xs.push(p[0].toFixed(1));ys.push(p[1].toFixed(1));}
   const sec=(m0,m1)=>{let d=`M${F[0]} ${F[1]}`;for(let i=0;i<=12;i++){const p=pos(m0+(m1-m0)*i/12);d+=` L${p[0].toFixed(1)} ${p[1].toFixed(1)}`;}return `<path d="${d} Z" fill="#D6006F" fill-opacity="0.25" stroke="none"/>`;};
   let s=`<ellipse cx="${C[0]}" cy="${C[1]}" rx="${a}" ry="${b}" fill="none" stroke="#999" stroke-dasharray="5 4"/>`+sec(-0.25,0.25)+sec(Math.PI-0.25,Math.PI+0.25);
   s+=`<circle cx="${F[0]}" cy="${F[1]}" r="12" fill="#F7C948" stroke="#222"/>`+T(F[0],F[1]+4,'太陽','#222',9);
   s+=`<circle cx="${xs[0]}" cy="${ys[0]}" r="7" fill="#fff" stroke="#222" stroke-width="2"><animate attributeName="cx" values="${xs.join(';')}" dur="6s" repeatCount="indefinite"/><animate attributeName="cy" values="${ys.join(';')}" dur="6s" repeatCount="indefinite"/></circle>`;
   s+=T(10,325,'ピンク：同じ時間に通る面積（どちらも同じ広さ）','#334',12,'start');
   return SV(380,335,s);},
  info(v){const e=v.e,rt=(1+e)/(1-e);
   return `近日点の距離：遠日点の距離＝<span class="big">1 ： ${r2((1+e)/(1-e))}</span><br>近日点の速さ は 遠日点の速さ の <span class="big">${r2(rt)} 倍</span><br><small>r₁v₁＝r₂v₂（面積速度一定）なので，距離が近いほど速く動きます。e＝0 のときは円になり，速さはいつも同じです。</small>`;}},
 wave:{title:'進む波と媒質の動きを見よう',ctl:[['lam','波長 λ〔m〕',0.5,3.0,0.5,2.0],['f','振動数 f〔Hz〕',0.5,2.0,0.25,1.0]],
  draw(v){const X0=20,Y0=150,S=80,A=55,N=36,W=340,dur=(1/v.f).toFixed(3)+'s';
   const path=ph=>{let d='';for(let i=0;i<=120;i++){const x=i/120*W,xm=x/S;d+=(i?' L':'M')+(X0+x).toFixed(1)+' '+(Y0-A*Math.sin(2*Math.PI*(ph-xm/v.lam))).toFixed(1);}return d;};
   const fr=[];for(let k=0;k<=N;k++)fr.push(path(k/N));
   let s=`<line x1="${X0}" y1="${Y0}" x2="${X0+W}" y2="${Y0}" stroke="#bbb"/>`;
   for(let m=0;m<=4;m++)s+=`<line x1="${X0+m*S}" y1="${Y0+4}" x2="${X0+m*S}" y2="${Y0-4}" stroke="#888"/>`+T(X0+m*S,Y0+20,m+'m','#888',10);
   s+=`<path d="${fr[0]}" fill="none" stroke="#1F4E9C" stroke-width="2.5"><animate attributeName="d" values="${fr.join(';')}" dur="${dur}" repeatCount="indefinite"/></path>`;
   const xp=1.5,ys=[];for(let k=0;k<=N;k++)ys.push((Y0-A*Math.sin(2*Math.PI*(k/N-xp/v.lam))).toFixed(1));
   s+=`<line x1="${X0+xp*S}" y1="${Y0-A-10}" x2="${X0+xp*S}" y2="${Y0+A+10}" stroke="#D6006F" stroke-dasharray="3 3"/><circle cx="${X0+xp*S}" cy="${ys[0]}" r="8" fill="#D6006F"><animate attributeName="cy" values="${ys.join(';')}" dur="${dur}" repeatCount="indefinite"/></circle>`;
   s+=T(10,300,'ピンクの点（媒質）は上下に動くだけ。波形だけが右へ進みます。','#334',12,'start');
   return SV(380,310,s);},
  info(v){return `周期 T＝1／f＝<span class="big">${r2(1/v.f)} s</span><br>波の速さ v＝fλ＝<span class="big">${r2(v.f*v.lam)} m/s</span><br><small>ピンクの点が1回上下する（T 秒）間に，山はちょうど1波長 λ 進みます。だから v＝λ／T＝fλ です。</small>`;}},
 longi:{title:'縦波の疎と密を見よう',ctl:[['amp','媒質のゆれの大きさ',0.1,0.4,0.05,0.3]],
  draw(v){const X0=20,N=24,W=340,dx=W/N,lam=W/2,A=dx*v.amp*2.6,F=36,dur='2.4s',Y1=90,Y2=210;
   let s=`<line x1="${X0}" y1="${Y2}" x2="${X0+W}" y2="${Y2}" stroke="#bbb"/>`+T(X0,Y1-45,'縦波（媒質は左右にゆれる）','#334',12,'start')+T(X0,Y2-70,'横波のように表したもの（右へのずれ→上）','#334',12,'start');
   for(let i=0;i<=N;i++){const x0=X0+i*dx,xs=[],ys=[];for(let k=0;k<=F;k++){const d=Math.sin(2*Math.PI*(k/F-(i*dx)/lam));xs.push((x0+A*d).toFixed(1));ys.push((Y2-45*d).toFixed(1));}
    s+=`<circle cx="${xs[0]}" cy="${Y1}" r="5" fill="${i==6?'#D6006F':'#1F4E9C'}"><animate attributeName="cx" values="${xs.join(';')}" dur="${dur}" repeatCount="indefinite"/></circle>`;
    s+=`<circle cx="${x0}" cy="${ys[0]}" r="3.5" fill="${i==6?'#D6006F':'#1F4E9C'}"><animate attributeName="cy" values="${ys.join(';')}" dur="${dur}" repeatCount="indefinite"/></circle>`;}
   return SV(380,300,s);},
  info(v){return `上の点が<b>集まったところが密</b>，<b>まばらなところが疎</b>です。<br><small>下のグラフで，右下がりに x 軸を横切るところが密，右上がりに横切るところが疎になっているのを確かめましょう。ピンクの点は1つの媒質で，左右にゆれるだけで進みません。</small>`;}},
 pulse:{title:'2つのパルスの重ね合わせを見よう',ctl:[['hb','パルスBの高さ（下向きはマイナス）〔目盛り〕',-3,3,1,1]],
  draw(v){const Y0=160,u=20,F=48,dur='4s',X0=20,W=340,ha=2;
   const tri=(c,h)=>x=>Math.max(0,1-Math.abs(x-c)/(2*u))*h*u;
   const frame=k=>{const t=k/F,ca=X0+60+t*220,cb=X0+W-60-t*220,fa=tri(ca,ha),fb=tri(cb,v.hb);let d='';for(let i=0;i<=170;i++){const x=X0+i*2;d+=(i?' L':'M')+x+' '+(Y0-fa(x)-fb(x)).toFixed(1);}return d;};
   const fr=[];for(let k=0;k<=F;k++)fr.push(frame(k));
   let s='';for(let i=0;i<=17;i++)s+=`<line x1="${X0+i*u}" y1="${Y0-80}" x2="${X0+i*u}" y2="${Y0+80}" stroke="#eee"/>`;for(let j=-4;j<=4;j++)s+=`<line x1="${X0}" y1="${Y0+j*u}" x2="${X0+W}" y2="${Y0+j*u}" stroke="#eee"/>`;
   s+=`<line x1="${X0}" y1="${Y0}" x2="${X0+W}" y2="${Y0}" stroke="#888"/>`;
   s+=`<path d="${fr[0]}" fill="none" stroke="#D6006F" stroke-width="2.5"><animate attributeName="d" values="${fr.join(';')}" dur="${dur}" repeatCount="indefinite"/></path>`;
   s+=T(X0,40,'A（高さ2）→','#1F4E9C',13,'start')+T(X0+W,40,'← B（高さ'+v.hb+'）','#1F4E9C',13,'end');
   return SV(380,270,s);},
  info(v){const m=2+v.hb;return `頂点が重なったときの変位：2＋(${v.hb})＝<span class="big">${m} 目盛り</span><br><small>重なった所の変位は足し算（y＝y₁＋y₂）。Bを －2 にすると，ちょうど打ち消しあって一瞬平らになります。すれ違ったあとは，どちらももとの形のまま進みます。</small>`;}},
 stand:{title:'定常波ができるようすを見よう',ctl:[['lam','波長 λ〔目盛り〕',2,6,1,4]],
  draw(v){const X0=20,W=340,u=W/12,Y0=150,A=35,F=40,dur='3s';
   const mk=(sg,col)=>{const fr=[];for(let k=0;k<=F;k++){let d='';for(let i=0;i<=120;i++){const x=i/120*12;const y=sg===0?2*A*Math.sin(2*Math.PI*x/v.lam)*Math.cos(2*Math.PI*k/F):A*Math.sin(2*Math.PI*(x/v.lam-sg*k/F));d+=(i?' L':'M')+(X0+x*u).toFixed(1)+' '+(Y0-y).toFixed(1);}fr.push(d);}
     return `<path d="${fr[0]}" fill="none" stroke="${col}" stroke-width="${sg===0?2.8:1.3}" ${sg===0?'':'stroke-dasharray="5 4"'}><animate attributeName="d" values="${fr.join(';')}" dur="${dur}" repeatCount="indefinite"/></path>`;};
   let s=`<line x1="${X0}" y1="${Y0}" x2="${X0+W}" y2="${Y0}" stroke="#bbb"/>`;
   for(let x=0;x<=12+1e-9;x+=v.lam/2)s+=`<circle cx="${X0+x*u}" cy="${Y0}" r="4" fill="#D6006F"/>`+T(X0+x*u,Y0+95,'節','#D6006F',11);
   s+=mk(1,'#1F4E9C')+mk(-1,'#2E8B57')+mk(0,'#D6006F');
   s+=T(10,290,'青：右へ進む波　緑：左へ進む波　ピンク：合成波（定常波）','#334',12,'start');
   return SV(380,300,s);},
  info(v){return `節と節の間隔＝λ／2＝<span class="big">${r2(v.lam/2)} 目盛り</span><br>腹の振幅＝もとの波の <span class="big">2倍</span><br><small>ピンクの合成波は左右に進まず，その場で大きくなったり小さくなったりします。節の点はまったく動きません。</small>`;}},
 interf:{title:'2つの波源の干渉を見よう',ctl:[['lam','波長 λ〔cm〕',1,3,0.5,2],['ph','波源Bの位相（0：同位相，1：逆位相）',0,1,1,0]],
  draw(v){const C=[190,165],d=6,S=22,A=[C[0]-d/2*S,C[1]],B=[C[0]+d/2*S,C[1]],R=170,dur='1.2s',lm=v.lam*S;
   let s=`<defs><clipPath id="icl"><rect x="10" y="10" width="360" height="290"/></clipPath></defs><g clip-path="url(#icl)">`;
   const rings=(P,ph)=>{let g='';const n=Math.ceil(R/lm)+1;for(let k=0;k<n;k++){const r0=(k+(ph?0.5:0))*lm;g+=`<circle cx="${P[0]}" cy="${P[1]}" r="${r0}" fill="none" stroke="#7f9fd6" stroke-width="1.2"><animate attributeName="r" values="${r0};${r0+lm}" dur="${dur}" repeatCount="indefinite"/></circle>`;}return g;};
   s+=rings(A,0)+rings(B,v.ph);
   const D=d*S,hyp=dl=>{const a=Math.abs(dl)/2,c=D/2;if(a>=c)return '';if(a<1e-6)return `<line x1="${C[0]}" y1="10" x2="${C[0]}" y2="300" stroke="#D6006F" stroke-width="2" stroke-dasharray="6 4"/>`;const b=Math.sqrt(c*c-a*a);let p='';for(let i=-40;i<=40;i++){const t=i/40*2.6,x=C[0]+Math.sign(dl)*a*Math.cosh(t),y=C[1]+b*Math.sinh(t);p+=(p?' L':'M')+x.toFixed(1)+' '+y.toFixed(1);}return `<path d="${p}" fill="none" stroke="#D6006F" stroke-width="2" stroke-dasharray="6 4"/>`;};
   let n=0;for(let k=-10;k<=10;k++){const dl=(k+(v.ph?0:0.5))*lm;if(Math.abs(dl)<D){s+=hyp(dl);n++;}}
   s+=`</g><circle cx="${A[0]}" cy="${A[1]}" r="5" fill="#222"/><circle cx="${B[0]}" cy="${B[1]}" r="5" fill="#222"/>`+T(A[0],A[1]+20,'A','#222',12)+T(B[0],B[1]+20,'B','#222',12);
   this._n=n;return SV(380,310,s);},
  info(v){const d=6,lam=v.lam;let n=0;for(let k=-20;k<=20;k++){const dl=(k+(v.ph?0:0.5))*lam;if(Math.abs(dl)<d-1e-9)n++;}
   return `AB＝6.0cm，λ＝${v.lam}cm<br>節線（ピンクの点線）の数：<span class="big">${n} 本</span><br><small>${v.ph?'逆位相なので，ABの垂直二等分線（経路差0）が節線になります。':'同位相なので，ABの垂直二等分線（経路差0）は腹線です。'}波長を短くすると，節線が増えます。</small>`;}},
 snell:{title:'光の屈折と全反射を見よう',ctl:[['i','入射角 i〔°〕',0,89,1,40],['n1','光が来る側の屈折率 n₁',1.0,2.0,0.05,1.0],['n2','進む先の屈折率 n₂',1.0,2.0,0.05,1.5]],
  draw(v){const O=[190,160],L=140,ti=RAD(v.i),sr=v.n1*Math.sin(ti)/v.n2,tot=sr>1;
   let s=`<rect x="0" y="${O[1]}" width="380" height="150" fill="#e8f0fa"/><line x1="0" y1="${O[1]}" x2="380" y2="${O[1]}" stroke="#222" stroke-width="2"/><line x1="${O[0]}" y1="20" x2="${O[0]}" y2="300" stroke="#999" stroke-dasharray="5 4"/>`;
   s+=T(10,O[1]-10,'n₁＝'+v.n1.toFixed(2),'#334',13,'start')+T(10,O[1]+22,'n₂＝'+v.n2.toFixed(2),'#334',13,'start');
   const P=[O[0]-L*Math.sin(ti),O[1]-L*Math.cos(ti)];s+=svgArrow(P[0],P[1],O[0],O[1],'#E8A400',3);
   const Rf=[O[0]+L*Math.sin(ti),O[1]-L*Math.cos(ti)];s+=`<line x1="${O[0]}" y1="${O[1]}" x2="${Rf[0]}" y2="${Rf[1]}" stroke="#E8A400" stroke-width="${tot?3:1}" stroke-opacity="${tot?1:0.5}"/>`;
   if(!tot){const tr=Math.asin(sr),Q=[O[0]+L*Math.sin(tr),O[1]+L*Math.cos(tr)];s+=svgArrow(O[0],O[1],Q[0],Q[1],'#E8A400',3);}
   else s+=T(270,90,'全反射！','#D6006F',18);
   return SV(380,310,s);},
  info(v){const sr=v.n1*Math.sin(RAD(v.i))/v.n2;let t=`n₁ sin i＝${(v.n1*Math.sin(RAD(v.i))).toFixed(2)}<br>`;
   if(sr<=1)t+=`屈折角 r＝<span class="big">${(Math.asin(sr)*180/Math.PI).toFixed(0)}°</span><br>`;else t+=`sin r＝${sr.toFixed(2)}（1をこえる）→ <span class="big">全反射</span><br>`;
   if(v.n1>v.n2)t+=`臨界角 i₀＝<span class="big">${(Math.asin(v.n2/v.n1)*180/Math.PI).toFixed(0)}°</span>（sin i₀＝n₂／n₁）<br>`;
   return t+`<small>n₁＜n₂ のときは法線に近づき，n₁＞n₂ のときは法線から遠ざかります。n₁ を大きく（ガラス側から），n₂＝1.0（空気）にして入射角を大きくすると全反射が起こります。</small>`;}},
 beat:{title:'うなりを見よう',ctl:[['f1','おんさ1の振動数 f₁〔Hz〕',430,450,1,440],['f2','おんさ2の振動数 f₂〔Hz〕',430,450,1,444]],
  draw(v){const X0=20,W=340,df=Math.abs(v.f1-v.f2),car=60;let s='';
   const path=(fn,y0,a)=>{let d='';for(let i=0;i<=700;i++){const t=i/700;d+=(i?' L':'M')+(X0+t*W).toFixed(1)+' '+(y0-a*fn(t)).toFixed(1);}return d;};
   const w1=t=>Math.sin(2*Math.PI*(car+(v.f1-440)*0+0)*t+2*Math.PI*0*t), sum=t=>Math.sin(2*Math.PI*car*t)*Math.cos(Math.PI*df*t);
   s+=`<path d="${path(t=>Math.sin(2*Math.PI*car*t+Math.PI*df*t),60,22)}" fill="none" stroke="#1F4E9C" stroke-width="1"/>`+T(X0,30,'f₁','#1F4E9C',12,'start');
   s+=`<path d="${path(t=>Math.sin(2*Math.PI*car*t-Math.PI*df*t),130,22)}" fill="none" stroke="#2E8B57" stroke-width="1"/>`+T(X0,100,'f₂','#2E8B57',12,'start');
   s+=`<path d="${path(t=>2*sum(t),225,22)}" fill="none" stroke="#222" stroke-width="1"/>`;
   s+=`<path d="${path(t=>2*Math.abs(Math.cos(Math.PI*df*t)),225,22)}" fill="none" stroke="#D6006F" stroke-width="2" stroke-dasharray="5 4"/>`+T(X0,180,'和（1秒間）','#222',12,'start');
   s+=`<rect x="${X0}" y="170" width="3" height="110" fill="#D6006F"><animate attributeName="x" values="${X0};${X0+W}" dur="4s" repeatCount="indefinite"/></rect>`;
   return SV(380,290,s);},
  info(v){const df=Math.abs(v.f1-v.f2);return `1秒間のうなりの回数 f＝|${v.f1}－${v.f2}|＝<span class="big">${df} 回</span><br>`+(df?`うなりの周期 T＝1／${df}＝<span class="big">${+(1/df).toPrecision(2)} s</span><br>`:'<span class="big">うなりは聞こえません</span>（振動数が同じ）<br>')+`<small>図は横はば1秒分です（音の波の細かさは見やすくしてあります）。ピンクの点線の山の数が，1秒間のうなりの回数です。楽器の調律では，うなりが0になるように合わせます。</small>`;}},
 pipe:{title:'弦と気柱の固有振動を見よう',ctl:[['k','種類（0：弦，1：閉管，2：開管）',0,2,1,1],['m','m（何番目の振動か）',1,4,1,1],['L','長さ L〔m〕',0.2,1.0,0.05,0.5]],
  draw(v){const X0=30,W=300,Y0=150,F=16,h=50;const n=v.k==1?2*v.m-1:v.m;let s='';
   if(v.k==0)s+=`<line x1="${X0}" y1="${Y0-60}" x2="${X0}" y2="${Y0+60}" stroke="#222" stroke-width="4"/><line x1="${X0+W}" y1="${Y0-60}" x2="${X0+W}" y2="${Y0+60}" stroke="#222" stroke-width="4"/>`;
   else{s+=`<line x1="${X0}" y1="${Y0-h-8}" x2="${X0+W}" y2="${Y0-h-8}" stroke="#222" stroke-width="4"/><line x1="${X0}" y1="${Y0+h+8}" x2="${X0+W}" y2="${Y0+h+8}" stroke="#222" stroke-width="4"/>`;if(v.k==1)s+=`<line x1="${X0+W}" y1="${Y0-h-10}" x2="${X0+W}" y2="${Y0+h+10}" stroke="#222" stroke-width="7"/>`+T(X0+W+20,Y0+5,'底','#222',12);}
   const shape=x=>v.k==0?Math.sin(Math.PI*n*x):v.k==1?Math.cos(Math.PI/2*n*x):Math.cos(Math.PI*n*x);
   const fr=[];for(let j=0;j<=F;j++){let d='';const c=Math.cos(2*Math.PI*j/F);for(let i=0;i<=120;i++){const x=i/120;d+=(i?' L':'M')+(X0+x*W).toFixed(1)+' '+(Y0-h*c*shape(x)).toFixed(1);}fr.push(d);}
   s+=`<path d="${fr[0]}" fill="none" stroke="#1F4E9C" stroke-width="3"><animate attributeName="d" values="${fr.join(';')}" dur="1.2s" repeatCount="indefinite"/></path>`;
   for(let i=0;i<=600;i++){const x=i/600;if(Math.abs(shape(x))<0.006&&(i==0||Math.abs(shape((i-1)/600))>=Math.abs(shape(x))))s+=`<circle cx="${X0+x*W}" cy="${Y0}" r="5" fill="#D6006F"/>`;}
   s+=T(190,275,['弦（両端が節）','閉管（底が節，管口が腹）','開管（両端が腹）'][v.k],'#334',13);
   return SV(380,290,s);},
  info(v){const n=v.k==1?2*v.m-1:v.m,V=v.k==0?200:340,lam=v.k==1?4*v.L/n:2*v.L/n;return `${n}倍振動　波長 λ＝${v.k==1?'4L／'+n:'2L／'+n}＝<span class="big">${r2(lam)} m</span><br>振動数 f＝${v.k==0?'v':'V'}／λ＝<span class="big">${Math.round(V/lam)} Hz</span>（${v.k==0?'弦を伝わる波の速さ v＝200m/s':'音の速さ V＝340m/s'}）<br><small>${v.k==1?'閉管は奇数倍の振動（1，3，5，…倍）だけです。':'すべての整数倍の振動があります。'}長さ L を長くすると，振動数は小さく（低い音に）なります。ピンクの点は節です。</small>`;}},
 dop:{title:'ドップラー効果を見よう',ctl:[['vs','音源の速さ v〔m/s〕（＋：観測者へ近づく）',-150,150,10,60],['vo','観測者の速さ u〔m/s〕（＋：音源へ近づく）',-150,150,10,0]],
  draw(v){const V=340,f=500,Y0=150,S=0.5,N=7,T0=0.5;let s='';const sx=150;
   for(let k=1;k<=N;k++){const t=k*T0*0.4;const cx=sx-v.vs*t*S*2.2/V*100,r=V*t*S*2.2/V*100;s+=`<circle cx="${cx.toFixed(1)}" cy="${Y0}" r="${r.toFixed(1)}" fill="none" stroke="#7f9fd6" stroke-width="1.3"/>`;}
   s+=`<rect x="${sx-12}" y="${Y0-8}" width="24" height="16" fill="#fff" stroke="#222" stroke-width="2"/>`+(v.vs?svgArrow(sx,Y0-25,sx+Math.sign(v.vs)*(20+Math.abs(v.vs)/4),Y0-25,'#222',3):'')+T(sx,Y0+35,'音源','#222',12);
   const ox=330;s+=`<circle cx="${ox}" cy="${Y0-12}" r="7" fill="#fff" stroke="#222" stroke-width="2"/><line x1="${ox}" y1="${Y0-5}" x2="${ox}" y2="${Y0+15}" stroke="#222" stroke-width="2"/>`+(v.vo?svgArrow(ox,Y0-30,ox-Math.sign(v.vo)*(20+Math.abs(v.vo)/4),Y0-30,'#222',3):'')+T(ox,Y0+35,'観測者','#222',12);
   return SV(380,300,s);},
  info(v){const V=340,f=500,fp=(V+v.vo)/(V-v.vs)*f,lam=(V-v.vs)/f;return `音源の前方の波長 λ′＝(V－v)／f＝<span class="big">${lam.toFixed(2)} m</span>（静止なら 0.68m）<br>聞こえる振動数 f′＝(V＋u)／(V－v)×f＝<span class="big">${Math.round(fp)} Hz</span>（もとは500Hz，V＝340m/s）<br><small>${fp>f+0.5?'もとの音より高く聞こえます。':fp<f-0.5?'もとの音より低く聞こえます。':'もとの音と同じ高さに聞こえます。'}音源が動くと波長が変わり，観測者が動くと出会う波の数が変わります。</small>`;}},
};
const WMAP={F3:['decomp'],F7:['floor'],F8:['slope'],F9:['slope'],M1:['fma'],M6:['floor'],M7:['slope'],M8:['slope'],K2:['boat'],K4:['relv1'],K5:['relv2'],K6:['boat'],C1:['circ'],C3:['dv','circ'],C4:['circ'],C7:['cone'],C11:['vloop'],C12:['vloop'],S1:['shm'],S2:['shm'],S6:['spr'],S7:['spr'],S11:['pnd'],S12:['pnd'],G1:['kep'],G14:['kep'],G6:['orb'],G9:['orb'],G8:['orb'],G11:['launch'],G12:['launch'],W1:['wave'],W2:['wave'],W5:['wave'],W7:['longi'],W9:['pulse'],W11:['stand'],W12:['stand'],H1:['interf'],H2:['interf'],H4:['interf'],H5:['interf'],H7:['snell'],H11:['snell'],H12:['snell'],H13:['snell'],A5:['beat'],A6:['beat'],A7:['pipe'],A10:['pipe'],A11:['pipe'],A13:['dop'],A14:['dop'],A15:['dop']};
function mountWidget(host,key){const w=W[key],v={};w.ctl.forEach(c=>v[c[0]]=c[5]);
  const box=H('<div class="wd"><div class="q" style="margin-top:0">🔧 '+w.title+'</div><div class="two"><div class="figbox"></div><div class="side"><div class="ctls"></div><div class="info" style="margin-top:8px"></div></div></div></div>');
  host.appendChild(box);const cb=$('.ctls',box),fb=$('.figbox',box),ib=$('.info',box);
  const rd=()=>{fb.innerHTML=w.draw(v);ib.innerHTML=w.info(v)};
  w.ctl.forEach(([k,lb,mn,mx,st,df,nm])=>{const sh=x=>nm?nm[Math.round((x-mn)/st)]:x;const r=H('<div style="margin:6px 0"><label>'+lb+'：<span class="big">'+sh(v[k])+'</span></label><br><input type="range" min="'+mn+'" max="'+mx+'" step="'+st+'" value="'+v[k]+'">'+(nm?'<div class="stepbtn"><button class="sub2 pv">◀ 前へ</button> <button class="pv2 nx2">次へ ▶</button></div>':'')+'</div>');
    const inp=$('input',r),sp=$('.big',r);const set=x=>{v[k]=+x;inp.value=x;sp.textContent=sh(+x);rd()};inp.oninput=()=>set(inp.value);
    if(nm){$('.pv',r).onclick=()=>set(Math.max(mn,v[k]-st));$('.nx2',r).onclick=()=>set(Math.min(mx,v[k]+st));}cb.appendChild(r)});
  rd();}
/* ===== 力の分解の図（ヒントで点線→成分の矢印が順に出る） ===== */
function axisFig(F,ang,ans){const O=[110,250],L=190,t=RAD(ang),ex=O[0]+L*Math.cos(t),ey=O[1]-L*Math.sin(t);
  let s=svgArrow(70,250,385,250,'#222',1.6)+svgArrow(110,285,110,20,'#222',1.6)+T(390,256,'x','#222',16,'start')+T(118,22,'y','#222',16,'start')+T(98,272,'O','#222',15,'end');
  s+=svgArrow(O[0],O[1],ex,ey,'#111',4.5)+T(ex+10,ey-6,F+'N','#111',16,'start');
  s+=`<path d="M${O[0]+48} ${O[1]} A48 48 0 0 0 ${O[0]+48*Math.cos(t)} ${O[1]-48*Math.sin(t)}" fill="none" stroke="#222" stroke-width="1.5"/>`+T(O[0]+68*Math.cos(t/2),O[1]-68*Math.sin(t/2)+6,ang+'°','#222',14);
  if(ans){s+=`<g class="an1"><line x1="${ex}" y1="${ey}" x2="${ex}" y2="${O[1]}" stroke="#555" stroke-width="1.5" stroke-dasharray="6 5"/><line x1="${ex}" y1="${ey}" x2="${O[0]}" y2="${ey}" stroke="#555" stroke-width="1.5" stroke-dasharray="6 5"/></g>`;
    s+=`<g class="an2" style="transform-origin:${O[0]}px ${O[1]}px">${svgArrow(O[0],O[1],ex,O[1],PK,4)}</g><g class="an3" style="transform-origin:${O[0]}px ${O[1]}px">${svgArrow(O[0],O[1],O[0],ey,PK,4)}</g>`;
    s+=`<g class="an4">${T((O[0]+ex)/2,O[1]+26,'x成分 F<tspan font-size="11" dy="4">x</tspan>',PK,16)}${T(O[0]-10,(O[1]+ey)/2,'y成分 F<tspan font-size="11" dy="4">y</tspan>',PK,16,'end')}</g>`;}
  return SV(410,300,s);}
function twoFig(ans){const O=[70,230],a=[O[0]+200,O[1]],b=[O[0],O[1]-150];
  let s=svgArrow(O[0],O[1],a[0],a[1],'#111',4)+svgArrow(O[0],O[1],b[0],b[1],'#111',4)+T(a[0],a[1]+26,'4.0N','#111',15)+T(b[0]-8,b[1]+6,'3.0N','#111',15,'end')+`<circle cx="${O[0]}" cy="${O[1]}" r="4" fill="#111"/>`;
  if(ans){s+=`<g class="an1"><line x1="${a[0]}" y1="${a[1]}" x2="${a[0]}" y2="${b[1]}" stroke="#555" stroke-width="1.5" stroke-dasharray="6 5"/><line x1="${b[0]}" y1="${b[1]}" x2="${a[0]}" y2="${b[1]}" stroke="#555" stroke-width="1.5" stroke-dasharray="6 5"/></g>`;
    s+=`<g class="an5" style="transform-origin:${O[0]}px ${O[1]}px">${svgArrow(O[0],O[1],a[0],b[1],PK,4.5)}</g><g class="an4">${T(a[0]+8,b[1]-4,'合力',PK,16,'start')}</g>`;}
  return SV(330,260,s);}
const SVGFIG={f3ex:a=>axisFig(10,30,a),f3r1:a=>axisFig(20,60,a),f3r3:a=>axisFig(10,45,a),f3r2:a=>twoFig(a)};

/* ===== 熱力学の動く図（熱と熱量・気体の法則・分子運動論・第一法則） ===== */
const OR='#E07B00', GAS='#e6f0fb';
const FRH=(a,b)=>`<span class="frh"><span>${a}</span><span>${b}</span></span>`;
const POP=(q,a)=>`<details class="pop"><summary>❓ ${q}</summary><div>${a}</div></details>`;
const S2=(x,d=2)=>{if(x===0)return '0';const e=Math.floor(Math.log10(Math.abs(x)));if(e>=-2&&e<4)return String(+x.toPrecision(d));const m=x/10**e;return m.toFixed(d-1)+'×10<sup>'+e+'</sup>';};
const flameS=(x,y,s=1)=>`<path d="M${x} ${y} q${-9*s} ${-12*s} 0 ${-26*s} q${9*s} ${14*s} 0 ${26*s}z" fill="#F7A21B" stroke="#C25E00" stroke-width="1"/>`;
const thermoS=(x,y,h,f)=>`<rect x="${x-5}" y="${y-h}" width="10" height="${h}" rx="5" fill="#fff" stroke="#333"/><rect x="${x-2.5}" y="${y-h*f}" width="5" height="${h*f}" fill="#d33"/><circle cx="${x}" cy="${y+6}" r="8" fill="#d33" stroke="#333"/>`;
const bar=(x,y,w,val,max,col,lab)=>{const L=Math.abs(val)/max*w;return `<rect x="${val>=0?x:x-L}" y="${y}" width="${L}" height="16" fill="${col}" opacity=".85"/>`+T(x+(val>=0?L+6:-L-6),y+13,lab,col,12,val>=0?'start':'end');};
const molecules=(x0,y0,w,h,n,spd,seed=1)=>{let s='';let r=seed;const rnd=()=>{r=(r*9301+49297)%233280;return r/233280};
  for(let i=0;i<n;i++){const ax=x0+6+rnd()*(w-12),ay=y0+6+rnd()*(h-12),bx=x0+6+rnd()*(w-12),by=y0+6+rnd()*(h-12),cx=x0+6+rnd()*(w-12),cy=y0+6+rnd()*(h-12);const d=(2.5/spd*(0.7+rnd()*0.6)).toFixed(2);
    s+=`<circle r="4" fill="#3a6ea5"><animate attributeName="cx" values="${ax.toFixed(0)};${bx.toFixed(0)};${cx.toFixed(0)};${ax.toFixed(0)}" dur="${d}s" repeatCount="indefinite"/><animate attributeName="cy" values="${ay.toFixed(0)};${by.toFixed(0)};${cy.toFixed(0)};${ay.toFixed(0)}" dur="${d}s" repeatCount="indefinite"/></circle>`;}return s;};
Object.assign(W,{
 heat1:{title:'熱を加えると何度上がる？（Q＝mcΔT）',ctl:[['mat','物質',0,3,1,0,['水（c＝4.2）','アルミニウム（c＝0.90）','鉄（c＝0.45）','銅（c＝0.38）']],['m','質量 m〔g〕',50,500,50,200],['Q','加える熱量 Q〔kJ〕',0,40,0.5,8.4]],
  draw(v){const c=[4.2,0.90,0.45,0.38][v.mat],dT=v.Q*1000/(v.m*c),T1=20+dT,f=Math.min(1,(T1+10)/130);let s='';
   const isW=v.mat==0,bw=60+v.m/500*80;
   if(isW)s+=`<path d="M${150-bw/2} 70 v140 h${bw} v-140" fill="none" stroke="#333" stroke-width="2.5"/><rect x="${150-bw/2+2}" y="${210-30-v.m/500*95}" width="${bw-4}" height="${28+v.m/500*95}" fill="#D6EBFA"/>`;
   else{const sz=30+v.m/500*60;s+=`<rect x="${150-sz/2}" y="${210-sz}" width="${sz}" height="${sz}" fill="#ccc" stroke="#333" stroke-width="2"/>`+T(150,205-sz/2+5,['','Al','Fe','Cu'][v.mat],'#333',14);}
   s+=`<rect x="110" y="212" width="80" height="8" fill="#555"/>`;const nf=Math.min(5,Math.ceil(v.Q/8));for(let i=0;i<nf;i++)s+=flameS(150+(i-(nf-1)/2)*16,252);
   if(v.Q>0)s+=svgArrow(150,262,150,226,OR,4)+T(185,248,'Q','#E07B00',15,'start');
   s+=thermoS(300,210,150,f)+T(300,40,T1>999?'とても高温':r2(T1)+'℃','#d33',15)+T(300,245,'はじめ20℃','#555',11);
   return SV(380,280,s);},
  info(v){const c=[4.2,0.90,0.45,0.38][v.mat],dT=v.Q*1000/(v.m*c);return `ΔT＝${FRH('Q','mc')}＝${FRH(v.Q*1000,v.m+'×'+c)}＝<span class="big">${r2(dT)} K</span><br>
   <small>同じ熱量でも，<b>比熱 c が小さいほど</b>，<b>質量 m が小さいほど</b>温度は大きく上がります。水は比熱が大きいので，温まりにくく冷めにくい物質です。</small>`+POP('比熱 c とは？','1gの物質の温度を1K（＝1℃）上げるのに必要な熱量です。水は4.2J/(g·K)なので，水1gを1K上げるのに4.2Jいります。')+POP('熱容量 C とは？','物体全体の温度を1K上げるのに必要な熱量で，C＝mc です。たとえば水200gなら C＝200×4.2＝840J/K です。');}},
 heatc:{title:'氷に熱を加え続けると？（加熱曲線）',ctl:[['Q','加えた熱量〔kJ〕',0,320,2,40]],
  draw(v){const m=100,seg=[[2.1*m*20/1000,'ice'],[340*m/1000,'melt'],[4.2*m*100/1000,'water'],[2300*m/1000,'boil'],[2.0*m*20/1000,'steam']];
   const pts=[[0,-20]];let q=0;const Tl=[-20,0,0,100,100,120];seg.forEach(([d],i)=>{q+=d;pts.push([q,Tl[i+1]]);});
   const X=x=>40+x/320*300,Y=t=>210-(t+20)/140*170;let s=svgArrow(40,210,355,210,'#222',1.5)+svgArrow(40,215,40,25,'#222',1.5)+T(355,228,'加えた熱量','#333',11,'end')+T(44,22,'温度〔℃〕','#333',11,'start');
   [[0,'0'],[100,'100']].forEach(([t,l])=>{s+=`<line x1="36" y1="${Y(t)}" x2="355" y2="${Y(t)}" stroke="#ccc" stroke-dasharray="4 4"/>`+T(32,Y(t)+4,l,'#333',11,'end');});
   s+=`<polyline points="${pts.map(p=>X(p[0])+','+Y(p[1])).join(' ')}" fill="none" stroke="#bbb" stroke-width="2"/>`;
   let Tn=-20,st=0,acc=0;const done=[[X(0),Y(-20)]];for(let i=0;i<seg.length;i++){const d=seg[i][0];if(v.Q<=acc+d){const f=(v.Q-acc)/d;Tn=Tl[i]+(Tl[i+1]-Tl[i])*f;st=i;done.push([X(v.Q),Y(Tn)]);break;}acc+=d;done.push([X(acc),Y(Tl[i+1])]);st=i;Tn=Tl[i+1];if(i==seg.length-1)st=5;}
   s+=`<polyline points="${done.map(p=>p.join(',')).join(' ')}" fill="none" stroke="${PK}" stroke-width="3.5"/><circle cx="${done[done.length-1][0]}" cy="${done[done.length-1][1]}" r="6" fill="${PK}"/>`;
   const lab=[['氷が温まる','mcΔT'],['とける（融解）','mL'],['水が温まる','mcΔT'],['沸騰（蒸発）','mL'],['水蒸気が温まる','mcΔT'],['すべて水蒸気','']];
   s+=T(200,262,lab[Math.min(st,5)][0]+(lab[Math.min(st,5)][1]?'　Q＝'+lab[Math.min(st,5)][1]:''),st%2?PK:'#1F6FB2',15);
   return SV(380,280,s);},
  info(v){const m=100,seg=[4.2,34,42,230,4];let acc=0,dt=0,dl=0;seg.forEach((d,i)=>{const u=Math.max(0,Math.min(d,v.Q-acc));if(i%2)dl+=u;else dt+=u;acc+=d;});
   return `氷100g（－20℃）に ${v.Q} kJ の熱を加えました。<br>温度を上げるのに使った熱（mcΔT）：<span class="big">${r2(dt)} kJ</span><br>状態を変えるのに使った熱（mL）：<span class="big" style="color:${PK}">${r2(dl)} kJ</span><br>
   <small>グラフが<b>水平な所</b>では，熱を加えても温度が上がりません。熱は分子どうしの結びつきを切るのに使われています（潜熱）。</small>`+POP('なぜ沸騰の区間はこんなに長いの？','水の蒸発熱（2.3×10³J/g）は氷の融解熱（3.4×10²J/g）の約7倍です。液体の分子をばらばらの気体にするには，とても大きなエネルギーがいるからです。')+POP('氷と水で傾きがちがうのはなぜ？','傾きは「熱を加えたときの温度の上がりやすさ」です。氷の比熱（2.1）は水（4.2）の半分なので，氷の区間は水の区間の2倍の急な傾きになります。');}},
 mix:{title:'熱いものを水に入れると？（熱量の保存）',ctl:[['m1','金属球（鉄）の質量〔g〕',50,400,10,200],['T1','金属球の温度〔℃〕',40,100,1,90],['m2','水の質量〔g〕',50,400,10,100],['t','時間（はじめ→熱平衡）',0,10,1,3]],
  draw(v){const c1=0.45,c2=4.2,C1=v.m1*c1,C2=v.m2*c2,T2=20,Tf=(C1*v.T1+C2*T2)/(C1+C2),e=Math.exp(-v.t/2.2);const a=Tf+(v.T1-Tf)*e,b=Tf+(T2-Tf)*e;
   const X=x=>40+x*30,Y=t=>200-t*1.6;let s=svgArrow(40,200,355,200,'#222',1.5)+svgArrow(40,205,40,20,'#222',1.5)+T(355,218,'時間','#333',11,'end')+T(44,18,'温度〔℃〕','#333',11,'start');
   let p1='',p2='';for(let i=0;i<=100;i++){const tt=i/10,ee=Math.exp(-tt/2.2);p1+=(i?' L':'M')+X(tt)+' '+Y(Tf+(v.T1-Tf)*ee);p2+=(i?' L':'M')+X(tt)+' '+Y(Tf+(T2-Tf)*ee);}
   s+=`<path d="${p1}" fill="none" stroke="#d33" stroke-width="2.5" stroke-dasharray="6 4"/><path d="${p2}" fill="none" stroke="#1F6FB2" stroke-width="2.5"/>`;
   s+=`<line x1="40" y1="${Y(Tf)}" x2="350" y2="${Y(Tf)}" stroke="${PK}" stroke-dasharray="3 3"/>`+T(352,Y(Tf)-4,r2(Tf)+'℃',PK,12,'end');
   s+=`<line x1="${X(v.t)}" y1="20" x2="${X(v.t)}" y2="200" stroke="#888"/><circle cx="${X(v.t)}" cy="${Y(a)}" r="5" fill="#d33"/><circle cx="${X(v.t)}" cy="${Y(b)}" r="5" fill="#1F6FB2"/>`;
   const lost=C1*(v.T1-a),gain=C2*(b-T2),mx=Math.max(1,C1*(v.T1-Tf));
   s+=T(40,236,'失った熱','#d33',12,'start')+bar(110,224,230,lost,mx,'#d33',r2(lost/1000)+'kJ')+T(40,262,'得た熱','#1F6FB2',12,'start')+bar(110,250,230,gain,mx,'#1F6FB2',r2(gain/1000)+'kJ');
   return SV(380,280,s);},
  info(v){const C1=v.m1*0.45,C2=v.m2*4.2,Tf=(C1*v.T1+C2*20)/(C1+C2);return `金属球（赤の点線）は冷え，水（青，はじめ20℃）は温まり，やがて同じ温度 <span class="big">${r2(Tf)} ℃</span> になります（熱平衡）。<br>
   どの時刻でも <b>金属球が失った熱＝水が得た熱</b> です（下の2本の棒が同じ長さ）。<br>式：${v.m1}×0.45×(${v.T1}－t)＝${v.m2}×4.2×(t－20)`+POP('なぜ水の温度はあまり変わらないの？','水の熱容量（m×4.2）は鉄（m×0.45）よりずっと大きいからです。同じ熱をやりとりしても，熱容量が大きい方は温度が少ししか変わりません。')+POP('熱平衡の温度の求め方','「失った熱＝得た熱」の式を立てて t について解きます。t＝(C₁T₁＋C₂T₂)／(C₁＋C₂) となり，熱容量で重みをつけた平均になります。');}},
 gas:{title:'ピストンを動かす・温める（pV＝nRT）',ctl:[['V','体積 V〔L〕',5,40,1,20],['T','絶対温度 T〔K〕',150,600,10,300]],
  draw(v){const n=1,R=8.31,p=n*R*v.T/(v.V*1e-3);const L=v.V/40*200;let s=`<path d="M40 60 h250 M40 180 h250 M40 60 v120" stroke="#222" stroke-width="3" fill="none"/><rect x="42" y="62" width="${L}" height="116" fill="${v.T>400?'#fbe3df':GAS}"/>`;
   s+=molecules(42,62,L,116,14,Math.sqrt(v.T/300),7);s+=`<rect x="${42+L}" y="62" width="10" height="116" fill="#999" stroke="#333"/><line x1="${52+L}" y1="120" x2="${52+L+60}" y2="120" stroke="#333" stroke-width="4"/>`;
   const pf=Math.min(1,p/5e5);s+=`<rect x="320" y="60" width="22" height="120" fill="#fff" stroke="#333"/><rect x="320" y="${180-120*pf}" width="22" height="${120*pf}" fill="${PK}"/>`+T(331,52,'圧力','#333',12);
   const X=x=>60+x/40*130,Y=y=>270-y/5e5*60;let c='';for(let x=4;x<=40;x+=0.5){const yy=n*R*v.T/(x*1e-3);if(yy<=5.2e5)c+=(c?' L':'M')+X(x)+' '+Y(yy);}
   s+=`<line x1="60" y1="270" x2="200" y2="270" stroke="#222"/><line x1="60" y1="270" x2="60" y2="205" stroke="#222"/>`+T(205,274,'V','#222',11,'start')+T(56,206,'p','#222',11,'end')+`<path d="${c}" fill="none" stroke="#888" stroke-dasharray="4 3"/><circle cx="${X(v.V)}" cy="${Y(Math.min(p,5.2e5))}" r="4" fill="${PK}"/>`+T(215,250,'p‐V図（点線は等温線）','#555',11,'start');
   return SV(380,285,s);},
  info(v){const p=8.31*v.T/(v.V*1e-3);return `1mol の気体：p＝${FRH('nRT','V')}＝${FRH('1×8.31×'+v.T,v.V+'×10<sup>－3</sup>')}＝<span class="big">${S2(p)} Pa</span><br>
   <small>・温度を変えずに体積を半分にすると，圧力は2倍（<b>ボイルの法則</b>）。<br>・体積を変えずに絶対温度を2倍にすると，圧力も2倍。圧力を変えずに温めると体積がふえる（<b>シャルルの法則</b>）。<br>・温度が高いほど分子が速く動き，壁に強く・たくさん当たるので圧力が大きくなります。</small>`+POP('1L は何 m³？','1L＝1000cm³＝1×10⁻³m³ です。状態方程式では体積は m³，温度は K（絶対温度）を使います。');}},
 piston:{title:'膨張・収縮とエネルギーの出入り（ΔU＝Q＋W）',ctl:[['k','変化の種類',0,3,1,1,['定積変化','定圧変化','等温変化','断熱変化']],['x','変化の大きさ（－：冷却・圧縮，＋：加熱・膨張）',-1,1,0.1,0.6]],
  calc(v){const n=1,R=8.31,T0=300,V0=24.9e-3,p0=n*R*T0/V0;let V1=V0,T1=T0;
   if(v.k==0)T1=T0*(1+0.5*v.x);else if(v.k==1){V1=V0*(1+0.5*v.x);T1=T0*(1+0.5*v.x);}else if(v.k==2)V1=V0*(1+0.5*v.x);else{V1=V0*(1+0.5*v.x);T1=T0*Math.pow(V0/V1,2/3);}
   const dU=1.5*n*R*(T1-T0);let Wd=0;if(v.k==1)Wd=p0*(V1-V0);else if(v.k==2)Wd=n*R*T0*Math.log(V1/V0);else if(v.k==3)Wd=-dU;return {n,R,T0,V0,p0,V1,T1,dU,Wd,Q:dU+Wd,p1:n*R*T1/V1};},
  draw(v){const c=this.calc(v);const sc=x=>x/(24.9e-3)*90;let s='';
   const L0=sc(c.V0),L1=sc(c.V1);s+=`<path d="M20 30 h200 M20 120 h200 M20 30 v90" stroke="#222" stroke-width="3" fill="none"/><rect x="22" y="32" width="${L1}" height="86" fill="${c.T1>c.T0+1?'#fbe3df':c.T1<c.T0-1?'#dfe9fb':GAS}"/>`;
   s+=`<rect x="${22+L0}" y="32" width="8" height="86" fill="none" stroke="#999" stroke-dasharray="4 3"/><rect x="${22+L1}" y="32" width="8" height="86" fill="#999" stroke="#333"/><line x1="${30+L1}" y1="75" x2="${30+L1+40}" y2="75" stroke="#333" stroke-width="3"/>`;
   if(v.k==0)s+=`<rect x="${30+L1}" y="28" width="6" height="14" fill="#333"/><rect x="${30+L1}" y="108" width="6" height="14" fill="#333"/>`;
   if(v.k==3)s+=`<rect x="16" y="24" width="${L1+20}" height="102" fill="none" stroke="#a87" stroke-width="2" stroke-dasharray="2 3"/>`+T(24,20,'断熱','#a87',11,'start');
   s+=T(22+L1/2,82,'T＝'+Math.round(c.T1)+'K','#333',12);
   if(Math.abs(c.Q)>1){const h=Math.min(40,10+Math.abs(c.Q)/60);s+=c.Q>0?svgArrow(70,125+h+4,70,124,OR,5):svgArrow(70,124,70,124+h+4,OR,5);s+=T(80,150,'Q','#E07B00',14,'start');}
   if(Math.abs(c.Wd)>1){const w=Math.min(50,12+Math.abs(c.Wd)/50),xx=40+L1+46;s+=c.Wd>0?svgArrow(xx,58,xx+w,58,BL,5):svgArrow(xx+w,58,xx,58,BL,5);s+=T(xx+w/2,50,c.Wd>0?'外へ仕事':'仕事をされる',BL,11);}
   const X=V=>228+(V/24.9e-3)*92,Y=p=>130-(p/1e5)*36;s+=`<line x1="240" y1="130" x2="372" y2="130" stroke="#222"/><line x1="240" y1="130" x2="240" y2="10" stroke="#222"/>`+T(374,134,'V','#222',11,'start')+T(236,14,'p','#222',11,'end');
   let path=[];for(let i=0;i<=30;i++){const f=i/30;let V,p;if(v.k==0){V=c.V0;p=c.p0+(c.p1-c.p0)*f;}else if(v.k==1){V=c.V0+(c.V1-c.V0)*f;p=c.p0;}else if(v.k==2){V=c.V0+(c.V1-c.V0)*f;p=c.n*c.R*c.T0/V;}else{V=c.V0+(c.V1-c.V0)*f;p=c.p0*Math.pow(c.V0/V,5/3);}path.push([X(V),Y(p)]);}
   if(v.k>0&&Math.abs(c.V1-c.V0)>1e-6)s+=`<polygon points="${X(c.V0)},130 ${path.map(q=>q.join(',')).join(' ')} ${X(c.V1)},130" fill="${c.Wd>0?PK:'#7fa6d6'}" opacity=".25"/>`;
   s+=`<polyline points="${path.map(q=>q.join(',')).join(' ')}" fill="none" stroke="#222" stroke-width="2.5"/><circle cx="${path[0][0]}" cy="${path[0][1]}" r="4" fill="#222"/><circle cx="${path[30][0]}" cy="${path[30][1]}" r="5" fill="${PK}"/>`+T(path[0][0]-6,path[0][1]-6,'A','#222',11,'end')+T(path[30][0]+6,path[30][1]-6,'B',PK,11,'start');
   const mx=Math.max(400,Math.abs(c.Q),Math.abs(c.dU),Math.abs(c.Wd));const by=175;s+=`<line x1="190" y1="${by-8}" x2="190" y2="${by+86}" stroke="#999"/>`;
   s+=T(20,by+13,'熱 Q','#E07B00',13,'start')+bar(190,by,120,c.Q,mx,OR,Math.round(c.Q)+'J');
   s+=T(20,by+41,'内部エネルギー ΔU','#2E8B57',13,'start')+bar(190,by+28,120,c.dU,mx,'#2E8B57',Math.round(c.dU)+'J');
   s+=T(20,by+69,'した仕事 W′','#1F6FB2',13,'start')+bar(190,by+56,120,c.Wd,mx,BL,Math.round(c.Wd)+'J');
   return SV(380,270,s);},
  info(v){const c=this.calc(v),Q=Math.round(c.Q),U=Math.round(c.dU),Wd=Math.round(c.Wd);const nm=['定積変化','定圧変化','等温変化','断熱変化'][v.k];
   const msg=['体積が変わらないので仕事は0。<b>熱はすべて内部エネルギーの変化</b>になります（Q＝ΔU）。','圧力一定で体積が変わります。<b>熱の一部は内部エネルギーに，残りは外への仕事</b>になります（Q＝ΔU＋pΔV）。','温度が変わらないので ΔU＝0。<b>もらった熱はすべて外への仕事</b>になります（Q＝W′）。','熱の出入りがないので Q＝0。<b>外へ仕事をした分だけ内部エネルギーが減り</b>，温度が下がります（圧縮すると温度が上がります）。'][v.k];
   return `<b>${nm}</b>（単原子分子 1mol，はじめ 300K）<br>Q＝<span class="big" style="color:#E07B00">${Q}J</span>，ΔU＝<span class="big" style="color:#2E8B57">${U}J</span>，W′＝<span class="big" style="color:#1F6FB2">${Wd}J</span><br>いつでも <b>Q＝ΔU＋W′</b>（${Q}＝${U}＋(${Wd})）<br><small>${msg}　p‐V図のぬった面積が，気体のした仕事 W′ です。</small>`
    +POP('W と W′ のちがいは？','W は「気体がされた仕事」，W′ は「気体がした仕事」で，W′＝－W です。第一法則は ΔU＝Q＋W（された仕事）と書いても，Q＝ΔU＋W′（した仕事）と書いても同じことです。')
    +POP('内部エネルギーは何で決まる？','単原子分子の理想気体では U＝(3／2)nRT で，<b>温度だけ</b>で決まります。だから温度が上がれば ΔU＞0，等温なら ΔU＝0 です。');}},
 cycle:{title:'サイクルの熱効率を調べよう',ctl:[['a','圧力の比 p₂／p₁',1.5,4,0.5,2],['b','体積の比 V₂／V₁',1.5,4,0.5,2]],
  draw(v){const X=V=>45+(V-0.7)*95,Y=p=>235-(p-0.7)*60;const A=[1,1],B=[1,v.a],C=[v.b,v.a],D=[v.b,1];let s=svgArrow(60,230,370,230,'#222',1.5)+svgArrow(60,235,60,15,'#222',1.5)+T(372,234,'V','#222',12,'start')+T(56,16,'p','#222',12,'end');
   s+=`<polygon points="${[A,B,C,D].map(q=>X(q[0])+','+Y(q[1])).join(' ')}" fill="${PK}" opacity=".2" stroke="#222" stroke-width="2.5"/>`;
   [[A,B,'in'],[B,C,'in'],[C,D,'out'],[D,A,'out']].forEach(([P,Q,io])=>{const mx=(X(P[0])+X(Q[0]))/2,my=(Y(P[1])+Y(Q[1]))/2;s+=svgArrow(X(P[0]),Y(P[1]),mx,my,'#222',2.5);s+=T(mx+(P[0]==Q[0]?(P[0]==1?-14:14):0),my+(P[1]==Q[1]?(P[1]==1?20:-10):4),io=='in'?'吸熱':'放熱',io=='in'?'#E07B00':'#1F6FB2',11,P[0]==Q[0]?(P[0]==1?'end':'start'):'middle');});
   [['A',A],['B',B],['C',C],['D',D]].forEach(([l,q])=>s+=T(X(q[0])+(q[0]==1?-8:8),Y(q[1])+(q[1]==1?16:-6),l,'#222',13,q[0]==1?'end':'start'));
   s+=`<circle r="6" fill="${PK}"><animateMotion dur="4s" repeatCount="indefinite" path="M${X(1)} ${Y(1)} L${X(1)} ${Y(v.a)} L${X(v.b)} ${Y(v.a)} L${X(v.b)} ${Y(1)} Z"/></circle>`;
   return SV(380,250,s);},
  info(v){const a=v.a,b=v.b;const Qab=1.5*(a-1),Qbc=2.5*a*(b-1),W=(a-1)*(b-1),e=W/(Qab+Qbc);return `p₁V₁ を1として：A→B（定積）Q＝(3／2)(p₂－p₁)V₁＝${r2(Qab)}，B→C（定圧）Q＝(5／2)p₂(V₂－V₁)＝${r2(Qbc)}<br>1サイクルの仕事 W′＝面積＝${r2(W)}<br>熱効率 e＝${FRH('W′','Q<sub>in</sub>')}＝<span class="big">${(e*100).toFixed(1)} %</span><br><small>熱効率は「もらった熱のうち何割を仕事にできたか」です。どんなに工夫しても100％にはなりません（必ず放熱がある）。</small>`+POP('なぜ吸熱した分だけで割るの？','熱機関にとって「燃料として使った熱」は吸収した熱 Q_in だけです。放出した熱はむだになった熱なので，分母には入れません。');}},
 kin:{title:'1個の分子の往復を見よう',ctl:[['vx','分子の速さの x成分 v_x〔m/s〕',100,1000,50,500],['L','箱の1辺 L〔m〕',0.1,0.5,0.05,0.2]],
  draw(v){const W=60+v.L*560;let s=`<rect x="30" y="50" width="${W}" height="120" fill="${GAS}" stroke="#222" stroke-width="3"/><rect x="${30+W-4}" y="50" width="8" height="120" fill="${PK}" opacity=".5"/>`+T(30+W,40,'壁S',PK,12);
   const d=(2*v.L/v.vx*2000).toFixed(2);s+=`<circle cx="40" cy="110" r="8" fill="#3a6ea5"><animate attributeName="cx" values="40;${22+W};40" dur="${d}s" repeatCount="indefinite"/></circle>`;
   s+=`<rect x="${30+W-6}" y="50" width="12" height="120" fill="${PK}" opacity="0"><animate attributeName="opacity" values="0;0;.8;0;0" keyTimes="0;0.45;0.5;0.55;1" dur="${d}s" repeatCount="indefinite"/></rect>`;
   s+=svgArrow(30,200,30+W,200,'#555',1.5)+svgArrow(30+W,200,30,200,'#555',1.5)+T(30+W/2,222,'L＝'+v.L+'m','#333',13);
   s+=T(190,262,'1往復するごとに 壁に1回ぶつかる',PK,13);return SV(380,280,s);},
  info(v){const m=6.6e-27,t=2*v.L/v.vx,n=v.vx/(2*v.L);return `1回の衝突で壁が受ける力積：2mv<sub>x</sub>（m はヘリウム原子 6.6×10<sup>－27</sup>kg として ${S2(2*m*v.vx)} N·s）<br>1往復の時間：${FRH('2L','v<sub>x</sub>')}＝${S2(t)} s<br>1秒間の衝突回数：${FRH('v<sub>x</sub>','2L')}＝<span class="big">${S2(n)} 回</span><br>1秒間に受ける力積（＝平均の力）：2mv<sub>x</sub>×${FRH('v<sub>x</sub>','2L')}＝${FRH('mv<sub>x</sub><sup>2</sup>','L')}＝${S2(m*v.vx*v.vx/v.L)} N<br><small>速さを2倍にすると，1回の力積も2倍，回数も2倍なので，力は<b>4倍</b>（v<sub>x</sub><sup>2</sup> に比例）になります。</small>`+POP('アニメーションの速さについて','本当の分子は1秒間に何千回も往復します。ここでは見やすいようにとてもゆっくり動かしています。');}},
 kinsteps:{title:'分子運動論を1歩ずつ（圧力 → 温度）',ctl:[['st','ステップ',1,6,1,1,['① 1回の衝突の力積','② 衝突の回数','③ 1個の分子がおよぼす力','④ N個の分子と〈v²〉','⑤ 気体の圧力','⑥ 温度とのつながり']]],
  draw(v){let s='';const box=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${GAS}" stroke="#222" stroke-width="2.5"/>`;const eq=(t,y=262)=>T(190,y,t,PK,17);const ov='<tspan text-decoration="overline">v²</tspan>';
   if(v.st==1){s+=`<line x1="270" y1="30" x2="270" y2="220" stroke="#222" stroke-width="5"/>`;for(let y=36;y<220;y+=14)s+=`<line x1="274" y1="${y}" x2="284" y2="${y-8}" stroke="#222"/>`;
     s+=`<circle cx="190" cy="80" r="10" fill="#3a6ea5"/>`+svgArrow(202,80,262,80,BL,4)+T(230,66,'まえ ＋mv_x'.replace('v_x','v<tspan font-size="10" dy="4">x</tspan>'),BL,13);
     s+=`<circle cx="190" cy="160" r="10" fill="#3a6ea5"/>`+svgArrow(178,160,110,160,BL,4)+T(145,146,'あと －mv<tspan font-size="10" dy="4">x</tspan>','#1F6FB2',13)+svgArrow(272,120,330,120,PK,5)+T(330,108,'壁が受ける','#D6006F',12)+eq('壁が受ける力積＝2mvₓ');}
   else if(v.st==2){s+=box(40,60,300,110)+`<circle cx="60" cy="115" r="9" fill="#3a6ea5"><animate attributeName="cx" values="52;328;52" dur="2s" repeatCount="indefinite"/></circle>`+svgArrow(40,195,340,195,'#555',1.5)+svgArrow(340,195,40,195,'#555',1.5)+T(190,215,'L','#333',14)+T(190,45,'往復 2L を速さ vₓ で → 時間 2L／vₓ','#333',13)+eq('t秒間に vₓt／2L 回ぶつかる');}
   else if(v.st==3){s+=`<rect x="60" y="70" width="110" height="100" fill="#fff" stroke="#999"/>`+T(115,60,'1回 2mvₓ','#333',13);for(let i=0;i<5;i++)s+=`<rect x="${70+i*20}" y="${170-60}" width="14" height="60" fill="${PK}" opacity=".7"/>`;
     s+=T(115,190,'×（回数）','#333',13)+svgArrow(185,120,225,120,'#333',3)+`<rect x="240" y="110" width="110" height="60" fill="${PK}" opacity=".35" stroke="${PK}"/>`+T(295,100,'平均の力 F × t','#333',13)+eq('2mvₓ × vₓt／2L ＝ F t → F＝mvₓ²／L');}
   else if(v.st==4){s+=box(40,40,200,170)+molecules(42,42,196,166,18,1.3,3)+T(310,80,'v² ＝ vₓ²＋v_y²＋v_z²'.replace('v_y','v<tspan font-size="10" dy="4">y</tspan><tspan dy="-4">').replace('v_z','v<tspan font-size="10" dy="4">z</tspan><tspan dy="-4">'),'#333',12)+T(310,120,'向きにかたよりがない','#333',12)+T(310,145,'→ 3つは同じ平均','#333',12)+eq('〈v²〉＝3〈vₓ²〉，F＝Nm〈v²〉／3L');}
   else if(v.st==5){s+=`<path d="M100 90 l60 -40 h140 v130 l-60 40 h-140z" fill="${GAS}" stroke="#222" stroke-width="2.5"/><path d="M100 90 h140 v130 M240 90 l60 -40" fill="none" stroke="#222" stroke-width="2"/>`+T(170,240,'L','#333',13)+T(310,140,'面積 L²','#333',12,'start')+T(170,160,'V＝L³','#333',14)+eq('p＝F／L²＝Nm〈v²〉／3V');}
   else{s+=`<rect x="30" y="50" width="140" height="90" rx="10" fill="#eef5ff" stroke="#1F6FB2"/>`+T(100,85,'分子運動論','#1F6FB2',13)+T(100,115,'pV＝(2／3)N×½m〈v²〉','#333',11);
     s+=`<rect x="210" y="50" width="140" height="90" rx="10" fill="#fff4e8" stroke="${OR}"/>`+T(280,85,'状態方程式','#E07B00',13)+T(280,115,'pV＝nRT＝(N／N_A)RT'.replace('N_A','N<tspan font-size="9" dy="4">A</tspan><tspan dy="-4">'),'#333',11)+svgArrow(170,95,208,95,'#333',2.5)+svgArrow(208,95,172,95,'#333',2.5)+T(190,180,'左辺が同じ → 右辺どうしも等しい','#333',13)+eq('½m〈v²〉＝(3／2)kT，k＝R／N_A'.replace('N_A','N<tspan font-size="11" dy="4">A</tspan>'));}
   return SV(380,280,s);},
  info(v){const t=[
   `<b>① 1回の衝突の力積</b><br>x方向の速さ v<sub>x</sub> の分子が壁Sに当たり，同じ速さではね返ります（弾性衝突）。<br>分子の運動量の変化＝(あと)－(まえ)＝(－mv<sub>x</sub>)－(mv<sub>x</sub>)＝<b>－2mv<sub>x</sub></b><br>これは分子が壁から受けた力積です。作用・反作用で，<b>壁は 2mv<sub>x</sub> の力積を受けます</b>。`
     +POP('力積とは？','「力×時間」のことで，運動量の変化と等しくなります（mv′－mv＝FΔt）。短い時間に大きな力がはたらく衝突でも，力積なら計算できます。')
     +POP('なぜ 2mv<sub>x</sub> と2倍になるの？','止まるだけなら mv<sub>x</sub> ですが，はね返って反対向きに mv<sub>x</sub> の運動量を持つので，「止める分」＋「逆向きに動かす分」で2倍になります。')
     +POP('y・z方向の速さは？','壁Sに垂直なのは x方向だけです。y・z方向の速さは衝突で変わらないので，壁Sを押す力には関係しません。'),
   `<b>② 衝突の回数</b><br>はね返った分子は反対側の壁で再びはね返り，<b>往復 2L</b> 進むと，また壁Sに当たります。<br>1往復にかかる時間＝${FRH('2L','v<sub>x</sub>')}　なので，t秒間の衝突回数＝t÷${FRH('2L','v<sub>x</sub>')}＝<b>${FRH('v<sub>x</sub>t','2L')} 回</b>`
     +POP('途中でほかの分子とぶつかったら？','分子どうしが衝突しても，全体としての運動量はやりとりされるだけで，平均すると結果は同じになります。高校物理では「分子どうしは衝突しない」と考えて計算します。')
     +POP('y方向に動くと遠回りにならない？','x方向の往復だけを見ると，x方向の速さは v<sub>x</sub> のままなので，往復時間は 2L／v<sub>x</sub> で変わりません（y・z方向は別の壁ではね返るだけ）。'),
   `<b>③ 1個の分子が壁におよぼす力</b><br>t秒間に壁が受ける力積＝(1回の力積)×(回数)＝2mv<sub>x</sub>×${FRH('v<sub>x</sub>t','2L')}＝${FRH('mv<sub>x</sub><sup>2</sup>','L')}t<br>力積＝(平均の力)×(時間) なので，F t＝${FRH('mv<sub>x</sub><sup>2</sup>','L')}t より　<b>F＝${FRH('mv<sub>x</sub><sup>2</sup>','L')}</b>`
     +POP('「平均の力」とは？','実際の力はぶつかる瞬間だけ大きく，ほかは0のトントントンという力です。たくさんの衝突をならして「ずっと一定の力で押している」とみなしたものが平均の力です。'),
   `<b>④ N個の分子と〈v²〉</b><br>分子は N個あり，速さはばらばらです。そこで v<sub>x</sub><sup>2</sup> の<b>平均</b>〈v<sub>x</sub><sup>2</sup>〉を使うと，F＝${FRH('Nm〈v<sub>x</sub><sup>2</sup>〉','L')}<br>三平方の定理の立体版で v<sup>2</sup>＝v<sub>x</sub><sup>2</sup>＋v<sub>y</sub><sup>2</sup>＋v<sub>z</sub><sup>2</sup>。分子はどの向きにもかたよらずに飛ぶので〈v<sub>x</sub><sup>2</sup>〉＝〈v<sub>y</sub><sup>2</sup>〉＝〈v<sub>z</sub><sup>2</sup>〉，よって <b>〈v<sup>2</sup>〉＝3〈v<sub>x</sub><sup>2</sup>〉</b><br>F＝${FRH('Nm〈v<sup>2</sup>〉','3L')}`
     +POP('〈v²〉の記号は？','「v² の平均」という意味です。教科書では v² の上に横線を引いて書きます。「平均の速さの2乗」ではなく「速さの2乗の平均」なので注意しましょう。')
     +POP('なぜ3で割るの？','速さの2乗の合計を x・y・z の3方向に公平に分けると，1方向あたりは3分の1になるからです。'),
   `<b>⑤ 気体の圧力</b><br>圧力＝力÷面積。壁Sの面積は L<sup>2</sup>，箱の体積は V＝L<sup>3</sup> なので<br>p＝${FRH('F','L<sup>2</sup>')}＝${FRH('Nm〈v<sup>2</sup>〉','3L<sup>3</sup>')}＝<b>${FRH('Nm〈v<sup>2</sup>〉','3V')}</b><br>両辺に V をかけると　<b>pV＝${FRH('1','3')}Nm〈v<sup>2</sup>〉＝${FRH('2','3')}N×${FRH('1','2')}m〈v<sup>2</sup>〉</b>`
     +POP('この式から何がわかる？','圧力は「分子の数 N」が多いほど，「分子の運動エネルギー ½m〈v²〉」が大きいほど大きくなります。目に見える圧力を，目に見えない分子の運動で説明できました。')
     +POP('箱が立方体でなくてもいいの？','どんな形の容器でも同じ式になることが知られています（U4 の球形の容器で確かめられます）。'),
   `<b>⑥ 温度とのつながり</b><br>状態方程式 pV＝nRT で，物質量 n＝${FRH('N','N<sub>A</sub>')}（N<sub>A</sub>：アボガドロ定数）なので pV＝${FRH('N','N<sub>A</sub>')}RT<br>⑤の式と左辺 pV が同じなので　${FRH('2','3')}N×${FRH('1','2')}m〈v<sup>2</sup>〉＝${FRH('N','N<sub>A</sub>')}RT<br>よって　<b>${FRH('1','2')}m〈v<sup>2</sup>〉＝${FRH('3','2')}${FRH('R','N<sub>A</sub>')}T＝${FRH('3','2')}kT</b>（k＝${FRH('R','N<sub>A</sub>')}＝1.38×10<sup>－23</sup>J/K）`
     +POP('ボルツマン定数 k とは？','気体定数 R を分子1個あたりにしたもので，k＝R／N<sub>A</sub>＝8.31／(6.02×10²³)＝1.38×10⁻²³J/K です。')
     +POP('つまり温度とは何？','分子1個の運動エネルギーの平均は (3／2)kT で，<b>絶対温度に比例</b>します。温度とは「分子のはげしさ（運動エネルギー）」の目安だったのです。')
     +POP('2乗平均速度 √〈v²〉は？','½m〈v²〉＝(3／2)kT より √〈v²〉＝√(3kT／m)＝√(3RT／M)（M はモル質量〔kg/mol〕）。温度が高いほど，軽い分子ほど速く動きます。')];
   return t[v.st-1]+'<div style="margin-top:6px"><small>スライダーか「◀ 前へ」「次へ ▶」でステップを進めよう。❓をおすと，くわしい説明が開きます。</small></div>';}},
});
Object.assign(WMAP,{Q2:['heat1'],Q3:['heat1'],Q4:['heat1'],Q6:['heatc'],Q7:['heatc'],Q9:['heatc'],Q10:['mix'],Q11:['mix'],Q12:['mix'],V2:['gas'],V3:['gas'],V4:['gas'],V5:['gas'],V11:['gas'],U1:['kinsteps','kin'],U2:['kinsteps'],U3:['kinsteps'],U6:['piston'],U7:['piston'],U8:['piston'],U9:['piston'],U10:['piston'],U11:['piston'],U13:['piston'],U14:['cycle']});

/* ===== 電気の動く図（電界と電位・コンデンサー・直流回路） ===== */
const EB='#1F6FB2',RCq='#E8505B',NCq='#3A6EA5',kC=9.0e9,EL=1.6e-19;
const ln=(x1,y1,x2,y2,c='#222',w=2,d='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${d?` stroke-dasharray="${d}"`:''} stroke-linecap="round"/>`;
const chg=(x,y,q,r=14)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${q>0?RCq:q<0?NCq:'#bbb'}" stroke="#222" stroke-width="1.2"/>`+(q?`<text x="${x}" y="${y+r*0.38}" fill="#fff" font-size="${r*1.25}" font-weight="700" text-anchor="middle">${q>0?'+':'−'}</text>`:'');
const S3=(x)=>S2(x,2);
function el(kind,x1,y1,x2,y2,lab='',lo=18,col='#222'){const L=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/L,uy=(y2-y1)/L,nx=-uy,ny=ux,mx=(x1+x2)/2,my=(y1+y2)/2;
  if(kind==='W')return ln(x1,y1,x2,y2);
  const h={R:40,C:10,E:10,S:34,L:28,A:28,V:28,G:28}[kind];const ax=mx-ux*h/2,ay=my-uy*h/2,bx=mx+ux*h/2,by=my+uy*h/2;
  let s=ln(x1,y1,ax,ay)+ln(bx,by,x2,y2);
  if(kind==='R'){const w=8;s+=`<polygon points="${ax+nx*w},${ay+ny*w} ${bx+nx*w},${by+ny*w} ${bx-nx*w},${by-ny*w} ${ax-nx*w},${ay-ny*w}" fill="#fff" stroke="${col}" stroke-width="2"/>`;}
  else if(kind==='C')s+=ln(ax+nx*16,ay+ny*16,ax-nx*16,ay-ny*16,col,3.5)+ln(bx+nx*16,by+ny*16,bx-nx*16,by-ny*16,col,3.5);
  else if(kind==='E')s+=ln(ax+nx*8,ay+ny*8,ax-nx*8,ay-ny*8,'#222',5)+ln(bx+nx*17,by+ny*17,bx-nx*17,by-ny*17,'#222',2);   // p2 側が長い線（＋極）
  else if(kind==='S')s+=`<circle cx="${ax}" cy="${ay}" r="3" fill="#222"/><circle cx="${bx}" cy="${by}" r="3" fill="#222"/>`+ln(ax,ay,bx-ux*4+nx*14,by-uy*4+ny*14);
  else{s+=`<circle cx="${mx}" cy="${my}" r="14" fill="#fff" stroke="#222" stroke-width="2"/>`+(kind==='L'?ln(mx-10,my-10,mx+10,my+10,'#222',1.5)+ln(mx-10,my+10,mx+10,my-10,'#222',1.5):`<text x="${mx}" y="${my+5}" font-size="13" font-weight="700" text-anchor="middle">${kind}</text>`);}
  if(lab)s+=T(mx+nx*lo,my+ny*lo+5,lab,col,13);
  return s;}
const dot=(x,y)=>`<circle cx="${x}" cy="${y}" r="3.5" fill="#222"/>`;
const curA=(x1,y1,x2,y2,lab='',w=3)=>svgArrow(x1,y1,x2,y2,OR,w)+(lab?T((x1+x2)/2+(y1==y2?0:16),(y1+y2)/2+(y1==y2?-8:5),lab,OR,13):'');
const graphAx=(x0,y0,w,h,xl,yl)=>svgArrow(x0,y0,x0+w,y0,'#222',1.5)+svgArrow(x0,y0,x0,y0-h,'#222',1.5)+T(x0+w+2,y0+16,xl,'#222',12,'end')+T(x0+4,y0-h+2,yl,'#222',12,'start')+T(x0-8,y0+14,'O','#222',11);
Object.assign(W,{
 coul:{title:'クーロンの法則（電荷と距離を変えてみよう）',ctl:[['q1','q₁〔μC〕',-5,5,1,3],['q2','q₂〔μC〕',-5,5,1,-2],['r','距離 r〔m〕',0.1,1.0,0.1,0.3]],
  draw(v){const sep=60+v.r*240,x1=190-sep/2,x2=190+sep/2,y=150;const F=kC*Math.abs(v.q1*v.q2)*1e-12/(v.r*v.r);let s=ln(x1,y+40,x2,y+40,'#888',1)+ln(x1,y+32,x1,y+48,'#888',1)+ln(x2,y+32,x2,y+48,'#888',1)+T(190,y+60,'r＝'+r1(v.r)+' m','#555',13);
   s+=chg(x1,y,v.q1,16)+chg(x2,y,v.q2,16)+T(x1,y-26-(v.q1*v.q2<0?30:0),'q₁','#222',13)+T(x2,y-26-(v.q1*v.q2<0?30:0),'q₂','#222',13);
   if(F>0){const L=Math.min(110,22+25*Math.log10(F/0.009+1));
    if(v.q1*v.q2>0)s+=svgArrow(x1-18,y,x1-18-L,y,PK,4)+svgArrow(x2+18,y,x2+18+L,y,PK,4)+T(x1-18-L/2,y-12,'F',PK,15)+T(x2+18+L/2,y-12,'F',PK,15);
    else s+=svgArrow(x1,y-24,x1+L,y-24,PK,4)+svgArrow(x2,y-42,x2-L,y-42,PK,4)+T(x1+L+10,y-20,'F',PK,15,'start')+T(x2-L-10,y-38,'F',PK,15,'end');}
   s+=T(190,40,F===0?'電荷が0なので力ははたらかない':(v.q1*v.q2>0?'同じ符号 → しりぞけ合う（斥力）':'ちがう符号 → 引き合う（引力）'),F===0?'#555':PK,15);
   return SV(380,280,s);},
  info(v){const F=kC*Math.abs(v.q1*v.q2)*1e-12/(v.r*v.r);return `F＝k${FRH('|q₁q₂|','r<sup>2</sup>')}＝9.0×10<sup>9</sup>×${FRH(Math.abs(v.q1)+'×10<sup>－6</sup>×'+Math.abs(v.q2)+'×10<sup>－6</sup>',r1(v.r)+'<sup>2</sup>')}<br>＝<span class="big">${S3(F)} N</span><br><small>・2つの力は<b>同じ大きさで逆向き</b>（作用・反作用）。<br>・距離 r を2倍にすると，力は<b>1／4</b>。電気量を2倍にすると力は2倍。</small>`+POP('k はどんな数？','クーロンの法則の比例定数で，真空中では k＝9.0×10⁹N·m²/C² です。1C どうしを1mはなすと 9.0×10⁹N（約90万トンの重さ！）もの力になります。1C はとても大きな電気量なのです。')+POP('なぜ r² で割るの？','電荷から出る電気力線は，球面の上に広がっていきます。球面の面積は 4πr² なので，はなれるほど電気力線がうすくなり，力が r² に反比例して弱くなります（D8）。');}},
 efield:{title:'電界を見よう（点Pの電界 E₁・E₂ と合成 E）',ctl:[['Q1','Q₁（左）〔μC〕',-4,4,1,2],['Q2','Q₂（右）〔μC〕',-4,4,1,-2],['px','点P の横の位置',20,360,10,190],['py','点P のたての位置',20,260,10,70]],
  draw(v){const A=[130,160],B=[250,160],sc=100;let s='';const Ef=(x,y,q,c)=>{const dx=x-c[0],dy=y-c[1],r=Math.hypot(dx,dy)/sc;if(r<0.12)return [0,0];const e=kC*q*1e-6/(r*r);return [e*dx/(r*sc),e*dy/(r*sc)];};
   for(let x=20;x<=360;x+=28)for(let y=20;y<=270;y+=28){if(Math.hypot(x-A[0],y-A[1])<24||Math.hypot(x-B[0],y-B[1])<24)continue;const a=Ef(x,y,v.Q1,A),b=Ef(x,y,v.Q2,B),ex=a[0]+b[0],ey=a[1]+b[1],m=Math.hypot(ex,ey);if(m<1)continue;const o=Math.min(0.9,0.15+0.25*Math.log10(m/1e3+1));s+=svgArrow(x-6*ex/m,y-6*ey/m,x+8*ex/m,y+8*ey/m,EB,1.3).replace(/<path/g,`<path opacity="${o.toFixed(2)}"`).replace(/<line/g,`<line opacity="${o.toFixed(2)}"`);}
   s+=chg(A[0],A[1],v.Q1,15)+chg(B[0],B[1],v.Q2,15)+T(A[0],A[1]+34,'Q₁','#222',13)+T(B[0],B[1]+34,'Q₂','#222',13);
   const a=Ef(v.px,v.py,v.Q1,A),b=Ef(v.px,v.py,v.Q2,B),e=[a[0]+b[0],a[1]+b[1]],k=f=>{const m=Math.hypot(f[0],f[1]);if(!m)return [0,0];const L=Math.min(95,18+22*Math.log10(m/1e3+1));return [f[0]/m*L,f[1]/m*L]};
   const ka=k(a),kb=k(b),ke=k(e);s+=svgArrow(v.px,v.py,v.px+ka[0],v.py+ka[1],'#6aa5d8',2.5,'5 3')+svgArrow(v.px,v.py,v.px+kb[0],v.py+kb[1],'#6aa5d8',2.5,'5 3')+svgArrow(v.px,v.py,v.px+ke[0],v.py+ke[1],PK,4)+`<circle cx="${v.px}" cy="${v.py}" r="5" fill="#fff" stroke="#222" stroke-width="2"/>`+T(v.px-10,v.py-10,'P','#222',14,'end')+T(v.px+ke[0]+8,v.py+ke[1]-4,'E',PK,15,'start');
   return SV(380,280,s);},
  info(v){const A=[130,160],B=[250,160],sc=100,r=(c)=>Math.hypot(v.px-c[0],v.py-c[1])/sc,E1=kC*Math.abs(v.Q1)*1e-6/r(A)**2,E2=kC*Math.abs(v.Q2)*1e-6/r(B)**2;
   return `（1目もり＝1m として）<br>E₁＝k${FRH('|Q₁|','r₁<sup>2</sup>')}＝${S3(E1)} N/C（r₁＝${r1(r(A))}m）<br>E₂＝k${FRH('|Q₂|','r₂<sup>2</sup>')}＝${S3(E2)} N/C（r₂＝${r1(r(B))}m）<br><small>・<b style="color:#6aa5d8">点線の矢印</b>がそれぞれの電荷のつくる電界，<b style="color:#D6006F">ピンク</b>が合成した電界です（平行四辺形で足す）。<br>・正の電荷からは<b>出る向き</b>，負の電荷には<b>入る向き</b>。<br>・背景の青い矢印は，各点の電界の向き（濃いほど強い）です。</small>`+POP('電界とは？','その点に＋1C の電荷を置いたとき，その電荷が受ける力のことです。だから電界の向きは「正の電荷が受ける力の向き」。q〔C〕の電荷が受ける力は F＝qE です。')+POP('電界が0になる点は？','Q₁ と Q₂ を同じ符号にして，2つの電荷の間を探してみよう。符号がちがうときは，電気量の小さいほうの外側にあります（D7）。');}},
 uni:{title:'一様な電界と電位（V＝Ed）',ctl:[['V','極板の電圧 V〔V〕',0,100,10,60],['d','極板の間隔 d〔cm〕',2,10,1,6],['x','＋1C の位置（＋極板から％）',0,100,10,30]],
  draw(v){const xL=70,xR=70+v.d*28,y0=30,y1=170,E=v.V/(v.d/100);let s=ln(xL,y0,xL,y1,'#222',5)+ln(xR,y0,xR,y1,'#222',5)+T(xL,y0-8,'＋ '+v.V+'V',RCq,13)+T(xR,y0-8,'－ 0V',NCq,13);
   const o=Math.min(1,0.2+E/4000);for(let i=0;i<5;i++){const y=y0+14+i*28;s+=svgArrow(xL+5,y,xR-5,y,EB,1.8).replace(/<path|<line/g,m=>m+` opacity="${o.toFixed(2)}"`);}
   for(let i=1;i<4;i++){const x=xL+(xR-xL)*i/4;s+=ln(x,y0,x,y1,'#999',1,'4 4')+T(x,y1+14,r2(v.V*(1-i/4))+'V','#666',11);}
   const px=xL+(xR-xL)*v.x/100,Vp=v.V*(1-v.x/100);s+=chg(px,100,1,10)+(E>0?svgArrow(px+12,100,px+12+Math.min(70,10+E/80),100,PK,3.5)+T(px+20,88,'F＝qE',PK,12,'start'):'');
   s+=ln(xL,186,xR,186,'#888',1)+T((xL+xR)/2,200,'d＝'+v.d+' cm','#555',12);
   const g0=268,gh=54;s+=graphAx(xL,g0,xR-xL+40,gh+16,'x','V')+ln(xL,g0-gh*(v.V/100),xR,g0,PK,2.5)+`<circle cx="${px}" cy="${g0-gh*(Vp/100)}" r="4" fill="${PK}"/>`;
   return SV(380,280,s);},
  info(v){const d=v.d/100,E=v.V/d,Vp=v.V*(1-v.x/100);return `E＝${FRH('V','d')}＝${FRH(v.V,r2(d))}＝<span class="big">${r2(E)} V/m</span><br>点の電位：${r2(Vp)} V<br>＋極板からここまでで電界がする仕事（＋1C）：${r2(v.V-Vp)} J<br><small>・極板の間では電界がどこでも同じ（一様）。電位は＋極板から－極板へ<b>一定の割合で下がります</b>（下のグラフ）。<br>・グラフの傾きの大きさ＝電界の強さ。間隔をせまくすると，同じ電圧でも電界が強くなります。</small>`+POP('V/m と N/C は同じ？','はい。1V/m＝1J/(C·m)＝1N·m/(C·m)＝1N/C です。電界は「1C あたりの力」でも「1m あたりの電位の下がり方」でも表せます。')+POP('電位とは？','＋1C の電荷がもつ電気的な位置エネルギーです。重力でいう「高さ」のようなもので，正の電荷は電位の高い所から低い所へ動こうとします。');}},
 ved:{title:'V＝Ed を1歩ずつ',ctl:[['st','ステップ',1,4,1,1,['① 電荷が受ける力','② 運ぶ仕事','③ 電位差の意味','④ くらべる']]],
  draw(v){const xL=90,xR=290;let s=ln(xL,40,xL,200,'#222',5)+ln(xR,40,xR,200,'#222',5)+T(xL,30,'＋','#E8505B',16)+T(xR,30,'－','#3A6EA5',16);for(let i=0;i<4;i++)s+=svgArrow(xL+5,60+i*40,xR-5,60+i*40,EB,1.2).replace(/<path|<line/g,m=>m+' opacity=".35"');
   s+=ln(xL,222,xR,222,'#888',1)+T(190,240,'d','#555',14);
   if(v.st==1)s+=chg(240,120,1,12)+svgArrow(254,120,320,120,PK,4)+T(320,108,'qE',PK,15)+T(190,265,'＋q は電界の向きに qE の力を受ける',PK,14);
   if(v.st>=2)s+=chg(110,120,1,12)+svgArrow(270,140,110,140,'#2a9d4b',3.5,'6 4')+T(190,160,'外力 qE で運ぶ',' #2a9d4b'.trim(),13);
   if(v.st==2)s+=T(190,265,'－極板から＋極板へ運ぶ仕事 W＝qE×d',PK,14);
   if(v.st==3)s+=T(190,265,'電位差 V の定義：W＝qV',PK,14);
   if(v.st==4)s+=T(190,265,'qEd＝qV → V＝Ed',PK,16);
   return SV(380,280,s);},
  info(v){return ['正の電荷 q を極板の間に置くと，電界の向き（＋極板 → －極板）に F＝qE の力を受けます。電界は一様なので，<b>どこでも同じ力</b>です。'+POP('一様とは？','電界の強さも向きも，場所によらず同じことです。平行な極板の間（はしの方をのぞく）は一様な電界になります。'),
   'この電荷を，電界にさからって－極板から＋極板まで<b>ゆっくり</b>運びます。必要な力は qE，距離は d なので，仕事は<br><b>W＝qE×d</b>'+POP('なぜ「ゆっくり」？','運動エネルギーを変えずに運ぶためです。こうすると，外力がした仕事がそのまま電気的な位置エネルギーの増加になります。'),
   '電位差（電圧）V とは，「＋1C を低い所から高い所へ運ぶのに必要な仕事」のことです。q〔C〕なら<br><b>W＝qV</b>'+POP('単位で確かめよう','V（ボルト）＝J/C。1V の電位差は，1C を運ぶのに 1J の仕事がいる，という意味です。'),
   '2つの式は同じ仕事を表しているので，qEd＝qV。両辺を q で割って<br><b class="big">V＝Ed</b>（E＝V／d）<br><small>電界の強さは「1m あたりの電位の下がり方」でもあります。</small>'][v.st-1]+'<div style="margin-top:6px"><small>「次へ ▶」でステップを進めよう。❓をおすと，くわしい説明が開きます。</small></div>';}},
 gauss:{title:'電気力線とガウスの法則を1歩ずつ',ctl:[['st','ステップ',1,5,1,1,['① 電気力線の約束','② 球面で囲む','③ 本数を数える','④ 平行板では','⑤ ε₀ で書くと']]],
  draw(v){let s='';if(v.st<=3){const c=[190,135];s+=chg(c[0],c[1],1,14);for(let i=0;i<16;i++){const a=i*Math.PI/8;s+=svgArrow(c[0]+18*Math.cos(a),c[1]+18*Math.sin(a),c[0]+120*Math.cos(a),c[1]+120*Math.sin(a),EB,1.4);}
    if(v.st>=2)s+=`<circle cx="${c[0]}" cy="${c[1]}" r="80" fill="#1F6FB2" fill-opacity=".07" stroke="${PK}" stroke-width="2" stroke-dasharray="6 4"/>`+ln(c[0],c[1],c[0]+80,c[1],PK,1.5)+T(c[0]+40,c[1]-6,'r',PK,14);
    s+=T(190,272,['1m² あたりの本数＝電界の強さ E','球面の面積は 4πr²','本数＝E×4πr²＝4πkQ'][v.st-1],PK,15);}
   else{s+=ln(80,70,300,70,'#222',5)+ln(80,190,300,190,'#222',5)+T(60,74,'＋Q','#E8505B',14)+T(60,194,'－Q','#3A6EA5',14)+T(320,74,'S','#222',14);for(let x=95;x<=285;x+=19)s+=svgArrow(x,76,x,184,EB,1.3);
    s+=T(190,240,v.st==4?'4πkQ 本が面積 S を通る → E＝4πkQ／S':'k＝1／(4πε₀) → E＝Q／(ε₀S)',PK,15);}
   return SV(380,280,s);},
  info(v){return ['電気力線を，<b>1m² あたり E 本</b>（E は電界の強さ）の割合で引くと約束します。電界が強い所ほど電気力線が密になります。'+POP('電気力線の性質','正の電荷から出て負の電荷に入る／とちゅうで交わったり枝分かれしたりしない／接線の向きが電界の向き，です。'),
   '点電荷 Q を，半径 r の球面で囲みます。球面の面積は <b>4πr²</b>，球面上の電界はどこも E＝k'+FRH('Q','r<sup>2</sup>')+' です。',
   '球面をつらぬく本数 N＝E×4πr²＝k'+FRH('Q','r<sup>2</sup>')+'×4πr²＝<b class="big">4πkQ</b><br><small>r が消えました！どんな大きさの球でも本数は同じ。電荷 Q から出る電気力線は全部で 4πkQ 本です（ガウスの法則）。</small>'+POP('r が消えるのはなぜ？','球面の面積は r² に比例して広がり，電界は r² に反比例して弱くなります。かけ算すると打ち消し合うので，本数は変わりません。電気力線がとちゅうで消えたりふえたりしないからです。'),
   '平行板コンデンサーでは，＋Q から出た 4πkQ 本が，すべて面積 S の極板の間をまっすぐ通ります。<br>E＝'+FRH('4πkQ','S')+'（1m² あたりの本数）'+POP('はしの方は？','極板のはしでは電気力線が外にふくらみますが，極板が十分広ければ無視できます。'),
   'k＝'+FRH('1','4πε₀')+'（ε₀ は真空の誘電率）を使うと，4πkQ＝'+FRH('Q','ε₀')+'。<br>E＝'+FRH('Q','ε₀S')+'，V＝Ed から <b>C＝'+FRH('Q','V')+'＝'+FRH('ε₀S','d')+'</b>（N2）'+POP('ε₀ の値','ε₀＝8.85×10⁻¹²F/m です。k＝9.0×10⁹ とは k＝1／(4πε₀) の関係があります。')][v.st-1]+'<div style="margin-top:6px"><small>「次へ ▶」でステップを進めよう。</small></div>';}},
 ptpot:{title:'点電荷の電位 V＝kQ／r と電界',ctl:[['Q','Q〔μC〕',-4,4,1,2],['r','点P までの距離 r〔m〕',0.2,1.0,0.1,0.4]],
  draw(v){const x0=40,y0=150,sx=320,Vm=kC*4e-6/0.15,sy=110/Vm;let s=svgArrow(x0,y0,370,y0,'#222',1.5)+svgArrow(x0,262,x0,30,'#222',1.5)+T(366,y0-10,'r〔m〕','#222',12,'end')+T(x0+6,36,'V','#222',13,'start')+chg(x0,y0,v.Q,10);
   for(let r=0.2;r<=1.01;r+=0.2)s+=ln(x0+r*sx,y0-3,x0+r*sx,y0+3)+T(x0+r*sx,y0+16,r1(r),'#555',10);
   if(v.Q){let d='';for(let r=0.15;r<=1.05;r+=0.01){const V=kC*v.Q*1e-6/r;d+=(d?'L':'M')+(x0+r*sx).toFixed(1)+' '+(y0-V*sy).toFixed(1);}s+=`<path d="${d}" fill="none" stroke="${PK}" stroke-width="2.5"/>`;
    const V=kC*v.Q*1e-6/v.r,px=x0+v.r*sx,py=y0-V*sy,sl=-kC*v.Q*1e-6/(v.r*v.r)*sy/sx*sx/sx;const m=(-kC*v.Q*1e-6/(v.r*v.r))*sy/sx;  // 傾き（画面）
    s+=ln(px-50,py+50*m*-1*-1,px+50,py-50*m*-1*-1,'#2a9d4b',1.8,'5 3');
    s+=ln(px,y0,px,py,'#999',1,'3 3')+`<circle cx="${px}" cy="${py}" r="5" fill="${PK}"/>`+T(px+8,py-8,'P','#222',13,'start');}
   s+=T(200,276,v.Q>0?'正の電荷のまわりは電位が高い（山）':v.Q<0?'負の電荷のまわりは電位が低い（谷）':'Q＝0 なら電位はどこでも0','#555',13);
   return SV(380,285,s);},
  info(v){const V=kC*v.Q*1e-6/v.r,E=kC*Math.abs(v.Q)*1e-6/(v.r*v.r);return `V＝k${FRH('Q','r')}＝<span class="big">${S3(V)} V</span><br>E＝k${FRH('|Q|','r<sup>2</sup>')}＝${S3(E)} N/C<br><small>・電位は<b>正・負の符号つき</b>のスカラー（向きはない）。<br>・<b style="color:#2a9d4b">緑の点線</b>はグラフの接線。その傾きの大きさが電界の強さ E です。電位のグラフが急な所ほど電界が強い。</small>`+POP('なぜ無限遠を0にするの？','電位は「基準からの高さ」なので，どこかを0と決める必要があります。点電荷の場合は，力がはたらかなくなる無限に遠い所を0とするのが便利です。')+POP('2つの電荷があるときは？','電位はスカラーなので，それぞれの電荷がつくる電位を<b>符号つきでそのまま足し算</b>すればよい（D11）。電界のように矢印で合成する必要はありません。');}},
 defl:{title:'極板の間を横切る電子',ctl:[['V','極板の電圧 V〔V〕',0,100,10,50],['v0','入る速さ v₀〔×10⁷m/s〕',1,4,0.5,2]],
  draw(v){const xa=70,xb=290,yc=140,sy=12000,sx=5500,l=0.04,d=0.01,m=9.1e-31,v0=v.v0*1e7,a=EL*(v.V/d)/m;let s=ln(xa,80,xb,80,'#222',5)+ln(xa,200,xb,200,'#222',5)+T(xa-14,84,'＋','#E8505B',16)+T(xa-14,204,'－','#3A6EA5',16)+ln(360,40,360,250,'#888',3)+T(372,268,'スクリーン','#666',11,'end');
   for(let x=xa+20;x<xb;x+=30)s+=svgArrow(x,86,x,194,EB,1).replace(/<path|<line/g,m_=>m_+' opacity=".3"');
   let dd=`M10 ${yc} L${xa} ${yc}`,hit=false,X=0,Y=0;for(let i=1;i<=100;i++){X=l*i/100;Y=a*X*X/(2*v0*v0);if(Y>=d/2){hit=true;Y=d/2;dd+=` L${xa+X*sx} ${yc-Y*sy}`;break;}dd+=` L${(xa+X*sx).toFixed(1)} ${(yc-Y*sy).toFixed(1)}`;}
   if(!hit){const vy=a*l/v0,sl=vy/v0;dd+=` L360 ${(yc-(Y+sl*(360-xb)/sx)*sy).toFixed(1)}`;}
   s+=`<path d="${dd}" fill="none" stroke="${NCq}" stroke-width="2.5"/>`+chg(20,yc,-1,8)+svgArrow(30,yc+18,62,yc+18,'#222',2)+T(46,yc+34,'v₀','#222',12);
   if(v.V>0)s+=svgArrow(180,yc+30,180,yc-5,PK,3)+T(188,yc+24,'eE','#D6006F',13,'start');
   s+=T(190,30,hit?'極板にぶつかった！':'放物線をえがいて出ていく',hit?'#c00':PK,15);
   return SV(380,280,s);},
  info(v){const l=0.04,d=0.01,m=9.1e-31,v0=v.v0*1e7,E=v.V/d,a=EL*E/m,t=l/v0,y=a*t*t/2;return `E＝V／d＝${r2(E)} V/m，加速度 a＝${FRH('eE','m')}＝${S3(a)} m/s²<br>通過時間 t＝${FRH('l','v₀')}＝${S3(t)} s<br>ずれ y＝${FRH('1','2')}at²＝<span class="big">${y>=d/2?'5mm 以上（衝突）':r2(y*1000)+' mm'}</span><br><small>極板の長さ l＝4.0cm，間隔 d＝1.0cm。横方向は<b>等速</b>，たて方向は<b>等加速度</b>なので，水平投射と同じ放物線になります。電子は負の電荷なので＋極板の側に曲がります。</small>`+POP('重力は考えないの？','電子にはたらく静電気力 eE（10⁻¹⁵N 程度）にくらべて，重力 mg（10⁻²⁹N 程度）はけたちがいに小さいので，無視してかまいません。');}},
 capd:{title:'平行板コンデンサー（面積・間隔・誘電体）',ctl:[['S','極板の面積 S（倍）',1,4,1,2],['d','極板の間隔 d（倍）',1,4,1,2],['er','誘電体',0,2,1,0,['なし（空気）','εᵣ＝2','εᵣ＝4']],['mode','電池',0,1,1,0,['つないだまま','切りはなしてから変える']]],
  draw(v){const er=[1,2,4][v.er],C=er*v.S/v.d,Q=v.mode==0?C:1,V=v.mode==0?1:1/C,E=V/v.d;const w=60+v.S*45,gap=v.d*32,cx=210,yt=140-gap/2,yb=140+gap/2;let s='';
   if(er>1)s+=`<rect x="${cx-w/2}" y="${yt}" width="${w}" height="${gap}" fill="#FFF3C4" stroke="#d8c27a"/>`+T(cx,yb-6,'誘電体 εᵣ＝'+er,'#8a6d00',12);
   s+=ln(cx-w/2,yt,cx+w/2,yt,'#222',5)+ln(cx-w/2,yb,cx+w/2,yb,'#222',5);
   const n=Math.max(1,Math.min(16,Math.round(Q*4)));for(let i=0;i<n;i++){const x=cx-w/2+w*(i+0.5)/n;s+=T(x,yt-6,'+','#E8505B',13)+T(x,yb+16,'−','#3A6EA5',14);}
   const na=Math.max(1,Math.min(12,Math.round(E*8)));for(let i=0;i<na;i++){const x=cx-w/2+w*(i+0.5)/na;s+=svgArrow(x,yt+4,x,yb-4,EB,1.4).replace(/<path|<line/g,m=>m+' opacity=".7"');}
   if(v.mode==0)s+=ln(cx,yt,cx,30)+ln(cx,30,40,30)+ln(40,30,40,125)+el('E',40,155,40,125)+ln(40,155,40,255)+ln(40,255,cx,255)+ln(cx,255,cx,yb);
   else s+=ln(cx,yt,cx,yt-24)+ln(cx,yb,cx,yb+24)+T(70,140,'電荷の逃げ道なし','#555',12);
   return SV(380,280,s);},
  info(v){const er=[1,2,4][v.er],C=er*v.S/v.d,Q=v.mode==0?C:1,V=v.mode==0?1:1/C,E=V/v.d*2,U=Q*V;const f=x=>'<b>'+r2(x)+'倍</b>';
   return `はじめ（S・d が2倍の目もり，誘電体なし，電圧 V₀）とくらべると：<br>C＝ε${FRH('S','d')}：${f(C)}<br>${v.mode==0?'V（一定）：1倍':'V＝Q／C：'+f(V)}<br>${v.mode==0?'Q＝CV：'+f(Q):'Q（一定）：1倍'}<br>E＝V／d：${f(E)}　U＝(1／2)QV：${f(U)}<br><small>${v.mode==0?'電池につないだままなので<b>電圧 V が一定</b>。':'電池を切りはなしたので<b>電気量 Q が一定</b>（逃げ道がない）。'}まず「何が一定か」を見ぬくのがコツです。</small>`+POP('誘電体を入れると C がふえるのはなぜ？','誘電体の中で誘電分極がおこり，極板の近くに逆符号の電荷があらわれます。これが極板の電荷の電界を一部打ち消すので，同じ電荷でも電圧が下がり，C＝Q／V が大きくなります。')+POP('間隔を広げると U はどうなる？','Q 一定（切りはなし）のとき，C が小さくなるので U＝Q²／2C は大きくなります。ふえた分は，引き合う極板を引きはなした外力の仕事です（N14）。');}},
 capnet:{title:'コンデンサーのつなぎかた',ctl:[['C1','C₁〔μF〕',1,6,1,2],['C2','C₂〔μF〕',1,6,1,3],['V','電池の電圧 V〔V〕',6,24,6,12],['md','つなぎかた',0,1,1,0,['並列','直列']]],
  draw(v){let s='';const par=v.md==0;
   if(par){s+=el('E',50,200,50,80,v.V+'V',-26)+ln(50,80,150,80)+ln(150,80,300,80)+ln(50,200,300,200)+el('C',180,80,180,200,'C₁ '+v.C1+'μF',-50)+el('C',300,80,300,200,'C₂ '+v.C2+'μF',-50)+dot(180,80)+dot(180,200);
    const Q1=v.C1*v.V,Q2=v.C2*v.V;s+=T(180,225,'Q₁＝'+Q1+'μC','#E8505B',12)+T(300,225,'Q₂＝'+Q2+'μC','#E8505B',12);}
   else{s+=el('E',50,200,50,80,v.V+'V',-26)+ln(50,80,100,80)+el('C',100,80,200,80,'C₁ '+v.C1+'μF',-28)+el('C',200,80,300,80,'C₂ '+v.C2+'μF',-28)+ln(300,80,330,80)+ln(330,80,330,200)+ln(330,200,50,200);
    s+=`<rect x="150" y="60" width="100" height="40" fill="none" stroke="${PK}" stroke-dasharray="5 4"/>`+T(200,125,'孤立部分（合計0）',PK,12);}
   return SV(380,260,s);},
  info(v){const par=v.md==0;if(par){const C=v.C1+v.C2;return `合成容量 C＝C₁＋C₂＝<span class="big">${C} μF</span><br>電圧：どちらも ${v.V}V（共通）<br>Q₁＝C₁V＝${v.C1*v.V}μC，Q₂＝C₂V＝${v.C2*v.V}μC<br><small>並列は<b>電圧が共通</b>。電気量は容量に比例して分かれます。極板を横にならべて面積を広げたのと同じです。</small>`;}
   const C=v.C1*v.C2/(v.C1+v.C2),Q=C*v.V;return `合成容量 ${FRH('1','C')}＝${FRH('1','C₁')}＋${FRH('1','C₂')} → C＝<span class="big">${r2(C)} μF</span><br>電気量：どちらも Q＝CV＝${r2(Q)}μC（共通）<br>V₁＝Q／C₁＝${r2(Q/v.C1)}V，V₂＝Q／C₂＝${r2(Q/v.C2)}V<br><small>直列は<b>電気量が共通</b>。電圧は容量に<b>反比例</b>して分かれます（小さい C に大きな電圧）。</small>`+POP('なぜ電気量が同じになるの？','点線で囲んだ部分は，どこともつながっていない孤立部分です。はじめ電荷0なので，C₁ の右の極板に －Q がたまれば，C₂ の左の極板には ＋Q がたまり，合計0のままです。');}},
 capU:{title:'充電のエネルギー（Q－V グラフの面積）',ctl:[['q','充電の進み具合〔％〕',0,100,5,60],['mode','見るもの',0,1,1,0,['静電エネルギー U','電池の仕事とジュール熱']]],
  draw(v){const x0=60,y0=240,W_=260,H_=170,qx=x0+W_*v.q/100,qy=y0-H_*v.q/100;let s=graphAx(x0,y0,W_+40,H_+30,'Q','電圧');
   s+=ln(x0,y0-H_,x0+W_,y0-H_,'#999',1,'4 4')+T(x0-8,y0-H_+4,'E','#222',13,'end')+ln(x0,y0,x0+W_,y0-H_,'#222',2)+ln(x0+W_,y0,x0+W_,y0-H_,'#999',1,'4 4')+T(x0+W_,y0+16,'CE','#222',12);
   if(v.mode==1)s+=`<rect x="${x0}" y="${y0-H_}" width="${qx-x0}" height="${H_}" fill="#FFE1B8" opacity=".85"/>`+T((x0+qx)/2,y0-H_+18,v.q>15?'熱':'',OR,13);
   s+=`<polygon points="${x0},${y0} ${qx},${y0} ${qx},${qy}" fill="#FFC2DD"/>`+ln(x0,y0,qx,qy,PK,2.5)+`<circle cx="${qx}" cy="${qy}" r="5" fill="${PK}"/>`+(v.q>25?T(qx-(qx-x0)/3,y0-12,'U',PK,14):'');
   return SV(380,270,s);},
  info(v){const C=2e-6,E=10,q=C*E*v.q/100,vv=q/C,U=q*vv/2;return `C＝2.0μF，E＝10V の例：<br>いまの電気量 q＝${S3(q)} C，電圧 v＝${r2(vv)} V<br>静電エネルギー U＝${FRH('1','2')}qv＝<span class="big">${S3(U)} J</span>${v.mode==1?`<br>電池の仕事 W＝qE＝${S3(q*E)} J（長方形）<br>ジュール熱＝W－U（オレンジ）`:''}<br><small>${v.mode==0?'電圧は0からだんだん上がるので，エネルギーは<b>三角形の面積</b> (1／2)QV です。':'電池はいつも E の電圧で電荷を送るので，仕事は長方形。充電し終わると，<b>電池の仕事の半分が U，残り半分が抵抗のジュール熱</b>になります（抵抗の大きさによらない）。'}</small>`+POP('なぜ (1／2) がつくの？','最初は電圧0なので電荷を運ぶのに仕事はいらず，たまるにつれて大変になります。平均すると最後の電圧の半分なので，U＝(1／2)QV になります。');}},
 qshare:{title:'スイッチの切りかえ（電気量の保存）',ctl:[['C1','C₁〔μF〕',1,6,1,4],['C2','C₂〔μF〕',1,6,1,2],['V0','C₁ をはじめに充電した電圧〔V〕',6,24,6,12],['st','スイッチ',0,1,1,0,['a側（C₁ を充電）','b側（C₂ とつなぐ）']]],
  draw(v){const Q0=v.C1*v.V0,Vf=Q0/(v.C1+v.C2),Q1=v.st?v.C1*Vf:Q0,Q2=v.st?v.C2*Vf:0;let s=el('E',40,200,40,60,v.V0+'V',-26)+ln(40,60,110,60)+ln(260,60,320,60)+el('C',190,90,190,200,'C₁',-28)+el('C',320,60,320,200,'C₂',30)+ln(40,200,320,200)+dot(110,60)+dot(260,60)+T(110,48,'a','#222',13)+T(260,48,'b','#222',13);
   s+=ln(190,90,v.st?255:115,v.st?62:62,'#222',2.5)+dot(190,90);
   const bar=(x,Q,c)=>`<rect x="${x}" y="${250-Q*1.2}" width="26" height="${Q*1.2}" fill="${c}"/>`;return SV(380,260,s);},
  info(v){const Q0=v.C1*v.V0,Vf=Q0/(v.C1+v.C2),U0=v.C1*v.V0*v.V0/2,U1=(v.C1+v.C2)*Vf*Vf/2;
   return v.st==0?`C₁ に Q₀＝C₁V₀＝<span class="big">${Q0} μC</span>，U₀＝${r2(U0)}μJ がたまっています。C₂ は電荷0です。`:
   `つないだあと，2つは並列なので電圧が共通。<br><b>電気量の和が保存</b>：${Q0}＝(${v.C1}＋${v.C2})V → V＝<span class="big">${r2(Vf)} V</span><br>Q₁＝${r2(v.C1*Vf)}μC，Q₂＝${r2(v.C2*Vf)}μC<br>エネルギー：${r2(U0)}μJ → ${r2(U1)}μJ（${r2(U0-U1)}μJ が熱などで失われる）<br><small>電気量は保存されますが，静電エネルギーは保存されません。</small>`+POP('エネルギーはどこへ消えたの？','電荷が導線を移るときに，導線の抵抗でジュール熱になったり，電磁波として出ていったりします。');}},
 envs:{title:'導線の中の電子の動き（I＝envS）',ctl:[['I','電流 I〔A〕',0.5,5,0.5,1],['S','断面積 S〔mm²〕',0.5,4,0.5,1]],
  draw(v){const n=8.5e28,vv=v.I/(EL*n*v.S*1e-6),h=24+v.S*16,yc=130;let s=`<rect x="20" y="${yc-h/2}" width="340" height="${h}" fill="#F4E9D8" stroke="#222" stroke-width="1.5"/>`;
   const dur=(2.2e-4/vv*6).toFixed(2),cnt=Math.round(6+v.S*5);let r=7;const rnd=()=>{r=(r*9301+49297)%233280;return r/233280};
   for(let i=0;i<cnt;i++){const y=yc-h/2+6+rnd()*(h-12),x=20+rnd()*340;s+=`<circle r="4" cy="${y.toFixed(0)}" fill="${NCq}"><animate attributeName="cx" values="${x.toFixed(0)};20;360;${x.toFixed(0)}" keyTimes="0;${((x-20)/340).toFixed(2)};${((x-20)/340).toFixed(2)};1" dur="${dur}s" repeatCount="indefinite"/></circle>`;}
   s+=svgArrow(150,yc-h/2-20,250,yc-h/2-20,OR,4)+T(200,yc-h/2-30,'電流 I','#E07B00',14)+svgArrow(250,yc+h/2+20,150,yc+h/2+20,NCq,3)+T(200,yc+h/2+40,'電子の動く向き','#3A6EA5',13);
   return SV(380,270,s);},
  info(v){const n=8.5e28,vv=v.I/(EL*n*v.S*1e-6);return `銅（n＝8.5×10²⁸個/m³）の場合：<br>v＝${FRH('I','enS')}＝<span class="big">${S3(vv)} m/s</span><br>（1秒に約 ${r2(vv*1000)} mm）<br><small>・電流を大きくすると電子は速くなり，太くすると遅くなります。<br>・アニメーションは見やすいように速くしています。本当はかたつむりより遅いのです！</small>`+POP('スイッチを入れるとすぐ電灯がつくのはなぜ？','導線の中にはもともと電子がぎっしりつまっています。スイッチを入れると電界が光の速さに近い速さで伝わり，導線じゅうの電子がいっせいに動き出すからです。ところてんを押し出すようなイメージです。')+POP('電子と電流の向きが逆なのはなぜ？','電流の向きは，電子が発見される前に「正の電荷が流れる向き」と決められました。電子は負の電荷なので，電流と逆向きに動きます。');}},
 ohm2:{title:'抵抗のつなぎかた（直列・並列）',ctl:[['R1','R₁〔Ω〕',1,12,1,4],['R2','R₂〔Ω〕',1,12,1,12],['V','電池の電圧〔V〕',6,24,6,12],['md','つなぎかた',0,1,1,0,['直列','並列']]],
  draw(v){let s='';const ser=v.md==0;const R=ser?v.R1+v.R2:v.R1*v.R2/(v.R1+v.R2),I=v.V/R,w=I0=>Math.min(8,1.5+I0*0.8);
   if(ser){s+=el('E',50,210,50,70,v.V+'V',-26)+ln(50,70,90,70)+el('R',90,70,200,70,'R₁ '+v.R1+'Ω',-22)+el('R',200,70,310,70,'R₂ '+v.R2+'Ω',-22)+ln(310,70,330,70)+ln(330,70,330,210)+ln(330,210,50,210)+curA(160,230,120,230,'',w(I));}
   else{s+=el('E',50,210,50,70,v.V+'V',-26)+ln(50,70,330,70)+ln(50,210,330,210)+el('R',190,70,190,210,'R₁ '+v.R1+'Ω',-48)+el('R',330,70,330,210,'R₂ '+v.R2+'Ω',-48)+dot(190,70)+dot(190,210)+curA(120,230,90,230,'',w(I))+curA(205,110,205,150,'',w(v.V/v.R1))+curA(345,110,345,150,'',w(v.V/v.R2));}
   return SV(380,260,s);},
  info(v){const ser=v.md==0;if(ser){const R=v.R1+v.R2,I=v.V/R;return `合成抵抗 R＝R₁＋R₂＝<span class="big">${r2(R)} Ω</span><br>電流 I＝V／R＝${r2(I)} A（どこも同じ）<br>V₁＝R₁I＝${r2(v.R1*I)}V，V₂＝R₂I＝${r2(v.R2*I)}V<br><small>直列は<b>電流が共通</b>，電圧は抵抗に比例して分かれます。</small>`;}
   const R=v.R1*v.R2/(v.R1+v.R2);return `合成抵抗 ${FRH('1','R')}＝${FRH('1','R₁')}＋${FRH('1','R₂')} → R＝<span class="big">${r2(R)} Ω</span><br>I₁＝V／R₁＝${r2(v.V/v.R1)}A，I₂＝V／R₂＝${r2(v.V/v.R2)}A，全体 ${r2(v.V/R)}A<br><small>並列は<b>電圧が共通</b>。電流は抵抗に反比例して分かれ，合成抵抗はいちばん小さい抵抗より小さくなります（矢印の太さ＝電流の大きさ）。</small>`+POP('2つなら「和分の積」','R＝R₁R₂／(R₁＋R₂)。3つ以上のときは 1／R＝1／R₁＋1／R₂＋1／R₃ で計算します。');}},
 intr:{title:'電池の内部抵抗と端子電圧',ctl:[['E','起電力 E〔V〕',1.5,9,1.5,3],['r','内部抵抗 r〔Ω〕',0,4,0.5,1],['R','外部抵抗 R〔Ω〕',0,20,1,5]],
  draw(v){const I=v.r+v.R>0?v.E/(v.r+v.R):0,Vt=v.E-v.r*I;let s=`<rect x="22" y="70" width="56" height="150" fill="none" stroke="#888" stroke-dasharray="5 4"/>`+T(50,62,'電池','#666',12)+el('E',50,215,50,160,'E',-22)+el('R',50,160,50,80,'r',-22)+ln(50,80,50,40)+ln(50,40,160,40)+el('R',160,40,160,250,'R',24)+ln(160,250,50,250)+ln(50,250,50,215)+curA(80,40,130,40,'I');
   const gx=210,gy=240,sx=150/3,sy=170/9;s+=graphAx(gx,gy,160,190,'I〔A〕','V〔V〕');const Imax=v.r>0?v.E/v.r:3;s+=ln(gx,gy-v.E*sy,gx+Math.min(3,Imax)*sx,gy-(v.E-v.r*Math.min(3,Imax))*sy,PK,2.5)+T(gx-4,gy-v.E*sy+4,'E','#222',12,'end');
   if(I<=3)s+=`<circle cx="${gx+I*sx}" cy="${gy-Vt*sy}" r="5" fill="${PK}"/>`+ln(gx+I*sx,gy,gx+I*sx,gy-Vt*sy,'#999',1,'3 3');
   return SV(380,270,s);},
  info(v){const I=v.r+v.R>0?v.E/(v.r+v.R):Infinity,Vt=v.E-v.r*I;return `I＝${FRH('E','R＋r')}＝<span class="big">${isFinite(I)?r2(I)+' A':'∞'}</span><br>端子電圧 V＝E－rI＝${isFinite(I)?r2(Vt):'—'} V<br>内部で失う電力 rI²＝${isFinite(I)?r2(v.r*I*I):'—'} W<br><small>・R を小さくして電流を大きくするほど，端子電圧は下がります（グラフの点が右下へ）。<br>・グラフの縦軸との交点が E，傾きの大きさが r です。</small>`+POP('R＝0 にすると？','両極を導線で直接つなぐ「短絡（ショート）」です。I＝E／r の大きな電流が流れ，電池が熱くなって危険です。');}},
 meter:{title:'分流器と倍率器',ctl:[['md','メーター',0,1,1,0,['電流計＋分流器','電圧計＋倍率器']],['n','測れる範囲を何倍に？',2,20,1,10]],
  draw(v){let s='';if(v.md==0){s+=ln(20,140,90,140)+ln(90,140,90,80)+ln(90,140,90,200)+el('A',90,80,290,80,'r_A＝9.0Ω'.replace('_A','<tspan font-size="10" dy="4">A</tspan><tspan dy="-4"> </tspan>'),-26)+el('R',90,200,290,200,'R（分流器）',28)+ln(290,80,290,200)+ln(290,140,360,140)+dot(90,140)+dot(290,140)+curA(30,128,75,128,v.n*10+'mA');
    const f=1/v.n;s+=`<rect x="110" y="240" width="${200*f}" height="16" fill="${OR}"/><rect x="${110+200*f}" y="240" width="${200*(1-f)}" height="16" fill="#FFD29A"/>`+T(110,272,'電流計 10mA','#E07B00',11,'start')+T(310,272,'分流器 '+(v.n-1)*10+'mA','#b36b00',11,'end');}
   else{s+=ln(20,110,60,110)+el('V',60,110,180,110,'r_V＝1.0kΩ'.replace('_V','<tspan font-size="10" dy="4">V</tspan><tspan dy="-4"> </tspan>'),-26)+el('R',180,110,330,110,'R（倍率器）',-22)+ln(330,110,360,110);
    const f=1/v.n;s+=`<rect x="60" y="160" width="${270*f}" height="20" fill="${PK}" opacity=".8"/><rect x="${60+270*f}" y="160" width="${270*(1-f)}" height="20" fill="#FFC2DD"/>`+T(60,200,'電圧計 3.0V','#D6006F',11,'start')+T(330,200,'倍率器 '+r2(3*(v.n-1))+'V','#a0005a',11,'end')+T(195,150,'全体 '+r2(3*v.n)+'V','#222',12);}
   return SV(380,280,s);},
  info(v){return v.md==0?`電流計（最大10mA，r<sub>A</sub>＝9.0Ω）で ${v.n*10}mA まで測る：<br>分流器に (n－1)I₀＝${(v.n-1)*10}mA を流す。並列なので電圧が同じ：<br>9.0×10＝R×${(v.n-1)*10}<br>R＝${FRH('r<sub>A</sub>','n－1')}＝<span class="big">${r2(9/(v.n-1))} Ω</span><br><small>分流器は電流計に<b>並列</b>。ほとんどの電流をわき道に流すので，小さな抵抗です。</small>`:
   `電圧計（最大3.0V，r<sub>V</sub>＝1.0kΩ）で ${3*v.n}V まで測る：<br>倍率器に (n－1)V₀＝${r2(3*(v.n-1))}V を受けもたせる。直列なので電流が同じ：<br>R＝(n－1)r<sub>V</sub>＝<span class="big">${r2(v.n-1)} kΩ</span><br><small>倍率器は電圧計に<b>直列</b>。電圧は抵抗に比例して分かれるので，大きな抵抗です。</small>`;}},
 hill:{title:'電位の山登り（キルヒホッフの第2法則）',ctl:[['E1','E₁〔V〕（時計回りに流そうとする）',2,12,1,6],['E2','E₂〔V〕（＋＝同じ向き，－＝逆向き）',-8,8,1,-2],['R1','R₁〔Ω〕',1,5,1,1],['R2','R₂〔Ω〕',1,5,1,1]],
  draw(v){const I=(v.E1+v.E2)/(v.R1+v.R2);let s=el('E',40,110,40,30,'E₁',-22)+el('R',40,30,330,30,'R₁',-20)+el(v.E2>=0?'E':'E',330,v.E2>=0?30:110,330,v.E2>=0?110:30,'E₂',v.E2>=0?24:-24)+el('R',330,110,40,110,'R₂',20)+T(40,128,'A','#222',13);
   if(Math.abs(I)>1e-9)s+=I>0?curA(150,58,220,58,'I'):curA(220,58,150,58,'I');
   const lv=[0,v.E1,v.E1-v.R1*I,v.E1-v.R1*I+v.E2,0],mx=Math.max(...lv.map(Math.abs),1),gy=225,sc=70/mx,X=[40,60,180,200,330,350];
   let d=`M${X[0]} ${gy}`;d+=` L${X[1]} ${gy} L${X[1]} ${gy-lv[1]*sc} L${X[2]} ${gy-lv[1]*sc} L${X[3]} ${gy-lv[2]*sc}`.replace(/L(\d+) ([\d.-]+) L(\d+) ([\d.-]+)$/,'');
   d=`M40 ${gy} L60 ${gy} L60 ${gy-lv[1]*sc} L160 ${gy-lv[2]*sc} L180 ${gy-lv[2]*sc} L180 ${gy-lv[3]*sc} L320 ${gy} L350 ${gy}`;
   s+=ln(30,gy,360,gy,'#bbb',1)+`<path d="${d}" fill="none" stroke="${PK}" stroke-width="2.5"/>`+T(60,gy-lv[1]*sc-8,'＋E₁','#E8505B',12,'start')+T(115,gy-(lv[1]+lv[2])/2*sc-10,'－R₁I',NCq,12)+T(186,gy-(lv[2]+lv[3])/2*sc,(v.E2>=0?'＋':'－')+'E₂',v.E2>=0?RCq:NCq,12,'start')+T(255,gy-lv[3]/2*sc-12,'－R₂I',NCq,12)+T(20,gy-80,'電位','#555',11,'start');
   return SV(380,280,s);},
  info(v){const I=(v.E1+v.E2)/(v.R1+v.R2);return `時計回りに1周：<br>起電力の和 ${v.E1}${v.E2>=0?'＋':'－'}${Math.abs(v.E2)}＝${v.E1+v.E2} V<br>電圧降下の和 (${v.R1}＋${v.R2})I<br>I＝<span class="big">${r2(I)} A</span>${I<0?'（負 → 実際は反時計回り）':''}<br><small>下のグラフは，A から時計回りに進んだときの電位です。電池で上り，抵抗で下り，1周すると<b>元の高さにもどります</b>。</small>`+POP('電池を逆向きに通ると？','＋極から－極へ通るときは，電位が E だけ下がります。だから回る向きと逆向きの電池は「－E」として足します。');}},
 kirsteps:{title:'キルヒホッフの法則で解く（R11 の例題）',ctl:[['st','ステップ',1,6,1,1,['① 電流を仮に決める','② 第1法則','③ 左の1周','④ 右の1周','⑤ 連立して解く','⑥ 負の答えの意味']]],
  draw(v){const H=60,B=210;let s=ln(50,H,330,H)+ln(50,B,330,B)+el('E',50,B,50,150,'14V',-28)+el('R',50,150,50,H,'2.0Ω',-30)+el('E',190,B,190,150,'7.0V',-30)+el('R',190,150,190,H,'1.0Ω',-30)+el('R',330,H,330,B,'4.0Ω',32)+dot(190,H)+dot(190,B);
   if(v.st>=1)s+=curA(65,130,65,95,'I₁')+curA(205,130,205,95,'I₂')+curA(345,115,345,150,'I₃');
   if(v.st==2)s+=`<circle cx="190" cy="${H}" r="14" fill="none" stroke="${PK}" stroke-width="3"/>`;
   if(v.st==3)s+=`<rect x="64" y="${H+10}" width="250" height="${B-H-20}" rx="12" fill="none" stroke="${PK}" stroke-width="2.5" stroke-dasharray="6 4"/>`+T(250,135,'左の電池と 4.0Ω の1周',PK,12);
   if(v.st==4)s+=`<rect x="204" y="${H+10}" width="112" height="${B-H-20}" rx="12" fill="none" stroke="#2a9d4b" stroke-width="2.5" stroke-dasharray="6 4"/>`;
   if(v.st==6)s+=svgArrow(225,95,225,130,'#2a9d4b',3)+T(232,115,'実際は下向き 1.0A','#2a9d4b',12,'start');
   return SV(380,260,s);},
  info(v){return ['電流の向きを<b>仮に</b>決めて，I₁・I₂・I₃ と名前をつけます。わからなくてもかまいません。答えが負なら逆向きだっただけです。'+POP('向きはどう決めればいい？','どちらでもよいのですが，「電池が流そうとする向き」にしておくと符号のミスが少なくなります。'),
   '上の交点に入る電流＝出る電流（第1法則）：<br><b>I₁＋I₂＝I₃</b>'+POP('なぜ入る＝出る？','交点に電荷がたまることはないからです（電気量の保存）。水道管の分かれ道と同じです。'),
   '左の電池 → 2.0Ω → 4.0Ω と1周（時計回り）：<br>起電力 14＝電圧降下 2.0I₁＋4.0I₃'+POP('なぜ 1.0Ω の枝を通らないの？','どの1周を選んでもかまいません。式が簡単になる1周を選びます。'),
   '右の電池 → 1.0Ω → 4.0Ω と1周：<br>7.0＝1.0I₂＋4.0I₃',
   'I₃＝I₁＋I₂ を代入：<br>14＝6.0I₁＋4.0I₂，7.0＝4.0I₁＋5.0I₂<br>1つ目×2－2つ目×3：28－21＝(8.0－15)I₂ → I₂＝<b>－1.0A</b><br>I₁＝<b>3.0A</b>，I₃＝<b>2.0A</b>'+POP('連立方程式がにがてなら','1つの文字について解いて，もう1つの式に代入する「代入法」でもかまいません。数を整数にそろえてから計算するとミスが減ります。'),
   'I₂＝－1.0A は，<b>仮に決めた上向きと逆の下向き</b>に 1.0A 流れているという意味です。7.0V の電池は，14V の電池に押し返されて逆向きに電流が流れています（充電されている）。'][v.st-1]+'<div style="margin-top:6px"><small>「次へ ▶」でステップを進めよう。</small></div>';}},
 bridge:{title:'ホイートストンブリッジ',ctl:[['R1','R₁〔Ω〕',5,40,5,10],['R2','R₂〔Ω〕',5,40,5,20],['R3','R₃〔Ω〕',5,40,5,15],['Rx','Rₓ〔Ω〕',5,40,5,25]],
  draw(v){const E=10,VP=E*v.R2/(v.R1+v.R2),VQ=E*v.Rx/(v.R3+v.Rx),dV=VP-VQ;let s=el('R',40,60,190,60,'R₁ '+v.R1+'Ω',-20)+el('R',190,60,340,60,'R₂ '+v.R2+'Ω',-20)+el('R',40,190,190,190,'R₃ '+v.R3+'Ω',22)+el('R',190,190,340,190,'Rₓ '+v.Rx+'Ω',22)+ln(40,60,40,190)+ln(340,60,340,190)+el('G',190,60,190,190,'',0)+dot(190,60)+dot(190,190)+ln(40,190,40,250)+el('E',340,250,40,250,'10V',-16)+ln(340,250,340,190);
   const a=Math.max(-60,Math.min(60,dV*25))*Math.PI/180;s+=ln(190,125,190+12*Math.sin(a),125-12*Math.cos(a),PK,2.5);s+=T(190,45,'P','#222',13)+T(205,210,'Q','#222',13,'start');
   s+=T(265,130,Math.abs(dV)<1e-9?'電流0（つりあい）':(dV>0?'P→Q に流れる':'Q→P に流れる'),Math.abs(dV)<1e-9?PK:'#555',13);
   return SV(380,275,s);},
  info(v){const E=10,VP=E*v.R2/(v.R1+v.R2),VQ=E*v.Rx/(v.R3+v.Rx);return `点Pの電位：${r2(VP)} V，点Qの電位：${r2(VQ)} V（右はしを0V）<br>PQ間の電位差：<span class="big">${r2(Math.abs(VP-VQ))} V</span><br>${FRH('R₁','R₂')}＝${r2(v.R1/v.R2)}，${FRH('R₃','R<sub>x</sub>')}＝${r2(v.R3/v.Rx)}<br><small>R₁／R₂＝R₃／R<sub>x</sub> のとき，P と Q が<b>同じ電位</b>になり，検流計 G に電流が流れません。これを使うと，わからない抵抗 R<sub>x</sub> を求められます（R<sub>x</sub>＝${r2(v.R2*v.R3/v.R1)}Ω にするとつりあう）。</small>`+POP('なぜ比が等しいとつりあうの？','上の枝でも下の枝でも，電圧は抵抗の比で分かれます。比が同じなら，P と Q の電位も同じになるからです。');}},
 lamp:{title:'電球の特性曲線と直線の交点',ctl:[['E','電池の電圧 E〔V〕',2,10,1,6],['R','直列の抵抗 R〔Ω〕',5,20,5,10]],
  draw(v){const x0=50,y0=240,sx=36,sy=250;let s='';for(let i=1;i<=8;i++)s+=ln(x0+i*sx,y0,x0+i*sx,y0-0.8*sy,'#eee',1);for(let i=1;i<=8;i++)s+=ln(x0,y0-i*0.1*sy,x0+8*sx,y0-i*0.1*sy,'#eee',1);
   s+=graphAx(x0,y0,8*sx+20,0.8*sy+16,'V〔V〕','I〔A〕');for(let i=2;i<=8;i+=2)s+=T(x0+i*sx,y0+14,i,'#555',10)+T(x0-6,y0-i*0.1*sy+4,'0.'+i,'#555',10,'end');
   let d='';for(let V=0;V<=8.01;V+=0.1)d+=(d?'L':'M')+(x0+V*sx).toFixed(1)+' '+(y0-0.2828*Math.sqrt(V)*sy).toFixed(1);s+=`<path d="${d}" fill="none" stroke="#222" stroke-width="2.5"/>`;
   const Ie=v.E/v.R;const xe=Math.min(v.E,8);s+=ln(x0,y0-Math.min(Ie,0.8)*sy*(Ie>0.8?1:1),x0+xe*sx,y0-(v.E-xe)/v.R*sy,PK,2).replace('<line','<line clip-path="none"');
   const b=0.2828*v.R,sq=(-b+Math.sqrt(b*b+4*v.E))/2,V=sq*sq,I=0.2828*sq;if(V<=8)s+=`<circle cx="${x0+V*sx}" cy="${y0-I*sy}" r="6" fill="${PK}"/>`;
   return SV(380,270,s);},
  info(v){const b=0.2828*v.R,sq=(-b+Math.sqrt(b*b+4*v.E))/2,V=sq*sq,I=0.2828*sq;return `電池・抵抗・電球を1周：<b>${v.E}＝V＋${v.R}I</b><br>この直線（ピンク）と特性曲線の交点が答え：<br>V＝<span class="big">${r2(V)} V</span>，I＝<span class="big">${r2(I)} A</span><br><small>電球は温度で抵抗が変わるので，オームの法則だけでは解けません。<b>回路の式（直線）</b>と<b>電球の性質（曲線）</b>の両方を満たす点を，グラフの交点で探します。</small>`+POP('直線のかきかた','V＝0 のとき I＝E／R，I＝0 のとき V＝E。この2点を結べば直線がかけます。')+POP('曲線がだんだん寝てくるのはなぜ？','電圧を上げるとフィラメントが熱くなり，原子の熱運動が激しくなって電子が通りにくくなる（抵抗が大きくなる）からです。');}},
 rc:{title:'コンデンサーの充電・放電（直後と十分後）',ctl:[['md','ようす',0,1,1,0,['充電','放電']],['R','抵抗 R〔kΩ〕',1,5,1,2],['C','容量 C〔μF〕',1,5,1,5],['t','スイッチを入れてからの時間〔ms〕',0,50,1,0]],
  draw(v){const E=12,tau=v.R*v.C,ex=Math.exp(-v.t/tau),I=E/v.R*ex,Vc=v.md==0?E*(1-ex):E*ex;let s='';
   s+=(v.md==0?el('E',40,180,40,60,'12V',-26):ln(40,180,40,60))+ln(40,60,150,60)+el('R',40,60,150,60,'R',-18)+ln(150,60,150,180)+el('C',150,60,150,180,'C',26)+ln(150,180,40,180);
   const f=Vc/E;s+=`<rect x="128" y="104" width="44" height="12" fill="#E8505B" opacity="${(0.15+0.85*f).toFixed(2)}"/>`.replace(/.*/,'');
   s+=T(150,100,'＋'+r2(v.C*Vc)+'μC','#E8505B',11)+(I>0.05?curA(70,80,120,80,'I'):'');
   const gx=200,gy=240,W_=160,H_=190,sx=W_/50;s+=graphAx(gx,gy,W_+10,H_+10,'t','');
   let d1='',d2='';for(let t=0;t<=50;t+=0.5){const e=Math.exp(-t/tau);d1+=(d1?'L':'M')+(gx+t*sx).toFixed(1)+' '+(gy-(e)*H_*0.9).toFixed(1);d2+=(d2?'L':'M')+(gx+t*sx).toFixed(1)+' '+(gy-(v.md==0?1-e:e)*H_*0.9).toFixed(1);}
   s+=`<path d="${d1}" fill="none" stroke="${OR}" stroke-width="2.5"/><path d="${d2}" fill="none" stroke="${PK}" stroke-width="2.5" stroke-dasharray="${v.md==0?'':'6 3'}"/>`+ln(gx+v.t*sx,gy,gx+v.t*sx,gy-H_,'#888',1,'3 3')+T(gx+W_,gy-H_*0.9*(v.md==0?1:0)-8+(v.md==0?0:-10),'C の電圧',PK,11,'end')+T(gx+30,gy-H_*0.9-6,'電流',OR,11,'start');
   s+=`<circle cx="${gx+v.t*sx}" cy="${gy-ex*H_*0.9}" r="4" fill="${OR}"/><circle cx="${gx+v.t*sx}" cy="${gy-(Vc/E)*H_*0.9}" r="4" fill="${PK}"/>`;
   return SV(380,270,s);},
  info(v){const E=12,tau=v.R*v.C,ex=Math.exp(-v.t/tau),I=E/v.R*ex,Vc=v.md==0?E*(1-ex):E*ex;return `電流 I＝<span class="big">${r2(I)} mA</span>，コンデンサーの電圧＝${r2(Vc)} V，電気量＝${r2(v.C*Vc)} μC<br>${v.t==0?'<b>直後</b>：'+(v.md==0?'電荷0なので C の電圧は0。C は<b>導線と同じ</b>で，I＝E／R＝'+r2(E/v.R)+'mA':'C の電圧 12V がそのまま R にかかり，I＝'+r2(E/v.R)+'mA'):v.t>=5*tau?'<b>十分後</b>：'+(v.md==0?'充電が終わり電流0。C は<b>切れた導線</b>と同じで，Q＝CE':'放電が終わり，電荷も電流も0'):'電流はだんだん小さくなります。'}<br><small>R や C を大きくすると，ゆっくり充電（放電）します。</small>`+POP('なぜ電流がだんだん減るの？','充電が進むとコンデンサーの電圧が上がり，抵抗にかかる電圧（E－V<sub>C</sub>）が小さくなるからです。')+POP('充電でできる熱は？','電池の仕事 QE のうち半分の (1／2)CE² が静電エネルギー，残り半分が抵抗のジュール熱になります（N9）。放電のときは (1／2)CV² が全部ジュール熱になります。');}},
});
Object.assign(WMAP,{D3:['coul'],D4:['coul'],D5:['efield'],D6:['efield'],D7:['efield'],D8:['gauss','efield'],D9:['ved','uni'],D10:['uni'],D11:['ptpot'],D12:['efield','ptpot'],D13:['uni'],D14:['ptpot'],D15:['defl'],
 N2:['gauss','capd'],N3:['capd'],N4:['capd'],N5:['capnet'],N6:['capnet'],N7:['capnet'],N8:['capU'],N9:['capU'],N10:['qshare'],N11:['capnet'],N14:['capd'],N16:['qshare'],
 R2:['envs'],R4:['ohm2'],R6:['intr'],R7:['meter'],R8:['meter'],R10:['hill'],R11:['kirsteps','hill'],R12:['bridge'],R13:['lamp'],R14:['rc'],R15:['rc'],R16:['rc']});

/* ===== 磁気の動く図（電流と磁界・電磁誘導・交流） ===== */
const MG='#2A9D4B',MU0=4*Math.PI*1e-7;
const odot=(x,y,r=9,c='#222')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${c}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="${r*0.3}" fill="${c}"/>`;
const ocross=(x,y,r=9,c='#222')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${c}" stroke-width="2"/>`+ln(x-r*0.6,y-r*0.6,x+r*0.6,y+r*0.6,c,2)+ln(x-r*0.6,y+r*0.6,x+r*0.6,y-r*0.6,c,2);
const bsym=(x,y,o,r=6)=>o?`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${MG}" stroke-width="1.3"/><circle cx="${x}" cy="${y}" r="${r*0.32}" fill="${MG}"/>`:`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${MG}" stroke-width="1.3"/>`+ln(x-r*.65,y-r*.65,x+r*.65,y+r*.65,MG,1.3)+ln(x-r*.65,y+r*.65,x+r*.65,y-r*.65,MG,1.3);
const bfield=(x0,y0,x1,y1,o,st=36)=>{let s='';for(let x=x0+st/2;x<x1;x+=st)for(let y=y0+st/2;y<y1;y+=st)s+=bsym(x,y,o);return s;};
const coilSym=(x1,y,x2,lab='')=>{const w=x2-x1,n=4,r=w/(2*n);let d=`M${x1} ${y}`;for(let i=0;i<n;i++)d+=` a${r} ${r*1.4} 0 0 1 ${2*r} 0`;return `<path d="${d}" fill="none" stroke="#222" stroke-width="2.2"/>`+(lab?T((x1+x2)/2,y-22,lab,'#222',13):'');};
const coilV=(x,y1,y2,lab='',lo=26)=>{const h=y2-y1,n=4,r=h/(2*n);let d=`M${x} ${y1}`;for(let i=0;i<n;i++)d+=` a${r*1.4} ${r} 0 0 1 0 ${2*r}`;return `<path d="${d}" fill="none" stroke="#222" stroke-width="2.2"/>`+(lab?T(x+lo,(y1+y2)/2+5,lab,'#222',13):'');};
const acSrc=(x,y)=>`<circle cx="${x}" cy="${y}" r="15" fill="#fff" stroke="#222" stroke-width="2"/><path d="M${x-9} ${y} q4.5 -9 9 0 t9 0" fill="none" stroke="#222" stroke-width="1.8"/>`;
const pathXY=(xs,ys)=>xs.map((x,i)=>(i?'L':'M')+x.toFixed(1)+' '+ys[i].toFixed(1)).join(' ');
const curveF=(x0,w,y0,a,f,c,wd=2.5,dash='')=>{const xs=[],ys=[];for(let i=0;i<=120;i++){const u=i/120;xs.push(x0+u*w);ys.push(y0-a*f(u));}return `<path d="${pathXY(xs,ys)}" fill="none" stroke="${c}" stroke-width="${wd}"${dash?` stroke-dasharray="${dash}"`:''}/>`;};
Object.assign(W,{
 wireH:{title:'直線電流のまわりの磁場（右ねじの法則）',ctl:[['I','電流 I〔A〕',1,10,1,5],['d','電流の向き',0,1,1,0,['裏から表へ ⊙','表から裏へ ⊗']],['r','点Pまでの距離 r〔m〕',0.1,0.5,0.1,0.2]],
  draw(v){const c=[150,140],sc=220,o=v.d==0;let s='';
   for(const R of [40,75,110]){s+=`<circle cx="${c[0]}" cy="${c[1]}" r="${R}" fill="none" stroke="${MG}" stroke-width="${1+v.I/5}" opacity=".8"/>`;
    for(const a of [45,135,225,315]){const t=a*Math.PI/180,x=c[0]+R*Math.cos(t),y=c[1]+R*Math.sin(t),dx=(o?1:-1)*Math.sin(t)*8,dy=(o?-1:1)*Math.cos(t)*8;s+=svgArrow(x-dx,y-dy,x+dx,y+dy,MG,2);}}
   s+=(o?odot:ocross)(c[0],c[1],12)+T(c[0],c[1]+32,'I＝'+v.I+'A','#E07B00',13);
   const px=c[0]+v.r*sc;s+=`<circle cx="${px}" cy="${c[1]}" r="5" fill="#222"/>`+T(px+8,c[1]+20,'P','#222',14,'start')+ln(c[0],c[1]+48,px,c[1]+48,'#888',1)+T((c[0]+px)/2,c[1]+64,'r','#555',13);
   const L=20+v.I*4/v.r*0.1;s+=svgArrow(px,c[1],px,c[1]+(o?-1:1)*Math.min(110,L),PK,4)+T(px+12,c[1]+(o?-1:1)*Math.min(110,L)/2,'H',PK,15,'start');
   s+=T(190,272,o?'⊙ のまわりは反時計回り':'⊗ のまわりは時計回り',PK,14);return SV(380,285,s);},
  info(v){const H=v.I/(2*Math.PI*v.r);return `H＝${FRH('I','2πr')}＝${FRH(v.I,'2π×'+r1(v.r))}＝<span class="big">${S2(H)} A/m</span><br>B＝μ₀H＝${S2(MU0*H)} T<br><small>・右手の親指を電流の向きに向けると，にぎった指の向きが磁場の向き。<br>・距離を2倍にすると H は1／2。電流を2倍にすると2倍。</small>`+POP('⊙ と ⊗ の意味は？','⊙ は矢の先（紙面の裏から表へ向かって飛んでくる），⊗ は矢の羽根（表から裏へ飛んでいく）を見たところです。');}},
 flem:{title:'電流が磁場から受ける力（フレミングの左手）',ctl:[['th','電流と磁場のなす角 θ〔°〕',0,180,15,90],['I','電流 I〔A〕',1,5,1,2],['dir','磁場 B の向き',0,1,1,0,['右向き','左向き']]],
  draw(v){const sB=v.dir==0?1:-1;let s='';for(const y of [40,95,185,240])s+=svgArrow(sB>0?20:360,y,sB>0?360:20,y,MG,2);s+=T(sB>0?350:30,30,'B',MG,15);
   const t=v.th*Math.PI/180,c=[190,140],L=110,dx=L*Math.cos(t)*sB,dy=-L*Math.sin(t);s+=ln(c[0]-dx,c[1]-dy,c[0]+dx,c[1]+dy,'#222',6)+svgArrow(c[0]-dx*0.7+6,c[1]-dy*0.7-14,c[0]-dx*0.2+6,c[1]-dy*0.2-14,OR,3.5)+T(c[0]-dx*0.45-10,c[1]-dy*0.45-24,'I',OR,15);
   const f=Math.sin(t);if(f>1e-6)s+=(sB>0?ocross:odot)(c[0]+40,c[1]+20,8+12*f,PK)+T(c[0]+75,c[1]+28,'F',PK,16);
   s+=T(190,272,f<1e-6?'平行なので力は0':(sB>0?'力は表から裏へ（⊗）':'力は裏から表へ（⊙）'),PK,14);return SV(380,285,s);},
  info(v){const B=0.5,l=0.2,F=v.I*B*l*Math.sin(v.th*Math.PI/180);return `B＝0.50T，ℓ＝0.20m として：<br>F＝IBℓ sinθ＝${v.I}×0.50×0.20×sin${v.th}°<br>＝<span class="big">${r2(F*100)/100} N</span><br><small>・力を生むのは，磁場の<b>電流に垂直な成分 B sinθ</b>だけ。<br>・θ＝90° で最大，0° と 180° で0。</small>`+POP('左手の法則の使い方','中指を電流，人差し指を磁場に向けると，親指が力の向き。「電・磁・力」と覚えます。⊗ の力は紙面に向かう向きです。');}},
 parw:{title:'平行電流が及ぼし合う力',ctl:[['I1','I₁〔A〕',1,5,1,2],['I2','I₂〔A〕（－は逆向き）',-5,5,1,3],['r','距離 r〔m〕',0.05,0.3,0.05,0.1]],
  draw(v){const x1=150-v.r*300,x2=230+v.r*300-60;let s=ln(x1,30,x1,250,'#222',5)+ln(x2,30,x2,250,'#222',5)+svgArrow(x1-16,180,x1-16,120,OR,3.5)+T(x1-30,110,'I₁',OR,14);
   if(v.I2)s+=svgArrow(x2+16,v.I2>0?180:120,x2+16,v.I2>0?120:180,OR,3.5)+T(x2+32,110,'I₂',OR,14);
   for(const y of [60,90])s+=bsym(x2-20,y,0)+bsym(x2+20,y,1);s+=T(x2,45,'B₁',MG,13);
   if(v.I2){const at=v.I2>0,L=Math.min(80,15+Math.abs(v.I1*v.I2)*4/(v.r*10));s+=svgArrow(x1,210,x1+(at?L:-L),210,PK,4)+svgArrow(x2,210,x2-(at?L:-L),210,PK,4)+T(190,272,at?'同じ向き → 引き合う':'逆向き → 退け合う',PK,15);}
   s+=ln(x1,235,x2,235,'#888',1)+T((x1+x2)/2,252,'r','#555',13);return SV(380,285,s);},
  info(v){const F=2e-7*v.I1*Math.abs(v.I2)/v.r;return `1m あたりの力：<br>F＝${FRH('μ₀I₁I₂','2πr')}＝2×10<sup>－7</sup>×${FRH(v.I1+'×'+Math.abs(v.I2),r2(v.r*100)/100)}<br>＝<span class="big">${S2(F)} N</span><br><small>・I₁ がつくる磁場 B₁＝μ₀I₁／(2πr) の中で，I₂ が力 I₂B₁ℓ を受けます。<br>・2本は<b>同じ大きさで逆向き</b>の力（作用・反作用）。</small>`;}},
 lorentz:{title:'磁場の中の荷電粒子（ローレンツ力と円運動）',ctl:[['q','電荷',0,1,1,0,['正（＋）','負（－）']],['v','速さ（目もり）',1,5,1,3],['B','磁束密度（目もり）',1,5,1,3]],
  draw(v){let s=bfield(0,0,380,250,false,38)+T(360,20,'B ⊗',MG,13,'end');const r=26*v.v/v.B*3/3*1.6,pos=v.q==0,cx=190,cy=pos?200-r:60+r,y0=pos?200:60;
   s+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${PK}" stroke-width="2" stroke-dasharray="6 4"/>`;
   const dur=(2*Math.PI/v.B).toFixed(2);s+=`<g><circle r="9" fill="${pos?'#E8505B':'#3A6EA5'}" stroke="#222"><animateMotion dur="${dur}s" repeatCount="indefinite" path="M${cx} ${y0} a${r} ${r} 0 1 ${pos?0:1} 0.01 0"/></circle></g>`;
   s+=svgArrow(cx,y0,cx+50,y0,'#222',3)+T(cx+55,y0+5,'v','#222',14,'start')+svgArrow(cx,y0,cx,y0+(pos?-1:1)*40,PK,3.5)+T(cx+8,y0+(pos?-1:1)*30,'f',PK,15,'start');
   s+=T(190,272,'r ∝ v／B，T は v によらない',PK,14);return SV(380,285,s);},
  info(v){return `ローレンツ力 f＝qvB が向心力：<br>m${FRH('v<sup>2</sup>','r')}＝qvB → r＝${FRH('mv','qB')}<br>周期 T＝${FRH('2πr','v')}＝${FRH('2πm','qB')}<br>いまの半径：<b>${v.v}／${v.B}</b> に比例（${r2(v.v/v.B*10)/10}），周期：<b>1／${v.B}</b> に比例<br><small>・速さを変えても<b>1周の時間は同じ</b>（円が大きくなるだけ）。<br>・正と負では回る向きが逆。</small>`+POP('なぜ円運動になるの？','ローレンツ力はいつも速度に垂直なので，速さは変わらず，向きだけが変わり続けます。大きさ一定で，いつも進む向きに垂直な力 → 等速円運動です。');}},
 vsel:{title:'速度選別器（電場と磁場が直交）',ctl:[['E','電場 E（目もり）',1,5,1,3],['B','磁束密度 B（目もり）',1,5,1,3],['v','電子の速さ v（目もり）',1,5,1,1]],
  draw(v){let s=ln(40,50,360,50,'#222',5)+ln(40,230,360,230,'#222',5)+T(30,55,'＋','#E8505B',16)+T(30,235,'－','#3A6EA5',16)+bfield(40,55,360,225,false,40);
   for(const x of [80,200,320])s+=svgArrow(x,58,x,222,EB,1.3).replace(/<path|<line/g,m=>m+' opacity=".4"');
   const fe=v.E,fb=v.v*v.B,net=fe-fb;let d=`M10 140`;const xs=[],ys=[];for(let x=40;x<=360;x+=8){const u=(x-40)/320;ys.push(140-net*28*u*u);xs.push(x);}d+=' '+pathXY(xs,ys).replace('M','L');
   s+=`<path d="${d}" fill="none" stroke="#3A6EA5" stroke-width="3"/>`+chg(20,140,-1,9)+svgArrow(120,135,120,135-fe*10,PK,3.5)+T(128,135-fe*10,'eE','#D6006F',13,'start')+svgArrow(140,145,140,145+fb*5,PK,3.5)+T(148,150+fb*5,'evB','#D6006F',13,'start');
   s+=T(190,270,Math.abs(net)<1e-9?'つりあって直進！':(net>0?'eE＞evB → ＋極板へ曲がる':'evB＞eE → －極板へ曲がる'),PK,14);return SV(380,285,s);},
  info(v){return `電場の力 eE ∝ ${v.E}，ローレンツ力 evB ∝ ${v.v}×${v.B}＝${v.v*v.B}<br>直進する速さ：v＝${FRH('E','B')}＝<span class="big">${r2(v.E/v.B*10)/10}</span>（目もり）<br><small>・この速さの粒子だけがまっすぐ通りぬけます（速度選別）。</small>`;}},
 lenz:{title:'レンツの法則（誘導電流の向き）',ctl:[['p','コイルに向ける極',0,1,1,0,['N極','S極']],['m','磁石の動き',0,1,1,0,['近づける','遠ざける']],['st','ステップ',1,3,1,1,['① 磁束の変化','② さまたげる磁場','③ 電流の向き']]],
  draw(v){const N=v.p==0,app=v.m==0;let s=`<ellipse cx="190" cy="200" rx="110" ry="32" fill="none" stroke="#222" stroke-width="5"/>`;
   s+=`<rect x="170" y="${app?60:30}" width="40" height="40" fill="${N?'#E8505B':'#3A6EA5'}" stroke="#222"/><rect x="170" y="${app?20:-10}" width="40" height="40" fill="${N?'#3A6EA5':'#E8505B'}" stroke="#222"/>`+T(190,(app?60:30)+26,N?'N':'S','#fff',16)+svgArrow(240,app?40:90,240,app?90:40,'#222',3)+T(250,70,app?'近づける':'遠ざける','#222',13,'start');
   const down=N;for(const x of [150,190,230])s+=svgArrow(x,118,x,250,MG,1.5,down?'':'').replace(/<path|<line/g,m=>m+' opacity=".5"');
   if(!down)for(const x of [150,190,230])s=s;
   s+=T(80,140,'磁束：'+(down?'下向き':'上向き')+(app?'が増える':'が減る'),MG,13);
   const indUp=(down&&app)||(!down&&!app);if(v.st>=2)s+=svgArrow(100,indUp?240:150,100,indUp?150:240,PK,4,'6 4')+T(90,indUp?150:250,'誘導磁場',PK,13,'end');
   if(v.st>=3){const ccw=indUp;s+=svgArrow(ccw?150:230,232,ccw?230:150,232,OR,5)+T(190,262,'上から見て'+(ccw?'反時計回り':'時計回り'),OR,15);}
   if(!down)s=s.replace(/<line x1="(150|190|230)" y1="118" x2="\1" y2="250"/g,'<line x1="$1" y1="250" x2="$1" y2="118"');
   return SV(380,285,s);},
  info(v){const N=v.p==0,app=v.m==0,indUp=(N&&app)||(!N&&!app);return ['コイルの中の磁束（磁力線）は，N極からは出ていき，S極には入ります。いまコイルの中は <b>'+(N?'下向き':'上向き')+'</b> の磁束が <b>'+(app?'増えて':'減って')+'</b> います。'+POP('磁力線の向き','磁石の外では，磁力線は N極から出て S極に入ります。'),
   (app?'増える':'減る')+'のを<b>さまたげる</b>ために，コイルは <b>'+(indUp?'上向き':'下向き')+'</b> の磁場をつくります。<br><small>増える → 逆向き，減る → 同じ向き。</small>',
   '上向きの磁場をつくる電流は，上から見て反時計回り（右ねじ）。いまは <b class="big">'+(indUp?'反時計回り':'時計回り')+'</b> です。<br><small>このときコイルの上側は '+(indUp?'N':'S')+'極のようになり，磁石と'+(app?'退け合います（近づくのをじゃまする）':'引き合います（遠ざかるのをじゃまする）')+'。</small>'][v.st-1];}},
 phit:{title:'Φ－t グラフの傾きと誘導起電力',ctl:[['t','時刻 t〔s〕',0,5,0.25,1],['N','巻き数 N',10,100,10,50]],
  draw(v){const P=t=>t<2?2*t:t<4?4:t<5?4-4*(t-4):0,x0=50,sx=60,y0=120,sy=20;let s=graphAx(x0,y0,320,100,'t〔s〕','Φ〔×10⁻³Wb〕');
   const xs=[],ys=[];for(let t=0;t<=5.5;t+=0.05){xs.push(x0+t*sx);ys.push(y0-P(t)*sy);}s+=`<path d="${pathXY(xs,ys)}" fill="none" stroke="#222" stroke-width="2.5"/>`;
   const sl=v.t<2?2:v.t<4?0:v.t<5?-4:0,px=x0+v.t*sx,py=y0-P(v.t)*sy;s+=ln(px-40,py+40*sl*sy/sx,px+40,py-40*sl*sy/sx,MG,2.5,'5 3')+`<circle cx="${px}" cy="${py}" r="5" fill="${PK}"/>`;
   const g0=230;s+=graphAx(x0,g0,320,60,'t','V');const V=t=>t<2?-2:t<4?0:t<5?4:0;const vx=[],vy=[];for(let t=0;t<=5.5;t+=0.02){vx.push(x0+t*sx);vy.push(g0-V(t)*10);}s+=`<path d="${pathXY(vx,vy)}" fill="none" stroke="${PK}" stroke-width="2.5"/>`+`<circle cx="${px}" cy="${g0-V(v.t)*10}" r="5" fill="${PK}"/>`;
   return SV(380,285,s);},
  info(v){const sl=v.t<2?2:v.t<4?0:v.t<5?-4:0;return `いまの傾き ΔΦ／Δt＝${sl}×10<sup>－3</sup> Wb/s<br>起電力の大きさ V＝N｜ΔΦ／Δt｜＝${v.N}×${Math.abs(sl)}×10<sup>－3</sup>＝<span class="big">${r2(v.N*Math.abs(sl)/1000*100)/100} V</span><br><small>・Φ が大きくても，<b>変化していなければ0</b>。<br>・増えるときと減るときで，起電力の向き（下のグラフの符号）が逆。<br>・緑の点線が接線（傾き）です。</small>`;}},
 rail:{title:'レールの上を動く導体棒',ctl:[['v','速さ v〔m/s〕',1,10,1,5],['B','磁束密度 B〔T〕',0.1,1,0.1,0.4],['R','抵抗 R〔Ω〕',1,10,1,2]],
  draw(v){const l=0.5;let s=bfield(40,50,370,210,true,34)+T(372,40,'B ⊙',MG,13,'end')+ln(40,60,370,60,'#222',3)+ln(40,200,370,200,'#222',3)+el('R',40,60,40,200,'R',-22);
   const dur=(6/v.v).toFixed(2);s+=`<g><rect x="-6" y="48" width="12" height="164" fill="#C9CED6" stroke="#222"/><animateTransform attributeName="transform" type="translate" values="110 0;340 0" dur="${dur}s" repeatCount="indefinite"/>`+svgArrow(-24,80,-24,170,OR,3)+svgArrow(14,130,54,130,'#222',3)+svgArrow(-14,185,-54,185,PK,3.5)+`</g>`;
   s+=T(190,240,'電流は棒の中を上から下へ，力は運動と逆向き',PK,13)+T(190,262,'ℓ＝0.50m','#555',12);return SV(380,275,s);},
  info(v){const l=0.5,V=v.v*v.B*l,I=V/v.R,F=I*v.B*l;return `V＝vBℓ＝${v.v}×${r1(v.B)}×0.50＝<span class="big">${r2(V*100)/100} V</span><br>I＝V／R＝${r2(I*100)/100} A<br>力 F＝IBℓ＝${S2(F)} N（運動をさまたげる）<br>外力の仕事率 Fv＝${S2(F*v.v)} W ＝ 消費電力 RI²＝${S2(v.R*I*I)} W<br><small>・速さを2倍にすると，V も I も F も2倍，電力は4倍。</small>`+POP('なぜ運動と逆向きの力？','もし同じ向きの力なら，棒はどんどん加速して，エネルギーが無から生まれてしまいます。レンツの法則は，エネルギー保存の法則の表れです。');}},
 rlw:{title:'RL 回路（スイッチを入れてからの電流）',ctl:[['E','起電力 E〔V〕',3,12,3,9],['R','抵抗 R〔Ω〕',10,40,10,30],['L','自己インダクタンス L〔H〕',0.1,0.5,0.1,0.2],['t','時間 t〔ms〕',0,50,1,0]],
  draw(v){const tau=v.L/v.R*1000,I=v.E/v.R*(1-Math.exp(-v.t/tau)),x0=170,y0=230,W_=190,H_=180,Im=12/10;let s=el('E',30,200,30,80,'E',-22)+ln(30,80,130,80)+ln(30,200,130,200)+coilV(130,90,150,'L',22)+ln(130,80,130,90)+ln(130,150,130,160)+el('R',130,160,130,200,'',0);
   s+=T(116,185,'R','#222',13,'end')+graphAx(x0,y0,W_+10,H_+10,'t','I');const xs=[],ys=[];for(let t=0;t<=50;t+=0.5){xs.push(x0+t/50*W_);ys.push(y0-v.E/v.R*(1-Math.exp(-t/tau))/Im*H_);}
   s+=`<path d="${pathXY(xs,ys)}" fill="none" stroke="${PK}" stroke-width="2.5"/>`+ln(x0,y0-v.E/v.R/Im*H_,x0+W_,y0-v.E/v.R/Im*H_,'#999',1,'4 4')+T(x0-4,y0-v.E/v.R/Im*H_+4,'E/R','#555',11,'end')+`<circle cx="${x0+v.t/50*W_}" cy="${y0-I/Im*H_}" r="5" fill="${PK}"/>`;
   if(I>0.01)s+=curA(60,64,110,64,'I');return SV(380,270,s);},
  info(v){const tau=v.L/v.R*1000,I=v.E/v.R*(1-Math.exp(-v.t/tau)),VL=v.E-v.R*I;return `電流 I＝<span class="big">${r2(I*100)/100} A</span><br>コイルの電圧 V<sub>L</sub>＝E－RI＝${r2(VL*10)/10} V<br>増える割合 ΔI／Δt＝V<sub>L</sub>／L＝${r2(VL/v.L)} A/s<br>コイルのエネルギー (1／2)LI²＝${S2(v.L*I*I/2)} J<br><small>${v.t==0?'<b>直後</b>：I＝0，電池の電圧はすべてコイルにかかります。':'十分後は I＝E／R＝'+r2(v.E/v.R*100)/100+'A，コイルの電圧は0。'}<br>・L が大きいほど，ゆっくり増えます。</small>`+POP('なぜすぐに流れないの？','コイルは電流の変化をさまたげる起電力（自己誘導）を出すからです。質量のある物体が急には速くなれないのと同じです。');}},
 acgen:{title:'交流の発生（コイルを回す）',ctl:[['a','回転の角 ωt〔°〕',0,360,15,30]],
  draw(v){const t=v.a*Math.PI/180;let s=`<rect x="10" y="40" width="40" height="120" fill="#E8505B" stroke="#222"/><rect x="200" y="40" width="40" height="120" fill="#3A6EA5" stroke="#222"/>`+T(30,106,'N','#fff',18)+T(220,106,'S','#fff',18);
   for(const y of [60,100,140])s+=svgArrow(54,y,196,y,MG,1.5);
   const c=[125,100],L=55,dx=L*Math.sin(t),dy=L*Math.cos(t);s+=ln(c[0]-dx,c[1]-dy,c[0]+dx,c[1]+dy,'#222',6)+svgArrow(c[0],c[1],c[0]+40*Math.cos(t),c[1]+40*Math.sin(t)*-1*-1,'#888',2)+T(125,180,'ωt＝'+v.a+'°','#222',13);
   const x0=260,W_=110,gy1=70,gy2=200,A=40;s+=graphAx(x0,gy1+A+5,W_+8,2*A+20,'','Φ')+curveF(x0,W_,gy1,A,u=>Math.cos(2*Math.PI*u),'#222',2)+graphAx(x0,gy2+A+5,W_+8,2*A+20,'','V')+curveF(x0,W_,gy2,A,u=>Math.sin(2*Math.PI*u),PK,2.2);
   s+=ln(x0,gy1,x0+W_,gy1,'#ccc',1)+ln(x0,gy2,x0+W_,gy2,'#ccc',1);const px=x0+W_*v.a/360;s+=`<circle cx="${px}" cy="${gy1-A*Math.cos(t)}" r="5" fill="#222"/><circle cx="${px}" cy="${gy2-A*Math.sin(t)}" r="5" fill="${PK}"/>`+ln(px,30,px,250,'#aaa',1,'3 3');
   return SV(380,270,s);},
  info(v){const t=v.a*Math.PI/180;return `Φ＝BS cosωt＝BS×${r2(Math.cos(t)*100)/100}<br>V＝V₀ sinωt＝V₀×${r2(Math.sin(t)*100)/100}<br><small>・Φ が<b>最大のとき V＝0</b>，Φ＝0（面が磁場と平行）のとき V が最大。<br>・V は Φ－t グラフの傾きで決まるからです。<br>・V₀＝NBSω：速く回すほど大きい。</small>`;}},
 acph:{title:'R・L・C の電圧と電流の位相，電力',ctl:[['e','素子',0,2,1,0,['抵抗 R','コイル L','コンデンサー C']],['t','時刻（周期の何％）',0,100,5,0]],
  draw(v){const ph=[0,-Math.PI/2,Math.PI/2][v.e],x0=40,W_=320,y1=80,y2=210,A=50;let s=graphAx(x0,y1+A+10,W_+10,2*A+30,'t','')+ln(x0,y1,x0+W_,y1,'#ccc',1)+curveF(x0,W_,y1,A,u=>Math.sin(4*Math.PI*u),'#222',2.5)+curveF(x0,W_,y1,A*0.7,u=>Math.sin(4*Math.PI*u+ph),OR,2.5)+T(x0+W_+5,y1-A*Math.sin(4*Math.PI)-4,'V','#222',13,'start')+T(x0+8,y1-A*0.7*Math.sin(ph)-6,'I',OR,13,'start');
   s+=graphAx(x0,y2+A*0.6,W_+10,A*1.4,'t','P')+ln(x0,y2,x0+W_,y2,'#ccc',1)+curveF(x0,W_,y2,A*0.7,u=>Math.sin(4*Math.PI*u)*Math.sin(4*Math.PI*u+ph),PK,2.5);
   const avg=v.e==0?0.5:0;s+=ln(x0,y2-A*0.7*avg,x0+W_,y2-A*0.7*avg,PK,1.5,'6 4')+T(x0+W_,y2-A*0.7*avg-6,'平均','#D6006F',11,'end');
   const px=x0+W_*v.t/100;s+=ln(px,20,px,265,'#999',1,'3 3');return SV(380,275,s);},
  info(v){return [`<b>抵抗</b>：電流と電圧は<b>同じ位相</b>。<br>電力 P＝IV はいつも0以上で，平均 (1／2)I₀V₀＝I<sub>e</sub>V<sub>e</sub>。`,
   `<b>コイル</b>：電流は電圧より <b>π／2 遅れる</b>（オレンジの山が後から来る）。<br>X<sub>L</sub>＝ωL。電力は正と負を同じだけくり返し，<b>平均0</b>。`+POP('なぜ遅れる？','コイルは電流の変化をさまたげるので，電流は電圧にせかされて，あとからついてきます（Z7）。'),
   `<b>コンデンサー</b>：電流は電圧より <b>π／2 進む</b>。<br>X<sub>C</sub>＝1／(ωC)。電力の<b>平均は0</b>。`+POP('なぜ進む？','電流が流れこんで電荷がたまってから，電圧が上がります。だから電流が先です（Z8）。')][v.e];}},
 rlc:{title:'RLC 直列回路（ベクトル図と共振）',ctl:[['R','抵抗 R〔Ω〕',10,60,10,40],['f','周波数 f〔Hz〕',20,200,10,50],['L','L〔H〕',0.1,0.5,0.1,0.2],['C','C〔μF〕',5,50,5,20]],
  draw(v){const w=2*Math.PI*v.f,XL=w*v.L,XC=1/(w*v.C*1e-6),Z=Math.hypot(v.R,XL-XC),sc=1.2;const o=[40,150];let s='';
   const k=Math.min(1.6,140/Math.max(v.R,XL,XC,1));s+=svgArrow(o[0],o[1],o[0]+v.R*k,o[1],'#222',3)+T(o[0]+v.R*k/2,o[1]+18,'V_R'.replace('_R','<tspan font-size="10" dy="4">R</tspan>'),'#222',13);
   s+=svgArrow(o[0]+v.R*k,o[1],o[0]+v.R*k,o[1]-XL*k,PK,3)+T(o[0]+v.R*k+8,o[1]-XL*k/2,'V<tspan font-size="10" dy="4">L</tspan>',PK,13,'start')+svgArrow(o[0]+v.R*k+8,o[1]-XL*k,o[0]+v.R*k+8,o[1]-XL*k+XC*k,EB,3)+T(o[0]+v.R*k+16,o[1]-XL*k+XC*k,'V<tspan font-size="10" dy="4">C</tspan>',EB,13,'start');
   s+=svgArrow(o[0],o[1],o[0]+v.R*k,o[1]-(XL-XC)*k,MG,3.5)+T(o[0]+v.R*k+8,o[1]-(XL-XC)*k+5,'V',MG,14,'start');
   const f0=1/(2*Math.PI*Math.sqrt(v.L*v.C*1e-6)),gx=220,gy=250,gw=150,gh=90;s+=graphAx(gx,gy,gw+10,gh+15,'f','I');const xs=[],ys=[];for(let f=10;f<=200;f+=2){const ww=2*Math.PI*f,zz=Math.hypot(v.R,ww*v.L-1/(ww*v.C*1e-6));xs.push(gx+(f-10)/190*gw);ys.push(gy-(10/zz)/(10/v.R)*gh);}
   s+=`<path d="${pathXY(xs,ys)}" fill="none" stroke="${PK}" stroke-width="2"/>`+`<circle cx="${gx+(v.f-10)/190*gw}" cy="${gy-(v.R/Z)*gh}" r="5" fill="${PK}"/>`;
   return SV(380,270,s);},
  info(v){const w=2*Math.PI*v.f,XL=w*v.L,XC=1/(w*v.C*1e-6),Z=Math.hypot(v.R,XL-XC),f0=1/(2*Math.PI*Math.sqrt(v.L*v.C*1e-6));return `X<sub>L</sub>＝ωL＝${r2(XL)} Ω，X<sub>C</sub>＝${FRH('1','ωC')}＝${r2(XC)} Ω<br>Z＝√(R²＋(X<sub>L</sub>－X<sub>C</sub>)²)＝<span class="big">${r2(Z)} Ω</span><br>実効値 100V なら I<sub>e</sub>＝${r2(100/Z*100)/100} A，消費電力 RI<sub>e</sub>²＝${r2(v.R*(100/Z)**2)} W<br>共振周波数 f₀＝${FRH('1','2π√(LC)')}＝<b>${r2(f0)} Hz</b><br><small>・V<sub>L</sub>（上）と V<sub>C</sub>（下）は逆向き。打ち消し合った残りと V<sub>R</sub> を三平方で足します。<br>・f を f₀ に合わせると V<sub>L</sub>＝V<sub>C</sub>，Z＝R で電流が最大（右のグラフの山）。</small>`;}},
 lcosc:{title:'電気振動（コンデンサーとコイルのエネルギー）',ctl:[['t','時刻（周期の何％）',0,100,5,0]],
  draw(v){const ph=2*Math.PI*v.t/100,q=Math.cos(ph),i=Math.sin(ph);let s=ln(60,60,60,110)+ln(60,150,60,200)+ln(40,110,80,110,'#222',4)+ln(40,130,80,130,'#222',4)+ln(60,60,200,60)+ln(60,200,200,200)+coilV(200,90,170,'L',22)+ln(200,60,200,90)+ln(200,170,200,200)+T(20,125,'C','#222',13);
   ln(0,0,0,0);s+=`<g>${''}</g>`;const nq=Math.round(Math.abs(q)*4);for(let k=0;k<nq;k++){s+=T(48+k*8,104,q>0?'+':'−',q>0?'#E8505B':'#3A6EA5',13)+T(48+k*8,148,q>0?'−':'+',q>0?'#3A6EA5':'#E8505B',13);}
   if(Math.abs(i)>0.1)s+=svgArrow(i>0?100:160,48,i>0?160:100,48,OR,2+3*Math.abs(i));
   const bx=260;s+=`<rect x="${bx}" y="${200-120*q*q}" width="34" height="${120*q*q}" fill="${EB}"/><rect x="${bx+50}" y="${200-120*i*i}" width="34" height="${120*i*i}" fill="${PK}"/>`+ln(bx-6,200,bx+90,200)+T(bx+17,220,'(1/2)CV²',EB,11)+T(bx+67,220,'(1/2)LI²',PK,11)+ln(bx-6,80,bx+90,80,'#888',1,'4 4')+T(bx+42,72,'合計は一定','#555',11);
   s+=T(130,250,['t＝0：電圧最大，電流0','電流が増えていく','T／4：電流最大，電圧0','逆向きに充電していく','T／2：逆向きに電圧最大'][Math.min(4,Math.round(v.t/12.5))%5]||'',PK,13);return SV(380,270,s);},
  info(v){return `周期 T＝2π√(LC)。いま t＝${v.t}％×T<br>コンデンサーの電気量 Q＝Q₀ cosωt＝Q₀×${r2(Math.cos(2*Math.PI*v.t/100)*100)/100}<br>電流 I＝I₀ sinωt の大きさ＝I₀×${r2(Math.abs(Math.sin(2*Math.PI*v.t/100))*100)/100}<br><small>・電場のエネルギー（青）と磁場のエネルギー（ピンク）が入れかわります。合計はいつも同じ。<br>・ばね振り子の位置エネルギーと運動エネルギーの入れかわりとそっくりです。</small>`+POP('L と C は何の役？','L は質量 m，1／C はばね定数 k の役。だから T＝2π√(m／k) から T＝2π√(LC) になります。');}}
});
Object.assign(WMAP,{B2:['wireH'],B3:['wireH'],B4:['wireH'],B6:['flem'],B7:['flem'],B8:['flem'],B9:['parw'],B10:['parw'],B12:['lorentz'],B13:['lorentz'],B14:['vsel'],B15:['lorentz'],
 L1:['lenz'],L2:['lenz'],L3:['phit'],L4:['phit'],L5:['rail'],L6:['rail'],L7:['rail'],L8:['rail'],L11:['rlw'],L12:['rlw'],L13:['rlw'],L14:['rlw'],
 Z1:['acgen'],Z2:['acgen'],Z6:['acph'],Z7:['acph'],Z8:['acph'],Z9:['acph'],Z10:['rlc'],Z11:['rlc'],Z12:['rlc'],Z13:['rlc'],Z15:['lcosc'],Z16:['lcosc']});

/* 新しく作ったパターンの図 */
const LN=(x1,y1,x2,y2,c='#334',w=2,d='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" ${d?`stroke-dasharray="${d}"`:''}/>`;
const PL=(p,c,w=3)=>`<polyline points="${p.map(q=>q.join(',')).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
function gridFig(xm,ym,xs,ys,xl,yl,body){const O=[52,232],X=t=>O[0]+t/xm*280,Y=v=>O[1]-v/ym*190;let s='';
  xs.forEach(t=>{s+=LN(X(t),O[1],X(t),42,'#d5dbe6',1)+T(X(t),O[1]+18,t,'#334',13)});ys.forEach(v=>{s+=LN(O[0],Y(v),332,Y(v),'#d5dbe6',1)+T(O[0]-8,Y(v)+5,v,'#334',13,'end')});
  s+=svgArrow(O[0],O[1],352,O[1],'#222',1.8)+svgArrow(O[0],O[1],O[0],24,'#222',1.8)+T(354,O[1]+34,xl,'#222',14,'end')+T(O[0]+8,26,yl,'#222',14,'start')+T(O[0]-6,O[1]+18,'O','#222',13,'end');return SV(370,272,s+body(X,Y));}
const TBL=(h,rows)=>{const a=78,b=282/(h.length-1),X=j=>j?5+a+(j-1)*b:5,WW=j=>j?b:a;let s='';[h,...rows].forEach((r,i)=>r.forEach((v,j)=>{s+=`<rect x="${X(j)}" y="${10+i*36}" width="${WW(j)}" height="36" fill="${i&&j?'#fff':'#eaf0fa'}" stroke="#8fa3c4"/>`+T(X(j)+WW(j)/2,33+i*36,v,'#222',j?15:13)}));return s;};
Object.assign(SVGFIG,{
 j1pole:()=>{let s=hatch(5,355,170);[40,140,240,340].forEach((x,i)=>{s+=LN(x,170,x,60,'#8a6d3b',6)+LN(x-14,72,x+14,72,'#8a6d3b',4);if(i<3)s+=svgArrow(x+50,200,x+98,200,'#666',1.6)+svgArrow(x+50,200,x+2,200,'#666',1.6)+T(x+50,220,'50m','#334',14)});
  s+=`<rect x="70" y="118" width="130" height="44" rx="8" fill="${BL}" stroke="#334" stroke-width="2"/>`;[82,112,142,172].forEach(x=>s+=`<rect x="${x}" y="126" width="20" height="15" rx="2" fill="#fff"/>`);[95,175].forEach(x=>s+=`<circle cx="${x}" cy="164" r="6" fill="#334"/>`);return SV(360,235,s+svgArrow(205,140,232,140,PK,4)+T(150,108,'電車',BL,14));},
 j2ex:()=>gridFig(12,50,[2,4,6,8,10,12],[10,20,30,40,50],'t〔s〕','x〔m〕',(X,Y)=>PL([[X(0),Y(0)],[X(12),Y(48)]],PK)+PL([[X(0),Y(20)],[X(12),Y(44)]],BL)+`<circle cx="${X(10)}" cy="${Y(40)}" r="5" fill="#334"/>`+T(X(5)+8,Y(17),'Aさん',PK,15,'start')+T(X(3),Y(31),'Bさん',BL,15)),
 j2r1:()=>gridFig(10,24,[2,4,6,8,10],[4,8,12,16,20],'t〔s〕','x〔m〕',(X,Y)=>PL([[X(0),Y(0)],[X(4),Y(12)],[X(6),Y(12)],[X(10),Y(20)]],PK)),
 j3ex:a=>{const b=(y,f,t)=>`<rect x="90" y="${y}" width="150" height="38" rx="8" fill="${f}" stroke="#334" stroke-width="1.5"/>`+T(165,y+25,t,'#222',15);return SV(360,270,b(8,'#ffd3cf','高温の物体')+`<circle cx="165" cy="132" r="36" fill="#fff6d8" stroke="#334" stroke-width="2"/>`+T(165,137,'熱機関','#222',15)+b(222,'#d3e6fb','低温の物体')+svgArrow(165,48,165,94,'#E07B00',7)+svgArrow(165,170,165,220,BL,7)+svgArrow(203,132,262,132,'#2A9D4B',7)+T(178,74,'もらった熱 1000J','#E07B00',14,'start')+T(178,200,'すてた熱'+(a?' 700J':' ？'),BL,14,'start')+T(268,126,'仕事','#2A9D4B',14,'start')+T(268,146,'300J','#2A9D4B',14,'start'));},
 j4ex:a=>{let s=hatch(20,340,30).replace(/(y2=")38/g,'$122');s=LN(20,30,340,30,'#334',4);[['A',70,150],['B',145,85],['C',220,150],['D',295,190]].forEach(([n,x,l])=>{const hot=n=='A'||(a&&n=='C');const sw=hot?28:0;s+=(sw?LN(x,30,x-sw,30+l-3,'#bbb',1.5,'4 3')+`<circle cx="${x-sw}" cy="${27+l}" r="11" fill="none" stroke="#bbb" stroke-dasharray="3 3"/>`:'')+LN(x,30,x+sw,30+l-(sw?3:0),'#555',2)+`<circle cx="${x+sw}" cy="${30+l-(sw?3:0)}" r="12" fill="${hot?PK:'#8ec5f0'}" stroke="#334" stroke-width="1.5"/>`+T(x,262,n,'#222',17)});return SV(360,275,s);},
 j5ex:()=>{let s='';for(let i=0;i<7;i++)s+=`<ellipse cx="${200+i*14}" cy="105" rx="10" ry="38" fill="none" stroke="#c8742a" stroke-width="4"/>`;s+=PL([[200,143],[200,205],[226,205]],'#c8742a',3)+PL([[284,143],[284,205],[262,205]],'#c8742a',3)+`<circle cx="244" cy="205" r="20" fill="#fff" stroke="#334" stroke-width="2"/>`+svgArrow(244,216,244,190,PK,2.5)+T(244,244,'検流計','#222',14);
  s+=`<rect x="30" y="88" width="55" height="34" fill="${BL}" stroke="#334"/><rect x="85" y="88" width="55" height="34" fill="#E8505B" stroke="#334"/>`+T(57,111,'S','#222',17)+T(112,111,'N','#222',17)+svgArrow(88,68,140,68,'#334',3)+svgArrow(88,68,36,68,'#334',3)+T(88,52,'近づける・遠ざける','#334',14)+T(244,52,'コイル','#c8742a',14);return SV(360,255,s);},
 j5r3:a=>{let s=LN(180,215,180,20,'#c8742a',5)+svgArrow(180,75,180,30,'#E07B00',5)+T(196,44,'電流','#E07B00',15,'start')+`<ellipse cx="180" cy="135" rx="105" ry="34" fill="none" stroke="#2A9D4B" stroke-width="3" ${a?'':'stroke-dasharray="6 5"'}/>`+T(180,208,'','#222');if(a)s+=svgArrow(168,169,200,168.5,'#2A9D4B',4)+svgArrow(192,101,160,101.5,'#2A9D4B',4);return SV(360,225,s+T(292,140,a?'磁場':'磁場？','#2A9D4B',15,'start'));},
 j6ex:()=>{const O=[45,130];let p=[];for(let t=0;t<=300;t+=4)p.push([O[0]+t,O[1]-85*Math.sin(t/120*2*Math.PI)]);let s=svgArrow(O[0],O[1],358,O[1],'#222',1.8)+svgArrow(O[0],235,O[0],20,'#222',1.8)+PL(p,BL)+T(O[0]+8,24,'電圧','#222',14,'start')+T(360,152,'t〔s〕','#222',14,'end')+T(O[0]-6,O[1]+18,'O','#222',13,'end');
  [[60,'0.010'],[120,'0.020'],[180,'0.030'],[240,'0.040']].forEach(([x,l])=>s+=LN(O[0]+x,125,O[0]+x,135)+T(O[0]+x,151,l,'#334',12));s+=LN(75,45,75,34,'#888',1)+LN(195,45,195,34,'#888',1)+svgArrow(135,38,194,38,PK,2)+svgArrow(135,38,76,38,PK,2)+T(135,31,'周期',PK,14);return SV(370,245,s);},
 j7r2:()=>SV(360,240,`<polygon points="10,225 10,60 120,60 190,175 350,175 350,225" fill="#e9e2d2" stroke="#334" stroke-width="1.5"/><polygon points="22,60 108,60 98,86 32,86" fill="#7db8ea" stroke="#334"/><polygon points="235,175 340,175 330,200 245,200" fill="#7db8ea" stroke="#334"/>`+LN(100,82,240,186,'#5a97cc',9)+`<circle cx="190" cy="150" r="17" fill="#fff" stroke="#334" stroke-width="2"/>`+svgArrow(205,122,130,66,PK,4)+T(196,100,'水をくみ上げる',PK,15,'start')+T(65,50,'高い所の池','#222',14)+T(290,166,'低い所の池','#222',14)+T(190,155,'P','#222',14)),
 j9ex:a=>{const R=[['ア',60,118],['イ',120,206],['ウ',180,340]];let s=`<rect x="112" y="25" width="6" height="190" fill="#fff" stroke="#334"/><rect x="196" y="25" width="12" height="190" fill="#ccd6e0" stroke="#334"/><rect x="284" y="25" width="34" height="190" fill="#8b93a0" stroke="#334"/>`+T(115,236,'紙','#222',14)+T(202,236,'アルミニウム板','#222',13)+T(301,236,'厚い鉛の板','#222',13);
  R.forEach(([n,y,x],i)=>{s+=svgArrow(40,y,i==2?296:x-(i?10:6),y,[PK,BL,'#2A9D4B'][i],4)+(i==2?LN(296,y,335,y,'#2A9D4B',2,'3 4'):'')+T(30,y+6,n,'#222',17,'end')+(a?T(66,y-10,['α線','β線','γ線'][i],[PK,BL,'#2A9D4B'][i],15):'')});return SV(360,250,s);},
 j10ex:a=>{const tube=(x,L,n,l)=>{const top=40,k=2.0;let s=`<rect x="${x}" y="${top+L*k}" width="44" height="${215-L*k}" fill="#cfe6f8"/>`+LN(x,top,x,255)+LN(x+44,top,x+44,255)+LN(x,255,x+44,255)+LN(x,top+L*k,x+44,top+L*k,BL,2.5)+`<rect x="${x+8}" y="14" width="28" height="16" rx="3" fill="#556"/>`+T(x+22,276,l,'#222',14)+svgArrow(x+58,top+L*k/2,x+58,top+L*k-1,'#666',1.5)+svgArrow(x+58,top+L*k/2,x+58,top+1,'#666',1.5)+T(x+64,top+L*k/2+5,L.toFixed(1)+'cm','#334',14,'start');
   if(a){let p=[],q=[];for(let y=-1;y<=L;y+=1){const w=19*Math.sin((L-y)/80*2*Math.PI);p.push([x+22+w,top+y*k]);q.push([x+22-w,top+y*k])}s+=PL(p,PK,2)+PL(q,PK,2)}return s;};
  return SV(360,285,tube(40,19,1,'1回目')+tube(210,59,2,'2回目')+T(116,28,'スピーカー','#556',13));},
 j11ex:()=>SV(370,130,TBL(['時間〔s〕','0','0.10','0.20','0.30','0.40'],[['距離〔cm〕','0','4.9','19.6','44.1','78.4']])+T(185,112,'小球が落ちた距離（はじめの位置から）','#445',13)),
 j12ex:()=>SV(370,130,TBL(['f〔Hz〕','5.0','10','20'],[['λ〔cm〕','6.0','3.0','1.5']])+T(185,112,'水面波の振動数と波長','#445',13))
});

const FIGHTML=(q,md)=>SVGFIG[q.fig]?SVGFIG[q.fig](!!md)+(md&&/^f3/.test(q.fig)?'<div class="figcap">点線をおろして，x成分・y成分に分けよう</div>':''):(md&&q.figAns?'<div class="fadein">'+IMG(q.figAns,PAGE.caps[q.figAns])+'</div>':IMG(q.fig));
function bumpProg(){const p=$('#prog');if(p)p.style.width=(TOTAL?SOLVED/TOTAL*100:0)+'%'}
/* --- 花吹雪 --- */
function petals(){
  const cv=$('#cf'),cx=cv.getContext('2d');cv.width=innerWidth;cv.height=innerHeight;
  const P=[];for(let i=0;i<150;i++)P.push({x:Math.random()*cv.width,y:-20-Math.random()*cv.height*.6,r:5+Math.random()*7,vy:1.6+Math.random()*2.6,vx:-1+Math.random()*2,a:Math.random()*6.28,va:(Math.random()-.5)*.2,c:['#ffb7c9','#ff8fb1','#ffd6e2','#fff0f5'][i%4]});
  let t0=performance.now();
  (function f(t){cx.clearRect(0,0,cv.width,cv.height);const dt=t-t0;
    P.forEach(p=>{p.x+=p.vx+Math.sin(p.a)*1.2;p.y+=p.vy;p.a+=p.va;cx.save();cx.translate(p.x,p.y);cx.rotate(p.a);cx.fillStyle=p.c;cx.beginPath();cx.ellipse(0,0,p.r,p.r*.55,0,0,6.28);cx.fill();cx.beginPath();cx.ellipse(p.r*.5,0,p.r*.5,p.r*.3,0,0,6.28);cx.fill();cx.restore()});
    if(dt<4200)requestAnimationFrame(f);else cx.clearRect(0,0,cv.width,cv.height)})(t0);
}

/* --- ステップ表示：1ステップ目から力の図（解答の図）に切りかえる --- */
function mountSteps(root,q,figEl){
  const sb=$('.stepsbox',root),nx=$('.nx',root),rs=$('.rs',root);
  const HN=q.hint?1:0;
  const steps=[...(HN?[{t:'<b>ヒント</b>　'+q.hint.map(esc).join('<br>'),hint:1}]:[]),...q.sol.map(t=>({t:esc(t).replace(/^[①-⑳]s*/,'')})),{t:'答) '+esc(q.ans),ans:1}];
  let i=0;
  const render=()=>{
    const md=(i>HN)?1:0; if(figEl.dataset.md!==String(md)){figEl.dataset.md=md; figEl.innerHTML=FIGHTML(q,md);}
    sb.innerHTML=steps.slice(0,i).map((s,k)=>(s.hint?'<div class="st hintst'+(k==i-1?' new':'')+'">'+s.t+'</div>':'<div class="st'+(k==i-1?' new':'')+(s.ans?' ans':'')+'"><span class="no">'+(k+1-HN)+'</span>'+s.t+'</div>')).join('');
    nx.disabled=i>=steps.length;
    nx.textContent=i>=steps.length?'おわり':(i==0?(HN?'ヒントを見る ▶':'はじめる ▶'):(i==HN?'解き方を見る ▶':'つぎのステップ ▶'));
  };
  nx.onclick=()=>{if(i<steps.length){i++;render()}};
  rs.onclick=()=>{i=0;render()};
  render();
  return {all(){i=steps.length;render()},first(){if(i==0){i=1;render()}}};
}
const CTL='<div class="stepsbox"></div><div class="ctl"><button class="nx">はじめる ▶</button><button class="rs sub2">はじめから</button></div>';
function mountExample(host,u){
  const c=H('<div class="card"><div class="q"><span class="exh">【例題】</span></div><div class="two"><div class="figbox"></div><div class="side">'+qt(u.ex.text)+CTL+'</div></div></div>');
  host.appendChild(c);mountSteps(c,u.ex,$('.figbox',c));
}
/* --- 問題カード（小問ごとに選択式） --- */
function mountProblem(host,p,label,cls,grp){
  const c=H('<div class="pcard"><div class="q"><span class="lb '+cls+'">'+label+'</span></div><div class="two"><div class="figbox"></div><div class="side">'+qt(p.text)+
   p.parts.map((pt,k)=>'<div class="pp" data-k="'+k+'"><span class="pl">'+(pt.lab?esc(pt.lab)+' の答え':(p.parts.length>1?'答え'+(k+1):'答え'))+'</span><div class="opts">'+shuffle(pt.opts.map((o,j)=>j)).map(j=>'<button data-j="'+j+'">'+esc(pt.opts[j])+'</button>').join('')+'</div></div>').join('')+
   '<div class="fb"></div><div class="ctl"><button class="hint sub2">ヒントを見る</button></div><div class="hbox" style="display:none">'+CTL+'</div></div></div></div>');
  host.appendChild(c);
  const fig=$('.figbox',c);fig.innerHTML=FIGHTML(p,0);fig.dataset.md='0';
  const hb=$('.hbox',c),fbx=$('.fb',c);let stp=null;
  const openHint=()=>{if(!stp)stp=mountSteps(hb,p,fig);hb.style.display='block';$('.hint',c).style.display='none';stp.first()};
  $('.hint',c).onclick=openHint;
  let tries=0,left=p.parts.length,solved=false;
  c.querySelectorAll('.pp').forEach(pp=>{let done=false;pp.querySelectorAll('button').forEach(b=>b.onclick=()=>{
    if(done||b.disabled||solved)return;
    if(+b.dataset.j===0){done=true;b.classList.add('ok');pp.querySelectorAll('button').forEach(x=>x.disabled=true);left--;
      if(left==0){solved=true;c.classList.add('done');fbx.className='fb ok';fbx.textContent=tries==0?'○ 正解！　すばらしい！':'○ 正解！　解き方も確認しましょう。';
        openHint();stp.all();SOLVED++;bumpProg();saveSolved(p);grp.solve(tries==0);}
      else{fbx.className='fb ok';fbx.textContent='○ 正解！　つぎの答えも選ぼう。';}
    }else{tries++;b.classList.add('ng');b.disabled=true;fbx.className='fb ng';fbx.textContent='× おしい！　「ヒント」を見てもう一度考えましょう。';}
  })});
}
function mountGroup(host,title,cls,probs,lbl,onAll){
  host.appendChild(H('<h3 class="'+cls+'">'+title+'</h3>'));
  const box=H('<div></div>');host.appendChild(box);
  const msg=H('<div class="gmsg"></div>');
  let n=0,first=0;TOTAL+=probs.length;
  const grp={solve(ft){n++;if(ft)first++;
    if(n==probs.length){msg.className='gmsg show';msg.innerHTML=first==probs.length?'🌸 全問正解！　一回でできました。すばらしい！ 🌸':'🌸 全問正解です！　まちがえた問題は、解き方をもう一度読んでおきましょう。 🌸';petals();if(onAll)onAll()}}};
  probs.forEach((p,i)=>mountProblem(box,p,lbl+(probs.length>1?(i+1):''),cls=='ck'?'c':'',grp));
  host.appendChild(msg);
}
function intro(u){return [].concat(u.intro).map(it=>intro1(it)).join('');}
function intro1(it){const a=it.full;let s='';a.forEach(([k,t])=>{s+=k==='h'?'<h4>'+esc(t)+'</h4>':k==='key'?'<div class="key">'+esc(t)+'</div>':'<p>'+esc(t)+'</p>'});
  return '<div class="card intro"><div class="q"><span class="exh" style="background:var(--navy)">解説</span>'+(it.label||'公式の由来を確かめよう')+'</div><div class="two"><div class="side">'+s+'</div><div class="figbox">'+IMG(it.fig)+'</div></div></div>';}
const SHORT={J1:"平均の速さ",J2:"x－tグラフ",J3:"熱機関と熱効率",J4:"共振・共鳴",J5:"磁場・モーター・発電機",J6:"交流と電磁波",J7:"エネルギーの変換",J8:"資源と発電",J9:"放射線",J10:"探究：気柱の共鳴",J11:"探究：落下運動",J12:"探究：水面波",B1:'磁極と磁場 F＝mH',B2:'直線電流の磁場',B3:'円形電流・ソレノイド',B4:'磁場の合成',B5:'磁束密度と磁束',B6:'電流が受ける力 F＝IBℓ',B7:'斜めの磁場',B8:'つり下げた導体棒',B9:'平行電流の力',B10:'3本の平行電流',B11:'長方形コイル',B12:'ローレンツ力',B13:'磁場中の円運動',B14:'速度選別と比電荷',B15:'らせん運動',B16:'ホール効果',L1:'磁束の変化',L2:'レンツの法則',L3:'ファラデーの法則',L4:'Φ－tグラフ',L5:'動く導体棒 vBℓ',L6:'レールと抵抗',L7:'電池つきレール',L8:'落下と終端速度',L9:'磁場を通るコイル',L10:'回転する棒',L11:'自己誘導',L12:'コイルのエネルギー',L13:'RL回路 直後と十分後',L14:'RL回路 スイッチを切る',L15:'相互誘導',L16:'2本の導体棒',Z1:'交流の発生',Z2:'周期と周波数',Z3:'実効値',Z4:'変圧器',Z5:'送電と損失',Z6:'抵抗だけの回路',Z7:'コイルのリアクタンス',Z8:'コンデンサーのリアクタンス',Z9:'電流の式と電力',Z10:'インピーダンス',Z11:'消費電力と力率',Z12:'RC・RL 回路',Z13:'共振',Z14:'LC並列回路',Z15:'電気振動',Z16:'電気振動の式',D1:'電荷と電気量',D2:'静電誘導と箔検電器',D3:'クーロンの法則',D4:'力の合成',D5:'電界 F＝qE',D6:'点電荷の電界',D7:'電界の合成',D8:'電気力線とガウス',D9:'一様な電界 V＝Ed',D10:'電位と仕事',D11:'点電荷の電位',D12:'等電位線',D13:'エネルギー保存',D14:'電位のグラフ',D15:'電界中の運動',D16:'油滴の実験',N1:'Q＝CV',N2:'C＝ε₀S／d',N3:'誘電体',N4:'つないだまま・切りはなす',N5:'並列接続',N6:'直列接続',N7:'組み合わせ',N8:'静電エネルギー',N9:'電池の仕事と熱',N10:'スイッチの切りかえ',N11:'電気量の保存',N12:'金属板・誘電体を入れる',N13:'極板間の力',N14:'極板を引きはなす仕事',N15:'耐電圧',N16:'電位で解く電気量保存',N17:'極板間の電位のグラフ',R1:'電流 I＝Q／t',R2:'I＝envS',R3:'オームの法則',R4:'合成抵抗',R5:'電力とジュール熱',R6:'起電力と内部抵抗',R7:'分流器',R8:'倍率器',R9:'キルヒホッフ第1',R10:'キルヒホッフ第2',R11:'連立する回路',R12:'ホイートストンブリッジ',R13:'非直線抵抗',R14:'直後と十分後',R15:'十分後の電気量',R16:'放電とジュール熱',Q1:'絶対温度',Q2:'比熱 Q＝mcΔT',Q3:'熱容量',Q4:'温まりやすさ',Q5:'加熱グラフで比べる',Q6:'潜熱 Q＝mL',Q7:'氷から水蒸気まで',Q8:'電力と熱量',Q9:'加熱曲線',Q10:'熱量の保存',Q11:'熱平衡のグラフ',Q12:'3つ以上の物体',Q13:'水熱量計',Q14:'ジュールの実験',Q15:'熱容量の比',Q16:'容器も温まる',V1:'圧力',V2:'ボイルの法則',V3:'シャルルの法則',V4:'ボイル・シャルル',V5:'状態方程式',V6:'質量とモル質量',V7:'気体のグラフ',V8:'おもりとピストン',V9:'ストッパー',V10:'横から縦へ',V11:'加熱で定圧',V12:'ばねピストン',V13:'コックを開く',V14:'片方だけ温める',U1:'衝突の力積と回数',U2:'気体の圧力',U3:'運動エネルギーと温度',U4:'球形の容器',U5:'内部エネルギー',U6:'気体がする仕事',U7:'第一法則',U8:'定積変化',U9:'定圧変化',U10:'等温変化',U11:'断熱変化',U12:'モル比熱',U13:'p‐V図を比べる',U14:'サイクルと熱効率',U15:'断熱容器の混合',U16:'V‐T図のサイクル',U17:'直線的な変化',U18:'2室のピストン',A1:'音の速さ',A2:'こだまと距離',A3:'2つのスピーカー',A4:'クインケ管',A5:'うなり',A6:'うなりから振動数',A7:'弦の固有振動',A8:'弦の波の速さ',A9:'弦の振動と音',A10:'閉管',A11:'開管',A12:'共鳴実験・開口端補正',A13:'音源が動く',A14:'観測者が動く',A15:'反射板とうなり',A16:'斜めのドップラー効果',H1:'干渉の条件',H2:'節線・腹線の数',H3:'干渉した点の振幅',H4:'波源の間の定常波',H5:'逆位相の波源',H6:'反射の法則',H7:'屈折の法則',H8:'屈折と振動数',H9:'屈折率 n＝c／v',H10:'n₁ sin i＝n₂ sin r',H11:'屈折角を求める',H12:'臨界角と全反射',H13:'水中の光源',H14:'平行な層',H15:'水面波の屈折',H16:'光ファイバー',W1:'波の要素',W2:'波の速さ v＝fλ',W3:'波の移動',W4:'y－x 図と y－t 図',W5:'媒質の動く向き',W6:'横波と縦波',W7:'縦波と疎密',W8:'同位相・逆位相',W9:'重ね合わせ',W10:'自由端・固定端反射',W11:'定常波',W12:'反射と定常波',W13:'原点の振動の式',W14:'正弦波の式',W15:'負の向きの波の式',W16:'グラフから式',G1:'ケプラーの法則',G2:'第三法則 T²＝a³',G3:'万有引力の法則',G4:'GM＝gR²',G5:'高さと重力',G6:'人工衛星の速さ',G7:'周期から質量',G8:'静止衛星',G9:'第一宇宙速度',G10:'位置エネルギー',G11:'第二宇宙速度',G12:'どこまで上がるか',G13:'衛星のエネルギー',G14:'だ円軌道',G15:'自転と重力',G16:'地球トンネル',S1:'等速円運動の影',S2:'速度と加速度',S3:'x‐tグラフ',S4:'中心と端',S5:'復元力と周期',S6:'水平ばね振り子',S7:'鉛直ばね振り子',S8:'斜面のばね振り子',S9:'2本のばね',S10:'単振動のエネルギー',S11:'単振り子の周期',S12:'周期の変化',S13:'エレベーターの振り子',S14:'くぎにかかる振り子',S15:'浮力による単振動',S16:'はなれる・すべる条件',C1:'弧の長さと角速度',C2:'周期と回転数',C3:'向心加速度・向心力',C4:'糸で回す',C5:'ばねで回す',C6:'回転円盤',C7:'円すい振り子',C8:'円すい面・バンク',C9:'床から浮き上がる',C10:'振り子の最下点',C11:'最高点を通る条件',C12:'斜面からループへ',C13:'円からはなれる点',C14:'慣性力',C15:'加速する台の斜面',C16:'遠心力',K1:'速度の合成',K2:'直角の合成',K3:'速度の分解',K4:'直線上の相対速度',K5:'雨・風の相対速度',K6:'川を渡る',K7:'加速度',K8:'v‐tグラフ',K9:'等加速度の3公式',K10:'折り返す運動',K11:'変位と道のり',K12:'自由落下',K13:'投げ下ろし',K14:'投げ上げ',K15:'水平投射',K16:'斜方投射',K17:'2球の出会い',K18:'斜面への投射',K19:'動く台車から投げる',F1:'力の見つけ方',F2:'重ねた物体',F3:'力の分解',F4:'糸でつるす',F5:'ばね',F6:'静止摩擦力',F7:'斜めに引く',F8:'なめらかな斜面',F9:'あらい斜面',F10:'滑車と2物体',F11:'浮力',F12:'力のモーメント',
M1:'F＝ma',M2:'落下・投げ上げ',M3:'つり上げ',M4:'エレベーター',M5:'摩擦のある面',M6:'斜めに引く',M7:'なめらかな斜面',M8:'あらい斜面',M9:'押しあう2物体',M10:'糸でつなぐ2物体',M11:'上下の2物体',M12:'机と滑車',M13:'アトウッド',M14:'斜面と滑車',M15:'重ねた2物体',M16:'動滑車',M17:'等加速度の公式',M18:'終端速度',M19:'慣性力',F13:'作用・反作用',F14:'摩擦のグラフ',M20:'ばねと運動',M21:'v-tグラフ',E1:'仕事 W＝Fx',E2:'斜めの力の仕事',E3:'重力・摩擦の仕事',E4:'仕事の原理',E5:'仕事率',E6:'運動エネルギー',E7:'エネルギーの原理',E8:'摩擦で止まる',E9:'位置エネルギー',E10:'弾性エネルギー',E11:'落下・投げ上げ',E12:'斜面・曲面',E13:'振り子',E14:'ばねと物体',E15:'摩擦があるとき',F15:'静止させる力の範囲',F16:'まとめて考える',F17:'壁と棒と糸',F18:'重心の位置',F19:'穴のあいた板',F20:'はしご',F21:'倒れる条件',M22:'板の上の相対運動',M23:'2つの滑車',M24:'動く斜面',M25:'摩擦係数の実験',P1:'運動量 p＝mv',P2:'力積と運動量',P3:'F-tグラフ',P4:'はね返りの力積',P5:'平面での力積',P6:'合体',P7:'分裂・人と船',P8:'床との反発係数',P9:'2物体の衝突',P10:'弾性衝突とK',P11:'平面上の衝突',P12:'床に斜めに衝突',P13:'弾道振り子',P14:'ばねを介した衝突',P15:'動く台の上の物体'};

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
