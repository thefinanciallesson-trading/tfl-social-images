const F=DATA.full,FR=DATA.frev;const C=mkC(F,['vwap','e250']),C2=mkC(FR,['vwap','e24']);const N=F.c.length;const RX=crossAt(F,'e5','vwap',20,'up');
const STG=['NO SETUP','EARLY OPPORTUNITY','CONFIRMATION','MANAGING','REASSESSING'];
function draw(t){base();const S=scene(t),u=S.u;
 if(S.id===1){titleScene(u,'LESSON 30 · PRACTICE','HOW TO PRACTICE','THE METHOD','One candle at a time');}
 else if(S.id===2){header('REPLAY');title('HIDE THE FUTURE');const k=Math.floor(14+u*2.2);chart(C,Math.min(k,N-1),null,{hide:true});legend(1600,280);
   sideNote([['DECIDE FIRST,','27px PM'],['then reveal the','24px PH'],['next candle','24px PH']],clamp((u-2)/1,0,1),580)}
 else if(S.id===3){header('NAME IT');title('WHAT DO YOU SEE? WHICH STAGE?');chart(C,RX+1,['e5','vwap','cy'],{hide:true});legend(1600,280,['e5','vwap','cy']);xmark(C,RX,'e5','vwap',PINK,clamp((u-1)/0.6,0,1));
   stageCards(STG,u>LT(3,0)+7?1:-1,clamp((u-5)/0.8,0,1),1430,585,420)}
 else if(S.id===4){header('JOURNAL');title('WRITE IT DOWN AT THE TIME');
   if(card(560,250,800,560,clamp((u-0.5)/0.6,0,1),'#fff')){x.fillStyle=INK;x.font='34px PM';x.fillText('PRACTICE JOURNAL',600,310);x.font='29px PH';
     ['Time / session:','What I saw (Rainbow, VWAPs, levels):','RSI and MACD:','Stage:','Decision and why:','Risk plan:'].forEach((s,i)=>{const p=clamp((u-1.2-i*0.7)/0.5,0,1);x.globalAlpha=p;x.fillText(s,600,380+i*72);x.strokeStyle='#C9CEDB';x.lineWidth=2;x.beginPath();x.moveTo(600,392+i*72);x.lineTo(1320,392+i*72);x.stroke();x.globalAlpha=1})}}
 else if(S.id===5){header('REVIEW');title('THE FAILURES TOO');chart(C2,FR.c.length-1,null,{});legend(1600,280);
   sideNote([['A FAILED SETUP','27px PM'],['IS INFORMATION','27px PM']],clamp((u-1)/1,0,1),580)}
 else if(S.id===6){header('BEFORE REAL MONEY');title('SIMULATE FIRST, PLAN THE RISK');
   if(card(300,300,620,300,clamp((u-0.5)/0.6,0,1),GRN)){x.fillStyle=INK;x.font='36px PM';x.fillText('SIMULATED OR',340,380);x.fillText('PAPER ACCOUNT',340,430);x.font='28px PH';x.fillText('practice before real money',340,490)}
   if(card(1000,300,620,300,clamp((u-3)/0.6,0,1),RED)){x.fillStyle=INK;x.font='36px PM';x.fillText('RISK PLANNED',1040,380);x.fillText('BEFORE ENTRY',1040,430);x.font='28px PH';x.fillText('every single time',1040,490)}}
 else if(S.id===7){header('KEEP COMING BACK');title('REVISIT WHAT FEELS UNCLEAR');
   x.save();x.translate(960,560);x.scale(1.5,1.5);x.translate(-960,-560);stepCard(['Reading the Chart','Reading the Market','Getting In','Managing the Trade','Putting It Together'],[0.5,1,1.5,2,2.5],u,800,410);x.restore()}
 else if(S.id===9){closing(u,['PRACTICE ONE CANDLE','AT A TIME. JUDGE ONLY','WHAT YOU COULD SEE.'],0,LT(9,1))}
 if([2,3,5].includes(S.id))disclaim();caption(t);}
