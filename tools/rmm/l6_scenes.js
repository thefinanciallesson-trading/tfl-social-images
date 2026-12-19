const AC=DATA.accept, N=AC.c.length, SPL=38;
const C=mkChart(AC,{x0:150,x1:1390,py0:250,py1:800,panels:true,keys:['vwap']});
function draw(t){base();const S=scene(t),u=S.u,Dd=S.D;
 if(S.id===1){titleScene(u,'LESSON 6 · THE PINK LINE','THE FUTURES','VWAP','Volume-weighted average price');
   x.save();x.globalAlpha=clamp((u-1)/1,0,1);const M=mkChart(AC,{x0:1080,x1:1800,py0:260,py1:640,keys:['vwap']});chart(M,clamp((u-1)/5,0,1)*(N-1),['vwap'],{keys:['e24','e13','e8','e5'],noaxis:true});x.restore()}
 else if(S.id===2){header('WHAT VWAP IS');title('AN AVERAGE WEIGHTED BY VOLUME');
   const P=[[101.2,20],[101.0,35],[100.8,90],[100.6,160],[100.4,70],[100.2,25]];const py=v=>760-(v-100)*380;
   P.forEach(([pr,vol],i)=>{const p=clamp((u-0.5-i*0.25)/0.4,0,1);if(p<=0)return;x.save();x.globalAlpha=p;x.fillStyle='#C9C3B5';x.fillRect(420,py(pr)-30,vol*3*p,56);x.fillStyle=INK;x.font='30px PH';x.textAlign='right';x.fillText(pr.toFixed(1),400,py(pr)+10);x.textAlign='left';x.restore()});
   x.fillStyle='#777';x.font='28px PH';x.fillText('volume traded at each price',420,245);
   const simple=100.7, vw=P.reduce((a,b)=>a+b[0]*b[1],0)/P.reduce((a,b)=>a+b[1],0);const q=clamp((u-LT(2,1))/0.6,0,1);
   if(q>0){level({R:{x0:300},py},simple,'#999','simple average',q,[10,8],3,300,1000);level({R:{x0:300},py},vw,PINK,'VWAP',q,null,5,300,1000);note('leans toward\nheavy volume',1170,py(vw)+60,clamp((u-LT(2,1)-0.8)/0.6,0,1),PINK,40,0)}}
 else if(S.id===3){header('IT RESETS');title('A FRESH START EVERY SESSION');
   const X0=170,X1=1750,Y=520;x.strokeStyle=INK;x.lineWidth=4;x.beginPath();x.moveTo(X0,Y);x.lineTo(X1,Y);x.stroke();
   const T=['6 PM','9 PM','12 AM','3 AM','6 AM','9 AM','12 PM','3 PM','5 PM'];T.forEach((s,i)=>{const X=X0+i*(X1-X0)/8;x.fillStyle=INK;x.fillRect(X-2,Y-14,4,28);x.font='28px PH';x.textAlign='center';x.fillText(s,X,Y+56);x.textAlign='left'});
   const p=clamp((u-1)/(Dd-3),0,1);x.save();x.strokeStyle=PINK;x.lineWidth=7;x.beginPath();for(let k=0;k<=p*200;k++){const X=X0+k/200*(X1-X0),yy=Y-120-40*Math.sin(k/30)*Math.exp(-k/120)-20*(1-Math.exp(-k/40));k?x.lineTo(X,yy):x.moveTo(X,yy)}x.stroke();x.restore();
   note('pink VWAP starts here',X0-10,Y-200,clamp((u-0.6)/0.6,0,1),PINK,36,0);note('...and resets at the next session',X1-560,Y+140,clamp((u-Dd*0.7)/0.6,0,1),PINK,36,0);note('Eastern time, futures session',X0,Y+140,clamp((u-1.5)/0.6,0,1),'#777',30,0)}
 else if(S.id===4){header('ABOVE OR BELOW');title('EVIDENCE, NOT A SIGNAL');
   chart(C,SPL-1,['vwap'],{keys:['e24','e13','e8','e5']});legend(1460,280,['vwap']);
   const p=clamp((u-1)/0.6,0,1);note('price above VWAP\n= contextual bullish evidence',C.bx(3),C.py(Math.max(...AC.h))+10,p,GRN,34,0);
   note('below VWAP = contextual bearish evidence',C.bx(3),C.py(Math.min(...AC.l.slice(0,SPL)))+60,clamp((u-2.5)/0.6,0,1),RED,32,0)}
 else if(S.id===5){header('HOW PRICE BEHAVES AROUND IT');title('ACCEPTING OR CHOPPING?');
   const sh=SPL-1+clamp((u-LT(5,1))/2.5,0,1)*(N-SPL);chart(C,sh,null,{grow:true});legend(1460,280);
   const p=clamp((u-0.8)/0.6,0,1);note('closing above, holding = accepting',C.bx(4),C.py(Math.max(...AC.h))+10,p,GRN,34,0);
   const q=clamp((u-LT(5,1)-2.6)/0.6,0,1);if(q>0){let n=0;for(let i=SPL+1;i<N;i++){if((AC.c[i]-AC.vwap[i])*(AC.c[i-1]-AC.vwap[i-1])<0){n++;x.save();x.globalAlpha=q;x.strokeStyle=RED;x.lineWidth=3.5;const X=C.bx(i),Y=C.py(AC.vwap[i]);x.beginPath();x.moveTo(X-9,Y-9);x.lineTo(X+9,Y+9);x.moveTo(X+9,Y-9);x.lineTo(X-9,Y+9);x.stroke();x.restore()}}
     note('crossing back and forth = chop',C.bx(SPL),C.py(Math.min(...AC.l.slice(SPL)))+70,q,RED,34,0);note('RSI near 50',C.bx(SPL+4),C.ry(92),q,'#7B3FBF',28,0);note('MACD flat',C.bx(SPL+4),C.my0+26,q,'#1E66D0',28,0)}}
 else if(S.id===6){header('WHY IT MATTERS HERE');title('THE CROSSOVERS ARE JUDGED AGAINST IT');
   const R2=DATA.rev,M=mkChart(R2,{x0:150,x1:1390,py0:250,py1:800,panels:true,keys:[]});chart(M,R2.exit,['e5','e24','vwap'],{});legend(1460,280,['e5','e24','vwap']);
   circ(M.bx(R2.red),M.py((R2.e5[R2.red]+R2.vwap[R2.red])/2),26,clamp((u-1)/0.6,0,1),EC.e5);circ(M.bx(R2.black),M.py((R2.e24[R2.black]+R2.vwap[R2.black])/2),26,clamp((u-1.8)/0.6,0,1),'#111');
   sticky([['COMING IN PART 3','28px PM'],['red 5 × VWAP','30px PH'],['black 24 × VWAP','30px PH']],1450,610,330,180,clamp((u-2.5)/1,0,1),0.04);
   sticky([['A REFERENCE,','28px PM'],['NOT A PREDICTION','28px PM']],1450,820,330,120,clamp((u-LT(6,1))/1,0,1),-0.03,'#FFE9A8')}
 else if(S.id===9){closing(u,['ABOVE IT, BELOW IT,','OR CHOPPING AROUND IT?','VWAP TELLS THE STORY.'],2,LT(9,1))}
 if(S.id>=4&&S.id<=6)disclaim();
 caption(t);}
