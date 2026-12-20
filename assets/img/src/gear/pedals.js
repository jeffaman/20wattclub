const W=1600,H=1200;
let s=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs>
<filter id="wood" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.004 0.18" numOctaves="3" seed="2" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 .45  0 0 0 0 .4  0 0 0 0 .36  1.6 0 0 0 -.7"/></filter>
<filter id="scuff" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.004 0.06" numOctaves="4" seed="11" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 .55  0 0 0 0 .5  0 0 0 0 .45  4 0 0 0 -2.5"/></filter>
<filter id="chip" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="4" seed="7" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 .62  0 0 0 0 .6  0 0 0 0 .56  14 0 0 0 -10.6"/></filter>
<filter id="dirt" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="3" seed="4" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -3 0 0 0 1.6"/></filter>
<filter id="speck" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.8" seed="9" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 .85  0 0 0 0 .8  0 0 0 0 .7  0 0 0 10 -7.2"/></filter>
<filter id="sh" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="16"/></filter>
<filter id="sh4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>
<filter id="glow" x="-300%" y="-300%" width="700%" height="700%"><feGaussianBlur stdDeviation="22"/></filter>
<linearGradient id="chrome" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fdf6e8"/><stop offset=".2" stop-color="#8d887f"/><stop offset=".42" stop-color="#f1eadc"/><stop offset=".6" stop-color="#55514b"/><stop offset=".8" stop-color="#d6cfc1"/><stop offset="1" stop-color="#36332f"/></linearGradient>
<radialGradient id="knob" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#4a4744"/><stop offset=".55" stop-color="#161514"/><stop offset="1" stop-color="#030303"/></radialGradient>
<radialGradient id="knobc" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff7e4"/><stop offset=".6" stop-color="#d9cfb8"/><stop offset="1" stop-color="#8b826f"/></radialGradient>
<radialGradient id="spot" cx=".48" cy=".52" r=".72"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".45" stop-color="#000" stop-opacity=".25"/><stop offset=".8" stop-color="#000" stop-opacity=".8"/><stop offset="1" stop-color="#000" stop-opacity=".96"/></radialGradient>
<radialGradient id="gel" cx=".1" cy=".05" r=".7"><stop offset="0" stop-color="#ff2f5a" stop-opacity=".35"/><stop offset="1" stop-color="#ff2f5a" stop-opacity="0"/></radialGradient>
<radialGradient id="amber" cx=".5" cy=".5" r=".45"><stop offset="0" stop-color="#ffbf6b" stop-opacity=".3"/><stop offset="1" stop-color="#ffbf6b" stop-opacity="0"/></radialGradient>
<linearGradient id="hl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/></linearGradient>
</defs>`;
// floor planks
s+=`<rect width="${W}" height="${H}" fill="#121010"/>`;
const tones=['#171413','#131111','#1a1615','#141212','#181514','#121010','#161313','#191615','#131111'];
for(let i=0;i<9;i++){const y=i*140-30;s+=`<rect x="0" y="${y}" width="${W}" height="140" fill="${tones[i]}"/><rect x="0" y="${y}" width="${W}" height="3" fill="#050404"/><rect x="0" y="${y+3}" width="${W}" height="1.5" fill="#3a3330" opacity=".5"/>`;
 const bx=(i*523)%1400+100;s+=`<rect x="${bx}" y="${y}" width="3" height="140" fill="#050404"/>`;}
s+=`<rect width="${W}" height="${H}" filter="url(#wood)" opacity=".35"/><rect width="${W}" height="${H}" filter="url(#scuff)" opacity=".28"/>`;
// gaffer tape strip across top with marker
s+=`<g transform="rotate(-3 800 120)"><rect x="-50" y="88" width="1100" height="70" fill="#000" opacity=".5" filter="url(#sh4)" transform="translate(4 6)"/><rect x="-50" y="88" width="1100" height="70" fill="#7d7b77"/><rect x="-50" y="88" width="1100" height="70" filter="url(#scuff)" opacity=".5"/>
<path d="M1050 88 l-8 10 l9 9 l-7 12 l8 10 l-6 9 l8 10 l-4 10 z" fill="#131111"/>
<text x="150" y="137" font-family="Marker" font-size="40" fill="#141210">GTR 1 — KEEP CLEAR!!</text></g>`;
// setlist paper
s+=`<g transform="translate(1250 -50) rotate(9) scale(.85)"><rect x="8" y="12" width="420" height="560" fill="#000" opacity=".5" filter="url(#sh)"/><rect width="420" height="560" fill="#e7dfcd"/><rect width="420" height="560" filter="url(#dirt)" opacity=".25"/>
${['SET','1. SYNAPSE','2. LOW WATT','3. DIM BULB','4. FEEDBACK','5. 86 BILLION','6. NO ENCORE'].map((t,i)=>`<text x="40" y="${110+i*64}" font-family="Marker" font-size="${i?36:46}" fill="#1b1714" transform="rotate(${(i%3-1)*.8} 40 ${110+i*64})">${t}</text>`).join('')}
<line x1="36" y1="268" x2="300" y2="262" stroke="#1b1714" stroke-width="5"/>
<rect x="150" y="530" width="160" height="56" fill="#7d7b77" opacity=".92" transform="rotate(-4 230 558)"/></g>`;
// pedals
const pedals=[
 {x:190,y:420,r:-4,c:'#1d1c1c',name:'TUNER',lab:'#d9d2c2',knobs:0,led:false,screen:true},
 {x:520,y:470,r:3,c:'#b8461d',name:'DIRT',lab:'#f3e6cf',knobs:3,led:true},
 {x:860,y:430,r:-2,c:'#d9cdb0',name:'FUZZ',lab:'#1a1715',knobs:2,led:true,big:true},
 {x:1190,y:480,r:5,c:'#2f6576',name:'ECHO',lab:'#f0e8d6',knobs:3,led:false},
];
const PW=250,PH=370;
// patch cables first-shadows then cables (behind pedals partly)
const cables=[[190+PW,430+60, 520,480+60],[520+PW,480+60,860,440+60],[860+PW,440+60,1190,490+60]];
let cab='';
for(const [x1,y1,x2,y2] of cables){const d=`M${x1+18} ${y1} C ${x1+95} ${y1-30}, ${x1+60} ${y1-190}, ${(x1+x2)/2} ${Math.min(y1,y2)-175} S ${x2-95} ${y2-30}, ${x2-18} ${y2}`;
 cab+=`<rect x="${x1+2}" y="${y1-15}" width="34" height="30" rx="6" fill="#151414"/><rect x="${x2-36}" y="${y2-15}" width="34" height="30" rx="6" fill="#151414"/><rect x="${x1+4}" y="${y1-13}" width="30" height="6" rx="3" fill="#6b665e" opacity=".5"/><rect x="${x2-34}" y="${y2-13}" width="30" height="6" rx="3" fill="#6b665e" opacity=".5"/>`;
 cab+=`<path d="${d}" fill="none" stroke="#000" stroke-width="26" opacity=".6" filter="url(#sh4)" transform="translate(10 16)"/><path d="${d}" fill="none" stroke="#0b0b0b" stroke-width="23"/><path d="${d}" fill="none" stroke="#77716a" stroke-width="3.5" opacity=".6" transform="translate(-4 -3)"/>`;}
// guitar input cable from right off frame, output to left off frame
const inD=`M${1190+PW+10} ${490+60} C 1560 520, 1500 820, 1700 900`;const outD=`M${190-10} ${430+60} C 60 470, 120 820, -100 980`;
for(const d of [inD,outD]) cab+=`<path d="${d}" fill="none" stroke="#000" stroke-width="34" opacity=".6" filter="url(#sh4)" transform="translate(12 18)"/><path d="${d}" fill="none" stroke="#0b0b0b" stroke-width="26"/><path d="${d}" fill="none" stroke="#77716a" stroke-width="4" opacity=".55" transform="translate(-5 -3)"/>`;
// pick
s+=`<g transform="translate(700 960) rotate(28)"><path d="M0 -40 C 40 -40 50 -10 0 50 C -50 -10 -40 -40 0 -40z" fill="#000" opacity=".5" filter="url(#sh4)" transform="translate(5 7)"/><path d="M0 -40 C 40 -40 50 -10 0 50 C -50 -10 -40 -40 0 -40z" fill="#d23c2a"/><text x="0" y="4" text-anchor="middle" font-family="Anton" font-size="22" fill="#f6dccb" opacity=".85">20W</text></g>`;
for(const p of pedals){const cx=p.x+PW/2,cy=p.y+PH/2;
 s+=`<g transform="rotate(${p.r} ${cx} ${cy})">`;
 s+=`<rect x="${p.x+14}" y="${p.y+24}" width="${PW}" height="${PH}" rx="22" fill="#000" opacity=".85" filter="url(#sh)"/>`;
 // jacks
 s+=`<rect x="${p.x-26}" y="${p.y+40}" width="34" height="40" rx="5" fill="url(#chrome)"/><rect x="${p.x+PW-8}" y="${p.y+40}" width="34" height="40" rx="5" fill="url(#chrome)"/>`;
 s+=`<rect x="${p.x}" y="${p.y}" width="${PW}" height="${PH}" rx="22" fill="${p.c}"/>`;
 s+=`<clipPath id="c${p.x}"><rect x="${p.x}" y="${p.y}" width="${PW}" height="${PH}" rx="22"/></clipPath>`;
 s+=`<g clip-path="url(#c${p.x})"><rect x="${p.x}" y="${p.y}" width="${PW}" height="${PH}" filter="url(#chip)"/><rect x="${p.x}" y="${p.y}" width="${PW}" height="${PH}" filter="url(#dirt)" opacity=".2"/><rect x="${p.x}" y="${p.y}" width="${PW}" height="${PH}" fill="url(#hl)"/></g>`;
 s+=`<rect x="${p.x+1.5}" y="${p.y+1.5}" width="${PW-3}" height="${PH-3}" rx="21" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="3"/>`;
 // knobs
 const kn=p.knobs;for(let k=0;k<kn;k++){const kx=p.x+PW*(kn==2?(k?0.72:0.28):(0.2+k*0.3)),ky=p.y+(kn==3&&k==1?105:80);const r=p.big?40:30;
  s+=`<circle cx="${kx+5}" cy="${ky+8}" r="${r}" fill="#000" opacity=".6" filter="url(#sh4)"/><circle cx="${kx}" cy="${ky}" r="${r}" fill="url(${p.big?'#knob':'#knob'})"/><circle cx="${kx}" cy="${ky}" r="${r-3}" fill="none" stroke="#000" stroke-width="4" stroke-dasharray="2 2.4"/>`;
  const a=(-110+k*85+ (p.x%7)*20)*Math.PI/180;s+=`<line x1="${kx}" y1="${ky}" x2="${kx+(r-6)*Math.sin(a)}" y2="${ky-(r-6)*Math.cos(a)}" stroke="#f3ead6" stroke-width="5" stroke-linecap="round"/>`;}
 if(p.screen){s+=`<rect x="${p.x+40}" y="${p.y+50}" width="${PW-80}" height="110" rx="8" fill="#050605"/><text x="${cx}" y="${p.y+150}" text-anchor="middle" font-family="Anton" font-size="66" fill="#7dff9a">E</text><circle cx="${cx}" cy="${p.y+105}" r="70" fill="#5aff86" opacity=".25" filter="url(#glow)"/>${[...Array(9)].map((_,i)=>`<rect x="${p.x+58+i*15}" y="${p.y+58}" width="8" height="10" fill="${i==4?'#7dff9a':'#1f3a26'}"/>`).join('')}`}
 // name
 s+=`<text x="${cx}" y="${p.y+205}" text-anchor="middle" font-family="Anton" font-size="${p.big?64:54}" letter-spacing="3" fill="${p.lab}">${p.name}</text>`;
 // led
 s+=`<circle cx="${cx}" cy="${p.y+235}" r="9" fill="${p.led?'#ff3b2a':'#3a0d0a'}"/>`;
 if(p.led) s+=`<circle cx="${cx}" cy="${p.y+235}" r="40" fill="#ff2a14" opacity=".7" filter="url(#glow)"/><circle cx="${cx-2}" cy="${p.y+233}" r="3.5" fill="#fff3e0"/>`;
 // footswitch
 s+=`<circle cx="${cx+4}" cy="${p.y+305}" r="34" fill="#000" opacity=".6" filter="url(#sh4)"/><polygon points="${[...Array(6)].map((_,i)=>{const a=Math.PI/3*i;return (cx+36*Math.cos(a))+','+(p.y+300+36*Math.sin(a))}).join(' ')}" fill="url(#chrome)" stroke="#4b4740" stroke-width="2"/><circle cx="${cx}" cy="${p.y+300}" r="24" fill="url(#chrome)" stroke="#6e6a62" stroke-width="2"/><circle cx="${cx-6}" cy="${p.y+293}" r="7" fill="#fff" opacity=".6" filter="url(#sh4)"/>`;
 // screws
 for(const [sx,sy] of [[p.x+16,p.y+16],[p.x+PW-16,p.y+16],[p.x+16,p.y+PH-16],[p.x+PW-16,p.y+PH-16]]) s+=`<circle cx="${sx}" cy="${sy}" r="6" fill="url(#chrome)"/>`;
 s+='</g>';}
s+=cab;
// gaffer tape holding input cable
s+=`<g transform="rotate(-25 1500 760)"><rect x="1440" y="730" width="150" height="62" fill="#000" opacity=".5" filter="url(#sh4)" transform="translate(4 6)"/><rect x="1440" y="730" width="150" height="62" fill="#2a2928"/><rect x="1440" y="730" width="150" height="62" filter="url(#scuff)" opacity=".4"/></g>`;
s+=`<rect width="${W}" height="${H}" filter="url(#speck)" opacity=".4"/>`;
s+=`<rect width="${W}" height="${H}" fill="url(#amber)" style="mix-blend-mode:screen"/><rect width="${W}" height="${H}" fill="url(#gel)" style="mix-blend-mode:screen"/><rect width="${W}" height="${H}" fill="url(#spot)"/>`;
s+='</svg>';document.body.innerHTML=s;
