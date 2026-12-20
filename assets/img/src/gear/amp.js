const W=2000,H=1250;
let s=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs>
 <filter id="tolex" x="0" y="0" width="100%" height="100%">
  <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="3" seed="3" result="n"/>
  <feDiffuseLighting in="n" surfaceScale="3.2" lighting-color="#cfc2b0" result="l"><feDistantLight azimuth="235" elevation="38"/></feDiffuseLighting>
  <feColorMatrix in="l" type="matrix" values="0.22 0 0 0 -0.06  0.2 0 0 0 -0.06  0.19 0 0 0 -0.06  0 0 0 0 1"/>
 </filter>
 <filter id="brushed" x="0" y="0" width="100%" height="100%">
  <feTurbulence type="fractalNoise" baseFrequency="0.0015 0.9" numOctaves="2" seed="8" result="n"/>
  <feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0.9 0 0 0 -0.25"/>
 </filter>
 <filter id="grime" x="0" y="0" width="100%" height="100%">
  <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="4" seed="21" result="n"/>
  <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.05  0 0 0 0 0.04  0 0 0 0 0.03  -2.2 0 0 0 1.25"/>
 </filter>
 <filter id="speck" x="0" y="0" width="100%" height="100%">
  <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" seed="5" result="n"/>
  <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.9  0 0 0 0 0.85  0 0 0 0 0.75  0 0 0 9 -6.3"/>
 </filter>
 <filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
 <filter id="soft4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>
 <filter id="glow" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="40"/></filter>
 <pattern id="weave" width="16" height="16" patternUnits="userSpaceOnUse">
  <rect width="16" height="16" fill="#1d0c09"/>
  <rect x="0.6" y="0.8" width="7" height="2.6" rx="1.2" fill="#6e3528"/><rect x="0.6" y="4.6" width="7" height="2.6" rx="1.2" fill="#5e2b20"/>
  <rect x="9" y="0.6" width="2.6" height="7" rx="1.2" fill="#4f241b"/><rect x="12.8" y="0.6" width="2.6" height="7" rx="1.2" fill="#5a2a1f"/>
  <rect x="1" y="8.6" width="2.6" height="7" rx="1.2" fill="#4f241b"/><rect x="4.8" y="8.6" width="2.6" height="7" rx="1.2" fill="#5a2a1f"/>
  <rect x="8.6" y="8.8" width="7" height="2.6" rx="1.2" fill="#6e3528"/><rect x="8.6" y="12.6" width="7" height="2.6" rx="1.2" fill="#5e2b20"/>
 </pattern>
 <linearGradient id="panel" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#3a3836"/><stop offset=".08" stop-color="#2a2827"/><stop offset=".92" stop-color="#1c1b1a"/><stop offset="1" stop-color="#0c0b0b"/>
 </linearGradient>
 <radialGradient id="skirt" cx=".4" cy=".35" r=".7">
  <stop offset="0" stop-color="#3b3937"/><stop offset=".6" stop-color="#151413"/><stop offset="1" stop-color="#050505"/>
 </radialGradient>
 <linearGradient id="chrome" x1="0" y1="0" x2="1" y2="1">
  <stop offset="0" stop-color="#fdf6e8"/><stop offset=".18" stop-color="#9a958c"/><stop offset=".38" stop-color="#f4ede0"/><stop offset=".55" stop-color="#5d5952"/><stop offset=".75" stop-color="#d9d2c4"/><stop offset="1" stop-color="#3a3733"/>
 </linearGradient>
 <radialGradient id="jewel" cx=".38" cy=".35" r=".7">
  <stop offset="0" stop-color="#fff0c8"/><stop offset=".25" stop-color="#ff7a3a"/><stop offset=".65" stop-color="#c3200f"/><stop offset="1" stop-color="#4a0604"/>
 </radialGradient>
 <radialGradient id="light" cx=".45" cy=".42" r=".8">
  <stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".35" stop-color="#000" stop-opacity=".18"/><stop offset=".7" stop-color="#000" stop-opacity=".72"/><stop offset="1" stop-color="#000" stop-opacity=".95"/>
 </radialGradient>
 <radialGradient id="warm" cx=".45" cy=".4" r=".45">
  <stop offset="0" stop-color="#ffb35c" stop-opacity=".28"/><stop offset="1" stop-color="#ffb35c" stop-opacity="0"/>
 </radialGradient>
 <linearGradient id="cable" x1="0" y1="0" x2="1" y2="0">
  <stop offset="0" stop-color="#050505"/><stop offset=".35" stop-color="#3a3836"/><stop offset=".5" stop-color="#151414"/><stop offset="1" stop-color="#020202"/>
 </linearGradient>
