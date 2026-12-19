const RV=DATA.rev;const C=mkC(RV);const RX=RV.red,BX=RV.black,BXC=crossAt(RV,'e24','cy',RV.cyA+1,'up');
function draw(t){base();const S=scene(t),u=S.u,Dd=S.D;
 if(S.id===1){titleScene(u,'LESSON 16 · STAGE 2 OF GETTING IN','THE BLACK 24','CROSSES VWAP','The stronger directional reference');}
 else if(S.id===2){header('CONFIRMATION');title('SLOWER LINE, STRONGER EVIDENCE');chart(C,RX+ease(u/3)*(BX+3-RX),['e24','vwap','cy'],{grow:true});legend(1600,280,['e24','vwap','cy']);
   xmark(C,BX,'e24','vwap','#111',clamp((u-3.4)/0.6,0,1));if(BXC>0)xmark(C,BXC,'e24','cy',CYAN,clamp((u-3.8)/0.6,0,1))}
 else if(S.id===3){header('MOST IMPORTANT');title('BLACK × PINK FUTURES VWAP');chart(C,BX+3,['e24','vwap'],{});legend(1600,280,['e24','vwap']);xmark(C,BX,'e24','vwap',PINK,clamp((u-0.6)/0.6,0,1),30);
   note('intermediate trend vs.\nthe whole futures session',C.bx(BX)-520,C.py(RV.vwap[BX])+90,clamp((u-1.2)/0.6,0,1),PINK,32,0)}
 else if(S.id===4){header('TWO WAYS TO USE IT');title('A LATER ENTRY, OR A REASON TO STAY');chart(C,BX+3,['e5','e24','vwap','cy'],{});legend(1600,280,['e5','e24','vwap','cy']);
   xmark(C,RX,'e5','vwap',EC.e5,1);xmark(C,BX,'e24','vwap','#111',1);
   stepCard(['a later, more confirmed opportunity','a reason to keep a red-cross position'],[1,2.5],u,1430,600)}
 else if(S.id===5){header('NO NEED TO WAIT FOR BOTH');title('DIFFERENT STAGES, SAME DEVELOPMENT');chart(C,BX+3,['e5','e24','vwap','cy'],{});legend(1600,280,['e5','e24','vwap','cy']);
   xmark(C,RX,'e5','vwap',EC.e5,1);xmark(C,BX,'e24','vwap','#111',1);const p=clamp((u-1)/0.6,0,1);
   if(p>0){const y=C.py(Math.min(...RV.l))+50;x.save();x.globalAlpha=p;x.strokeStyle=INK;x.lineWidth=3;x.beginPath();x.moveTo(C.bx(RX),y);x.lineTo(C.bx(BX),y);x.moveTo(C.bx(RX),y-12);x.lineTo(C.bx(RX),y+12);x.moveTo(C.bx(BX),y-12);x.lineTo(C.bx(BX),y+12);x.stroke();x.restore();note('red = earlier',C.bx(RX)-200,y+40,p,EC.e5,30,0);note('black = more confirmed, later price',C.bx(BX)-60,y+40,p,INK,30,0)}}
 else if(S.id===6){header('IN A CONTINUATION');title('A NEW BLACK CROSS ISN\'T REQUIRED');chart(C,RV.wick,['e24','vwap','cy'],{});legend(1600,280,['e24','vwap','cy']);
   note('black stays above both VWAPs:\nthe relationship holds',C.bx(RV.black+6),C.py(RV.e24[RV.black+10])+90,clamp((u-0.8)/0.6,0,1),GRN,32,0)}
 else if(S.id===9){closing(u,['RED IS DEVELOPMENT.','BLACK IS','CONFIRMATION.'],2,LT(9,1))}
 if(S.id>=2&&S.id<=6)disclaim();caption(t);}
