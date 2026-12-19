const LV0=DATA.lvl, PDH=LV0.PDH, OFF=8, LV=sliceD(LV0,OFF,LV0.c.length), N=LV.c.length, WK=29-OFF, AC1=38-OFF;
const C=mkChart(LV,{x0:150,x1:1390,py0:250,py1:800,panels:true,keys:[]});
const MAP=[['PWH',104.0,'#FF0000',0],['PDH',103.0,'#FFA500',0],['ONH',102.4,'#B87333',0],['VAH',102.0,'#E6C200',1],['VPOC',101.4,'#008000',1],['VAL',100.8,'#0000FF',1],['ONL',100.4,'#B87333',0],['PDL',99.8,'#4B0082',0],['PWL',99.0,'#FFFFFF',0]];
const mpy=v=>860-(v-98.6)*105, MC={R:{x0:200,x1:1500},py:mpy};
function gpath(p){x.save();x.strokeStyle='#888';x.lineWidth=4;x.beginPath();for(let k=0;k<=200*p;k++){const X=210+k/200*1280,v=101.2+1.2*Math.sin(k/18)+0.5*Math.sin(k/5.3)+0.9*Math.sin(k/41);k?x.lineTo(X,mpy(v)):x.moveTo(X,mpy(v))}x.stroke();x.restore()}
function mini(a,b,X,Y,W,H,lab,col,p){if(!card(X,Y,W,H,p,col))return;x.save();x.globalAlpha=p;x.fillStyle=INK;x.font='34px PM';x.fillText(lab,X+24,Y+56);const D=sliceD(LV0,a,b),M=mkChart(D,{x0:X+30,x1:X+W-130,py0:Y+90,py1:Y+H-30,keys:[]});chart(M,D.c.length-1,null,{keys:['e24','e13','e8','e5'],vwap:false,noaxis:true});level(M,PDH,'#FFA500','PDH',1,null,4,X+30,X+W-130);x.restore()}
function draw(t){base();const S=scene(t),u=S.u,Dd=S.D;
 if(S.id===1){titleScene(u,'LESSON 8 · WHERE PRICE REACTED BEFORE','KEY','LEVELS','Prices that mattered before');
   MAP.slice(0,6).forEach(([n,v,c],i)=>level({R:{x0:1150,x1:1650},py:w=>300+i*75+(v-v)},v,c,n,clamp((u-1-i*0.3)/0.5,0,1),null,5,1150,1650))}
 else if(S.id===2){header('THE MAIN LEVELS');title('A MAP OF WHERE PRICE MATTERED');
   MAP.forEach(([n,v,c,g],i)=>{const t0=g===0?0.6+i*0.5:LT(2,1)+ (i-3)*0.6;level(MC,v,c,n,clamp((u-t0)/0.5,0,1),null,n==='VPOC'?7:4,200,1500)});
   note('previous day · previous week · overnight',210,mpy(104.4),clamp((u-0.6)/0.6,0,1),INK,34,0);note('previous day value area',1060,mpy(101.4)-14,clamp((u-LT(2,1))/0.6,0,1),'#008000',30,0)}
 else if(S.id===3){header('HORIZONTAL LINES');title('THEY DON\'T MOVE WITH PRICE');
   MAP.forEach(([n,v,c])=>level(MC,v,c,n,1,null,n==='VPOC'?7:4,200,1500));gpath(clamp(u/(Dd*0.7),0,1));
   sticky([['NOT EMAS','32px PM'],['each one is a place','28px PH'],['to pay attention','28px PH']],1560,600,300,170,clamp((u-Dd*0.5)/1,0,1),0.04)}
 else if(S.id===4){header('TWO THINGS CAN HAPPEN');title('REJECTION OR ACCEPTANCE');
   mini(16,36,110,240,830,560,'REJECTION',RED,ease((u-0.4)/0.6));mini(30,54,980,240,830,560,'ACCEPTANCE',GRN,ease((u-LT(4,1))/0.6));
   note('tests the level, turns away',140,840,clamp((u-1.2)/0.6,0,1),RED,34,0);note('holds beyond it, builds structure',1010,840,clamp((u-LT(4,1)-0.6)/0.6,0,1),GRN,34,0)}
 else if(S.id===5){header('APPROACHING VS. ACCEPTING');title('A WICK IS NOT ACCEPTANCE');
   const t2=LT(5,1);const sh=u<t2?6+ease(u/(t2*0.7))*16:22+ease((u-t2)/3)*(N-23);chart(C,sh,null,{grow:true});level(C,PDH,'#FFA500','PDH',1,null,4,null,C.R.x1-80);legend(1460,280);
   circ(C.bx(WK),C.py(LV.h[WK])-4,26,clamp((u-t2+1.6)/0.6,0,1));note('wick above, closed below',C.bx(WK)+40,C.py(LV.h[WK])-24,clamp((u-t2+1.2)/0.6,0,1),RED,32,0);
   const q=clamp((u-t2-3.2)/0.6,0,1);if(q>0){x.save();x.globalAlpha=q*.12;x.fillStyle=GRN;x.fillRect(C.bx(AC1)-12,C.py(Math.max(...LV.h))-10,C.bx(N-1)-C.bx(AC1)+24,C.py(PDH)-C.py(Math.max(...LV.h))+10);x.restore();note('closes above, holding',C.bx(AC1+2),C.py(PDH)+70,q,GRN,32,0);note('RSI and MACD follow through',C.bx(AC1-2),C.ry(92),q,GRN,28,0)}}
 else if(S.id===6){header('KEEP IT IN PERSPECTIVE');title('REACTION AREAS, NOT TARGETS');
   chart(C,N-1,null,{});level(C,PDH,'#FFA500','PDH',1,null,4,null,C.R.x1-80);legend(1460,280);
   sticky([['POTENTIAL','32px PM'],['REACTION AREAS','32px PM'],['not guaranteed targets','28px PH']],1450,610,340,170,clamp((u-0.5)/1,0,1),0.04)}
 else if(S.id===9){closing(u,['A LEVEL IS A PLACE','TO EVALUATE,','NOT A PREDICTION.'],1,LT(9,1))}
 if(S.id>=4&&S.id<=6)disclaim();
 caption(t);}
