const W=1600,H=1200;
let rnd=(()=>{let x=12345;return()=>((x=(x*16807)%2147483647)/2147483647)})();
let s=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs>
<filter id="lam" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" seed="6" result="n"/><feDiffuseLighting in="n" surfaceScale="1.6" lighting-color="#c9c0b4" result="l"><feDistantLight azimuth="200" elevation="45"/></feDiffuseLighting><feColorMatrix in="l" type="matrix" values="0.16 0 0 0 -0.04  0.15 0 0 0 -0.04  0.15 0 0 0 -0.04  0 0 0 0 1"/></filter>
<filter id="brush" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.002 0.8" numOctaves="2" seed="3" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1 0 0 0 -.3"/></filter>
<filter id="brushv" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.8 0.002" numOctaves="2" seed="4" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1 0 0 0 -.3"/></filter>
<filter id="spray" x="-10%" y="-30%" width="120%" height="160%"><feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="3" seed="2" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  5 0 0 0 -1.15" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in" result="t"/><feGaussianBlur in="SourceGraphic" stdDeviation="5" result="b"/><feComponentTransfer in="b" result="b2"><feFuncA type="linear" slope=".35"/></feComponentTransfer><feMerge><feMergeNode in="b2"/><feMergeNode in="t"/></feMerge></filter>
<filter id="worn" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="4" seed="13" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  6 0 0 0 -1.5" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in"/></filter>
<filter id="dirt" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="4" seed="31" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 .5  0 0 0 0 .45  0 0 0 0 .4  2.5 0 0 0 -1.3"/></filter>
<filter id="sh" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="12"/></filter>
<filter id="sh4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>
<linearGradient id="alu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9e6df"/><stop offset=".3" stop-color="#9c9890"/><stop offset=".5" stop-color="#d6d2ca"/><stop offset=".55" stop-color="#5e5b56"/><stop offset=".8" stop-color="#b6b2aa"/><stop offset="1" stop-color="#4c4a46"/></linearGradient>
<linearGradient id="aluv" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4c4a46"/><stop offset=".2" stop-color="#b6b2aa"/><stop offset=".45" stop-color="#5e5b56"/><stop offset=".5" stop-color="#d6d2ca"/><stop offset=".7" stop-color="#9c9890"/><stop offset="1" stop-color="#e9e6df"/></linearGradient>
<radialGradient id="ball" cx=".38" cy=".34" r=".7"><stop offset="0" stop-color="#ffffff"/><stop offset=".15" stop-color="#e8e4dc"/><stop offset=".5" stop-color="#7d7a74"/><stop offset=".8" stop-color="#c8c4bc"/><stop offset="1" stop-color="#3b3936"/></radialGradient>
<radialGradient id="dish" cx=".5" cy=".5" r=".55"><stop offset="0" stop-color="#57544f"/><stop offset=".75" stop-color="#bcb8b0"/><stop offset=".9" stop-color="#ebe7df"/><stop offset="1" stop-color="#4a4844"/></radialGradient>
<radialGradient id="light" cx=".3" cy=".4" r=".9"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".4" stop-color="#000" stop-opacity=".25"/><stop offset=".8" stop-color="#000" stop-opacity=".8"/><stop offset="1" stop-color="#000" stop-opacity=".95"/></radialGradient>
<radialGradient id="warm" cx=".3" cy=".4" r=".5"><stop offset="0" stop-color="#ffc27a" stop-opacity=".22"/><stop offset="1" stop-color="#ffc27a" stop-opacity="0"/></radialGradient>
<radialGradient id="gel" cx="1" cy=".1" r=".6"><stop offset="0" stop-color="#2a8cff" stop-opacity=".28"/><stop offset="1" stop-color="#2a8cff" stop-opacity="0"/></radialGradient>
</defs>`;
s+=`<rect width="${W}" height="${H}" fill="#121111"/><rect width="${W}" height="${H}" filter="url(#lam)"/>`;
// scratches
for(let i=0;i<70;i++){const x=rnd()*W,y=rnd()*H,l=20+rnd()*160,a=(rnd()-.5)*0.6;s+=`<line x1="${x}" y1="${y}" x2="${x+l*Math.cos(a)}" y2="${y+l*Math.sin(a)}" stroke="#d8d0c4" stroke-width="${0.6+rnd()*1.2}" opacity="${0.08+rnd()*0.22}"/>`}
s+=`<rect width="${W}" height="${H}" filter="url(#dirt)" opacity=".22"/>`;
// stencil text
s+=`<g filter="url(#spray)" fill="#ece5d6"><text x="190" y="720" font-family="Stencil" font-size="168" letter-spacing="6">20 WATT CLUB</text>
<text x="196" y="830" font-family="Stencil" font-size="62" letter-spacing="14">BACKLINE · AMP 2 · FRAGILE</text></g>`;
// arrows
s+=`<g filter="url(#spray)" fill="#ece5d6"><path d="M1380 980 l60 -80 l60 80 h-36 v90 h-48 v-90z"/><text x="1440" y="1130" text-anchor="middle" font-family="Stencil" font-size="40" letter-spacing="6">THIS SIDE UP</text></g>`;
// stickers
s+=`<g transform="translate(330 1000) rotate(-9)" filter="url(#worn)"><rect x="-150" y="-60" width="300" height="120" rx="6" fill="#e2c13a"/><text x="0" y="22" text-anchor="middle" font-family="Anton" font-size="62" fill="#141110">THINK LOUD</text></g>`;
s+=`<g transform="translate(880 1010) rotate(12)"><circle r="92" fill="#c2331f"/><circle r="78" fill="none" stroke="#f4e9d6" stroke-width="4"/><text y="-10" text-anchor="middle" font-family="Anton" font-size="38" fill="#f4e9d6">GLIAL</text><text y="34" text-anchor="middle" font-family="Anton" font-size="38" fill="#f4e9d6">STATIC</text><path d="M60 40 L92 10 L92 92 L20 92z" fill="#121111"/></g>`;
// gaffer tape label
s+=`<g transform="translate(1120 560) rotate(-4)"><rect x="4" y="8" width="360" height="78" fill="#000" opacity=".5" filter="url(#sh4)"/><rect width="360" height="78" fill="#8a8781"/><rect width="360" height="78" filter="url(#dirt)" opacity=".35"/><path d="M0 0 l-7 9 l8 9 l-7 11 l8 10 l-7 10 l7 10 l-6 10 l4 9z" fill="#121111"/><text x="34" y="54" font-family="Marker" font-size="40" fill="#151311">HEAD — 20W</text></g>`;
// extrusions: top band and left band, mid seam
s+=`<rect x="0" y="0" width="${W}" height="80" fill="url(#alu)"/><rect x="0" y="0" width="${W}" height="80" filter="url(#brush)" opacity=".25"/>`;
s+=`<rect x="0" y="0" width="80" height="${H}" fill="url(#aluv)"/><rect x="0" y="0" width="80" height="${H}" filter="url(#brushv)" opacity=".25"/>`;
s+=`<rect x="0" y="80" width="${W}" height="10" fill="#000" opacity=".55" filter="url(#sh4)"/><rect x="80" y="0" width="10" height="${H}" fill="#000" opacity=".55" filter="url(#sh4)"/>`;
s+=`<rect x="80" y="380" width="${W}" height="70" fill="url(#alu)"/><rect x="80" y="380" width="${W}" height="70" filter="url(#brush)" opacity=".25"/><rect x="80" y="413" width="${W}" height="5" fill="#0d0c0c"/><rect x="80" y="450" width="${W}" height="10" fill="#000" opacity=".5" filter="url(#sh4)"/>`;
// rivets
const riv=(x,y)=>`<circle cx="${x+1.5}" cy="${y+2}" r="8" fill="#000" opacity=".5"/><circle cx="${x}" cy="${y}" r="7.5" fill="url(#ball)"/>`;
for(let x=220;x<W;x+=160){s+=riv(x,40);s+=riv(x,396);s+=riv(x,434)}
for(let y=220;y<H;y+=160){s+=riv(40,y)}
// ball corner
s+=`<circle cx="70" cy="70" r="150" fill="#000" opacity=".6" filter="url(#sh)"/><circle cx="58" cy="58" r="104" fill="url(#ball)"/><circle cx="58" cy="58" r="104" fill="none" stroke="#2c2a27" stroke-width="3" opacity=".6"/><circle cx="25" cy="22" r="28" fill="#fff" opacity=".7" filter="url(#sh4)"/>`;
// butterfly latch at seam
s+=`<g transform="translate(780 415)"><ellipse cx="6" cy="10" rx="150" ry="98" fill="#000" opacity=".6" filter="url(#sh)"/><rect x="-140" y="-90" width="280" height="180" rx="22" fill="url(#alu)"/><ellipse rx="110" ry="70" fill="url(#dish)"/><path d="M-80 -8 Q-40 -48 0 -10 Q40 -48 80 -8 Q40 34 0 8 Q-40 34 -80 -8z" fill="url(#ball)" stroke="#3b3936" stroke-width="2"/><circle r="12" fill="url(#ball)" stroke="#2a2826" stroke-width="2"/>${[[-118,-68],[118,-68],[-118,68],[118,68]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="url(#ball)"/>`).join('')}</g>`;
// recessed handle
s+=`<g transform="translate(1180 300)"><rect x="-200" y="-70" width="400" height="140" rx="20" fill="#000" opacity=".6" filter="url(#sh)" transform="translate(6 10)"/><rect x="-200" y="-70" width="400" height="140" rx="20" fill="url(#alu)"/><rect x="-170" y="-48" width="340" height="96" rx="40" fill="#1b1a19"/><rect x="-150" y="-20" width="300" height="38" rx="19" fill="#060606"/><rect x="-146" y="-18" width="292" height="10" rx="5" fill="#4a4744" opacity=".6"/></g>`;
s+=`<rect width="${W}" height="${H}" fill="url(#warm)" style="mix-blend-mode:screen"/><rect width="${W}" height="${H}" fill="url(#gel)" style="mix-blend-mode:screen"/><rect width="${W}" height="${H}" fill="url(#light)"/>`;
s+='</svg>';document.body.innerHTML=s;
