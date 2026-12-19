// Rainbow Momentum Method long-form engine (1920x1080 logical, drawn at 2560x1440)
const cv=document.getElementById('c'), x=cv.getContext('2d');
const INK='#1F2340', RED='#C8423B', GRN='#1E8A43', BLU='#2747C9', PINK='#EC4899', CYAN='#00BCD4';
const EC={e5:'#E53935',e8:'#FB8C00',e13:'#F2C200',e24:'#111111',e110:'#1E66D0',e250:'#FFFFFF'};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), ease=t=>1-Math.pow(1-clamp(t,0,1),3);
function rnd(i){return Math.abs((Math.sin(i*12.9898)*43758.5453)%1)}
let paper=null;
function makePaper(){const p=document.createElement('canvas');p.width=2560;p.height=1440;const g=p.getContext('2d');g.scale(4/3,4/3);
  let gr=g.createLinearGradient(0,0,1920,1080);gr.addColorStop(0,'#A88E66');gr.addColorStop(1,'#8E7652');g.fillStyle=gr;g.fillRect(0,0,1920,1080);
  for(let i=0;i<9000;i++){g.fillStyle=`rgba(${i%2?60:255},${i%2?40:240},${i%2?20:200},0.05)`;g.fillRect(rnd(i)*1920,rnd(i+7)*1080,2,2)}
  g.fillStyle='rgba(0,0,0,.25)';g.fillRect(40,44,1846,1014);g.fillStyle='#F8F4EA';g.fillRect(30,30,1860,1020);
  g.strokeStyle='#C9D6E6';g.lineWidth=2;for(let y=150;y<1040;y+=46){g.beginPath();g.moveTo(30,y);g.lineTo(1890,y);g.stroke()}
  g.fillStyle='rgba(236,226,190,.85)';g.save();g.translate(790,30);g.rotate(-0.02);g.fillRect(-130,-22,260,50);g.restore();paper=p}
function base(){if(!paper)makePaper();x.setTransform(1,0,0,1,0,0);x.drawImage(paper,0,0);x.setTransform(4/3,0,0,4/3,0,0)}
function header(sec){x.fillStyle='#8B8B8B';x.font='24px PH';x.textAlign='left';x.fillText(HEAD,90,92);
  x.font='italic 32px CV';x.textAlign='right';x.fillText('@TheFinancialLesson',1830,92);x.textAlign='left';
  if(sec){x.fillStyle=RED;x.font='26px PH';x.fillText(sec,90,126)}}
