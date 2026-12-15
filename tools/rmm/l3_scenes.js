const TU=DATA.turn, DN=DATA.down, CH=DATA.chop;
const F3=['e13','e8','e5'];
const tc=mkChart(TU,{x0:150,x1:1390,py0:250,py1:800,keys:F3});
const dc=mkChart(DN,{x0:150,x1:1390,py0:250,py1:800,keys:F3});
const cc=mkChart(CH,{x0:150,x1:1390,py0:250,py1:560,ry0:600,ry1:690,my0:725,my1:810,panels:true,keys:F3,pad:0.12,mr:0.3});
const pk=TU.c.indexOf(Math.max(...TU.c.slice(20,40)));
function stackLab(C,D,i,items,t0,u,shift=0){const ys=items.map(([k])=>C.py(D[k][i]));const order=ys.map((y,j)=>[y,j]).sort((a,b)=>a[0]-b[0]);const mid=ys.reduce((a,b)=>a+b)/ys.length;const X=C.bx(i)+90;
  order.forEach(([y,j],r)=>{const p=clamp((u-t0-r*0.6)/0.6,0,1);if(p<=0)return;const ty=mid+shift+(r-1)*52;const [k,txt,col]=items[j];x.save();x.globalAlpha=p;x.strokeStyle=col;x.lineWidth=2.5;x.beginPath();x.moveTo(C.bx(i)+6,y);x.lineTo(X-10,ty-10);x.stroke();x.fillStyle=col;x.font='700 36px CV';x.fillText(txt,X,ty);x.restore()})}
