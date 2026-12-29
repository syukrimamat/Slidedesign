from lib import *
from act1 import MAIN,MAIN_ARIA
STEPS=["01 Direction","02 Location","03 Qualification","04 Confirmation","05 Execution"]
def rail(k): return '<div class="steps">'+"".join(f'<p class="st{" on" if i==k else ""}">{s}</p>' for i,s in enumerate(STEPS))+'</div>'
ILL="Ilustrasi, bukan data sebenar"
APP="**[PRODUCTION]** Chart ini illustrative. Fira perlu ganti atau approve sebelum workshop."

# 27
sr=series([(0,34),(7,58),(8,57),(15,31),(16,32),(24,59),(25,57),(33,30),(34,33),(42,57),(47,46)],4)
c=Chart(sr,1664,560,pad=(70,250,70,40)); c.zone(57,61.5).zone(27.5,32).level(59,0).level(30,0)
c.lab(1440,c.y(61.5)-40,"Resistance","clp").lab(1440,c.y(27.5)+6,"Support","clp")
slide("apa-itu-snr","dark",f'''<h2>Apa Sebenarnya Support &amp; Resistance?</h2>{c.html("Sample chart: price turns down near an upper resistance level and up near a lower support level")}
<div class="row" style="gap:56px;"><p class="f1"><b>Resistance:</b> kawasan atas di mana harga pernah react turun.</p><p class="f1"><b>Support:</b> kawasan bawah di mana harga pernah react naik.</p></div>''',
'''**Chapter 5 · Understanding Malaysian SNR · 20 min (slides 27–33)**
- Mula dari asas: harga react di sekitar key levels.
- Cara baca chart dalam deck ini: candle putih = bullish, candle kelabu = bearish, pink = apa yang kita tanda.
'''+APP)

# 28
c=Chart(sr,1664,560,pad=(80,60,80,40)); c.level(61,0,w=3,color="#A8A4AC",dash="14 10").level(28,0,w=3,color="#A8A4AC",dash="14 10")
for i,p in ((7,59),(24,60),(42,58)): c.ring(i,p,34)
for i,p in ((15,30),(33,29)): c.ring(i,p,34)
c.at(7,59,"Swing high",50,-60,"clp").at(15,30,"Swing low",50,52,"clp")
slide("traditional-snr","dark",f'''<h2>Traditional Support &amp; Resistance.</h2>{c.html("The same sample chart with swing highs and swing lows circled")}
<div class="row" style="gap:56px;"><p class="f1">Swing highs</p><p class="f1">Swing lows</p><p class="f1">Kawasan reaction yang lepas</p></div>''',
'''- Terangkan cara biasa trader cari SNR: swing highs, swing lows, dan historical reaction areas.
- Tak perlu kata cara ini salah. Kita cuma nak tunjuk titik permulaan.
'''+APP)

# 29
c=Chart(MAIN,1920,1080,pad=(420,120,200,-20),bg="#0C0B0E"); c.level(44,19).ring(19,44,40)
slide("intro-msnr","dark",f'''{c.html("Sample chart with one level drawn from the peak where a bullish candle was followed by a bearish candle","position:absolute;left:0;top:0;")}
<img src="{LOGO}" alt="Fira Mastermind logo" style="position:absolute;left:128px;top:104px;width:343px;height:80px;object-fit:contain;">
<h1 style="position:absolute;left:128px;top:232px;width:1500px;">Introducing<br><span class="pk">Malaysian SNR.</span></h1>''',
'''- Kenalkan methodology, prinsip utama, dan cara Fira interpret price action.
- Minimum teks di slide ini. Biar chart dan suara Fira yang bercakap.
'''+APP)

