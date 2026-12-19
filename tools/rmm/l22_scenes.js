const W=DATA.wick,WB=DATA.wick_b;const C=mkC(W,['vwap','e24']),CB=mkC(WB,['vwap','e24']);const N=W.c.length,WI=15,BI=firstBelow(W,'c','e8',20);
function draw(t){base();const S=scene(t),u=S.u;
 if(S.id===1){titleScene(u,'LESSON 22 · THE ORANGE 8 EMA','WICK','VS. BODY','How price crosses orange matters');}
 else if(S.id===2){header('IN A LONG');title('A WICK THROUGH ORANGE');chart(C,WI+1,['e8'],{hide:true});legend(1600,280,['e8']);circ(C.bx(WI),C.py(W.l[WI])+4,22,clamp((u-1)/0.6,0,1));
   note('wick below orange,\ncandle closes back above',C.bx(WI)+40,C.py(W.l[WI])+70,clamp((u-1.6)/0.6,0,1),RED,30,0)}
 else if(S.id===3){header('ON ITS OWN');title('A WICK DOESN\'T JUSTIFY AN EXIT');chart(C,WI+1+ease(u/4)*8,null,{grow:true,hide:true});legend(1600,280);circ(C.bx(WI),C.py(W.l[WI])+4,22,1);
   sideNote([['STILL CHECK','27px PM'],['Rainbow spread · EMAs up','25px PH'],['structure intact','25px PH']],clamp((u-3)/1,0,1),580)}
 else if(S.id===4){header('LATER');title('A BODY CLOSES BELOW ORANGE');chart(C,BI+1,['e8'],{hide:true});legend(1600,280,['e8']);circ(C.bx(BI),C.py(W.c[BI]),24,clamp((u-1)/0.6,0,1));
   note('completed candle body\nbelow orange',C.bx(BI)-420,C.py(W.c[BI])+80,clamp((u-1.6)/0.6,0,1),RED,30,0)}
 else if(S.id===5){header('REASSESS');title('IMPORTANT, NOT AUTOMATIC');chart(C,BI+1+ease(u/5)*(N-BI-2),null,{grow:true});legend(1600,280);circ(C.bx(BI),C.py(W.c[BI]),24,1);
   sideNote([['TAKE PROFITS','27px PM'],['or REASSESS','27px PM'],['here: a shallow pullback','24px PH']],clamp((u-1)/1,0,1),580)}
 else if(S.id===6){header('BEARISH VERSION');title('IN A SHORT, MIRRORED');chart(CB,N-1,['e8'],{});legend(1600,280,['e8']);
   circ(CB.bx(WI),CB.py(WB.h[WI])-4,22,clamp((u-1)/0.6,0,1));note('wick above orange,\ncloses back below',CB.bx(WI)-60,CB.py(WB.h[WI])-70,clamp((u-1.4)/0.6,0,1),RED,28,0);
   circ(CB.bx(BI),CB.py(WB.c[BI]),24,clamp((u-5)/0.6,0,1),INK);note('body closes above orange',CB.bx(BI)-80,CB.py(Math.max(...WB.h.slice(BI-6,BI+4)))-40,clamp((u-5.4)/0.6,0,1),INK,28,0)}
 else if(S.id===7){header('THE ROLE OF ORANGE');title('A REFERENCE, NOT AN AUTOMATIC EXIT');chart(C,N-1,['e8'],{});legend(1600,280,['e8']);
   sideNote([['PROFIT-TAKING','27px PM'],['+ REASSESSMENT','27px PM'],['reference','25px PH']],clamp((u-0.6)/1,0,1),580)}
 else if(S.id===9){closing(u,['A WICK IS A WARNING.','A BODY IS A','REASSESSMENT.'],2,LT(9,1))}
 if(S.id>=2&&S.id<=7)disclaim();caption(t);}
