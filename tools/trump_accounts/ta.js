// Trump Accounts explainer: green-screen background. Visuals live in y 120-1180; bottom kept clear for her.
const CH=[
"Let's remove politics from the conversation",
"and talk about the financial future of our children.",
"What exactly is a Trump Account, and how could it benefit your child?",
"It's a tax-advantaged investment account for children under 18 with a valid Social Security number.",
"Eligible U.S. citizens born between 2025 and 2028 qualify for a $1,000 government contribution.",
"Parents, grandparents, friends, and family members can collectively contribute up to $5,000 annually.",
"Employers can also contribute up to $2,500 within that limit.",
"Your child doesn't need earned income,",
"and the investments can grow tax-deferred.",
"Now, let's talk about what's happening.",
"On December 21st, SpaceX and Elon Musk distributed two shares of SpaceX stock to 9.2 million children.",
"Michael and Susan Dell have also pledged $6.25 billion to support millions of children.",
"Additional qualifying philanthropic contributions can be made without counting toward the standard $5,000 annual limit.",
"But let me explain why starting this early is so significant.",
"Let's talk numbers.",
"If your newborn receives $1,000, you never contribute another dollar,",
"and the investment averages an 8% annual return,",
"that could grow to approximately $149,000 by age 65.",
"Now, let's say you contribute $5,000 annually for 18 years, starting with that initial $1,000.",
"At age 18: approximately $191,000.",
"At age 24: approximately $303,000.",
"At age 30: approximately $481,000.",
"At age 40: over $1 million.",
"At age 50: approximately $2.2 million.",
"At age 65: approximately $7.1 million.",
"That's without contributing another dollar after age 18.",
"These are hypothetical projections, not guaranteed returns, and they don't account for taxes, fees, or inflation.",
"Now, let's talk about a potential plan.",
"From birth to age 18, claim the account, contribute what you can comfortably afford, and allow compound growth to do its job.",
"From age 18 to 24, consider leaving the money invested.",
"During this time, teach your child financial literacy, investing, and tax planning.",
"At age 24, evaluate converting the account into a Roth IRA.",
"Why age 24? Because the kiddie tax generally no longer applies.",
"The taxable portion of the conversion would be based on your child's own income tax circumstances",
"rather than potentially being subject to their parents' tax rate.",
"However, converting approximately $303,000 in one year could create a significant tax bill.",
"Instead, consider partial conversions over several years, particularly during lower-income years.",
"There is no annual dollar limit on Roth conversions, and earned income is not required to complete one.",
"Once converted, the investments can continue growing, with qualified Roth IRA withdrawals eventually being tax-free.",
"This is a strategy that should be evaluated with a tax professional.",
"If cybersecurity is a concern, use the official platform, secure your account, and enable multifactor authentication where available.",
"Whether you can contribute $25 a month, $100 a month, $5,000 annually, or nothing at all,",
"understand the significance of starting early.",
"You don't have to be wealthy to begin building wealth.",
"Ultimately, the decision you're making today is yours, and that's perfectly fine.",
"But please understand that the financial decisions we make today can significantly impact where our children stand financially among their peers tomorrow.",
"Some children will enter adulthood learning how to build wealth.",
"Others will enter adulthood with nearly two decades of wealth-building already behind them.",
"That's the difference I want you to understand."];
{let t0=0.6;SC=CH.map(s=>{const w=s.split(' ').length,n=(s.match(/\d[\d,.]*/g)||[]).length;const d=Math.max(1.7,w/2.5+n*0.35+0.6);const L={tx:s,t0,t1:t0+d};t0+=d;return L});window.DUR=t0+1.8}
const cue=(k,j,def)=>(window.CUE&&window.CUE[k])?window.CUE[k][j]:def;
const SA=(t,s,e)=>ease((t-at(s)+0.1)/0.45)*(e==null?1:1-ease((t-at(e)+0.35)/0.35));
const loc=(t,i)=>t-at(i), dur=i=>SC[i].t1-SC[i].t0;
function fit(s,X,Y,size,maxW,col=INK,al='center',a=1,font='PM'){if(a<=0)return;x.save();let f=size;x.font=`${f}px ${font}`;while(x.measureText(s).width>maxW&&f>20){f-=2;x.font=`${f}px ${font}`}x.globalAlpha=a;x.fillStyle=col;x.textAlign=al;x.fillText(s,X,Y);x.restore();return f}
function hl(s,X,Y,size,a,bg=YEL,col=INK,maxW=900){if(a<=0)return;x.save();let f=size;x.font=`${f}px PM`;while(x.measureText(s).width>maxW&&f>20){f-=2;x.font=`${f}px PM`}const W=x.measureText(s).width;x.globalAlpha=a;
 x.save();x.fillStyle=bg;x.translate(X-W/2-18,Y-f*0.82);x.rotate(-0.012);x.fillRect(0,0,(W+36)*clamp(a*1.2,0,1),f*1.02);x.restore();x.fillStyle=col;x.textAlign='center';x.fillText(s,X,Y);x.restore()}
