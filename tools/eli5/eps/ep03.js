// Episode 3 — Green vs red candles (price went up vs price went down)
const CH=["Green candle, red candle.",
 "What is the difference?",
 "A green candle means price went up.",
 "It closed higher than it opened.",
 "A red candle means price went down.",
 "It closed lower than it opened.",
 "Think of an elevator.",
 "Green rode up. Red rode down.",
 "Now look at a whole chart.",
 "Lots of green in a row?",
 "Buyers were in control.",
 "Lots of red in a row?",
 "Sellers were in control.",
 "A mix of both, going sideways?",
 "Nobody is in control yet.",
 "Next time: going long and going short."];
chunks(CH);
const C=chart({x0:100,x1:880,y0:470,y1:1110,lo:99,hi:109,n:20});
const G={o:101,c:107,h:108,l:100.3},R={o:107,c:101,h:107.7,l:100};const GX=350,RX=700,BW=150;
// chart data with clean streaks
const D=[];{let p=100;const plan=i=>i<7?[1,1.0]:i<13?[-1,0.9]:i<20?[(i%2?1:-1),0.35]:[1,0.8];
 for(let i=0;i<24;i++){const [sg,m]=plan(i);const o=p,cl=o+sg*(m+rnd(i+3)*0.5);const h=Math.max(o,cl)+0.15+rnd(i+40)*0.4,l=Math.min(o,cl)-0.15-rnd(i+80)*0.4;D.push({o,c:cl,h,l});p=cl}}
const lo=Math.min(...D.map(d=>d.l))-0.6,hi=Math.max(...D.map(d=>d.h))+1.4;
const C2=chart({x0:100,x1:860,y0:420,y1:1110,lo,hi,n:24});
const EP={n:3,draw(t){
 const part2=t>=at(8);
 const ctrl=!part2?null:(t<at(9)?null:t<at(11)?['buyers',GREEN]:t<at(13)?['sellers',RED]:['nobody yet',GOLD]);
 if(!part2)hud([['CANDLE',t<at(2)?null:t<at(4)?'green':'red',t<at(4)?GREEN:RED],['OPEN',t<at(3)?null:t<at(5)?'$'+G.o:'$'+R.o],['CLOSE',t<at(3)?null:t<at(5)?'$'+G.c:'$'+R.c],['PRICE WENT',t<at(2)?null:t<at(4)?'up':'down',t<at(4)?GREEN:RED]]);
 else hud([['CANDLES',ctrl?(ctrl[0]==='buyers'?'mostly green':ctrl[0]==='sellers'?'mostly red':'mixed'):null],['IN CONTROL',ctrl?ctrl[0]:null,ctrl?ctrl[1]:INK]]);
 // title: two colored words
 const tA=ease((t-0.15)/0.5)*(1-P(t,2,0.5));if(tA>0){x.save();x.globalAlpha=tA;x.font='92px PM';x.textAlign='center';x.fillStyle=YEL;x.save();x.translate(150,560);x.rotate(-0.012);x.fillRect(0,0,780,170);x.restore();
  x.fillStyle=GREEN;x.fillText('GREEN',540,648);x.fillStyle=INK;x.font='60px PM';x.fillText('vs',540,710);x.restore();txt('RED',540,800,'92px PM',RED,'center',tA);
  const q=P(t,1,0.4)*tA;txt('?',540,960,'140px PM',GRAY,'center',q)}
 // two big candles
 const pa=SPAN(t,2,8);if(pa>0){
  const gb=P(t,2,1.2);C.candle(0,G,pa,{cx:GX,w:BW,body:gb,wick:gb,lw:7});
  const rb=P(t,4,1.2);C.candle(0,R,pa,{cx:RX,w:BW,body:rb,wick:rb,lw:7});
  arrow(GX+BW/2+55,C.Y(G.o),GX+BW/2+55,C.Y(G.c),gb*pa,GREEN,7);arrow(RX-BW/2-55,C.Y(R.o),RX-BW/2-55,C.Y(R.c),rb*pa,RED,7);
  const gl=P(t,3,0.5)*pa;pill('OPEN $101',GX-BW/2-16,C.Y(G.o),PAPER,INK,gl,28,'right');pill('CLOSE $107',GX-BW/2-16,C.Y(G.c),PAPER,GREEN,gl,28,'right');
  const rl=P(t,5,0.5)*pa;pill('OPEN $107',RX+BW/2+16,C.Y(R.o),PAPER,INK,rl,28,'left');pill('CLOSE $101',RX+BW/2+16,C.Y(R.c),PAPER,RED,rl,28,'left');
  txt('went UP',GX,C.y1+70,'60px PM',GREEN,'center',P(t,2,0.6)*pa);txt('went DOWN',RX,C.y1+70,'60px PM',RED,'center',P(t,4,0.6)*pa);
  // elevator
  const ev=P(t,6,0.5)*pa;if(ev>0){const ride=clamp((t-at(7))/1.6,0,1);const car=(cx,v0,v1,col)=>{const v=lerp(v0,v1,ease(ride));const yy=C.Y(v);x.save();x.globalAlpha=ev;x.fillStyle=PAPER;rr(cx-44,yy-50,88,100,10);x.fill();x.strokeStyle=INK;x.lineWidth=4;x.stroke();
    x.beginPath();x.moveTo(cx,yy-50);x.lineTo(cx,yy+50);x.stroke();x.fillStyle=col;x.beginPath();x.arc(cx,yy-72,16,0,7);x.fill();x.restore()};
   car(GX,G.o,G.c,GREEN);car(RX,R.o,R.c,RED);txt('🛗',0,0,'1px PH',INK,'left',0)}
  const el=P(t,6,0.5)*pa;pill('ELEVATOR',540,C.y0-40,INK,'#fff',el*(1-P(t,8,0.4)),30)}
 // whole chart
 const mc=P(t,8,0.6);if(mc>0){C2.frame(mc,2,[[0,'9:30'],[6,'10:00'],[12,'10:30'],[18,'11:00']]);const n=Math.min(D.length,Math.floor(clamp((t-at(8))/1.6,0,1)*D.length)+1);for(let i=0;i<n;i++)C2.candle(i,D[i],mc);
  const box=(i0,i1,col,ci,cj)=>{const a=SPAN(t,ci,cj);const hh=Math.max(...D.slice(i0,i1+1).map(d=>d.h)),ll=Math.min(...D.slice(i0,i1+1).map(d=>d.l));hbox(C2.X(i0)-C2.cw*0.6,C2.Y(hh)-18,C2.X(i1)+C2.cw*0.6,C2.Y(ll)+18,col,a);return [C2.Y(hh)-18,C2.Y(ll)+18]};
  const b1=box(0,6,GREEN,9,null),b2=box(7,12,RED,11,null),b3=box(13,19,GOLD,13,null);
  pill('BUYERS in control',C2.X(3)+30,b1[0]-40,GREEN,'#fff',SPAN(t,10,11),30);pill('SELLERS in control',C2.X(10),b2[0]-48,RED,'#fff',SPAN(t,12,13),30);pill('NOBODY yet',C2.X(16),b3[1]+50,GOLD,'#fff',P(t,14,0.4),30)}
}};
