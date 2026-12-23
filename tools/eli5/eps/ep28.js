// Episode 28 — The whole Rainbow (a team running together)
const CH=["The whole Rainbow.",
 "There are six EMA lines.",
 "Red, orange and yellow are the fast ones:",
 "five, eight and thirteen.",
 "Black, blue and white are the slow ones:",
 "twenty-four, one ten, and two fifty.",
 "When a trend is strong,",
 "they line up in order,",
 "spread out, and point the same way,",
 "like a team running together.",
 "When they bunch up and tangle,",
 "the market is resting or unsure.",
 "A spread-out, sloping Rainbow",
 "is a sign of healthy momentum.",
 "A squeezed Rainbow is a warning,",
 "not an automatic exit.",
 "Next time: the orange line."];
chunks(CH);
const S=rmmSet([[0,103.1],[5,103.6],[9,102.8],[13,103.5],[17,103.0],[22,104.0],[28,105.2],[34,106.3],[38,106.75],[41,106.5],[44,106.7],[46,106.55]],12,{wd:-0.6,wm:-0.2,pa:90,ca:3,vol:0.3});
const P6=[[5,'red 5'],[8,'orange 8'],[13,'yellow 13'],[24,'black 24'],[110,'blue 110'],[250,'white 250']];
const all=[];for(let i=0;i<S.N;i++){all.push(S.D[i].h,S.D[i].l);P6.forEach(([p])=>all.push(S.E[p][i]));all.push(S.PV[i]);if(S.CV[i]!=null)all.push(S.CV[i])}
const C=chart({x0:100,x1:820,y0:430,y1:1110,lo:Math.min(...all)-0.4,hi:Math.max(...all)+0.6,n:S.N,pad:1});
const EP={n:28,draw(t){
 title(t,'The whole','Rainbow',1);
 // legend (1-5)
 const lg=SPAN(t,1,6);if(lg>0){P6.forEach(([p,lab],k)=>{const fast=k<3;const a=lg*P(t,fast?2:4,0.4)*clamp((t-at(fast?2:4)-(k%3)*0.25)/0.3,0,1)+lg*(t<at(2)?0.35:0);const Y=560+k*95;
   x.save();x.globalAlpha=Math.min(1,a);if(p===250){x.strokeStyle='#9A9A9A';x.lineWidth=16;x.beginPath();x.moveTo(200,Y);x.lineTo(560,Y);x.stroke()}x.strokeStyle=RB[p];x.lineWidth=11;x.lineCap='round';x.beginPath();x.moveTo(200,Y);x.lineTo(560,Y);x.stroke();x.restore();
   txt(lab,600,Y+16,'46px PM',p===250?GRAY:RB[p],'left',Math.min(1,a))});
  txt('FAST',920,700,'50px PM',RED,'center',P(t,2,0.4)*lg);txt('SLOW',920,985,'50px PM','#222','center',P(t,4,0.4)*lg)}
 // chart
 const ca=P(t,6,0.5);if(ca>0){C.frame(ca,1,null,0);const n=grow(t,at(6),at(9)-at(6),S.N);for(let i=0;i<n;i++)C.candle(i,S.D[i],ca*0.9,{lw:3});vwapLines(C,S,ca,n);[...P6].reverse().forEach(([p])=>emaLine(C,S.E[p],RB[p],ca,p>=110?6:5,0,n));
  const tr=SPAN(t,7,10);if(tr>0){hbox(C.X(27)-10,C.Y(Math.max(...S.D.slice(27,35).map(d=>d.h)))-20,C.X(35)+10,C.Y(S.E[250][31])+20,GREEN,tr);const ix=33;pill('in order, spread out',C.X(24),C.Y(Math.max(...S.D.slice(27,35).map(d=>d.h)))-60,GREEN,'#fff',tr,26);
   if(P(t,9,0.4)>0){for(let k=0;k<4;k++)arrow(C.X(26+k*2),C.Y(S.E[[5,8,13,24][k]][26+k*2])+18,C.X(29+k*2),C.Y(S.E[[5,8,13,24][k]][29+k*2])+18,P(t,9,0.4)*tr,GREEN,4)}}
  const tg=SPAN(t,10,12);if(tg>0){hbox(C.X(0)-10,C.Y(104.3),C.X(18)+10,C.Y(102.3),GOLD,tg);pill('tangled: resting / unsure',C.X(9),C.Y(102.3)+44,GOLD,'#fff',tg,26)}
  const hm=SPAN(t,12,14);if(hm>0)sticky(['spread + sloping',['= healthy momentum',GREEN]],330,560,440,hm,-0.03,YEL,40);
  const sq=P(t,14,0.5);if(sq>0){hbox(C.X(37)-10,C.Y(Math.max(...S.D.slice(37).map(d=>d.h)))-16,C.X(S.N-1)+12,C.Y(Math.min(...S.E[13].slice(37)))+20,ORANGE,sq);pill('fast lines squeeze',C.X(37),C.Y(Math.max(...S.D.slice(37).map(d=>d.h)))-56,ORANGE,'#fff',sq,26,'right');
   sticky(['A warning,',['not an automatic exit',RED]],330,560,440,P(t,15,0.4),-0.03,YEL,40)}}
}};
