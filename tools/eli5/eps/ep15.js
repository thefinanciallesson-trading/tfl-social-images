// Episode 15 — Momentum (a ball rolling downhill)
const CH=["What is momentum?",
 "Think of a ball rolling down a hill.",
 "At first, it starts slow,",
 "then it picks up speed.",
 "Then the hill flattens out,",
 "and it slows down.",
 "Price does the same thing.",
 "Big candles in one direction,",
 "one after another, mean strong momentum.",
 "Smaller candles and more wicks",
 "mean the push is fading.",
 "Fading does not mean it turns around.",
 "It just means the push is getting tired.",
 "Next time: pullback or reversal?"];
chunks(CH);
// hill: y(x) — steep in the middle, flat at the end
const HX0=140,HX1=940;const hill=u=>{return 560+460*(1/(1+Math.exp(-(u-0.35)*9)))};
const ballU=t=>{if(t<at(2))return 0.02;const s=clamp((t-at(2))/(at(6)-at(2)),0,1);return 0.02+0.96*(1-Math.pow(1-s,1.6))};
const N=30;const D=[];{let p=100;for(let i=0;i<N;i++){let b,w;if(i<4){b=0.15;w=0.2}else if(i<13){b=1.0+rnd(i)*0.4;w=0.12}else if(i<20){b=0.45-0.04*(i-13);w=0.45}else{b=0.08*(rnd(i+3)-.4);w=0.6}
 const o=p,cl=o+b*(i>=20&&rnd(i+7)>0.55?-1:1);D.push({o,c:cl,h:Math.max(o,cl)+0.08+rnd(i+20)*w,l:Math.min(o,cl)-0.08-rnd(i+40)*w});p=cl}}
const lo=Math.min(...D.map(d=>d.l))-0.6,hi=Math.max(...D.map(d=>d.h))+1.2;
const C=chart({x0:100,x1:880,y0:430,y1:1110,lo,hi,n:N,pad:1});
const EP={n:15,draw(t){
 title(t,'What is','momentum?',1);
 const hl=SPAN(t,1,6);if(hl>0){x.save();x.globalAlpha=hl;x.fillStyle='#D9E8C9';x.beginPath();x.moveTo(HX0,1120);for(let k=0;k<=60;k++){const u=k/60;x.lineTo(lerp(HX0,HX1,u),hill(u))}x.lineTo(HX1,1120);x.closePath();x.fill();x.strokeStyle=GREEN;x.lineWidth=6;x.beginPath();for(let k=0;k<=60;k++){const u=k/60;k?x.lineTo(lerp(HX0,HX1,u),hill(u)):x.moveTo(lerp(HX0,HX1,u),hill(u))}x.stroke();x.restore();
  const u=ballU(t);const bx=lerp(HX0,HX1,u),by=hill(u)-34;const sp=Math.abs(hill(u+0.01)-hill(u))/4.6;
  for(let k=1;k<=4;k++){x.save();x.globalAlpha=hl*SPAN(t,3,5,0.3)*clamp(sp,0,1)*(0.3-k*0.06);x.fillStyle=RED;x.beginPath();x.arc(bx-k*26*sp*2,hill(u-k*0.012*sp*2)-34,32,0,7);x.fill();x.restore()}
  x.save();x.globalAlpha=hl;x.fillStyle=RED;x.beginPath();x.arc(bx,by,32,0,7);x.fill();x.restore();
  txt('slow',HX0+60,500,'700 50px CV',GOLD,'left',SPAN(t,2,3));txt('FAST!',480,700,'64px PM',RED,'left',SPAN(t,3,4));txt('slowing down',700,960,'700 50px CV',GOLD,'center',SPAN(t,5,6));
  // speedometer
  x.save();x.globalAlpha=hl;x.translate(820,620);x.strokeStyle=INK;x.lineWidth=6;x.beginPath();x.arc(0,0,90,Math.PI,0);x.stroke();const ang=Math.PI+Math.PI*clamp(sp,0,1);x.strokeStyle=RED;x.lineWidth=7;x.beginPath();x.moveTo(0,0);x.lineTo(80*Math.cos(ang),80*Math.sin(ang));x.stroke();x.restore();txt('speed',820,660,'32px PH',GRAY,'center',hl)}
 const ca=P(t,6,0.6);if(ca>0){C.frame(ca,2,null);const n=grow(t,at(6),at(10)+0.8-at(6),N);for(let i=0;i<n;i++)C.candle(i,D[i],ca);
  const st=SPAN(t,7,9);if(st>0){hbox(C.X(4)-C.cw*0.6,C.Y(Math.max(...D.slice(4,13).map(d=>d.h)))-16,C.X(12)+C.cw*0.6,C.Y(Math.min(...D.slice(4,13).map(d=>d.l)))+16,GREEN,st);pill('STRONG: big candles, same way',C.X(8),C.Y(D[4].l)+70,GREEN,'#fff',P(t,8,0.4)*st,26)}
  const fd=SPAN(t,9,11);if(fd>0&&n>14){hbox(C.X(13)-C.cw*0.6,C.Y(Math.max(...D.slice(13,N).map(d=>d.h)))-16,C.X(N-1)+C.cw*0.6,C.Y(Math.min(...D.slice(13,N).map(d=>d.l)))+16,GOLD,fd);pill('FADING: smaller, more wicks',C.X(21),C.Y(Math.min(...D.slice(13,N).map(d=>d.l)))+80,GOLD,'#fff',P(t,10,0.4)*fd,26)}
  const tir=P(t,11,0.5);if(tir>0)sticky(['Fading ≠ turning around',['the push is just tired',GOLD]],540,330,640,tir,-0.02,YEL,44)}
}};
