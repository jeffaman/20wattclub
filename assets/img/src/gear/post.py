import sys, numpy as np
from PIL import Image, ImageFilter
src,out,w=sys.argv[1],sys.argv[2],int(sys.argv[3])
im=Image.open(src).convert('RGB')
h=round(im.height*w/im.width); im=im.resize((w,h),Image.LANCZOS)
a=np.asarray(im).astype(np.int16)
# slight S-curve via LUT, then mono grain
x=np.arange(256)/255.0; lut=np.clip(255*(x**1.08*(1+0.08*np.sin(np.pi*x))),0,255).astype(np.int16)
a=lut[a]
rng=np.random.default_rng(7)
g=rng.normal(0,5,(h,w)).astype(np.int16)
a=np.clip(a+g[...,None],0,255).astype(np.uint8)
o=Image.fromarray(a)
o.save(out,quality=76,optimize=True,progressive=True)