# 30
W2=812;H2=430
a=Chart(MAIN,W2,H2,pad=(40,30,40,20)); a.zone(43,47.5).zone(20,25.5).zone(58,62.5)
b=Chart(MAIN,W2,H2,pad=(40,30,40,20)); b.level(44,19,w=5).level(25,29,w=5).ring(19,44,24).ring(29,25,24)
slide("traditional-vs-msnr","light",f'''<h2>Traditional SNR vs Malaysian SNR.</h2>
<div class="row" style="gap:40px;"><div class="col" style="width:{W2}px;">{a.html("Sample chart marked with three wide zones around swing highs and lows")}<h3>Traditional SNR</h3><p class="sub">Kawasan sekitar swing high dan swing low, biasanya ditanda sebagai zone.</p></div>
<div class="col" style="width:{W2}px;">{b.html("The same sample chart marked with two precise lines at A and V formations")}<h3>Malaysian SNR</h3><p class="sub">Satu garisan pada formation candle yang spesifik: A, V atau Gap.</p></div></div>
<p class="ask">Data harga yang sama. Cara menanda yang berbeza.</p>''',
'''- Harga di kiri dan kanan adalah SAMA. Yang berbeza hanya cara menanda.
- **Jangan claim satu approach dijamin lebih bagus.** Terangkan perbezaan sahaja.
**[PRODUCTION]** Guna historical data yang sama dengan dua set markings yang Fira approve.''')

# 31
def pat(cs,lv,i,aria,lo,hi):
    c=Chart(cs,512,430,pad=(40,40,40,40),lo=lo,hi=hi,body=.66); c.level(lv,i,w=6); return c.html(aria)
A=pat([(10,21,8,20),(20,33,18,32),(32,44,30,42),(42,44.5,28,30),(30,32,17,19)],42,2,"A level: bullish candles followed by bearish candles, line at the turn",6,48)
V=pat([(42,44,31,32),(32,34,19,20),(20,22,8,10),(10,24,7.5,22),(22,35,20,33)],10,2,"V level: bearish candles followed by bullish candles, line at the turn",4,46)
G=pat([(8,18,6,16),(16,30,14,28),(28,42,26,40)],28,1,"Gap level: consecutive bullish candles, line where one closes and the next opens",4,44)
def lv(t,svg,s): return f'<div class="col" style="width:512px;gap:18px;">{svg}<p class="n" style="font-size:96px;">{t}</p><p>{s}</p></div>'
slide("a-v-gap","dark",f'''<h2>Understanding A, V &amp; Gap Levels.</h2><div class="row" style="gap:64px;">{lv("A",A,"Bullish candle, diikuti bearish candle. Garisan pada titik pusingan.")}{lv("V",V,"Bearish candle, diikuti bullish candle. Garisan pada titik pusingan.")}{lv("GAP",G,"Dua candle sama arah. Garisan antara close dan open.")}</div>''',
'''- Fira demonstrate cara formation terbentuk dan cara menanda, satu per satu.
**[CONFIRM: TECHNICAL]** Tiga definisi ini ialah draft berdasarkan pengajaran umum Malaysian SNR, BUKAN peraturan Fira. Fira mesti approve atau betulkan sebelum slide ini diajar.
'''+APP)

# 32
H2=540
f=series([(0,12),(12,46),(13,43),(22,26),(23,28),(30,36)],6); u=series([(0,12),(9,46),(10,43),(16,28),(17,30),(22,47.5),(23,44),(30,32)],6)
a=Chart(f,W2,H2,pad=(70,30,40,20),lo=8,hi=52); a.level(46,12,w=5).ring(12,46,26).at(20,46,"Belum disentuh",0,-46,"clp")
b=Chart(u,W2,H2,pad=(70,30,40,20),lo=8,hi=52); b.level(46,9,w=5,color="#A8A4AC",dash="14 10").ring(9,46,26,"#A8A4AC").ring(22,46.5,34).at(23,46,"Sudah disentuh",-250,-58,"clp")
slide("fresh-unfresh","dark",f'''<h2>Fresh vs Unfresh Levels.</h2>
<div class="row" style="gap:40px;"><div class="col" style="width:{W2}px;">{a.html("Sample chart: a level price has not returned to")}<h3 class="pk">Fresh</h3><p>Harga belum kembali ke level selepas ia terbentuk.</p></div>
<div class="col" style="width:{W2}px;">{b.html("Sample chart: a level price has already returned to and touched")}<h3>Unfresh</h3><p>Harga sudah kembali dan menyentuh level.</p></div></div>''',
'''- Terangkan apa yang melayakkan level sebagai fresh, apa yang menjadikannya unfresh, dan kenapa beza ini penting dalam methodology Fira.
**[CONFIRM: TECHNICAL]** Definisi di slide ialah draft umum. Fira perlu sahkan: adakah sentuhan wick sahaja sudah dikira unfresh?
'''+APP)

