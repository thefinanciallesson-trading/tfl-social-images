const REV=DATA.rev;
const W0=48,WS=sliceD(REV,W0,REV.wick+1),WI=REV.wick-W0;const wk=mkChart(WS,{x0:150,x1:1300,py0:260,py1:780,keys:['e8']});
function draw(t){base();const S=scene(t),u=S.u,Dd=S.D;
 if(S.id===1){titleScene(u,'LESSON 2 · THE BUILDING BLOCK','THE 5-MINUTE','CANDLE','Open, high, low, close');
   const p=ease((u-1)/1);if(p>0){x.save();x.globalAlpha=p;const py=v=>760-(v-98)*70;candle(1450,100,105.6,98.6,104.2,py,110,6);x.restore()}}
 else if(S.id===2){header('ANATOMY');title('FOUR PRICES, ONE CANDLE');
   const py=v=>790-(v-98)*72, X=620;candle(X,100,105.8,98.6,104.2,py,170,6);
   const L=[['HIGH',105.8,0],['CLOSE',104.2,0.6],['OPEN',100,1.2],['LOW',98.6,1.8]];
   L.forEach(([n,v,d])=>{const p=clamp((u-0.5-d)/0.5,0,1);if(p<=0)return;x.save();x.globalAlpha=p;x.strokeStyle=INK;x.lineWidth=2.5;x.setLineDash([8,6]);x.beginPath();x.moveTo(X+100,py(v));x.lineTo(X+260,py(v));x.stroke();x.setLineDash([]);x.fillStyle=INK;x.font='40px PM';x.fillText(n,X+275,py(v)+14);x.restore()});
   const b=clamp((u-LT(2,1))/0.6,0,1);if(b>0){x.save();x.globalAlpha=b;x.strokeStyle=BLU;x.lineWidth=4;x.beginPath();x.moveTo(X-120,py(104.2));x.lineTo(X-140,py(104.2));x.lineTo(X-140,py(100));x.lineTo(X-120,py(100));x.stroke();x.restore();note('BODY\nopen to close',X-430,py(102.6),b,BLU,40)}
   const w=clamp((u-LT(2,2))/0.6,0,1);if(w>0){arrow(X-260,py(105.6)-10,X-12,py(105.3),w,RED);arrow(X-260,py(98.6)+30,X-12,py(99.0),w,RED);note('WICKS',X-420,py(105.6),w,RED,40);note('how far price\ntraveled, then\ncame back',X-440,py(98.4)+10,w,RED,30)}
   sticky([['1 CANDLE','34px PM'],['= 5 minutes','32px PH'],['of trading','32px PH']],1420,280,300,170,clamp((u-1)/0.8,0,1),0.04)}
 else if(S.id===3){header('COLORS');title('GREEN OR RED?');
   const py=v=>780-(v-98)*70;const p1=ease((u-0.4)/0.6),p2=ease((u-LT(3,1))/0.6);
   if(p1>0){x.save();x.globalAlpha=p1;candle(560,100,105,99.2,104,py,160,6);arrow(380,py(100),380,py(104),clamp((u-0.8)/0.6,0,1),GRN);note('closed HIGHER\nthan it opened',280,py(98.5)+40,p1,GRN,38);x.fillStyle=INK;x.font='32px PH';x.fillText('open',290,py(100)+10);x.fillText('close',285,py(104)+10);x.restore()}
   if(p2>0){x.save();x.globalAlpha=p2;candle(1260,104,104.8,99,100,py,160,6);arrow(1080,py(104),1080,py(100),clamp((u-LT(3,1)-0.4)/0.6,0,1),RED);note('closed LOWER\nthan it opened',980,py(98.5)+40,p2,RED,38);x.fillStyle=INK;x.font='32px PH';x.fillText('open',990,py(104)+10);x.fillText('close',985,py(100)+10);x.restore()}
   note('green = hollow   ·   red = filled',1460,300,clamp((u-LT(3,1)-1)/0.6,0,1),INK,34,0)}
 else if(S.id===4){header('FORMING VS. COMPLETED');title('IS IT DONE YET?');
   const py=v=>780-(v-98)*70, X=760, T=clamp(u/(LT(4,1)+0.5),0,1);const path=k=>100+1.6*Math.sin(k*9)+2.2*k-0.9*Math.sin(k*23);
   let hi=100,lo=100;for(let k=0;k<=T;k+=0.004){const v=path(k);hi=Math.max(hi,v);lo=Math.min(lo,v)}const c=path(T);
   candle(X,100,hi,lo,c,py,170,6);
   const left=Math.max(0,300*(1-T));const mm=Math.floor(left/60),ss=String(Math.floor(left%60)).padStart(2,'0');
   x.save();x.strokeStyle=INK;x.lineWidth=5;x.beginPath();x.arc(1450,420,110,0,7);x.stroke();x.fillStyle=T<1?RED:GRN;x.beginPath();x.moveTo(1450,420);x.arc(1450,420,100,-Math.PI/2,-Math.PI/2+Math.PI*2*T);x.closePath();x.globalAlpha=.25;x.fill();x.globalAlpha=1;
   x.fillStyle=INK;x.font='54px PM';x.textAlign='center';x.fillText(T<1?`${mm}:${ss}`:'0:00',1450,440);x.font='30px PH';x.fillText(T<1?'left in this candle':'candle complete',1450,580);x.textAlign='left';x.restore();
   if(T<1)note('still forming...\ncan change shape',X+150,py(hi)-20,1,RED,36);
   const st=clamp((u-LT(4,1)-0.6)/0.4,0,1);if(st>0){x.save();x.globalAlpha=st;x.translate(1450,700);x.rotate(-0.08);x.scale(1.4-0.4*st,1.4-0.4*st);x.strokeStyle=GRN;x.lineWidth=6;rr(-190,-50,380,100,12);x.stroke();x.fillStyle=GRN;x.font='50px PM';x.textAlign='center';x.fillText('COMPLETED',0,18);x.restore();note('the close is final',X+150,py(c)-10,st,GRN,38)}}
 else if(S.id===5){header('WHY THE CLOSE MATTERS');title('A WICK CAN COME RIGHT BACK');
   chart(wk,WI,['e8'],{keys:['e8'],orange:true,vwap:false});
   const W=WI,REVs=WS;circ(wk.bx(W),wk.py(WS.l[W])+4,30,clamp((u-1)/0.6,0,1));note('wick poked through\nthe orange line...',wk.bx(W)-420,700,clamp((u-1.5)/0.6,0,1));arrow(wk.bx(W)-200,690,wk.bx(W)-30,wk.py(WS.l[W])+30,clamp((u-1.8)/0.6,0,1));
   circ(wk.bx(W),wk.py(WS.c[W]),22,clamp((u-LT(5,1))/0.6,0,1),GRN);note('...but the close\nsettled above it',wk.bx(W)-600,wk.py(WS.c[W])-30,clamp((u-LT(5,1)-0.4)/0.6,0,1),GRN);arrow(wk.bx(W)-380,wk.py(WS.c[W])-40,wk.bx(W)-34,wk.py(WS.c[W])-6,clamp((u-LT(5,1)-0.6)/0.6,0,1),GRN);
   legend(1460,300,['e8']);sticky([['LATER:','30px PM'],['wick vs. body is a','30px PH'],['key trade-','30px PH'],['management clue','30px PH']],1450,560,320,220,clamp((u-LT(5,1)-1.5)/1,0,1),0.04);disclaim(860)}
 else if(S.id===6){header('READING A GROUP');title('CANDLES TELL A STORY');
   const G=[['CLOSES STEPPING HIGHER',GRN,[[100,100.6,99.8,100.5],[100.5,101.1,100.3,100.9],[100.9,101.4,100.7,101.3],[101.3,101.9,101.1,101.7],[101.7,102.2,101.5,102.1],[102.1,102.6,101.9,102.5]]],
            ['BODIES GROWING',BLU,[[100,100.3,99.9,100.2],[100.2,100.6,100.1,100.5],[100.5,101.2,100.4,101.1],[101.1,102.1,101,101.9],[101.9,103.1,101.8,102.9],[102.9,104.2,102.7,104]]],
            ['OVERLAPPING RANGE','#777',[[100.4,100.9,99.9,100.1],[100.1,100.8,99.8,100.6],[100.6,100.9,99.9,100.2],[100.2,100.7,99.8,100.5],[100.5,100.9,100,100.3],[100.3,100.8,99.9,100.6]]]];
   G.forEach(([nm,col,cs],i)=>{const p=ease((u-0.4-i*Dd*0.22)/0.6);const X=110+i*590;if(!card(X,250,540,520,p,col))return;x.save();x.globalAlpha=p;x.fillStyle=INK;x.font='32px PM';x.fillText(nm,X+24,310);
     const lo=Math.min(...cs.map(c=>c[2]))-0.3,hi=Math.max(...cs.map(c=>c[1]))+0.3,py=v=>740-(v-lo)/(hi-lo)*380;cs.forEach((c,j)=>candle(X+80+j*76,c[0],c[1],c[2],c[3],py,40,3));x.restore()});
 }
 else if(S.id===9){closing(u,['A WICK SHOWS WHERE PRICE WENT.','THE CLOSE SHOWS','WHERE IT SETTLED.'],2,LT(9,1))}
 caption(t);}
