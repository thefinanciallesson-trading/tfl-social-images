// Trading, Explained Simply — shared engine (1080x1920, notebook paper, chunked captions, watermark)
const c=document.getElementById('c'),x=c.getContext('2d');
const INK='#2B2B2B',RED='#C8423B',GREEN='#2E9E5B',BLUE='#2F6DB5',GOLD='#C9A24A',YEL='#FFDD45',GRAY='#8B8B8B',PAPER='#FFFDF6',ORANGE='#E8892B',PINK='#D6478F',CYAN='#1FA5B8',PURPLE='#7A4FB5';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),ease=t=>{t=clamp(t,0,1);return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2},lerp=(a,b,t)=>a+(b-a)*t;
const rnd=i=>{const s=Math.sin(i*12.9898+78.233)*43758.5453;return s-Math.floor(s)};
function rr(X,Y,W,H,R){x.beginPath();x.moveTo(X+R,Y);x.arcTo(X+W,Y,X+W,Y+H,R);x.arcTo(X+W,Y+H,X,Y+H,R);x.arcTo(X,Y+H,X,Y,R);x.arcTo(X,Y,X+W,Y,R);x.closePath()}
function txt(s,X,Y,font,col=INK,al='left',a=1){if(a<=0)return;x.save();x.globalAlpha=a;x.font=font;x.fillStyle=col;x.textAlign=al;x.fillText(s,X,Y);x.restore()}
function arrow(x1,y1,x2,y2,p,col,lw=5){if(p<=0)return;const X=x1+(x2-x1)*p,Y=y1+(y2-y1)*p;x.save();x.strokeStyle=col;x.fillStyle=col;x.lineWidth=lw;x.lineCap='round';x.beginPath();x.moveTo(x1,y1);x.lineTo(X,Y);x.stroke();
 if(p>.9){const a=Math.atan2(y2-y1,x2-x1);x.beginPath();x.moveTo(X,Y);x.lineTo(X-22*Math.cos(a-.45),Y-22*Math.sin(a-.45));x.lineTo(X-22*Math.cos(a+.45),Y-22*Math.sin(a+.45));x.closePath();x.fill()}x.restore()}
function pill(s,X,Y,bg,fg,a,size=34,al='center',font='PM'){if(a<=0)return 0;x.save();x.globalAlpha=a;x.font=`${size}px ${font}`;const w=x.measureText(s).width+36,h=size+22;const x0=al==='center'?X-w/2:al==='right'?X-w:X;
 x.fillStyle='rgba(0,0,0,.15)';rr(x0+4,Y-h/2+5,w,h,12);x.fill();x.fillStyle=bg;rr(x0,Y-h/2,w,h,12);x.fill();if(bg===PAPER||bg==='#fff'){x.strokeStyle=fg;x.lineWidth=3;x.stroke()}x.fillStyle=fg;x.textAlign='center';x.fillText(s,x0+w/2,Y+size*0.36);x.restore();return w}
function sticky(lines,X,Y,W,a,rot=-0.02,bg=YEL,size=50){if(a<=0)return;const H=lines.length*size*1.15+40;x.save();x.globalAlpha=a;x.translate(X,Y);x.rotate(rot);x.fillStyle='rgba(0,0,0,.15)';rr(-W/2+5,-H/2+6,W,H,12);x.fill();x.fillStyle=bg;rr(-W/2,-H/2,W,H,12);x.fill();
 x.fillStyle=INK;x.textAlign='center';x.font=`${size}px PM`;lines.forEach((s,i)=>{const col=typeof s==='object'?s[1]:INK;x.fillStyle=col;x.fillText(typeof s==='object'?s[0]:s,0,-H/2+20+size*0.95+i*size*1.15)});x.restore()}
