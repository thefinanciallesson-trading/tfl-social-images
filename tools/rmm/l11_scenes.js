const MD=DATA.macd, N=MD.c.length;
const C=mkChart(MD,{x0:150,x1:1390,py0:250,py1:800,panels:true,keys:[]});
const X=[];for(let i=1;i<N;i++)if((MD.macd[i]-MD.macds[i])*(MD.macd[i-1]-MD.macds[i-1])<0)X.push(i);
const Z=(()=>{for(let i=1;i<N;i++)if(MD.macd[i-1]<0&&MD.macd[i]>=0)return i;return 20})();
const Z2=(()=>{for(let i=40;i<N;i++)if(MD.macd[i-1]>=0&&MD.macd[i]<0)return i;return N-3})();
function cx(i,col,p){circ(C.bx(i),C.my((MD.macd[i]+MD.macds[i])/2),22,p,col)}
function sep(i,col,lab,p){if(p<=0)return;const y1=C.my(MD.macd[i]),y2=C.my(MD.macds[i]),X0=C.bx(i)+12;x.save();x.globalAlpha=p;x.strokeStyle=col;x.lineWidth=4;x.beginPath();x.moveTo(X0,y1);x.lineTo(X0+14,y1);x.lineTo(X0+14,y2);x.lineTo(X0,y2);x.stroke();x.restore();note(lab,X0+24,(y1+y2)/2+10,p,col,30,0)}
function draw(t){base();const S=scene(t),u=S.u,Dd=S.D;
 if(S.id===1){titleScene(u,'LESSON 11 · THE BOTTOM PANEL','MACD','8 · 21 · 5','Expansion, contraction, context');}
 else if(S.id===2){header('WHAT MACD IS');title('A FAST AVERAGE MINUS A SLOW ONE');
   chart(C,10+ease(u/(Dd*.5))*(Z+4-10),null,{grow:true});legend(1460,280);
   note('blue = MACD (8 minus 21)',C.bx(1),C.my0+28,clamp((u-1.5)/0.6,0,1),'#1E66D0',30,0);note('orange = 5-period signal',C.bx(12),C.my0+28,clamp((u-3)/0.6,0,1),'#E07B00',30,0);
   note('dashed = zero',C.R.x1-200,C.my(0)-14,clamp((u-LT(2,1))/0.6,0,1),'#666',28,0)}
 else if(S.id===3){header('SEPARATION');title('EXPANDING OR CONTRACTING?');
   chart(C,X[1]||32,null,{});legend(1460,280);let mx=Z;for(let i=Z;i<(X[1]||32);i++)if(Math.abs(MD.macd[i]-MD.macds[i])>Math.abs(MD.macd[mx]-MD.macds[mx]))mx=i;
   sep(mx,GRN,'spread = expanding',clamp((u-0.8)/0.6,0,1));sep((X[1]||32)-1,RED,'squeezing = contracting',clamp((u-2.6)/0.6,0,1))}
 else if(S.id===4){header('WHERE THE CROSS HAPPENS');title('BELOW ZERO VS. ABOVE ZERO');
   chart(C,Z+10,null,{});legend(1460,280);cx(X[0],GRN,clamp((u-0.8)/0.6,0,1));note('bullish cross below zero\n= earlier stage of recovery',C.bx(X[0])+40,C.my0+26,clamp((u-1.2)/0.6,0,1),GRN,28,0);
   const q=clamp((u-LT(4,0)-4)/0.6,0,1);if(q>0){x.save();x.globalAlpha=q*.12;x.fillStyle=GRN;x.fillRect(C.bx(Z),C.my0-6,C.bx(Z+10)-C.bx(Z),C.my(0)-C.my0+6);x.restore();note('above zero = more established',C.bx(Z)+10,C.my0+26,q,GRN,28,0)}}
 else if(S.id===5){header('IN A HEALTHY PULLBACK');title('A TEMPORARY CROSS ISN\'T A REVERSAL');
   chart(C,(X[1]||32)-2+ease(u/4)*((X[2]||39)+5-(X[1]||32)+2),null,{grow:true});legend(1460,280);
   cx(X[1],RED,clamp((u-2)/0.6,0,1));note('temporary bearish cross',C.bx(X[1])-330,C.my0+28,clamp((u-2.4)/0.6,0,1),RED,28,0);
   cx(X[2],GRN,clamp((u-LT(5,1))/0.6,0,1));note('strengthening again',C.bx(X[2])+30,C.my0+28,clamp((u-LT(5,1)+0.3)/0.6,0,1),GRN,28,0);
   sticky([['CHECK WITH','28px PM'],['Rainbow + both VWAPs','27px PH'],['still supportive?','27px PH']],1460,600,320,160,clamp((u-LT(5,1)+0.5)/1,0,1),0.04)}
 else if(S.id===6){header('A REVERSAL LOOKS DIFFERENT');title('CROSSES, KEEPS FALLING, THROUGH ZERO');
   chart(C,(X[2]||39)+5+ease(u/3)*(N-1-(X[2]||39)-5),null,{grow:true});legend(1460,280);
   cx(X[3],RED,clamp((u-2.4)/0.6,0,1));circ(C.bx(Z2),C.my(0),22,clamp((u-3.4)/0.6,0,1),RED);note('through zero',C.bx(Z2)-140,C.my(0)+44,clamp((u-3.8)/0.6,0,1),RED,28,0);
   note('...while the Rainbow and structure turn too',C.bx(X[3])-260,C.py(Math.max(...MD.h))-14,clamp((u-4.5)/0.6,0,1),RED,30,0)}
 else if(S.id===9){closing(u,['SEPARATION SHOWS STRENGTH.','CONTRACTION ASKS A QUESTION.','NO SINGLE CROSS IS A RULE.'],1,LT(9,1))}
 if(S.id>=2&&S.id<=6)disclaim();
 caption(t);}