# 33
slide("snr-bukan-entry","pink",'''<h2 class="big">Jumpa SNR Tak Bermaksud Terus Boleh Entry.</h2><div style="flex:1;"></div>
<div class="row" style="gap:56px;"><div class="f1 col line"><h3 style="font-size:52px;">LOCATION</h3><p style="font-size:36px;">Where should I pay attention?</p></div><div class="f1 col line"><h3 style="font-size:52px;">CONFIRMATION</h3><p style="font-size:36px;">What conditions am I waiting for?</p></div><div class="f1 col line"><h3 style="font-size:52px;">DECISION</h3><p style="font-size:36px;">Evaluate, wait or skip.</p></div></div>''',
'''**Key realization.** Tiga soalan berbeza, tiga peringkat berbeza.
- Kaitkan balik dengan Mistake 04: nampak level, terus nak entry.''')

# 34
bl=[("01","DIRECTION","Understand the market context."),("02","LOCATION","Identify relevant key levels."),("03","QUALIFICATION","Filter your levels."),("04","CONFIRMATION","Wait for the required conditions."),("05","EXECUTION","Evaluate entry, risk and invalidation.")]
cols="".join(f'<div style="width:320px;height:{250+i*62}px;background:{"#FF0067" if i==4 else "#1B1A1F"};{"color:#0C0B0E;" if i==4 else ""}padding:26px 24px;box-sizing:border-box;" class="col"><p class="n" style="font-size:64px;{"color:#0C0B0E;" if i==4 else ""}">{n}</p><h3 style="font-size:30px;">{t}</h3><p style="font-size:28px;line-height:1.35;">{s}</p></div>' for i,(n,t,s) in enumerate(bl))
slide("blueprint","dark",f'''<h2 style="width:1200px;">The Five-Step Malaysian SNR Blueprint.</h2><div style="flex:1;"></div><div class="row" style="gap:16px;align-items:flex-end;">{cols}</div>''',
'''**Chapter 6 · WOW 2: The Malaysian SNR Blueprint · 35 min (slides 34–43)**
- Ini signature framework yang mereka patut ingat selepas balik.
- Suruh mereka sebut lima langkah bersama-sama. Setiap langkah bergantung pada langkah sebelumnya.''')

# 35
up=series([(0,10),(5,24),(8,18),(14,36),(17,29),(24,50)],2); dn=series([(0,50),(5,36),(8,42),(14,24),(17,31),(24,10)],2); sd=series([(0,30),(4,42),(9,20),(13,38),(17,24),(21,40),(24,30)],8,noise=3)
def ctx(cs,pts,t,s,ar):
    c=Chart(cs,528,440,pad=(40,30,40,30),lo=4,hi=56); c.path(pts,w=4); return f'<div class="col" style="width:528px;gap:14px;">{c.html(ar)}<h3>{t}</h3><p class="sub">{s}</p></div>'
slide("step1-direction","dark",f'''{rail(0)}<h2>Apa Context Market Sekarang?</h2><div class="row">{ctx(up,[(0,10),(5,24),(8,18),(14,36),(17,29),(24,50)],"Bullish","Structure menaik.","Sample chart with rising highs and lows")}{ctx(dn,[(0,50),(5,36),(8,42),(14,24),(17,31),(24,10)],"Bearish","Structure menurun.","Sample chart with falling highs and lows")}{ctx(sd,[(0,30),(4,42),(9,20),(13,38),(17,24),(21,40),(24,30)],"Unclear","Tak jelas? Tunggu.","Sample chart moving sideways with no clear direction")}</div>''',
'''**Step 01 · Understand Market Direction.**
- Terangkan cara Fira tentukan market context dan direction.
- Beri masa pada contoh ketiga: bila direction tak jelas, itu pun satu jawapan.
'''+APP)