function title(t,y=190,size=54){x.fillStyle=INK;x.font=`${size}px PM`;x.fillText(t,90,y)}
function rr(a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
function wrap(t,X,Y,W,LH){const w=t.split(' ');let line='',y=Y;for(const s of w){const tt=line?line+' '+s:s;if(x.measureText(tt).width>W){x.fillText(line,X,y);line=s;y+=LH}else line=tt}x.fillText(line,X,y)}
function caption(t){const L=SC.lines.find(l=>t>=l.t0&&t<l.t1+0.25);if(!L)return;const a=clamp((t-L.t0)/0.25,0,1)*clamp((L.t1+0.25-t)/0.25,0,1);
  x.save();x.globalAlpha=a;x.fillStyle='#FFFFFF';rr(250,925,1420,105,16);x.fill();x.strokeStyle=INK;x.lineWidth=3;x.stroke();x.fillStyle=INK;x.font='36px PH';wrap(L.tx,280,968,1360,42);x.restore()}
// ---- chart ----
function addCyan(D,anchor){if(D.cy)return;const N=D.c.length,a=anchor??Math.floor(N*0.35);D.cy=[];let sm=0;for(let i=0;i<N;i++){if(i<a){D.cy.push(null)}else{sm+=D.c[i];D.cy.push(sm/(i-a+1))}}D.cyA=a}
function mkChart(D,R){if(R.cy!==false&&!D.cyL&&!D.cyN)addCyan(D,R.cyA);if(R.panels&&R.x1-R.x0>1000&&R.std!==false){R=Object.assign({},R,{py0:222,py1:470,ry0:525,ry1:665,my0:720,my1:865})}const N=D.c.length;let lo=1e9,hi=-1e9;for(let i=0;i<N;i++){lo=Math.min(lo,D.l[i]);hi=Math.max(hi,D.h[i]);for(const k of [...(R.keys||[]),...((R.keys||[]).includes('vwap')&&D.cy?['cy']:[])]){if(D[k]&&D[k][i]!=null){lo=Math.min(lo,D[k][i]);hi=Math.max(hi,D[k][i])}}}
  const pad=(hi-lo)*(R.pad??0.08);lo-=pad;hi+=pad;let mlo=1e9,mhi=-1e9;for(let i=0;i<N;i++){mlo=Math.min(mlo,D.macd[i],D.macds[i]);mhi=Math.max(mhi,D.macd[i],D.macds[i])}mlo=Math.min(mlo,0);mhi=Math.max(mhi,0);const mp=(mhi-mlo)*.15;mlo-=mp;mhi+=mp;if(R.mr){mlo=-R.mr;mhi=R.mr}
  const W=(R.x1-R.x0-50)/N;return {D,R,N,BW:W,bx:i=>R.x0+25+(i+.5)*W,py:v=>R.py1-(v-lo)/(hi-lo)*(R.py1-R.py0),ry:v=>R.ry1-(clamp(v,4,96)-4)/92*(R.ry1-R.ry0),my:v=>R.my1-(v-mlo)/(mhi-mlo)*(R.my1-R.my0)}}
function cline(C,key,f,upto,col,w,alpha=1,from=0){const D=C.D;x.save();x.globalAlpha=alpha;x.strokeStyle=col;x.lineWidth=w;x.lineJoin='round';x.beginPath();let st=false;for(let i=from;i<=upto;i++){const v=D[key][i];if(v==null)continue;const X=C.bx(i),Y=f(v);st?x.lineTo(X,Y):x.moveTo(X,Y);st=true}x.stroke();x.restore()}
function chart(C,shown,focus,o={}){const D=C.D,R=C.R,N=C.N;shown=Math.min(N-1,shown);const full=Math.floor(shown),fr=shown-full,from=o.from||0;
  const a=k=>(!focus||focus.includes(k))?1:0.25, s=o.scale||1;
  if(!o.noaxis){x.strokeStyle=INK;x.lineWidth=3*s;x.beginPath();x.moveTo(R.x0,R.py0-10);x.lineTo(R.x0,(R.panels?R.my1:R.py1)+8);x.lineTo(R.x1,(R.panels?R.my1:R.py1)+8);x.stroke();}
  if(R.panels){x.save();x.fillStyle='rgba(123,63,191,.06)';x.fillRect(R.x0+4,R.ry0-8,R.x1-R.x0,R.ry1-R.ry0+16);x.fillStyle='rgba(30,102,208,.06)';x.fillRect(R.x0+4,R.my0-8,R.x1-R.x0,R.my1-R.my0+16);x.restore();
    // panel labels sit in the gutter to the left of the axis, never over the lines
    x.fillStyle='#777';x.font='20px PH';x.textAlign='right';x.fillText('Price',R.x0-10,R.py0+14);x.fillText('5-min',R.x0-10,R.py0+36);x.fillText('RSI 9',R.x0-10,R.ry0+20);x.fillText('MACD',R.x0-10,R.my0+20);x.fillText('8/21/5',R.x0-10,R.my0+42);x.textAlign='left';
    [[69,RED,null],[50,'#888',[8,8]],[31,GRN,null]].forEach(([v,c,d])=>{x.save();x.strokeStyle=c;x.globalAlpha=.55;x.lineWidth=1.5;if(d)x.setLineDash(d);x.beginPath();x.moveTo(R.x0+10,C.ry(v));x.lineTo(R.x1,C.ry(v));x.stroke();x.restore();x.fillStyle=c;x.font='19px PH';x.fillText(v,R.x1+8,C.ry(v)+6)});
    if(C.my(0)>=R.my0-8&&C.my(0)<=R.my1+8){x.save();x.strokeStyle='#888';x.setLineDash([8,8]);x.lineWidth=1.5;x.beginPath();x.moveTo(R.x0+10,C.my(0));x.lineTo(R.x1,C.my(0));x.stroke();x.restore();x.fillStyle='#888';x.font='19px PH';x.fillText('0',R.x1+8,C.my(0)+6)}}
  x.save();x.beginPath();x.rect(R.x0+2,R.py0-14,R.x1-R.x0+20,R.py1-R.py0+24);x.clip();
  const ks=o.keys||['e250','e110','e24','e13','e8','e5'];
  for(const k of ks){if(k==='e250'){cline(C,k,C.py,full,'#9A9A9A',6.5*s,a(k),from);cline(C,k,C.py,full,'#FFFFFF',3.5*s,a(k),from)}else cline(C,k,C.py,full,EC[k],(k==='e8'&&o.orange?6:3.5)*s,a(k),from)}
  if(o.vwap!==false){cline(C,'vwap',C.py,full,PINK,4.5*s,a('vwap'),from);if(D.cy&&o.cy!==false)cline(C,'cy',C.py,full,CYAN,4*s,a('cy')<1&&a('vwap')===1?1:a('cy'),from)}
  for(let i=from;i<=full;i++){const al=(i===full&&fr<1&&o.grow)?Math.max(fr,0.15):1;const up=D.c[i]>=D.o[i],X=C.bx(i),w=C.BW*0.62;
    x.save();x.globalAlpha=al;x.strokeStyle=up?GRN:RED;x.fillStyle=up?'#F8F4EA':RED;x.lineWidth=2.4*s;
    x.beginPath();x.moveTo(X,C.py(D.h[i]));x.lineTo(X,C.py(Math.max(D.o[i],D.c[i])));x.moveTo(X,C.py(Math.min(D.o[i],D.c[i])));x.lineTo(X,C.py(D.l[i]));x.stroke();
    const t=C.py(Math.max(D.o[i],D.c[i])),b=Math.max(C.py(Math.min(D.o[i],D.c[i])),t+2);x.fillRect(X-w/2,t,w,b-t);x.strokeRect(X-w/2,t,w,b-t);x.restore()}
  x.restore();
  if(o.vwap!==false&&!o.noaxis&&o.labels!==false)vwapLabels(C,full,o,a);
  if(R.panels){cline(C,'rsi',C.ry,full,'#7B3FBF',4,o.rsiA??1,from);cline(C,'rsis',C.ry,full,'#D4A300',3.5,o.rsiA??1,from);cline(C,'macd',C.my,full,'#1E66D0',4,o.macdA??1,from);cline(C,'macds',C.my,full,'#FB8C00',3.5,o.macdA??1,from)}
  if(o.hide&&full<N-1){const X=C.bx(full)+C.BW*0.6,y0=R.py0-10,y1=(R.panels?R.my1:R.py1)+6;x.save();x.fillStyle='rgba(248,244,234,0.94)';x.fillRect(X,y0,R.x1-X+4,y1-y0);x.beginPath();x.rect(X,y0,R.x1-X+4,y1-y0);x.clip();x.strokeStyle='rgba(31,35,64,.2)';x.lineWidth=2;for(let k=-900;k<1400;k+=26){x.beginPath();x.moveTo(X+k,y0);x.lineTo(X+k-560,y1);x.stroke()}x.restore();
    x.save();x.strokeStyle=INK;x.lineWidth=2;x.setLineDash([6,6]);x.beginPath();x.moveTo(X,y0);x.lineTo(X,y1);x.stroke();x.restore();
    if(R.x1-X>200){x.fillStyle='#F8F4EA';x.fillRect((X+R.x1)/2-125,(R.py0+R.py1)/2-32,250,46);x.fillStyle='#777';x.font='italic 30px CV';x.textAlign='center';x.fillText('future candles hidden',(X+R.x1)/2,(R.py0+R.py1)/2);x.textAlign='left'}}
}
function pill(t,X,Y,bg,fg,al){x.save();x.globalAlpha=al;x.font='21px PM';const w=x.measureText(t).width;x.fillStyle=bg;rr(X,Y-15,w+16,30,7);x.fill();x.fillStyle=fg;x.fillText(t,X+8,Y+8);x.restore()}
function vwapLabels(C,full,o,a){const D=C.D,R=C.R,L=[];const clampY=y=>Math.max(R.py0,Math.min(R.py1,y));
  if(D.vwap[full]!=null)L.push({t:'FUTURES VWAP',y:clampY(C.py(D.vwap[full])),bg:PINK,al:a('vwap')});
  if(D.cy&&o.cy!==false&&D.cy[full]!=null)L.push({t:(o.cyName||'NY')+' VWAP',y:clampY(C.py(D.cy[full])),bg:CYAN,al:Math.max(a('vwap'),a('cy'))});
  L.sort((p,q)=>p.y-q.y);for(let i=1;i<L.length;i++)if(L[i].y-L[i-1].y<34)L[i].y=L[i-1].y+34;L.forEach(l=>pill(l.t,R.x1+6,l.y,l.bg,'#fff',Math.max(.35,l.al)))}
function legend(X,Y,focus,cyan){if(X===1460)X=1600;cyan=true;const L=[['e5','5 EMA',EC.e5],['e8','8 EMA',EC.e8],['e13','13 EMA',EC.e13],['e24','24 EMA',EC.e24],['e110','110 EMA',EC.e110],['e250','250 EMA','#fff'],['vwap','Futures VWAP',PINK]];if(cyan)L.push(['cy','Session VWAP',CYAN]);
  let y=Y;x.font='24px PH';L.forEach(([k,n,c])=>{x.save();x.globalAlpha=(!focus||focus.includes(k))?1:.35;x.strokeStyle=k==='e250'?'#9A9A9A':c;x.lineWidth=k==='e250'?8:5;x.beginPath();x.moveTo(X,y);x.lineTo(X+50,y);x.stroke();if(k==='e250'){x.strokeStyle='#fff';x.lineWidth=4;x.beginPath();x.moveTo(X+1,y);x.lineTo(X+49,y);x.stroke()}x.fillStyle=INK;x.fillText(n,X+64,y+8);x.restore();y+=36})}
function disclaim(y){x.fillStyle='#999';x.font='20px PH';x.textAlign='right';x.fillText('Synthetic teaching example. Not a real chart. Not a trade signal.',1830,126);x.textAlign='left'}
function circ(cx,cy,r,p,col=RED){if(p<=0)return;x.save();x.strokeStyle=col;x.lineWidth=4;x.beginPath();for(let k=0;k<=60*p;k++){const an=-2.2+k/60*Math.PI*2.15,q=r*(1+0.06*Math.sin(k*.4));const X=cx+q*Math.cos(an)*1.15,Y=cy+q*Math.sin(an);k?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke();x.restore()}
function note(t,X,Y,p,col=RED,size=34,ang=-0.03,align='left'){if(p<=0)return;x.save();x.globalAlpha=clamp(p*2,0,1);x.translate(X,Y);x.rotate(ang);x.fillStyle=col;x.textAlign=align;x.font=`700 ${size}px CV`;String(t).split('\n').forEach((s,i)=>x.fillText(s,0,i*size*1.05));x.restore()}
function arrow(x1,y1,x2,y2,p,col=RED){if(p<=0)return;const X=x1+(x2-x1)*p,Y=y1+(y2-y1)*p;x.save();x.strokeStyle=col;x.lineWidth=3.5;x.beginPath();x.moveTo(x1,y1);x.quadraticCurveTo((x1+X)/2+20,(y1+Y)/2-20,X,Y);x.stroke();if(p>.95){const an=Math.atan2(Y-y1,X-x1);x.beginPath();x.moveTo(X,Y);x.lineTo(X-16*Math.cos(an-.5),Y-16*Math.sin(an-.5));x.moveTo(X,Y);x.lineTo(X-16*Math.cos(an+.5),Y-16*Math.sin(an+.5));x.stroke()}x.restore()}
function sticky(lines,X,Y,W,H,p,ang=0.03,col='#FFDD45'){if(p<=0)return;const e=ease(p/0.6);x.save();x.translate(X+W/2,Y+H/2);x.rotate(ang);x.scale(1.2-0.2*e,1.2-0.2*e);x.globalAlpha=clamp(p*3,0,1);
  x.shadowColor='rgba(0,0,0,.2)';x.shadowBlur=12;x.shadowOffsetY=5;x.fillStyle=col;x.fillRect(-W/2,-H/2,W,H);x.shadowColor='transparent';x.fillStyle=INK;let y=-H/2+44;lines.forEach(([t,f])=>{x.font=f;x.fillText(t,-W/2+22,y);y+=parseInt(f.match(/(\d+)px/)[1])*1.18});x.restore()}
function card(X,Y,W,H,p,top){if(p<=0)return false;x.save();x.globalAlpha=p;x.translate(0,(1-p)*24);x.fillStyle='#fff';rr(X,Y,W,H,18);x.fill();x.strokeStyle=INK;x.lineWidth=3;x.stroke();if(top){x.fillStyle=top;x.fillRect(X+2,Y+2,W-4,12)}x.restore();return true}
function scene(t){const s=SC.scenes.find(s=>t>=s[1]&&t<s[2])||SC.scenes[SC.scenes.length-1];return {id:s[0],u:t-s[1],D:s[2]-s[1]}}
// closing scene matched to the channel's existing long-form ending (Dec 15, 2026):
// takeaway headline -> subscribe bar slides in -> cursor clicks LIKE, SUBSCRIBE, bell -> "new lesson every day" + Instagram line + disclaimer
const LOGO=new Image();LOGO.src=window.LOGO_SRC||'';
function closing(u,head,hi,tBar,ig='@tfltradingacademy'){
  header('');const hp=ease(u/0.6);x.save();x.globalAlpha=hp;x.textAlign='center';x.font='62px PM';
  head.forEach((ln,i)=>{const y=210+i*78;if(hi===i){const w=x.measureText(ln).width;x.save();x.fillStyle='rgba(255,221,69,.85)';x.translate(960,y-8);x.rotate(-0.012);rr(-w/2-14,-6,w+28,26,13);x.fill();x.restore()}x.fillStyle=INK;x.fillText(ln,960,y)});
  x.restore();x.textAlign='left';
  const b=u-tBar;if(b<0)return;const bp=ease(b/0.5),Y=430+(1-bp)*40;x.save();x.globalAlpha=bp;
  x.fillStyle='#FFFDF8';rr(150,Y,1620,170,20);x.fill();x.strokeStyle=INK;x.lineWidth=4;x.stroke();
  x.save();x.beginPath();x.arc(262,Y+85,68,0,7);x.clip();if(LOGO.complete)x.drawImage(LOGO,194,Y+17,136,136);x.restore();x.strokeStyle='#C9A24A';x.lineWidth=4;x.beginPath();x.arc(262,Y+85,68,0,7);x.stroke();
  x.fillStyle=INK;x.font='50px PM';x.fillText('The Financial Lesson',355,Y+82);x.fillStyle='#555';x.font='30px PH';x.fillText('@TheFinancialLesson',358,Y+124);
  const tL=b-1.3,tS=b-2.3,tB=b-3.1;
  // LIKE
  const liked=tL>0;x.fillStyle=liked?INK:'#fff';rr(990,Y+42,240,88,44);x.fill();x.strokeStyle=INK;x.lineWidth=4;x.stroke();x.fillStyle=liked?'#fff':INK;x.font='40px PM';x.fillText('👍 LIKE',1028,Y+100);
  // SUBSCRIBE
  const sub=tS>0;x.fillStyle=sub?'#E6E3DC':RED;rr(1258,Y+42,330,88,44);x.fill();x.strokeStyle=sub?'#999':RED;x.stroke();x.fillStyle=sub?INK:'#fff';x.font=(sub?'34px':'36px')+' PM';x.textAlign='center';x.fillText(sub?'SUBSCRIBED':'SUBSCRIBE',1423,Y+99);
  // bell
  const wig=tB>0&&tB<0.8?Math.sin(tB*40)*0.3*(1-tB/0.8):0;x.save();x.translate(1665,Y+82);x.rotate(wig);x.font='64px sans-serif';x.fillText('🔔',0,22);x.restore();x.textAlign='left';
  // cursor: enters, clicks LIKE, SUBSCRIBE, bell
  const P=[[1500,Y+300,0],[1110,Y+90,1.2],[1110,Y+90,1.4],[1430,Y+95,2.2],[1430,Y+95,2.6],[1690,Y+100,3.0],[1720,Y+130,4.2]];
  let cx=P[0][0],cy=P[0][1];for(let k=1;k<P.length;k++){if(b>=P[k-1][2]){const q=ease((b-P[k-1][2])/Math.max(.01,P[k][2]-P[k-1][2]));cx=P[k-1][0]+(P[k][0]-P[k-1][0])*q;cy=P[k-1][1]+(P[k][1]-P[k-1][1])*q}}
  const click=[1.3,2.3,3.1].some(c=>b>c&&b<c+0.15);x.save();x.translate(cx,cy);if(click)x.scale(.88,.88);x.fillStyle='#fff';x.strokeStyle='#111';x.lineWidth=3;x.beginPath();x.moveTo(0,0);x.lineTo(0,46);x.lineTo(12,35);x.lineTo(22,56);x.lineTo(30,52);x.lineTo(20,32);x.lineTo(36,32);x.closePath();x.fill();x.stroke();x.restore();
  x.restore();
  const np=clamp((b-3.4)/0.5,0,1);if(np>0){x.save();x.globalAlpha=np;x.fillStyle=INK;x.font='700 36px CV';x.fillText('🔔 new lesson every day',1440,Y+222);
    x.textAlign='center';x.fillStyle=BLU;x.font='30px PH';x.fillText('Daily trading lessons on Instagram: '+ig,960,Y+275);x.fillStyle='#888';x.font='25px PH';x.fillText('Educational content only. Not financial advice. Trading involves risk of loss.',960,Y+315);x.textAlign='left';x.restore()}
}
