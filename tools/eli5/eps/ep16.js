// Episode 16 — Pullback vs reversal (catching your breath vs turning around)
const CH=["Pullback or reversal?",
 "Price is going up, and then it dips.",
 "Is it resting, or turning around?",
 "A pullback is catching your breath.",
 "Price dips, but holds above the last low,",
 "then keeps climbing.",
 "A reversal is turning around.",
 "Price breaks below the last low,",
 "and starts making lower highs.",
 "The trend has changed direction.",
 "Clues it is just a pullback:",
 "the dip is small and slow,",
 "and the last low holds.",
 "Clues it might be a reversal:",
 "big candles down, and the last low breaks.",
 "Next time: RSI."];
chunks(CH);
const BASE=[[0,100],[5,104],[8,102.4],[12,106]];const LASTLOW=102.4;
const PB=wp(BASE.concat([[13,105.6],[16,104.3],[20,107.4],[23,108.6]]),5,0.3,0.25);
const RV=wp(BASE.concat([[13,105],[15,102.2],[16,101.5],[18,103.4],[21,100.4],[23,100.8]]),5,0.3,0.25);
[13,14,15].forEach(i=>{RV[i].h=Math.min(RV[i].h,Math.max(RV[i].o,RV[i].c)+0.15)});
const C=chart({x0:100,x1:880,y0:430,y1:1110,lo:99.3,hi:109.5,n:24,pad:1});
const T=[[0,'9:30'],[8,'10:10'],[16,'10:50']];
function lowLine(cc,a,col=PURPLE){cc.hline(LASTLOW,col,a,null,[12,8],4)}
const EP={n:16,draw(t){
 title(t,'Pullback or','reversal?',1);
 // shared start
 const s0=SPAN(t,1,3);if(s0>0){C.frame(s0,2,T);const n=grow(t,at(1),1.6,14);for(let i=0;i<n;i++)C.candle(i,PB[i],s0);
  const q=P(t,2,0.4)*s0;if(q>0){txt('?',C.X(16),C.Y(104),'140px PM',GOLD,'center',q);txt('resting...',C.X(19),C.Y(108.6),'700 48px CV',GREEN,'center',q);txt('...or turning?',C.X(19),C.Y(100.4),'700 48px CV',RED,'center',q)}}
 // pullback (3-5)
 const pa=SPAN(t,3,6);if(pa>0){C.frame(pa,2,T);const n=13+grow(t,at(4),at(5)+1-at(4),11)-1;for(let i=0;i<Math.max(14,n);i++)C.candle(i,PB[i],pa);lowLine(C,P(t,4,0.4)*pa);pill('LAST LOW',C.X(8),C.Y(LASTLOW)+44,PURPLE,'#fff',P(t,4,0.4)*pa,26);
  if(n>16){hbox(C.X(15)-20,C.Y(104.9)-10,C.X(17)+20,C.Y(103.9)+14,GREEN,pa);txt('holds above',C.X(16),C.Y(103.9)+70,'700 46px CV',GREEN,'center',pa)}
  pill('PULLBACK = catching your breath',540,C.y0-30,GREEN,'#fff',pa,30)}
 // reversal (6-9)
 const ra=SPAN(t,6,10);if(ra>0){C.frame(ra,2,T);const n=13+grow(t,at(7),at(8)+1.2-at(7),11)-1;for(let i=0;i<Math.max(14,n);i++)C.candle(i,RV[i],ra);lowLine(C,ra);pill('LAST LOW',C.X(8),C.Y(LASTLOW)+44,PURPLE,'#fff',ra,26);
  if(n>16){pill('BREAKS',C.X(15)-20,C.Y(100.5),RED,'#fff',P(t,7,0.4)*ra,26,'right')}
  if(n>18){const lh=P(t,8,0.4)*ra;dot(C.X(12),C.Y(PB[12].h)-14,RED,lh);dot(C.X(18),C.Y(RV[18].h)-14,RED,lh);poly([[C.X(12),C.Y(PB[12].h)-14],[C.X(18),C.Y(RV[18].h)-14]],RED,lh,4,[10,8]);txt('lower high',C.X(18)-24,C.Y(RV[18].h)-36,'700 46px CV',RED,'right',lh)}
  pill('REVERSAL = turning around',540,C.y0-30,RED,'#fff',ra,30);if(P(t,9,0.4)>0)arrow(C.X(19),C.Y(104.5),C.X(23),C.Y(101.6),P(t,9,0.5)*ra,RED,8)}
 // side by side clues (10-14)
 const sb=P(t,10,0.5);if(sb>0){const PW=[[100,470],[560,930]];[[PB,'PULLBACK',GREEN,10],[RV,'REVERSAL',RED,13]].forEach(([D,lab,col,ci],k)=>{const a=sb*clamp((t-at(ci))/0.5,0,1)*(k===0?1:1);if(a<=0)return;
   const cc=chart({x0:PW[k][0],x1:PW[k][1],y0:520,y1:1060,lo:99.3,hi:109.5,n:24,pad:0.5});x.save();x.globalAlpha=a;x.strokeStyle='#B9B2A3';x.lineWidth=3;rr(PW[k][0]-14,500,PW[k][1]-PW[k][0]+28,580,14);x.stroke();x.restore();
   D.forEach((d,i)=>cc.candle(i,d,a,{lw:3}));lowLine(cc,a);txt(lab,(PW[k][0]+PW[k][1])/2,470,'50px PM',col,'center',a);
   const l1=k===0?['small, slow dip','low holds']:['big candles down','low breaks'];txt(l1[0],(PW[k][0]+PW[k][1])/2,1140,'700 44px CV',col,'center',a*P(t,ci+1,0.4));txt(l1[1],(PW[k][0]+PW[k][1])/2,1185,'700 44px CV',col,'center',a*P(t,k===0?12:14,0.4))})}
}};
