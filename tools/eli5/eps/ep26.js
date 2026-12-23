// Episode 26 — The red line (5 EMA): the fastest runner
const CH=["Meet the red line.",
 "In the Rainbow Momentum Method,",
 "the red line is the five EMA.",
 "It is the fastest runner on the team.",
 "It reacts first when price changes direction.",
 "We watch where red is compared to VWAP:",
 "the pink futures VWAP,",
 "and the cyan session VWAP.",
 "When red crosses above VWAP,",
 "momentum may be starting to build.",
 "It is the earliest clue,",
 "but also the easiest one to fool.",
 "In a choppy market, it crosses back and forth.",
 "That is why red never works alone.",
 "Next time: the black line."];
chunks(CH);
const S=rmmSet([[0,101.7],[6,101.3],[11,100.9],[15,101.8],[19,103],[25,104.6],[31,105.9],[35,106.4]],3,{wd:1.0,wm:0.5,pa:90,ca:3});
const W=rmmSet([[0,102.1],[4,102.7],[8,101.6],[12,102.6],[16,101.5],[20,102.5],[24,101.6],[28,102.4],[31,102.0]],8,{wd:0.2,wm:-0.2,pa:60,ca:2});
let C=chart({x0:100,x1:820,y0:430,y1:1110,lo:99,hi:107,n:S.N,pad:1});
function fit(S,n,x0=100,x1=820){const k=Math.max(4,Math.min(S.N,Math.ceil(n)));const vals=[];for(let i=0;i<k;i++){vals.push(S.D[i].h,S.D[i].l,S.PV[i]);if(S.CV[i]!=null)vals.push(S.CV[i])}const lo=Math.min(...vals),hi=Math.max(...vals);return chart({x0,x1,y0:430,y1:1110,lo:lo-0.5,hi:Math.max(hi+0.9,lo+4),n:S.N,pad:1})}
const CW=chart({x0:100,x1:820,y0:430,y1:1110,lo:Math.min(...W.D.map(d=>d.l))-0.6,hi:Math.max(...W.D.map(d=>d.h))+1.0,n:W.N,pad:1});
const cross=(()=>{for(let i=8;i<S.N;i++)if(S.E[5][i]>Math.max(S.PV[i],S.CV[i]||0)&&S.E[5][i-1]<=Math.max(S.PV[i-1],S.CV[i-1]||0))return i;return 16})();
const EP={n:26,draw(t){
 title(t,'Meet the','red line',1);
 const ic=SPAN(t,1,3);if(ic>0){txt('RAINBOW MOMENTUM METHOD',540,850,'52px PM',INK,'center',ic);x.save();x.globalAlpha=ic;x.strokeStyle=RED;x.lineWidth=14;x.lineCap='round';x.beginPath();x.moveTo(250,1000);x.bezierCurveTo(450,900,650,1080,830,960);x.stroke();x.restore();pill('5 EMA',540,1110,RED,'#fff',P(t,2,0.4)*ic,40)}
 // runners (3)
 const rn=SPAN(t,3,4);if(rn>0){const u=clamp((t-at(3))/2.2,0,1);[[RED,1.0,'red'],[GRAY,0.6,''],[GRAY,0.45,'']].forEach(([col,sp,l],k)=>{const X=180+u*sp*650,Y=760+k*150;x.save();x.globalAlpha=rn;x.fillStyle=col;x.beginPath();x.arc(X,Y-50,32,0,7);x.fill();x.beginPath();x.ellipse(X,Y+20,40,52,0,0,7);x.fill();x.restore();if(l)txt('fastest',X,Y+110,'700 44px CV',RED,'center',rn)})}
 // main chart
 const ca=SPAN(t,4,11,0.5);if(ca>0){C=fit(S,t<at(8)?grow(t,at(4),2.0,cross-1):Math.min(S.N,cross-2+grow(t,at(8),at(10)+0.5-at(8),S.N-cross+2)));C.frame(ca,1,null,0);const n=t<at(8)?grow(t,at(4),2.0,cross-1):Math.min(S.N,cross-2+grow(t,at(8),at(10)+0.5-at(8),S.N-cross+2));
  for(let i=0;i<Math.min(n,S.N);i++)C.candle(i,S.D[i],ca,{lw:3});emaLine(C,S.E[5],RED,ca,6,0,Math.min(n,S.N));
  const va=P(t,5,0.5)*ca;if(va>0)vwapLines(C,S,va,n);
  const rf=SPAN(t,4,5);if(rf>0){hbox(C.X(9)-20,C.Y(102.2),C.X(14)+20,C.Y(100.4),RED,rf);pill('red turns first',C.X(11.5),C.Y(100.4)+44,RED,'#fff',rf,26)}
  const cr=SPAN(t,8,10);if(cr>0&&n>cross){x.save();x.globalAlpha=cr;x.strokeStyle=RED;x.lineWidth=5;x.beginPath();x.arc(C.X(cross),C.Y(S.E[5][cross]),30,0,7);x.stroke();x.restore();pill('red crosses above VWAP',C.X(cross)-30,C.Y(S.E[5][cross])+70,RED,'#fff',cr,26,'right');
   if(P(t,9,0.4)>0)arrow(C.X(cross+4),C.Y(S.E[5][cross+4])+80,C.X(cross+14),C.Y(S.E[5][Math.min(S.N-1,cross+14)])+50,P(t,9,0.6)*cr,GREEN,7)}
  sticky(['earliest clue'],310,560,380,SPAN(t,10,11),-0.03,YEL,48)}
 // choppy (10-12)
 const wa=P(t,11,0.5);if(wa>0){CW.frame(wa,1,null,0);const n=grow(t,at(11),at(12)+1-at(11),W.N);for(let i=0;i<n;i++)CW.candle(i,W.D[i],wa,{lw:3});emaLine(CW,W.E[5],RED,wa,6,0,n);vwapLines(CW,W,wa,n);
  const xs=[];for(let i=4;i<n;i++){const v=W.PV[i],a=W.E[5][i-1]-W.PV[i-1],b=W.E[5][i]-v;if(a*b<0)xs.push(i)}xs.forEach(i=>{x.save();x.globalAlpha=wa;x.strokeStyle=GOLD;x.lineWidth=4;x.beginPath();x.arc(CW.X(i),CW.Y(W.PV[i]),22,0,7);x.stroke();x.restore()});
  pill('back and forth: CHOP',540,CW.y0-30,GOLD,'#fff',P(t,12,0.4)*wa,30);sticky(['Red never works alone'],540,320,560,P(t,13,0.5),-0.02,YEL,48)}
}};
