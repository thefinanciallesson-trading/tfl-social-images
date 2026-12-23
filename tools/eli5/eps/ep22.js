// Episode 22 — Taking profit (cash in some tickets, keep some playing)
const CH=["Taking profit.",
 "A trade is only a win",
 "once you actually take the money.",
 "Think of tickets at a fair.",
 "You can cash them all in now,",
 "or cash in some, and keep a few playing.",
 "On a chart, cashing in some is called a partial.",
 "You take some profit off the table,",
 "and let the rest keep running.",
 "Then you can move your stop up",
 "to protect what is left.",
 "Plan where you might take profit",
 "before you ever get in.",
 "Next time: practicing with fake money."];
chunks(CH);
const D=wp([[0,100.4],[3,100],[9,104],[12,103.3],[17,106.4],[20,105.6],[25,108.4],[28,107.2],[30,106.6]],17,0.35,0.25);
const ENT=D[3].c,PART=17,STOPS=[[3,99.2],[13,102.6],[21,105.0]];
const C=chart({x0:100,x1:880,y0:430,y1:1110,lo:98.6,hi:109.6,n:31,pad:1});
const EP={n:22,draw(t){
 title(t,'Taking','profit',1);
 const wn=SPAN(t,1,3);if(wn>0){const g=P(t,2,0.6);x.save();x.globalAlpha=wn;x.fillStyle=g>0.5?GREEN:'#B9B2A3';rr(290,760,500,220,24);x.fill();x.restore();txt(g>0.5?'MONEY IN HAND':'just numbers on a screen',540,890,g>0.5?'56px PM':'700 48px CV','#fff','center',wn)}
 // tickets (3-5)
 const tk=SPAN(t,3,6);if(tk>0){for(let k=0;k<8;k++){const cashed=t>=at(5)+0.4&&k<4;const allc=t>=at(4)&&t<at(5);const X=210+(k%4)*220,Y=720+Math.floor(k/4)*200;const a=tk*clamp((t-at(3)-k*0.1)/0.3,0,1);
   x.save();x.globalAlpha=a;x.translate(X,Y);x.rotate((k%2?1:-1)*0.05);x.fillStyle=(cashed||allc)?GREEN:GOLD;rr(-90,-55,180,110,12);x.fill();x.strokeStyle='#fff';x.setLineDash([8,6]);x.lineWidth=3;rr(-78,-43,156,86,8);x.stroke();x.restore();txt((cashed||allc)?'$':'TICKET',X,Y+14,(cashed||allc)?'60px PM':'34px PM','#fff','center',a)}
  txt(t<at(5)?'cash in all?':'cash in some, keep some playing',540,1150,'700 50px CV',INK,'center',P(t,4,0.4)*tk)}
 // chart (6+)
 const ca=P(t,6,0.6);if(ca>0){C.frame(ca,2,null);const n=t<at(9)?grow(t,at(6),at(8)+1-at(6),PART+4):t<at(11)?PART+3+grow(t,at(9),at(10)+1-at(9),7):Math.min(31,PART+9+grow(t,at(11),2,6));
  for(let i=0;i<Math.min(n,31);i++)C.candle(i,D[i],ca);C.hline(ENT,BLUE,ca*0.8,null,[8,8],3);pill('IN',C.X(3),C.Y(ENT)+44,BLUE,'#fff',ca,26);
  if(n>PART){const pa=P(t,7,0.4)*ca;dot(C.X(PART),C.Y(D[PART].c),GOLD,pa,16);pill('PARTIAL: take some',C.X(PART),C.Y(D[PART].h)-60,GOLD,'#fff',pa,28);
   const rn=P(t,8,0.4)*ca;if(rn>0)txt('the rest keeps running',C.X(24),C.Y(109)+10,'700 46px CV',GREEN,'center',rn)}
  // trailing stop steps
  const ts=P(t,9,0.5)*ca;if(ts>0){const pts=[];STOPS.forEach(([i,v],k)=>{if(k&&ts>k*0.3){pts.push([C.X(i),pts[pts.length-1][1]])}if(ts>k*0.3){pts.push([C.X(i),C.Y(v)]);pts.push([C.X(Math.min(30,(STOPS[k+1]||[31])[0])),C.Y(v)])}});poly(pts,RED,ts,5,[14,8]);pill('STOP moves up',C.X(21),C.Y(105.0)+44,RED,'#fff',ts,26)}
  const pr=SPAN(t,10,11);if(pr>0){x.save();x.globalAlpha=pr*0.15;x.fillStyle=GREEN;x.fillRect(C.X(3),C.Y(105),C.X(30)-C.X(3),C.Y(ENT)-C.Y(105));x.restore();txt('protected',C.X(25),C.Y(101.6),'700 50px CV',GREEN,'center',pr)}
  sticky(['Plan your profit spots',['before you get in',BLUE]],540,300,620,P(t,11,0.5),-0.02,YEL,46)}
}};
