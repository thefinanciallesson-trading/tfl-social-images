// Episode 18 — MACD (is the car speeding up or slowing down?)
const CH=["What is MACD?",
 "It compares a fast average to a slow average.",
 "Think of a car's speed.",
 "When the gap between them grows,",
 "the car is speeding up.",
 "When the gap shrinks,",
 "the car is slowing down.",
 "Above zero, the fast one is ahead:",
 "the push is upward.",
 "Below zero, the push is downward.",
 "When the two lines cross,",
 "the car may be changing gears.",
 "Like RSI, it is a clue, not a rule.",
 "Next time: stop losses."];
chunks(CH);
const ALL=wp([[0,103],[30,103.3],[44,108.5],[52,109.6],[58,109.2],[70,104.2],[79,103.6]],31,0.35,0.2);
const ema=(arr,n)=>{const k=2/(n+1);let e=arr[0];return arr.map(v=>e=v*k+e*(1-k))};
const cl=ALL.map(d=>d.c);const E12=ema(cl,12),E26=ema(cl,26);const M=E12.map((v,i)=>v-E26[i]);const S=ema(M,9);const H=M.map((v,i)=>v-S[i]);
const OFF=28;const D=ALL.slice(OFF),MM=M.slice(OFF),SS=S.slice(OFF),HH=H.slice(OFF);const N=D.length;
const lo=Math.min(...D.map(d=>d.l))-0.4,hi=Math.max(...D.map(d=>d.h))+0.8;
const C=chart({x0:100,x1:880,y0:400,y1:790,lo,hi,n:N,pad:1});
const MY0=850,MY1=1110;const mx=Math.max(...MM.map(Math.abs),...SS.map(Math.abs))*1.15;const my=v=>(MY0+MY1)/2-(MY1-MY0)/2*v/mx;
const iMax=MM.indexOf(Math.max(...MM)),iCross=(()=>{for(let i=iMax;i<N;i++)if(MM[i]<SS[i])return i;return N-1})(),iNeg=(()=>{for(let i=iMax;i<N;i++)if(MM[i]<0)return i;return N-1})();
const EP={n:18,draw(t){
 title(t,'What is','MACD?',1);
 // fast vs slow + car (1-2)
 const fs=SPAN(t,1,3);if(fs>0){x.save();x.globalAlpha=fs;x.strokeStyle=RED;x.lineWidth=7;x.beginPath();x.moveTo(160,900);x.bezierCurveTo(400,860,600,700,920,640);x.stroke();x.strokeStyle=INK;x.beginPath();x.moveTo(160,920);x.bezierCurveTo(450,910,650,820,920,780);x.stroke();x.restore();
  txt('fast',930,640,'700 46px CV',RED,'left',fs);txt('slow',930,790,'700 46px CV',INK,'left',fs);arrow(840,668,840,770,P(t,1,0.6)*fs,BLUE,5);arrow(840,770,840,668,P(t,1,0.6)*fs,BLUE,5);txt('the gap',820,725,'700 44px CV',BLUE,'right',fs)}
 const car=SPAN(t,2,3);if(car>0){x.save();x.globalAlpha=car;x.translate(250+clamp(t-at(2),0,3)*110,1080);x.fillStyle=BLUE;rr(-110,-60,220,60,18);x.fill();rr(-60,-100,120,50,14);x.fill();x.fillStyle=INK;x.beginPath();x.arc(-60,2,26,0,7);x.arc(60,2,26,0,7);x.fill();x.restore()}
 const ca=P(t,3,0.6);if(ca>0){C.frame(ca,2,null);const n=t<at(5)?grow(t,at(3),at(4)+1-at(3),iMax+1):t<at(9)?iMax+grow(t,at(5),at(8)+1-at(5),iNeg-iMax+4):Math.min(N,iNeg+3+grow(t,at(9),at(11)+1-at(9),N-iNeg-3));
  for(let i=0;i<Math.min(n,N);i++)C.candle(i,D[i],ca,{lw:3});
  x.save();x.globalAlpha=ca;x.fillStyle='rgba(47,109,181,.06)';x.fillRect(C.x0,MY0-10,C.x1-C.x0+14,MY1-MY0+20);x.strokeStyle=GRAY;x.lineWidth=3;x.beginPath();x.moveTo(C.x0,my(0));x.lineTo(C.x1+14,my(0));x.stroke();x.restore();txt('0',C.x1+26,my(0)+11,'30px PH',GRAY,'left',ca);txt('MACD',C.x0+10,MY0+28,'30px PM',BLUE,'left',ca);
  for(let i=0;i<Math.min(n,N);i++){const v=HH[i];x.save();x.globalAlpha=ca*0.55;x.fillStyle=v>=0?GREEN:RED;const y0=my(0),y1=my(v*1.6);x.fillRect(C.X(i)-C.cw*0.3,Math.min(y0,y1),C.cw*0.6,Math.abs(y1-y0));x.restore()}
  poly(MM.slice(0,Math.min(n,N)).map((v,i)=>[C.X(i),my(v)]),BLUE,ca,5);poly(SS.slice(0,Math.min(n,N)).map((v,i)=>[C.X(i),my(v)]),ORANGE,ca,4);
  const g1=SPAN(t,3,5);if(g1>0){const e=Math.min(n-1,iMax);hbox(C.X(Math.max(0,e-10))-10,MY0,C.X(e)+10,my(0)+6,GREEN,g1*P(t,4,0.4));pill('SPEEDING UP',C.X(Math.max(5,e-5)),MY0-30,GREEN,'#fff',P(t,4,0.4)*g1,26)}
  const g2=SPAN(t,5,7);if(g2>0&&n>iMax+4){hbox(C.X(iMax)-10,MY0,C.X(Math.min(iCross+2,N-1))+10,my(0)+6,GOLD,g2);pill('SLOWING DOWN',C.X(iMax+4),MY0-30,GOLD,'#fff',P(t,6,0.4)*g2,26)}
  const ab=SPAN(t,7,9);if(ab>0){x.save();x.globalAlpha=ab*0.12;x.fillStyle=GREEN;x.fillRect(C.x0,MY0-10,C.x1-C.x0+14,my(0)-MY0+10);x.restore();pill('ABOVE 0: push is up',C.x0+10,MY0-30,GREEN,'#fff',ab,26,'left')}
  const be=SPAN(t,9,10);if(be>0){x.save();x.globalAlpha=be*0.12;x.fillStyle=RED;x.fillRect(C.x0,my(0),C.x1-C.x0+14,MY1+10-my(0));x.restore();pill('BELOW 0: push is down',C.x0+10,MY1+40,RED,'#fff',be,26,'left')}
  const cr=SPAN(t,10,12);if(cr>0&&n>iCross){x.save();x.globalAlpha=cr;x.strokeStyle=PURPLE;x.lineWidth=5;x.beginPath();x.arc(C.X(iCross),my(MM[iCross]),30,0,7);x.stroke();x.restore();pill('lines cross: changing gears?',C.X(iCross),MY0-30,PURPLE,'#fff',cr,26)}
  sticky(['MACD is a clue,',['not a rule',RED]],540,300,480,P(t,12,0.5),-0.02,YEL,48)}
}};
