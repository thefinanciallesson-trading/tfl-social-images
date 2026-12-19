const L3=DATA.lvl3,LB=DATA.lvl3_b;const C=mkC(L3,['vwap','e24']),CB=mkC(LB,['vwap','e24']);const N=L3.c.length,WI=14,B2=firstBelow(L3,'c','e8',20),LB3=firstBelow(L3,'c','e24',30),RX=crossAt(L3,'e5','vwap',30,'dn'),BX=crossAt(L3,'e24','vwap',30,'dn');
function draw(t){base();const S=scene(t),u=S.u;
 if(S.id===1){titleScene(u,'LESSON 23 · HOW SERIOUS IS IT?','THREE LEVELS','OF DETERIORATION','Weakness, pullback, or possible failure');}
 else if(S.id===2||S.id===3){header('LEVEL 1');title('TEMPORARY WEAKNESS');chart(C,WI+4,null,{hide:true});legend(1600,280);lvlCards(0,1);circ(C.bx(WI),C.py(L3.l[WI])+4,22,clamp((S.id===2?u-1:1)/0.6,0,1));
   if(S.id===2)note('wick through orange · Rainbow spread\nabove both VWAPs · structure holds',C.bx(2),C.py(Math.max(...L3.h.slice(0,WI+4)))-50,clamp((u-3)/0.6,0,1),GRN,28,0);
   else sideNote([['HOLD · TRAIL · PARTIALS','25px PM'],['within the original','24px PH'],['risk plan','24px PH']],clamp((u-0.4)/1,0,1),750)}
 else if(S.id===4||S.id===5){header('LEVEL 2');title('A DEVELOPING PULLBACK');chart(C,B2+5,null,{hide:true});legend(1600,280);lvlCards(1,1);circ(C.bx(B2),C.py(L3.c[B2]),22,clamp((S.id===4?u-1:1)/0.6,0,1));
   if(S.id===4){note('body beyond orange',C.bx(B2)-330,C.py(L3.c[B2])+70,clamp((u-1.4)/0.6,0,1),RED,28,0);note('red, orange, yellow compress · black still supports',C.bx(2),C.py(Math.max(...L3.h))-14,clamp((u-5)/0.6,0,1),INK,26,0)}
   else sideNote([['EXIT · PARTIALS ·','25px PM'],['PROTECTED REMAINDER','25px PM'],['trend, cushion, planned risk','22px PH']],clamp((u-0.6)/1,0,1),750)}
 else if(S.id===6){header('LEVEL 3');title('POTENTIAL DIRECTIONAL FAILURE');chart(C,B2+5+ease(u/6)*(N-B2-6),null,{grow:true});legend(1600,280);lvlCards(2,1);
   circ(C.bx(LB3),C.py(L3.c[LB3]),22,clamp((u-2)/0.6,0,1));xmark(C,RX,'e5','vwap',PINK,clamp((u-4)/0.6,0,1));if(BX>0)xmark(C,BX,'e24','vwap','#111',clamp((u-5)/0.6,0,1));
   note('loses black',C.bx(LB3)-230,C.py(L3.c[LB3])+60,clamp((u-2.4)/0.6,0,1),RED,28,0);
   if(u>LT(6,1))sideNote([['REASSESS','28px PM'],['what\'s left. Not just','24px PH'],['another pullback.','24px PH']],clamp((u-LT(6,1))/1,0,1),750)}
 else if(S.id===7){header('POSSIBLE STAGES');title('NOT A FIXED SEQUENCE · SHORT = MIRROR');chart(CB,N-1,null,{});legend(1600,280);lvlCards(-1,1);
   sideNote([['POSSIBLE STAGES','26px PM'],['not every market follows','24px PH'],['this order','24px PH']],clamp((u-0.6)/1,0,1),750)}
 else if(S.id===9){closing(u,['WEAKNESS. PULLBACK.','POSSIBLE FAILURE.','KNOW WHICH ONE.'],2,LT(9,1))}
 if(S.id>=2&&S.id<=7)disclaim();caption(t);}
