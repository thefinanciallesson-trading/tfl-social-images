// Episode 29 — The orange line (8 EMA): a speed bump, not an exit sign
const CH=["Meet the orange line.",
 "The orange line is the eight EMA.",
 "When you are in a trade,",
 "orange is your check-in point.",
 "Think of a speed bump.",
 "It tells you to slow down and look around,",
 "not to jump out of the car.",
 "If only a wick pokes through orange,",
 "it may just be a bump in the road.",
 "If a candle body closes through orange,",
 "that is a bigger reason to reassess.",
 "You might take some profit,",
 "or keep a protected piece",
 "if the trend is strong.",
 "Orange means check in,",
 "not automatically get out.",
 "Next time: putting it all together."];
chunks(CH);
const S=rmmSet([[0,101.2],[4,101.0],[10,101.9],[16,102.8],[19,103.15],[21,103.5],[26,104.3],[28,104.0],[30,103.7],[33,104.2],[38,105.0]],19,{wd:-0.8,wm:-0.3,pa:90,ca:3,vol:0.25,wick:0.18});
const WI=20;S.D[WI].l=Math.min(S.D[WI].o,S.D[WI].c)-0.05-(Math.min(S.D[WI].o,S.D[WI].c)-S.E[8][WI])-0.35;S.D[WI].c=Math.max(S.D[WI].c,S.E[8][WI]+0.15);
const BI=29;S.D[BI].o=S.E[8][BI]+0.05;S.D[BI].c=S.E[8][BI]-0.45;S.D[BI].l=S.D[BI].c-0.12;S.D[BI].h=S.D[BI].o+0.1;
const all=[];for(let i=0;i<S.N;i++){all.push(S.D[i].h,S.D[i].l,S.E[24][i],S.PV[i])}
const C=chart({x0:100,x1:820,y0:430,y1:1110,lo:Math.min(...all)-0.4,hi:Math.max(...all)+0.8,n:S.N,pad:1});

function inset(ci,a,lab,col){if(a<=0)return;const i0=ci-3,i1=ci+3;const vals=[];for(let i=i0;i<=i1;i++)vals.push(S.D[i].h,S.D[i].l,S.E[8][i]);const lo=Math.min(...vals)-0.12,hi=Math.max(...vals)+0.12;
 x.save();x.globalAlpha=a;x.fillStyle='rgba(0,0,0,.12)';rr(225,165,640,270,18);x.fill();x.fillStyle=PAPER;rr(220,160,640,270,18);x.fill();x.strokeStyle=col;x.lineWidth=5;x.stroke();x.restore();
 const Z=chart({x0:250,x1:600,y0:200,y1:410,lo,hi,n:7,pad:0.4});for(let i=i0;i<=i1;i++)Z.candle(i-i0,S.D[i],a*(i===ci?1:0.35),{lw:4});poly(S.E[8].slice(i0,i1+1).map((v,k)=>[Z.X(k),Z.Y(v)]),ORANGE,a,7);
 txt('zoomed in',845,200,'700 34px CV',GRAY,'right',a);const w=lab.split(' ');txt(w.slice(0,2).join(' '),735,300,'40px PM',col,'center',a);txt(w.slice(2).join(' '),735,350,'40px PM',col,'center',a)}
