const T=DATA.trail,TB=DATA.trail_b;const mk27=D=>mkChart(D,{x0:150,x1:1390,py0:235,py1:880,keys:['vwap','e24'],pad:0.05});const C=mk27(T),CB=mk27(TB);const N=T.c.length;const SW=[13,25,40];
const BI=firstBelow(T,'c','e8',20);
function trail(Cx,D,low,p){SW.forEach((s,k)=>{const e=k<SW.length-1?SW[k+1]:N-1;const v=low?D.l[s]-0.08:D.h[s]+0.08;stopLine(Cx,v,s,e,clamp((p-k*0.8)/0.8,0,1),low?GRN:RED,null);circ(Cx.bx(s),Cx.py(low?D.l[s]:D.h[s])+(low?6:-6),16,clamp((p-k*0.8)/0.5,0,1),low?GRN:RED)})}
function draw(t){base();const S=scene(t),u=S.u;
 if(S.id===1){titleScene(u,'LESSON 27 · STOPS, TRAILS, PARTIALS','PROTECTING','THE TRADE','Room for the trend, protection for you');}
 else if(S.id===2){header('TRAILING');title('NO UNIVERSAL FIXED DISTANCE');chart(C,N-1,null,{});legend(1600,280);
   sideNote([['NO FIXED','28px PM'],['POINT DISTANCE','28px PM'],['use references','24px PH']],clamp((u-1)/1,0,1),720)}
 else if(S.id===3){header('REFERENCE POINTS');title('WHAT A TRAIL CAN FOLLOW');chart(C,N-1,null,{});legend(1600,280);
   stepCard(['swing lows / swing highs','EMA relationships','previous support / resistance','meaningful structure','volatility: recent pullbacks'],[0.5,2,3.5,5,6.5],u,1430,610)}
 else if(S.id===4){const bear=u>=LT(4,1);header(bear?'BEARISH VERSION':'IN A LONG');title(bear?'LOWER HIGHS, REFERENCE ABOVE':'HIGHER LOWS, REFERENCE BELOW');
   if(!bear){chart(C,N-1,null,{});legend(1600,280);trail(C,T,true,u/1.2)}else{chart(CB,N-1,null,{});legend(1600,280);trail(CB,TB,false,(u-LT(4,1))/1.2)}}
 else if(S.id===5){header('MULTIPLE CONTRACTS');title('PARTIAL PROFITS');chart(C,N-1,null,{});legend(1600,280);
   if(card(1430,620,420,90,clamp((u-1)/0.6,0,1),GRN)){x.fillStyle=INK;x.font='28px PM';x.fillText('PARTIAL PROFITS',1452,670);x.font='24px PH';x.fillText('realized',1452,700)}
   if(card(1430,730,420,90,clamp((u-2.5)/0.6,0,1),EC.e5)){x.fillStyle=INK;x.font='28px PM';x.fillText('SMALLER POSITION',1452,780);x.font='24px PH';x.fillText('room to participate if it continues',1452,810)}}
 else if(S.id===6){header('THE ONE-WAY RULE');title('ADJUST IN YOUR FAVOR, NEVER WIDEN');chart(C,30,null,{hide:true});legend(1600,280);
   const v1=T.l[13]-0.08,v2=T.l[25]-0.08,v0=v1-0.35;stopLine(C,v1,13,25,clamp((u-0.6)/0.6,0,1),GRN,null);stopLine(C,v2,25,31,clamp((u-1.4)/0.6,0,1),GRN,'IN YOUR FAVOR ✓');
   stopLine(C,v0,13,31,clamp((u-3)/0.6,0,1),RED,'WIDENED');bigX(C.bx(22),C.py(v0),18,clamp((u-3.6)/0.4,0,1))}
 else if(S.id===7){header('BIAS VS. POSITION');title('STILL BULLISH, NOT IN THE TRADE');const sh=BI+1+ease(clamp((u-4)/4,0,1))*6;chart(C,sh,null,{grow:true,hide:true});legend(1600,280);
   circ(C.bx(BI),C.py(T.c[BI]),20,clamp((u-0.8)/0.6,0,1));note('momentum weakened: exit',C.bx(BI)-420,C.py(Math.max(...T.h.slice(0,BI+1)))-30,clamp((u-1.2)/0.6,0,1),RED,28,0);
   pill('BIAS: BULLISH',1600,640,GRN,'#fff',clamp((u-2)/0.6,0,1));pill('POSITION: FLAT',1600,690,INK,'#fff',clamp((u-2.6)/0.6,0,1));
   note('new continuation\nto evaluate',C.bx(BI+5),C.py(T.e110[BI+5])+90,clamp((u-8)/0.6,0,1),GRN,28,0)}
 else if(S.id===9){closing(u,['TRAIL WITH REFERENCES.','PROTECT WITH STOPS.','BIAS ≠ POSITION.'],2,LT(9,1))}
 if(S.id>=2&&S.id<=7)disclaim();caption(t);}
