import {TRACKS,ITEMS,RACERS,KARTS} from './data-tracks.js';
export function trackPoints(track){
 const pts=[],n=96;
 for(let i=0;i<n;i++){const a=i/n*Math.PI*2;
  const r=300+70*Math.sin(a*3+track.seed)+45*Math.cos(a*5-track.seed*2);
  pts.push({x:640+Math.cos(a)*r*1.35,y:380+Math.sin(a)*r*.72,a});}
 return pts;
}
export function makeRace(trackId=0,seed=1){
 const track=TRACKS[trackId%12],pts=trackPoints(track);
 const racers=RACERS.slice(0,8).map((r,i)=>{
  const p=pts[(96-i*2)%96];
  return {...r,x:p.x+(i%2?26:-26),y:p.y+Math.floor(i/2)*22,angle:p.a+Math.PI/2,
   speed:0,lap:1,check:0,progress:-i*2,sambal:20+i*5,item:null,finished:false,time:0,ai:i>0};
 });
 const boxes=Array.from({length:16},(_,i)=>{const p=pts[i*6%96];
  return {x:p.x+(i%2?34:-34),y:p.y,active:true,item:ITEMS[(i*7+seed)%24]};});
 return {track,pts,racers,boxes,time:0,state:'grid',count:3,seed,laps:3,msg:'SIAP?'};
}
function nearest(state,k){
 let best=0,bd=1e18;
 state.pts.forEach((p,i)=>{const d=(p.x-k.x)**2+(p.y-k.y)**2;if(d<bd){bd=d;best=i;}});
 return {i:best,d:Math.sqrt(bd)};
}
export function step(state,input={},dt=1/60){
 if(state.state==='grid'){state.count-=dt;if(state.count<=0){state.state='race';state.msg='GAS!';}return state;}
 if(state.state==='done')return state;
 state.time+=dt;
 for(const k of state.racers){
  if(k.finished)continue;k.time+=dt;
  const near=nearest(state,k);
  let steer=0,throttle=1,drift=false;
  if(k.ai){
   const target=state.pts[(near.i+10)%96];
   const want=Math.atan2(target.y-k.y,target.x-k.x);
   let diff=((want-k.angle+Math.PI*3)%(Math.PI*2))-Math.PI;
   steer=Math.max(-1,Math.min(1,diff*2.2));drift=Math.abs(diff)>.55;
   throttle=.88+k.skill*.18;
  }else{
   steer=(input.left?-1:0)+(input.right?1:0);
   throttle=input.down?-.45:(input.up?1:.25);
   drift=!!input.drift;
   if(input.item&&k.item){k.sambal=Math.min(100,k.sambal+35);k.item=null;state.msg='ITEM DIPAKAI!';}
  }
  const off=near.d>62;
  const kart=KARTS[k.id%8];
  const max=(off?150:265)*kart.speed*(k.sambal>=100?1.35:1);
  k.speed+=(throttle*max-k.speed)*Math.min(1,dt*(drift?1.2:2.2));
  k.angle+=steer*dt*(drift?2.5:1.75)*Math.min(1,Math.abs(k.speed)/120);
  if(drift&&Math.abs(k.speed)>90&&steer!==0){
   k.sambal=Math.min(100,k.sambal+dt*34);
   if(k.sambal>=100&&!k.ai)state.msg='SAMBAL PENUH = TURBO API!';
  }else if(k.sambal>=100){k.sambal=Math.max(0,k.sambal-dt*22);}
  k.x+=Math.cos(k.angle)*k.speed*dt;
  k.y+=Math.sin(k.angle)*k.speed*dt;
  k.x=Math.max(24,Math.min(1256,k.x));k.y=Math.max(24,Math.min(696,k.y));
  const prev=k.check;k.check=near.i;
  let delta=near.i-prev;if(delta<-48)delta+=96;if(delta>48)delta-=96;
  if(Math.abs(delta)<20)k.progress+=delta;
  if(prev>80&&near.i<16&&k.progress>40){k.lap++;k.progress=0;
   if(k.lap>state.laps){k.finished=true;if(!k.ai){state.state='done';state.msg='FINISH!';}}}
  for(const b of state.boxes){
   if(b.active&&Math.hypot(b.x-k.x,b.y-k.y)<34){b.active=false;k.item=b.item;
    if(!k.ai)state.msg='DAPAT '+b.item.name.toUpperCase()+'! [E]';}
  }
 }
 state.racers.sort((a,b)=>((b.lap*1000+b.progress)-(a.lap*1000+a.progress)));
 state.racers.forEach((k,i)=>k.pos=i+1);
 return state;
}
export function autopilot(trackId=0,seed=1){
 const s=makeRace(trackId,seed);s.state='race';
 let steps=0;
 while(s.state!=='done'&&steps<60*240){
  const p=s.racers.find(r=>!r.ai);
  const near=nearest(s,p),target=s.pts[(near.i+12)%96];
  const want=Math.atan2(target.y-p.y,target.x-p.x);
  let diff=((want-p.angle+Math.PI*3)%(Math.PI*2))-Math.PI;
  step(s,{up:true,left:diff<-.08,right:diff>.08,drift:Math.abs(diff)>.45,item:!!p.item&&steps%300===0});
  steps++;
 }
 const p=s.racers.find(r=>!r.ai);
 return {finished:p.finished,lap:p.lap,pos:p.pos,time:+p.time.toFixed(1),steps,
  boxesTaken:s.boxes.filter(b=>!b.active).length};
}
