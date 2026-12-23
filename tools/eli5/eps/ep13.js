// Episode 13 — VWAP (the middle of the playground)
const CH=["What is VWAP?",
 "It stands for volume weighted average price.",
 "Fancy name, simple idea:",
 "it is the average price traders paid today,",
 "with busy moments counting more.",
 "Think of the middle of the playground,",
 "where most kids played that day.",
 "On a chart, it is one line.",
 "Price above VWAP?",
 "Buyers have the upper hand today.",
 "Price below VWAP?",
 "Sellers have the upper hand.",
 "Price often comes back to visit it,",
 "like kids drifting back to the middle.",
 "It starts fresh every session.",
 "Next time: moving averages."];
chunks(CH);
const D=wp([[0,103],[6,106.2],[10,104.9],[13,106.4],[17,104.5],[21,102.2],[25,103.7],[29,102.4]],8,0.3,0.25);
const V=D.map((d,i)=>(i<6?1.4:i<15?0.9:0.8)*(0.7+rnd(i+11)*0.6));
const VW=[];{let pv=0,vv=0;D.forEach((d,i)=>{const tp=(d.h+d.l+d.c)/3;pv+=tp*V[i];vv+=V[i];VW.push(pv/vv)})}
const lo=Math.min(...D.map(d=>d.l))-0.6,hi=Math.max(...D.map(d=>d.h))+1.0;
const C=chart({x0:100,x1:880,y0:430,y1:1110,lo,hi,n:30,pad:1});
const T=[[0,'9:30'],[10,'10:20'],[20,'11:10']];
const EP={n:13,draw(t){
 title(t,'What is','VWAP?',2);
 const nm=SPAN(t,1,2);if(nm>0){[['V','olume'],['W','eighted'],['A','verage'],['P','rice']].forEach(([a,b],k)=>{const al=nm*clamp((t-at(1)-k*0.35)/0.3,0,1);txt(a,330,860+k*80,'76px PM',PINK,'right',al);txt(b,334,860+k*80,'64px PM',INK,'left',al)})}
 // balance: busy moments count more (3-4)
 const bl=SPAN(t,3,5);if(bl>0){const yL=920;x.save();x.globalAlpha=bl;x.strokeStyle=INK;x.lineWidth=5;x.beginPath();x.moveTo(160,yL);x.lineTo(920,yL);x.stroke();
  [[100,160],[102,350],[104,540],[106,730],[108,920]].forEach(([v,X])=>{x.beginPath();x.moveTo(X,yL-12);x.lineTo(X,yL+12);x.stroke();txt('$'+v,X,yL+52,'34px PH','#7A7A7A','center',bl)});x.restore();
  const w2=P(t,4,0.6);// big crowd at $104, small at $107
  for(let k=0;k<9;k++){const X=540+((k%3)-1)*44,Y=yL-40-Math.floor(k/3)*44;dot(X,Y,BLUE,bl,18)}for(let k=0;k<2;k++)dot(825+k*44,yL-40,BLUE,bl,18);
  txt('busy: lots of trades',540,yL-200,'700 42px CV',BLUE,'center',bl);txt('quiet',850,yL-110,'700 42px CV',BLUE,'center',bl);
  const avg=lerp(682,588,w2);x.save();x.globalAlpha=bl;x.fillStyle=PINK;x.beginPath();x.moveTo(avg,yL+80);x.lineTo(avg-26,yL+124);x.lineTo(avg+26,yL+124);x.closePath();x.fill();x.restore();txt(w2>0.5?'VWAP leans toward the busy price':'average',avg,yL+180,'700 44px CV',PINK,'center',bl)}
 // playground (5-6)
 const pg=SPAN(t,5,7);if(pg>0){x.save();x.globalAlpha=pg;x.fillStyle='#E8E1CC';rr(140,560,800,560,24);x.fill();x.strokeStyle=INK;x.lineWidth=4;x.stroke();x.restore();
  const kids=P(t,6,0.8);for(let k=0;k<64;k++){const r=rnd(k+3),a=rnd(k+9)*6.28;const rad=k<50?Math.pow(r,1.6)*120:140+r*200;const X=540+Math.cos(a)*rad*1.4,Y=840+Math.sin(a)*rad*0.7;dot(clamp(X,170,910),clamp(Y,590,1090),[RED,BLUE,GREEN,GOLD,PURPLE][k%5],pg*clamp(kids*1.4-k/64*0.4,0,1),12)}
  x.save();x.globalAlpha=pg*kids;x.strokeStyle=PINK;x.lineWidth=6;x.setLineDash([16,10]);x.beginPath();x.moveTo(140,840);x.lineTo(940,840);x.stroke();x.restore();pill('THE MIDDLE',540,520,PINK,'#fff',pg*kids,32)}
 // chart (7+)
 const ca=P(t,7,0.6);if(ca>0){const n=t<at(8)?grow(t,at(7),1.0,6):t<at(10)?5+grow(t,at(8),at(9)+1-at(8),10):t<at(12)?14+grow(t,at(10),at(11)+1-at(10),9):22+grow(t,at(12),at(13)+1-at(12),8);
  C.frame(ca,2,T);for(let i=0;i<Math.min(n,30);i++)C.candle(i,D[i],ca);
  poly(VW.slice(0,Math.min(n,30)).map((v,i)=>[C.X(i),C.Y(v)]),PINK,ca,6);const lv=VW[Math.min(n,30)-1];pill('VWAP',C.X(Math.min(n,30)-1)+30,C.Y(lv)+(t>=at(10)?-44:44),PINK,'#fff',ca,28,'left');
  const ab=SPAN(t,8,10);if(ab>0){x.save();x.globalAlpha=ab*0.14;x.fillStyle=GREEN;x.beginPath();x.moveTo(C.X(0),C.y0);for(let i=0;i<=15;i++)x.lineTo(C.X(i),C.Y(VW[i]));x.lineTo(C.X(15),C.y0);x.closePath();x.fill();x.restore();pill('ABOVE: buyers have the upper hand',C.x0+10,C.y0+30,GREEN,'#fff',P(t,9,0.4)*ab,28,'left')}
  const be=SPAN(t,10,12);if(be>0){x.save();x.globalAlpha=be*0.14;x.fillStyle=RED;x.beginPath();x.moveTo(C.X(16),C.y1);for(let i=16;i<30;i++)x.lineTo(C.X(i),C.Y(VW[i]));x.lineTo(C.X(29),C.y1);x.closePath();x.fill();x.restore();pill('BELOW: sellers have the upper hand',C.x0+10,C.y1-30,RED,'#fff',P(t,11,0.4)*be,28,'left')}
  const vs=SPAN(t,12,14);if(vs>0){[10,17,25].forEach(i=>{if(n>i){hbox(C.X(i)-24,C.Y(Math.max(D[i].h,VW[i]))-14,C.X(i)+24,C.Y(Math.min(D[i].l,VW[i]))+14,PINK,vs)}});txt('back to visit',C.X(17),C.Y(hi)+30,'700 48px CV',PINK,'center',vs)}
  const fr=P(t,14,0.5);if(fr>0)sticky(['Starts fresh',['every session',PINK]],540,330,520,fr,-0.02,YEL,46)}
}};
