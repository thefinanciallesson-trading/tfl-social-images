const LL=DATA.ll, N=LL.c.length;
const C=mkChart(LL,{x0:150,x1:1390,py0:250,py1:800,panels:true,keys:['e24']});
const PB=[[12,17],[28,33]], CUR=N-1;
const lowIdx=(a,b)=>{let k=a;for(let i=a;i<=b;i++)if(LL.l[i]<LL.l[k])k=i;return k};
function qsticky(lines,p){sticky(lines.map((s,i)=>[s,i===0?'28px PM':'26px PH']),1450,560,370,40+lines.length*34,p,0.03)}
function draw(t){base();const S=scene(t),u=S.u,Dd=S.D;
 if(S.id===1){titleScene(u,'LESSON 12 · BEFORE EVERY DECISION','LOOK','LEFT','You can only see where price has been');
   const p=ease((u-1)/1);if(p>0){x.save();x.globalAlpha=p;x.strokeStyle=INK;x.lineWidth=6;x.beginPath();x.moveTo(1150,640);x.lineTo(1450,330);x.lineTo(1500,330);x.lineTo(1800,640);x.stroke();x.setLineDash([24,20]);x.beginPath();x.moveTo(1475,340);x.lineTo(1475,630);x.stroke();x.setLineDash([]);
     x.fillStyle='rgba(248,244,234,.95)';x.fillRect(1440,250,420,240);x.strokeStyle='#999';x.setLineDash([10,8]);x.strokeRect(1440,250,420,240);x.setLineDash([]);x.fillStyle='#777';x.font='italic 36px CV';x.fillText('the road ahead: hidden',1480,380);x.restore()}}
 else if(S.id===2){header('ASK FIRST');title('WHAT HAS THIS TREND BEEN DOING?');
   chart(C,CUR,null,{hide:false});legend(1600,280);
   qsticky(['LOOK LEFT','· how big, how long?','· higher highs & lows?','· pullback depth?','· which lines held?'],clamp((u-0.8)/1,0,1))}
 else if(S.id===3){header('ASK FIRST');title('WHERE IS PRICE NOW?');
   chart(C,CUR,['e24','e110','e250','vwap','cy'],{});legend(1600,280,['e24','e110','e250','vwap','cy']);
   qsticky(['ALSO CHECK','· black, blue, white','· pink + cyan VWAP','· RSI & MACD resets'],clamp((u-0.8)/1,0,1))}
 else if(S.id===4){header('THE HISTORY');title('EARLIER PULLBACKS HELD NEAR BLACK');
   chart(C,CUR,['e24'],{});legend(1600,280,['e24']);
   PB.forEach(([a,b],j)=>{const k=lowIdx(a,b),p=clamp((u-0.6-j*1.2)/0.6,0,1);circ(C.bx(k),C.py(LL.l[k])+6,26,p,GRN);
     const r=a+(()=>{let m=0;for(let i=a;i<=b;i++)if(LL.rsi[i]<LL.rsi[a+m])m=i-a;return m})();circ(C.bx(r),C.ry(LL.rsi[r]),20,p,'#7B3FBF')});
   note('RSI cooled, then recovered',C.bx(8),C.ry(8),clamp((u-3)/0.6,0,1),'#7B3FBF',30,0);note('MACD contracted, then expanded',C.bx(8),C.my1-12,clamp((u-3.6)/0.6,0,1),'#1E66D0',30,0)}
 else if(S.id===5){header('RIGHT NOW');title('IS THIS PULLBACK NORMAL?');
   chart(C,CUR,null,{});legend(1600,280);PB.forEach(([a,b])=>{const k=lowIdx(a,b);circ(C.bx(k),C.py(LL.l[k])+6,24,1,'rgba(30,138,67,.5)')});
   circ(C.bx(CUR),C.py(LL.l[CUR])+6,28,clamp((u-0.8)/0.6,0,1),BLU);note('similar so far =\nbehavior maintained',C.bx(CUR)-420,C.py(LL.l[CUR])+150,clamp((u-1.5)/0.6,0,1),BLU,32,0)}
 else if(S.id===6){header('THE LIMITS');title('IT DOESN\'T PREDICT');
   chart(C,CUR,null,{});legend(1600,280);const p=clamp((u-0.6)/0.6,0,1);
   if(p>0){x.save();x.globalAlpha=p;x.fillStyle='rgba(248,244,234,.95)';x.fillRect(C.bx(CUR)+C.BW,240,C.R.x1-C.bx(CUR),640);x.restore()}
   sticky([['NEVER USE','30px PM'],['FUTURE CANDLES','30px PM'],['only what you could','27px PH'],['see at that moment','27px PH']],1450,590,340,190,clamp((u-LT(6,1))/1,0,1),0.04)}
 else if(S.id===9){closing(u,['LOOK LEFT','BEFORE EVERY','DECISION.'],0,LT(9,1))}
 if(S.id>=2&&S.id<=6)disclaim();
 caption(t);}
