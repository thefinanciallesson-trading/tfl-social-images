const SS=DATA.sess, N=SS.c.length, NY=54;
const C=mkChart(SS,{x0:150,x1:1390,py0:250,py1:800,panels:true,keys:['vwap','cyL','cyN']});
const tod=i=>{const m=300+i*5;const h=Math.floor(m/60),mm=String(m%60).padStart(2,'0');return (h>12?h-12:h)+':'+mm+(h>=12?' PM':' AM')};
function cyan(key,upto,lab,p){if(p<=0)return;x.save();x.globalAlpha=p;cline(C,key,C.py,upto,CYAN,4);x.restore();let s=0;while(SS[key][s]==null)s++;const i=Math.min(upto,N-1);if(lab&&i>=s){x.save();x.globalAlpha=p;x.font='22px PM';const tw=x.measureText(lab).width;x.fillStyle=CYAN;rr(C.bx(i)+10,C.py(SS[key][i])-15,tw+16,30,7);x.fill();x.fillStyle='#fff';x.fillText(lab,C.bx(i)+18,C.py(SS[key][i])+8);x.restore()}}
function draw(t){base();const S=scene(t),u=S.u,Dd=S.D;
 if(S.id===1){titleScene(u,'LESSON 7 · THE CYAN LINES','THE SESSION','VWAPS','Asia · London · New York');
   const p=ease((u-1)/1);if(p>0){x.save();x.globalAlpha=p;[['ASIA','#6B3FA0'],['LONDON','#8A6D1F'],['NEW YORK','#1F6B6B']].forEach(([n,c],i)=>{x.fillStyle=c;rr(1180,250+i*120,520,90,16);x.fill();x.fillStyle='#fff';x.font='40px PM';x.fillText(n,1210,308+i*120)});x.restore()}}
 else if(S.id===2){header('EACH SESSION, ITS OWN VWAP');title('A SEPARATE CLOCK FOR EACH REGION');
   const X0=170,X1=1750,Y=600,hx=h=>X0+((h-18+24)%24)/23*(X1-X0);
   x.strokeStyle=INK;x.lineWidth=4;x.beginPath();x.moveTo(X0,Y);x.lineTo(X1,Y);x.stroke();
   [[18,'6 PM'],[21,'9 PM'],[0,'12 AM'],[3,'3 AM'],[6,'6 AM'],[9,'9 AM'],[12,'12 PM'],[15,'3 PM'],[17,'5 PM']].forEach(([h,s])=>{const X=hx(h);x.fillStyle=INK;x.fillRect(X-2,Y-12,4,24);x.font='26px PH';x.textAlign='center';x.fillText(s,X,Y+50);x.textAlign='left'});
   const B=[['ASIA','7 PM – 1:30 AM',19,25.5,'#6B3FA0',0],['LONDON','3 AM – 11:30 AM',27,35.5,'#8A6D1F',1],['NEW YORK','9:30 AM – 4 PM',33.5,40,'#1F6B6B',2]];
   B.forEach(([n,tm,a,b,c,k])=>{const p=clamp((u-LT(2,1)-k*1.2)/0.6,0,1);if(p<=0)return;const xa=X0+(a-18)/23*(X1-X0),xb=X0+(b-18)/23*(X1-X0),yy=Y-110-k*95;x.save();x.globalAlpha=p;x.fillStyle=c;rr(xa,yy,xb-xa,78,12);x.fill();x.fillStyle='#fff';x.font='30px PM';x.fillText(n,xa+14,yy+36);x.font='24px PH';x.fillText(tm,xa+14,yy+66);x.restore()});
   note('winter Eastern times · they shift with daylight saving',X0,Y+130,clamp((u-LT(2,2))/0.6,0,1),RED,36,0)}
 else if(S.id===3){header('ON THE CHART');title('PINK PLUS ONE OR TWO CYAN LINES');
   chart(C,N-1,['vwap'],{keys:['e24','e13','e8','e5']});cyan('cyL',N-1,'LONDON VWAP',clamp((u-1)/0.6,0,1));cyan('cyN',N-1,'NY VWAP',clamp((u-2.5)/0.6,0,1));legend(1460,280,['vwap','cy'],true);
   x.save();x.globalAlpha=clamp((u-2.5)/0.6,0,1)*0.6;x.strokeStyle='#1F6B6B';x.setLineDash([8,8]);x.lineWidth=2;x.beginPath();x.moveTo(C.bx(NY),245);x.lineTo(C.bx(NY),805);x.stroke();x.restore();note('NY open 9:30',C.bx(NY)+8,262,clamp((u-2.5)/0.6,0,1),'#1F6B6B',28,0)}
 else if(S.id===4){header('THE OVERLAP');title('TWO CYAN LINES AT ONCE');
   chart(C,N-1,['vwap'],{keys:['e24','e13','e8','e5']});cyan('cyL',N-1,'LONDON VWAP',1);cyan('cyN',N-1,'NY VWAP',1);legend(1460,280,['vwap','cy'],true);
   const p=clamp((u-0.8)/0.6,0,1);if(p>0){x.save();x.globalAlpha=p*.1;x.fillStyle=CYAN;x.fillRect(C.bx(NY),245,C.bx(N-1)-C.bx(NY)+20,560);x.restore()}
   note('London + New York overlap:\nread the labels',C.bx(30),C.py(Math.max(...SS.h.slice(NY)))-90,p,'#1F6B6B',34,0)}
 else if(S.id===5){header('MIXED SIGNALS');title('WHEN THEY DISAGREE');
   chart(C,N-1,['vwap'],{keys:['e24','e13','e8','e5']});cyan('cyN',N-1,'NY VWAP',1);cyan('cyL',N-1,'LONDON VWAP',0.35);legend(1460,280,['vwap','cy'],true);
   const i=N-1;circ(C.bx(i),C.py(SS.c[i]),24,clamp((u-LT(5,1))/0.6,0,1));
   note('above NY VWAP',C.bx(i)-300,C.py(SS.cyN[i])+70,clamp((u-LT(5,1)-0.6)/0.6,0,1),'#1F6B6B',32,0);note('below pink Futures VWAP',C.bx(i)-400,C.py(SS.vwap[i])-24,clamp((u-LT(5,1)-1.2)/0.6,0,1),PINK,32,0);
   sticky([['DISAGREE =','30px PM'],['MORE ANALYSIS','30px PM'],['not an automatic decision','25px PH']],1450,610,340,160,clamp((u-LT(5,1))/1,0,1),0.04)}
 else if(S.id===6){header('COMING UP');title('CROSSOVERS WITH CYAN TOO');
   chart(C,N-1,['e24','e5'],{keys:['e24','e13','e8','e5'],vwap:false});cyan('cyN',N-1,'NY VWAP',1);legend(1460,280,['e5','e24','cy'],true);
   let k=-1;for(let i=NY+2;i<N;i++){if((SS.e24[i]-SS.cyN[i])*(SS.e24[i-1]-SS.cyN[i-1])<0){k=i;break}}if(k<0)for(let i=NY+2;i<N;i++){if((SS.e5[i]-SS.cyN[i])*(SS.e5[i-1]-SS.cyN[i-1])<0){k=i;break}}
   if(k>0){circ(C.bx(k),C.py(SS.cyN[k]),26,clamp((u-1)/0.6,0,1));note('evaluate each\nactive VWAP on its own',C.bx(k)-420,C.py(SS.cyN[k])+90,clamp((u-1.6)/0.6,0,1),RED,32,0)}}
 else if(S.id===9){closing(u,['PINK IS THE WHOLE','FUTURES SESSION.','CYAN IS EACH REGION.'],2,LT(9,1))}
 if(S.id>=3&&S.id<=6)disclaim();
 caption(t);}
