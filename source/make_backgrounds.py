import numpy as np
from PIL import Image
W,H=1920,1080
rng=np.random.default_rng(7)
yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
def save(arr,name):
    Image.fromarray(np.clip(arr,0,255).astype(np.uint8)).convert('RGB').save('assets/'+name.replace('.png','.jpg'),quality=86)
def base(rgb,grain=4.0):
    a=np.zeros((H,W,3),np.float32)+np.array(rgb,np.float32)
    a+=rng.normal(0,grain,(H,W,1))
    return a
def glow(a,cx,cy,r,rgb,s):
    d=np.exp(-(((xx-cx)**2+(yy-cy)**2)/(2*r*r)))[...,None]
    return a+d*np.array(rgb,np.float32)*s
def vig(a,s=0.35):
    d=np.sqrt(((xx-W/2)/(W/2))**2+((yy-H/2)/(H/2))**2)[...,None]
    return a*(1-s*np.clip(d-0.4,0,1))
BK=(11,11,13)
a=vig(base(BK)); save(a,'bg_dark.png')
a=base(BK); a=glow(a,1650,1150,520,(255,27,141),0.22); a=glow(a,250,-150,700,(245,245,245),0.05); save(vig(a,0.25),'bg_hero.png')
a=base(BK); a=glow(a,960,1250,700,(255,27,141),0.16); save(vig(a,0.3),'bg_glow_bottom.png')
a=base(BK); a=glow(a,420,540,600,(255,27,141),0.14); save(vig(a,0.3),'bg_glow_left.png')
a=base(BK); a=glow(a,960,-200,800,(245,245,245),0.07); save(vig(a,0.3),'bg_spot_top.png')
a=base((245,245,245),2.5); save(a,'bg_light.png')
a=base((24,24,27),3.5); save(a,'bg_charcoal.png')
