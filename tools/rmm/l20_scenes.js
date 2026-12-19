const PB=DATA.pbrev;const C=mkC(PB,['vwap','e24']);const N=PB.c.length;const RD=crossAt(PB,'e5','vwap',25,'dn'),BD=crossAt(PB,'e24','vwap',25,'dn'),RDC=crossAt(PB,'e5','cy',25,'dn');
let swing=22;for(let i=22;i<30;i++)if(PB.l[i]<PB.l[swing])swing=i;let ll=-1;for(let i=swing+3;i<N;i++)if(PB.l[i]<PB.l[swing]){ll=i;break}
function draw(t){base();const S=scene(t),u=S.u,Dd=S.D;
 if(S.id===1){titleScene(u,'LESSON 20 · WHEN STRUCTURE BREAKS','PULLBACK OR','REVERSAL?','How a pullback becomes something bigger');}
 else if(S.id===2){header('IT STARTS THE SAME');title('AN UPTREND, THEN A PULLBACK');chart(C,10+ease(u/3)*(swing+4-10),null,{grow:true,hide:true});legend(1600,280)}
 else if(S.id===3){header('STRUCTURE BREAKS');title('A LOWER LOW, LOSING BLACK');chart(C,(ll>0?ll:swing+8)+1,['e24'],{hide:true});legend(1600,280,['e24']);
   if(ll>0){const y=C.py(PB.l[swing]);x.save();x.globalAlpha=clamp((u-0.8)/0.6,0,1);x.strokeStyle=RED;x.setLineDash([8,6]);x.lineWidth=3;x.beginPath();x.moveTo(C.bx(swing),y);x.lineTo(C.bx(ll)+20,y);x.stroke();x.restore();circ(C.bx(ll),C.py(PB.l[ll])+6,24,clamp((u-1.4)/0.6,0,1));note('lower low',C.bx(ll)-170,C.py(PB.l[ll])+70,clamp((u-1.8)/0.6,0,1),RED,32,0)}}
 else if(S.id===4){header('THE CROSSES');title('RED, THEN BLACK, BELOW BOTH VWAPS');chart(C,Math.max(RD,BD)+3,['e5','e24','vwap','cy'],{hide:true});legend(1600,280,['e5','e24','vwap','cy']);
   if(RDC>0)xmark(C,RDC,'e5','cy',CYAN,clamp((u-0.6)/0.6,0,1));xmark(C,RD,'e5','vwap',PINK,clamp((u-1.2)/0.6,0,1));xmark(C,BD,'e24','vwap','#111',clamp((u-LT(4,0)-6)/0.6,0,1))}
 else if(S.id===5){header('MOMENTUM CONFIRMS');title('RSI LOSES 50, MACD BELOW ZERO');chart(C,N-1,null,{});legend(1600,280);
   note('RSI loses 50, can\'t recover',C.bx(RD),C.ry(90),clamp((u-0.6)/0.6,0,1),'#7B3FBF',28,0);note('MACD below zero',C.bx(RD),700,clamp((u-1.4)/0.6,0,1),'#1E66D0',28,0);note('the Rainbow flips',C.bx(RD),C.py(Math.max(...PB.h))-10,clamp((u-2.2)/0.6,0,1),RED,32,0)}
 else if(S.id===6){header('HONEST DECISIONS');title('ONLY WHAT YOU COULD SEE THEN');chart(C,RD,null,{hide:true});legend(1600,280);
   sticky([['NO HINDSIGHT','30px PM'],['don\'t use a later move','26px PH'],['to justify an earlier','26px PH'],['decision','26px PH']],1450,580,340,200,clamp((u-0.8)/1,0,1),0.03)}
 else if(S.id===9){closing(u,['A HEALTHY PULLBACK','HOLDS STRUCTURE.','A REVERSAL BREAKS IT.'],2,LT(9,1))}
 if(S.id>=2&&S.id<=6)disclaim();caption(t);}
