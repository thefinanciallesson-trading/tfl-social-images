// Episode 30 — Putting it all together (one chart, every piece)
const CH=["Putting it all together.",
 "One chart, every piece.",
 "First, look left.",
 "Where are the key levels?",
 "Where is price compared to both VWAPs?",
 "Red crosses above VWAP:",
 "an early clue.",
 "Black follows:",
 "confirmation.",
 "The Rainbow spreads out and points up.",
 "A wick through orange:",
 "just a bump.",
 "Bodies close below orange:",
 "time to reassess, maybe take some profit.",
 "Into a key level, momentum fades.",
 "Every piece tells one story.",
 "Practice it, plan it, and protect yourself."];
chunks(CH);
const PDH=105.8;
const S=rmmSet([[0,101.9],[5,101.5],[9,101.1],[13,101.5],[17,102.5],[21,103.5],[24,104.0],[27,104.7],[30,105.1],[32,104.8],[34,104.6],[37,105.2],[40,105.65],[43,105.75],[45,105.6]],23,{wd:0.9,wm:0.4,pa:90,ca:3,vol:0.25,wick:0.18});
const WI=24;S.D[WI].l=S.E[8][WI]-0.35;S.D[WI].c=Math.max(S.D[WI].c,S.E[8][WI]+0.12);S.D[WI].o=Math.max(S.D[WI].o,S.E[8][WI]+0.05);
const BI=[32,33];BI.forEach((i,k)=>{S.D[i].o=S.E[8][i]+0.02;S.D[i].c=S.E[8][i]-0.3-k*0.05;S.D[i].h=S.D[i].o+0.08;S.D[i].l=S.D[i].c-0.1});
[40,41,42,43].forEach(i=>{S.D[i].h=Math.min(S.D[i].h,PDH+0.04)});
const cr=(arr,from)=>{for(let i=from;i<S.N;i++)if(arr[i]>Math.max(S.PV[i],S.CV[i]||0)&&arr[i-1]<=Math.max(S.PV[i-1],S.CV[i-1]||0))return i;return from+4};
const RX=cr(S.E[5],8),BX=cr(S.E[24],RX);
const all=[PDH+0.3];for(let i=0;i<S.N;i++){all.push(S.D[i].h,S.D[i].l,S.E[24][i],S.PV[i])}
const C=chart({x0:100,x1:820,y0:430,y1:1110,lo:Math.min(...all)-0.3,hi:Math.max(...all)+0.6,n:S.N,pad:1});
function inset(ci,a,lab,col){if(a<=0)return;const i0=ci-3,i1=ci+3;const vals=[];for(let i=i0;i<=i1;i++)vals.push(S.D[i].h,S.D[i].l,S.E[8][i]);const lo=Math.min(...vals)-0.12,hi=Math.max(...vals)+0.12;
 x.save();x.globalAlpha=a;x.fillStyle='rgba(0,0,0,.12)';rr(225,165,640,270,18);x.fill();x.fillStyle=PAPER;rr(220,160,640,270,18);x.fill();x.strokeStyle=col;x.lineWidth=5;x.stroke();x.restore();
 const Z=chart({x0:250,x1:600,y0:200,y1:410,lo,hi,n:7,pad:0.4});for(let i=i0;i<=i1;i++)Z.candle(i-i0,S.D[i],a*(i===ci?1:0.35),{lw:4});poly(S.E[8].slice(i0,i1+1).map((v,k)=>[Z.X(k),Z.Y(v)]),ORANGE,a,7);
 txt('zoomed in',845,200,'700 34px CV',GRAY,'right',a);const w=lab.split(' ');txt(w.slice(0,2).join(' '),735,300,'40px PM',col,'center',a);txt(w.slice(2).join(' '),735,350,'40px PM',col,'center',a)}
