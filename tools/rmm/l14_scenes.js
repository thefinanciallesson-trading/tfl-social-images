const CO=DATA.cons, EX=DATA.ext, N=CO.c.length, R0=10;
const C=mkChart(CO,{x0:150,x1:1390,py0:250,py1:800,panels:true,keys:['vwap']});
const CX=mkChart(EX,{x0:150,x1:1390,py0:250,py1:800,panels:true,keys:['e24','e110']});
const hi=Math.max(...CO.h.slice(R0)),lo=Math.min(...CO.l.slice(R0));
function draw(t){base();const S=scene(t),u=S.u,Dd=S.D;
 if(S.id===1){titleScene(u,'LESSON 14 · A NO-TRADE DECISION IS A DECISION','WHEN TO BE','PATIENT','Consolidation, overextension and more');}
 else if(S.id===2){header('CONSOLIDATION');title('OVERLAPPING, TANGLED, FLAT');chart(C,R0+ease(u/3)*(N-1-R0),null,{grow:true});legend(1600,280);
   const q=clamp((u-3.2)/0.6,0,1);if(q>0){for(let i=R0+1;i<N;i++){if((CO.c[i]-CO.vwap[i])*(CO.c[i-1]-CO.vwap[i-1])<0){x.save();x.globalAlpha=q;x.strokeStyle=RED;x.lineWidth=3.5;const X=C.bx(i),Y=C.py(CO.vwap[i]);x.beginPath();x.moveTo(X-8,Y-8);x.lineTo(X+8,Y+8);x.moveTo(X+8,Y-8);x.lineTo(X-8,Y+8);x.stroke();x.restore()}}
     note('crossing VWAP again and again',C.bx(R0+2),C.py(hi)-24,q,RED,32,0)}
   note('RSI back and forth across 50',C.bx(R0+2),C.ry(8),clamp((u-LT(2,1))/0.6,0,1),'#7B3FBF',30,0);note('MACD small swings around zero',C.bx(R0+2),C.my1-12,clamp((u-LT(2,1)-0.8)/0.6,0,1),'#1E66D0',30,0)}
 else if(S.id===3){header('A RANGE');title('IT DOESN\'T TELL YOU THE BREAK');chart(C,N-1,null,{});legend(1600,280);
   const p=clamp((u-0.6)/0.6,0,1);if(p>0){x.save();x.globalAlpha=p;x.strokeStyle=INK;x.lineWidth=3;x.setLineDash([10,8]);x.strokeRect(C.bx(R0)-10,C.py(hi)-6,C.bx(N-1)-C.bx(R0)+20,C.py(lo)-C.py(hi)+12);x.restore()}
   sticky([['A WICK OUTSIDE','28px PM'],['IS NOT ACCEPTANCE','28px PM'],['wait for closes and','26px PH'],['sustained acceptance','26px PH']],1450,600,360,190,clamp((u-2)/1,0,1),0.04)}
 else if(S.id===4){header('OVEREXTENSION');title('STRONG, BUT STRETCHED');chart(CX,EX.c.length-1,null,{});legend(1600,280);
   const i=EX.c.length-1,p=clamp((u-1)/0.6,0,1);if(p>0){x.save();x.globalAlpha=p;x.strokeStyle=RED;x.lineWidth=4;const X0=CX.bx(i)+16;x.beginPath();x.moveTo(X0,CX.py(EX.c[i]));x.lineTo(X0+16,CX.py(EX.c[i]));x.lineTo(X0+16,CX.py(EX.e24[i]));x.lineTo(X0,CX.py(EX.e24[i]));x.stroke();x.restore()}
   note('far from black, blue, white\nand both VWAPs',CX.bx(i)-560,CX.py(EX.c[i])+20,p,RED,32,0);note('RSI stretched: not a reversal signal by itself',CX.bx(2),CX.ry(98),clamp((u-LT(4,1))/0.6,0,1),'#7B3FBF',28,0);
   sticky([['DON\'T CHASE','32px PM'],['right direction can','26px PH'],['still be a poor location','26px PH']],1450,600,360,160,clamp((u-LT(4,1)+0.5)/1,0,1),0.04)}
 else if(S.id===5){header('OTHER REASONS');title('WHEN TO STAND ASIDE');
   const L=['Compressed Rainbow, repeated VWAP crossings','Unclear invalidation','A major level close by','Scheduled high-impact news','Oversized candles','Risk limits reached','Emotional decision-making'];
   L.forEach((s,k)=>{const p=clamp((u-0.4-k*0.9)/0.4,0,1);if(p<=0)return;x.save();x.globalAlpha=p;x.strokeStyle=INK;x.lineWidth=3;x.strokeRect(160,236+k*82,40,40);x.strokeStyle=RED;x.lineWidth=5;x.beginPath();x.moveTo(166,242+k*82);x.lineTo(194,270+k*82);x.moveTo(194,242+k*82);x.lineTo(166,270+k*82);x.stroke();x.fillStyle=INK;x.font='40px PH';x.fillText(s,230,270+k*82);x.restore()})}
 else if(S.id===9){closing(u,['SITTING OUT','IS PART OF','THE METHOD.'],2,LT(9,1))}
 if(S.id>=2&&S.id<=4)disclaim();
 caption(t);}