function bracket(x0,x1,y,col,lab,a,up=true){if(a<=0)return;const d=up?10:-10;x.save();x.globalAlpha=a;x.strokeStyle=col;x.lineWidth=4;x.beginPath();x.moveTo(x0,y+d);x.lineTo(x0,y);x.lineTo(x1,y);x.lineTo(x1,y+d);x.stroke();x.restore();if(lab)txt(lab,(x0+x1)/2,up?y-14:y+44,'700 46px CV',col,'center',a)}
function hbox(x0,y0,x1,y1,col,a,fill=0.10){if(a<=0)return;x.save();x.globalAlpha=a;x.fillStyle=col;x.globalAlpha=a*fill;rr(x0,y0,x1-x0,y1-y0,14);x.fill();x.globalAlpha=a;x.strokeStyle=col;x.lineWidth=4;x.setLineDash([12,8]);rr(x0,y0,x1-x0,y1-y0,14);x.stroke();x.restore()}
// ---------- chunks (a few words at a time; she reads these) ----------
let SC=[];function chunks(CH,start=0.5){let t0=start;SC=CH.map(s=>{const d=Math.max(1.5,s.split(' ').length/2.7+0.55);const L={tx:s,t0,t1:t0+d};t0+=d;return L});window.DUR=t0+1.2}
const at=i=>SC[i].t0,P=(t,i,d=.5)=>ease((t-at(i))/d),SPAN=(t,i,j,d=.45)=>P(t,i,d)*(1-(j==null?0:P(t,j,d)));
// ---------- paper ----------
let paper;function makePaper(){const p=document.createElement('canvas');p.width=1080;p.height=1920;const g=p.getContext('2d');
 let gr=g.createLinearGradient(0,0,1080,1920);gr.addColorStop(0,'#A88E66');gr.addColorStop(1,'#8E7652');g.fillStyle=gr;g.fillRect(0,0,1080,1920);
 for(let i=0;i<9000;i++){g.fillStyle=`rgba(${i%2?60:255},${i%2?40:240},${i%2?20:200},0.05)`;g.fillRect(rnd(i)*1080,rnd(i+7)*1920,2,2)}
 g.fillStyle='rgba(0,0,0,.25)';g.fillRect(34,38,1024,1856);g.fillStyle='#F8F4EA';g.fillRect(24,24,1032,1872);
 g.strokeStyle='#C9D6E6';g.lineWidth=2;for(let y=170;y<1880;y+=48){g.beginPath();g.moveTo(24,y);g.lineTo(1056,y);g.stroke()}
 g.strokeStyle='rgba(200,66,59,.35)';g.beginPath();g.moveTo(60,24);g.lineTo(60,1896);g.stroke();paper=p}
function header(n){txt('TRADING, EXPLAINED SIMPLY · EPISODE '+n,90,160,'26px PH',GRAY)}
function hud(items,a=1){if(a<=0)return;x.save();x.globalAlpha=a;x.fillStyle='rgba(255,253,246,.92)';rr(80,186,920,62,12);x.fill();x.strokeStyle='#D9CFB8';x.lineWidth=2;x.stroke();x.restore();
 const W=920/items.length;items.forEach(([k,v,col],j)=>{const X0=104+j*W;txt(k,X0,214,'22px PH',GRAY,'left',a);txt(v||'—',X0,240,'30px PM',col||INK,'left',a)})}
function title(t,a,b,endIdx,y=670){const tA=ease((t-0.15)/0.5)*(endIdx==null?1:1-P(t,endIdx,0.5));if(tA<=0)return;x.save();x.globalAlpha=tA;let tf=88;x.font=tf+'px PM';while(x.measureText(a+' '+b).width>860&&tf>50){tf-=2;x.font=tf+'px PM'}const wa=x.measureText(a+' ').width,wb=x.measureText(b).width,W=wa+wb;
 x.save();x.fillStyle=YEL;x.translate(540-W/2-16,y-tf*0.8);x.rotate(-0.012);x.fillRect(0,0,W+32,tf*0.98);x.restore();x.fillStyle=INK;x.textAlign='left';x.fillText(a,540-W/2,y);x.fillStyle=RED;x.fillText(b,540-W/2+wa,y);x.restore()}
