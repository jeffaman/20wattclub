const W=1600,H=1200;
let rnd=(()=>{let x=777;return()=>((x=(x*16807)%2147483647)/2147483647)})();
let s=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs>
<filter id="conc" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="12" result="n"/><feDiffuseLighting in="n" surfaceScale="1.2" lighting-color="#bdb6ab" result="l"><feDistantLight azimuth="120" elevation="50"/></feDiffuseLighting><feColorMatrix in="l" type="matrix" values="0.2 0 0 0 -0.05  0.19 0 0 0 -0.05  0.18 0 0 0 -0.05  0 0 0 0 1"/></filter>
<filter id="mott" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.006" numOctaves="4" seed="5" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  2.4 0 0 0 -1" /></filter>
<filter id="sh" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="10"/></filter>
<filter id="sh4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>
<filter id="ring" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.08" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="14"/></filter>
<filter id="dof" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="2.2"/></filter>
<linearGradient id="nickel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d3a36"/><stop offset=".18" stop-color="#d8d2c6"/><stop offset=".3" stop-color="#fffaf0"/><stop offset=".5" stop-color="#8e897f"/><stop offset=".75" stop-color="#cfc8ba"/><stop offset="1" stop-color="#2c2a27"/></linearGradient>
<linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a3510"/><stop offset=".25" stop-color="#f3d58a"/><stop offset=".35" stop-color="#fff3c9"/><stop offset=".6" stop-color="#a77d2c"/><stop offset="1" stop-color="#3a2a0c"/></linearGradient>
<linearGradient id="boot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050505"/><stop offset=".3" stop-color="#3b3937"/><stop offset=".45" stop-color="#161515"/><stop offset="1" stop-color="#020202"/></linearGradient>
<radialGradient id="light" cx=".55" cy=".55" r=".8"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".45" stop-color="#000" stop-opacity=".3"/><stop offset=".85" stop-color="#000" stop-opacity=".85"/><stop offset="1" stop-color="#000" stop-opacity=".96"/></radialGradient>
<radialGradient id="warm" cx=".55" cy=".5" r=".45"><stop offset="0" stop-color="#ffb062" stop-opacity=".26"/><stop offset="1" stop-color="#ffb062" stop-opacity="0"/></radialGradient>
<radialGradient id="gel" cx="0" cy="1" r=".7"><stop offset="0" stop-color="#ff2f5a" stop-opacity=".3"/><stop offset="1" stop-color="#ff2f5a" stop-opacity="0"/></radialGradient>
</defs>`;
s+=`<rect width="${W}" height="${H}" fill="#151413"/><rect width="${W}" height="${H}" filter="url(#conc)"/><rect width="${W}" height="${H}" filter="url(#mott)" opacity=".5"/>`;
// beer rings + spill
s+=`<g filter="url(#ring)" fill="none" stroke="#000" stroke-opacity=".45"><circle cx="1260" cy="260" r="70" stroke-width="7"/><circle cx="1300" cy="300" r="70" stroke-width="5"/></g><ellipse cx="420" cy="980" rx="260" ry="120" fill="#000" opacity=".16" filter="url(#ring)"/>`;
// painted stage-mark tape X
s+=`<g opacity=".9"><rect x="200" y="200" width="200" height="34" fill="#d8c94a" transform="rotate(35 300 217)"/><rect x="200" y="200" width="200" height="34" fill="#d8c94a" transform="rotate(-35 300 217)"/></g>`;
// coil: loops
const cx=880,cy=560;
let coil='';
for(let i=0;i<9;i++){const rx=330+rnd()*60,ry=230+rnd()*50,ox=(rnd()-.5)*70,oy=(rnd()-.5)*60,rot=(rnd()-.5)*24;
 const tw=(rnd()-.5)*0.35;
 const d=`M${cx+ox-rx} ${cy+oy} C ${cx+ox-rx} ${cy+oy-ry*1.33*(1+tw)}, ${cx+ox+rx} ${cy+oy-ry*1.33*(1-tw)}, ${cx+ox+rx} ${cy+oy} C ${cx+ox+rx} ${cy+oy+ry*1.33*(1+tw)}, ${cx+ox-rx} ${cy+oy+ry*1.33*(1-tw)}, ${cx+ox-rx} ${cy+oy}`;
 coil+=`<g transform="rotate(${rot} ${cx} ${cy})"><path d="${d}" fill="none" stroke="#000" stroke-width="34" opacity=".55" filter="url(#sh4)" transform="translate(10 14)"/><path d="${d}" fill="none" stroke="#0c0c0c" stroke-width="27"/><path d="${d}" fill="none" stroke="#7a746b" stroke-width="4" opacity=".5" transform="translate(-5 -5)"/><path d="${d}" fill="none" stroke="#000" stroke-width="2" opacity=".6" transform="translate(6 6)"/></g>`;}
s+=`<ellipse cx="${cx+20}" cy="${cy+30}" rx="420" ry="320" fill="#000" opacity=".45" filter="url(#sh)"/>`+coil;
// lead from coil to foreground plug
const lead=`M${cx-330} ${cy+120} C 400 860, 700 900, 760 1010`;
s+=`<path d="${lead}" fill="none" stroke="#000" stroke-width="40" opacity=".55" filter="url(#sh4)" transform="translate(10 14)"/><path d="${lead}" fill="none" stroke="#0c0c0c" stroke-width="30"/><path d="${lead}" fill="none" stroke="#7a746b" stroke-width="5" opacity=".5" transform="translate(-5 -4)"/>`;
// foreground plug, big, angled
s+=`<g transform="translate(760 1010) rotate(-18)"><rect x="0" y="-10" width="760" height="120" rx="20" fill="#000" opacity=".6" filter="url(#sh)" transform="translate(16 30)"/>
<path d="M0 -26 L150 -42 L150 42 L0 26z" fill="url(#boot)"/>${[...Array(7)].map((_,i)=>`<rect x="${20+i*18}" y="${-30-i*1.6}" width="6" height="${60+i*3.2}" fill="#000" opacity=".7"/>`).join('')}
<rect x="150" y="-48" width="250" height="96" rx="8" fill="url(#nickel)"/>${[...Array(18)].map((_,i)=>`<rect x="${170+i*7}" y="-48" width="2.5" height="96" fill="#2a2825" opacity=".55"/>`).join('')}
<rect x="400" y="-34" width="40" height="68" fill="url(#nickel)"/><rect x="440" y="-18" width="150" height="36" fill="url(#nickel)"/><rect x="590" y="-19" width="16" height="38" fill="#0c0b0a"/><rect x="606" y="-18" width="44" height="36" fill="url(#gold)"/><rect x="650" y="-11" width="10" height="22" fill="#151311"/><path d="M660 -18 L690 -18 Q712 0 690 18 L660 18z" fill="url(#gold)"/></g>`;
// out-of-focus mic cable XLR top-right (blurred)
s+=`<g filter="url(#dof)" opacity=".9"><path d="M1700 120 C 1450 160, 1500 380, 1260 420" fill="none" stroke="#0a0a0a" stroke-width="22"/><path d="M1700 120 C 1450 160, 1500 380, 1260 420" fill="none" stroke="#6d675f" stroke-width="3" opacity=".5" transform="translate(-3 -4)"/></g>`;
s+=`<rect width="${W}" height="${H}" fill="url(#warm)" style="mix-blend-mode:screen"/><rect width="${W}" height="${H}" fill="url(#gel)" style="mix-blend-mode:screen"/><rect width="${W}" height="${H}" fill="url(#light)"/>`;
s+='</svg>';document.body.innerHTML=s;