const EP={n:30,draw(t){
 title(t,'Putting it all','together',1);
 const ca=P(t,1,0.5);if(ca>0){C.frame(ca,1,null,0);
  const n=t<at(5)?14:t<at(7)?14+grow(t,at(5),at(6)+0.8-at(5),RX-12):t<at(9)?RX+2+grow(t,at(7),at(8)+0.8-at(7),BX-RX+1):t<at(10)?BX+3+grow(t,at(9),1.5,WI-BX-3):t<at(12)?WI+grow(t,at(10),at(11)+0.6-at(10),5):t<at(14)?WI+4+grow(t,at(12),at(13)+0.8-at(12),6):Math.min(S.N,34+grow(t,at(14),1.8,S.N-34));
  const e=Math.min(n,S.N);
  // look left shading
  const ll=SPAN(t,2,5);if(ll>0){x.save();x.globalAlpha=ll*0.08;x.fillStyle=INK;x.fillRect(C.x0,C.y0-10,C.X(13.5)-C.x0,C.y1-C.y0+20);x.restore();pill('← LOOK LEFT',C.x0+10,C.y0+20,INK,'#fff',ll,28,'left')}
  for(let i=0;i<e;i++)C.candle(i,S.D[i],ca,{lw:3});
  C.hline(PDH,PURPLE,P(t,3,0.5)*ca,null,[14,8],4);pill("YESTERDAY'S HIGH",C.X(5),C.Y(PDH)-36,PURPLE,'#fff',P(t,3,0.5)*ca,24);
  vwapLines(C,S,P(t,4,0.5)*ca,e);
  const rb=P(t,9,0.5);[250,110,13,8].forEach(p=>emaLine(C,S.E[p],RB[p],ca*rb,p>=110?5:4,0,e));emaLine(C,S.E[24],'#222',ca*P(t,7,0.4),6,0,e);emaLine(C,S.E[5],RED,ca*P(t,5,0.4),5,0,e);
  if(t>=at(9))emaLine(C,S.E[8],ORANGE,ca,7,0,e);
  const r1=SPAN(t,5,7);if(r1>0&&e>RX){x.save();x.globalAlpha=r1;x.strokeStyle=RED;x.lineWidth=5;x.beginPath();x.arc(C.X(RX),C.Y(S.E[5][RX]),26,0,7);x.stroke();x.restore();pill('early clue',C.X(RX),C.Y(S.E[5][RX])+64,RED,'#fff',P(t,6,0.4)*r1,26)}
  const b1=SPAN(t,7,9);if(b1>0&&e>BX){x.save();x.globalAlpha=b1;x.strokeStyle='#222';x.lineWidth=5;x.beginPath();x.arc(C.X(BX),C.Y(S.E[24][BX]),26,0,7);x.stroke();x.restore();pill('confirmation',C.X(BX)+30,C.Y(S.E[24][BX])+60,'#222','#fff',P(t,8,0.4)*b1,26,'left')}
  const sp=SPAN(t,9,10);if(sp>0)pill('Rainbow spreads, points up',C.X(20),C.Y(104.6),GREEN,'#fff',sp,26);
  const wk=SPAN(t,10,12);if(wk>0&&e>WI){hbox(C.X(WI)-18,C.Y(S.D[WI].h)-10,C.X(WI)+18,C.Y(S.D[WI].l)+12,BLUE,wk)}
  const bd=SPAN(t,12,14);if(bd>0&&e>33){hbox(C.X(32)-18,C.Y(S.D[32].h)-10,C.X(33)+18,C.Y(S.D[33].l)+12,ORANGE,bd);pill('REASSESS',C.X(32.5),C.Y(S.D[33].l)+50,ORANGE,'#fff',bd,26);}
  inset(WI,SPAN(t,10,12)*(e>WI?1:0),'wick closes ABOVE',BLUE);inset(33,SPAN(t,12,14)*(e>33?1:0),'bodies close BELOW',ORANGE);const kf=SPAN(t,14,15);if(kf>0&&e>40){hbox(C.X(39)-14,C.Y(PDH)-30,C.X(S.N-1)+14,C.Y(Math.min(...S.D.slice(39).map(d=>d.l)))+16,PURPLE,kf);pill('into the level, momentum fades',C.X(41),C.Y(PDH)-80,PURPLE,'#fff',kf,24,'right')}
  const st=P(t,15,0.5);if(st>0)sticky(['Every piece,',['one story',BLUE]],540,320,460,st*(1-P(t,16,0.4)),-0.02,YEL,46);
  const fn=P(t,16,0.5);if(fn>0)sticky(['Practice it. Plan it.',['Protect yourself.',GREEN]],540,320,600,fn,-0.02,YEL,46)}
}};
