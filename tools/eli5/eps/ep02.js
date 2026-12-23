// Episode 2 — What is a candle? (one chapter of the story)
const CH=["What is a candle?",
 "Last time, price wrote a diary.",
 "A candle is one chapter of that diary.",
 "Each chapter covers a set amount of time,",
 "like five minutes.",
 "In those five minutes, price starts somewhere.",
 "That is the open.",
 "Then it climbs as high as it can,",
 "and dips as low as it can.",
 "Where it finishes",
 "is the close.",
 "Now draw a box from the open to the close,",
 "and a thin line up to the high",
 "and down to the low.",
 "That is one candle.",
 "Line up lots of candles,",
 "and you can read the whole story.",
 "Next time: green candles and red candles."];
chunks(CH);
const C=chart({x0:100,x1:880,y0:470,y1:1110,lo:99.5,hi:109.5,n:20});
// 5-minute path: open 103 -> high 108 -> low 101 -> close 106
const OP=103,HI=108,LOW=101,CL=106;const NP=90;const PATH=[];
for(let i=0;i<=NP;i++){const u=i/NP;let v;if(u<0.35)v=lerp(OP,HI,ease(u/0.35));else if(u<0.7)v=lerp(HI,LOW,ease((u-0.35)/0.35));else v=lerp(LOW,CL,ease((u-0.7)/0.3));
 const n=(rnd(i)-.5)*0.5*Math.sin(Math.PI*u);PATH.push(clamp(v+n,LOW,HI))}
