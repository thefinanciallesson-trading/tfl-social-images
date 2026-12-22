// Generic vertical-short scenes driven by SPEC (one per lesson).
// Layout rule (user, Dec 22): every label sits in empty space on a paper backing,
// with an arrow/bracket to the exact thing it names; nothing covers the chart or a VWAP tag.
const SPC=SPEC;
function slD(D,a,b){const o={};for(const k in D){o[k]=Array.isArray(D[k])?D[k].slice(a,b):D[k]}return o}
const CH={};
function getC(sc){const key=sc.d+'|'+sc.rng+'|'+(sc.panels||0)+'|'+(sc.pad||'');if(CH[key])return CH[key];
  const D0=DATA[sc.d];if(D0.cyN&&!D0.cy){D0.cy=D0.cyN}if(!D0.cy)addCyan(D0);
  const a=sc.rng?sc.rng[0]:0,b=sc.rng?sc.rng[1]:D0.c.length;const D=slD(D0,a,b);
  const PL={rsi:[500,730,785,1010,1050,1170],macd:[500,730,780,865,905,1170]}[sc.panels]||[500,850,895,1005,1045,1170];const R=sc.panels?{x0:120,x1:830,py0:PL[0],py1:PL[1],ry0:PL[2],ry1:PL[3],my0:PL[4],my1:PL[5],panels:true,std:false,keys:['e24'],pad:0.06}
                   :{x0:110,x1:830,py0:500,py1:1180,keys:sc.keys||['e24'],pad:0.06};
  if(sc.pad!=null)R.pad=sc.pad;
  const C=mkChart(D,R);C.off=a;CH[key]=C;return C}
function L2(C,i){return i-C.off}
function T(C,t){if(!t)return null;if(t.xy)return t.xy;const i=L2(C,t.i),D=C.D;let y;
  if(t.k==='rsi'||t.k==='rsis')y=C.ry(D[t.k][i]);else if(t.k==='macd'||t.k==='macds')y=C.my(D[t.k][i]);
  else if(t.v!=null)y=C.py(t.v);else y=C.py(D[t.k][i]);return [C.bx(i)+(t.dx||0),y+(t.dy||0)]}
function lvlV(C,a){if(a.v!=null)return a.v;if(a.calc==='hi')return Math.max(...DATA[a.src].h.slice(a.a,a.b));if(a.calc==='lo')return Math.min(...DATA[a.src].l.slice(a.a,a.b));if(a.key)return DATA[a.src][a.key];return 0}
function level2(C,v,col,lab,p,dash,left){if(p<=0)return;const X0=C.R.x0+6,X1=C.R.x1,Y=C.py(v);x.save();x.globalAlpha=p;x.strokeStyle=col==='#FFFFFF'?'#9A9A9A':col;x.lineWidth=4;if(dash)x.setLineDash(dash);x.beginPath();x.moveTo(X0,Y);x.lineTo(X0+(X1-X0)*clamp(p*1.5,0,1),Y);x.stroke();x.restore();
  if(lab){x.save();x.globalAlpha=p;x.font='24px PM';const tw=x.measureText(lab).width;const PX=left?C.R.x0+14:X1+6,PY=left?Y-40:Y;x.fillStyle=col;rr(PX,PY-17,tw+18,34,8);x.fill();x.fillStyle=(col==='#FFA500'||col==='#E6C200')?INK:'#fff';x.fillText(lab,PX+9,PY+9);x.restore()}}
