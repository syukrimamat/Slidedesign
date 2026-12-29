"""Helpers: candle charts, slots, slide wrapper for the Workshop V3 deck."""
import random, html
LOGO="/_blob/d765d57c5cea851ced18b35ad343e325"
MARK="/_blob/44e13a622792bc327c4539bbd78abc2c"
PK="#FF0067"; UP="#F4F1F2"; DN="#6E6A73"
SLIDES=[]  # (id, html)

def series(ctrl, seed=1, noise=1.6, wick=2.0):
    r=random.Random(seed); fixed=dict(ctrl); n=ctrl[-1][0]+1; cl=[]
    for i in range(n):
        if i in fixed: cl.append(fixed[i]); continue
        a=max(c for c in ctrl if c[0]<i); b=min(c for c in ctrl if c[0]>i)
        t=(i-a[0])/(b[0]-a[0]); v=a[1]+(b[1]-a[1])*t+r.uniform(-noise,noise)
        lo,hi=sorted((a[1],b[1])); cl.append(min(max(v,lo+.4),hi-.4))
    out=[]; prev=cl[0]-1.5
    for c in cl:
        o=prev; out.append((o,max(o,c)+r.uniform(.2,wick),min(o,c)-r.uniform(.2,wick),c)); prev=c
    return out

class Chart:
    def __init__(s,cs,w,h,pad=(40,40,40,40),lo=None,hi=None,slots=None,body=.62,bg="#151418",dim_after=None):
        s.cs,s.w,s.h,s.bg=cs,w,h,bg; s.t,s.r,s.b,s.l=pad
        s.lo=min(c[2] for c in cs) if lo is None else lo; s.hi=max(c[1] for c in cs) if hi is None else hi
        s.n=slots or len(cs); s.step=(w-s.l-s.r)/s.n; s.bw=s.step*body; s.under=[]; s.over=[]; s.labels=[]; s.show=len(cs) if dim_after is None else dim_after
    def x(s,i): return s.l+s.step*(i+.5)
    def y(s,p): return s.t+(s.hi-p)/(s.hi-s.lo)*(s.h-s.t-s.b)
    def level(s,p,i0=0,i1=None,color=PK,w=4,dash=None,op=1):
        x1=s.w if i1 is None else s.x(i1); d=f' stroke-dasharray="{dash}"' if dash else ''
        s.over.append(f'<line x1="{s.x(i0):.1f}" y1="{s.y(p):.1f}" x2="{x1:.1f}" y2="{s.y(p):.1f}" stroke="{color}" stroke-width="{w}" stroke-opacity="{op}"{d}/>'); return s
    def zone(s,a,b,i0=0,color="#FFFFFF",op=.14):
        s.under.append(f'<rect x="{s.x(i0):.1f}" y="{s.y(max(a,b)):.1f}" width="{s.w-s.x(i0):.1f}" height="{abs(s.y(a)-s.y(b)):.1f}" fill="{color}" fill-opacity="{op}"/>'); return s
    def ring(s,i,p,rad=34,color=PK):
        s.over.append(f'<circle cx="{s.x(i):.1f}" cy="{s.y(p):.1f}" r="{rad}" fill="none" stroke="{color}" stroke-width="4"/>'); return s
    def path(s,pts,color=PK,w=5,dash=None):
        d=f' stroke-dasharray="{dash}"' if dash else ''
        s.over.append('<polyline fill="none" stroke="%s" stroke-width="%s"%s stroke-linejoin="round" points="%s"/>'%(color,w,d," ".join(f"{s.x(i):.1f},{s.y(p):.1f}" for i,p in pts))); return s
    def lab(s,x,y,t,cls="cl",w=None):
        ww=f"width:{w}px;" if w else "white-space:nowrap;"
        s.labels.append(f'<p class="{cls}" style="position:absolute;left:{x:.0f}px;top:{y:.0f}px;{ww}">{t}</p>'); return s
    def at(s,i,p,t,dx=0,dy=0,cls="cl",w=None): return s.lab(s.x(i)+dx,s.y(p)+dy,t,cls,w)
    def num(s,i,p,n,dx=0,dy=0):
        s.labels.append(f'<p class="dot" style="position:absolute;left:{s.x(i)+dx-24:.0f}px;top:{s.y(p)+dy-24:.0f}px;">{n}</p>'); return s
    def html(s,aria,style="",extra=""):
        g=''.join(f'<line x1="0" y1="{s.h*k/6:.0f}" x2="{s.w}" y2="{s.h*k/6:.0f}" stroke="#FFFFFF" stroke-opacity=".05" stroke-width="2"/>' for k in range(1,6))
        c=''
        for i,(o,hh,ll,cc) in enumerate(s.cs[:s.show]):
            col=UP if cc>=o else DN; x=s.x(i); top=s.y(max(o,cc)); bh=max(abs(s.y(o)-s.y(cc)),3)
            c+=f'<line x1="{x:.1f}" y1="{s.y(hh):.1f}" x2="{x:.1f}" y2="{s.y(ll):.1f}" stroke="{col}" stroke-width="{max(2,s.bw*.1):.1f}"/><rect x="{x-s.bw/2:.1f}" y="{top:.1f}" width="{s.bw:.1f}" height="{bh:.1f}" fill="{col}"/>'
        svg=f'<svg aria-label="{html.escape(aria,True)}" width="{s.w}" height="{s.h}" viewBox="0 0 {s.w} {s.h}" style="position:absolute;left:0;top:0;width:{s.w}px;height:{s.h}px;">{g}{"".join(s.under)}{c}{"".join(s.over)}</svg>'
        return f'<div class="chart" style="width:{s.w}px;height:{s.h}px;background:{s.bg};{style}">{svg}{"".join(s.labels)}{extra}</div>'