# 36
c=Chart(MAIN,1664,520,pad=(60,60,60,40)); c.level(44,19,w=4)
c.path([(0,12),(6,26),(10,19),(19,44),(29,25),(42,60),(50,45.6)],w=4,dash="12 10")
c.num(9,30,1,-50,-60).num(19,47,2,0,-34).num(29,22,3,0,40).num(35,44,4,-46,-40).num(50,45.6,5,0,-64)
def leg(n,t): return f'<p class="f1" style="font-size:28px;line-height:1.35;"><b class="pk">{n}</b> {t}</p>'
slide("storyline","dark",f'''{rail(0)}<h2>Understanding Market Storyline.</h2>{c.html("Sample chart with five numbered moves: rise, A level forms, pullback, break above the level, return to the level")}
<div class="row" style="gap:32px;">{leg(1,"Harga naik")}{leg(2,"A level terbentuk")}{leg(3,"Harga turun")}{leg(4,"Break level")}{leg(5,"Kembali ke level")}</div>''',
'''- Baca chart macam cerita, dari 1 hingga 5. Apa jadi dulu, apa jadi lepas itu.
- Terangkan macam mana timeframe yang berbeza membentuk storyline dalam Malaysian SNR.
**[CONFIRM: TECHNICAL]** Timeframe yang Fira guna untuk storyline belum dinyatakan dalam outline.
'''+APP)

# 37
h1=series([(0,40),(6,52),(7,50),(13,32),(14,34),(21,58),(22,55),(28,44),(29,46),(36,64),(37,61),(44,50),(47,54)],12)
c=Chart(h1,1100,600,pad=(50,190,50,30)); 
for i,p in ((13,32),(21,58),(28,44),(36,64)): c.level(p,i,w=4).ring(i,p,24)
for p,t in ((32,"V"),(58,"A"),(44,"V"),(64,"A")): c.lab(1050,c.y(p)-40,t,"clp")
c.lab(24,24,"H1","tag")
slide("step2-location","dark",f'''{rail(1)}<h2>Dekat Mana I Patut Beri Perhatian?</h2><div class="row" style="gap:56px;">{c.html("Sample H1 chart with two A levels and two V levels marked")}<div class="f1 col" style="gap:0;justify-content:space-between;"><div class="line"><h3>Buka H1</h3><p class="sub">Mula dari timeframe untuk key level.</p></div><div class="line"><h3>Cari formation</h3><p class="sub">A, V atau Gap yang jelas.</p></div><div class="line"><h3>Tanda level</h3><p class="sub">Satu garisan, dengan satu sebab.</p></div></div></div>''',
'''**Step 02 · Identify Your Key Levels.**
- Demonstrate cara Fira kenal pasti dan tanda H1 levels yang relevan, ikut rules yang diluluskan.
- Setiap level yang ditanda mesti ada sebab.
'''+APP)

# 38
def crit(n,t,s): return f'<div class="line row" style="gap:36px;"><p class="n" style="font-size:64px;width:60px;color:#C90051;">{n}</p><div class="col f1" style="gap:8px;"><h3>{t}</h3><p class="sub">{s}</p></div></div>'
c1=Chart(h1,620,236,pad=(24,20,24,20),body=.6)
for p in (32,38,41,44,47,50,53,58,61,64): c1.level(p,0,w=3,op=.8)
c2=Chart(h1,620,236,pad=(24,20,24,20),body=.6); c2.level(44,28,w=5).level(64,36,w=5)
slide("step3-qualification","light",f'''<p class="eye">STEP 03: QUALIFICATION</p><h2>Bukan Semua Level Kita Nak Guna.</h2><div class="row f1" style="gap:80px;"><div class="col" style="width:620px;gap:12px;"><p class="ask">Sebelum tapis</p>{c1.html("Sample chart with ten levels")}<p class="ask" style="padding-top:12px;">Selepas tapis</p>{c2.html("The same chart with only two levels left")}</div>
<div class="f1" style="display:flex;flex-direction:column;justify-content:space-between;">{crit(1,"Formation jelas?","A, V atau Gap, bukan agak-agak.")}{crit(2,"Masih fresh?","Semak sama ada harga sudah kembali ke level.")}{crit(3,"Selari dengan context?","Kena dengan direction dari Step 01.")}</div></div>''',
'''**Step 03 · Qualify Your Levels.**
- Terangkan kriteria yang mesti dipenuhi sebelum satu level dianggap relevan.
**[CONFIRM: TECHNICAL]** Tiga kriteria ini disusun daripada topik dalam outline (formation, freshness, context). Fira perlu sahkan senarai penuh.
'''+APP)