function fitTitle(t,y,size,hl){x.font=`${size}px PM`;while(x.measureText(t).width>930&&size>30){size-=2;x.font=`${size}px PM`}vtitle(t,y,size,hl)}
// ---------- occupancy + auto placement ----------
function occ(C,sc,shown){const R=C.R,D=C.D,O=[];const full=Math.min(C.N-1,Math.floor(shown));
  const ks=['h','l','e5','e8','e13','e24','e110','e250','vwap','cy'].concat((sc.extra||[]).map(e=>e.k));
  for(let i=0;i<=full;i++){let lo=1e9,hi=-1e9;for(const k of ks){const v=D[k]&&D[k][i];if(v==null)continue;const y=C.py(v);lo=Math.min(lo,y);hi=Math.max(hi,y)}
    lo=Math.max(lo,R.py0-12);hi=Math.min(hi,R.py1+12);O.push([C.bx(i)-C.BW/2-8,lo-10,C.bx(i)+C.BW/2+8,hi+10])}
  if(R.panels){O.push([R.x0-80,R.ry0-14,R.x1+70,R.ry1+14]);O.push([R.x0-80,R.my0-14,R.x1+70,R.my1+14]);O.push([R.x0-80,R.py1,R.x1,R.ry0])}
  // VWAP pills on the right
  const L=[];const cl=y=>Math.max(R.py0,Math.min(R.py1,y));if(D.vwap[full]!=null)L.push(cl(C.py(D.vwap[full])));if(D.cy&&D.cy[full]!=null)L.push(cl(C.py(D.cy[full])));
  L.sort((a,b)=>a-b);for(let i=1;i<L.length;i++)if(L[i]-L[i-1]<34)L[i]=L[i-1]+34;L.forEach(y=>O.push([R.x1,y-24,R.x1+200,y+24]));C._pills=L.slice();
  (sc.extra||[]).forEach(e=>{const v=D[e.k][full];if(v!=null){const y=C.py(v);O.push([R.x1,y-24,R.x1+200,y+24])}});
  if(sc.hide!=null){O.push([C.bx(L2(C,sc.hide))+C.BW*0.6,R.py0-12,R.x1+8,(R.panels?R.my1:R.py1)+8])}
  O.push([R.x0-4,R.py0-40,R.x0+4,(R.panels?R.my1:R.py1)+10]);O.push([R.x0,(R.panels?R.my1:R.py1)+2,R.x1+10,(R.panels?R.my1:R.py1)+16]);
  return O}
function hit(r,O,m){for(const o of O)if(r[0]<o[2]+m&&r[2]>o[0]-m&&r[1]<o[3]+m&&r[3]>o[1]-m)return true;return false}
function place(O,w,h,tgt,C,pref,H){H=H||[];const R=C.R,yTop=470,yBot=(R.panels?R.my1:R.py1)+8;let best=null,bs=1e18;
  const tx=tgt?tgt[0]:(R.x0+R.x1)/2,ty=tgt?tgt[1]:R.py0+60;
  for(let y=yTop;y+h<=yBot;y+=12)for(let X=96;X+w<=1046;X+=12){const r=[X,y,X+w,y+h];if(hit(r,O,6)||hit(r,H,16))continue;
    const cx=X+w/2,cy=y+h/2;let s=Math.hypot(cx-tx,cy-ty);if(tgt&&s<40)s+=400;if(pref==='top')s+=(y-yTop)*0.6;if(s<bs){bs=s;best=r}}
  if(!best){for(let y=yTop;y+h<=yBot;y+=12)for(let X=96;X+w<=1046;X+=12){const r=[X,y,X+w,y+h];if(hit(r,H,16))continue;let ov=0;for(const o of O){const ix=Math.max(0,Math.min(r[2],o[2])-Math.max(r[0],o[0])),iy=Math.max(0,Math.min(r[3],o[3])-Math.max(r[1],o[1]));ov+=ix*iy}const cx=X+w/2,cy=y+h/2;const s=ov*4+Math.hypot(cx-tx,cy-ty);if(s<bs){bs=s;best=r}}}
  if(!best)best=[100,yTop,100+w,yTop+h];return best}
