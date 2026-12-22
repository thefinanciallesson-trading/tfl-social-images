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
   chart(C1,SPLIT,null,{labels:true});const L=SPLIT,xr=C1.bx(L)+22;
   // fast EMAs: label in the empty top-left, arrow to the red/orange/yellow group
   const pf=clamp((u-0.6)/0.5,0,1),fi=SPLIT-9;lab('fast EMAs (5, 8, 13)',140,570,pf,GRN,48);arw(420,590,C1.bx(fi),C1.py(SP.e8[fi])-6,clamp((u-0.9)/0.5,0,1),GRN);
   // slow EMAs: bracket on the right end spanning black, blue and white, label beside it
   const ps=clamp((u-1.8)/0.5,0,1);if(ps>0){const y1=C1.py(SP.e24[L]),y2=C1.py(SP.e250[L]);x.save();x.globalAlpha=ps;x.strokeStyle=INK;x.lineWidth=5;x.beginPath();x.moveTo(xr,y1);x.lineTo(xr+16,y1);x.lineTo(xr+16,y2);x.lineTo(xr,y2);x.stroke();x.restore();lab('slow\nEMAs\n24·110·250',xr+30,y2-60,ps,INK,40)}
   sticky([['ORGANIZED','36px PM'],['trend','700 40px CV']],130,630,250,125,clamp((u-3)/0.8,0,1),-0.03);vdisc()}
 else if(S.id===3){header('2 · SEPARATION');vtitle('SPREADING APART',270,72);vlegend(395);
   chart(C1,SPLIT+2,null,{labels:true});const i=SPLIT-8,p=clamp((u-0.5)/0.6,0,1);brk1(i,'e5','e24',GRN,p,-1);
   const q=clamp((u-0.4)/1.2,0,1);if(q>0){x.save();x.globalAlpha=0.18*q;x.fillStyle=GRN;x.beginPath();for(let k=6;k<=SPLIT;k++)x.lineTo(C1.bx(k),C1.py(SP.e5[k]));for(let k=SPLIT;k>=6;k--)x.lineTo(C1.bx(k),C1.py(SP.e24[k]));x.closePath();x.fill();x.restore()}
   const hi=20,hy=(C1.py(SP.e5[hi])+C1.py(SP.e24[hi]))/2;lab('space between\nthe EMAs =\nhealthy momentum',140,600,clamp((u-1.4)/0.5,0,1),GRN,46);arw(330,760,C1.bx(hi),hy,clamp((u-1.7)/0.5,0,1),GRN);vdisc()}
 else if(S.id===4){header('3 · COMPRESSION');vtitle('SQUEEZE + TANGLE',270,72);vlegend(395);
   chart(C,grow(SPLIT+2,N-1,u,2.2),null,{grow:true,labels:true});splitL(clamp((u-0.3)/0.5,0,1));
   const ci=N-10,cx=C.bx(ci),cy=C.py(SP.e13[ci]);circ(cx,cy,110,clamp((u-2.4)/0.8,0,1));
   lab('EMAs squeezed\n+ tangled\n= undecided',140,560,clamp((u-2.8)/0.5,0,1),RED,42);arw(400,600,cx-120,cy-10,clamp((u-3.1)/0.5,0,1),RED);
   sticky([['A WARNING','40px PM'],['not a signal','700 44px CV']],510,1010,310,140,clamp((u-3.6)/0.8,0,1),-0.03);vdisc()}
 else {header('');vtitle('ORDER · SLOPE · SEPARATION',250,50);vtitle('FULL LESSON',370,88);vtitle('ON YOUTUBE',470,88,true);ytCard(u)}
 caption(t)}
