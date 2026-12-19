const PC=DATA.pullc,PB=DATA.pbrev,PCB=DATA.pullc_b;const C1=mkC(PC,['vwap','e24']),C2=mkC(PB,['vwap','e24']),C3=mkC(PCB,['vwap','e24']);
let near=22;for(let i=22;i<34;i++)if(PC.e5[i]-PC.vwap[i]<PC.e5[near]-PC.vwap[near])near=i;
const RD=crossAt(PB,'e5','vwap',25,'dn'),BD=crossAt(PB,'e24','vwap',25,'dn'),OB=firstBelow(PB,'c','e8',20);
const F=['e5','e24','vwap','cy'];
function draw(t){base();const S=scene(t),u=S.u;
 if(S.id===1){titleScene(u,'LESSON 25 · WHILE YOU MANAGE','RED EMA','VS. VWAP','Curl away, or cross?');}
 else if(S.id===2){header('CURL AWAY');title('RED CURLS UP WITHOUT CROSSING');chart(C1,near+6,['e5','vwap','cy'],{hide:true});legend(1600,280,['e5','vwap','cy']);
   circ(C1.bx(near),C1.py(PC.e5[near])-4,24,clamp((u-1.5)/0.6,0,1),EC.e5);note('approaches, flattens,\ncurls up',C1.bx(near)-420,C1.py(PC.e5[near])+80,clamp((u-2)/0.6,0,1),GRN,30,0)}
 else if(S.id===3){header('CROSS');title('RED CROSSES BELOW ON A CLOSE');chart(C2,RD+3,['e5','vwap','cy'],{hide:true});legend(1600,280,['e5','vwap','cy']);
   xmark(C2,RD,'e5','vwap',PINK,clamp((u-1.5)/0.6,0,1));note('completed candle,\nkeeps developing down',C2.bx(RD)-440,C2.py(PB.vwap[RD])+80,clamp((u-2)/0.6,0,1),RED,30,0)}
 else if(S.id===4){header('MORE EVIDENCE');title('THEN BLACK CROSSES TOO');chart(C2,BD+3,F,{hide:true});legend(1600,280,F);xmark(C2,RD,'e5','vwap',PINK,1);xmark(C2,BD,'e24','vwap','#111',clamp((u-1)/0.6,0,1))}
 else if(S.id===5){header('TIMING');title('ORANGE BREAKS FIRST, RED LATER');chart(C2,RD+1,['e5','e8','vwap'],{hide:true});legend(1600,280,['e5','e8','vwap']);
   circ(C2.bx(OB),C2.py(PB.c[OB]),20,clamp((u-1)/0.6,0,1),EC.e8);xmark(C2,RD,'e5','vwap',PINK,clamp((u-2)/0.6,0,1));
   const p=clamp((u-3)/0.6,0,1);if(p>0){const y=C2.py(Math.min(...PB.l.slice(0,RD+1)))+40;x.save();x.globalAlpha=p;x.strokeStyle=INK;x.lineWidth=3;x.beginPath();x.moveTo(C2.bx(OB),y);x.lineTo(C2.bx(RD),y);x.moveTo(C2.bx(OB),y-12);x.lineTo(C2.bx(OB),y+12);x.moveTo(C2.bx(RD),y-12);x.lineTo(C2.bx(RD),y+12);x.stroke();x.restore();note('time passes in between',C2.bx(OB)-40,y+40,p,INK,28,0)}
   sideNote([['NO HINDSIGHT','27px PM'],['judge what you can','24px PH'],['see at each moment','24px PH']],clamp((u-LT(5,0)-8)/1,0,1),580)}
 else if(S.id===6){header('BOTH VWAPS · BEARISH VERSION');title('RED CURLS DOWN, AWAY FROM VWAP');chart(C3,PCB.c.length-1,['e5','vwap','cy'],{});legend(1600,280,['e5','vwap','cy']);
   circ(C3.bx(near),C3.py(PCB.e5[near])+4,24,clamp((u-4)/0.6,0,1),EC.e5);
   sideNote([['AGREE = SUPPORT','26px PM'],['DISAGREE = MORE','26px PM'],['ANALYSIS','26px PM']],clamp((u-0.6)/1,0,1),580)}
 else if(S.id===9){closing(u,['A CURL SUGGESTS CONTINUATION.','A CROSS RAISES CONCERN.','NEITHER IS A GUARANTEE.'],2,LT(9,1))}
 if(S.id>=2&&S.id<=6)disclaim();caption(t);}
