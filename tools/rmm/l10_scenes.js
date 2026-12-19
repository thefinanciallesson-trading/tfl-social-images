const RS=DATA.rsi, N=RS.c.length, DN=DATA.rsidn;
const C=mkChart(RS,{x0:150,x1:1390,py0:250,py1:800,panels:true,keys:[]});
const CD=mkChart(DN,{x0:150,x1:1390,py0:250,py1:800,panels:true,keys:[]});
const lowR=(a,b)=>{let k=a;for(let i=a;i<b;i++)if(RS.rsi[i]<RS.rsi[k])k=i;return k};
const RST=lowR(18,28);
function peaks(a,b){const P=[];for(let i=a+1;i<b-1;i++)if(RS.rsi[i]>RS.rsi[i-1]&&RS.rsi[i]>=RS.rsi[i+1])P.push(i);return P}
function hl(v,col,lab,p){if(p<=0)return;x.save();x.globalAlpha=p;x.strokeStyle=col;x.lineWidth=5;x.beginPath();x.moveTo(C.R.x0+10,C.ry(v));x.lineTo(C.R.x1,C.ry(v));x.stroke();x.restore();note(lab,C.R.x1+40,C.ry(v)+10,p,col,30,0)}
function draw(t){base();const S=scene(t),u=S.u,Dd=S.D;
 if(S.id===1){titleScene(u,'LESSON 10 · THE MIDDLE PANEL','RSI','69 · 50 · 31','Momentum, not orders');}
 else if(S.id===2){header('WHAT RSI IS');title('UP-MOVE STRENGTH VS. DOWN-MOVE STRENGTH');
   chart(C,6+ease(u/(Dd*.5))*14,null,{grow:true});legend(1460,280);
   note('purple = RSI 9',C.bx(1),C.ry(98),clamp((u-1.5)/0.6,0,1),'#7B3FBF',32,0);note('yellow = its smoothing line',C.bx(9),C.ry(8),clamp((u-LT(2,1))/0.6,0,1),'#B08A00',32,0)}
 else if(S.id===3){header('THE REFERENCE LINES');title('69 · 50 · 31');
   chart(C,20,null,{});legend(1460,280);hl(69,RED,'69',clamp((u-0.5)/0.5,0,1));hl(50,'#666','50',clamp((u-1.1)/0.5,0,1));hl(31,GRN,'31',clamp((u-1.7)/0.5,0,1));
   sticky([['ABOVE 50','30px PM'],['bullish edge','28px PH'],['BELOW 50','30px PM'],['bearish edge','28px PH']],1460,600,300,190,clamp((u-3)/1,0,1),0.04)}
 else if(S.id===4){header('STRONG TRENDS');title('69 AGAIN AND AGAIN');
   chart(C,20,null,{});legend(1460,280);const p=clamp((u-0.8)/0.6,0,1);if(p>0){x.save();x.globalAlpha=p*.14;x.fillStyle=RED;x.fillRect(C.bx(0),C.ry(96),C.bx(18)-C.bx(0),C.ry(69)-C.ry(96));x.restore()}
   note('RSI living near 69 and above',C.bx(2),C.ry(98),p,RED,32,0);sticky([['69 IS NOT','30px PM'],['a take-profit','28px PH'],['or a reversal signal','28px PH']],1460,600,320,170,clamp((u-LT(4,0)-3)/1,0,1),0.04)}
 else if(S.id===5){header('A HEALTHY RESET');title('COOLS TOWARD 50, THEN RECOVERS');
   chart(C,18+ease(u/3)*18,null,{grow:true});legend(1460,280);
   circ(C.bx(RST),C.ry(RS.rsi[RST]),26,clamp((u-3)/0.6,0,1),'#7B3FBF');note('reset toward 50',C.bx(RST)+40,C.ry(RS.rsi[RST])+40,clamp((u-3.4)/0.6,0,1),'#7B3FBF',32,0);
   note('...and recovers',C.bx(RST+8),C.ry(92),clamp((u-5)/0.6,0,1),GRN,32,0)}
 else if(S.id===6){header('WEAKENING');title('WEAKER PEAKS, LOSING 50');
   chart(C,36+ease(u/3)*(N-37),null,{grow:true});legend(1460,280);
   const P=peaks(30,N).filter(i=>RS.rsi[i]>60).slice(0,4);const q=clamp((u-3.2)/0.8,0,1);if(q>0&&P.length>1){x.save();x.globalAlpha=q;x.strokeStyle=RED;x.lineWidth=4;x.setLineDash([10,6]);x.beginPath();P.forEach((i,j)=>{const X=C.bx(i),Y=C.ry(RS.rsi[i])-8;j?x.lineTo(X,Y):x.moveTo(X,Y)});x.stroke();x.restore()}
   note('weaker peaks',C.bx(P[0]||36),C.ry(97),q,RED,32,0);let k=-1;for(let i=40;i<N;i++)if(RS.rsi[i]<50&&RS.rsi[i-1]>=50){k=i}
   if(k>0){circ(C.bx(k),C.ry(50),24,clamp((u-4.5)/0.6,0,1));note('loses 50',C.bx(k)-200,C.ry(30),clamp((u-4.8)/0.6,0,1),RED,32,0)}
   sticky([['READ IT WITH','28px PM'],['Rainbow · both VWAPs','27px PH'],['structure','27px PH']],1460,600,320,160,clamp((u-LT(6,0)-6)/1,0,1),0.04)}
 else if(S.id===7){header('IN A DOWNTREND');title('31 IS THE LOWER REFERENCE');
   chart(CD,DN.c.length-1,null,{});legend(1460,280);note('RSI near 31',CD.bx(4),CD.ry(8),clamp((u-0.8)/0.6,0,1),GRN,32,0);
   let k=18;for(let i=18;i<26;i++)if(DN.rsi[i]>DN.rsi[k])k=i;circ(CD.bx(k),CD.ry(DN.rsi[k]),24,clamp((u-2)/0.6,0,1),'#7B3FBF');note('bounce toward 50 =\na reset, not a reversal',CD.bx(k)+40,CD.ry(DN.rsi[k])-40,clamp((u-2.4)/0.6,0,1),'#7B3FBF',30,0)}
 else if(S.id===9){closing(u,['RSI SHOWS MOMENTUM,','NOT ORDERS.','WATCH HOW IT RECOVERS.'],2,LT(9,1))}
 if(S.id>=2&&S.id<=7)disclaim();
 caption(t);}
