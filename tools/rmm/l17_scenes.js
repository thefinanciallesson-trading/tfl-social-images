const RV=DATA.rev;const C=mkC(RV,['vwap','e110']);const RX=RV.red,BX=RV.black;
const STEPS=['a substantial move','momentum deteriorates','red, then black, cross VWAP','the Rainbow reorganizes','know the obstacles'];
function sc(k,u){stepCard(STEPS.slice(0,k+1),STEPS.map((s,i)=>i<k?-9:0.4),u,1430,560)}
function draw(t){base();const S=scene(t),u=S.u,Dd=S.D;
 if(S.id===1){titleScene(u,'LESSON 17 · A NEW DIRECTION','THE REVERSAL','PLAYBOOK','After a substantial move');}
 else if(S.id===2){header('STEP 1');title('A SUBSTANTIAL MOVE');chart(C,4+ease(u/3)*24,null,{grow:true});legend(1600,280);sc(0,u);
   arrow(C.bx(2),C.py(RV.h[2])-20,C.bx(24),C.py(RV.l[24])-30,clamp((u-2)/0.8,0,1))}
 else if(S.id===3){header('STEP 2');title('MOMENTUM DETERIORATES');chart(C,28+ease(u/2)*(RX-1-28),null,{grow:true});legend(1600,280);sc(1,u);
   note('no new lows',C.bx(28),C.py(Math.min(...RV.l))+50,clamp((u-2)/0.6,0,1),RED,30,0);note('RSI stops falling · MACD turns',C.bx(18),C.ry(8),clamp((u-3)/0.6,0,1),'#7B3FBF',28,0)}
 else if(S.id===4){header('STEP 3');title('RED, THEN BLACK, CROSS VWAP');chart(C,RX-1+ease(u/4)*(BX+3-RX+1),['e5','e24','vwap','cy'],{grow:true});legend(1600,280,['e5','e24','vwap','cy']);sc(2,u);
   xmark(C,RX,'e5','vwap',EC.e5,clamp((u-1.5)/0.6,0,1));xmark(C,BX,'e24','vwap','#111',clamp((u-4.2)/0.6,0,1))}
 else if(S.id===5){header('STEP 4');title('THE RAINBOW REORGANIZES');chart(C,BX+3+ease(u/3)*(RV.wick-BX-3),null,{grow:true});legend(1600,280);sc(3,u);
   note('sloping up, spreading apart',C.bx(BX),C.py(Math.max(...RV.h.slice(BX,RV.wick)))-20,clamp((u-2.5)/0.6,0,1),GRN,32,0)}
 else if(S.id===6){header('STEP 5');title('KNOW THE OBSTACLES');chart(C,RV.wick,['e110','e250'],{});legend(1600,280,['e110','e250']);sc(4,u);
   note('blue + white overhead:\npossible obstacles',C.bx(30),C.py(RV.e250[30])-70,clamp((u-0.8)/0.6,0,1),BLU,32,0);
   sticky([['A CHECKLIST TO','26px PM'],['EVALUATE, NOT OBEY','26px PM'],['bearish = mirror image','25px PH']],100,620,330,130,clamp((u-LT(6,1))/1,0,1),-0.03)}
 else if(S.id===9){closing(u,['BIG MOVE, FADING MOMENTUM,','RED, BLACK,','THEN THE RAINBOW.'],2,LT(9,1))}
 if(S.id>=2&&S.id<=6)disclaim();caption(t);}
