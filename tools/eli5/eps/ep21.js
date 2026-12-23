// Episode 21 — Lose small (don't bet your whole lunch money)
const CH=["Losing small.",
 "Every trader has losing trades.",
 "Even the best ones.",
 "The goal is not to never lose.",
 "It is to lose small.",
 "Think of your lunch money.",
 "Bet all of it on one game,",
 "and one bad game means no lunch.",
 "Bet one small piece at a time,",
 "and a bad game is just a bad game.",
 "Many traders risk only a small slice",
 "of their account on each trade.",
 "Here is why it matters:",
 "lose half your money,",
 "and you need to double what is left",
 "just to get back.",
 "Next time: taking profits."];
chunks(CH);
const EP={n:21,draw(t){
 title(t,'Losing','small',1);
 // record of trades (1-4)
 const rc=SPAN(t,1,5);if(rc>0){const R='WLWLLWWLWL';for(let k=0;k<10;k++){const a=rc*clamp((t-at(1)-k*0.15)/0.25,0,1);const X=170+(k%5)*185,Y=720+Math.floor(k/5)*190;const w=R[k]==='W';x.save();x.globalAlpha=a;x.fillStyle=w?GREEN:RED;rr(X-70,Y-70,140,140,18);x.fill();x.restore();txt(w?'WIN':'LOSS',X,Y+16,'40px PM','#fff','center',a)}
  txt('even the pros lose often',540,1120,'700 50px CV',INK,'center',P(t,2,0.4)*rc);sticky(['Lose small'],540,560,360,P(t,4,0.4)*rc,-0.03,YEL,60)}
 // lunch tray (5-9)
 const lt=SPAN(t,5,10);if(lt>0){const tray=(cx,n,bet,a,lab,col)=>{x.save();x.globalAlpha=a;x.fillStyle='#D8D2C2';rr(cx-200,600,400,300,24);x.fill();x.strokeStyle=INK;x.lineWidth=4;x.stroke();x.restore();
   for(let k=0;k<n;k++){const gone=k<bet;const X=cx-120+(k%3)*120,Y=680+Math.floor(k/3)*140;const fade=gone?1-P(t,lab==='all'?7:9,0.6):1;x.save();x.globalAlpha=a*fade;x.fillStyle='#C98A4B';x.beginPath();x.arc(X,Y,46,0,7);x.fill();x.fillStyle='#5B3A1E';[[-14,-10],[12,6],[-4,16],[16,-14]].forEach(([dx,dy])=>{x.beginPath();x.arc(X+dx,Y+dy,6,0,7);x.fill()});x.restore()}
   txt(lab==='all'?'bet it ALL':'bet one piece',cx,980,'700 50px CV',col,'center',a)};
  const a1=P(t,6,0.4)*lt;tray(300,6,6,a1,'all',RED);if(P(t,7,0.4)>0)txt('no lunch!',300,1060,'60px PM',RED,'center',P(t,7,0.4)*lt);
  const a2=P(t,8,0.4)*lt;tray(780,6,1,a2,'one',GREEN);if(P(t,9,0.4)>0)txt('still have lunch',780,1060,'60px PM',GREEN,'center',P(t,9,0.4)*lt);
  const ic=SPAN(t,5,6);if(ic>0)txt('your lunch money',540,560,'700 56px CV',INK,'center',ic)}
 // account pie (10-11)
 const pc=SPAN(t,10,12);if(pc>0){x.save();x.globalAlpha=pc;x.translate(540,850);x.fillStyle=BLUE;x.beginPath();x.arc(0,0,250,0,7);x.fill();const sl=P(t,10,0.8)*0.22;x.fillStyle=GOLD;x.beginPath();x.moveTo(0,0);x.arc(0,0,262,-Math.PI/2,-Math.PI/2+sl);x.closePath();x.fill();x.restore();
  txt('your account',540,560,'700 52px CV',BLUE,'center',pc);pill('small slice per trade',540,1160,GOLD,'#fff',P(t,11,0.4)*pc,34)}
 // recovery math (12-14)
 const rm=P(t,12,0.5);if(rm>0){const bar=(cx,h,col,lab,a)=>{x.save();x.globalAlpha=a;x.fillStyle=col;x.fillRect(cx-90,1080-h,180,h);x.restore();txt(lab,cx,1130,'44px PM',col,'center',a)};
  bar(260,440,BLUE,'$1,000',rm);const l=P(t,13,0.6);bar(540,lerp(440,220,l),RED,'$500',rm*P(t,13,0.3));if(l>0)txt('-50%',540,1080-lerp(440,220,l)-30,'56px PM',RED,'center',l);
  const b=P(t,14,0.8);if(b>0){bar(820,lerp(220,440,b),GREEN,'$1,000',b);txt('+100% needed!',820,1080-lerp(220,440,b)-30,'56px PM',GREEN,'center',b);arrow(640,860,730,860,b,GREEN,6)}
  txt('the math of big losses',540,500,'700 50px CV',INK,'center',rm)}
}};