# 39
a=Chart(f,W2,480,pad=(70,30,40,20),lo=8,hi=52); a.level(46,12,w=5)
vv=series([(0,20),(6,40),(9,28),(14,44),(18,24),(23,41),(27,27),(30,33)],14,noise=2.5)
b=Chart(vv,W2,480,pad=(70,30,40,20),lo=8,hi=52); b.level(34,0,w=5)
slide("valid-invalid","dark",f'''<h2>Valid or Invalid?</h2>
<div class="row" style="gap:40px;"><div class="col" style="width:{W2}px;">{a.html("Sample chart A: one level drawn from a clear turn that price has not revisited")}<h3>Chart A</h3><p class="fragment pk" style="font-weight:700;">Valid level</p></div>
<div class="col" style="width:{W2}px;">{b.html("Sample chart B: one level drawn through the middle of a range, crossed many times")}<h3>Chart B</h3><p class="fragment pk" style="font-weight:700;">Invalid level</p></div></div>
<p class="ask">Rule mana yang buat bezanya?</p>''',
'''**Visual exercise.**
- Biar mereka vote di chat dulu. Klik sekali untuk jawapan A, sekali lagi untuk jawapan B.
- Minta participants terangkan rule mana yang membezakan keduanya.
- Dalam ilustrasi ini: A ada formation jelas dan belum disentuh. B tak datang dari formation, dan harga sudah melaluinya berkali-kali.
**[PRODUCTION]** Ganti dengan approved example dan counterexample.''')

# 40
c=Chart(MAIN[:51],1000,560,pad=(50,230,50,20)); c.level(44,19,w=5).ring(50,45.6,40).at(50,45.6,"Harga dah<br>sampai level.",36,-160,"cl").at(50,45.6,"Sekarang,<br>tunggu.",36,46,"clp")
slide("step4-confirmation","dark",f'''{rail(3)}<h2>Apa Yang I Perlu Tunggu?</h2><div class="row" style="gap:64px;">{c.html("Sample chart: price has returned to the level and confirmation has not appeared yet")}<div class="f1 col" style="gap:0;justify-content:space-between;"><div class="line"><h3>Dah lengkap?</h3><p class="sub">Evaluate setup.</p></div><div class="line"><h3>Belum lengkap?</h3><p class="sub">Tunggu.</p></div><div class="line"><h3>Dah batal?</h3><p class="sub">Skip. Cari level lain.</p></div></div></div>''',
'''**Step 04 · Wait For Confirmation.**
- Terangkan kriteria confirmation yang diperlukan, dan kenapa sabar ialah sebahagian daripada methodology.
**[CONFIRM: TECHNICAL]** Outline belum menyatakan kriteria confirmation yang tepat. Fira perlu tambah.
'''+APP)

