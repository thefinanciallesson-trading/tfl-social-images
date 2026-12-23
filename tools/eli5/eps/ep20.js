// Episode 20 — Order types (buying now vs naming your price)
const CH=["Order types.",
 "There are a few ways to buy or sell.",
 "A market order says: I want it now.",
 "You get the next available price,",
 "fast, but maybe not the exact price you saw.",
 "A limit order says: here is my price.",
 "You only fill at that price or better,",
 "but it might not fill at all.",
 "A stop order waits for a trigger price,",
 "then becomes a market order.",
 "That is how most stop losses work.",
 "Market: buy it now.",
 "Limit: name your price.",
 "Stop: wait for the trigger.",
 "Next time: losing small."];
chunks(CH);
const C=chart({x0:100,x1:880,y0:500,y1:1110,lo:98.3,hi:101.8,n:16,pad:1});
const DM=wp([[0,100.1],[5,99.9],[9,100.0],[12,100.3],[15,100.2]],2,0.3,0.12);
const DL=wp([[0,100.2],[4,99.8],[7,99.45],[9,99.9],[15,100.5]],7,0.15,0.08);DL[7].l=99.48;
const DS=wp([[0,100.2],[5,100.5],[8,100.85],[10,101.15],[15,101.5]],9,0.15,0.08);
function scene(D,a,n){C.frame(a,0.5,null);for(let i=0;i<Math.min(n,D.length);i++)C.candle(i,D[i],a)}
const EP={n:20,draw(t){
 title(t,'Order','types',1);
 const ic=SPAN(t,1,2);if(ic>0){[['MARKET',BLUE],['LIMIT',GREEN],['STOP',RED]].forEach(([s,col],k)=>pill(s,540,840+k*110,col,'#fff',ic*clamp((t-at(1)-k*0.3)/0.3,0,1),50))}
 // market (2-4)
 const ma=SPAN(t,2,5);if(ma>0){const n=t<at(3)?6:6+grow(t,at(3),1.2,10);scene(DM,ma,n);const px=DM[5].c;C.tag(px,ma*(t<at(3)?1:0.5),GRAY,C.X(5));
  pill('BUY NOW',C.X(5),C.Y(101.4),BLUE,'#fff',ma,34);arrow(C.X(5),C.Y(101.4)+30,C.X(5),C.Y(DM[5].h)-14,P(t,2,0.4)*ma,BLUE,5);
  const f=P(t,3,0.4)*ma;if(f>0){C.tag(px+0.05,f,BLUE,C.X(6));txt('price you saw: $'+px.toFixed(2),C.x0+10,C.Y(98.9),'700 46px CV',GRAY,'left',f);txt('price you got: $'+(px+0.05).toFixed(2),C.x0+10,C.Y(98.6)+20,'700 46px CV',BLUE,'left',f)}
  pill('fast!',C.X(9),C.Y(101.0),PAPER,BLUE,P(t,4,0.4)*ma,30)}
 // limit (5-7)
 const la=SPAN(t,5,8);if(la>0){const n=t<at(6)?3:3+grow(t,at(6),1.6,13);scene(DL,la,n);C.hline(99.5,GREEN,la,null,[14,8],4);pill('BUY LIMIT $99.50',C.x0+10,C.Y(99.5)+42,GREEN,'#fff',la,28,'left');
  if(n>7){const f=la*P(t,6,0.3);dot(C.X(7),C.Y(99.5),GREEN,f,16);pill('filled at $99.50',C.X(7)+30,C.Y(99.5)+42,GREEN,'#fff',f*(1-P(t,7,0.3)),26,'left')}
  const nf=P(t,7,0.4)*la;if(nf>0){C.hline(98.8,GOLD,nf,null,[14,8],4);pill('LIMIT $98.80: still waiting...',C.x1,C.Y(98.8)-38,GOLD,'#fff',nf,26,'right')}}
 // stop (8-10)
 const sa=SPAN(t,8,11);if(sa>0){const n=t<at(9)?5:5+grow(t,at(9),1.6,11);scene(DS,sa,n);C.hline(101,RED,sa,null,[14,8],4);pill('STOP $101: waits for trigger',C.x0+10,C.Y(101)-40,RED,'#fff',sa,26,'left');
  if(n>10){const f=sa*P(t,9,0.3);x.save();x.globalAlpha=f;x.strokeStyle=RED;x.lineWidth=5;x.beginPath();x.arc(C.X(10),C.Y(101),26,0,7);x.stroke();x.restore();pill('triggered → market order',C.X(10),C.Y(101)+60,RED,'#fff',f,26)}
  sticky(['Most stop losses',['are stop orders',RED]],540,330,540,P(t,10,0.5)*sa,-0.02,YEL,44)}
 // summary (11-13)
 const sm=P(t,11,0.5);if(sm>0){[['MARKET','buy it now',BLUE,11],['LIMIT','name your price',GREEN,12],['STOP','wait for the trigger',RED,13]].forEach(([a,b,col,ci],k)=>{const al=sm*P(t,ci,0.4);if(al<=0)return;x.save();x.globalAlpha=al;x.translate(540,620+k*210);x.fillStyle='rgba(0,0,0,.12)';rr(-385,-75,780,160,18);x.fill();x.fillStyle=PAPER;rr(-390,-80,780,160,18);x.fill();x.strokeStyle=col;x.lineWidth=6;x.stroke();x.restore();
  txt(a,200,620+k*210+20,'58px PM',col,'left',al);txt(b,500,620+k*210+20,'700 48px CV',INK,'left',al)})}
}};