PATH[0]=OP;PATH[Math.round(NP*0.35)]=HI;PATH[Math.round(NP*0.7)]=LOW;PATH[NP]=CL;
const PX0=130,PX1=560,PXu=u=>PX0+(PX1-PX0)*u;
const BX=760,BW=130;
function progress(t){const k=[[at(5),0],[at(7)+1.2,0.35],[at(8)+1.0,0.7],[at(9)+1.0,1]];if(t<=k[0][0])return 0;for(let i=1;i<k.length;i++){if(t<=k[i][0])return lerp(k[i-1][1],k[i][1],(t-k[i-1][0])/(k[i][0]-k[i-1][0]))}return 1}
const D=series(19,i=>i<5?0.9:(i<10?-0.6:(i<15?0.2:0.8)),100.5,1.4,7);
const EP={n:2,draw(t){
 const pr=progress(t);const reached=u=>pr>=u-0.001;
 hud([['OPEN',t>=at(5)+0.3?'$'+OP:null],['HIGH',reached(0.35)?'$'+HI:null,GREEN],['LOW',reached(0.7)?'$'+LOW:null,RED],['CLOSE',reached(1)&&t>=at(9)+1?'$'+CL:null,BLUE]],P(t,5,0.5));
 title(t,'What is a','candle?',3);
 // storybook icon (chunks 1-2)
 const bk=SPAN(t,1,3);if(bk>0){x.save();x.globalAlpha=bk;x.translate(540,900);x.rotate(-0.03);x.fillStyle=BLUE;rr(-230,-120,220,240,10);x.fill();rr(10,-120,220,240,10);x.fill();x.fillStyle='#F8F4EA';rr(-215,-105,195,210,6);x.fill();rr(25,-105,195,210,6);x.fill();
  txt('Chapter 1',-118,-50,'700 40px CV',INK,'center');txt('Chapter 2',122,-50,'700 40px CV',INK,'center');
  const hb=P(t,2,0.6);x.globalAlpha=bk*hb;x.strokeStyle=GREEN;x.lineWidth=5;x.beginPath();x.moveTo(-118,-10);x.lineTo(-118,90);x.stroke();x.fillStyle=GREEN;x.fillRect(-140,10,44,60);x.restore()}
 // 5-minute panel
 const pa=SPAN(t,3,15);if(pa>0){x.save();x.globalAlpha=pa;x.strokeStyle='#9A9A9A';x.lineWidth=3;x.beginPath();x.moveTo(PX0-10,C.y1+10);x.lineTo(PX1+10,C.y1+10);x.stroke();x.restore();
  txt('9:30',PX0,C.y1+48,'30px PH','#7A7A7A','center',pa);txt('9:35',PX1,C.y1+48,'30px PH','#7A7A7A','center',pa);
  // clock badge
  const cl=SPAN(t,3,5);if(cl>0){x.save();x.globalAlpha=cl;x.translate(345,700);x.fillStyle=PAPER;x.beginPath();x.arc(0,0,95,0,7);x.fill();x.strokeStyle=INK;x.lineWidth=5;x.stroke();const sw=-Math.PI/2+Math.PI*2*clamp((t-at(3))/(at(5)-at(3)),0,1)*(5/60);
   x.strokeStyle=RED;x.beginPath();x.moveTo(0,0);x.lineTo(70*Math.cos(sw),70*Math.sin(sw));x.stroke();x.fillStyle=RED;x.globalAlpha=cl*.25;x.beginPath();x.moveTo(0,0);x.arc(0,0,90,-Math.PI/2,sw);x.fill();x.restore();txt('5 minutes',345,850,'700 50px CV',RED,'center',cl)}
  // the path
  if(pr>0){const k=Math.floor(pr*NP);x.save();x.globalAlpha=pa;x.strokeStyle=BLUE;x.lineWidth=5;x.lineJoin='round';x.beginPath();for(let i=0;i<=k;i++){const X=PXu(i/NP),Y=C.Y(PATH[i]);i?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke();
   x.fillStyle=BLUE;x.beginPath();x.arc(PXu(k/NP),C.Y(PATH[k]),9,0,7);x.fill();x.restore()}
  // markers
  const mk=(u,v,lab,col,ci,dy)=>{const a=P(t,ci,0.4)*pa;if(a<=0||!reached(u))return;x.save();x.globalAlpha=a;x.fillStyle=col;x.beginPath();x.arc(PXu(u),C.Y(v),13,0,7);x.fill();x.restore();pill(lab,PXu(u),C.Y(v)+dy,col,'#fff',a,30)};
  mk(0,OP,'OPEN',INK,6,60);mk(0.35,HI,'HIGH',GREEN,7,-60);mk(0.7,LOW,'LOW',RED,8,60);mk(1,CL,'CLOSE',BLUE,10,-60);
  // dashed guides to the big candle
  const gd=P(t,11,0.6)*pa;if(gd>0){[[0,OP,INK],[0.35,HI,GREEN],[0.7,LOW,RED],[1,CL,BLUE]].forEach(([u,v,col])=>{x.save();x.globalAlpha=gd*.7;x.setLineDash([8,8]);x.strokeStyle=col;x.lineWidth=3;x.beginPath();x.moveTo(PXu(u),C.Y(v));x.lineTo(lerp(PXu(u),BX+BW/2+10,gd),C.Y(v));x.stroke();x.restore()})}
  // big candle
  const bb=P(t,11,1.0),bw=P(t,12,2.4);const d={o:OP,c:CL,h:HI,l:LOW};
  if(bb>0)C.candle(0,d,pa,{cx:BX,w:BW,body:bb,wick:bw,lw:7});
  const lb=P(t,12,0.6)*pa;if(lb>0){pill('HIGH',BX+BW/2+20,C.Y(HI),PAPER,GREEN,lb,28,'left');pill('CLOSE',BX+BW/2+20,C.Y(CL),PAPER,BLUE,lb,28,'left');pill('OPEN',BX+BW/2+20,C.Y(OP),PAPER,INK,lb,28,'left');pill('LOW',BX+BW/2+20,C.Y(LOW),PAPER,RED,lb,28,'left')}
  const bd=SPAN(t,13,15);if(bd>0){txt('body',BX-BW/2-20,(C.Y(OP)+C.Y(CL))/2+14,'700 44px CV',INK,'right',bd*pa);txt('wick',BX-14,C.Y(HI)+40,'700 40px CV',GRAY,'right',bd*pa)}
  sticky(['1 candle = 5 minutes',['of price',GRAY]],540,345,560,SPAN(t,14,15),-0.02,YEL,46)}
 // many candles
 const mc=P(t,15,0.6);if(mc>0){const C2=chart({x0:100,x1:860,y0:420,y1:1110,lo:96,hi:108,n:20});C2.frame(mc,2,[[0,'9:30'],[6,'10:00'],[12,'10:30'],[18,'11:00']]);
  const nShow=Math.min(D.length,Math.floor(clamp((t-at(15))/1.8,0,1)*D.length)+1);for(let i=0;i<nShow;i++)C2.candle(i,D[i],mc);
  const sb=P(t,16,0.5);bracket(C2.X(0)-12,C2.X(4)+12,C2.Y(Math.max(...D.slice(0,5).map(d=>d.h)))-24,GREEN,'up',sb);bracket(C2.X(5)-12,C2.X(9)+12,C2.Y(Math.max(...D.slice(5,10).map(d=>d.h)))-24,RED,'down',P(t,16,0.5)*clamp((t-at(16)-0.6)/0.4,0,1));bracket(C2.X(15)-12,C2.X(18)+12,C2.Y(Math.max(...D.slice(15,19).map(d=>d.h)))-24,GREEN,'up again',clamp((t-at(16)-1.2)/0.4,0,1));
  pill('each one = a chapter',C2.X(10),C2.y0-30,PAPER,BLUE,SPAN(t,15,16),32)}
}};
