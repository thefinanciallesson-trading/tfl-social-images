const SP=DATA.spread, N=SP.c.length, SPLIT=34;
const C=mkChart(SP,{x0:150,x1:1390,py0:250,py1:600,ry0:630,ry1:710,my0:735,my1:815,panels:true,keys:['e24'],pad:0.04,mr:0.45});
function bracket(i,k1,k2,col,lab,p,side=1){if(p<=0)return;const y1=C.py(SP[k1][i]),y2=C.py(SP[k2][i]),X=C.bx(i)+side*14;x.save();x.globalAlpha=p;x.strokeStyle=col;x.lineWidth=4;x.beginPath();x.moveTo(X,y1);x.lineTo(X+side*16,y1);x.lineTo(X+side*16,y2);x.lineTo(X,y2);x.stroke();x.restore();note(lab,X+side*30,y2+110,p,col,36,0,side>0?'left':'right')}
function split(p){if(p<=0)return;x.save();x.globalAlpha=p;x.strokeStyle='#888';x.lineWidth=2;x.setLineDash([10,8]);const X=(C.bx(SPLIT-1)+C.bx(SPLIT))/2;x.beginPath();x.moveTo(X,240);x.lineTo(X,815);x.stroke();x.restore();x.save();x.globalAlpha=p;x.font='30px PM';x.fillStyle=GRN;x.fillText('SPREAD OUT',C.bx(4),240);x.fillStyle=RED;x.fillText('SQUEEZED',C.bx(SPLIT+4),240);x.restore()}
function draw(t){base();const S=scene(t),u=S.u,Dd=S.D;
 if(S.id===1){titleScene(u,'LESSON 5 · ALL SIX LINES','READING THE','RAINBOW','Order · slope · separation');
   x.save();x.globalAlpha=clamp((u-1)/1,0,1);x.translate(1150,170);x.scale(.55,.55);chart(mkChart(SP,{x0:0,x1:1200,py0:100,py1:800,keys:[]}),clamp((u-1)/5,0,1)*(SPLIT+6),null,{keys:['e24','e13','e8','e5'],vwap:false,noaxis:true,scale:1.6});x.restore()}
 else if(S.id===2){header('1 · ORDER');title('HOW THE LINES ARE STACKED');
   chart(C,8+ease(u/(Dd*.5))*(SPLIT-8),null,{grow:true});legend(1460,280);
   const i=SPLIT-3,p=clamp((u-Dd*.55)/0.6,0,1);if(p>0){const K=[['e5','red'],['e8','orange'],['e13','yellow'],['e24','black']];x.save();x.globalAlpha=p;x.strokeStyle=INK;x.lineWidth=3;x.beginPath();x.moveTo(C.bx(i),C.py(SP.e5[i])-10);x.lineTo(C.bx(i),C.py(SP.e24[i])+10);x.stroke();x.restore();
     note('fast on top,\nslow below',C.bx(i)+40,C.py(SP.e24[i])+60,p,GRN,36,0)}}
 else if(S.id===3){header('2 · SLOPE');title('WHICH WAY ARE THE LINES POINTING?');
   chart(C,SPLIT+ease(u/(Dd*.5))*(N-1-SPLIT),null,{grow:true});legend(1460,280);
   arrow(C.bx(6),C.py(SP.e24[6])+40,C.bx(28),C.py(SP.e24[28])+40,clamp((u-1)/0.8,0,1),GRN);note('sloping up',C.bx(16),C.py(SP.e24[18])+90,clamp((u-1.5)/0.6,0,1),GRN,36,0);
   arrow(C.bx(SPLIT+6),C.py(SP.e24[N-12])+70,C.bx(N-4),C.py(SP.e24[N-12])+70,clamp((u-Dd*.6)/0.8,0,1),RED);note('flat = sideways',C.bx(SPLIT+10),C.py(SP.e24[N-12])+120,clamp((u-Dd*.65)/0.6,0,1),RED,36,0)}
 else if(S.id===4){header('3 · SEPARATION');title('SPACE BETWEEN THE LINES');
   chart(C,N-1,null,{});legend(1460,280);split(clamp((u-0.5)/0.6,0,1));
   bracket(SPLIT-6,'e5','e24',GRN,'spread = healthy\nmomentum',clamp((u-1.2)/0.6,0,1),-1);
   sticky([['A REASON','30px PM'],['TO STAY','30px PM'],['with a trade','30px PH']],1450,600,300,170,clamp((u-Dd*.6)/1,0,1),0.04)}
 else if(S.id===5){header('COMPRESSION');title('LINES SQUEEZE AND TANGLE');
   chart(C,N-1,null,{});legend(1460,280);split(1);
   bracket(N-6,'e5','e24',RED,'squeezed',clamp((u-1)/0.6,0,1),-1);
   sticky([['A WARNING','30px PM'],['pay closer','30px PH'],['attention','30px PH']],1450,600,300,170,clamp((u-2.5)/1,0,1),0.04,'#FFE9A8')}
 else if(S.id===6){header('RSI + MACD');title('READ THEM TOGETHER');
   chart(C,N-1,null,{});legend(1460,280);split(1);
   const a=clamp((u-1)/0.6,0,1),b=clamp((u-LT(6,1))/0.6,0,1);
   if(a>0){x.save();x.globalAlpha=a*.12;x.fillStyle=GRN;x.fillRect(C.bx(0)-10,C.ry0-4,C.bx(SPLIT-1)-C.bx(0)+20,C.my1-C.ry0+8);x.restore();note('RSI holds above 50',C.bx(3),C.ry(88),a,'#7B3FBF',30,0);note('MACD separated',C.bx(3),C.my(0.43),a,'#1E66D0',30,0)}
   if(b>0){x.save();x.globalAlpha=b*.12;x.fillStyle=RED;x.fillRect(C.bx(SPLIT)-10,C.ry0-4,C.bx(N-1)-C.bx(SPLIT)+20,C.my1-C.ry0+8);x.restore();note('RSI drifts around 50',C.bx(SPLIT+3),C.ry(88),b,'#7B3FBF',30,0);note('MACD flat near zero',C.bx(SPLIT+3),C.my(0.43),b,'#1E66D0',30,0)}}
 else if(S.id===7){header('WARNING VS. EXIT');title('A WARNING, NOT AN AUTOMATIC EXIT');
   chart(C,N-1,['e8'],{orange:true});legend(1460,280,['e8']);
   sticky([['COMPRESSION','32px PM'],['= a warning','32px PH'],['','10px PH'],['READ IT WITH','30px PM'],['black EMA · both VWAPs','27px PH'],['RSI · MACD · structure','27px PH']],1440,600,360,300,clamp((u-0.6)/1,0,1),0.04)}
 else if(S.id===9){closing(u,['SPREAD OUT MEANS STRENGTH.','SQUEEZED','MEANS CAUTION.'],0,LT(9,1))}
 if(S.id>=2&&S.id<=7)disclaim(860);
 caption(t);}
