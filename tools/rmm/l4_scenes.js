const SL=DATA.slow, N=SL.c.length;
const ALL=['e250','e110','e24','e13','e8','e5'];
const sc=mkChart(SL,{x0:150,x1:1390,py0:250,py1:800,keys:['e110','e250','e24']});
function endLab(k,txt,col,p,dy=0){if(p<=0)return;note(txt,sc.bx(N-1)+14,sc.py(SL[k][N-1])+10+dy,p,col,32,0)}
function draw(t){base();const S=scene(t),u=S.u,Dd=S.D;
 if(S.id===1){titleScene(u,'LESSON 4 · THE SLOW LINES','THE SLOW','EMAS','Black 24 · Blue 110 · White 250');
   x.save();x.globalAlpha=clamp((u-1)/1,0,1);x.translate(1100,170);x.scale(.55,.55);chart(mkChart(SL,{x0:0,x1:1300,py0:100,py1:800,keys:['e110','e250','e24']}),clamp((u-1)/5,0,1)*(N-1),null,{keys:['e250','e110','e24'],vwap:false,noaxis:true,scale:1.6});x.restore()}
 else if(S.id===2){header('BLACK 24 EMA');title('THE INTERMEDIATE DIRECTION');
   const sh=10+ease(u/(Dd*.55))*(N-11);chart(sc,sh,['e24'],{keys:ALL,vwap:false,grow:true});legend(1460,300,['e24']);
   note('sloping down,\nprice below it',sc.bx(26),330,clamp((u-LT(2,1))/0.6,0,1),RED,34,0);
   note('sloping up,\nprice above it',sc.bx(80),740,clamp((u-LT(2,1)-1.5)/0.6,0,1),GRN,34,0);
   sticky([['BLACK + VWAP','30px PM'],['coming up in the','29px PH'],['VWAP and confirmation','29px PH'],['lessons','29px PH']],1450,620,340,200,clamp((u-LT(2,2))/1,0,1),0.04)}
 else if(S.id===3){header('BLUE 110 EMA');title('THE BROADER TREND');
   chart(sc,N-1,['e110'],{keys:ALL,vwap:false});legend(1460,300,['e110']);
   const p=clamp((u-1.5)/0.6,0,1);if(p>0){x.save();x.globalAlpha=p;x.fillStyle='#fff';rr(1440,600,380,150,14);x.fill();x.strokeStyle=EC.e110;x.lineWidth=3;x.stroke();x.fillStyle=INK;x.font='30px PM';x.fillText('110 candles',1462,650);x.font='30px PH';x.fillText('× 5 minutes',1462,692);x.fillText('≈ 9 hours',1462,730);x.restore()}}
 else if(S.id===4){header('WHITE 250 EMA');title('THE BROADEST REFERENCE');
   chart(sc,N-1,['e250'],{keys:ALL,vwap:false});legend(1460,300,['e250']);
   const p=clamp((u-1.5)/0.6,0,1);if(p>0){x.save();x.globalAlpha=p;x.fillStyle='#fff';rr(1440,600,380,150,14);x.fill();x.strokeStyle='#9A9A9A';x.lineWidth=3;x.stroke();x.fillStyle=INK;x.font='30px PM';x.fillText('250 candles',1462,650);x.font='30px PH';x.fillText('× 5 minutes',1462,692);x.fillText('≈ 21 hours',1462,730);x.restore()}
   note('part of every complete analysis',sc.bx(2),300,clamp((u-Dd*.6)/0.6,0,1),INK,36,0)}
 else if(S.id===5){header('ABOVE OR BELOW?');title('WHICH SIDE HAS PRICE BEEN ON?');
   chart(sc,N-1,['e110','e250'],{keys:ALL,vwap:false});legend(1460,300,['e110','e250']);
   const p=clamp((u-1)/0.6,0,1);if(p>0){x.save();x.globalAlpha=p*.12;x.fillStyle=RED;x.fillRect(sc.bx(18),sc.py(SL.e250[30])-10,sc.bx(66)-sc.bx(18),sc.py(Math.min(...SL.l))-sc.py(SL.e250[30])+30);x.restore()}
   note('below blue and white\n= weak background',sc.bx(24),sc.py(Math.min(...SL.l))-10,p,RED,34,0);
   const q=clamp((u-LT(5,1))/0.6,0,1);circ(sc.bx(58),sc.py(SL.h[58]),30,q);note('fast lines bounced...\nbackground still weak',sc.bx(40),sc.py(SL.h[58])-140,q,RED,32,0)}
 else if(S.id===6){header('POSSIBLE OBSTACLES');title('PLACES TO PAY ATTENTION');
   chart(sc,N-1,['e110','e250'],{keys:ALL,vwap:false});legend(1460,300,['e110','e250']);
   const i=N-3;circ(sc.bx(i),sc.py(SL.e250[i]),40,clamp((u-1)/0.6,0,1),BLU);
   note('price meeting the\nwhite 250',sc.bx(i)-360,sc.py(SL.e250[i])-140,clamp((u-1.5)/0.6,0,1),BLU,34,0);
   sticky([['OBSTACLES,','32px PM'],['NOT TARGETS','32px PM']],1450,620,300,140,clamp((u-Dd*.5)/1,0,1),0.04)}
 else if(S.id===9){closing(u,['BLACK SHOWS DIRECTION.','BLUE AND WHITE SHOW','THE BIGGER PICTURE.'],2,LT(9,1))}
 if(S.id>=2&&S.id<=6)disclaim(860);
 caption(t);}
