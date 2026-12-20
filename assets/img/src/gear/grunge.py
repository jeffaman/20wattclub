import numpy as np, sys
from PIL import Image, ImageDraw, ImageFilter
N=800; rng=np.random.default_rng(42)
A=Image.new('L',(N,N),0); d=ImageDraw.Draw(A)
def wrap(fn):
    for dx in (-N,0,N):
        for dy in (-N,0,N): fn(dx,dy)
# dust specks
for _ in range(2600):
    x,y=rng.uniform(0,N,2); r=rng.choice([0.6,0.9,1.3,2.0],p=[.5,.3,.15,.05]); v=int(rng.uniform(60,200))
    wrap(lambda dx,dy: d.ellipse([x+dx-r,y+dy-r,x+dx+r,y+dy+r],fill=v))
# scratches
for _ in range(90):
    x,y=rng.uniform(0,N,2); L=rng.uniform(30,260); a=rng.normal(0.3,0.5)
    pts=[(x,y)]
    for k in range(6):
        a+=rng.normal(0,.08); x+=L/6*np.cos(a); y+=L/6*np.sin(a); pts.append((x,y))
    v=int(rng.uniform(40,130)); w=1
    wrap(lambda dx,dy: d.line([(p+dx,q+dy) for p,q in pts],fill=v,width=w))
A=A.filter(ImageFilter.GaussianBlur(.4))
# blotchy stains: low-freq noise, tileable via FFT
f=np.fft.fftfreq(N); fx,fy=np.meshgrid(f,f); amp=1/np.maximum(np.hypot(fx,fy),1/N)**1.8
ph=np.exp(2j*np.pi*rng.random((N,N))); n=np.real(np.fft.ifft2(amp*ph)); n=(n-n.min())/(n.max()-n.min())
st=np.clip((n-.55)*2.2,0,1)*55
a=np.clip(np.asarray(A,dtype=np.float32)+st,0,255).astype(np.uint8)
rgb=np.zeros((N,N,4),np.uint8); rgb[...,0]=235; rgb[...,1]=226; rgb[...,2]=210; rgb[...,3]=a
Image.fromarray(rgb,'RGBA').save(sys.argv[1])
