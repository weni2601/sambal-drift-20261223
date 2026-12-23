import {makeRace,step} from './engine-kart.js';
import {draw} from './render-kart.js';
const c=document.getElementById('g').getContext('2d');
const q=new URLSearchParams(location.search);
let scene=q.get('scene')||'cover';
let s=makeRace(+(q.get('track')||0));
if(scene==='race'||scene==='win'){s.state='race';
 for(let i=0;i<420;i++)step(s,{up:true,right:i%90<45,drift:i%90>55});}
if(scene==='win')s.state='done';
const keys={};
addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;
 if(e.key==='Enter'){scene='race';s=makeRace(Math.floor(Math.random()*12));}
 if(e.key.toLowerCase()==='a')scene='atlas';
 if(['ArrowUp','ArrowDown',' '].includes(e.key))e.preventDefault();});
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
let last=performance.now();
function frame(now){const dt=Math.min(.033,(now-last)/1000);last=now;
 if(scene==='race')step(s,{up:keys.arrowup||keys.w,down:keys.arrowdown||keys.s,
  left:keys.arrowleft||keys.a,right:keys.arrowright||keys.d,
  drift:keys.shift,item:keys.e},dt);
 draw(c,s,scene);requestAnimationFrame(frame);}
requestAnimationFrame(frame);
