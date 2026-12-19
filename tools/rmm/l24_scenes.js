const K=DATA.blk,KB=DATA.blk_b;const C=mkC(K,['vwap','e250']),CB=mkC(KB,['vwap','e250']);const N=K.c.length;
let T=26;for(let i=26;i<38;i++)if(K.l[i]-K.e24[i]<K.l[T]-K.e24[T])T=i;
function draw(t){base();const S=scene(t),u=S.u;
 if(S.id===1){titleScene(u,'LESSON 24 · INTERMEDIATE REFERENCE','PULLBACKS AND','THE BLACK EMA','A reference, never a promise');}
 else if(S.id===2){header('IN AN UPTREND');title('FAST LINES COMPRESS');const sh=24+ease(u/4)*(T-3-24);chart(C,sh,['e5','e8','e13','e110','e250'],{grow:true,hide:true});legend(1600,280,['e5','e8','e13','e110','e250']);
   note('red, orange, yellow compress',C.bx(10),C.py(Math.max(...K.h))-14,clamp((u-2)/0.6,0,1),RED,30,0);note('blue + white aligned, separated',C.bx(12),C.py(K.e250[22])+50,clamp((u-5)/0.6,0,1),BLU,30,0)}
 else if(S.id===3){header('BOTH VWAPS');title('STILL WELL ABOVE VWAP');chart(C,T-3,['vwap','cy'],{hide:true});legend(1600,280,['vwap','cy']);
   arrow(C.bx(T-3),C.py(K.vwap[T-3])-6,C.bx(T-3),C.py(K.l[T-3])+14,clamp((u-1)/0.6,0,1),PINK);note('plenty of room above both VWAPs',C.bx(4),C.py(Math.max(...K.h))-14,clamp((u-1.6)/0.6,0,1),PINK,30,0)}
 else if(S.id===4){header('THE BLACK EMA');title('APPROACHES, HOLDS, REACTS');chart(C,T-3+ease(u/4)*8,['e24'],{grow:true,hide:true});legend(1600,280,['e24']);
   circ(C.bx(T),C.py(K.l[T])+4,24,clamp((u-2.5)/0.6,0,1),INK);note('holds above black',C.bx(T)-140,C.py(K.l[T])+80,clamp((u-3)/0.6,0,1),INK,30,0)}
 else if(S.id===5){header('ONE CIRCUMSTANCE');title('HOLDING A PROTECTED PORTION');chart(C,T+5,null,{hide:true});legend(1600,280);
   sideNote([['A PROTECTED PORTION','25px PM'],['may be considered','24px PH'],['through the pullback','24px PH']],clamp((u-0.6)/1,0,1),580)}
 else if(S.id===6){header('NOT GUARANTEED');title('THE STOP STILL APPLIES');chart(C,T-2,null,{hide:true});legend(1600,280);
   const sv=Math.min(...K.l.slice(14,T))-0.22;stopLine(C,sv,10,T+6,clamp((u-1)/0.8,0,1),RED,'PROTECTIVE STOP');
   note('how deep? you don\'t know yet',C.bx(T-14),C.py(sv)-50,clamp((u-3)/0.6,0,1),RED,30,0)}
 else if(S.id===7){header('BEARISH VERSION');title('A RALLY THAT HOLDS BELOW BLACK');chart(CB,N-1,['e24'],{});legend(1600,280,['e24']);
   circ(CB.bx(T),CB.py(KB.h[T])-4,24,clamp((u-1)/0.6,0,1),INK);note('stays below black, turns down',CB.bx(T)-200,CB.py(KB.h[T])-60,clamp((u-1.5)/0.6,0,1),INK,30,0)}
 else if(S.id===9){closing(u,['BLACK CAN BE A','REFERENCE IN A PULLBACK.','NEVER A PROMISE.'],2,LT(9,1))}
 if(S.id>=2&&S.id<=7)disclaim();caption(t);}