// ---------- chart helper ----------
function chart(o){const C=Object.assign({x0:80,x1:880,y0:320,y1:1130,n:20,lo:99,hi:111},o);C.cw=(C.x1-C.x0)/(C.n+(C.pad==null?2:C.pad));
 C.X=i=>C.x0+C.cw*(i+0.5);C.Y=v=>C.y1-(C.y1-C.y0)*(v-C.lo)/(C.hi-C.lo);
 C.frame=(a,step=2,times=null,lblA=a)=>{if(a<=0)return;x.save();x.globalAlpha=a;x.strokeStyle='#9A9A9A';x.lineWidth=3;x.beginPath();x.moveTo(C.x0,C.y1+10);x.lineTo(C.x1+14,C.y1+10);x.moveTo(C.x1+14,C.y0-10);x.lineTo(C.x1+14,C.y1+10);x.stroke();
  for(let v=Math.ceil(C.lo/step)*step;v<=C.hi;v+=step){x.globalAlpha=a*.25;x.setLineDash([6,8]);x.beginPath();x.moveTo(C.x0,C.Y(v));x.lineTo(C.x1+14,C.Y(v));x.stroke();x.setLineDash([]);x.globalAlpha=a;txt('$'+v,C.x1+26,C.Y(v)+11,'30px PH','#7A7A7A','left',lblA)}
  if(times)times.forEach(([i,s])=>txt(s,C.X(i),C.y1+48,'28px PH','#7A7A7A','center',a));x.restore()};
 C.candle=(i,d,a=1,o={})=>{if(a<=0)return;const xx=o.cx!=null?o.cx:C.X(i),w=(o.w||C.cw*0.66);const up=d.c>=d.o;const col=o.col||(up?GREEN:RED);x.save();x.globalAlpha=a;x.strokeStyle=col;x.lineWidth=o.lw||4;
  const wp=o.wick==null?1:o.wick;if(wp>0){const top=Math.max(d.o,d.c),bot=Math.min(d.o,d.c);x.beginPath();x.moveTo(xx,C.Y(top));x.lineTo(xx,C.Y(top+(d.h-top)*wp));x.moveTo(xx,C.Y(bot));x.lineTo(xx,C.Y(bot-(bot-d.l)*wp));x.stroke()}
  const bp=o.body==null?1:o.body;const y1=C.Y(Math.max(d.o,d.c)),y2=C.Y(Math.min(d.o,d.c));const hh=Math.max(3,y2-y1)*bp;x.fillStyle=col;if(up)x.fillRect(xx-w/2,y2-hh,w,hh);else x.fillRect(xx-w/2,y1,w,hh);
  if(o.ghost){x.strokeStyle=col;x.lineWidth=3;x.setLineDash([8,6]);x.fillStyle='rgba(0,0,0,0)';x.strokeRect(xx-w/2,y1,w,Math.max(3,y2-y1));}x.restore()};
 C.tag=(v,a=1,col=BLUE,fromX=null)=>{if(a<=0)return;const ty=C.Y(v);x.save();x.globalAlpha=a;if(fromX!=null){x.setLineDash([4,6]);x.strokeStyle=col;x.globalAlpha=a*.6;x.beginPath();x.moveTo(fromX,ty);x.lineTo(C.x1+14,ty);x.stroke();x.setLineDash([]);x.globalAlpha=a}
  x.fillStyle=col;x.beginPath();x.moveTo(C.x1+14,ty);x.lineTo(C.x1+30,ty-22);x.lineTo(C.x1+150,ty-22);x.lineTo(C.x1+150,ty+22);x.lineTo(C.x1+30,ty+22);x.closePath();x.fill();x.restore();txt('$'+v.toFixed(2),C.x1+90,ty+10,'28px PH','#fff','center',a)};
 C.hline=(v,col,a,lab,dash=[14,8],lw=4)=>{if(a<=0)return;x.save();x.globalAlpha=a;x.strokeStyle=col;x.lineWidth=lw;x.setLineDash(dash);x.beginPath();x.moveTo(C.x0,C.Y(v));x.lineTo(C.x1+14,C.Y(v));x.stroke();x.restore();if(lab)pill(lab,C.x0+10,C.Y(v),col,'#fff',a,28,'left')};
 return C}
