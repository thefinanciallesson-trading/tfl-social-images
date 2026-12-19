const FR=DATA.frev;const C=mkC(FR);const UP=crossAt(FR,'e5','vwap',20,'up'),DN=crossAt(FR,'e5','vwap',UP+1,'dn');
function draw(t){base();const S=scene(t),u=S.u,Dd=S.D;
 if(S.id===1){titleScene(u,'LESSON 18 · FOLLOW-THROUGH MATTERS','WHEN A REVERSAL','FAILS','A failed setup is information');}
 else if(S.id===2){header('IT STARTS WELL');title('THE RED 5 CROSSES UP');chart(C,UP-6+ease(u/3)*6+1,['e5','vwap','cy'],{grow:true});legend(1600,280,['e5','vwap','cy']);xmark(C,UP,'e5','vwap',GRN,clamp((u-3)/0.6,0,1));
   note('could be the start\nof a reversal...',C.bx(UP)-440,C.py(FR.vwap[UP])-90,clamp((u-3.4)/0.6,0,1),GRN,30,0)}
 else if(S.id===3){header('NO FOLLOW-THROUGH');title('BLACK NEVER CROSSES');chart(C,DN+1,['e24','vwap','cy'],{});legend(1600,280,['e24','vwap','cy']);
   note('black stays below VWAP',C.bx(UP-10),C.py(FR.e24[UP])+80,clamp((u-0.8)/0.6,0,1),RED,32,0);note('Rainbow never organizes',C.bx(UP-10),C.py(FR.e24[UP])+125,clamp((u-2)/0.6,0,1),RED,32,0)}
 else if(S.id===4){header('IT ROLLS OVER');title('RED FALLS BACK BELOW VWAP');chart(C,DN+3,['e5','vwap','cy'],{});legend(1600,280,['e5','vwap','cy']);xmark(C,DN,'e5','vwap',RED,clamp((u-0.8)/0.6,0,1));
   note('RSI can\'t hold 50 · MACD rolls over below zero',C.bx(UP-14),C.ry(8),clamp((u-2)/0.6,0,1),'#7B3FBF',28,0)}
 else if(S.id===5){header('THE TREND RETURNS');title('THE ORIGINAL TREND IS BACK');chart(C,DN+3+ease(u/3)*(FR.c.length-DN-4),null,{grow:true});legend(1600,280)}
 else if(S.id===6){header('INFORMATION, NOT A MISTAKE');title('THE STOP DEFINES THE RISK');chart(C,FR.c.length-1,null,{});legend(1600,280);
   sticky([['PROTECTIVE STOP','28px PM'],['defines the risk','26px PH'],['NEVER WIDEN IT','28px PM'],['hoping for a recovery','26px PH']],1450,580,360,210,clamp((u-LT(6,0)-1)/1,0,1),0.03)}
 else if(S.id===9){closing(u,['A CROSS NEEDS','FOLLOW-','THROUGH.'],1,LT(9,1))}
 if(S.id>=2&&S.id<=6)disclaim();caption(t);}
