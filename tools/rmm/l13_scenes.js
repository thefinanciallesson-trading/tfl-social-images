const BU=DATA.bull, BE=DATA.bear, PL=DATA.pull, RV=DATA.rev;
const mk=D=>mkChart(D,{x0:150,x1:1390,py0:250,py1:800,panels:true,keys:['e24']});
const CB=mk(BU),CE=mk(BE),CP=mk(PL),CR=mk(RV);
function cardMini(D,X,Y,W,H,lab,col,p){if(!card(X,Y,W,H,p,col))return;x.save();x.globalAlpha=p;x.fillStyle=INK;x.font='30px PM';x.fillText(lab,X+20,Y+48);const M=mkChart(D,{x0:X+20,x1:X+W-20,py0:Y+70,py1:Y+H-20,keys:[]});chart(M,D.c.length-1,null,{noaxis:true});x.restore()}
function draw(t){base();const S=scene(t),u=S.u,Dd=S.D;
 if(S.id===1){titleScene(u,'LESSON 13 · ENVIRONMENT FIRST','WHERE MOMENTUM','CAN DEVELOP','Read the environment, then the crossover');}
 else if(S.id===2){header('ENVIRONMENT 1');title('ESTABLISHED BULLISH TREND');chart(CB,6+ease(u/3)*(BU.c.length-7),null,{grow:true});legend(1600,280);
   sticky([['LOOKS LIKE','28px PM'],['· Rainbow stacked, rising','25px PH'],['· above both VWAPs','25px PH'],['· RSI mostly > 50','25px PH'],['· MACD positive bias','25px PH']],1450,560,360,220,clamp((u-2)/1,0,1),0.03)}
 else if(S.id===3){header('ENVIRONMENT 2');title('ESTABLISHED BEARISH TREND');chart(CE,6+ease(u/3)*(BE.c.length-7),null,{grow:true});legend(1600,280);
   sticky([['THE MIRROR','28px PM'],['· falling Rainbow','25px PH'],['· black below VWAP','25px PH'],['· blue + white overhead','25px PH'],['· RSI mostly < 50','25px PH']],1450,560,360,220,clamp((u-2)/1,0,1),0.03)}
 else if(S.id===4){header('ENVIRONMENT 3');title('A PULLBACK INSIDE A TREND');chart(CP,PL.c.length-1,null,{});legend(1600,280);
   const a=20;x.save();x.globalAlpha=clamp((u-1)/0.6,0,1)*.12;x.fillStyle=BLU;x.fillRect(CP.bx(a),240,CP.bx(PL.c.length-1)-CP.bx(a)+16,630);x.restore();
   note('fast lines flatten · RSI cools · MACD contracts',CP.bx(2),CP.py(Math.max(...PL.h))-20,clamp((u-1.6)/0.6,0,1),BLU,30,0);note('bigger structure holds',CP.bx(a),CP.py(Math.min(...PL.l.slice(a)))+60,clamp((u-3)/0.6,0,1),GRN,30,0)}
 else if(S.id===5){header('ENVIRONMENT 4');title('A DIRECTIONAL TRANSITION');chart(CR,RV.black+4,['e5','e24','vwap','cy'],{});legend(1600,280,['e5','e24','vwap','cy']);
   circ(CR.bx(RV.red),CR.py((RV.e5[RV.red]+RV.vwap[RV.red])/2),24,clamp((u-1.5)/0.6,0,1),EC.e5);circ(CR.bx(RV.black),CR.py((RV.e24[RV.black]+RV.vwap[RV.black])/2),24,clamp((u-2.4)/0.6,0,1),'#111');
   note('one trend loses control...',CR.bx(4),CR.py(Math.max(...RV.h))-10,clamp((u-0.8)/0.6,0,1),RED,30,0);note('red and black crossing VWAP',CR.bx(RV.red)-120,CR.py(Math.min(...RV.l))+20,clamp((u-3)/0.6,0,1),INK,30,0)}
 else if(S.id===6){header('RECAP');title('WHERE MOMENTUM CAN DEVELOP');
   cardMini(BU,110,240,830,300,'BULLISH TREND',GRN,ease((u-0.3)/0.5));cardMini(BE,980,240,830,300,'BEARISH TREND',RED,ease((u-0.8)/0.5));
   cardMini(PL,110,570,830,300,'PULLBACK',BLU,ease((u-1.3)/0.5));cardMini(RV,980,570,830,300,'TRANSITION',INK,ease((u-1.8)/0.5))}
 else if(S.id===9){closing(u,['ENVIRONMENT FIRST.','CROSSOVER','SECOND.'],0,LT(9,1))}
 if(S.id>=2&&S.id<=5)disclaim();
 caption(t);}
