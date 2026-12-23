// Episode 23 — Practice with fake money first (training wheels)
const CH=["Practice with fake money first.",
 "Think of training wheels on a bike.",
 "They let you learn without falling hard.",
 "A simulator, or paper trading,",
 "uses pretend money on real charts.",
 "You can make beginner mistakes",
 "without paying for them.",
 "But practice like it is real:",
 "same size, same rules,",
 "and write down every trade.",
 "Fees and slippage can hide in a simulator,",
 "so count them in your notes.",
 "When your practice is steady,",
 "then think about going small with real money.",
 "Next time: your trading plan."];
chunks(CH);
const D=wp([[0,102],[5,104],[8,102.8],[13,105.4],[16,104.1],[19,103.2],[23,105.6]],27,0.4,0.25);
const C=chart({x0:140,x1:860,y0:560,y1:1000,lo:101.4,hi:106.6,n:24,pad:1});
function bike(cx,cy,a,wobble){x.save();x.globalAlpha=a;x.translate(cx,cy);x.rotate(Math.sin(wobble)*0.05);x.strokeStyle=INK;x.lineWidth=8;
 [[-160,0,80],[160,0,80]].forEach(([X,Y,R])=>{x.beginPath();x.arc(X,Y,R,0,7);x.stroke()});x.beginPath();x.moveTo(-160,0);x.lineTo(-40,-120);x.lineTo(110,-120);x.lineTo(160,0);x.moveTo(-40,-120);x.lineTo(20,0);x.lineTo(-160,0);x.moveTo(110,-120);x.lineTo(120,-170);x.stroke();
 x.strokeStyle=BLUE;x.lineWidth=6;[[-230,40],[-90,40]].forEach(([X,Y])=>{x.beginPath();x.arc(X,Y,30,0,7);x.stroke()});x.beginPath();x.moveTo(-230,40);x.lineTo(-160,0);x.lineTo(-90,40);x.stroke();x.restore()}
const EP={n:23,draw(t){
 title(t,'Practice with','fake money',1);
 const bk=SPAN(t,1,3);if(bk>0){bike(560,900,bk,t*3);pill('training wheels',330,1040,BLUE,'#fff',bk,30);txt('learn without falling hard',540,620,'700 52px CV',GREEN,'center',P(t,2,0.4)*bk)}
 // simulator screen (3-11)
 const sm=SPAN(t,3,10);if(sm>0){x.save();x.globalAlpha=sm;x.fillStyle='#2B2B2B';rr(100,430,880,620,26);x.fill();x.fillStyle='#F8F4EA';rr(120,450,840,580,16);x.fill();x.restore();
  pill('PRACTICE ACCOUNT',130,490,GOLD,'#fff',sm,28,'left');txt('pretend money',940,500,'700 40px CV',GOLD,'right',P(t,4,0.4)*sm);
  const n=grow(t,at(4),at(9)-at(4),24);for(let i=0;i<n;i++)C.candle(i,D[i],sm,{lw:3});
  const ms=SPAN(t,5,7);if(ms>0){dot(C.X(8),C.Y(D[8].h)-14,RED,ms,14);pill('oops! (cost: $0)',C.X(8),C.Y(D[8].h)-60,RED,'#fff',ms,26)}
  const rl=P(t,7,0.4)*sm;if(rl>0){pill('same size',C.X(4),C.y1+10,PAPER,INK,P(t,8,0.4)*sm,26);pill('same rules',C.X(12),C.y1+10,PAPER,INK,P(t,8,0.4)*sm,26);pill('write it down',C.X(20),C.y1+10,PAPER,BLUE,P(t,9,0.4)*sm,26)}}
 // journal (9-11)
 const jr=P(t,10,0.5);if(jr>0){x.save();x.globalAlpha=jr;x.fillStyle=PAPER;x.translate(540,800);x.rotate(-0.02);x.fillStyle='rgba(0,0,0,.15)';rr(-385,-235,780,480,16);x.fill();x.fillStyle=PAPER;rr(-390,-240,780,480,16);x.fill();x.strokeStyle='#D9CFB8';x.lineWidth=3;x.stroke();x.restore();
  txt('Trade #7',200,640,'700 50px CV',BLUE,'left',jr);txt('result on screen:  +$40',200,720,'700 46px CV',INK,'left',jr);
  const fs=P(t,11,0.5)*jr;txt('fees:  -$4',200,790,'700 46px CV',RED,'left',fs);txt('slippage:  -$3',200,860,'700 46px CV',RED,'left',fs);x.save();x.globalAlpha=fs;x.strokeStyle=INK;x.lineWidth=3;x.beginPath();x.moveTo(200,890);x.lineTo(640,890);x.stroke();x.restore();txt('real result:  +$33',200,950,'700 50px CV',GREEN,'left',fs);
  txt('example only',880,1000,'30px PH',GRAY,'right',jr)}
 sticky(['Steady practice first,',['then small real money',GREEN]],540,300,620,P(t,12,0.5),-0.02,YEL,44)
}};
