// Episode 17 — RSI (how tired price is)
const CH=["What is RSI?",
 "It stands for relative strength index.",
 "Think of an energy meter, from zero to one hundred.",
 "It measures how hard price has been pushing.",
 "Up near the top, price has run hard.",
 "Buyers might be getting tired.",
 "Down near the bottom, price has fallen hard.",
 "Sellers might be getting tired.",
 "Around the middle, near fifty,",
 "nobody is pushing very hard.",
 "Tired does not mean it has to turn around.",
 "Strong trends can stay up there for a while.",
 "So use RSI as a clue, not a rule.",
 "Next time: MACD."];
chunks(CH);
const ALL=wp([[0,104],[14,104.6],[18,104.2],[28,110.5],[31,110.2],[34,109.8],[44,103.2],[48,103.4],[52,104.6],[56,103.8],[60,104.7],[63,104.1]],21,0.45,0.25);
const R=[];{let g=0,l=0;for(let i=1;i<ALL.length;i++){const ch=ALL[i].c-ALL[i-1].c;const up=Math.max(ch,0),dn=Math.max(-ch,0);if(i<=14){g+=up/14;l+=dn/14}else{g=(g*13+up)/14;l=(l*13+dn)/14}R[i]=i<14?50:100-100/(1+g/Math.max(l,1e-6))}}
const OFF=14;const D=ALL.slice(OFF),RS=R.slice(OFF);const N=D.length;
const lo=Math.min(...D.map(d=>d.l))-0.4,hi=Math.max(...D.map(d=>d.h))+0.8;
const C=chart({x0:100,x1:880,y0:400,y1:800,lo,hi,n:N,pad:1});
const RY0=850,RY1=1110;const ry=v=>RY1-(RY1-RY0)*(v-4)/92;
const hiA=(()=>{let m=0;RS.forEach((v,i)=>{if(v>RS[m])m=i});return m})(),loA=(()=>{let m=0;RS.forEach((v,i)=>{if(v<RS[m])m=i});return m})();
const EP={n:17,draw(t){
 title(t,'What is','RSI?',1);
 const nm=SPAN(t,1,2);if(nm>0){[['R','elative'],['S','trength'],['I','ndex']].forEach(([a,b],k)=>{const al=nm*clamp((t-at(1)-k*0.35)/0.3,0,1);txt(a,380,880+k*90,'80px PM',BLUE,'right',al);txt(b,384,880+k*90,'66px PM',INK,'left',al)})}
 // energy meter (2-3)
 const em=SPAN(t,2,4);if(em>0){const lvl=0.5+0.4*Math.sin((t-at(2))*1.6);x.save();x.globalAlpha=em;x.strokeStyle=INK;x.lineWidth=6;rr(400,560,280,560,30);x.stroke();
  const g=x.createLinearGradient(0,1120,0,560);g.addColorStop(0,RED);g.addColorStop(0.5,GOLD);g.addColorStop(1,GREEN);x.fillStyle=g;rr(414,574+(532*(1-lvl)),252,532*lvl,20);x.fill();x.restore();
  txt('100',700,590,'40px PH',INK,'left',em);txt('50',700,850,'40px PH',INK,'left',em);txt('0',700,1110,'40px PH',INK,'left',em);txt('how hard is price pushing?',540,1200,'700 46px CV',BLUE,'center',P(t,3,0.4)*em)}
 // chart + RSI panel
 const ca=P(t,4,0.6);if(ca>0){C.frame(ca,2,null);const n=t<at(6)?grow(t,at(4),at(5)+1-at(4),hiA+3):t<at(8)?hiA+2+grow(t,at(6),at(7)+1-at(6),loA-hiA+2):Math.min(N,loA+3+grow(t,at(8),at(9)+1-at(8),N-loA-3));
  for(let i=0;i<Math.min(n,N);i++)C.candle(i,D[i],ca,{lw:3});
  x.save();x.globalAlpha=ca;x.fillStyle='rgba(47,109,181,.06)';x.fillRect(C.x0,RY0-10,C.x1-C.x0+14,RY1-RY0+20);x.restore();
  [[69,GREEN],[50,GRAY],[31,RED]].forEach(([v,col])=>{x.save();x.globalAlpha=ca;x.strokeStyle=col;x.lineWidth=3;x.setLineDash([10,8]);x.beginPath();x.moveTo(C.x0,ry(v));x.lineTo(C.x1+14,ry(v));x.stroke();x.restore();txt(String(v),C.x1+26,ry(v)+11,'30px PH',col,'left',ca)});
  txt('RSI',C.x0+10,RY0+30,'30px PM',BLUE,'left',ca);poly(RS.slice(0,Math.min(n,N)).map((v,i)=>[C.X(i),ry(v)]),BLUE,ca,5);
  const tp=SPAN(t,4,6);if(tp>0){hbox(C.X(hiA)-50,ry(Math.max(RS[hiA],80))-20,C.X(hiA)+50,ry(69)+10,GREEN,tp);pill('ran hard: tired?',C.X(hiA),RY0-30,GREEN,'#fff',P(t,5,0.4)*tp,26)}
  const bt=SPAN(t,6,8);if(bt>0&&n>loA){hbox(C.X(loA)-50,ry(31)-10,C.X(loA)+50,ry(Math.min(RS[loA],20))+20,RED,bt);pill('fell hard: tired?',C.X(loA),RY0-30,RED,'#fff',P(t,7,0.4)*bt,26)}
  const md=SPAN(t,8,10);if(md>0&&n>loA+4){hbox(C.X(loA+4),ry(62),C.X(N-1)+20,ry(38),GOLD,md);pill('near 50: no big push',C.X(N-8),RY0-30,GOLD,'#fff',P(t,9,0.4)*md,26)}
  const cl=P(t,10,0.5);if(cl>0)sticky(['RSI is a clue,',['not a rule',RED]],540,300,480,cl,-0.02,YEL,48)}
}};
