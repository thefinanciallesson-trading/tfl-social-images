const F=DATA.full,FB=DATA.full_b;const C=mkC(F,['vwap','e250']),CB=mkC(FB,['vwap','e250']);const N=F.c.length;
const RX=crossAt(F,'e5','vwap',20,'up'),BX=crossAt(F,'e24','vwap',20,'up'),WI=F.W,B1=firstBelow(F,'c','e8',BX+3),B2=firstBelow(F,'c','e8',56);
let near=B1;for(let i=B1;i<B1+10;i++)if(F.e5[i]-F.vwap[i]<F.e5[near]-F.vwap[near])near=i;let LO=B1;for(let i=B1;i<B1+8;i++)if(F.l[i]<F.l[LO])LO=i;
const ST=['LOOK LEFT','GET IN','MANAGE','REASSESS'];
function pdh(p){level(C,F.PDH,'#FFA500','PDH',p,null,4,null,C.R.x1-80)}
function draw(t){base();const S=scene(t),u=S.u;
 if(S.id===1){titleScene(u,'LESSON 29 · PART 5: PUTTING IT TOGETHER','ONE TRADE,','START TO FINISH','Every decision, using only what you could see');}
 else if(S.id===2){header('STEP 1');title('LOOK LEFT');chart(C,6+ease(u/4)*(RX-8),null,{grow:true,hide:true});legend(1600,280);stageCards(ST,0,1);
   arrow(C.bx(1),C.py(F.h[1])-20,C.bx(18),C.py(F.l[18])-30,clamp((u-1)/0.8,0,1));note('substantial move down',C.bx(2),C.py(Math.min(...F.l))+50,clamp((u-1.6)/0.6,0,1),RED,30,0);
   note('selling slows · RSI stops falling · MACD turns',C.bx(1),C.ry(90),clamp((u-5)/0.6,0,1),'#7B3FBF',26,0)}
 else if(S.id===3){const l2=u>=LT(3,1);header('STEP 2');title(l2?'BLACK CONFIRMS, RAINBOW SPREADS':'RED CROSSES BOTH VWAPS');chart(C,l2?BX+2+ease((u-LT(3,1))/4)*3:RX+2,['e5','e24','vwap','cy'],{grow:true,hide:true});legend(1600,280,['e5','e24','vwap','cy']);stageCards(ST,1,1);
   xmark(C,RX,'e5','vwap',PINK,clamp((u-1.5)/0.6,0,1));if(l2)xmark(C,BX,'e24','vwap','#111',clamp((u-LT(3,1)-1.5)/0.6,0,1))}
 else if(S.id===4){header('STEP 3');title('A WICK: TEMPORARY WEAKNESS');chart(C,WI+1,['e8'],{hide:true});legend(1600,280,['e8']);stageCards(ST,2,1);
   circ(C.bx(WI),C.py(F.l[WI])+4,22,clamp((u-1)/0.6,0,1));note('wick below orange,\ncloses back above',C.bx(WI)-330,C.py(Math.min(...F.l))+30,clamp((u-1.5)/0.6,0,1),RED,28,0)}
 else if(S.id===5){header('STEP 3');title('BODIES BELOW ORANGE: PULLBACK');chart(C,B1+2,['e5','e8','e13'],{hide:true});legend(1600,280,['e5','e8','e13']);stageCards(ST,2,1);
   circ(C.bx(B1),C.py(F.c[B1]),22,clamp((u-1)/0.6,0,1));sticky([['PARTIALS OR','27px PM'],['REASSESS, per plan','24px PH']],1450,832,380,86,clamp((u-LT(5,0)-6)/1,0,1),0.03)}
 else if(S.id===6){header('STEP 3');title('BLACK HOLDS, RED CURLS UP');chart(C,B1+2+ease(u/5)*(52-B1-2),['e5','e24','vwap','cy'],{grow:true,hide:true});legend(1600,280,['e5','e24','vwap','cy']);stageCards(ST,2,1);
   circ(C.bx(LO),C.py(F.l[LO])+4,22,clamp((u-1.5)/0.6,0,1),INK);circ(C.bx(near),C.py(F.e5[near])+2,20,clamp((u-3)/0.6,0,1),EC.e5);
   note('RSI recovers · MACD strengthens',C.bx(30),C.ry(90),clamp((u-5)/0.6,0,1),'#7B3FBF',26,0);
   if(u>LT(6,1))sticky([['STOP: IN YOUR FAVOR','26px PM'],['never widened','24px PH']],1450,832,380,86,clamp((u-LT(6,1))/1,0,1),0.03)}
 else if(S.id===7){header('STEP 4');title('INTO A LEVEL, MOMENTUM FADES');chart(C,52+ease(u/6)*(N-53),null,{grow:true});legend(1600,280);stageCards(ST,3,1);pdh(clamp((u-0.5)/0.8,0,1));
   if(B2>0)circ(C.bx(B2),C.py(F.c[B2]),22,clamp((u-5)/0.6,0,1));
   if(u>LT(7,1))sticky([['REASSESS','27px PM'],['what\'s left','24px PH']],1450,832,380,86,clamp((u-LT(7,1))/1,0,1),0.03)}
 else if(S.id===8){header('BEARISH VERSION');title('A SHORT, MIRRORED');chart(CB,N-1,null,{});legend(1600,280);stageCards(ST,-1,1);
   level(CB,FB.PDH,'#FFA500','PDL',1,null,4,null,CB.R.x1-80);xmark(CB,RX,'e5','vwap',PINK,clamp((u-1)/0.6,0,1));xmark(CB,BX,'e24','vwap','#111',clamp((u-1.6)/0.6,0,1))}
 else if(S.id===9){closing(u,['LOOK LEFT. EVALUATE.','MANAGE. REASSESS.','ONE STEP AT A TIME.'],2,LT(9,1))}
 if(S.id>=2&&S.id<=8)disclaim();caption(t);}