# 41
H2=430
bo=series([(0,14),(9,38),(10,35),(16,24),(17,26),(24,48),(25,46),(29,39),(30,42)],15); nb=series([(0,14),(9,38),(10,35),(16,24),(17,26),(23,36.5),(24,34),(30,24)],15)
o,hh,ll,cc=nb[23]; nb[23]=(o,44,ll,cc)
a=Chart(bo,W2,H2,pad=(50,40,40,20),lo=8,hi=53); a.level(38,9,w=5).num(22,44,1,-54,-16).num(29,37,2,0,52)
a.at(22,46,"Breakout",-200,-40,"clp").at(29,33,"Pullback",-150,18,"clp")
b=Chart(nb,W2,H2,pad=(50,40,40,20),lo=8,hi=53); b.level(38,9,w=5).ring(23,41,36).at(23,45,"Wick sahaja,<br>tak close atas level",-300,-46,"clp")
slide("breakout-pullback","dark",f'''{rail(3)}<h2>Understanding Breakout &amp; Pullback.</h2>
<div class="row" style="gap:40px;"><div class="col" style="width:{W2}px;gap:12px;">{a.html("Sample chart: price closes above the level, then pulls back to it")}<h3 class="pk">Ada confirmation</h3><p>Candle close melepasi level, kemudian harga pullback.</p></div>
<div class="col" style="width:{W2}px;gap:12px;">{b.html("Sample chart: only a wick passes the level, the candle closes back below it and price falls")}<h3>Tiada confirmation</h3><p>Belum breakout. Belum ada sebab untuk entry.</p></div></div>''',
'''- Demonstrate rules breakout dan pullback Fira, termasuk contoh di mana confirmation TIADA.
**[CONFIRM: TECHNICAL]** "Candle close melepasi level" ialah draft. Fira perlu sahkan rule yang tepat: timeframe, jenis close, dan had pullback.
'''+APP)

# 42
def qq(t): return f'<p class="line" style="font-size:40px;font-weight:600;line-height:1.3;height:104px;">{t}</p>'
slide("step5-execution","dark",f'''{rail(4)}<h2>Execution, Risk &amp; Invalidation.</h2>
<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:20px 64px;">{qq("Adakah semua conditions dah lengkap?")}{qq("Apa yang akan invalidate setup ini?")}{qq("Adakah risk dah ditentukan?")}{qq("Perlu evaluate, tunggu atau skip?")}</div><div style="flex:1;"></div>
<p class="giant fragment" style="font-size:132px;letter-spacing:-4px;">No confirmation.<br><span class="pk">No forced entry.</span></p>''',
'''**Step 05 · Execution, Risk & Invalidation.**
- Empat soalan sebelum menilai entry. Kalau satu pun tak boleh dijawab, tunggu.
- Klik untuk punchline. Minta audience sebut sama-sama.''')

# 43
def ck(t): return f'<div class="line row" style="gap:36px;align-items:center;padding-top:22px;"><div style="width:52px;height:52px;border:5px solid #FF0067;box-sizing:border-box;"></div><p class="f1" style="font-size:42px;font-weight:600;line-height:1.25;">{t}</p></div>'
slide("checklist","light",f'''<h2>Your Malaysian SNR Checklist.</h2><div style="flex:1;display:flex;flex-direction:column;justify-content:space-between;">{ck("I understand the market context.")}{ck("I have identified a relevant key level.")}{ck("The level meets the qualification rules.")}{ck("The required confirmation is present.")}{ck("I understand invalidation and risk.")}</div>
<p style="background:#0C0B0E;color:#F7F4F5;padding:28px 40px;font-size:38px;font-weight:700;">If the conditions are incomplete, waiting is a valid decision.</p>''',
'''**The takeaway.** Suruh mereka screenshot slide ini.
- Lima kotak ini sama dengan lima langkah blueprint.
- Checklist yang sama ada dalam toolkit.''')

# 44
slide("break","pink",'''<h2 class="big">TAKE A BREAK.</h2><p class="giant" style="font-size:480px;letter-spacing:-22px;line-height:1;white-space:nowrap;color:#FFFFFF;">10 <span style="color:#0C0B0E;">MIN</span></p><div style="flex:1;"></div><p class="ask">Next: Let’s put everything into practice.</p>''',
'''**Chapter 7 · Break · 10 min**
- Moderator share practice worksheet di chat.
- Moderator sediakan audience untuk live chart exercises. Sebut masa untuk balik.''')

# 45
def dw(t,s,m,st=""): return f'<div class="f1" style="background:#1B1A1F;padding:48px;height:480px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;{st}"><p class="giant" style="font-size:96px;letter-spacing:-4px;">{t}</p><div class="col" style="gap:8px;"><h3 style="font-size:44px;">{s}</h3><p>{m}</p></div></div>'
slide("i-we-you","dark",f'''<h2 class="big">Enough Theory.<br>Let’s Open The Charts.</h2><div style="flex:1;"></div><div class="row" style="gap:24px;">{dw("I DO","Watch me","10 minit")}{dw("WE DO","Do it together","15 minit")}{dw("YOU DO","Your turn","15 minit","background:#FF0067;color:#0C0B0E;")}</div>''',
'''**Chapter 8 · Practical Implementation · 40 min (slides 45–51)**
- Audience mesti RASA methodology ini, bukan sekadar dengar.
- Pastikan semua ada worksheet.''')

