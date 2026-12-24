// widescreen compositor: draw the vertical lesson at 2x into #c, compose into #out (3840x2160)
(function(){
const OUT=document.createElement('canvas');OUT.id='out';OUT.width=3840;OUT.height=2160;document.body.appendChild(OUT);const o=OUT.getContext('2d');
c.width=2160;c.height=3840;
// landscape notebook page
const P=document.createElement('canvas');P.width=3840;P.height=2160;{const g=P.getContext('2d');let gr=g.createLinearGradient(0,0,3840,2160);gr.addColorStop(0,'#A88E66');gr.addColorStop(1,'#8E7652');g.fillStyle=gr;g.fillRect(0,0,3840,2160);
 for(let i=0;i<30000;i++){g.fillStyle=`rgba(${i%2?60:255},${i%2?40:240},${i%2?20:200},0.05)`;g.fillRect(rnd(i)*3840,rnd(i+7)*2160,3,3)}
 g.fillStyle='rgba(0,0,0,.25)';g.fillRect(70,78,3720,2044);g.fillStyle='#F8F4EA';g.fillRect(52,52,3736,2056);
 g.strokeStyle='#C9D6E6';g.lineWidth=4;for(let y=300;y<2100;y+=96){g.beginPath();g.moveTo(52,y);g.lineTo(3788,y);g.stroke()}
 g.strokeStyle='rgba(200,66,59,.35)';g.beginPath();g.moveTo(140,52);g.lineTo(140,2108);g.stroke()}
const SRC={x:48,y:200,w:2064,h:2300};   // visuals region of the 2x vertical frame
const CAP={x:48,y:2500,w:2064,h:480};   // caption region
window.compose=function(t){if(window.__RAW){return}
 o.drawImage(P,0,0);
 // visuals large in the middle (vertical frame region y 100..1240, x 40..1040 at 1x)
 const K=window.CROP||[80,200,2000,2280];const sx=K[0],sy=K[1],sw=K[2],sh=K[3];const s=Math.min(1790/sh,3500/sw),W=sw*s,H=sh*s;o.drawImage(c,sx,sy,sw,sh,1920-W/2,40+(1790-H)/2,W,H);
 // caption directly beneath, same style, larger
 const cy=2490,ch=500,cs=0.66,CW=2064*cs,CH=ch*cs;o.drawImage(c,48,cy,2064,ch,1920-CW/2,1800,CW,CH);
 o.save();o.globalAlpha=0.35;o.font='46px PM';o.fillStyle='#8B8170';o.textAlign='right';o.fillText('www.thefinanciallesson.com',3720,2075);o.restore();
};
const _paper=()=>{if(!paper)makePaper()};
if(typeof EP!=='undefined')window.draw=function(t){_paper();x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);x.setTransform(2,0,0,2,0,0);EP.draw(t);caption(t);x.setTransform(1,0,0,1,0,0);compose(t)};
})();
