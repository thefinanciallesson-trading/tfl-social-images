// Episode 27 — The black line (24 EMA): the steady runner
const CH=["Meet the black line.",
 "The black line is the twenty-four EMA.",
 "It is slower and steadier than red.",
 "Red reacts first.",
 "Black follows once the move is real.",
 "When black crosses above VWAP too,",
 "that is stronger evidence.",
 "Red is the early clue.",
 "Black is the confirmation.",
 "During a pullback,",
 "price may dip toward black and hold.",
 "That can suggest the trend is still alive.",
 "But black is a reference, not a promise.",
 "Next time: the whole Rainbow."];
chunks(CH);
const S=rmmSet([[0,102.6],[6,101.6],[10,101.0],[14,101.9],[18,103.2],[22,104.4],[26,105.8],[29,104.6],[32,103.7],[35,105.3],[39,106.9]],5,{wd:1.2,wm:0.6,pa:90,ca:3});
const crossOf=(arr)=>{for(let i=6;i<S.N;i++)if(arr[i]>Math.max(S.PV[i],S.CV[i]||0)&&arr[i-1]<=Math.max(S.PV[i-1],S.CV[i-1]||0))return i;return null};
const RX=crossOf(S.E[5])||14,BX=crossOf(S.E[24])||22;
function fit(n){const k=Math.max(4,Math.min(S.N,Math.ceil(n)));const v=[];for(let i=0;i<k;i++){v.push(S.D[i].h,S.D[i].l,S.PV[i],S.E[24][i]);if(S.CV[i]!=null)v.push(S.CV[i])}const lo=Math.min(...v),hi=Math.max(...v);return chart({x0:100,x1:820,y0:430,y1:1110,lo:lo-0.5,hi:Math.max(hi+0.9,lo+4),n:S.N,pad:1})}
const EP={n:27,draw(t){
 title(t,'Meet the','black line',1);
 const ic=SPAN(t,1,3);if(ic>0){x.save();x.globalAlpha=ic;x.strokeStyle=RED;x.lineWidth=8;x.beginPath();x.moveTo(220,980);for(let k=0;k<=40;k++){const u=k/40;x.lineTo(220+u*640,980-Math.sin(u*14)*40-u*120)}x.stroke();x.strokeStyle='#222';x.lineWidth=12;x.beginPath();x.moveTo(220,1000);x.bezierCurveTo(450,990,650,940,860,880);x.stroke();x.restore();
  pill('24 EMA',540,1110,'#222','#fff',P(t,1,0.4)*ic,40);txt('jumpy',860,800,'700 46px CV',RED,'center',P(t,2,0.4)*ic);txt('steady',860,950,'700 46px CV','#222','center',P(t,2,0.4)*ic)}
 const n=t<at(3)?0:t<at(5)?grow(t,at(3),at(4)+1-at(3),RX+3):t<at(9)?RX+2+grow(t,at(5),at(6)+1-at(5),BX-RX+2):t<at(9)+0.01?BX+3:Math.min(S.N,BX+3+grow(t,at(9),at(10)+1.2-at(9),S.N-BX-3));
 const ca=P(t,3,0.5);if(ca>0){const C=fit(n);C.frame(ca,1,null,0);const e=Math.min(n,S.N);for(let i=0;i<e;i++)C.candle(i,S.D[i],ca,{lw:3});vwapLines(C,S,ca,e);emaLine(C,S.E[24],'#222',ca,7,0,e);emaLine(C,S.E[5],RED,ca,5,0,e);
  const r1=SPAN(t,3,5);if(r1>0&&e>RX){x.save();x.globalAlpha=r1;x.strokeStyle=RED;x.lineWidth=5;x.beginPath();x.arc(C.X(RX),C.Y(S.E[5][RX]),28,0,7);x.stroke();x.restore();pill('red first',C.X(RX),C.Y(S.E[5][RX])+70,RED,'#fff',r1,26)}
  const b1=SPAN(t,4,9);if(b1>0&&e>BX){x.save();x.globalAlpha=b1;x.strokeStyle='#222';x.lineWidth=5;x.beginPath();x.arc(C.X(BX),C.Y(S.E[24][BX]),28,0,7);x.stroke();x.restore();pill('black follows',C.X(BX)+40,C.Y(S.E[24][BX])+60,'#222','#fff',b1,26,'left')}
  const ev=SPAN(t,6,9);if(ev>0)sticky(['stronger evidence'],330,560,420,ev,-0.03,YEL,46);
  const ec=SPAN(t,7,9);if(ec>0&&e>BX){pill('EARLY CLUE',C.X(RX),C.Y(S.E[5][RX])-60,RED,'#fff',ec,28);pill('CONFIRMATION',C.X(BX)+40,C.Y(S.E[24][BX])-70,'#222','#fff',P(t,8,0.4)*ec,28,'left')}
  const pb=SPAN(t,9,12);if(pb>0&&e>30){const hh=Math.max(...S.D.slice(28,34).map(d=>d.h)),ll=Math.min(...S.D.slice(28,34).map(d=>d.l),...S.E[24].slice(28,34));hbox(C.X(27.6),C.Y(hh)-14,C.X(33.4),C.Y(ll)+20,'#222',pb);pill('dips toward black, holds',C.X(30.5),C.Y(hh)-56,'#222','#fff',P(t,10,0.4)*pb,26)}
  const al=SPAN(t,11,12);if(al>0)txt('trend still alive',C.X(36),C.Y(S.D[S.N-1].h)-40,'700 48px CV',GREEN,'center',al);
  sticky(['a reference,',['not a promise',RED]],330,560,420,P(t,12,0.5),-0.03,YEL,48)}
}};
