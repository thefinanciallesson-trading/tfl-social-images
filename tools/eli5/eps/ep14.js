// Episode 14 — Moving averages (a smoothed-out path of price)
const CH=["What is a moving average?",
 "Price is bumpy.",
 "A moving average smooths out the bumps.",
 "Take the last five closing prices,",
 "and find their average.",
 "Then slide forward one candle,",
 "and do it again.",
 "Connect the dots, and you get a smooth line.",
 "A fast one uses only a few candles.",
 "It reacts quickly.",
 "A slow one uses more candles.",
 "It moves calmly.",
 "An EMA is a kind that cares more",
 "about the newest prices.",
 "Price above a rising average?",
 "The path is pointing up.",
 "Next time: momentum."];
chunks(CH);
const N=36;const D=wp([[0,104],[5,105.2],[9,102.6],[13,103.4],[16,102.4],[22,105.5],[25,104.8],[31,107.6],[35,108.4]],12,0.9,0.3);
const SMA=D.map((d,i)=>i<4?null:D.slice(i-4,i+1).reduce((a,b)=>a+b.c,0)/5);
const ema=(n)=>{const k=2/(n+1);let e=D[0].c;return D.map(d=>e=d.c*k+e*(1-k))};const E5=ema(5),E24=ema(24);
const lo=Math.min(...D.map(d=>d.l))-0.6,hi=Math.max(...D.map(d=>d.h))+1.0;
const C=chart({x0:100,x1:880,y0:430,y1:1110,lo,hi,n:N,pad:1});
const T=[[0,'9:30'],[12,'10:30'],[24,'11:30']];
const EP={n:14,draw(t){
 title(t,'What is a','moving average?',1);
 const ca=P(t,1,0.6);if(ca>0){C.frame(ca,2,T);for(let i=0;i<N;i++)C.candle(i,D[i],ca*(t>=at(3)&&t<at(7)?0.55:1));
  const bump=SPAN(t,1,3);poly(D.map((d,i)=>[C.X(i),C.Y(d.c)]),GRAY,bump*0.8,3);txt('bumpy',C.X(10),C.Y(hi)+40,'700 52px CV',GRAY,'center',SPAN(t,1,2));
  const sm=SPAN(t,2,3);poly(E24.map((v,i)=>[C.X(i),C.Y(v)]),BLUE,sm,7);txt('smooth',C.X(27),C.Y(hi)+40,'700 52px CV',BLUE,'center',sm);
  // sliding window (3-6)
  const sw=SPAN(t,3,7);if(sw>0){const pos=t<at(5)?8:8+Math.floor(clamp((t-at(5))/(at(7)-at(5)),0,1)*6);for(let j=8;j<=pos;j++){const yy=C.Y(SMA[j]);dot(C.X(j),yy,RED,sw*(j===pos?1:0.8),9)}
   hbox(C.X(pos-4)-C.cw*0.5,C.y0,C.X(pos)+C.cw*0.5,C.y1,RED,sw,0.08);for(let j=pos-4;j<=pos;j++)dot(C.X(j),C.Y(D[j].c),INK,sw*P(t,3,0.4),7);
   pill('last 5 closes',(C.X(pos-4)+C.X(pos))/2,C.y0-30,RED,'#fff',sw,28);const aa=P(t,4,0.4)*sw;if(aa>0)pill('average',C.X(pos)+40,C.Y(SMA[pos]),PAPER,RED,aa,26,'left')}
  // connect the dots
  const cd=P(t,7,0.8);if(cd>0){const k=Math.floor(4+cd*(N-5));poly(SMA.slice(4,k+1).map((v,i)=>[C.X(i+4),C.Y(v)]),RED,cd*(1-P(t,8,0.4)),5)}
  // fast vs slow
  const fa=P(t,8,0.6);if(fa>0){poly(E5.map((v,i)=>[C.X(i),C.Y(v)]),RED,fa,5);{const pa=SPAN(t,8,10);pill('FAST (5 candles)',C.X(4),C.Y(hi-0.6),RED,'#fff',pa,26);arrow(C.X(4),C.Y(hi-0.6)+26,C.X(4),C.Y(E5[4])-14,pa,RED,4)}}
  const qa=SPAN(t,9,10);if(qa>0)[11,16].forEach(i=>hbox(C.X(i)-20,C.Y(E5[i])-30,C.X(i)+20,C.Y(E5[i])+30,RED,qa));
  const sl=P(t,10,0.6);if(sl>0){poly(E24.map((v,i)=>[C.X(i),C.Y(v)]),INK,sl,7);{const pa=SPAN(t,10,12);pill('SLOW (24 candles)',C.X(14),C.Y(hi-0.6),INK,'#fff',pa,26);arrow(C.X(14),C.Y(hi-0.6)+26,C.X(14),C.Y(E24[14])-14,pa,INK,4)}}
  const em=P(t,12,0.5);if(em>0)sticky(['EMA:',['newest prices count more',BLUE]],540,330,620,em*(1-P(t,14,0.4)),-0.02,YEL,46);
  const up=P(t,14,0.5);if(up>0){hbox(C.X(25)-C.cw*0.6,C.Y(hi-0.2),C.X(35)+C.cw*0.6,C.Y(E24[25])+30,GREEN,up);arrow(C.X(26),C.Y(E24[26])+110,C.X(34),C.Y(E24[34])+70,P(t,15,0.5),GREEN,7);txt('pointing up',C.X(29),C.Y(E24[29])+170,'700 50px CV',GREEN,'center',P(t,15,0.5))}}
}};
