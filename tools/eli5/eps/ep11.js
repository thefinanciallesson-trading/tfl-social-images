// Episode 11 — Trading sessions (different groups of kids at recess)
const CH=["What are trading sessions?",
 "Markets like futures trade",
 "almost all day and night.",
 "But different groups take turns,",
 "like kids at recess.",
 "First, it is Asia's turn, in the evening.",
 "Usually quieter, smaller moves.",
 "Next, London wakes up early in the morning.",
 "Things get busier.",
 "Then New York joins in.",
 "When London and New York overlap,",
 "the playground gets the most crowded.",
 "More traders often means bigger moves.",
 "So the time of day matters.",
 "Next time: volume."];
chunks(CH);
// 44 half-hour candles from 6 PM to 4 PM (New York time)
const N=44;const sess=i=>{const h=18+i*0.5;const hh=h>=24?h-24:h;if(i<18)return 'asia';if(hh<9.5)return 'london';if(hh<11.5)return 'overlap';return 'ny'};
const VOL={asia:0.35,london:0.8,overlap:1.7,ny:1.0};
const D=[];{let p=100;for(let i=0;i<N;i++){const s=sess(i);const v=VOL[s];const o=p,cl=o+(rnd(i+5)-.48)*v*1.6+(s==='overlap'?0.35:0);D.push({o,c:cl,h:Math.max(o,cl)+rnd(i+30)*v*0.6+0.05,l:Math.min(o,cl)-rnd(i+70)*v*0.6-0.05,s});p=cl}}
const lo=Math.min(...D.map(d=>d.l))-0.5,hi=Math.max(...D.map(d=>d.h))+0.8;
const C=chart({x0:100,x1:880,y0:560,y1:1110,lo,hi,n:N,pad:1});
const COL={asia:PURPLE,london:BLUE,overlap:RED,ny:GREEN};
const band=(i0,i1,col,a,lab,y)=>{if(a<=0)return;x.save();x.globalAlpha=a*0.10;x.fillStyle=col;x.fillRect(C.X(i0)-C.cw/2,C.y0-20,C.X(i1)-C.X(i0)+C.cw,C.y1-C.y0+30);x.restore();if(lab)pill(lab,(C.X(i0)+C.X(i1))/2,y,col,'#fff',a,28)};
const EP={n:11,draw(t){
 title(t,'Trading','sessions',3);
 const al=SPAN(t,1,3);if(al>0){x.save();x.globalAlpha=al;x.translate(540,960);x.fillStyle=PAPER;x.beginPath();x.arc(0,0,140,0,7);x.fill();x.strokeStyle=INK;x.lineWidth=6;x.stroke();const a=t*1.5;x.strokeStyle=RED;x.lineWidth=6;x.beginPath();x.moveTo(0,0);x.lineTo(100*Math.cos(a),100*Math.sin(a));x.stroke();x.restore();txt('almost 24 hours',540,1160,'700 52px CV',INK,'center',al)}
 const rc=SPAN(t,3,5);if(rc>0){[[290,PURPLE,'ASIA'],[540,BLUE,'LONDON'],[790,GREEN,'NEW YORK']].forEach(([cx,col,lab],k)=>{const a=rc*clamp((t-at(3)-k*0.3)/0.4,0,1);x.save();x.globalAlpha=a;x.fillStyle=col;x.beginPath();x.arc(cx,880,60,0,7);x.fill();x.beginPath();x.ellipse(cx,1010,80,70,0,Math.PI,0);x.fill();x.restore();txt(lab,cx,1080,'44px PM',col,'center',a)});
  txt('taking turns on the playground',540,760,'700 50px CV',INK,'center',P(t,4,0.5)*rc)}
 const ca=P(t,5,0.6);if(ca>0){
  // timeline
  const tl=[[0,'6 PM'],[18,'3 AM'],[31,'9:30 AM'],[43,'4 PM']];C.frame(ca,1000,tl);txt('New York time',C.x0,C.y1+90,'28px PH',GRAY,'left',ca);
  const nShow=t<at(7)?grow(t,at(5),1.5,18):t<at(9)?17+grow(t,at(7),1.5,14):30+grow(t,at(9),2.4,14);for(let i=0;i<Math.min(nShow,N);i++)C.candle(i,D[i],ca,{lw:3});
  band(0,17,PURPLE,P(t,5,0.5)*ca,'ASIA',C.y0-60);band(18,30,BLUE,P(t,7,0.5)*ca,'LONDON',C.y0-60);band(31,43,GREEN,P(t,9,0.5)*ca,'NEW YORK',C.y0-60);
  const ov=P(t,10,0.5)*ca;if(ov>0){hbox(C.X(31)-C.cw/2,C.y0-10,C.X(34)+C.cw/2,C.y1+10,RED,ov,0.12);pill('OVERLAP',C.X(32.5),C.y0-130,RED,'#fff',ov,30)}
  txt('quiet',C.X(9),C.y1-30,'700 46px CV',PURPLE,'center',SPAN(t,6,7)+P(t,13,0.5));txt('busier',C.X(24),C.y1-30,'700 46px CV',BLUE,'center',SPAN(t,8,9)+P(t,13,0.5));
  txt('most crowded',C.X(32.5),C.y0-170+0,'700 46px CV',RED,'center',P(t,11,0.5)*ca*0);
  const big=SPAN(t,11,13);if(big>0){txt('bigger moves',C.X(28),C.Y(hi)+40,'700 48px CV',RED,'center',P(t,12,0.4)*big)}
  sticky(['Time of day matters'],540,330,560,P(t,13,0.5),-0.02,YEL,48)}
}};
