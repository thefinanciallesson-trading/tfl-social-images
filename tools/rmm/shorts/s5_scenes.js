const SP=DATA, N=SP.c.length, SPLIT=34;
const C=mkChart(SP,{x0:110,x1:830,py0:500,py1:1180,keys:['e24'],pad:0.05});
function sl(D,a,b){const o={};for(const k in D){o[k]=Array.isArray(D[k])?D[k].slice(a,b):D[k]}return o}
const S1=sl(SP,0,SPLIT+3),C1=mkChart(S1,{x0:110,x1:830,py0:500,py1:1180,keys:['e24'],pad:0.05});
function brk1(i,k1,k2,col,p,side=1){if(p<=0)return;const y1=C1.py(SP[k1][i]),y2=C1.py(SP[k2][i]),X=C1.bx(i)+side*16;x.save();x.globalAlpha=p;x.strokeStyle=col;x.lineWidth=6;x.beginPath();x.moveTo(X,y1);x.lineTo(X+side*20,y1);x.lineTo(X+side*20,y2);x.lineTo(X,y2);x.stroke();x.restore()}
function brk1(i,k1,k2,col,p,side=1){if(p<=0)return;const y1=C1.py(SP[k1][i]),y2=C1.py(SP[k2][i]),X=C1.bx(i)+side*16;x.save();x.globalAlpha=p;x.strokeStyle=col;x.lineWidth=6;x.beginPath();x.moveTo(X,y1);x.lineTo(X+side*20,y1);x.lineTo(X+side*20,y2);x.lineTo(X,y2);x.stroke();x.restore()}
function brk(i,k1,k2,col,p,side=1){if(p<=0)return;const y1=C.py(SP[k1][i]),y2=C.py(SP[k2][i]),X=C.bx(i)+side*16;x.save();x.globalAlpha=p;x.strokeStyle=col;x.lineWidth=6;x.beginPath();x.moveTo(X,y1);x.lineTo(X+side*20,y1);x.lineTo(X+side*20,y2);x.lineTo(X,y2);x.stroke();x.restore()}
function splitL(p){if(p<=0)return;const X=(C1.bx(SPLIT-1)+C1.bx(SPLIT))/2;x.save();x.globalAlpha=p;x.strokeStyle='#888';x.lineWidth=3;x.setLineDash([12,10]);x.beginPath();x.moveTo(X,460);x.lineTo(X,1185);x.stroke();x.restore()}
function grow(a,b,u,d){return a+ease(u/d)*(b-a)}
function draw(t){base();const S=scene(t),u=S.u,Dd=S.D;
 if(S.id===1){header('');const p=ease(u/0.5);x.save();x.globalAlpha=p;vtitle('STOP READING',230,70);vtitle('ONE EMA',320,96,true);x.restore();
   vlegend(395);chart(C1,grow(2,SPLIT,u,Dd*0.9),null,{grow:true,labels:true});vdisc()}
 else if(S.id===2){header('1 · ORDER');vtitle('STACKED IN ORDER',270,72);vlegend(395);
   chart(C1,SPLIT,null,{labels:true});const i=SPLIT-4,p=clamp((u-0.6)/0.6,0,1);brk1(i,'e5','e24',INK,p,-1);
   note('fast EMAs on top',C1.bx(i)-60,C1.py(SP.e5[i])-30,clamp((u-1.0)/0.5,0,1),GRN,52,-0.03,'right');
   note('slow EMAs below',C1.bx(i)+30,C1.py(SP.e24[i])+130,clamp((u-1.8)/0.5,0,1),GRN,52,-0.03,'right');
   sticky([['ORGANIZED','40px PM'],['trend','700 44px CV']],560,1000,300,150,clamp((u-3)/0.8,0,1),0.04);vdisc()}
 else if(S.id===3){header('2 · SEPARATION');vtitle('SPREADING APART',270,72);vlegend(395);
   chart(C1,SPLIT+2,null,{labels:true});const i=SPLIT-8,p=clamp((u-0.5)/0.6,0,1);brk1(i,'e5','e24',GRN,p,-1);
   const q=clamp((u-0.4)/1.2,0,1);if(q>0){x.save();x.globalAlpha=0.18*q;x.fillStyle=GRN;x.beginPath();for(let k=6;k<=SPLIT;k++)x.lineTo(C1.bx(k),C1.py(SP.e5[k]));for(let k=SPLIT;k>=6;k--)x.lineTo(C1.bx(k),C1.py(SP.e24[k]));x.closePath();x.fill();x.restore()}
   note('healthy\nmomentum',560,1040,clamp((u-1.4)/0.5,0,1),GRN,58,-0.03,'right');vdisc()}
 else if(S.id===4){header('3 · COMPRESSION');vtitle('SQUEEZE + TANGLE',270,72);vlegend(395);
   chart(C,grow(SPLIT+2,N-1,u,2.2),null,{grow:true,labels:true});splitL(clamp((u-0.3)/0.5,0,1));
   const i=N-7;brk(i,'e5','e24',RED,clamp((u-2.2)/0.5,0,1),-1);circ(C.bx(N-10),C.py(SP.e13[N-10]),110,clamp((u-2.4)/0.8,0,1));
   {const q=clamp((u-2.8)/0.5,0,1);if(q>0){x.save();x.globalAlpha=q*0.92;x.fillStyle='#F8F4EA';rr(C.bx(N-10)-140,C.py(SP.e13[N-10])+150,280,66,14);x.fill();x.restore()}}note('undecided',C.bx(N-10),C.py(SP.e13[N-10])+200,clamp((u-2.8)/0.5,0,1),RED,58,-0.03,'center');
   sticky([['A WARNING','40px PM'],['not a signal','700 44px CV']],170,900,330,150,clamp((u-3.6)/0.8,0,1),-0.04);vdisc()}
 else {header('');vtitle('ORDER · SLOPE · SEPARATION',250,50);vtitle('FULL LESSON',370,88);vtitle('ON YOUTUBE',470,88,true);ytCard(u)}
 caption(t)}