# Draft photos: the reference images linked in the outline. Label in the frame -> (uploaded image, alt text)
PHOTOS={
"FOTO: keluarga bersama":("bc95dfe0e98579e490864a22fcd5553a","Father sitting with his daughters by the sea"),
"FOTO: masa sendiri":("e60d86d2a6c99fcaa573d176d5367a91","Woman relaxing with a cup of coffee on a garden patio"),
"FOTO: kerja dari rumah":("075cc9030490d119d2eb0857c4085435","Woman smiling while working on a laptop at home"),
"FOTO: urus duit keluarga":("08fc824d260d7b856eac0d146007ed9b","Couple reviewing household bills together on a sofa"),
"FOTO: latihan bola sepak<br>(guna gambar berlesen)":("84dad67286f0064caee92be33d9ec318","Cristiano Ronaldo dribbling a ball in training"),
"FOTO: satu pagi yang biasa<br>di rumah":("229833d306c557cb6635837683bf13f3","Child feeding her father at the breakfast table"),
"FOTO: satu pasukan berlatih bersama":("9ede0e39b202e7609b1c5eb6f0d0cd47","Football team gathered around a coach on the training pitch"),
}
def photo(w,h,label,cls="",style=""):
    if label in PHOTOS:
        b,alt=PHOTOS[label]
        return f'<img src="/_blob/{b}" alt="{alt}" style="width:{w}px;height:{h}px;object-fit:cover;flex-shrink:0;{style}">'
    top=32 if cls=='cut' else h-32-34*(label.count('<br>')+1)
    return (f'<div class="slot {cls}" style="width:{w}px;height:{h}px;{style}"><p class="slotl" style="position:absolute;left:32px;top:{top}px;width:{w-64}px;">{label}</p>'
            f'<img alt="{html.escape(label.replace("<br>"," "),True)}" style="position:absolute;left:0;top:0;width:{w}px;height:{h}px;object-fit:cover;"></div>')

ACTS=[(26,"ACT 1 — THE PERSON"),(51,"ACT 2 — THE SKILL"),(60,"ACT 3 — THE ENVIRONMENT")]
def slide(sid,theme,body,notes,foot=True,cls="",trans=""):
    n=len(SLIDES)+1; act=next(a for m,a in ACTS if n<=m)
    f=''
    if foot:
        f=(f'<p class="foot" style="position:absolute;left:128px;bottom:56px;width:1100px;">{act}</p>'
           f'<p class="foot fr" style="position:absolute;right:128px;bottom:56px;width:200px;">{n:02d}</p>')
    t=f' data-transition="{trans}"' if trans else ''
    SLIDES.append((sid,f'<section id="{sid}" class="{theme} {cls}" lang="ms"{t}>\n{body}\n{f}\n<aside>{notes.strip()}</aside>\n</section>\n'))