// live-forming candle: close wanders toward final; returns partial OHLC
function forming(d,f,seed){const path=d.o+(d.c-d.o)*ease(f)+Math.sin(f*9+seed)*0.35*(1-f);return {o:d.o,c:path,h:Math.max(d.o,path,d.o+(d.h-Math.max(d.o,d.c))*f+Math.max(d.o,d.c)-d.o),l:Math.min(d.o,path,d.o-(d.o-Math.min(d.o,d.c))-(Math.min(d.o,d.c)-d.l)*f)}}
function series(n,drift,start=100,vol=1.2,seed=0){const D=[];let p=start;for(let i=0;i<n;i++){const o=p;const cl=o+drift(i)+(rnd(i+seed)-.5)*vol;const hi=Math.max(o,cl)+rnd(i+50+seed)*0.5+0.12,lo=Math.min(o,cl)-rnd(i+90+seed)*0.5-0.12;D.push({o,c:cl,h:hi,l:lo});p=cl}return D}
// ---------- caption box + watermark ----------
function caption(t){const L=SC.find(l=>t>=l.t0&&t<l.t1);if(!L)return;const a=clamp((t-L.t0)/0.12,0,1);
 x.save();let fs=60;x.font=fs+'px PM';while(x.measureText(L.tx).width>900&&fs>48){fs-=2;x.font=fs+'px PM'}
 let lines=[L.tx];if(x.measureText(L.tx).width>900){const w=L.tx.split(' ');let best=1,bd=1e9;for(let k=1;k<w.length;k++){const d=Math.abs(x.measureText(w.slice(0,k).join(' ')).width-x.measureText(w.slice(k).join(' ')).width);if(d<bd){bd=d;best=k}}lines=[w.slice(0,best).join(' '),w.slice(best).join(' ')];fs=56;x.font=fs+'px PM';while(Math.max(...lines.map(l=>x.measureText(l).width))>880&&fs>40){fs-=2;x.font=fs+'px PM'}}
 const tw=Math.max(...lines.map(l=>x.measureText(l).width));const w=Math.min(980,tw+80);const H=lines.length>1?fs*2.25+30:110;const Y0=lines.length>1?1265:1300;x.globalAlpha=a;
 x.fillStyle='rgba(0,0,0,.18)';rr(540-w/2+5,Y0+6,w,H,22);x.fill();x.fillStyle='#FFFFFF';rr(540-w/2,Y0,w,H,22);x.fill();x.strokeStyle=INK;x.lineWidth=4;x.stroke();
 x.fillStyle=INK;x.textAlign='center';const s=0.9+0.1*ease((t-L.t0)/0.15);lines.forEach((ln,k)=>{x.save();x.translate(540,lines.length>1?Y0+18+fs*0.95+k*fs*1.12:Y0+76);x.scale(s,s);x.fillText(ln,0,0);x.restore()});x.restore()}
function watermark(){x.save();x.globalAlpha=0.35;x.font='40px PM';x.fillStyle='#8B8170';x.textAlign='center';x.fillText('www.thefinanciallesson.com',540,1500);x.restore()}
function draw(t){x.setTransform(1,0,0,1,0,0);if(!paper)makePaper();x.drawImage(paper,0,0);EP.draw(t);caption(t);watermark()}
// candles that follow waypoints [[i,price],...]
function wp(points,seed=0,vol=0.35,wick=0.35){const n=points[points.length-1][0]+1;const D=[];let p=points[0][1];
 for(let i=0;i<n;i++){let k=0;while(k<points.length-2&&i>points[k+1][0])k++;const [i0,v0]=points[k],[i1,v1]=points[k+1];const base=i1===i0?v1:lerp(v0,v1,(i-i0)/(i1-i0));
  const o=p;let cl=base+(rnd(i*7+seed)-.5)*vol;if(points.some(q=>q[0]===i))cl=points.find(q=>q[0]===i)[1];
  D.push({o,c:cl,h:Math.max(o,cl)+0.08+rnd(i+seed+40)*wick,l:Math.min(o,cl)-0.08-rnd(i+seed+80)*wick});p=cl}return D}