function lab(C,D,i,k,txt,col,p,dy=0){if(p<=0)return;note(txt,C.bx(i)+16,C.py(D[k][i])+8+dy,p,col,30,0)}
function draw(t){base();const S=scene(t),u=S.u,Dd=S.D;
 if(S.id===1){titleScene(u,'LESSON 3 · THE FAST LINES','THE FAST','EMAS','Red 5 · Orange 8 · Yellow 13');
   x.save();x.globalAlpha=clamp((u-1)/1,0,1);x.translate(1150,170);x.scale(.55,.55);chart(mkChart(TU,{x0:0,x1:1200,py0:100,py1:800,keys:F3}),clamp((u-1)/5,0,1)*(TU.c.length-1),null,{keys:F3,vwap:false,noaxis:true,scale:1.6});x.restore()}
 else if(S.id===2){header('WHAT AN EMA IS');title('AN AVERAGE OF RECENT CLOSES');
   const n=14,D=sliceD(TU,0,n),C=mkChart(D,{x0:150,x1:1000,py0:260,py1:780,keys:['e5']});
   chart(C,n-1,null,{keys:[],vwap:false});
   const p=clamp((u-1)/0.6,0,1);for(let i=n-5;i<n;i++){x.save();x.globalAlpha=p;x.fillStyle=BLU;x.beginPath();x.arc(C.bx(i),C.py(D.c[i]),9,0,7);x.fill();x.restore()}
   if(p>0){x.save();x.globalAlpha=p;x.strokeStyle=BLU;x.lineWidth=3;x.setLineDash([8,6]);rr(C.bx(n-5)-30,C.py(Math.max(...D.h.slice(n-5)))-30,C.bx(n-1)-C.bx(n-5)+60,C.py(Math.min(...D.l.slice(n-5)))-C.py(Math.max(...D.h.slice(n-5)))+60,12);x.stroke();x.restore();note('last 5 closes',C.bx(n-5)-10,C.py(Math.max(...D.h.slice(n-5)))-50,p,BLU,32,0)}
   const q=clamp((u-LT(2,1))/1.2,0,1);if(q>0)cline(C,'e5',C.py,Math.floor(q*(n-1)),EC.e5,5);
   const w=clamp((u-2.5)/0.6,0,1);if(card(1080,260,700,480,w,'#999')){x.save();x.globalAlpha=w;x.fillStyle=INK;x.font='32px PM';x.fillText('MORE WEIGHT ON NEWEST',1110,320);
     const H=[60,85,115,155,210];H.forEach((h,i)=>{x.fillStyle=i===4?RED:'#C9C3B5';x.fillRect(1140+i*120,680-h,80,h)});x.fillStyle=INK;x.font='28px PH';x.fillText('oldest',1130,720);x.fillText('newest',1600,720);x.restore()}}
 else if(S.id===3){header('SPEED');title('FEWER CANDLES = FASTER LINE');
   chart(tc,24+ease(u/(Dd*.6))*(TU.c.length-25),null,{keys:F3,vwap:false,grow:true});legend(1460,300,F3);
   const e=Math.min(TU.c.length-1,Math.floor(24+ease(u/(Dd*.6))*(TU.c.length-25)));
   note('red 5: hugs price',tc.bx(10),tc.py(TU.h[16])-60,clamp((u-Dd*.35)/0.6,0,1),EC.e5,34,0);
   note('yellow 13: smoother',tc.bx(18),tc.py(TU.e13[22])+110,clamp((u-Dd*.65)/0.6,0,1),'#B08A00',34,0)}
 else if(S.id===4){header('RED 5 EMA');title('THE EARLIEST MOMENTUM REFERENCE');
   chart(tc,TU.c.length-1,['e5'],{keys:F3,vwap:false});legend(1460,300,['e5']);
   let tr=pk;for(let i=pk;i<TU.c.length-1;i++){if(TU.e5[i+1]<TU.e5[i]){tr=i;break}}
   circ(tc.bx(tr+1),tc.py(TU.e5[tr+1]),30,clamp((u-1.5)/0.6,0,1));note('red turns first',tc.bx(tr+1)+40,tc.py(TU.e5[tr+1])-50,clamp((u-2)/0.6,0,1))}
 else if(S.id===5){header('ORANGE 8 EMA');title('STEADIER MOMENTUM');
   chart(tc,TU.c.length-1,['e8'],{keys:F3,vwap:false,orange:true});legend(1460,300,['e8']);
   sticky([['LATER IN THE SERIES:','28px PM'],['a completed close','30px PH'],['beyond orange is','30px PH'],['the normal exit','30px PH']],1450,620,340,220,clamp((u-LT(5,0)-2)/1,0,1),0.04,'#FFE9A8')}
 else if(S.id===6){header('YELLOW 13 EMA');title('SHORT-TERM ORGANIZATION');
   const i=Math.min(pk-2,TU.c.length-1);chart(tc,pk+1,null,{keys:F3,vwap:false});legend(1460,300,F3);
   const p=clamp((u-2)/0.6,0,1);if(p>0){x.save();x.globalAlpha=p;x.strokeStyle=INK;x.lineWidth=3;x.beginPath();x.moveTo(tc.bx(i),tc.py(TU.e5[i])-14);x.lineTo(tc.bx(i),tc.py(TU.e13[i])+14);x.stroke();x.restore()}
   stackLab(tc,TU,i,[['e5','1  red on top',EC.e5],['e8','2  orange',EC.e8],['e13','3  yellow','#B08A00']],2,u);
   note('stacked for an uptrend',tc.bx(1),330,clamp((u-4)/0.6,0,1),GRN,42,0)}
 else if(S.id===7){header('IN A DOWNTREND');title('THE ORDER FLIPS');
   chart(dc,DN.c.length-1,null,{keys:F3,vwap:false});legend(1460,300,F3);
   stackLab(dc,DN,DN.c.length-10,[['e13','yellow on top','#B08A00'],['e8','orange',EC.e8],['e5','red on the bottom',EC.e5]],1,u,-190)}
 else if(S.id===8){header('EARLY = NOISY');title('IN CHOP, FAST LINES FLIP');
   chart(cc,CH.c.length-1,null,{keys:F3});legend(1460,300,[...F3,'vwap']);
   note('red, orange, yellow crossing back and forth',cc.bx(3),cc.py(Math.max(...CH.h))-30,clamp((u-1)/0.6,0,1),RED,32,0);
   note('RSI drifting around 50',cc.bx(24),cc.ry(80),clamp((u-2.5)/0.6,0,1),'#7B3FBF',28,0);note('MACD flat near zero',cc.bx(24),cc.my(0.22),clamp((u-3.5)/0.6,0,1),'#1E66D0',28,0);
   sticky([['ALWAYS NEEDS','30px PM'],['CONTEXT','30px PM']],1450,620,300,130,clamp((u-5)/1,0,1),0.04);disclaim(860)}
 else if(S.id===9){closing(u,['RED REACTS FIRST.','ORANGE IS YOUR EXIT LINE.','YELLOW SHOWS ORDER.'],1,LT(9,1))}
 if(S.id>=3&&S.id<=7)disclaim(860);
 caption(t);}
