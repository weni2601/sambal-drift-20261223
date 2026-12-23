import {TRACKS,DEPTH} from './data-tracks.js';
function rr(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r);}
export function draw(c,s,scene='race'){
 const W=1280,H=720,t=s.track;
 const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,t.ground);g.addColorStop(1,'#10251c');
 c.fillStyle=g;c.fillRect(0,0,W,H);
 // scenery dots / stalls
 for(let i=0;i<90;i++){const x=(i*137)%W,y=(i*89)%H;
  c.fillStyle=i%3?t.accent:'#ffffff55';c.beginPath();c.arc(x,y,3+(i%4),0,7);c.fill();}
 // track ribbon
 for(const [w,col] of [[132,'#f8f9fa'],[118,'#343a40'],[104,'#495057']]){
  c.strokeStyle=col;c.lineWidth=w;c.lineJoin='round';c.beginPath();
  s.pts.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));c.closePath();c.stroke();}
 c.strokeStyle='#ffd60a';c.lineWidth=4;c.setLineDash([22,20]);c.beginPath();
 s.pts.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));c.closePath();c.stroke();c.setLineDash([]);
 // finish
 const f=s.pts[0];c.save();c.translate(f.x,f.y);c.rotate(f.a);
 for(let i=0;i<8;i++)for(let j=0;j<2;j++){c.fillStyle=(i+j)%2?'#111':'#fff';c.fillRect(-8+j*8,-56+i*14,8,14);}
 c.restore();
 // item boxes
 for(const b of s.boxes){if(!b.active)continue;
  c.fillStyle='#ffea00';rr(c,b.x-17,b.y-17,34,34,8);c.fill();
  c.strokeStyle='#d90429';c.lineWidth=3;c.stroke();
  c.font='22px sans-serif';c.textAlign='center';c.fillText(b.item.icon,b.x,b.y+8);}
 // karts
 for(const k of [...s.racers].reverse()){
  c.save();c.translate(k.x,k.y);c.rotate(k.angle);
  if(k.sambal>=100){c.fillStyle='#ff6d00aa';c.beginPath();c.moveTo(-24,0);c.lineTo(-58,-13);c.lineTo(-48,0);c.lineTo(-58,13);c.fill();}
  c.fillStyle='#111';[[-14,-18],[12,-18],[-14,12],[12,12]].forEach(p=>{rr(c,p[0],p[1],16,9,4);c.fill();});
  c.fillStyle=k.color;rr(c,-24,-17,50,34,12);c.fill();
  c.fillStyle='#fff';rr(c,-7,-12,22,24,8);c.fill();
  c.fillStyle='#222';c.beginPath();c.arc(3,0,8,0,7);c.fill();
  c.restore();
  c.font='bold 13px sans-serif';c.textAlign='center';c.fillStyle='#fff';
  c.fillText(k.name,k.x,k.y-30);
 }
 const p=s.racers.find(r=>!r.ai);
 // HUD
 c.fillStyle='#000000bb';rr(c,22,20,360,118,18);c.fill();
 c.textAlign='left';c.fillStyle='#fff';c.font='900 34px sans-serif';
 c.fillText('POSISI '+(p.pos||8)+'/8',42,62);
 c.font='700 24px sans-serif';c.fillText('LAP '+Math.min(p.lap,3)+'/3 · '+t.name,42,98);
 c.font='600 19px sans-serif';c.fillText(Math.round(Math.abs(p.speed))+' km/j · item: '+(p.item?p.item.name:'-'),42,126);
 // sambal meter
 c.fillStyle='#000000bb';rr(c,850,20,408,118,18);c.fill();
 c.fillStyle='#fff';c.font='900 27px sans-serif';c.fillText('🌶 SAMBAL DRIFT',876,60);
 c.fillStyle='#495057';rr(c,876,76,350,30,15);c.fill();
 c.fillStyle=p.sambal>=100?'#ffea00':'#ef476f';rr(c,876,76,350*p.sambal/100,30,15);c.fill();
 c.fillStyle='#fff';c.font='700 18px sans-serif';
 c.fillText(p.sambal>=100?'TURBO API AKTIF!':'Drift [SHIFT] untuk mengisi',876,130);
 if(scene==='cover'){
  c.fillStyle='#00000088';c.fillRect(0,470,W,250);
  c.textAlign='center';c.fillStyle='#ffea00';c.font='900 78px sans-serif';
  c.fillText('SAMBAL DRIFT',640,552);
  c.fillStyle='#fff';c.font='900 38px sans-serif';
  c.fillText('DRIFT = ISI SAMBAL · PENUH = TURBO API!',640,606);
  c.font='700 28px sans-serif';
  c.fillText(`${DEPTH.tracks} sirkuit · ${DEPTH.corners} tikungan · ${DEPTH.items} item · ${DEPTH.racers} pembalap · ${DEPTH.karts} kart · ${DEPTH.modes} mode`,640,656);
  c.font='600 22px sans-serif';c.fillText('ENTER balap · panah/WASD · SHIFT drift · E item',640,694);
 }
 if(scene==='atlas'){
  c.fillStyle='#07131fee';c.fillRect(0,0,W,H);
  c.textAlign='center';c.fillStyle='#ffea00';c.font='900 54px sans-serif';
  c.fillText('ATLAS 12 SIRKUIT NUSANTARA',640,70);
  c.fillStyle='#fff';c.font='700 25px sans-serif';
  c.fillText(`${DEPTH.corners} tikungan · ${DEPTH.items} item · ${DEPTH.landmarks} landmark · ${DEPTH.weathers} cuaca`,640,108);
  TRACKS.forEach((tr,i)=>{const x=52+(i%4)*305,y=140+Math.floor(i/4)*178;
   c.fillStyle='#ffffff18';rr(c,x,y,278,150,18);c.fill();
   c.fillStyle=tr.accent;rr(c,x,y,278,16,8);c.fill();
   c.textAlign='left';c.fillStyle='#fff';c.font='900 25px sans-serif';c.fillText(tr.name,x+18,y+52);
   c.font='600 20px sans-serif';c.fillText(tr.city+' · 8 tikungan',x+18,y+86);
   c.fillText('8 kotak item · 3 lap',x+18,y+116);});
 }
 if(scene==='win'||s.state==='done'){
  c.fillStyle='#00000099';c.fillRect(0,0,W,H);c.textAlign='center';
  c.fillStyle='#ffea00';c.font='900 84px sans-serif';c.fillText('🏆 FINISH!',640,300);
  c.fillStyle='#fff';c.font='800 38px sans-serif';
  c.fillText('Posisi '+(p.pos||1)+' dari 8 · Lap 3/3 selesai',640,370);
  c.font='600 26px sans-serif';c.fillText('ENTER balap lagi · A atlas sirkuit',640,430);
 }
 if(s.state==='grid'&&scene==='race'){
  c.textAlign='center';c.fillStyle='#fff';c.font='900 90px sans-serif';
  c.fillText(Math.ceil(s.count),640,390);
 }
}