function grow(t,t0,dur,n){return Math.min(n,Math.floor(clamp((t-t0)/dur,0,1)*n)+1)}
function dot(X,Y,col,a,r=11){if(a<=0)return;x.save();x.globalAlpha=a;x.fillStyle=col;x.beginPath();x.arc(X,Y,r,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=3;x.stroke();x.restore()}
function poly(pts,col,a,lw=5,dash=null){if(a<=0||pts.length<2)return;x.save();x.globalAlpha=a;x.strokeStyle=col;x.lineWidth=lw;x.lineJoin='round';if(dash)x.setLineDash(dash);x.beginPath();pts.forEach(([X,Y],i)=>i?x.lineTo(X,Y):x.moveTo(X,Y));x.stroke();x.restore()}
function emaArr(v,n){const k=2/(n+1);let e=v[0];return v.map(z=>e=z*k+e*(1-k))}
function vwapArr(D,start,V){const out=[];let pv=0,vv=0;D.forEach((d,i)=>{if(i<start){out.push(null);return}const vol=V?V[i]:1;pv+=(d.h+d.l+d.c)/3*vol;vv+=vol;out.push(pv/vv)});return out}
// draw an EMA line (white gets a gray outline so it shows on paper)
function emaLine(C,arr,col,a,lw=5,from=0,to=null){const pts=[];const e=to==null?arr.length:to;for(let i=from;i<e;i++)if(arr[i]!=null)pts.push([C.X(i),C.Y(arr[i])]);if(col==='#FFFFFF'){poly(pts,'#9A9A9A',a,lw+4)}poly(pts,col,a,lw)}
const RB={5:RED,8:ORANGE,13:'#E8C21E',24:'#222222',110:'#2F6DB5',250:'#FFFFFF'};
// Rainbow data set: warm-up history so the slow EMAs and the futures VWAP are realistic, then a display window
function rmmSet(pts,seed,o={}){const warm=o.warm||300,p0=pts[0][1];const full=[[0,p0+(o.wd||0.8)],[Math.floor(warm*0.5),p0+(o.wm||-0.4)],[warm-1,p0]].concat(pts.map(([i,v])=>[i+warm,v]));
 const A=wp(full,seed,o.vol||0.35,o.wick||0.25);const V=A.map((d,i)=>0.6+rnd(i+seed*3)*0.8);const cl=A.map(d=>d.c);const E={};[5,8,13,24,110,250].forEach(n=>E[n]=emaArr(cl,n).slice(warm));
 const PV=vwapArr(A,warm-(o.pa||80),V).slice(warm),CV=vwapArr(A,warm+(o.ca==null?4:o.ca),V).slice(warm);return {D:A.slice(warm),E,PV,CV,N:A.length-warm}}
function vwapLines(C,S,a,n,labels=true,cyanName='NY VWAP'){const e=n==null?S.N:Math.min(n,S.N);emaLine(C,S.PV,PINK,a,5,0,e);emaLine(C,S.CV,CYAN,a,5,0,e);
 if(labels&&a>0){const i=e-1;const yp=C.Y(S.PV[i]),yc=S.CV[i]!=null?C.Y(S.CV[i]):yp+60;const sep=Math.abs(yp-yc)<44?(yp<yc?-1:1)*(44-Math.abs(yp-yc))/2:0;pill('FUTURES VWAP',C.x1+18,yp+sep,PINK,'#fff',a,20,'left');if(S.CV[i]!=null)pill(cyanName,C.x1+18,yc-sep,CYAN,'#fff',a,20,'left')}}