# 46
c1d=series([(0,70),(6,58),(9,63),(16,42),(18,40),(19,43),(25,52),(27,54),(28,51),(36,33),(40,28),(41,30),(47,38),(48,39)],21)
def vsteps(on=True): return "".join(f'<p style="font-size:32px;font-weight:600;padding:22px 0 0;border-top:3px solid #34323A;"><span class="pk">{i+1}</span>&#160;&#160;{t}</p>' for i,t in enumerate(["Direction","Location","Qualification","Confirmation","Execution"]))
c=Chart(c1d,1240,690,pad=(50,60,50,30)); c.lab(24,640,"Sample chart, bukan data sebenar","clg")
slide("case-01","dark",f'''<div class="row" style="align-items:baseline;"><h2 class="f1">Case Study 01: Watch Me.</h2><p class="eye">I DO · 10 MINIT</p></div><div class="row f1" style="gap:56px;">{c.html("Sample downtrend chart for the first demonstration")}<div class="f1" style="display:flex;flex-direction:column;justify-content:space-between;">{vsteps()}</div></div>''',
'''**I do · 10 min.**
- Fira buka historical chart dan tunjuk kelima-lima langkah.
- Terangkan SETIAP keputusan sebelum tunjuk apa yang jadi seterusnya.
**[PRODUCTION]** Sediakan tiga contoh: qualifying, losing dan no-trade.''')

# 47
c2d=series([(0,40),(6,52),(7,50),(13,37),(14,39),(20,58),(21,55),(27,46),(28,48),(35,66),(36,63),(42,58),(43,59)],33)
c=Chart(c2d,1060,690,pad=(50,60,50,30)); c.lab(24,640,"Sample chart, bukan data sebenar","clg")
def qv(n,t): return f'<p class="ask" style="padding:22px 0 0;border-top:3px solid #34323A;font-size:34px;"><span class="pk">{n}</span>&#160;&#160;{t}</p>'
slide("case-02","dark",f'''<div class="row" style="align-items:baseline;"><h2 class="f1">Case Study 02: Let’s Do It Together.</h2><p class="eye">WE DO · 15 MINIT</p></div><div class="row f1" style="gap:56px;">{c.html("Sample uptrend chart for the group exercise")}<div class="f1" style="display:flex;flex-direction:column;justify-content:space-between;">{qv(1,"Apa market context?")}{qv(2,"Dekat mana key level?")}{qv(3,"Adakah level ini valid?")}{qv(4,"Apa confirmation yang kita tunggu?")}</div></div>''',
'''**We do · 15 min (bersama slide 48).**
- Tanya satu soalan, tunggu jawapan di chat, baru pergi ke soalan seterusnya.
**[PRODUCTION]** Guna historical chart yang berbeza daripada Case Study 01.''')

# 48
def vt(t,s,st): return f'<div class="f1" style="height:520px;box-sizing:border-box;padding:56px 48px;display:flex;flex-direction:column;justify-content:space-between;{st}"><p class="giant" style="font-size:80px;letter-spacing:-3px;">{t}</p><p style="font-size:36px;line-height:1.35;">{s}</p></div>'
slide("vote","dark",f'''<h2>Evaluate, Wait or Skip?</h2><p class="sub" style="font-size:36px;">Pilih satu. Terangkan sebab you di chat.</p><div style="flex:1;"></div><div class="row" style="gap:0;">{vt("EVALUATE","Semua conditions lengkap.","background:#FF0067;color:#0C0B0E;")}{vt("WAIT","Ada yang belum lengkap.","background:#F7F4F5;color:#0C0B0E;")}{vt("SKIP","Setup tak memenuhi rules.","background:#34323A;")}</div>''',
'''- Audience vote dan terangkan reasoning SEBELUM Fira reveal analisisnya.
- Cari orang yang pilih jawapan berbeza. Tanya kenapa.
- Jumlah masa guided practice: 15 minit.''')

