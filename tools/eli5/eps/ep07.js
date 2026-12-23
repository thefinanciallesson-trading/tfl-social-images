// Episode 7 — Wick vs body
const CH=["Wick versus body.",
 "Every candle has two parts.",
 "The body is the thick part.",
 "It shows where price opened and closed.",
 "The wicks are the thin lines.",
 "They show where price tried to go,",
 "but did not stay.",
 "Think of a ball tossed in the air.",
 "It flies up high, but lands back down.",
 "That flight is the wick.",
 "A long wick on top means",
 "price got pushed back down.",
 "A long wick on the bottom means",
 "price got pushed back up.",
 "So the body tells you where price settled,",
 "and the wick tells you where it got rejected.",
 "Next time: support and resistance."];
chunks(CH);
const C=chart({x0:100,x1:880,y0:430,y1:1110,lo:99,hi:110,n:20});
const BIG={o:102,c:106,h:109,l:100};const BX=420,BW=170;
// chart with a top rejection and a bottom rejection
const W=[[0,103],[5,106.5],[6,106.2],[11,102.3],[12,102.6],[17,105.5],[19,106]];
const D=wp(W,5,0.3,0.25);D[5]={o:105.6,c:106.1,h:108.9,l:105.4};D[11]={o:102.6,c:102.2,h:102.8,l:99.6};
const CC=chart({x0:100,x1:880,y0:430,y1:1110,lo:99,hi:110,n:20,pad:1});
const EP={n:7,draw(t){
 title(t,'Wick versus','body',1);
 // big candle anatomy (1-6)
 const ba=SPAN(t,1,7);if(ba>0){C.candle(0,BIG,ba,{cx:BX,w:BW,lw:8});
  const bh=SPAN(t,2,4);if(bh>0){hbox(BX-BW/2-14,C.Y(BIG.c)-14,BX+BW/2+14,C.Y(BIG.o)+14,INK,bh,0.06);pill('BODY',BX+BW/2+40,(C.Y(BIG.c)+C.Y(BIG.o))/2,INK,'#fff',bh,40,'left')}
  const oc=P(t,3,0.4)*SPAN(t,2,4);pill('opened $102',BX-BW/2-24,C.Y(BIG.o),PAPER,INK,oc,28,'right');pill('closed $106',BX-BW/2-24,C.Y(BIG.c),PAPER,GREEN,oc,28,'right');
  const wh=SPAN(t,4,7);if(wh>0){[[BIG.h,Math.max(BIG.o,BIG.c)],[Math.min(BIG.o,BIG.c),BIG.l]].forEach(([a2,b2])=>hbox(BX-26,C.Y(a2)-12,BX+26,C.Y(b2)+12,BLUE,wh,0.08));
   pill('WICK',BX+60,C.Y(BIG.h)+30,BLUE,'#fff',wh,36,'left');pill('WICK',BX+60,C.Y(BIG.l)-30,BLUE,'#fff',wh,36,'left')}
  const tr=P(t,5,0.4)*SPAN(t,4,7);if(tr>0){txt('tried to go up here',BX+60,C.Y(BIG.h)-34,'700 44px CV',BLUE,'left',tr);txt('tried to go down here',BX+60,C.Y(BIG.l)+70,'700 44px CV',BLUE,'left',tr)}
  const ns=P(t,6,0.4)*SPAN(t,4,7);if(ns>0)sticky(['...but did not stay'],770,C.Y(104),330,ns,-0.03,YEL,40)}
 // ball toss (7-9)
 const bt=SPAN(t,7,10);if(bt>0){const gx=540,gy=1040;x.save();x.globalAlpha=bt;x.strokeStyle='#9A9284';x.lineWidth=4;x.beginPath();x.moveTo(200,gy+40);x.lineTo(880,gy+40);x.stroke();x.restore();
  const u=clamp((t-at(8))/2.0,0,1);const by=gy-560*Math.sin(Math.PI*u);const top=gy-560;
  // ghost trail = the wick
  x.save();x.globalAlpha=bt*0.5*clamp(u*3,0,1);x.strokeStyle=BLUE;x.lineWidth=10;x.setLineDash([2,14]);x.lineCap='round';x.beginPath();x.moveTo(gx,gy);x.lineTo(gx,Math.min(by,u>0.5?top:by));x.stroke();x.restore();
  x.save();x.globalAlpha=bt;x.fillStyle=RED;x.beginPath();x.arc(gx,by,34,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=4;x.beginPath();x.arc(gx,by,34,0.6,2.4);x.stroke();x.restore();
  txt('went up this high',gx+60,top+20,'700 46px CV',BLUE,'left',bt*clamp((u-0.45)*4,0,1));txt('landed here',gx+60,gy+10,'700 46px CV',INK,'left',bt*clamp((u-0.95)*20,0,1));
  const fw=P(t,9,0.5)*bt;if(fw>0){C.candle(0,{o:99.6,c:100.4,h:109,l:99.4},fw,{cx:300,w:70,col:BLUE,lw:6});pill('= the wick',300,C.Y(109)-40,BLUE,'#fff',fw,30)}}
 // chart: rejections (10-13)
 const ca=P(t,10,0.6);if(ca>0){CC.frame(ca,2,[[0,'9:30'],[6,'10:00'],[12,'10:30'],[18,'11:00']]);const n=grow(t,at(10),1.2,D.length);for(let i=0;i<n;i++)CC.candle(i,D[i],ca*(t>=at(14)?1:([5,11].includes(i)?1:0.45)));
  const tw=SPAN(t,10,12);if(tw>0){hbox(CC.X(5)-34,CC.Y(108.9)-16,CC.X(5)+34,CC.Y(106.1)+8,RED,tw);pill('long wick on top',CC.X(5),CC.Y(108.9)-60,PAPER,RED,tw,30);arrow(CC.X(5)+70,CC.Y(108.6),CC.X(5)+70,CC.Y(106.4),P(t,11,0.5)*tw,RED,6);txt('pushed down',CC.X(5)+90,CC.Y(107.6),'700 44px CV',RED,'left',P(t,11,0.5)*tw)}
  const bw2=SPAN(t,12,14);if(bw2>0){hbox(CC.X(11)-34,CC.Y(102.2)-8,CC.X(11)+34,CC.Y(99.6)+16,GREEN,bw2);pill('long wick on bottom',CC.X(11)-50,CC.Y(100.6),PAPER,GREEN,bw2,30,'right');arrow(CC.X(11)+70,CC.Y(99.9),CC.X(11)+70,CC.Y(102),P(t,13,0.5)*bw2,GREEN,6);txt('pushed up',CC.X(11)+90,CC.Y(101),'700 44px CV',GREEN,'left',P(t,13,0.5)*bw2)}
  sticky([['BODY = where price settled',INK],['WICK = where it got pushed back',BLUE]],540,335,820,P(t,14,0.5),-0.015,YEL,42)}
}};
