// Episode 25 — Reviewing your trades (watching the game tape)
const CH=["Reviewing your trades.",
 "Athletes watch the game tape.",
 "Traders should too.",
 "After the day, look back at each trade.",
 "Did I follow my plan?",
 "Was my stop where it should be?",
 "Did I get in too early, or too late?",
 "Look at your losers,",
 "and look at your winners too.",
 "A good trade can still lose,",
 "and a bad trade can still win.",
 "Judge the decision, not just the result.",
 "Small fixes add up over time.",
 "Next time: the Rainbow Momentum Method,",
 "starting with the red line."];
chunks(CH);
const D=wp([[0,103],[4,104.2],[7,103.4],[12,105.8],[15,104.9],[19,106.4]],41,0.35,0.25);
const C=chart({x0:160,x1:820,y0:540,y1:900,lo:102.4,hi:107.2,n:20,pad:1});
const EP={n:25,draw(t){
 title(t,'Reviewing your','trades',1);
 // TV + replay (1-2)
 const tv=SPAN(t,1,3);if(tv>0){x.save();x.globalAlpha=tv;x.fillStyle=INK;rr(190,640,700,440,30);x.fill();x.fillStyle='#3E6B4A';rr(220,670,640,380,16);x.fill();x.strokeStyle='#fff';x.lineWidth=4;x.beginPath();x.moveTo(540,670);x.lineTo(540,1050);x.stroke();x.beginPath();x.arc(540,860,70,0,7);x.stroke();x.restore();
  const pl=0.5+0.5*Math.sin(t*4);x.save();x.globalAlpha=tv*(0.6+0.4*pl);x.fillStyle='#fff';x.beginPath();x.moveTo(250,700);x.lineTo(290,722);x.lineTo(250,744);x.closePath();x.fill();x.restore();txt('REPLAY',300,735,'34px PM','#fff','left',tv);txt('game tape',540,600,'700 54px CV',INK,'center',tv)}
 // journal page with a trade (3-6)
 const jp=SPAN(t,3,7);if(jp>0){x.save();x.globalAlpha=jp;x.fillStyle='rgba(0,0,0,.15)';rr(115,445,860,780,18);x.fill();x.fillStyle=PAPER;rr(110,440,860,780,18);x.fill();x.strokeStyle='#D9CFB8';x.lineWidth=3;x.stroke();x.restore();
  txt('Trade review',140,500,'700 50px CV',BLUE,'left',jp);C.frame(jp,1,null,0);D.forEach((d,i)=>C.candle(i,d,jp,{lw:3}));
  C.hline(D[8].c,BLUE,jp,null,[8,6],3);C.hline(D[7].l-0.35,RED,jp,null,[8,6],3);dot(C.X(8),C.Y(D[8].c),BLUE,jp,12);
  const qs=[['Followed my plan?',4,'yes',GREEN],['Stop in the right place?',5,'yes',GREEN],['Too early or too late?',6,'a bit early',GOLD]];
  qs.forEach(([q,ci,ans,col],k)=>{const a=jp*P(t,ci,0.4);txt('□ '+q,140,990+k*60,'700 42px CV',INK,'left',a);txt(ans,940,990+k*60,'700 42px CV',col,'right',a*clamp((t-at(ci)-0.8)/0.3,0,1))})}
 // losers + winners (7-8)
 const lw=SPAN(t,7,9);if(lw>0){const st=(cx,lab,col,a)=>{x.save();x.globalAlpha=a;x.fillStyle=PAPER;rr(cx-180,620,360,420,16);x.fill();x.strokeStyle=col;x.lineWidth=6;x.stroke();x.restore();txt(lab,cx,700,'54px PM',col,'center',a);for(let k=0;k<4;k++){x.save();x.globalAlpha=a*0.5;x.fillStyle=col;x.fillRect(cx-130,760+k*60,260-k*40,14);x.restore()}};
  st(300,'LOSERS',RED,P(t,7,0.4)*lw);st(780,'WINNERS',GREEN,P(t,8,0.4)*lw);txt('review both',540,1130,'700 52px CV',INK,'center',P(t,8,0.4)*lw)}
 // 2x2 grid (9-11)
 const gr=SPAN(t,9,12);if(gr>0){const cells=[['good decision','won',GREEN,'great'],['good decision','lost',BLUE,'still a good trade'],['bad decision','won',GOLD,'lucky: fix it'],['bad decision','lost',RED,'learn from it']];
  cells.forEach(([d,r,col,lab],k)=>{const X=310+(k%2)*460,Y=600+Math.floor(k/2)*300;const show=k===1?P(t,9,0.4):k===2?P(t,10,0.4):P(t,11,0.4)*0.85+ (k===1||k===2?0:0);const a=gr*(k===1||k===2?show:Math.max(0.35,P(t,11,0.4)));
   x.save();x.globalAlpha=a;x.fillStyle=PAPER;rr(X-215,Y-125,430,250,16);x.fill();x.strokeStyle=col;x.lineWidth=5;x.stroke();x.restore();txt(d,X,Y-50,'700 42px CV',INK,'center',a);txt('+ '+r,X,Y+5,'700 42px CV',r==='won'?GREEN:RED,'center',a);txt(lab,X,Y+75,'40px PM',col,'center',a)});
  sticky(['Judge the decision,',['not just the result',BLUE]],540,330,600,P(t,11,0.5)*gr,-0.02,YEL,44)}
 const sf=P(t,12,0.5);if(sf>0){for(let k=0;k<6;k++){const h=40+k*45;x.save();x.globalAlpha=sf*clamp((t-at(12)-k*0.12)/0.3,0,1);x.fillStyle=GREEN;x.fillRect(250+k*100,1100-h,70,h);x.restore()}arrow(240,1060,860,760,sf*P(t,12,1.2),GREEN,7);sticky(['Small fixes add up'],540,560,560,sf,-0.02,YEL,50)}
}};