function labSize(t,size){x.save();x.font=`700 ${size}px CV`;const L=String(t).split('\n');const w=Math.max(...L.map(s=>x.measureText(s).width));x.restore();return [w+30,L.length*size*1.05+size*0.3]}
const LAY={};const PILLS={};
function layout(si,sc,C){if(LAY[si])return LAY[si];const shown=sc.show!=null?L2(C,sc.show):C.N-1;const O=occ(C,sc,shown);const H=[];(C._pills||[]).forEach(y=>H.push([C.R.x1,y-20,C.R.x1+200,y+20]));const out=[];
  (sc.anns||[]).forEach((a,ai)=>{let r=null,tg=null;
    if(a.t==='lvl'){const v=lvlV(C,a),Y=C.py(v);a._left=(C._pills||[]).some(py=>Math.abs(py-Y)<36);O.push([C.R.x0,Y-14,C.R.x1+(a._left?0:170),Y+14]);if(a._left)O.push([C.R.x0+8,Y-58,C.R.x0+160,Y-14])}
    if(a.t==='box'){const D0=DATA[sc.d];const X0=C.bx(L2(C,a.a))-C.BW/2,X1=C.bx(L2(C,a.b-1))+C.BW/2,Y0=C.py(Math.max(...D0.h.slice(a.a,a.b)))-10,Y1=C.py(Math.min(...D0.l.slice(a.a,a.b)))+10;O.push([X0,Y0,X1,Y1]);a._b=[X0,Y0,X1,Y1]}
    if(a.t==='brk'){const i=L2(C,a.i),y1=C.py(C.D[a.k1][i]),y2=C.py(C.D[a.k2][i]),X=C.bx(i)+(a.side||-1)*16;a._g=[X,y1,y2];O.push([Math.min(X,X+(a.side||-1)*24)-4,Math.min(y1,y2),Math.max(X,X+(a.side||-1)*24)+4,Math.max(y1,y2)]);tg=[X+(a.side||-1)*24,(y1+y2)/2]}
    if(a.t==='circ'){const p=T(C,a);a._c=p;O.push([p[0]-(a.r||60)*1.2,p[1]-(a.r||60),p[0]+(a.r||60)*1.2,p[1]+(a.r||60)]);tg=[p[0]-(a.r||60)*0.9,p[1]]}
    out.push({a,tg})});
  out.forEach(o=>{const a=o.a;if(a.tx&&a.t!=='lvl'){const sz=a.size||44;const [w,h]=labSize(a.tx,sz);const tgt=a.to?T(C,a.to):o.tg||(a._b?[a._b[2],a._b[1]]:null);const r=a.at?[a.at[0],a.at[1],a.at[0]+w,a.at[1]+h]:place(O,w,h,tgt,C,a.pref,H);O.push(r);H.push(r);o.r=r;o.tgt=tgt;o.sz=sz}
    if(a.t==='stk'){x.save();x.font='38px PM';let w=x.measureText(a.l1).width+56;x.font='700 40px CV';w=Math.max(w,x.measureText(a.l2||'').width+56,a.w||0);x.restore();const h=a.h||140;const r=place(O,w,h,a.to?T(C,a.to):[C.R.x0+150,C.R.py0+80],C,'top',H);O.push(r);H.push(r);o.r=r}});
  LAY[si]=out;return out}
function edgePt(r,t){const cx=(r[0]+r[2])/2,cy=(r[1]+r[3])/2;const dx=t[0]-cx,dy=t[1]-cy;const sx=(r[2]-r[0])/2/Math.max(1e-6,Math.abs(dx)),sy=(r[3]-r[1])/2/Math.max(1e-6,Math.abs(dy));const s=Math.min(sx,sy);return [cx+dx*s,cy+dy*s]}
function drawLab(o,p){const a=o.a,r=o.r,sz=o.sz,col=a.col||RED;if(p<=0)return;x.save();x.globalAlpha=clamp(p*2,0,1)*0.95;x.fillStyle='#F8F4EA';rr(r[0],r[1],r[2]-r[0],r[3]-r[1],14);x.fill();x.globalAlpha=clamp(p*2,0,1)*0.55;x.strokeStyle=col;x.lineWidth=2.5;x.stroke();x.restore();
  note(a.tx,r[0]+15,r[1]+sz*0.95,p,col,sz,0,'left');
  if(o.tgt&&!a.noarrow){const s=edgePt(r,o.tgt);const q=clamp((p-0.4)/0.6,0,1);if(q>0){arrow(s[0],s[1],o.tgt[0],o.tgt[1],q,col);if(q>0.95){x.save();x.fillStyle=col;x.beginPath();x.arc(o.tgt[0],o.tgt[1],7,0,7);x.fill();x.restore()}}}}