const EP={n:29,draw(t){
 title(t,'Meet the','orange line',1);
 const ic=SPAN(t,1,2);if(ic>0){x.save();x.globalAlpha=ic;x.strokeStyle=ORANGE;x.lineWidth=14;x.lineCap='round';x.beginPath();x.moveTo(250,1000);x.bezierCurveTo(450,920,650,1060,830,950);x.stroke();x.restore();pill('8 EMA',540,1110,ORANGE,'#fff',ic,40)}
 // check-in (2-3)
 const ck=SPAN(t,2,4);if(ck>0){x.save();x.globalAlpha=ck;x.fillStyle=PAPER;rr(260,700,560,320,24);x.fill();x.strokeStyle=ORANGE;x.lineWidth=6;x.stroke();x.restore();txt('CHECK-IN',540,800,'60px PM',ORANGE,'center',ck);['trend still strong?','Rainbow spread out?','where is VWAP?'].forEach((s,k)=>txt('• '+s,320,870+k*50,'700 42px CV',INK,'left',ck*P(t,3,0.4)))}
 // speed bump (4-6)
 const sb=SPAN(t,4,7);if(sb>0){x.save();x.globalAlpha=sb;x.fillStyle='#8E8A80';x.fillRect(120,1000,840,60);x.fillStyle=ORANGE;x.beginPath();x.ellipse(540,1000,140,50,0,Math.PI,0);x.fill();for(let k=0;k<4;k++){x.fillStyle=k%2?'#222':ORANGE;x.fillRect(420+k*60,968,30,30)}x.restore();
  const u=clamp((t-at(4))/(at(7)-at(4)),0,1);const cx=180+u*700,cy=930-Math.max(0,50-Math.abs(cx-540)*0.6);x.save();x.globalAlpha=sb;x.fillStyle=BLUE;rr(cx-90,cy-50,180,60,16);x.fill();rr(cx-50,cy-90,100,46,12);x.fill();x.fillStyle=INK;x.beginPath();x.arc(cx-50,cy+14,24,0,7);x.arc(cx+50,cy+14,24,0,7);x.fill();x.restore();
  txt('slow down, look around',540,720,'700 54px CV',ORANGE,'center',P(t,5,0.4)*sb);txt("don't jump out!",540,800,'60px PM',RED,'center',P(t,6,0.4)*sb)}
 // chart (7+)
 const ca=P(t,7,0.5);if(ca>0){C.frame(ca,1,null,0);const n=t<at(9)?grow(t,at(7),at(8)+0.8-at(7),WI+3):t<at(11)?WI+2+grow(t,at(9),at(10)+0.8-at(9),BI-WI+2):Math.min(S.N,BI+3+grow(t,at(11),at(12)+1-at(11),S.N-BI-3));const e=Math.min(n,S.N);
  for(let i=0;i<e;i++)C.candle(i,S.D[i],ca,{lw:3});vwapLines(C,S,ca*0.6,e,true);[250,110,24,13,5].forEach(p=>emaLine(C,S.E[p],RB[p],ca*0.35,p>=110?5:4,0,e));emaLine(C,S.E[8],ORANGE,ca,8,0,e);
  const wa=SPAN(t,7,9);if(wa>0&&e>WI){hbox(C.X(WI)-22,C.Y(S.D[WI].h)-12,C.X(WI)+22,C.Y(S.D[WI].l)+14,BLUE,wa);pill('only a WICK',C.X(WI)-30,C.Y(S.D[WI].l)+50,BLUE,'#fff',wa,26,'right');txt('just a bump',C.X(WI)+40,C.Y(S.D[WI].l)+60,'700 46px CV',BLUE,'left',P(t,8,0.4)*wa)}
  inset(WI,wa*(e>WI?1:0),'wick closes ABOVE',BLUE);const ba=SPAN(t,9,14);if(ba>0&&e>BI){hbox(C.X(BI)-22,C.Y(S.D[BI].h)-12,C.X(BI)+22,C.Y(S.D[BI].l)+14,ORANGE,ba);pill('BODY closed below',C.X(BI)-30,C.Y(S.D[BI].l)+50,ORANGE,'#fff',ba,26,'right');pill('REASSESS',C.X(BI),C.Y(S.D[BI].h)-60,ORANGE,'#fff',P(t,10,0.4)*ba,30)}
  inset(BI,SPAN(t,9,11)*(e>BI?1:0),'body closes BELOW',ORANGE);const op=SPAN(t,11,14);if(op>0){sticky([['take some profit',GREEN],['or keep a protected piece',BLUE]],540,320,640,op,-0.02,YEL,40)}
  sticky(['Orange = check in,',['not automatically get out',RED]],540,320,700,P(t,14,0.5),-0.02,YEL,42)}
}};
