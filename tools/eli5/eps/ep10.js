// Episode 10 — Breakouts and fakeouts
const CH=["Breakouts and fakeouts.",
 "Price has been stuck under a ceiling.",
 "Then it pushes through.",
 "That is a breakout.",
 "Like a ball smashing through the ceiling.",
 "But sometimes it only pokes through,",
 "then falls right back inside.",
 "That is a fakeout.",
 "How can you tell the difference?",
 "Watch where the candle closes,",
 "not just where it pokes.",
 "A real breakout often holds above the old ceiling,",
 "and the ceiling becomes a floor.",
 "A fakeout slips back under.",
 "Waiting for the close",
 "can help you avoid getting tricked.",
 "Next time: trading sessions."];
chunks(CH);
const CEIL=106;
const BASE=[[0,103],[3,105.8],[5,104],[8,105.8],[10,104.2],[12,105.5]];
const A=wp(BASE.concat([[13,107.1],[15,107.6],[17,106.3],[20,108.6]]),3,0.25,0.2);A[13]={o:105.5,c:107.1,h:107.3,l:105.3};A[17].l=CEIL+0.05;
const B=wp(BASE.concat([[13,105.6],[15,104.4],[17,103.6],[20,102.8]]),3,0.25,0.2);B[13]={o:105.5,c:105.6,h:107.2,l:105.2};
[3,8].forEach(i=>{A[i].h=CEIL-0.05;B[i].h=CEIL-0.05});
const C=chart({x0:100,x1:880,y0:430,y1:1110,lo:101.5,hi:109.3,n:21,pad:1});
const T=[[0,'9:30'],[10,'10:20'],[20,'11:10']];
function scenario(D,a,n){C.frame(a,1,T);for(let i=0;i<n;i++)C.candle(i,D[i],a);C.hline(CEIL,RED,a,null,[16,8],5);pill('CEILING',C.x0+10,C.Y(CEIL)-40,RED,'#fff',a,28,'left')}
const EP={n:10,draw(t){
 title(t,'Breakouts and','fakeouts',1);
 const sa=SPAN(t,1,5);if(sa>0){const n=t<at(2)?grow(t,at(1),at(2)-at(1),13):13+grow(t,at(2),at(4)-at(2),8)-1;scenario(A,sa,Math.min(21,n));
  if(n>13)pill('BREAKOUT',C.X(12),C.Y(108.9),GREEN,'#fff',P(t,3,0.4)*sa,32);
  const bb=P(t,4,0.4)*sa;if(bb>0){for(let k=0;k<6;k++){const ang=-Math.PI/2+(k-2.5)*0.35;x.save();x.globalAlpha=bb;x.strokeStyle=GOLD;x.lineWidth=5;x.beginPath();x.moveTo(C.X(13)+Math.cos(ang)*40,C.Y(CEIL)+Math.sin(ang)*40);x.lineTo(C.X(13)+Math.cos(ang)*90,C.Y(CEIL)+Math.sin(ang)*90);x.stroke();x.restore()}}}
 const sb=SPAN(t,5,8);if(sb>0){const n=t<at(5)+0.6?13:13+grow(t,at(5)+0.6,at(7)-at(5)-0.6,8)-1;scenario(B,sb,Math.min(21,n));
  if(n>13){pill('pokes through...',C.X(13),C.Y(B[13].h)-50,GOLD,'#fff',sb,30);txt('...falls back inside',C.X(17),C.Y(103.0)+70,'700 46px CV',RED,'center',P(t,6,0.4)*sb)}
  pill('FAKEOUT',C.X(18),C.Y(108.4),RED,'#fff',P(t,7,0.4)*sb,36)}
 // compare the two key candles
 const cp=SPAN(t,8,11);if(cp>0){const CC=chart({x0:100,x1:880,y0:520,y1:1080,lo:104.5,hi:108,n:2});x.save();x.globalAlpha=cp;x.strokeStyle=RED;x.lineWidth=5;x.setLineDash([16,8]);x.beginPath();x.moveTo(140,CC.Y(CEIL));x.lineTo(940,CC.Y(CEIL));x.stroke();x.restore();
  CC.candle(0,A[13],cp,{cx:330,w:150,lw:7});CC.candle(0,B[13],cp,{cx:750,w:150,lw:7});txt('BREAKOUT',330,470,'54px PM',GREEN,'center',cp);txt('FAKEOUT',750,470,'54px PM',RED,'center',cp);
  const cl=P(t,9,0.5)*cp;if(cl>0){hbox(240,CC.Y(A[13].c)-14,420,CC.Y(A[13].c)+14,GREEN,cl);hbox(660,CC.Y(B[13].c)-14,840,CC.Y(B[13].c)+14,RED,cl);txt('closed ABOVE',330,CC.y1+20,'700 50px CV',GREEN,'center',cl);txt('closed back UNDER',750,CC.y1+20,'700 50px CV',RED,'center',cl)}
  const pk=P(t,10,0.5)*cp;if(pk>0){pill('only poked',750+90,CC.Y(B[13].h)+10,PAPER,GOLD,pk,28,'left')}}
 // after: holds vs slips
 const af=P(t,11,0.5);if(af>0){const PW=[[100,470],[560,930]];[[A,'BREAKOUT',GREEN,11],[B,'FAKEOUT',RED,13]].forEach(([D,lab,col,ci],k)=>{const a=af*clamp((t-at(ci))/0.5,0,1);if(a<=0)return;const cc=chart({x0:PW[k][0],x1:PW[k][1],y0:520,y1:1080,lo:101.5,hi:109.3,n:21,pad:0.5});
   x.save();x.globalAlpha=a;x.strokeStyle='#B9B2A3';x.lineWidth=3;rr(PW[k][0]-14,500,PW[k][1]-PW[k][0]+28,600,14);x.stroke();x.restore();D.forEach((d,i)=>cc.candle(i,d,a,{lw:3}));
   const turned=k===0&&t>=at(12);x.save();x.globalAlpha=a;x.strokeStyle=turned?GREEN:RED;x.lineWidth=4;x.setLineDash([12,8]);x.beginPath();x.moveTo(PW[k][0],cc.Y(CEIL));x.lineTo(PW[k][1],cc.Y(CEIL));x.stroke();x.restore();
   txt(lab,(PW[k][0]+PW[k][1])/2,470,'50px PM',col,'center',a);
   if(k===0){txt('holds above',(PW[0][0]+PW[0][1])/2,1150,'700 48px CV',GREEN,'center',a);pill('ceiling → floor',PW[0][0]+6,cc.Y(CEIL)-58,GREEN,'#fff',P(t,12,0.5)*a,22,'left')}
   else txt('slips back under',(PW[1][0]+PW[1][1])/2,1150,'700 48px CV',RED,'center',a)});
  sticky(['Wait for the close'],540,330,560,P(t,14,0.5),-0.02,YEL,52)}
}};
