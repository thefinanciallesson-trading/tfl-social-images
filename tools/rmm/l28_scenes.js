const KC=DATA.klc,KR=DATA.klr,KCB=DATA.klc_b,KRB=DATA.klr_b;const C1=mkC(KC,['vwap','e24']),C2=mkC(KR,['vwap','e24']),C3=mkC(KCB,['vwap','e24']),C4=mkC(KRB,['vwap','e24']);
const P1=Math.max(...KC.h.slice(14,23))+0.02,P2=Math.max(...KR.h.slice(14,24))+0.02;
function draw(t){base();const S=scene(t),u=S.u;
 if(S.id===1){titleScene(u,'LESSON 28 · DURING THE TRADE','KEY LEVELS','WHILE YOU\'RE IN','Continuation or rejection?');}
 else if(S.id===2){header('IN A LONG');title('PRICE RUNS INTO A LEVEL');chart(C1,8+ease(u/4)*11,null,{grow:true,hide:true});legend(1600,280);level(C1,P1,'#FFA500','PDH',clamp((u-0.5)/0.8,0,1),null,4,null,C1.R.x1-80)}
 else if(S.id===3){header('OUTCOME A');title('CONTINUATION THROUGH THE LEVEL');chart(C1,19+ease(u/5)*(KC.c.length-20),null,{grow:true});legend(1600,280);level(C1,P1,'#FFA500','PDH',1,null,4,null,C1.R.x1-80);
   note('pushes through, holds above',C1.bx(4),C1.py(Math.max(...KC.h))-14,clamp((u-4)/0.6,0,1),GRN,30,0)}
 else if(S.id===4){header('OUTCOME B');title('REJECTION AT THE LEVEL');chart(C2,19+ease(u/5)*(KR.c.length-20),['e5','vwap','cy'],{grow:true});legend(1600,280,['e5','vwap','cy']);level(C2,P2,'#FFA500','PDH',1,null,4,null,C2.R.x1-80);
   note('stalls, can\'t hold, turns back',C2.bx(2),C2.py(P2)-40,clamp((u-3)/0.6,0,1),RED,30,0)}
 else if(S.id===5){header('PLAN AHEAD');title('DECIDE BEFORE PRICE GETS THERE');chart(C1,17,null,{hide:true});legend(1600,280);level(C1,P1,'#FFA500','PDH',1,null,4,null,C1.R.x1-80);
   note('?',C1.bx(22),C1.py(P1)+20,clamp((u-1)/0.6,0,1),INK,80,0);
   sideNote([['PLAN FOR THE LEVEL','25px PM'],['partials? reassess?','24px PH'],['before you get there','24px PH']],clamp((u-3)/1,0,1),580)}
 else if(S.id===6){const half=u>=S.D/2;header('BEARISH VERSION');title(half?'PREVIOUS DAY LOW: A BOUNCE':'PREVIOUS DAY LOW: A BREAK');
   if(!half){chart(C3,KCB.c.length-1,null,{});legend(1600,280);level(C3,200-P1,'#FFA500','PDL',1,null,4,null,C3.R.x1-80)}else{chart(C4,KRB.c.length-1,null,{});legend(1600,280);level(C4,200-P2,'#FFA500','PDL',1,null,4,null,C4.R.x1-80)}}
 else if(S.id===9){closing(u,['A LEVEL IS A','DECISION POINT,','NOT A PREDICTION.'],1,LT(9,1))}
 if(S.id>=2&&S.id<=6)disclaim();caption(t);}