function card(x0,y0,w,h,a,bd=INK,bg='#FFFFFF'){if(a<=0)return;x.save();x.globalAlpha=a;x.fillStyle='rgba(0,0,0,.14)';rr(x0+6,y0+8,w,h,22);x.fill();x.fillStyle=bg;rr(x0,y0,w,h,22);x.fill();x.strokeStyle=bd;x.lineWidth=4;x.stroke();x.restore()}
function check(X,Y,a,col=GREEN,s=1){if(a<=0)return;x.save();x.globalAlpha=a;x.fillStyle=col;x.beginPath();x.arc(X,Y,26*s,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=6*s;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(X-12*s,Y);x.lineTo(X-3*s,Y+10*s);x.lineTo(X+13*s,Y-10*s);x.stroke();x.restore()}
function cross(X,Y,a,s=1){if(a<=0)return;x.save();x.globalAlpha=a;x.fillStyle=RED;x.beginPath();x.arc(X,Y,26*s,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=6*s;x.lineCap='round';x.beginPath();x.moveTo(X-10*s,Y-10*s);x.lineTo(X+10*s,Y+10*s);x.moveTo(X+10*s,Y-10*s);x.lineTo(X-10*s,Y+10*s);x.stroke();x.restore()}
function person(X,Y,s,col,a){if(a<=0)return;x.save();x.globalAlpha=a;x.fillStyle=col;x.beginPath();x.arc(X,Y-46*s,22*s,0,7);x.fill();x.beginPath();x.arc(X,Y+14*s,38*s,Math.PI,0);x.closePath();x.fill();x.restore()}
function coin(X,Y,r,a,lab){if(a<=0)return;x.save();x.globalAlpha=a;x.fillStyle='#B8892E';x.beginPath();x.arc(X+3,Y+5,r,0,7);x.fill();x.fillStyle=GOLD;x.beginPath();x.arc(X,Y,r,0,7);x.fill();x.strokeStyle='#E9CD7E';x.lineWidth=5;x.beginPath();x.arc(X,Y,r*0.78,0,7);x.stroke();x.restore();if(lab)fit(lab,X,Y+r*0.2,r*0.62,r*1.6,'#fff','center',a)}
function jar(X,Y,w,h,fill,a,lab,col=GREEN){if(a<=0)return;x.save();x.globalAlpha=a;x.fillStyle='rgba(255,255,255,.7)';rr(X-w/2,Y-h,w,h,30);x.fill();x.save();rr(X-w/2,Y-h,w,h,30);x.clip();x.fillStyle=col;x.globalAlpha=a*0.85;x.fillRect(X-w/2,Y-h*fill,w,h*fill);x.restore();x.globalAlpha=a;x.strokeStyle=INK;x.lineWidth=5;rr(X-w/2,Y-h,w,h,30);x.stroke();x.fillStyle=INK;rr(X-w/2-14,Y-h-26,w+28,30,10);x.fill();x.restore();if(lab)fit(lab,X,Y+54,40,w+200,INK,'center',a,'PH')}
function sprout(X,Y,g,a){if(a<=0||g<=0)return;x.save();x.globalAlpha=a;x.fillStyle='#8E6B45';x.beginPath();x.ellipse(X,Y,150,34,0,0,7);x.fill();const H=230*g;x.strokeStyle=GREEN;x.lineWidth=10;x.lineCap='round';x.beginPath();x.moveTo(X,Y-10);x.quadraticCurveTo(X-14,Y-H*0.5,X,Y-H);x.stroke();
 const l=ease((g-0.4)/0.6);x.fillStyle=GREEN;[[1,0.55],[-1,0.72],[1,0.92]].forEach(([d,p],k)=>{const s=l*(k==2?1.1:0.9);x.save();x.translate(X+d*4,Y-H*p);x.rotate(d*-0.6);x.beginPath();x.ellipse(d*42*s,0,46*s,20*s,0,0,7);x.fill();x.restore()});x.restore()}
function shield(X,Y,s,a){if(a<=0)return;x.save();x.globalAlpha=a;x.translate(X,Y);x.scale(s,s);x.fillStyle=BLUE;x.beginPath();x.moveTo(0,-140);x.lineTo(120,-95);x.quadraticCurveTo(120,70,0,150);x.quadraticCurveTo(-120,70,-120,-95);x.closePath();x.fill();
 x.fillStyle='#fff';rr(-48,-10,96,80,12);x.fill();x.strokeStyle='#fff';x.lineWidth=14;x.beginPath();x.arc(0,-12,32,Math.PI,0);x.stroke();x.fillStyle=BLUE;x.beginPath();x.arc(0,22,11,0,7);x.fill();x.fillRect(-5,22,10,26);x.restore()}
function money(v){if(v>=1e6)return '$'+(v/1e6).toFixed(v>=1e7?1:2).replace(/\.?0+$/,'')+'M';if(v>=1e3)return '$'+Math.round(v/1e3)+'K';return '$'+Math.round(v)}
function moneyFull(v){return '$'+Math.round(v).toLocaleString('en-US')}
function disc(){txt('Educational only · Not financial or tax advice',540,92,'28px PH','#8B8170','center',0.85);txt('www.thefinanciallesson.com',540,134,'32px PM','#8B8170','center',0.6)}
// growth table
const V2=[1000];for(let a=1;a<=65;a++)V2[a]=V2[a-1]*1.08+(a<=18?5000:0);
const V1=[1000];for(let a=1;a<=65;a++)V1[a]=V1[a-1]*1.08;
const vAt=(V,age)=>{const a=Math.floor(age),f=age-a;return a>=65?V[65]:V[a]+(V[a+1]-V[a])*f};

const EP={draw(t){disc();
// A — politics out, children's future in
{const a=SA(t,0,2);if(a>0){const s=ease((loc(t,0)-1.0)/0.5);fit('POLITICS',540,400,150,820,'#9A9A9A','center',a);
 if(s>0){x.save();x.globalAlpha=a;x.strokeStyle=RED;x.lineWidth=16;x.lineCap='round';x.beginPath();x.moveTo(170,350);x.lineTo(170+740*s,365);x.stroke();x.restore()}
 const b=a*P(t,1,0.5);sprout(540,930,ease(loc(t,1)/1.6),b);person(380,930,1.3,BLUE,b);person(700,930,1.0,PINK,b);
 hl("Our children's",540,1070,80,b);fit('financial future',540,1160,80,900,GREEN,'center',b)}}
// B — question
{const a=SA(t,2,3);if(a>0){x.save();x.globalAlpha=a;x.fillStyle=YEL;x.beginPath();x.arc(540,430,170,0,7);x.fill();x.restore();fit('?',540,510,240,300,INK,'center',a);
 fit('What exactly is a',540,740,70,900,INK,'center',a);hl('Trump Account?',540,850,100,a);fit('…and how could it help your child?',540,980,56,920,GRAY,'center',a*P(t,2,0.5)*ease((loc(t,2)-1.8)/0.5),'PM')}}
// C — definition + $1,000
{const a=SA(t,3,5);if(a>0){card(90,170,900,420,a);fit('Tax-advantaged',540,265,72,820,INK,'center',a);fit('investment account',540,345,72,820,BLUE,'center',a);
 const r1=a*ease((t-cue('c3',0,at(3)+1.6))/0.4),r2=a*ease((t-cue('c3',1,at(3)+3.0))/0.4);check(170,440,r1);fit('For children under 18',215,458,50,720,INK,'left',r1,'PM');check(170,525,r2);fit('Valid Social Security number',215,543,50,720,INK,'left',r2,'PM');
 const b=a*P(t,4,0.5);pill('U.S. citizen · born 2025–2028',540,660,BLUE,'#fff',b,42);
 const L4=t-cue('c4',0,at(4));const drop=ease((L4-1.4)/0.9);jar(540,1110,300,260,0.12+0.3*drop,b,"Your child's account");coin(540,lerp(760,960,drop),80,b*(1-ease((L4-2.4)/0.3)),'$1,000');
 const c=b*ease((L4-2.3)/0.4);pill('+$1,000',540,930,GREEN,'#fff',c,58);fit('one-time government contribution',540,1235,40,900,GRAY,'center',c,'PH')}}
// D — contributors + employer
{const a=SA(t,5,7);if(a>0){const who=[['Parents',BLUE],['Grandparents',PURPLE],['Friends',ORANGE],['Family',PINK]];
 who.forEach(([n,col],k)=>{const X=180+k*240,b=a*ease((loc(t,5)-k*0.45)/0.4);person(X,330,1.2,col,b);fit(n,X,430,40,230,INK,'center',b,'PH');arrow(X,460,540+(X-540)*0.25,600,b*ease((loc(t,5)-1.6)/0.6),'#9A9A9A',5)});
 const b=a*ease((loc(t,5)-2.2)/0.4);hl('Up to $5,000 / year',540,690,78,b);fit('combined, from everyone',540,760,46,900,GRAY,'center',b,'PH');
 // stacked bar
 const c=a*P(t,6,0.5);const X0=110,W=860,Y0=860,H=110;if(b>0){x.save();x.globalAlpha=b;x.fillStyle=GREEN;rr(X0,Y0,W,H,18);x.fill();x.restore();fit('$5,000 yearly limit',X0+W/2,Y0+H/2+18,48,800,'#fff','center',b*(1-c))}
 if(c>0){const g=ease((loc(t,6)-0.3)/0.7);x.save();x.globalAlpha=c;x.fillStyle=BLUE;rr(X0,Y0,W/2*g,H,18);x.fill();x.restore();fit('Employer',X0+W/4,Y0+48,40,400,'#fff','center',c*g);fit('up to $2,500',X0+W/4,Y0+92,40,400,'#fff','center',c*g);
  fit('Family and friends',X0+W*0.75,Y0+70,40,400,'#fff','center',c*g);bracket(X0,X0+W,Y0+H+20,INK,null,c,false);fit('all inside the same $5,000',540,Y0+H+90,46,900,INK,'center',c*g,'PM')}}}
// E — no earned income, tax-deferred
{const a=SA(t,7,9);if(a>0){card(110,220,860,330,a);check(200,385,a,GREEN,1.6);fit('No earned income',600,370,62,620,INK,'center',a);fit('needed',600,445,62,620,INK,'center',a);fit('(no job required)',600,505,40,620,GRAY,'center',a,'PH');
 const b=a*P(t,8,0.5);card(110,640,860,420,b);fit('Grows tax-deferred',540,730,66,800,GREEN,'center',b);
 const g=ease(loc(t,8)/1.6);[0.25,0.42,0.62,0.9].forEach((h,k)=>{const hh=230*h*ease(g*1.4-k*0.18);if(b>0){x.save();x.globalAlpha=b;x.fillStyle=GREEN;x.fillRect(300+k*130,1020-hh,90,hh);x.restore()}});
 arrow(270,990,850,780,b*ease((loc(t,8)-0.8)/0.8),INK,6)}}
// F — what's happening
{const a=SA(t,9,13);if(a>0){hl("What's happening",540,230,80,a);
 const b=a*P(t,10,0.5);card(90,300,900,300,b);if(b>0){x.save();x.globalAlpha=b;x.fillStyle=RED;rr(120,330,170,170,16);x.fill();x.fillStyle='#fff';rr(120,380,170,120,0);x.fill();x.restore();fit('DEC',205,368,34,150,'#fff','center',b);fit('21',205,478,90,150,INK,'center',b)}
 fit('SpaceX + Elon Musk',320,380,50,640,INK,'left',b);fit('2 shares of SpaceX stock each',320,445,42,640,BLUE,'left',b,'PM');
 const L10=t-cue('c10',0,at(10));const cnt=Math.round(9.2e6*ease((L10-2.0)/1.2));fit('→ '+(cnt>=9.2e6?'9.2 million':cnt.toLocaleString('en-US'))+' children',320,520,50,640,GREEN,'left',b*ease((L10-1.8)/0.3));fit('in claimed accounts',320,570,34,640,GRAY,'left',b*ease((L10-3.5)/0.4),'PH');
 const c=a*P(t,11,0.5);card(90,640,900,230,c);fit('Michael and Susan Dell',540,715,50,840,INK,'center',c);hl('$6.25 billion pledged',540,800,62,c,'#BFE6CB');fit('to support millions of children',540,850,36,840,GRAY,'center',c,'PH');
 const d=a*P(t,12,0.5);card(90,910,900,260,d,GOLD,'#FFF8E2');fit('+ Qualifying philanthropic gifts',540,985,46,840,INK,'center',d);
 fit("don't count toward",540,1060,56,840,INK,'center',d*ease((t-cue('c12',0,at(12)+1.6))/0.4));fit('the $5,000 yearly limit',540,1130,56,840,RED,'center',d*ease((t-cue('c12',0,at(12)+1.6))/0.4))}}
// G — why early / numbers
{const a=SA(t,13,15);if(a>0){fit('Why starting',540,500,90,900,INK,'center',a);hl('EARLY',540,640,150,a);fit('is so significant',540,770,80,900,INK,'center',a);
 const b=a*P(t,14,0.4);pill("Let's talk numbers",540,960,INK,'#fff',b,64)}}
// H — chart 1
{const a=SA(t,15,18);if(a>0){
 const p1=a*P(t,15,0.4),p2=a*ease((loc(t,15)-1.7)/0.4),p3=a*P(t,16,0.4);pill('$1,000 at birth',300,210,GREEN,'#fff',p1,40);pill('$0 added after',760,210,'#9A9A9A','#fff',p2,40);pill('8% average yearly return',540,300,BLUE,'#fff',p3,40);
 const C={x0:110,x1:860,y0:420,y1:1080,mx:160000};const X=g=>C.x0+(C.x1-C.x0)*g/65,Y=v=>C.y1-(C.y1-C.y0)*v/C.mx;
 x.save();x.globalAlpha=a;x.strokeStyle='#9A9A9A';x.lineWidth=3;x.beginPath();x.moveTo(C.x0,C.y1+10);x.lineTo(C.x1+14,C.y1+10);x.lineTo(C.x1+14,C.y0-10);x.stroke();
 [0,50000,100000,150000].forEach(v=>{x.globalAlpha=a*.25;x.setLineDash([6,8]);x.beginPath();x.moveTo(C.x0,Y(v));x.lineTo(C.x1+14,Y(v));x.stroke();x.setLineDash([]);x.globalAlpha=a;txt(money(v),C.x1+26,Y(v)+11,'30px PH','#7A7A7A','left',a)});
 [0,18,30,40,50,65].forEach(g=>txt(String(g),X(g),C.y1+50,'30px PH','#7A7A7A','center',a));x.restore();txt('age',C.x0-10,C.y1+50,'30px PH','#7A7A7A','right',a);
 const g=65*ease((loc(t,17)-0.2)/3.0);if(t>=at(17)){const pts=[];for(let k=0;k<=g;k+=0.5)pts.push([X(k),Y(vAt(V1,k))]);pts.push([X(g),Y(vAt(V1,g))]);poly(pts,GREEN,a,7);dot(X(g),Y(vAt(V1,g)),GREEN,a,13);
  const v=vAt(V1,g);if(g<64.9)pill(moneyFull(v),Math.min(X(g)+10,700),Y(v)-50,'#fff',GREEN,a,36);}
 const e=a*ease((loc(t,17)-3.2)/0.4);pill('About $149,000 at age 65',540,560,GREEN,'#fff',e,54)}}
// I — chart 2 with auto-zoom
{const a=SA(t,18,26);if(a>0){
 fit('$1,000 + $5,000 a year for 18 years',540,200,52,920,INK,'center',a);pill('8% average yearly return',540,270,BLUE,'#fff',a,34);
 const MS=[[19,18,'$191K'],[20,24,'$303K'],[21,30,'$481K'],[22,40,'$1M+'],[23,50,'$2.2M'],[24,65,'$7.1M']];
 let age=18*ease((loc(t,18)-0.6)/(dur(18)-0.8));MS.forEach(([i,g],k)=>{if(t>=at(i)){const prev=k?MS[k-1][1]:18;age=k===0?18:lerp(prev,g,ease(loc(t,i)/1.2))}});
 MS.forEach(([i,g,s],k)=>{const b=a*P(t,i,0.35);const cx=200+(k%3)*340,cy=360+Math.floor(k/3)*95;if(b>0){x.save();x.globalAlpha=b;x.fillStyle=k>=3?GREEN:'#fff';rr(cx-150,cy-38,300,76,16);x.fill();x.strokeStyle=GREEN;x.lineWidth=4;x.stroke();x.restore();
  fit('Age '+g+':',cx-130,cy+14,34,140,k>=3?'#fff':GRAY,'left',b,'PH');fit(s,cx+135,cy+16,44,170,k>=3?'#fff':GREEN,'right',b)}});
 const C={x0:110,x1:850,y0:560,y1:1110};const cur=vAt(V2,Math.max(age,0.01));
 if(!window._mx)window._mx=60000;const target=Math.max(60000,cur*1.18);window._mx=target;const mx=target;
 const X=g=>C.x0+(C.x1-C.x0)*g/65,Y=v=>C.y1-(C.y1-C.y0)*v/mx;
 const sh=a*ease((loc(t,18)-0.3)/0.5);x.save();x.globalAlpha=sh*0.14;x.fillStyle=GREEN;x.fillRect(X(0),C.y0,X(18)-X(0),C.y1-C.y0+10);x.restore();
 fit('adding $5K/yr',(X(0)+X(18))/2,C.y0+40,30,X(18)-X(0)-10,GREEN,'center',sh,'PH');
 const nr=a*P(t,25,0.4);if(nr>0){x.save();x.globalAlpha=nr*0.10;x.fillStyle=GOLD;x.fillRect(X(18),C.y0,X(65)-X(18),C.y1-C.y0+10);x.restore();pill('$0 added after 18',X(40),C.y0+40,GOLD,'#fff',nr,38)}
 // axis
 const step=[[2e4,1e4],[1e5,2.5e4],[3e5,1e5],[6e5,2e5],[1.5e6,5e5],[3e6,1e6],[1e7,2e6]].find(([m])=>mx<=m*1.25)[1];
 x.save();x.globalAlpha=a;x.strokeStyle='#9A9A9A';x.lineWidth=3;x.beginPath();x.moveTo(C.x0,C.y1+10);x.lineTo(C.x1+14,C.y1+10);x.lineTo(C.x1+14,C.y0-10);x.stroke();
 for(let v=0;v<=mx;v+=step){x.globalAlpha=a*.25;x.setLineDash([6,8]);x.beginPath();x.moveTo(C.x0,Y(v));x.lineTo(C.x1+14,Y(v));x.stroke();x.setLineDash([]);txt(money(v),C.x1+26,Y(v)+11,'30px PH','#7A7A7A','left',a)}
 x.restore();[0,18,24,30,40,50,65].forEach(g=>txt(String(g),X(g),C.y1+50,'28px PH','#7A7A7A','center',a));txt('age',C.x0-10,C.y1+50,'30px PH','#7A7A7A','right',a);
 if(age>0){const pts=[];for(let k=0;k<=age;k+=0.25)pts.push([X(k),Y(vAt(V2,k))]);pts.push([X(age),Y(cur)]);poly(pts,GREEN,a,7);dot(X(age),Y(cur),GREEN,a,13);
  pill(moneyFull(cur),clamp(X(age),230,740),Y(cur)-48<C.y0+90?Y(cur)+60:Y(cur)-48,'#fff',GREEN,a,34)}}}
// J — disclaimer
{const a=SA(t,26,27);if(a>0){card(110,300,860,700,a,GOLD,'#FFF8E2');hl('Hypothetical',540,440,96,a);fit('projections',540,540,80,800,INK,'center',a);
 [['Not guaranteed returns',0.9],['Taxes not included',2.4],['Fees not included',3.0],['Inflation not included',3.6]].forEach(([s,d],k)=>{const b=a*ease((t-cue('c26',k,at(26)+d))/0.35);cross(220,660+k*85,b,1);fit(s,270,678+k*85,50,660,INK,'left',b)})}}
// K — plan timeline
{const a=SA(t,27,32);if(a>0){hl('A potential plan',540,230,84,a);
 const ST=[[28,'Birth → 18',GREEN,['Claim the account','Contribute what you can afford','Let compound growth work'],[0.3,2.2,4.4]],[29,'18 → 24',BLUE,['Stay invested'],[1.0]],[31,'Age 24',PURPLE,['Evaluate a Roth IRA conversion'],[1.2]]];
 const YS=[320,680,1000];x.save();x.globalAlpha=a*P(t,28,0.4);x.strokeStyle='#C9C0AE';x.lineWidth=8;x.beginPath();x.moveTo(140,YS[0]+30);x.lineTo(140,YS[2]+40);x.stroke();x.restore();
 ST.forEach(([i,h,col,items,ds],k)=>{const b=a*P(t,i,0.4);const Y0=YS[k];if(b<=0)return;x.save();x.globalAlpha=b;x.fillStyle=col;x.beginPath();x.arc(140,Y0+30,26,0,7);x.fill();x.restore();pill(h,180,Y0+30,col,'#fff',b,42,'left');
  items.forEach((s,j)=>{const c=b*ease((t-cue('c'+i,j,at(i)+ds[j]))/0.4);check(210,Y0+110+j*72,c,col,0.8);fit(s,255,Y0+126+j*72,44,700,INK,'left',c,'PM')})});
 const c=a*P(t,30,0.4);if(c>0){fit('Teach:',255,YS[1]+198,40,200,GRAY,'left',c,'PH');['Financial literacy','Investing','Tax planning'].forEach((s,j)=>pill(s,[255,560,770][j],YS[1]+240,'#fff',BLUE,c*ease((t-cue('c30',j,at(30)+0.9+j*0.5))/0.3),30,'left'))}}}
// L — why 24
{const a=SA(t,32,35);if(a>0){hl('Why age 24?',540,250,96,a);fit('The kiddie tax generally',540,380,58,900,INK,'center',a*ease((loc(t,32)-1.0)/0.4));fit('no longer applies',540,455,58,900,GREEN,'center',a*ease((loc(t,32)-1.0)/0.4));
 const b=a*P(t,33,0.4),c=a*P(t,34,0.4);card(90,540,430,420,c,'#9A9A9A','#F1EEE6');card(560,540,430,420,b,GREEN);
 fit('Before 24*',305,610,46,380,GRAY,'center',c);person(305,760,1.1,'#9A9A9A',c);person(390,770,0.75,'#B0B0B0',c);fit("Could be taxed at",305,860,36,390,GRAY,'center',c,'PH');fit("PARENTS' rate",305,915,44,390,RED,'center',c);
 fit('At 24+',775,610,46,380,GREEN,'center',b);person(775,770,1.1,GREEN,b);fit("Taxed on the child's",775,860,36,390,INK,'center',b,'PH');fit('OWN rate',775,915,44,390,GREEN,'center',b);
 fit('*Kiddie tax can apply through 18, or through 23 for full-time students',540,1020,30,940,GRAY,'center',c,'PH')}}
// M — partial conversions
{const a=SA(t,35,38);if(a>0){card(110,180,860,300,a,RED,'#FDECEA');fit('Convert ~$303,000',540,265,62,800,INK,'center',a);fit('in ONE year?',540,340,62,800,INK,'center',a);hl('= a big tax bill',540,440,66,a*ease((t-cue('c35',0,at(35)+2.0))/0.4),'#F6C9C4',RED);
 const b=a*P(t,36,0.4);if(b>0){const n=Math.min(4,Math.floor(clamp((loc(t,36)-0.8)/0.75,0,4)));const f=n/4;jar(250,900,250,300,0.85*(1-f)+0.05,b,'Traditional',GOLD);jar(830,900,250,300,0.85*f,b,'Roth IRA',GREEN);
  for(let k=0;k<4;k++){const c=b*(k<n?1:0.25);pill('Year '+(k+1),540,600+k*80,k<n?BLUE:'#fff',k<n?'#fff':BLUE,c,32)}
  fit('Partial conversions, lower-income years',540,1035,40,920,INK,'center',b*ease((loc(t,36)-3.0)/0.4),'PM')}
 const c=a*P(t,37,0.4);check(150,1100,c,GREEN,0.8);fit('No yearly dollar limit',190,1114,36,330,INK,'left',c,'PM');const d=a*ease((loc(t,37)-2.2)/0.4);check(560,1100,d,GREEN,0.8);fit('No earned income needed',600,1114,36,370,INK,'left',d,'PM')}}
// N — Roth growth + tax pro
{const a=SA(t,38,40);if(a>0){fit('Once converted…',540,240,62,900,GRAY,'center',a);jar(540,700,320,360,0.25+0.6*ease((loc(t,38)-0.5)/2.5),a,'Roth IRA keeps growing',GREEN);
 hl('Qualified withdrawals: tax-free',540,870,58,a*ease((t-cue('c38',0,at(38)+2.6))/0.4),'#BFE6CB');
 const b=a*P(t,39,0.4);card(130,940,820,200,b,BLUE);person(250,1060,1.0,BLUE,b);fit('Evaluate this with a',600,1025,48,600,INK,'center',b);fit('tax professional',600,1095,58,600,BLUE,'center',b)}}
// O — security
{const a=SA(t,40,41);if(a>0){shield(540,400,1.2,a*ease(loc(t,40)/0.5));
 [['Use the official platform',1.4],['Secure your account',2.8],['Turn on multifactor authentication',4.2]].forEach(([s,d],k)=>{const b=a*ease((t-cue('c40',k,at(40)+d))/0.4);check(150,700+k*130,b,BLUE,1.1);fit(s,205,718+k*130,52,760,INK,'left',b,'PM')});
 fit('(where available)',205,1080,36,700,GRAY,'left',a*ease((loc(t,40)-4.6)/0.4),'PH')}}
// P — amounts
{const a=SA(t,41,43);if(a>0){const AM=[['$25 / month',GREEN],['$100 / month',BLUE],['$5,000 / year',PURPLE],['$0',GRAY]];AM.forEach(([s,col],k)=>{const b=a*ease((t-cue('c41',k,at(41)+0.5+k*1.1))/0.35);pill(s,540,250+k*110,col,'#fff',b,54)});
 const b=a*P(t,42,0.4);fit('Whatever the amount,',540,720,62,900,INK,'center',b);hl('START EARLY',540,860,120,b);fit('time does the heavy lifting',540,990,50,900,GRAY,'center',b*ease((loc(t,42)-0.8)/0.4),'PM')}}
// Q — quote
{const a=SA(t,43,44);if(a>0){card(90,330,900,560,a);fit('“',170,500,200,200,GOLD,'center',a);fit("You don't have to be",540,560,70,780,INK,'center',a);fit('wealthy',540,660,90,780,INK,'center',a);fit('to begin',540,760,70,780,INK,'center',a*ease((loc(t,43)-1.0)/0.4));hl('building wealth.',540,850,84,a*ease((loc(t,43)-1.0)/0.4),'#BFE6CB')}}
// R — decision yours / peers
{const a=SA(t,44,46);if(a>0){hl('The decision is yours',540,260,80,a);fit("and that's perfectly fine",540,350,52,900,GRAY,'center',a*ease((loc(t,44)-1.6)/0.4),'PM');
 const b=a*P(t,45,0.4);fit('Where our children stand',540,520,56,900,INK,'center',b);fit('among their peers tomorrow',540,590,56,900,INK,'center',b);
 const H=[0.25,0.45,0.15,0.9,0.35];H.forEach((h,k)=>{const X=200+k*170;const g=ease((loc(t,45)-1.5-k*0.25)/0.8);if(b>0){x.save();x.globalAlpha=b;x.fillStyle=k===3?GREEN:'#C9C0AE';x.fillRect(X-45,1000-300*h*g,90,300*h*g);x.restore()}person(X,1110,0.9,k===3?GREEN:'#9A9A9A',b)})}}
// S — two kids
{const a=SA(t,46,null);if(a>0){fit('Two kids turn 18…',540,230,62,900,INK,'center',a);
 const b=a*P(t,46,0.4),c=a*P(t,47,0.4);const gB=ease((loc(t,47)-0.6)/1.8);
 card(90,300,430,810,b,'#9A9A9A','#F7F4EC');person(305,950,1.4,'#9A9A9A',b);fit('$0',305,800,80,380,GRAY,'center',b);fit('Starting to learn',305,1040,40,400,INK,'center',b,'PM');
 card(560,300,430,810,c,GREEN);person(775,950,1.4,GREEN,c);if(c>0){x.save();x.globalAlpha=c;x.fillStyle=GREEN;x.globalAlpha=c*0.85;x.fillRect(705,850-450*gB,140,450*gB);x.restore()}
 fit(money(191247*gB),775,390,56,400,GREEN,'center',c);fit('18 years of growth',775,1040,40,400,INK,'center',c,'PM');fit('already behind them',775,1080,34,400,GRAY,'center',c*ease((loc(t,47)-1.2)/0.4),'PH');
 const d=a*P(t,48,0.4);hl("That's the difference.",540,1185,70,d)}}
}};
function draw(t){x.setTransform(1,0,0,1,0,0);if(!paper)makePaper();x.drawImage(paper,0,0);EP.draw(t)}
