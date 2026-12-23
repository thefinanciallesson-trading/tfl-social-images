// Episode 12 — Volume (how loud the crowd is)
const CH=["What is volume?",
 "It is how much got traded.",
 "Think of how loud a crowd is.",
 "A quiet crowd: small bars.",
 "A loud crowd: tall bars.",
 "Volume sits under the chart as bars.",
 "When price moves with a loud crowd,",
 "lots of people are behind the move.",
 "When price moves with a quiet crowd,",
 "fewer people are behind it.",
 "Big volume often shows up at big moments,",
 "like the open, a breakout, or news.",
 "Volume does not tell you which way.",
 "It tells you how much interest there is.",
 "Next time: VWAP."];
chunks(CH);
const N=30;const D=[];const V=[];{let p=100;for(let i=0;i<N;i++){let dr,v;if(i<4){dr=0.1;v=0.35}else if(i<10){dr=0.5;v=1.0}else if(i<20){dr=0.08;v=0.25}else if(i===20){dr=1.3;v=1.0}else{dr=0.22;v=0.65}
 const o=p,cl=o+dr+(rnd(i+4)-.5)*0.5;D.push({o,c:cl,h:Math.max(o,cl)+0.1+rnd(i+33)*0.3,l:Math.min(o,cl)-0.1-rnd(i+66)*0.3});V.push(v*(0.75+rnd(i+90)*0.5));p=cl}}
const lo=Math.min(...D.map(d=>d.l))-0.5,hi=Math.max(...D.map(d=>d.h))+0.8;
const C=chart({x0:100,x1:880,y0:430,y1:900,lo,hi,n:N,pad:1});
const VY0=950,VY1=1110;const vmax=Math.max(...V);
function vbar(i,a,hl){const h=(VY1-VY0)*V[i]/vmax;x.save();x.globalAlpha=a*(hl==null?0.75:hl);x.fillStyle=D[i].c>=D[i].o?'#7FBF98':'#E09A93';x.fillRect(C.X(i)-C.cw*0.33,VY1-h,C.cw*0.66,h);x.restore()}
const EP={n:12,draw(t){
 title(t,'What is','volume?',2);
 const sh=SPAN(t,1,2);if(sh>0){[[300,'traded'],[540,'traded'],[780,'traded']].forEach(([cx],k)=>{const a=sh*clamp((t-at(1)-k*0.25)/0.3,0,1);x.save();x.globalAlpha=a;x.fillStyle=k%2?GREEN:BLUE;rr(cx-70,860,140,100,14);x.fill();x.restore();txt('$',cx,935,'64px PM','#fff','center',a)});txt('every buy and sell counts',540,1080,'700 50px CV',INK,'center',sh)}
 // crowd meter (2-4)
 const cm=SPAN(t,2,5);if(cm>0){const loud=t<at(4)?0.2:0.2+0.8*P(t,4,0.6);x.save();x.globalAlpha=cm;x.translate(300,850);x.fillStyle=INK;rr(-60,-50,60,100,8);x.fill();x.beginPath();x.moveTo(0,-50);x.lineTo(70,-110);x.lineTo(70,110);x.lineTo(0,50);x.closePath();x.fill();
  x.strokeStyle=INK;x.lineWidth=8;x.lineCap='round';const waves=Math.round(1+loud*3);for(let k=0;k<waves;k++){x.beginPath();x.arc(80,0,50+k*45,-0.7,0.7);x.stroke()}x.restore();
  for(let k=0;k<6;k++){const h=40+loud*260*(0.6+0.4*Math.sin(k*1.7+t*4)**2);x.save();x.globalAlpha=cm;x.fillStyle=loud>0.5?RED:'#9CCFB0';x.fillRect(560+k*65,1050-h,46,h);x.restore()}
  txt(loud>0.5?'LOUD':'quiet',710,720,'60px PM',loud>0.5?RED:GREEN,'center',cm)}
 // chart + volume
 const ca=P(t,5,0.6);if(ca>0){C.frame(ca,2,null);const n=grow(t,at(5),2.4,N);
  const hlA=t>=at(6)&&t<at(8),hlB=t>=at(8)&&t<at(10),hlC=t>=at(10)&&t<at(12);
  const focus=i=>hlA?(i>=4&&i<10):hlB?(i>=10&&i<20):hlC?(i===20):true;
  for(let i=0;i<n;i++){C.candle(i,D[i],ca*(focus(i)?1:0.3));vbar(i,ca,focus(i)?0.85:0.25)}
  x.save();x.globalAlpha=ca;x.strokeStyle='#9A9A9A';x.lineWidth=3;x.beginPath();x.moveTo(C.x0,VY1+4);x.lineTo(C.x1+14,VY1+4);x.stroke();x.restore();pill('VOLUME',C.x1+14,VY0+10,PAPER,GRAY,SPAN(t,5,6),26,'left');txt('VOL',C.x1+30,VY1-10,'28px PH',GRAY,'left',ca);
  const la=SPAN(t,6,8);if(la>0){bracket(C.X(4)-10,C.X(9)+10,C.Y(D[9].h)-24,GREEN,'loud + moving',la)}
  const qa=SPAN(t,8,10);if(qa>0){bracket(C.X(10)-10,C.X(19)+10,C.Y(Math.max(...D.slice(10,20).map(d=>d.h)))-24,GOLD,'quiet drift',qa)}
  const ba=SPAN(t,10,12);if(ba>0){pill('BIG MOMENT',C.X(20),C.Y(D[20].h)-90,RED,'#fff',ba,30);arrow(C.X(20),VY0-40,C.X(20),VY1-(VY1-VY0)*V[20]/vmax-8,ba,RED,5)}
  const nd=P(t,12,0.5);if(nd>0){sticky(['Volume = how much interest,',['not which way',RED]],540,330,700,nd,-0.02,YEL,44)}}
}};