# 49
c3d=series([(0,62),(5,50),(8,55),(15,34),(16,36),(22,46),(23,44),(30,26),(31,28),(38,34)],44)
c=Chart(c3d,1060,690,pad=(50,30,50,30),slots=54); xx=c.x(39)-6
c.over.append(f'<rect x="{xx:.0f}" y="0" width="{1060-xx:.0f}" height="690" fill="#34323A"/>')
c.lab(xx+70,255,"?","clp"); c.labels[-1]=c.labels[-1].replace('white-space','font-size:180px;line-height:1;white-space')
c.lab(24,640,"Sample chart, bukan data sebenar","clg")
slide("case-03","dark",f'''<div class="row" style="align-items:baseline;"><h2 class="f1">Case Study 03: Now It’s Your Turn.</h2><p class="eye">YOU DO</p></div><div class="row f1" style="gap:56px;">{c.html("Sample chart with the future price movement hidden behind a question mark")}<div class="f1" style="display:flex;flex-direction:column;justify-content:space-between;">{vsteps()}</div></div>''',
'''**You do.** Kerja sendiri, isi five-step worksheet. Tiada perbincangan dulu.
- Pergerakan harga seterusnya disembunyikan. Jangan bagi hint.
- Independent practice dan review (slides 49–51): 15 minit.
**[PRODUCTION]** Guna chart yang mereka belum pernah tengok, dan potong sebelum keputusan.''')

# 50
rv=[("Direction","Clear market reasoning"),("Location","Relevant candidate level"),("Qualification","Correct use of rules"),("Confirmation","Recognition of required conditions"),("Execution","Risk and invalidation awareness")]
slide("review","light",'''<h2>Let’s Review Your Analysis.</h2><div style="flex:1;"></div><table style="font-size:38px;"><tr><th style="width:38%;">Assessment</th><th>What we look for</th></tr>'''+"".join(f'<tr><td style="font-weight:700;padding:18px 20px;">{a}</td><td style="padding:18px 20px;">{b}</td></tr>' for a,b in rv)+'''</table><div style="flex:1;"></div><p class="punch">Kita nilai reasoning you, bukan sama ada you teka market dengan betul.</p>''',
'''- Pilih dua atau tiga jawapan participants untuk dibincangkan.
- Review reasoning, bukan sama ada ramalan mereka betul.''')

# 51
a=Chart(MAIN,W2,H2,pad=(50,40,50,20)); b=Chart(MAIN,W2,H2,pad=(50,40,50,20))
b.level(44,19,w=5).path([(0,12),(6,26),(10,19),(19,44),(29,25),(42,60),(50,45.6)],w=3,dash="10 8").num(9,30,1,-46,-46).num(19,44,2,0,-44).num(24,44,3,20,36).num(38,52,4,-50,-20).num(50,45.6,5,0,62)
slide("before-after","dark",f'''<h2>Remember The Chart I Showed You Earlier?</h2>
<div class="row" style="gap:40px;"><div class="col" style="width:{W2}px;"><p class="ask">BEFORE</p>{a.html(MAIN_ARIA+", with no annotations")}</div><div class="col" style="width:{W2}px;"><p class="ask pk">AFTER</p>{b.html(MAIN_ARIA+", with the five blueprint steps marked")}</div></div>
<p style="font-size:26px;" class="sub">1 Direction: menaik · 2 Location: A level · 3 Qualification: semak · 4 Confirmation: breakout · 5 Execution: evaluate</p>
<p style="font-size:44px;font-weight:700;line-height:1.25;">You Dah Ada Satu Process Untuk Faham Apa Yang You Tengok.</p>''',
'''**WOW moment 02.** Ini chart yang SAMA dari slide 2.
- Minta mereka keluarkan jawapan awal tadi dan bandingkan dengan jawapan sekarang.
- Raikan perubahan pada cara mereka berfikir.
**[PRODUCTION]** Kalau chart di slide 2 diganti, ganti kedua-dua chart di sini juga.''')
