// Episode 8 — Support & resistance (floor and ceiling)
const CH=["Support and resistance.",
 "Think of a ball bouncing in a room.",
 "The floor stops it from falling.",
 "The ceiling stops it from rising.",
 "On a chart, the floor is called support.",
 "Price drops to it, and buyers step in.",
 "The ceiling is called resistance.",
 "Price climbs to it, and sellers push back.",
 "The more times price bounces off a line,",
 "the more people notice it.",
 "But floors can break.",
 "And when one does,",
 "the old floor often becomes the new ceiling.",
 "These are zones, not perfect lines.",
 "Next time: key levels."];
chunks(CH);
const SUP=101.2,RES=106.4;
const D=wp([[0,104],[3,RES],[6,SUP],[9,RES],[12,SUP],[15,RES],[18,SUP+0.1],[20,102.3],[23,99.2],[26,SUP-0.3],[29,97.8]],4,0.3,0.25);
[3,9,15].forEach(i=>D[i].h=RES+0.12);[6,12,18].forEach(i=>D[i].l=SUP-0.12);D[26].h=SUP+0.1;
const C=chart({x0:100,x1:880,y0:430,y1:1110,lo:96.8,hi:108.2,n:30,pad:1});
const T=[[0,'9:30'],[10,'10:20'],[20,'11:10']];
const EP={n:8,draw(t){
 title(t,'Support and','resistance',1);
 // room (1-3)
 const rm=SPAN(t,1,4);if(rm>0){const L=220,R=860,TOP=480,BOT=1080;x.save();x.globalAlpha=rm;x.strokeStyle=INK;x.lineWidth=6;x.strokeRect(L,TOP,R-L,BOT-TOP);x.restore();
  const fl=P(t,2,0.4)*rm,ce=P(t,3,0.4)*rm;x.save();x.globalAlpha=fl;x.fillStyle=GREEN;x.fillRect(L,BOT-14,R-L,14);x.restore();x.save();x.globalAlpha=ce;x.fillStyle=RED;x.fillRect(L,TOP,R-L,14);x.restore();
  txt('FLOOR',540,BOT+60,'52px PM',GREEN,'center',fl);txt('CEILING',540,TOP-24,'52px PM',RED,'center',ce);
  const tt=t-at(1);const bx=L+60+((tt*180)%((R-L-120)*2));const xx=bx>R-60?2*(R-60)-bx:bx;const yy=(TOP+BOT)/2-((BOT-TOP)/2-50)*Math.cos(tt*3.2);
  x.save();x.globalAlpha=rm;x.fillStyle=BLUE;x.beginPath();x.arc(xx,yy,36,0,7);x.fill();x.restore()}
 // chart
 const ca=P(t,4,0.6);if(ca>0){C.frame(ca,2,T);const n=t<at(10)?grow(t,at(4),at(8)-at(4),19):19+grow(t,at(10),at(12)+1-at(10),11)-1;for(let i=0;i<Math.min(n,D.length);i++)C.candle(i,D[i],ca);
  const brk=n>22;
  // support line: green until broken, then turns red as the new ceiling
  const flip=P(t,12,0.6);const sc=flip>0.5?RED:GREEN;C.hline(SUP,sc,ca*P(t,4,0.5),null,[16,8],5);pill(flip>0.5?'OLD FLOOR = NEW CEILING':'SUPPORT (floor)',C.x0+10,C.Y(SUP)+48,sc,'#fff',P(t,4,0.5)*ca*(t>=at(10)&&t<at(12)?0:1),28,'left');
  C.hline(RES,RED,P(t,6,0.5)*ca,null,[16,8],5);pill('RESISTANCE (ceiling)',C.x1,C.Y(RES)-44,RED,'#fff',P(t,6,0.5)*ca,28,'right');
  [6,12,18].forEach(i=>{if(n>i){arrow(C.X(i),C.Y(SUP)+80,C.X(i),C.Y(SUP)+20,P(t,5,0.4)*ca*(t<at(10)?1:0),GREEN,5)}});
  txt('buyers step in',C.X(12),C.Y(SUP)+120,'700 44px CV',GREEN,'center',SPAN(t,5,8));
  [3,9,15].forEach(i=>{if(n>i){arrow(C.X(i),C.Y(RES)-80,C.X(i),C.Y(RES)-20,P(t,7,0.4)*ca*(t<at(10)?1:0),RED,5)}});
  txt('sellers push back',C.X(12),C.Y(RES)-100,'700 44px CV',RED,'center',SPAN(t,7,8));
  // touch counters
  const tc=SPAN(t,8,10);[[6,'1'],[12,'2'],[18,'3']].forEach(([i,s],k)=>{const a=tc*clamp((t-at(8)-k*0.5)/0.3,0,1);if(a>0){dot(C.X(i),C.Y(SUP),GOLD,a,26);txt(s,C.X(i),C.Y(SUP)+12,'34px PM','#fff','center',a)}});
  [[3,'1'],[9,'2'],[15,'3']].forEach(([i,s],k)=>{const a=tc*clamp((t-at(8)-k*0.5)/0.3,0,1);if(a>0){dot(C.X(i),C.Y(RES),GOLD,a,26);txt(s,C.X(i),C.Y(RES)+12,'34px PM','#fff','center',a)}});
  txt('everyone is watching these lines',540,C.y0-10,'700 48px CV',GOLD,'center',P(t,9,0.4)*SPAN(t,8,10));
  // break + retest
  if(brk){pill('BREAK',C.X(23),C.Y(D[23].l)+56,RED,'#fff',SPAN(t,10,12),30);const rt=P(t,12,0.5);if(rt>0&&n>26){hbox(C.X(25)-30,C.Y(SUP)-40,C.X(27)+30,C.Y(SUP)+50,RED,rt);arrow(C.X(26)+50,C.Y(SUP)-10,C.X(26)+50,C.Y(SUP)+110,rt,RED,6)}}
  // zones
  const zn=P(t,13,0.6);if(zn>0){x.save();x.globalAlpha=zn*0.18;x.fillStyle=RED;x.fillRect(C.x0,C.Y(RES+0.35),C.x1-C.x0+14,C.Y(RES-0.35)-C.Y(RES+0.35));x.fillRect(C.x0,C.Y(SUP+0.35),C.x1-C.x0+14,C.Y(SUP-0.35)-C.Y(SUP+0.35));x.restore();
   sticky(['zones, not perfect lines'],540,335,620,zn,-0.02,YEL,44)}}
}};
