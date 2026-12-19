const M=DATA.mng,MB=DATA.mng_b;const C=mkC(M,['vwap','e250']),CB=mkC(MB,['vwap','e250']);const N=M.c.length;const SL=swingsL(M,8,N-2),SH=swingsH(MB,8,MB.c.length-2);
const ALL=['e5','e8','e13','e24','e110','e250'];
function draw(t){base();const S=scene(t),u=S.u;
 if(S.id===1){titleScene(u,'LESSON 21 · PART 4: MANAGING THE TRADE','LOOK LEFT','WHILE YOU MANAGE','Before every hold, partial or exit decision');}
 else if(S.id===2){header('LIKE DRIVING');title('YOU CAN ONLY LOOK LEFT');chart(C,10+ease(u/4)*26,null,{grow:true,hide:true});legend(1600,280);
   const p=clamp((u-4)/0.8,0,1);arrow(C.bx(30),C.py(Math.max(...M.h))-6,C.bx(8),C.py(Math.max(...M.h))-6,p,INK);note('where price came from',C.bx(9),C.py(Math.max(...M.h))-30,p,INK,30,0)}
 else if(S.id===3){header('QUESTIONS 1–2');title('HOW ESTABLISHED? HOW SPREAD OUT?');chart(C,36,ALL,{hide:true});legend(1600,280,ALL);
   note('trend established',C.bx(4),C.py(Math.max(...M.h))-14,clamp((u-1)/0.6,0,1),GRN,32,0);note('Rainbow spread out,\npointing up',C.bx(22),C.py(M.e250[30])+70,clamp((u-LT(3,0)-7)/0.6,0,1),GRN,32,0)}
 else if(S.id===3.5){}
 else if(S.id===4){header('QUESTIONS 3–4');title('BLACK, BLUE, WHITE · BOTH VWAPS');chart(C,36,['e24','e110','e250','vwap','cy'],{hide:true});legend(1600,280,['e24','e110','e250','vwap','cy']);
   note('price above black, blue and white',C.bx(2),C.py(Math.max(...M.h))-14,clamp((u-1)/0.6,0,1),GRN,30,0);note('and above both VWAPs',C.bx(20),C.py(M.e250[30])+60,clamp((u-LT(4,0)-6)/0.6,0,1),PINK,30,0)}
 else if(S.id===5){header('QUESTIONS 5–7');title('STRUCTURE · RSI · MACD');chart(C,36,null,{hide:true});legend(1600,280);
   SL.filter(i=>i<34).forEach((i,k)=>circ(C.bx(i),C.py(M.l[i])+8,18,clamp((u-0.5-k*0.4)/0.5,0,1),GRN));note('higher lows intact',C.bx(SL[0]),C.py(Math.min(...M.l))+60,clamp((u-1.6)/0.6,0,1),GRN,30,0);
   note('RSI holding its bullish behavior',C.bx(4),C.ry(14),clamp((u-3)/0.6,0,1),'#7B3FBF',27,0);note('MACD above zero',C.bx(4),700,clamp((u-3.8)/0.6,0,1),'#1E66D0',27,0)}
 else if(S.id===6){header('BEARISH VERSION');title('THE SAME QUESTIONS, MIRRORED');chart(CB,36,null,{hide:true});legend(1600,280);
   note('spread out, pointing down',CB.bx(2),CB.py(Math.min(...MB.l))+10,clamp((u-1.5)/0.6,0,1),RED,30,0);note('below black, blue, white + both VWAPs',CB.bx(2),CB.py(Math.min(...MB.l))+50,clamp((u-4)/0.6,0,1),RED,28,0);
   SH.filter(i=>i<34).forEach((i,k)=>circ(CB.bx(i),CB.py(MB.h[i])-8,18,clamp((u-7-k*0.4)/0.5,0,1),RED))}
 else if(S.id===7){header('PUT IT TOGETHER');title('QUESTIONS, NOT EXIT RULES');chart(C,36,null,{hide:true});legend(1600,280);
   sideNote([['NOT AN EXIT RULE','27px PM'],['by itself. Together they','25px PH'],['show how much benefit','25px PH'],['of the doubt it deserves','25px PH']],clamp((u-0.6)/1,0,1),580)}
 else if(S.id===9){closing(u,['LOOK LEFT BEFORE','EVERY MANAGEMENT','DECISION.'],0,LT(9,1))}
 if(S.id>=2&&S.id<=7)disclaim();caption(t);}
