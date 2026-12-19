const OB=DATA.orib, FB=DATA.fail, N=OB.c.length, NYC='#1F6B6B';
const C=mkChart(OB,{x0:150,x1:1390,py0:250,py1:800,panels:true,keys:[]});const O16=sliceD(OB,0,16),C16=mkChart(O16,{x0:150,x1:1390,py0:250,py1:800,panels:true,keys:[],pad:0.25});
const hi=(D,a,b)=>Math.max(...D.h.slice(a,b)), lo=(D,a,b)=>Math.min(...D.l.slice(a,b));
const tm=i=>{const m=570+i*5;return Math.floor(m/60)+':'+String(m%60).padStart(2,'0')};
function box(M,a,b,D,col,lab,p){if(p<=0)return;const X0=M.bx(a)-M.BW/2,X1=M.bx(b-1)+M.BW/2,Y0=M.py(hi(D,a,b))-10,Y1=M.py(lo(D,a,b))+10;x.save();x.globalAlpha=p;x.fillStyle=col;x.globalAlpha=p*.12;x.fillRect(X0,Y0,X1-X0,Y1-Y0);x.globalAlpha=p;x.strokeStyle=col;x.lineWidth=3;x.setLineDash([8,6]);x.strokeRect(X0,Y0,X1-X0,Y1-Y0);x.restore();note(lab,X0,Y0-14,p,col,30,0)}
function mini(D,X,Y,W,H,lab,col,p,txt){if(!card(X,Y,W,H,p,col))return;x.save();x.globalAlpha=p;x.fillStyle=INK;x.font='34px PM';x.fillText(lab,X+24,Y+56);const M=mkChart(D,{x0:X+30,x1:X+W-140,py0:Y+90,py1:Y+H-40,keys:[]});chart(M,D.c.length-1,null,{keys:['e24','e13','e8','e5'],vwap:false,noaxis:true});
  level(M,hi(D,0,12),NYC,'IBH',1,[10,8],4,X+30,X+W-140);level(M,lo(D,0,12),NYC,'IBL',1,[10,8],4,X+30,X+W-140);x.restore();note(txt,X+24,Y+H+44,p,col,32,0)}
function draw(t){base();const S=scene(t),u=S.u,Dd=S.D;
 if(S.id===1){titleScene(u,'LESSON 9 · RANGES THAT FORM FRESH','OPENING RANGE','& INITIAL BALANCE','The first 15 and 60 minutes');}
 else if(S.id===2){header('OPENING RANGE');title('THE FIRST 15 MINUTES');
   chart(C16,Math.min(11,2+ease(u/2)*9),null,{grow:true});legend(1460,280);
   box(C16,0,3,OB,INK,'first 15 min (3 candles)',clamp((u-2.3)/0.6,0,1));
   const p=clamp((u-4)/0.6,0,1);level(C16,hi(OB,0,3),INK,'ORH',p,null,4);level(C16,lo(OB,0,3),INK,'ORL',p,null,4);note('solid black lines',C.bx(5),C.py(hi(OB,0,3))-24,clamp((u-4.6)/0.6,0,1),INK,32,0)}
 else if(S.id===3){header('INITIAL BALANCE');title('THE FIRST 60 MINUTES');
   chart(C16,11,null,{});legend(1460,280);level(C16,hi(OB,0,3),INK,'ORH',0.5,null,3);level(C16,lo(OB,0,3),INK,'ORL',0.5,null,3);
   box(C16,0,12,OB,NYC,'first 60 min (12 candles)',clamp((u-0.8)/0.6,0,1));const p=clamp((u-2.4)/0.6,0,1);level(C16,hi(OB,0,12),NYC,'IBH',p,[12,8],4);level(C16,lo(OB,0,12),NYC,'IBL',p,[12,8],4);
   note('dotted, in the session\'s color',C.bx(13),C.py(lo(OB,0,12))+50,clamp((u-3)/0.6,0,1),NYC,32,0)}
 else if(S.id===4){header('DEVELOPING, THEN LOCKED');title('NOT FINAL UNTIL THE WINDOW CLOSES');
   const k=Math.min(11,Math.floor(clamp(u/(LT(4,1)-0.5),0,1)*11)), locked=u>=LT(4,1)-0.3;chart(C16,k,null,{});legend(1460,280);
   level(C16,hi(OB,0,k+1),NYC,locked?'IBH':'IBH*',1,[12,8],4);level(C16,lo(OB,0,k+1),NYC,locked?'IBL':'IBL*',1,[12,8],4);
   x.save();x.fillStyle='#fff';rr(1450,620,340,150,14);x.fill();x.strokeStyle=locked?GRN:RED;x.lineWidth=4;x.stroke();x.fillStyle=INK;x.font='46px PM';x.fillText(tm(k+1),1480,690);x.fillStyle=locked?GRN:RED;x.font='32px PM';x.fillText(locked?'LOCKED':'* DEVELOPING',1480,745);x.restore();
   note('* = still developing',C.bx(1),C.py(hi(OB,0,12))-40,clamp((u-1)/0.6,0,1)*(locked?0:1),RED,32,0)}
 else if(S.id===5){header('AFTER IT LOCKS');title('BREAKOUT OR FAILED BREAKOUT');
   mini(OB,110,240,830,540,'BREAKOUT HOLDS',GRN,ease((u-0.4)/0.6),'leaves the range and holds');mini(FB,980,240,830,540,'FAILED BREAKOUT',RED,ease((u-Dd*0.3)/0.6),'pokes out, comes back inside');
   sticky([['JUDGE IT WITH','28px PM'],['closes · Rainbow · RSI · MACD','26px PH']],690,820,520,100,clamp((u-LT(5,1))/1,0,1),0.01)}
 else if(S.id===6){header('CARRIED INTO NEW YORK');title('ASIA AND LONDON RANGES');
   chart(C,N-1,null,{});legend(1460,280);const p=clamp((u-0.6)/0.6,0,1);
   level(C,101.65,'#8A6D1F','LDN IBH',p,[12,8],4);level(C,99.25,'#6B3FA0','ASIA IBL',clamp((u-1.4)/0.6,0,1),[12,8],4);
   note('earlier sessions\' ranges, carried as reference lines',C.bx(2),C.py(101.65)-24,clamp((u-2)/0.6,0,1),'#8A6D1F',32,0)}
 else if(S.id===9){closing(u,['A RANGE IS NOT FINAL','UNTIL ITS WINDOW','CLOSES.'],0,LT(9,1))}
 if(S.id>=2&&S.id<=6)disclaim();
 caption(t);}
