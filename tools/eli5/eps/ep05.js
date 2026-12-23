// Episode 5 — Timeframes (zooming in and out on a map)
const CH=["What is a timeframe?",
 "It is how much time each candle covers.",
 "Think of a map.",
 "Zoom out, and you see the whole country.",
 "That is a one-hour chart.",
 "Zoom in, and you see the city.",
 "Each hour splits into four candles.",
 "That is a fifteen-minute chart.",
 "Zoom in all the way, and you see the streets.",
 "One candle for every minute.",
 "Same price, same story,",
 "just more or less detail.",
 "Big timeframes show the big picture.",
 "Small ones show every little wiggle.",
 "Next time: trends."];
chunks(CH);
// 240 one-minute candles
const M=[];{let p=100;for(let i=0;i<240;i++){const drift=i<60?0.03:i<120?-0.02:i<180?0.035:0.025;const o=p,cl=o+drift+(rnd(i*3+1)-.5)*0.28;M.push({o,c:cl,h:Math.max(o,cl)+rnd(i+500)*0.1,l:Math.min(o,cl)-rnd(i+900)*0.1});p=cl}}
const agg=k=>{const R=[];for(let i=0;i<M.length;i+=k){const s=M.slice(i,i+k);R.push({o:s[0].o,c:s[s.length-1].c,h:Math.max(...s.map(d=>d.h)),l:Math.min(...s.map(d=>d.l))})}return R};
const H1=agg(60),M15=agg(15),LAST=M.slice(180);
const lo=Math.min(...M.map(d=>d.l))-0.3,hi=Math.max(...M.map(d=>d.h))+0.6;
const CH1=chart({x0:100,x1:880,y0:430,y1:1110,lo,hi,n:4,pad:0.6});
const C15=chart({x0:100,x1:880,y0:430,y1:1110,lo,hi,n:16,pad:0.6});
const lo1=Math.min(...LAST.map(d=>d.l))-0.15,hi1=Math.max(...LAST.map(d=>d.h))+0.3;
const C1=chart({x0:100,x1:880,y0:430,y1:1110,lo:lo1,hi:hi1,n:60,pad:1});
const TH=[[0,'9:30'],[1,'10:30'],[2,'11:30'],[3,'12:30']];
const step=Math.max(0.5,Math.round((hi-lo)/6*2)/2);
const EP={n:5,draw(t){
 const ph=t<at(3)?0:t<at(5)?1:t<at(8)?2:t<at(10)?3:4;
 hud([['TIMEFRAME',[null,'1 hour','15 min','1 min','all three'][ph],BLUE],['EACH CANDLE',[null,'60 minutes','15 minutes','1 minute','—'][ph]],['MAP',[null,'country','city','streets','same map'][ph],GREEN]]);
 title(t,'What is a','timeframe?',3);
 // map + magnifier (chunks 1-2)
 const mp=SPAN(t,1,3);if(mp>0){x.save();x.globalAlpha=mp;x.translate(540,920);x.rotate(-0.03);x.fillStyle='#E9E1C8';rr(-260,-160,520,320,14);x.fill();x.strokeStyle=INK;x.lineWidth=4;x.stroke();
  x.strokeStyle=BLUE;x.lineWidth=6;x.beginPath();x.moveTo(-230,60);x.bezierCurveTo(-120,-60,0,120,230,-40);x.stroke();x.strokeStyle='#9A9284';x.lineWidth=3;[[-200,-120,-60,120],[20,-140,80,130],[-260,-20,260,-10]].forEach(([a,b,c2,d])=>{x.beginPath();x.moveTo(a,b);x.lineTo(c2,d);x.stroke()});
  const mg=P(t,2,0.6);x.globalAlpha=mp*mg;x.strokeStyle=INK;x.lineWidth=12;x.beginPath();x.arc(60,-10,80,0,7);x.stroke();x.beginPath();x.moveTo(118,48);x.lineTo(190,120);x.stroke();x.restore();
  txt('each candle = some amount of time',540,1150,'700 50px CV',INK,'center',SPAN(t,1,2))}
 // 1 hour
 const a1=SPAN(t,3,5,0.5);if(a1>0){CH1.frame(a1,step,TH);H1.forEach((d,i)=>CH1.candle(i,d,a1*clamp((t-at(3)-i*0.25)/0.3,0,1)));pill('ZOOMED OUT',490,380,INK,'#fff',a1,30);
  bracket(CH1.X(3)-CH1.cw*0.4,CH1.X(3)+CH1.cw*0.4,CH1.Y(H1[3].h)-24,BLUE,'1 hour',P(t,4,0.5)*a1)}
 // 15 min: ghost hours behind
 const a2=SPAN(t,5,8,0.5);if(a2>0){C15.frame(a2,step,[[0,'9:30'],[4,'10:30'],[8,'11:30'],[12,'12:30']]);
  const split=P(t,6,1.0);H1.forEach((d,i)=>{const cx=C15.X(i*4+1.5);C15.candle(0,d,a2*(0.25+0.75*(1-split)),{cx,w:C15.cw*3.6,col:d.c>=d.o?'#9CCFB0':'#E3A29C'})});
  M15.forEach((d,i)=>C15.candle(i,d,a2*clamp((t-at(5)-0.3-i*0.06)/0.3,0,1)));pill('ZOOMED IN',490,380,INK,'#fff',a2,30);
  bracket(C15.X(12)-C15.cw*0.4,C15.X(15)+C15.cw*0.4,C15.Y(Math.max(...M15.slice(12).map(d=>d.h)))-24,BLUE,'4 candles = 1 hour',P(t,6,0.5)*a2)}
 // 1 min (last hour only)
 const a3=SPAN(t,8,10,0.5);if(a3>0){C1.frame(a3,0.5,[[0,'12:30'],[15,'12:45'],[30,'1:00'],[45,'1:15']],a3);
  M15.slice(12).forEach((d,i)=>C1.candle(0,d,a3*0.35,{cx:C1.X(i*15+7),w:C1.cw*14,col:d.c>=d.o?'#9CCFB0':'#E3A29C'}));
  LAST.forEach((d,i)=>C1.candle(i,d,a3*clamp((t-at(8)-0.3-i*0.03)/0.3,0,1),{lw:2}));pill('ZOOMED ALL THE WAY IN',490,380,INK,'#fff',a3,30);
  pill('just the last hour',C1.X(30),C1.y1-40,PAPER,BLUE,P(t,9,0.5)*a3,30)}
 // all three side by side, same price scale
 const a4=P(t,10,0.6);if(a4>0){const PW=[[100,330],[370,600],[640,870]];const L=[['1 HOUR',[H1[3]],1],['15 MIN',M15.slice(12),4],['1 MIN',LAST,60]];
  L.forEach(([lab,D,n],k)=>{const cc=chart({x0:PW[k][0],x1:PW[k][1],y0:520,y1:1050,lo:lo1,hi:hi1,n,pad:n===1?2:1});x.save();x.globalAlpha=a4*clamp((t-at(10)-k*0.3)/0.4,0,1);x.strokeStyle='#B9B2A3';x.lineWidth=3;rr(PW[k][0]-14,500,PW[k][1]-PW[k][0]+28,580,14);x.stroke();x.restore();
   D.forEach((d,i)=>cc.candle(i,d,a4*clamp((t-at(10)-k*0.3)/0.4,0,1),{lw:n>10?2:4,w:n===1?110:undefined}));txt(lab,(PW[k][0]+PW[k][1])/2,470,'44px PM',BLUE,'center',a4*clamp((t-at(10)-k*0.3)/0.4,0,1))});
  const sameA=P(t,11,0.5);if(sameA>0){const y0=C1.Y?0:0;[[LAST[0].o,'start'],[LAST[59].c,'end']].forEach(([v,lab])=>{const yy=520+(1050-520)*(hi1-v)/(hi1-lo1);x.save();x.globalAlpha=sameA;x.setLineDash([10,8]);x.strokeStyle=RED;x.lineWidth=3;x.beginPath();x.moveTo(86,yy);x.lineTo(884,yy);x.stroke();x.restore();txt(lab,890,yy+12,'700 38px CV',RED,'left',sameA)})}
  pill('BIG PICTURE',215,1140,GREEN,'#fff',SPAN(t,12,13),30);pill('EVERY WIGGLE',755,1140,GOLD,'#fff',P(t,13,0.4),30)}
}};
