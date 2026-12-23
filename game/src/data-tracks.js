// SAMBAL DRIFT data tables. Depth is counted from these tables.
export const TRACKS=[
["Pasar Senja","Jakarta","#ff9f43","#2d6a4f",0],["Kota Tua Loop","Jakarta","#f4d35e","#4361ee",1],
["Sawah Angin","Bogor","#95d5b2","#40916c",2],["Pelabuhan Lentera","Semarang","#ffb703","#023047",3],
["Kawah Bara","Bandung","#ef476f","#6a040f",4],["Danau Cermin","Manado","#90e0ef","#0077b6",5],
["Gurun Rempah","Surabaya","#e9c46a","#bc6c25",6],["Hutan Pinus","Malang","#b7e4c7","#1b4332",7],
["Bukit Teh","Puncak","#d8f3dc","#2d6a4f",8],["Pantai Karang","Bali","#caf0f8","#0096c7",9],
["Kampung Neon","Yogyakarta","#ff70a6","#3a0ca3",10],["Puncak Awan","Dieng","#e0aaff","#5a189a",11]
].map((t,i)=>({id:i,name:t[0],city:t[1],accent:t[2],ground:t[3],seed:t[4],
 corners:8,items:8,landmarks:["gerbang","menara","pasar","jembatan"].map(x=>x+" "+t[0])}));
export const ITEMS=["Cabai Turbo","Kopi Kilat","Pisang Licin","Payung Angin","Lentera Buta","Roket Sate","Perisai Wajan","Magnet Koin","Es Batu","Kembang Api","Bawang Asap","Telur Lompat",
"Gula Lengket","Soda Sembur","Kerupuk Pelindung","Sambal Ganda","Bintang Pasar","Awan Hujan","Tali Layangan","Cermin Balik","Kipas Badai","Durian Berat","Mangga Manis","Kopi Tubruk"]
.map((name,i)=>({id:i,name,icon:["🌶","☕","🍌","☂","🏮","🍢","🍳","🧲","🧊","🎆","🧅","🥚","🍬","🥤","🍘","🔥","⭐","🌧","🪁","🪞","🌀","🍈","🥭","☕"][i],power:1+(i%5)}));
export const RACERS=["Weni","Bima","Sari","Raka","Dewi","Agus","Nia","Tono","Rina","Fajar","Lala","Dimas","Putri","Eko","Maya","Joko"]
.map((name,i)=>({id:i,name,color:["#ff595e","#ffca3a","#8ac926","#1982c4","#6a4c93","#ff924c","#00c2a8","#f15bb5"][i%8],skill:.82+((i*37)%18)/100}));
export const KARTS=["Gerobak Api","Becak Turbo","Angkot Kilat","Sate Rocket","Lentera Kart","Sawah Slider","Neon Nusa","Awan Racer"]
.map((name,i)=>({id:i,name,speed:1+i*.015,grip:1.08-i*.01}));
export const WEATHERS=["Cerah","Senja","Hujan Ringan","Kabut","Angin Pantai","Malam Neon"];
export const MODES=["Grand Prix 12 Sirkuit","Balap Cepat","Time Trial","Drift Challenge"];
export const DEPTH={tracks:TRACKS.length,corners:TRACKS.reduce((a,t)=>a+t.corners,0),
items:ITEMS.length,racers:RACERS.length,karts:KARTS.length,weathers:WEATHERS.length,modes:MODES.length,
landmarks:TRACKS.reduce((a,t)=>a+t.landmarks.length,0)};
