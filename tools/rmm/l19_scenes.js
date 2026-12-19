const PC=DATA.pullc;const C=mkC(PC,['vwap','e24']);const N=PC.c.length,P0=22,P1=30;
let near=P0;for(let i=P0;i<P1+4;i++)if(PC.e5[i]-PC.vwap[i]<PC.e5[near]-PC.vwap[near])near=i;
const STEPS=['an established trend','let price pull back','broader structure intact','momentum returns'];
function sc(k,u){stepCard(STEPS.slice(0,k+1),STEPS.map((s,i)=>i<k?-9:0.4),u,1430,600)}
function draw(t){base();const S=scene(t),u=S.u,Dd=S.D;
 if(S.id===1){titleScene(u,'LESSON 19 · JOINING A TREND','THE CONTINUATION','PLAYBOOK','After a pullback, not a chase');}
 else if(S.id===2){header('STEP 1');title('AN ESTABLISHED TREND');chart(C,6+ease(u/3)*(P0-6),null,{grow:true});legend(1600,280);sc(0,u)}
 else if(S.id===3){header('STEP 2');title('LET PRICE PULL BACK');chart(C,P0+ease(u/3)*(P1-P0),null,{grow:true,hide:true});legend(1600,280);sc(1,u);note('don\'t chase the extended move',C.bx(10),C.py(Math.max(...PC.h.slice(0,P1)))-20,clamp((u-1)/0.6,0,1),RED,32,0)}
 else if(S.id===4){header('STEP 3');title('IS THE BIGGER STRUCTURE INTACT?');chart(C,P1,['e24','e110','e250','vwap','cy'],{hide:true});legend(1600,280,['e24','e110','e250','vwap','cy']);sc(2,u);
   note('black, blue, white aligned · above both VWAPs',C.bx(2),C.py(Math.max(...PC.h.slice(0,P1)))-20,clamp((u-1)/0.6,0,1),GRN,30,0)}
 else if(S.id===5){header('STEP 4');title('MOMENTUM RETURNS');const sh=u<LT(5,1)?P1+ease(u/3)*6:P1+6;chart(C,sh,u<LT(5,1)?null:['e5','vwap','cy'],{grow:true,hide:true});legend(1600,280,u<LT(5,1)?null:['e5','vwap','cy']);sc(3,u);
   if(u<LT(5,1))note('RSI recovers · MACD expands again',C.bx(8),C.ry(8),clamp((u-2)/0.6,0,1),'#7B3FBF',28,0);
   else{circ(C.bx(near),C.py(PC.e5[near])-4,26,clamp((u-LT(5,1))/0.6,0,1),EC.e5);note('red curls up without\ncrossing VWAP',C.bx(near)-470,C.py(PC.e5[near])+90,clamp((u-LT(5,1)-0.4)/0.6,0,1),GRN,32,0)}}
 else if(S.id===6){header('NO NEW BLACK CROSS NEEDED');title('THE RELATIONSHIP HOLDS');chart(C,N-1,null,{});legend(1600,280);
   sticky([['BLACK STAYS ABOVE','28px PM'],['both VWAPs throughout','26px PH'],['bearish = mirror image','26px PH']],1450,600,360,160,clamp((u-0.8)/1,0,1),0.03)}
 else if(S.id===9){closing(u,['DON\'T CHASE.','LET IT COME TO YOU.','WATCH MOMENTUM RETURN.'],1,LT(9,1))}
 if(S.id>=2&&S.id<=6)disclaim();caption(t);}
