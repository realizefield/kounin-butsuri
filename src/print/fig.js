/* 印刷用の図。すべて SVG の文字列を返す */
const PK='#C4286A',BL='#1F5FA8',GR='#2A8A4B',OR='#D07000',K='#223';
const S=(w,h,s)=>`<svg viewBox="0 0 ${w} ${h}" style="aspect-ratio:${w}/${h};max-width:${(w/3.4).toFixed(0)}mm">${s}</svg>`;
const T=(x,y,s,c=K,z=14,a='middle')=>`<text x="${x}" y="${y}" fill="${c}" font-size="${z}" font-weight="700" text-anchor="${a}" stroke="#fff" stroke-width="3" stroke-linejoin="round" paint-order="stroke">${s}</text>`;
const L=(a,b,c,d,col=K,w=2,ds='')=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${col}" stroke-width="${w}" ${ds?`stroke-dasharray="${ds}"`:''}/>`;
const A=(x1,y1,x2,y2,c=PK,w=3)=>{const l=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/l,uy=(y2-y1)/l,h=Math.min(11,l*.6),bx=x2-ux*h,by=y2-uy*h;return L(x1,y1,bx,by,c,w)+`<polygon points="${x2},${y2} ${bx-uy*h*.45},${by+ux*h*.45} ${bx+uy*h*.45},${by-ux*h*.45}" fill="${c}"/>`};
const DA=(x1,y1,x2,y2,c='#667')=>{const mx=(x1+x2)/2,my=(y1+y2)/2;return A(mx,my,x2,y2,c,1.4)+A(mx,my,x1,y1,c,1.4)};
const PL=(p,c=BL,w=2.6,d='')=>`<polyline points="${p.map(q=>q.map(v=>+v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" ${d?`stroke-dasharray="${d}"`:''}/>`;
const R=(x,y,w,h,f='#fff',c=K,r=2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${c}" stroke-width="1.8"/>`;
const C=(x,y,r,f='#fff',c=K,w=1.8)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${c}" stroke-width="${w}"/>`;
const GD=(x1,x2,y)=>{let s=L(x1,y,x2,y);for(let x=x1+8;x<=x2;x+=11)s+=L(x,y,x-7,y+7,'#778',1);return s};
const grid=(xm,ym,xs,ys,xl,yl,f,W=260,H=165)=>{const X=t=>46+t/xm*(W-70),Y=v=>H-34-v/ym*(H-62);let s='';xs.forEach(t=>s+=L(X(t),Y(0),X(t),Y(ym),'#cfd6e2',1)+T(X(t),H-18,t,K,13));ys.forEach(v=>s+=L(X(0),Y(v),X(xm),Y(v),'#cfd6e2',1)+T(41,Y(v)+5,v,K,13,'end'));
  return S(W,H,s+A(46,H-34,W-10,H-34,K,1.6)+A(46,H-34,46,10,K,1.6)+T(W-2,H-2,xl,K,13,'end')+T(53,16,yl,K,13,'start')+T(40,H-18,'0',K,12,'end')+f(X,Y))};
/* 小さなグラフ4つ（①〜④） */
const mini=(yl,arr,xl='t')=>S(400,120,arr.map((p,i)=>{const x=6+i*100;return T(x+12,16,'①②③④'[i],K,16)+A(x+14,100,x+88,100,K,1.4)+A(x+14,100,x+14,26,K,1.4)+T(x+88,116,xl,K,12)+T(x+22,34,yl,K,12,'start')+PL(p.map(([a,b])=>[x+14+a*66,100-b*62]),BL,2.6)}).join(''));
const curve=(f,n=20)=>[...Array(n+1)].map((_,i)=>[i/n,f(i/n)]);
const wave=(x0,y0,lam,amp,n,ph=0,c=BL,d='')=>{const p=[];for(let i=0;i<=n*24;i++){const x=i/24*lam;p.push([x0+x,y0-amp*Math.sin(2*Math.PI*x/lam-ph)])}return PL(p,c,2.6,d)};
const spring=(x,y1,y2,n=9,a=8)=>{const p=[[x,y1],[x,y1+6]];for(let i=0;i<n*2;i++)p.push([x+(i%2?a:-a),y1+6+(y2-y1-12)*(i+.5)/(n*2)]);p.push([x,y2-6],[x,y2]);return PL(p,'#556',1.8)};
const res=(x,y,l,v)=>v?R(x-9,y-19,18,38)+T(x+14,y+5,l,K,13,'start'):R(x-21,y-9,42,18)+T(x,y-14,l,K,13);
const bat=(x,y,l)=>`<rect x="${x-16}" y="${y-5}" width="32" height="10" fill="#fff"/>`+L(x-14,y-5,x+14,y-5,K,2.2)+L(x-8,y+5,x+8,y+5,K,5)+T(x-20,y+5,l,K,13,'end');
const loop=(w,h,x=50,y=30)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${K}" stroke-width="2"/>`;
module.exports={PK,BL,GR,OR,K,S,T,L,A,DA,PL,R,C,GD,grid,mini,curve,wave,spring,res,bat,loop};
