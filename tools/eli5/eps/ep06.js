// Episode 6 — Trends (stairs up, stairs down, a flat hallway)
const CH=["What is a trend?",
 "It is the direction price is heading.",
 "Think of stairs.",
 "An uptrend climbs like stairs going up:",
 "higher highs and higher lows.",
 "A downtrend is stairs going down:",
 "lower highs and lower lows.",
 "Sideways is a flat hallway.",
 "Price just bounces back and forth.",
 "Here is the trick:",
 "connect the high points and the low points.",
 "Stepping up? Uptrend.",
 "Stepping down? Downtrend.",
 "Flat? Sideways.",
 "Going with the trend",
 "is like swimming with the current.",
 "Next time: wick versus body."];
chunks(CH);
const UPW=[[0,100],[4,103.5],[7,102],[11,105.5],[14,104],[18,107.8],[21,106.3],[23,108.3]];
const DNW=UPW.map(([i,v])=>[i,208-v]);
const SDW=[[0,104],[4,106.6],[8,101.6],[12,106.6],[16,101.6],[20,106.6],[23,104]];
const DU=wp(UPW,3),DD=wp(DNW,9),DS=wp(SDW,17);
const C=chart({x0:100,x1:880,y0:430,y1:1110,lo:99,hi:109.5,n:24,pad:1});
const HI_U=[4,11,18],LO_U=[7,14,21];
const T=[[0,'9:30'],[6,'10:00'],[12,'10:30'],[18,'11:00']];
function scene(D,ci,cj,highs,lows,col,word){const a=SPAN(t_,ci,cj,0.4);if(a<=0)return;C.frame(a,2,T);const n=grow(t_,at(ci),2.2,D.length);for(let i=0;i<n;i++)C.candle(i,D[i],a);
 const ma=P(t_,ci+1,0.4)*a;if(ma>0){highs.forEach((i,k)=>{if(n>i){dot(C.X(i),C.Y(D[i].h)-14,GREEN,ma);txt(k?word[0]:'high',C.X(i),C.Y(D[i].h)-40,'700 40px CV',GREEN,'center',ma)}});
  lows.forEach((i,k)=>{if(n>i){dot(C.X(i),C.Y(D[i].l)+14,RED,ma);txt(k?word[1]:'low',C.X(i),C.Y(D[i].l)+62,'700 40px CV',RED,'center',ma)}});
  // stairs under the candles
  const st=[];lows.forEach((i,k)=>{const y=C.Y(D[i].l)+30;if(k)st.push([C.X(i),st[st.length-1][1]]);st.push([C.X(i),y]);st.push([C.X(i)+C.cw*3.5,y])});poly(st,col,ma*0.55,8)}}
let t_=0;
const EP={n:6,draw(t){t_=t;
 title(t,'What is a','trend?',2);
 const dir=SPAN(t,1,2);if(dir>0){arrow(300,960,780,960,dir,BLUE,10);txt('which way is price going?',540,1060,'700 52px CV',BLUE,'center',dir)}
 // stairs icon (chunk 2)
 const si=SPAN(t,2,3);if(si>0){x.save();x.globalAlpha=si;x.strokeStyle=INK;x.lineWidth=8;x.beginPath();let X=270,Y=1050;x.moveTo(X,Y);for(let k=0;k<5;k++){X+=100;x.lineTo(X,Y);Y-=90;x.lineTo(X,Y)}x.lineTo(X+60,Y);x.stroke();x.restore()}
 scene(DU,3,5,HI_U,LO_U,GREEN,['higher','higher']);
 scene(DD,5,7,LO_U,HI_U,RED,['lower','lower']);
 // note: for the downtrend, swing highs are at the up-trend's low indices
 const sa=SPAN(t,7,9,0.4);if(sa>0){C.frame(sa,2,T);const n=grow(t,at(7),2.2,DS.length);for(let i=0;i<n;i++)C.candle(i,DS[i],sa);
  const hw=P(t,7,0.6)*sa;C.hline(106.7,GOLD,hw,null,[14,8],4);C.hline(101.5,GOLD,hw,null,[14,8],4);txt('flat hallway',C.X(12),C.Y(108.4),'700 54px CV',GOLD,'center',P(t,8,0.4)*sa);
  [4,8,12,16,20].forEach((i,k)=>dot(C.X(i),C.Y(k%2?101.5:106.7),GOLD,P(t,8,0.4)*sa*(n>i?1:0),13))}
 // the trick: three panels with zigzags
 const tk=P(t,9,0.5);if(tk>0){const PW=[[90,350],[410,670],[730,990]];const L=[[DU,UPW,'UP',GREEN],[DD,DNW,'DOWN',RED],[DS,SDW,'SIDEWAYS',GOLD]];
  L.forEach(([D,W,lab,col],k)=>{const cc=chart({x0:PW[k][0],x1:PW[k][1],y0:520,y1:1060,lo:99,hi:109.5,n:24,pad:0.5});const a=tk*clamp((t-at(9)-k*0.25)/0.4,0,1);
   x.save();x.globalAlpha=a;x.strokeStyle='#B9B2A3';x.lineWidth=3;rr(PW[k][0]-12,490,PW[k][1]-PW[k][0]+24,600,14);x.stroke();x.restore();D.forEach((d,i)=>cc.candle(i,d,a*0.8,{lw:2}));
   const zz=P(t,10,1.0)*a;poly(W.map(([i,v])=>[cc.X(i),cc.Y(v)]).slice(0,1+Math.floor(zz*(W.length-1))),col,zz,6);
   const show=[11,12,13][k];txt(lab,(PW[k][0]+PW[k][1])/2,460,'54px PM',col,'center',P(t,show,0.4)*a);
   if(P(t,show,0.4)>0){const ar=P(t,show,0.4)*a;const mid=(PW[k][0]+PW[k][1])/2;if(k===0)arrow(mid-70,1150,mid+70,1040,ar,col,8);else if(k===1)arrow(mid-70,1040,mid+70,1150,ar,col,8);else arrow(mid-80,1100,mid+80,1100,ar,col,8)}})}
 sticky(['With the trend =',['swimming with the current',BLUE]],540,330,700,P(t,15,0.5),-0.02,YEL,44)
}};
