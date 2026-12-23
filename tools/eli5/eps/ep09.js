// Episode 9 — Key levels (lines price keeps remembering)
const CH=["What are key levels?",
 "They are prices the market remembers.",
 "Like sticky notes on the chart.",
 "Yesterday's high,",
 "yesterday's low,",
 "today's opening price,",
 "and big round numbers, like one hundred five.",
 "Lots of traders watch the same lines,",
 "so price often reacts when it gets there.",
 "It might stall,",
 "it might bounce back,",
 "or it might push right through.",
 "Mark them before you trade,",
 "so you know where the action might be.",
 "Next time: breakouts and fakeouts."];
chunks(CH);
const PDH=107,PDL=100.5,OPN=103,RND=105;
const D=wp([[0,103],[4,106.6],[8,101.2],[11,100.9],[13,102.2],[14,OPN],[17,104.9],[19,104.6],[22,106.7],[24,105.4],[27,106.8],[29,105.6],[31,107.6],[33,108.4]],6,0.25,0.22);
D[4].h=PDH;D[11].l=PDL;D[14].o=OPN;D[22].h=PDH+0.05;D[27].h=PDH+0.08;[17,18,19].forEach(i=>{D[i].h=Math.min(D[i].h,RND+0.08)});
const C=chart({x0:100,x1:880,y0:430,y1:1110,lo:99.2,hi:109.2,n:34,pad:1});
const T=[[0,'Yesterday'],[20,'Today']];
const EP={n:9,draw(t){
 title(t,'What are','key levels?',2);
 const mem=SPAN(t,1,2);if(mem>0){sticky(['$107',['$100.50',RED],['$105',GOLD]],540,940,280,mem,0.04,YEL,54)}
 const ca=P(t,2,0.6);if(ca>0){C.frame(ca,2,null);txt('YESTERDAY',C.X(6.5),C.y1+48,'30px PH','#7A7A7A','center',ca);txt('TODAY',C.X(23.5),C.y1+48,'30px PH','#7A7A7A','center',ca);
  x.save();x.globalAlpha=ca*0.07;x.fillStyle=INK;x.fillRect(C.x0,C.y0-10,C.X(13.5)-C.x0,C.y1-C.y0+20);x.restore();
  x.save();x.globalAlpha=ca;x.strokeStyle='#9A9A9A';x.setLineDash([6,6]);x.lineWidth=3;x.beginPath();x.moveTo(C.X(13.5),C.y0-10);x.lineTo(C.X(13.5),C.y1+10);x.stroke();x.restore();
  for(let i=0;i<14;i++)C.candle(i,D[i],ca);
  const n=t<at(7)?0:grow(t,at(7),at(11)+1.2-at(7),20);for(let i=14;i<14+n;i++)C.candle(i,D[i],ca);
  // the notes: each level gets a line + a sticky tab on the right
  const L=[[PDH,"YESTERDAY'S HIGH",BLUE,3],[PDL,"YESTERDAY'S LOW",PURPLE,4],[OPN,"TODAY'S OPEN",INK,5],[RND,'ROUND $105',GOLD,6]];
  L.forEach(([v,lab,col,ci])=>{const a=P(t,ci,0.5)*ca;if(a<=0)return;const from=ci===5?C.X(13.6):C.x0;x.save();x.globalAlpha=a;x.strokeStyle=col;x.lineWidth=4;x.setLineDash([14,8]);x.beginPath();x.moveTo(from,C.Y(v));x.lineTo(C.x1+14,C.Y(v));x.stroke();x.restore();
   const tx=ci===3?C.X(9.5):ci===4?C.X(6.5):ci===5?C.X(20):C.X(30.5);pill(lab,tx,C.Y(v)+(ci===3?-40:44),col,'#fff',a*(t<at(7)?1:0.85),26)});
  // reactions
  const st=SPAN(t,9,12);if(st>0&&n>5){hbox(C.X(16.5),C.Y(RND)-24,C.X(19.5),C.Y(RND)+60,GOLD,st);txt('stall',C.X(18),C.Y(RND)+105,'700 46px CV',GOLD,'center',st)}
  const bo=SPAN(t,10,12);if(bo>0&&n>13){[22,27].forEach(i=>arrow(C.X(i)+26,C.Y(PDH)-6,C.X(i)+26,C.Y(PDH)+90,bo,RED,5));txt('bounce back',C.X(24.5),C.Y(PDH)-70,'700 46px CV',RED,'center',bo)}
  const pt=P(t,11,0.4);if(pt>0&&n>17){arrow(C.X(30),C.Y(PDH)+70,C.X(31.5),C.Y(PDH)-60,pt,GREEN,6);txt('right through',C.X(29),C.Y(108.8),'700 46px CV',GREEN,'center',pt)}
  sticky(['Mark them',['before you trade',BLUE]],540,335,520,P(t,12,0.5),-0.02,YEL,46)}
}};
