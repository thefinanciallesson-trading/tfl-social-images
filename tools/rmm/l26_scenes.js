const FC=DATA.fcont,FB=DATA.fcont_b;const C=mkC(FC,['vwap','e24']),CB=mkC(FB,['vwap','e24']);const N=FC.c.length;
const PK=FC.h.indexOf(Math.max(...FC.h.slice(0,26)));let BH=28;for(let i=27;i<36;i++)if(FC.h[i]>FC.h[BH])BH=i;
const LB=firstBelow(FC,'c','e24',30),RD=crossAt(FC,'e5','vwap',30,'dn'),BD=crossAt(FC,'e24','vwap',30,'dn');
const SV=Math.min(...FC.l.slice(22,BH))-0.12;let SB=-1;for(let i=BH;i<N;i++)if(FC.c[i]<SV){SB=i;break}
function draw(t){base();const S=scene(t),u=S.u;
 if(S.id===1){titleScene(u,'LESSON 26 · A FAILED CONTINUATION','WHEN HOLDING','IS WRONG','It happens. The stop is why it\'s survivable.');}
 else if(S.id===2){header('SO FAR, SO NORMAL');title('AN UPTREND PULLS BACK');chart(C,14+ease(u/4)*14,null,{grow:true,hide:true});legend(1600,280)}
 else if(S.id===3){header('THE BOUNCE');title('NO NEW HIGH');chart(C,BH+2,null,{hide:true});legend(1600,280);
   stopLine(C,FC.h[PK],PK,BH+3,clamp((u-0.6)/0.8,0,1),INK,'EARLIER HIGH');circ(C.bx(BH),C.py(FC.h[BH])-6,22,clamp((u-2)/0.6,0,1));note('lower high',C.bx(BH)-60,C.py(FC.h[BH])+90,clamp((u-2.4)/0.6,0,1),RED,30,0)}
 else if(S.id===4){header('STRUCTURE BREAKS');title('BLACK, THEN BOTH VWAPS');chart(C,BH+2+ease(u/5)*(N-BH-3),['e5','e24','vwap','cy'],{grow:true});legend(1600,280,['e5','e24','vwap','cy']);
   circ(C.bx(LB),C.py(FC.c[LB]),20,clamp((u-1.5)/0.6,0,1));xmark(C,RD,'e5','vwap',PINK,clamp((u-3)/0.6,0,1));xmark(C,BD,'e24','vwap','#111',clamp((u-4.5)/0.6,0,1));
   note('RSI loses 50 · MACD below zero',C.bx(LB-6),C.ry(90),clamp((u-6)/0.6,0,1),'#7B3FBF',27,0)}
 else if(S.id===5){header('THE THESIS FAILED');title('HOLDING WAS WRONG');chart(C,N-1,null,{});legend(1600,280);
   sideNote([['IT HAPPENS','28px PM'],['a failed setup is','24px PH'],['information','24px PH']],clamp((u-1)/1,0,1),580)}
 else if(S.id===6){header('WHY THE STOP MATTERS');title('RISK DEFINED BEFORE YOU NEED IT');chart(C,N-1,null,{});legend(1600,280);
   stopLine(C,SV,18,N-1,clamp((u-0.6)/0.8,0,1),RED,null);pill('PROTECTIVE STOP',C.bx(1),C.py(SV)-26,RED,'#fff',clamp((u-1.2)/0.6,0,1));arrow(C.bx(1)+206,C.py(SV)-26,C.bx(18)-6,C.py(SV),clamp((u-1.6)/0.6,0,1),RED);if(SB>0)circ(C.bx(SB),C.py(FC.c[SB]),20,clamp((u-2.5)/0.6,0,1));
   sideNote([['MOVE IT IN YOUR','25px PM'],['FAVOR. NEVER','25px PM'],['WIDEN IT TO STAY IN.','25px PM']],clamp((u-LT(6,0)-6)/1,0,1),580)}
 else if(S.id===7){header('BEARISH VERSION');title('A BOUNCE THAT CAN\'T MAKE A NEW LOW');chart(CB,N-1,null,{});legend(1600,280);
   circ(CB.bx(BH),CB.py(FB.l[BH])+6,22,clamp((u-1)/0.6,0,1),GRN);note('higher low',CB.bx(BH)-60,CB.py(FB.l[BH])-60,clamp((u-1.4)/0.6,0,1),GRN,30,0);
   xmark(CB,RD,'e5','vwap',PINK,clamp((u-3)/0.6,0,1))}
 else if(S.id===9){closing(u,['A PULLBACK THAT BREAKS','STRUCTURE IS NO LONGER','JUST A PULLBACK.'],2,LT(9,1))}
 if(S.id>=2&&S.id<=7)disclaim();caption(t);}
