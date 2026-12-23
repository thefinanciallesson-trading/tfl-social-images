// Episode 24 — Your trading plan (a recipe before you cook)
const CH=["Your trading plan.",
 "Think of a recipe.",
 "You read it before you turn on the stove.",
 "A trading plan answers the big questions",
 "before you place a trade.",
 "What setup am I looking for?",
 "Where do I get in?",
 "Where is my stop?",
 "Where might I take profit?",
 "How much am I willing to lose today?",
 "If a trade is not in the plan,",
 "you do not cook it.",
 "Write it down, and follow it.",
 "Next time: reviewing your trades."];
chunks(CH);
const Q=[['Setup','what am I looking for?',BLUE,5],['Entry','where do I get in?',GREEN,6],['Stop','where am I wrong?',RED,7],['Profit','where might I take some?',GOLD,8],['Daily limit','how much can I lose today?',PURPLE,9]];
const EP={n:24,draw(t){
 title(t,'Your trading','plan',1);
 // stove + recipe (1-2)
 const st=SPAN(t,1,3);if(st>0){x.save();x.globalAlpha=st;x.fillStyle='#BDB6A6';rr(560,780,380,300,20);x.fill();x.fillStyle=INK;[[650,860],[850,860]].forEach(([X,Y])=>{x.beginPath();x.arc(X,Y,56,0,7);x.fill()});
  const on=P(t,2,0.4);if(on>0){x.globalAlpha=st*on;x.fillStyle=ORANGE;[[650,860],[850,860]].forEach(([X,Y])=>{for(let k=0;k<3;k++){x.beginPath();x.moveTo(X-30+k*30,Y-56);x.quadraticCurveTo(X-45+k*30,Y-100,X-30+k*30,Y-130);x.quadraticCurveTo(X-15+k*30,Y-100,X-30+k*30,Y-56);x.fill()}})}x.restore();
  x.save();x.globalAlpha=st;x.translate(330,900);x.rotate(-0.05);x.fillStyle=PAPER;rr(-170,-200,340,400,14);x.fill();x.strokeStyle='#D9CFB8';x.lineWidth=3;x.stroke();x.restore();txt('RECIPE',330,760,'50px PM',RED,'center',st);
  for(let k=0;k<4;k++)txt('✓  step '+(k+1),230,850+k*60,'700 42px CV',INK,'left',st);txt('read first',330,1150,'700 50px CV',GREEN,'center',P(t,2,0.4)*st)}
 // plan card (3-12)
 const pc=P(t,3,0.5);if(pc>0){x.save();x.globalAlpha=pc;x.translate(540,790);x.rotate(-0.01);x.fillStyle='rgba(0,0,0,.15)';rr(-415,-345,840,700,20);x.fill();x.fillStyle=PAPER;rr(-420,-350,840,700,20);x.fill();x.strokeStyle=INK;x.lineWidth=4;x.stroke();x.restore();
  txt('MY TRADING PLAN',540,510,'58px PM',INK,'center',pc);x.save();x.globalAlpha=pc;x.strokeStyle=RED;x.lineWidth=3;x.beginPath();x.moveTo(170,535);x.lineTo(910,535);x.stroke();x.restore();
  const dim=1-0.85*SPAN(t,10,12);Q.forEach(([a,b,col,ci],k)=>{const al=pc*P(t,ci,0.4)*dim;const Y=610+k*110;if(al<=0)return;x.save();x.globalAlpha=al;x.strokeStyle=col;x.lineWidth=4;rr(170,Y-40,50,50,8);x.stroke();if(t>at(ci)+0.6){x.beginPath();x.moveTo(180,Y-15);x.lineTo(195,Y);x.lineTo(215,Y-35);x.stroke()}x.restore();
   txt(a,245,Y,'46px PM',col,'left',al);txt(b,245+ (a.length>6?260:200),Y,'700 42px CV',INK,'left',al)});
  const no=SPAN(t,10,12);if(no>0){x.save();x.globalAlpha=no;x.translate(540,800);x.rotate(-0.08);x.fillStyle=PAPER;x.fillRect(-330,-110,660,220);x.strokeStyle=RED;x.lineWidth=10;x.strokeRect(-330,-110,660,220);x.fillStyle=RED;x.textAlign='center';x.font='60px PM';x.fillText('NOT IN THE PLAN?',0,-15);x.globalAlpha=no*P(t,11,0.4);x.fillText("DON'T COOK IT",0,70);x.restore()}
  sticky(['Write it down.',['Follow it.',GREEN]],540,300,440,P(t,12,0.5),-0.02,YEL,50)}
}};
