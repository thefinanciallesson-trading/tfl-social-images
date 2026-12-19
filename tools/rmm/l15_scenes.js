const RV=DATA.rev,BR=DATA.bear,CH=DATA.chop;const C=mkC(RV),CB=mkC(BR),CC=mkC(CH,['vwap']);
const RX=RV.red, RXC=crossAt(RV,'e5','cy',RV.cyA+1,'up');
function draw(t){base();const S=scene(t),u=S.u,Dd=S.D;
 if(S.id===1){titleScene(u,'LESSON 15 · STAGE 1 OF GETTING IN','THE RED 5','CROSSES VWAP','An early opportunity to evaluate');}
 else if(S.id===2){header('BULLISH OR BEARISH');title('THE EARLIEST MOMENTUM REFERENCE');
   if(u<LT(2,1)){chart(C,RX+2,['e5','vwap','cy'],{});legend(1600,280,['e5','vwap','cy']);xmark(C,RX,'e5','vwap',GRN,clamp((u-2)/0.6,0,1));note('red crosses UP:\nbullish momentum developing',C.bx(RX)-460,C.py(RV.vwap[RX])+90,clamp((u-2.4)/0.6,0,1),GRN,30,0)}
   else{const k=crossAt(BR,'e5','vwap',20,'dn');chart(CB,k+3,['e5','vwap','cy'],{});legend(1600,280,['e5','vwap','cy']);xmark(CB,k,'e5','vwap',RED,clamp((u-LT(2,1)-0.5)/0.6,0,1));note('red crosses DOWN:\nbearish momentum developing',CB.bx(k)-480,CB.py(BR.vwap[k])-110,clamp((u-LT(2,1)-0.9)/0.6,0,1),RED,30,0)}}
 else if(S.id===3){header('BOTH VWAPS');title('DO PINK AND CYAN AGREE?');
   chart(C,Math.max(RX,RXC)+3,['e5','vwap','cy'],{});legend(1600,280,['e5','vwap','cy']);xmark(C,RXC,'e5','cy',CYAN,clamp((u-1)/0.6,0,1));xmark(C,RX,'e5','vwap',PINK,clamp((u-1.8)/0.6,0,1));
   sticky([['AGREE = SUPPORT','28px PM'],['DISAGREE = LOOK','28px PM'],['CLOSER','28px PM'],['not automatic either way','25px PH']],1450,600,360,200,clamp((u-3)/1,0,1),0.03)}
 else if(S.id===4){header('CONTEXT');title('AFTER A SUBSTANTIAL MOVE');
   chart(C,RX+3,null,{});legend(1600,280);arrow(C.bx(2),C.py(RV.h[2])-20,C.bx(26),C.py(RV.l[26])-30,clamp((u-0.6)/0.8,0,1));note('a substantial move first',C.bx(6),C.py(RV.l[30])+60,clamp((u-1.2)/0.6,0,1),RED,32,0);xmark(C,RX,'e5','vwap',GRN,clamp((u-2.4)/0.6,0,1))}
 else if(S.id===5){header('WEAK EVIDENCE');title('A CROSS IN CONSOLIDATION');
   chart(CC,CH.c.length-1,['e5','vwap','cy'],{});legend(1600,280,['e5','vwap','cy']);const q=clamp((u-1)/0.6,0,1);
   for(let i=1;i<CH.c.length;i++){if((CH.e5[i]-CH.vwap[i])*(CH.e5[i-1]-CH.vwap[i-1])<0)xmark(CC,i,'e5','vwap',RED,q,16)}
   note('red crossing back and forth',CC.bx(2),CC.py(Math.max(...CH.h))-24,q,RED,32,0);note('RSI flat near 50 · MACD flat',CC.bx(2),CC.ry(8),clamp((u-2.5)/0.6,0,1),'#7B3FBF',28,0)}
 else if(S.id===6){header('EVALUATE');title('AN OPPORTUNITY, NOT AN INSTRUCTION');
   chart(C,RX+3,null,{});legend(1600,280);xmark(C,RX,'e5','vwap',GRN,1);
   sticky([['CHECK','30px PM'],['· structure','27px PH'],['· key levels','27px PH'],['· Rainbow organization','27px PH'],['· RSI and MACD','27px PH']],1450,560,360,230,clamp((u-0.6)/1,0,1),0.03)}
 else if(S.id===9){closing(u,['THE RED CROSS STARTS','THE CONVERSATION.','IT DOESN\'T FINISH IT.'],0,LT(9,1))}
 if(S.id>=2&&S.id<=6)disclaim();caption(t);}