</defs>`;
// tolex top
s+=`<rect width="${W}" height="250" fill="#0e0d0c"/><rect width="${W}" height="250" filter="url(#tolex)" opacity=".7"/>`;
// piping
const piping=(y)=>`<rect x="0" y="${y}" width="${W}" height="12" fill="#cfc3a8"/><rect x="0" y="${y}" width="${W}" height="4" fill="#fff6df" opacity=".7"/><rect x="0" y="${y+8}" width="${W}" height="4" fill="#5a5142"/>`;
s+=piping(238);
// panel
s+=`<rect x="0" y="250" width="${W}" height="420" fill="url(#panel)"/><rect x="0" y="250" width="${W}" height="420" filter="url(#brushed)" opacity=".18"/>`;
s+=`<rect x="0" y="252" width="${W}" height="3" fill="#77726a" opacity=".8"/>`;
// screws
for(const [x,y] of [[60,300],[1940,300],[60,620],[1940,620]]){s+=`<circle cx="${x}" cy="${y}" r="13" fill="url(#chrome)"/><path d="M${x-9} ${y-4} L${x+9} ${y+4}" stroke="#2a2826" stroke-width="3.5"/>`}
// title strip on panel
s+=`<text x="210" y="312" font-family="Oswald" font-weight="700" font-size="26" letter-spacing="9" fill="#e9dcc2">INPUTS</text>`;
s+=`<text x="1000" y="312" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="26" letter-spacing="14" fill="#e9dcc2">CHANNEL ONE · LOUD</text>`;
s+=`<line x1="420" y1="324" x2="1580" y2="324" stroke="#e9dcc2" stroke-width="2" opacity=".55"/>`;
// input jacks
const jack=(x,y,lab)=>`<circle cx="${x+4}" cy="${y+6}" r="40" fill="#000" opacity=".6" filter="url(#soft4)"/><circle cx="${x}" cy="${y}" r="38" fill="url(#chrome)"/><polygon points="${[...Array(6)].map((_,i)=>{const a=Math.PI/3*i+0.3;return (x+30*Math.cos(a))+','+(y+30*Math.sin(a))}).join(' ')}" fill="url(#chrome)" stroke="#4b4740" stroke-width="2"/><circle cx="${x}" cy="${y}" r="15" fill="#050505"/><text x="${x}" y="${y+66}" text-anchor="middle" font-family="Oswald" font-size="22" letter-spacing="5" fill="#e9dcc2">${lab}</text>`;
s+=jack(250,420,'HI');s+=jack(250,560,'LO');
// knobs
const labels=['VOLUME','TREBLE','MIDDLE','BASS','REVERB'];const vals=[10,7.5,4,6,3];
labels.forEach((L,i)=>{const cx=520+i*265,cy=470;
 // number ring
 for(let n=1;n<=10;n++){const a=(-135+ (n-1)*30)*Math.PI/180;const r=118;const tx=cx+r*Math.sin(a),ty=cy-r*Math.cos(a)+9;
  s+=`<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle" font-family="Oswald" font-size="24" fill="#e9dcc2" opacity=".9">${n}</text>`;
  const r1=92,r2=100;s+=`<line x1="${cx+r1*Math.sin(a)}" y1="${cy-r1*Math.cos(a)}" x2="${cx+r2*Math.sin(a)}" y2="${cy-r2*Math.cos(a)}" stroke="#e9dcc2" stroke-width="3"/>`}
 s+=`<text x="${cx}" y="${cy+160}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="26" letter-spacing="7" fill="#e9dcc2">${L}</text>`;
 s+=`<ellipse cx="${cx+16}" cy="${cy+22}" rx="84" ry="80" fill="#000" opacity=".75" filter="url(#soft)"/>`;
 s+=`<circle cx="${cx}" cy="${cy}" r="80" fill="url(#skirt)"/><circle cx="${cx}" cy="${cy}" r="76" fill="none" stroke="#000" stroke-width="7" stroke-dasharray="3 3.4"/>`;
 s+=`<circle cx="${cx}" cy="${cy}" r="66" fill="#0b0a0a"/><circle cx="${cx}" cy="${cy}" r="66" fill="none" stroke="#4a4744" stroke-width="2"/>`;
 s+=`<circle cx="${cx}" cy="${cy}" r="44" fill="url(#chrome)"/><circle cx="${cx-12}" cy="${cy-14}" r="10" fill="#fff" opacity=".55" filter="url(#soft4)"/>`;
 const a=(-135+(vals[i]-1)*30)*Math.PI/180;
 s+=`<line x1="${cx+46*Math.sin(a)}" y1="${cy-46*Math.cos(a)}" x2="${cx+76*Math.sin(a)}" y2="${cy-76*Math.cos(a)}" stroke="#f3ead6" stroke-width="7" stroke-linecap="round"/>`;
});
// jewel light + switch
s+=`<circle cx="1835" cy="430" r="160" fill="#ff3a10" opacity=".55" filter="url(#glow)"/>`;
s+=`<circle cx="1835" cy="430" r="52" fill="url(#chrome)"/>`;
for(let k=0;k<6;k++){for(let j=0;j<6;j++){}}
s+=`<circle cx="1835" cy="430" r="40" fill="url(#jewel)"/>`;
for(let k=0;k<5;k++){s+=`<path d="M${1835-40+k*18} 395 l12 0 l-6 70z" fill="#fff" opacity=".08"/>`}
s+=`<circle cx="1822" cy="414" r="9" fill="#fff8e6" opacity=".9" filter="url(#soft4)"/>`;
s+=`<text x="1835" y="530" text-anchor="middle" font-family="Oswald" font-size="22" letter-spacing="5" fill="#e9dcc2">POWER</text>`;
s+=`<rect x="1815" y="565" width="40" height="70" rx="8" fill="url(#chrome)"/><rect x="1828" y="545" width="14" height="40" rx="7" fill="#e7e0d2" transform="rotate(-12 1835 585)"/>`;
// panel bottom piping + grille
s+=piping(670);
s+=`<rect x="0" y="682" width="${W}" height="${H-682}" fill="url(#weave)"/>`;
s+=`<rect x="0" y="682" width="${W}" height="${H-682}" filter="url(#grime)" opacity=".55"/>`;
s+=`<rect x="0" y="682" width="${W}" height="40" fill="#000" opacity=".45"/>`;
// logo badge
s+=`<g transform="translate(1430 900) rotate(-6)"><rect x="-6" y="10" width="300" height="130" rx="18" fill="#000" opacity=".6" filter="url(#soft4)"/><rect x="-10" y="-4" width="300" height="130" rx="18" fill="url(#chrome)"/><rect x="2" y="8" width="276" height="106" rx="12" fill="#151312"/>
<text x="140" y="95" text-anchor="middle" font-family="Anton" font-size="86" letter-spacing="4" fill="url(#chrome)">20W</text></g>`;
// cable from HI jack: plug body going down-left, then cable drooping across grille
s+=`<g><rect x="208" y="404" width="84" height="40" rx="6" fill="#000" opacity=".5" filter="url(#soft4)" transform="rotate(62 250 420)"/>`;
s+=`<path d="M250 420 L300 520" stroke="url(#chrome)" stroke-width="44" stroke-linecap="round"/>`;
s+=`<path d="M300 520 L340 600" stroke="#111" stroke-width="40" stroke-linecap="round"/><path d="M300 520 L340 600" stroke="#4a4744" stroke-width="10" stroke-linecap="round" opacity=".5" transform="translate(-8 0)"/>`;
s+=`<path d="M340 600 C 390 720, 300 830, 420 960 S 700 1120, 640 1300" fill="none" stroke="#000" stroke-width="40" opacity=".6" filter="url(#soft4)" transform="translate(14 18)"/>`;
s+=`<path d="M340 600 C 390 720, 300 830, 420 960 S 700 1120, 640 1300" fill="none" stroke="#0a0a0a" stroke-width="30" stroke-linecap="round"/>`;
s+=`<path d="M340 600 C 390 720, 300 830, 420 960 S 700 1120, 640 1300" fill="none" stroke="#6b665e" stroke-width="5" stroke-linecap="round" opacity=".55" transform="translate(-7 -3)"/></g>`;
// dust specks
s+=`<rect width="${W}" height="${H}" filter="url(#speck)" opacity=".35"/>`;
// lighting
s+=`<rect width="${W}" height="${H}" fill="url(#warm)" style="mix-blend-mode:screen"/>`;
s+=`<rect width="${W}" height="${H}" fill="url(#light)"/>`;
s+=`<circle cx="1835" cy="430" r="260" fill="#ff4a1a" opacity=".16" filter="url(#glow)" style="mix-blend-mode:screen"/>`;
s+='</svg>';
document.body.innerHTML=s;
