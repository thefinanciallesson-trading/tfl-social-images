// Episode 4 — Long vs short (betting the elevator goes up vs down)
const CH=["Long or short?",
 "These are the two ways to trade.",
 "Going long means",
 "you think price will go up.",
 "You buy first,",
 "then sell higher later.",
 "Going short means",
 "you think price will go down.",
 "You sell first,",
 "then buy it back lower.",
 "Long bets the elevator goes up.",
 "Short bets it goes down.",
 "But if price goes the wrong way,",
 "you lose money.",
 "That is why we learn to protect ourselves first.",
 "Next time: timeframes."];
chunks(CH);
function mk(sg,seed){const D=[];let p=sg>0?100:106;for(let i=0;i<14;i++){const o=p;const dr=i<2?0.05*sg:0.55*sg;const cl=o+dr+(rnd(i+seed)-.5)*0.7;D.push({o,c:cl,h:Math.max(o,cl)+0.15+rnd(i+seed+40)*0.35,l:Math.min(o,cl)-0.15-rnd(i+seed+80)*0.35});p=cl}return D}
const DL=mk(1,3),DS=mk(-1,11);const DW=(()=>{const D=[];let p=100;for(let i=0;i<14;i++){const o=p;const dr=i<3?0.3:-0.5;const cl=o+dr+(rnd(i+21)-.5)*0.6;D.push({o,c:cl,h:Math.max(o,cl)+0.15+rnd(i+60)*0.35,l:Math.min(o,cl)-0.15-rnd(i+99)*0.35});p=cl}return D})();
const CL=chart({x0:100,x1:880,y0:470,y1:1110,lo:98.5,hi:108.5,n:14,pad:1});const CW=chart({x0:100,x1:880,y0:470,y1:1110,lo:94.5,hi:103.5,n:14,pad:1});let C=CL;
const T=[[0,'9:30'],[6,'10:00'],[12,'10:30']];
function run(D,t0,dur,a){const n=Math.min(D.length,Math.floor(clamp((t-t0)/dur,0,1)*D.length)+1);return n}
const EP={n:4,draw(t){
 const ph=t<at(2)?0:t<at(6)?1:t<at(10)?2:t<at(12)?3:4;
 hud([['TRADE',ph===1?'LONG':ph===2?'SHORT':ph===4?'LONG':null,ph===2?RED:GREEN],['YOU THINK',ph===1||ph===4?'up':ph===2?'down':null,ph===2?RED:GREEN],['RESULT',ph===1&&t>=at(5)+0.8?'gain':ph===2&&t>=at(9)+0.8?'gain':ph===4&&t>=at(13)?'loss':null,ph===4?RED:GREEN]]);
 title(t,'Long or','short?',2);
 const two=SPAN(t,1,2);if(two>0){pill('LONG ↑',360,900,GREEN,'#fff',two,60);pill('SHORT ↓',720,900,RED,'#fff',two,60)}
 const seg=(D,ci,cj,entryIdx,exitIdx,first,second,zoneCol,zoneLab,ce,cx,stopAt)=>{const a=SPAN(t,ci,cj,0.4);if(a<=0)return;C.frame(a,2,T);
  const n=Math.min(stopAt||D.length,Math.floor(clamp((t-at(ci))/((at(cx)+0.6)-at(ci)),0,1)*(stopAt||D.length))+1);for(let i=0;i<n;i++)C.candle(i,D[i],a);
  const ev=D[entryIdx].c,xv=D[exitIdx].c;const ea=P(t,ce,0.4)*a;
  if(ea>0){C.hline(ev,first[1],ea*0.9,null,[10,8],3);pill(first[0],C.X(entryIdx),C.Y(ev)+(zoneCol===GREEN?62:-62),first[1],'#fff',ea,30)}
  const xa=P(t,cx,0.4)*a*(n>exitIdx?1:0);if(xa>0){pill(second[0],C.X(exitIdx),C.Y(xv)+(zoneCol===GREEN?-64:64),second[1],'#fff',xa,30);
   x.save();x.globalAlpha=xa*0.18;x.fillStyle=zoneCol;const y1=C.Y(Math.max(ev,xv)),y2=C.Y(Math.min(ev,xv));x.fillRect(C.X(entryIdx),y1,C.X(exitIdx)-C.X(entryIdx),y2-y1);x.restore();
   const up=xv>ev;txt(zoneLab,C.X(entryIdx)+40,up?C.Y(xv)+70:C.Y(xv)-30,'700 54px CV',zoneCol,'left',xa)}};
 C=CL;seg(DL,2,6,1,12,['BUY',GREEN],['SELL',GREEN],GREEN,'the difference',4,5);
 seg(DS,6,10,1,12,['SELL',RED],['BUY BACK',RED],GREEN,'the difference',8,9);
 // summary cards
 const sm=SPAN(t,10,12);if(sm>0){const card=(cx,lab,col,dir,a)=>{if(a<=0)return;x.save();x.globalAlpha=a;x.translate(cx,800);x.fillStyle='rgba(0,0,0,.15)';rr(-165,-235,340,480,18);x.fill();x.fillStyle=PAPER;rr(-170,-240,340,480,18);x.fill();x.strokeStyle=col;x.lineWidth=6;x.stroke();
   x.fillStyle=col;x.font='64px PM';x.textAlign='center';x.fillText(lab,0,-160);x.fillStyle=PAPER;x.strokeStyle=INK;x.lineWidth=5;rr(-70,-90,140,200,10);x.fill();x.stroke();x.beginPath();x.moveTo(0,-90);x.lineTo(0,110);x.stroke();x.restore();
   arrow(cx,dir>0?1000:780,cx,dir>0?780:1000,a*clamp((t-at(dir>0?10:11))/0.6,0,1),col,9);txt(dir>0?'goes UP':'goes DOWN',cx,1120,'56px PM',col,'center',a)};
  card(320,'LONG',GREEN,1,P(t,10,0.5)*sm);card(760,'SHORT',RED,-1,P(t,11,0.5)*sm)}
 // wrong way: long, then price falls
 const ww=SPAN(t,12,null,0.4);if(ww>0){C=CW;C.frame(ww,2,T);const n=Math.min(DW.length,Math.floor(clamp((t-at(12))/(at(13)+0.6-at(12)),0,1)*DW.length)+1);for(let i=0;i<n;i++)C.candle(i,DW[i],ww);
  const ev=DW[2].c;C.hline(ev,GREEN,ww*0.9,null,[10,8],3);pill('BUY (long)',C.X(2),C.Y(ev)-62,GREEN,'#fff',ww,30);
  const la=P(t,13,0.4)*ww;if(la>0){const xv=DW[13].c;x.save();x.globalAlpha=la*0.18;x.fillStyle=RED;x.fillRect(C.X(2),C.Y(ev),C.X(13)-C.X(2),C.Y(xv)-C.Y(ev));x.restore();txt('LOSS',C.X(2)+30,C.Y(xv)-30,'70px PM',RED,'left',la);
   pill('wrong way ↓',C.X(11),C.Y(ev)-60,RED,'#fff',la,30)}
  sticky(['Protect yourself first:',['stop loss, small risk',RED]],540,400,640,P(t,14,0.5)*ww,-0.02,YEL,44)}
}};
