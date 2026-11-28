import re, cairosvg, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))  # run: python3 assets/logo/build_logo.py (needs cairosvg + fonts)
src = open('logo-mark.svg').read()
inner = re.search(r'<svg[^>]*>(.*)</svg>', src, re.S).group(1)
def mark(dark=False, idp=''):
    s = inner.replace('id="glow"', f'id="glow{idp}"').replace('url(#glow)', f'url(#glow{idp})').replace('id="glass"', f'id="glass{idp}"').replace('url(#glass)', f'url(#glass{idp})')
    if dark:
        s = s.replace('stroke="#3A2E26" stroke-width="4"', 'stroke="#D8C3A5" stroke-width="4"').replace('fill="#3A2E26"', 'fill="#2A211B"').replace('stroke="#5B4A3D"', 'stroke="#8A7663"')
    return s
def svg(w,h,body,bg=None):
    b = f'<rect width="{w}" height="{h}" fill="{bg}"/>' if bg else ''
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">{b}{body}</svg>'
def lockup(dark):
    ink = '#F4EFE6' if dark else '#3A2E26'; sub = '#D8C3A5' if dark else '#8A6B52'; acc = '#E0954F' if dark else '#C9773C'
    body = f'<g transform="translate(0,0) scale(1)">{mark(dark, "d" if dark else "l")}</g>'
    body += f'<text x="210" y="150" font-family="IBM Plex Mono" font-weight="500" font-size="22" letter-spacing="8" fill="{acc}">THE</text>'
    body += f'<text x="204" y="228" font-family="Instrument Serif" font-size="96" fill="{ink}">20 Watt Club</text>'
    body += f'<text x="210" y="272" font-family="IBM Plex Mono" font-size="17" letter-spacing="4" fill="{sub}">FOR THE ORGANIC MIND</text>'
    return svg(650,300,body)
files = {
 'logo-mark-dark.svg': svg(200,300,mark(True)),
 'logo-lockup.svg': lockup(False),
 'logo-lockup-dark.svg': lockup(True),
}
for k,v in files.items(): open(k,'w').write(v)
def png(name, out, w, bg=None):
    cairosvg.svg2png(url=name, write_to=out, output_width=w, background_color=bg)
png('logo-mark.svg','logo-mark.png',600)
png('logo-mark-dark.svg','logo-mark-dark.png',600)
png('logo-lockup.svg','logo-lockup.png',1440)
png('logo-lockup-dark.svg','logo-lockup-dark.png',1440)
# favicon / app icons: square, bulb cropped around glass
sq = lambda bg: svg(200,200, f'<rect width="200" height="200" rx="40" fill="{bg}"/><g transform="translate(18,-62) scale(0.82)">{mark(bg!="#F4EFE6","f"+bg[1:])}</g>')
open('icon-dark.svg','w').write(sq('#211915'))
for s in (32,180,192,512): png('icon-dark.svg', f'../favicon-{s}.png', s)
# OG image
og = svg(1200,630, f'<rect width="1200" height="630" fill="#211915"/><g transform="translate(120,0) scale(2.1)">{mark(True,"o")}</g>' +
  '<text x="600" y="250" font-family="IBM Plex Mono" font-size="26" letter-spacing="10" fill="#E0954F">THE</text>'+
  '<text x="592" y="360" font-family="Instrument Serif" font-size="120" fill="#F4EFE6">20 Watt Club</text>'+
  '<text x="600" y="420" font-family="IBM Plex Mono" font-size="22" letter-spacing="5" fill="#D8C3A5">20 WATTS. ONE MIND.</text>')
open('og-image.svg','w').write(og)
png('og-image.svg','../og-image.png',1200)
