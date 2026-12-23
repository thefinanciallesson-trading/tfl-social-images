// Episode 19 — Stop loss (a seatbelt)
const CH=["What is a stop loss?",
 "It is a seatbelt for your trade.",
 "You buckle it before the car moves.",
 "You decide ahead of time:",
 "if price goes this far against me, I am out.",
 "If price hits that line,",
 "the trade closes for you.",
 "A small loss instead of a big one.",
 "Where should it go?",
 "Somewhere that shows your idea was wrong,",
 "like just past a recent low.",
 "And once you are in, never move it further away.",
 "A seatbelt only works if you wear it.",
 "Next time: order types."];
chunks(CH);
const D=wp([[0,103],[4,104.6],[7,103.2],[10,105],[12,104.7],[16,102.2],[19,100.6],[23,98.4],[26,97.2]],13,0.3,0.22);
D[7].l=102.95;const ENTRY=D[10].c,STOP=102.7;const HIT=(()=>{for(let i=11;i<D.length;i++)if(D[i].l<=STOP)return i;return 16})();
const C=chart({x0:100,x1:880,y0:430,y1:1110,lo:96.6,hi:106.4,n:27,pad:1});
const T=[[0,'9:30'],[9,'10:15'],[18,'11:00']];
const EP={n:19,draw(t){
 title(t,'What is a','stop loss?',1);
 // seatbelt (1-2)
 const sb=SPAN(t,1,3);if(sb>0){x.save();x.globalAlpha=sb;x.translate(540,880);x.fillStyle='#D8D2C2';rr(-170,-230,340,460,40);x.fill();x.strokeStyle=INK;x.lineWidth=5;x.stroke();
  const bk=P(t,2,0.8);x.strokeStyle=GRAY;x.lineWidth=26;x.lineCap='round';x.beginPath();x.moveTo(-150,-210);x.lineTo(lerp(-150,120,bk),lerp(-210,170,bk));x.stroke();
  x.fillStyle=bk>0.95?GREEN:INK;rr(90,150,70,50,8);x.fill();x.restore();txt(P(t,2,0.8)>0.95?'click!':'',720,1060,'64px PM',GREEN,'left',sb);txt('buckle up first',540,580,'700 52px CV',INK,'center',sb)}
 const ca=P(t,3,0.6);if(ca>0){C.frame(ca,2,T);const n=t<at(5)?11:t<at(7)?11+grow(t,at(5),at(6)+1-at(5),HIT-10)-1:HIT+(t>=at(7)?grow(t,at(7),2.0,D.length-HIT):0);
  const after=i=>i>HIT;for(let i=0;i<Math.min(n,D.length);i++)C.candle(i,D[i],ca*(after(i)?0.25:1),after(i)?{col:'#B9B2A3'}:{});
  C.hline(ENTRY,BLUE,ca,null,[8,8],3);pill('BUY $'+ENTRY.toFixed(2),C.X(10),C.Y(ENTRY)-44,BLUE,'#fff',ca,26);
  const sl=P(t,4,0.5)*ca;C.hline(STOP,RED,sl,null,[16,8],5);pill('STOP',C.x1,C.Y(STOP)-36,RED,'#fff',sl,30,'right');
  if(sl>0){const a2=SPAN(t,4,5);arrow(C.X(10)+60,C.Y(ENTRY),C.X(10)+60,C.Y(STOP),a2,RED,5);txt("I'm out here",C.X(10)+80,(C.Y(ENTRY)+C.Y(STOP))/2+14,'700 44px CV',RED,'left',a2)}
  if(n>=HIT){const hp=P(t,6,0.4)*ca;x.save();x.globalAlpha=hp;x.strokeStyle=RED;x.lineWidth=5;x.beginPath();x.arc(C.X(HIT),C.Y(STOP),28,0,7);x.stroke();x.restore();pill('trade closed',C.X(HIT)+36,C.Y(STOP)+50,RED,'#fff',hp,26,'left')}
  const sm=SPAN(t,7,9);if(sm>0){x.save();x.globalAlpha=sm*0.2;x.fillStyle=GOLD;x.fillRect(C.X(10),C.Y(ENTRY),C.X(HIT)-C.X(10),C.Y(STOP)-C.Y(ENTRY));x.globalAlpha=sm*0.12;x.fillStyle=RED;x.fillRect(C.X(10),C.Y(STOP),C.X(26)-C.X(10),C.Y(D[26].c)-C.Y(STOP));x.restore();
   txt('small loss',C.X(HIT)+40,(C.Y(ENTRY)+C.Y(STOP))/2+14,'700 46px CV',GOLD,'left',sm);txt('without a seatbelt',C.X(22),C.Y(97.6)+70,'700 44px CV',RED,'center',sm)}
  // placement (8-10)
  const pl=SPAN(t,8,11);if(pl>0){hbox(C.X(6)-24,C.Y(103.5),C.X(8)+24,C.Y(102.9)+20,PURPLE,pl);pill('recent low',C.X(7),C.Y(102.95)+60,PURPLE,'#fff',P(t,10,0.4)*pl,26);txt('if price gets here, the idea was wrong',540,C.y0-10,'700 44px CV',PURPLE,'center',P(t,9,0.4)*pl)}
  const nv=SPAN(t,11,12);if(nv>0){const wob=Math.sin((t-at(11))*5)*30;x.save();x.globalAlpha=nv*0.5;x.strokeStyle=RED;x.lineWidth=4;x.setLineDash([8,8]);x.beginPath();x.moveTo(C.x0,C.Y(STOP)+40+Math.abs(wob));x.lineTo(C.x1,C.Y(STOP)+40+Math.abs(wob));x.stroke();x.restore();
   txt('✕',C.x1-40,C.Y(STOP)+70+Math.abs(wob),'60px PM',RED,'center',nv);pill('never move it further away',540,C.y0-20,RED,'#fff',nv,30)}
  sticky(['A seatbelt only works',['if you wear it',GREEN]],540,300,560,P(t,12,0.5),-0.02,YEL,46)}
}};