function drawAnn(C,o,p,sc){const a=o.a,col=a.col||RED;if(p<=0)return;
  if(a.t==='lvl'){level2(C,lvlV(C,a),a.col||'#FFA500',a.pill,p,a.dash,a._left)}
  if(a.t==='box'){const b=a._b;x.save();x.globalAlpha=p*.13;x.fillStyle=col;x.fillRect(b[0],b[1],b[2]-b[0],b[3]-b[1]);x.globalAlpha=p;x.strokeStyle=col;x.lineWidth=3;x.setLineDash([8,6]);x.strokeRect(b[0],b[1],b[2]-b[0],b[3]-b[1]);x.restore()}
  if(a.t==='brk'){const [X,y1,y2]=a._g,s=a.side||-1;x.save();x.globalAlpha=p;x.strokeStyle=col;x.lineWidth=6;x.beginPath();x.moveTo(X,y1);x.lineTo(X+s*20,y1);x.lineTo(X+s*20,y2);x.lineTo(X,y2);x.stroke();x.restore()}
  if(a.t==='circ'){circ(a._c[0],a._c[1],a.r||60,p,col)}
  if(a.t==='shade'){const D=C.D;x.save();x.globalAlpha=0.18*p;x.fillStyle=col;x.beginPath();for(let k=L2(C,a.a);k<=L2(C,a.b);k++)x.lineTo(C.bx(k),C.py(D[a.k1][k]));for(let k=L2(C,a.b);k>=L2(C,a.a);k--)x.lineTo(C.bx(k),C.py(D[a.k2][k]));x.closePath();x.fill();x.restore()}
  if(a.t==='x'){const pt=T(C,a);x.save();x.globalAlpha=p;x.strokeStyle=col;x.lineWidth=7;x.beginPath();x.moveTo(pt[0]-22,pt[1]-22);x.lineTo(pt[0]+22,pt[1]+22);x.moveTo(pt[0]+22,pt[1]-22);x.lineTo(pt[0]-22,pt[1]+22);x.stroke();x.restore()}
  if(a.t==='stk'){const r=o.r;sticky([[a.l1,'38px PM'],[a.l2||'','700 40px CV']],r[0],r[1],r[2]-r[0],r[3]-r[1],p,a.ang??-0.03,a.bg||'#FFDD45')}
  if(a.tx&&a.t!=='lvl'&&a.t!=='stk')drawLab(o,p)}
function grow2(a,b,u,d){return a+ease(u/d)*(b-a)}
function chartScene(si,sc,u,Dd){const C=getC(sc);const last=sc.show!=null?L2(C,sc.show):C.N-1;let shown=last;
  if(sc.grow){const st=sc.grow0!=null?L2(C,sc.grow0):Math.max(2,Math.floor(last*0.3));shown=grow2(st,last,u,sc.growT||Math.min(Dd*0.7,3))}
  chart(C,shown,sc.focus||null,{grow:!!sc.grow,labels:true,hide:sc.hide!=null&&Math.floor(shown)>=L2(C,sc.hide),cyName:sc.cyName});
  if(sc.hide!=null&&shown<C.N-1){}
  (sc.extra||[]).forEach(e=>{cline(C,e.k,C.py,Math.floor(shown),e.col||CYAN,4,1);const v=C.D[e.k][Math.floor(shown)];if(v!=null)pill(e.lab,C.R.x1+6,C.py(v),e.col||CYAN,'#fff',1)});
  const lay=layout(si,sc,C);const t0=sc.annT0??(sc.grow?Math.min(Dd*0.55,2.2):0.5);
  lay.forEach((o,k)=>{const dl=o.a.d!=null?o.a.d:t0+k*0.7;drawAnn(C,o,clamp((u-dl)/0.5,0,1),sc)});
  if(sc.panelsNote){}vdisc()}
function draw(t){base();const S=scene(t),u=S.u,Dd=S.D,sc=SPC.scenes[S.id-1];
  if(sc.cta){header('');fitTitle(sc.sum||'',250,50);vtitle('FULL LESSON',370,88);vtitle('ON YOUTUBE',470,88,true);ytCard(u)}
  else{header(sc.head||'');const p=ease(u/0.5);x.save();x.globalAlpha=sc.hook?p:1;
    if(sc.hook){fitTitle(sc.t1,230,66);fitTitle(sc.t2,325,92,true)}else fitTitle(sc.title,270,72,!!sc.hl);x.restore();
    vlegend(sc.hook?400:395);chartScene(S.id,sc,u,Dd)}
  caption(t)}
