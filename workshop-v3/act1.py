from lib import *
MAIN=series([(0,12),(6,26),(10,19),(19,44),(20,41),(27,27),(29,25),(30,28),(38,52),(42,60),(43,57),(49,47),(50,45.6)],seed=7)
MAIN_ARIA="Sample candlestick chart: price rises to a peak, pulls back, breaks above that peak and returns towards it"
SHARD=lambda x,y,w,col=PK,op=1:(f'<svg data-alt="decorative" width="{w}" height="{w*402//580}" viewBox="0 0 580 402" style="position:absolute;left:{x}px;top:{y}px;width:{w}px;height:{w*402//580}px;opacity:{op};"><polygon fill="{col}" points="0,168 261,168 334,240 481,0 580,0 580,402 482,402 482,166 344,363 241,253 0,253"/></svg>')

# 1
slide("cover","dark",f'''{SHARD(1010,449,910)}
{photo(700,960,"FOTO: Fira, hero portrait<br>(cut-out PNG paling cantik)",cls="cut",style="position:absolute;left:1092px;top:120px;")}
<img src="{LOGO}" alt="Fira Mastermind logo" style="position:absolute;left:128px;top:104px;width:430px;height:100px;object-fit:contain;">
<h1 style="position:absolute;left:128px;top:382px;width:940px;font-size:126px;">MALAYSIAN<br>SNR<br>WORKSHOP</h1>
<p style="position:absolute;left:128px;top:838px;width:900px;font-size:40px;font-weight:600;line-height:1.35;">Master Your Mindset.<br>Master Your Method.</p>''',
'''**Chapter 1 · Opening & Big Promise · 5 min (slides 1–4)**
- Biar slide ini on screen masa participants masuk.
- Welcome, kenalkan diri secara ringkas. Founder story datang kemudian (slide 5).
**[PRODUCTION]** Masukkan hero photograph Fira dalam frame di sebelah kanan.''',foot=False)

# 2
c=Chart(MAIN,1664,470,pad=(36,150,36,36))
slide("chart-kosong","dark",f'''<h2>Kalau I Bagi You Chart Kosong Sekarang,<br><span class="pk">You Tahu Nak Buat Apa?</span></h2>
{c.lab(1270,424,"Sample chart, bukan data sebenar","clg").html(MAIN_ARIA+", with no annotations")}
<div class="row"><p class="f1 ask"><span class="pk">1.</span> Market tengah pergi mana?</p><p class="f1 ask"><span class="pk">2.</span> Mana key level?</p><p class="f1 ask"><span class="pk">3.</span> Apa yang you tunggu?</p></div>''',
'''**Pattern interrupt.**
- Minta participants jawab tiga soalan ini di chat atau atas kertas.
- **Jangan reveal jawapan lagi.** Suruh mereka simpan jawapan. Kita akan balik ke chart yang sama di slide 51.
**[PRODUCTION]** Chart ini illustrative. Ganti dengan historical chart yang Fira approve, dan guna chart yang SAMA di slide 51.''')

# 3
slide("masih-struggle","light",'''<div class="row" style="gap:96px;"><div style="width:760px;"><h2 style="font-size:88px;">Dah Lama Trading. Tapi Kenapa Masih Struggle?</h2></div>
<div class="f1 col" style="gap:0;"><p class="line ask" style="padding-bottom:36px;">Dah belajar macam-macam strategy.</p><p class="line ask" style="padding-bottom:36px;">Dah join macam-macam group.</p><p class="line ask" style="padding-bottom:36px;">Dah tengok beratus-ratus video.</p></div></div>
<div style="flex:1;"></div>
<p style="background:#0C0B0E;color:#F7F4F5;padding:48px 56px;font-size:52px;font-weight:700;line-height:1.25;">Tapi bila buka chart sendiri, masih tak tahu nak buat apa.</p>''',
'''**Identify the problem.**
- Baca satu-satu, perlahan. Biar mereka angguk.
- Tanya: "Siapa yang rasa macam ni sekarang?" Minta mereka react di chat.''')

# 4
slide("big-promise","dark",'''<h2 class="big" style="width:1560px;">Selepas Hari Ini, You Akan Tengok Chart Dengan Cara Yang <span class="pk">Berbeza.</span></h2>
<div style="flex:1;"></div>
<div class="row" style="gap:56px;"><div class="f1 col line"><p class="n">01</p><h3>Faham context market.</h3></div><div class="f1 col line"><p class="n">02</p><h3>Kenal pasti key levels.</h3></div><div class="f1 col line"><p class="n">03</p><h3>Tahu bila nak react dan bila tak perlu react.</h3></div></div>''',
'''**The big promise.**
- Tiga benda yang mereka akan belajar hari ini. Janji ini tentang cara membaca chart, bukan tentang profit.
- Transition: "Tapi sebelum chart, I nak you kenal I dulu."''')

# 5
slide("dari-bawah","light",f'''{photo(740,1080,"FOTO: Fira, zaman awal<br>(gambar asli sebelum trading)",style="position:absolute;left:0;top:0;")}
<div style="margin-left:708px;" class="col"><h2>I Pun Pernah Bermula Dari Bawah.</h2></div>
<div style="flex:1;"></div>
<div style="margin-left:708px;" class="col"><div class="line row"><p class="ask" style="width:360px;font-size:40px;">Sebelum trading</p><p class="f1" style="font-size:40px;">Cabin crew dan kerja freelance.</p></div>
<div class="line row"><p class="ask" style="width:360px;font-size:40px;">Sewa bilik</p><p class="f1" style="font-size:40px;"><b>RM450</b> sebulan.</p></div>
<div class="line row"><p class="ask" style="width:360px;font-size:40px;">Modal pertama</p><p class="f1" style="font-size:40px;"><b>$50</b></p></div></div>''',
'''**Chapter 2 · Fira’s Founder Story · 10 min (slides 5–9)**
- Kehidupan sebelum trading, latar belakang, keadaan masa itu, dan kenapa you mula.
- Audience perlu percaya pada orangnya dulu sebelum percaya pada methodology.
**[CONFIRM]** Cabin crew/freelance, RM450 dan $50 diambil dari deck Masterclass yang lama. Fira perlu sahkan.
**[PRODUCTION]** Masukkan gambar asli zaman awal.''',cls="nofootl")

# 6
slide("nobody-saw","dark",f'''<h2 class="big">The Struggles<br>Nobody Saw.</h2>
<div style="flex:1;"></div>
<div class="row" style="gap:32px;"><div class="col" style="width:533px;">{photo(533,340,"FOTO: hari-hari keliru")}<h3>Keliru</h3><p class="sub">Belajar sendiri, tak tahu mana satu nak ikut.</p></div>
<div class="col" style="width:533px;">{photo(533,340,"FOTO: rekod akaun lama")}<h3>Rugi</h3><p class="sub">Kesilapan demi kesilapan.</p></div>
<div class="col" style="width:533px;">{photo(533,340,"FOTO: momen peribadi")}<h3>Penat emosi</h3><p class="sub">Tak ramai yang tahu apa yang jadi.</p></div></div>''',
'''- Cerita perjalanan awal: confusion, financial setbacks, emotional challenges, dan apa yang you belajar.
- Satu cerita yang betul lebih kuat daripada sepuluh ayat motivasi.
**[CONFIRM]** Tiga caption di slide ialah draft. Tukar ikut cerita sebenar Fira.
**[PRODUCTION]** Guna gambar peribadi atau rekod sebenar sahaja.''')

# 7
slide("turning-point","dark",'''<h2>The Mistake That Changed Everything.</h2>
<div style="flex:1;"></div>
<p class="giant pk" style="font-size:272px;">RM20,000+</p>
<p class="ask">Rugi dalam satu NFP trade.</p>
<div style="flex:1;"></div>
<div class="row" style="gap:56px;"><p class="f1 line">Cara I tengok <b>trading</b> berubah.</p><p class="f1 line">Cara I urus <b>risk</b> berubah.</p><p class="f1 line">Cara I jaga <b>disiplin</b> berubah.</p></div>''',
'''**Turning point.** Ceritakan SATU kejadian sahaja. Ambil masa.
- Apa yang you rasa masa itu? Apa keputusan yang salah?
- Apa yang berubah selepas itu: trading, risk, discipline.
**[CONFIRM]** "RM20,000+ NFP loss" diambil dari deck Masterclass yang lama. Sahkan jumlah dan butirannya.''')

# 8
slide("jumpa-msnr","light",f'''<h2>How I Discovered Malaysian SNR.</h2>
<div class="row f1" style="gap:64px;">{photo(620,640,"FOTO: Fira belajar / chart lama")}
<div class="f1 col" style="gap:0;justify-content:space-between;"><div class="line row"><h3 style="width:300px;">Jumpa</h3><p class="f1">[Fira: macam mana I mula jumpa methodology ini]</p></div>
<div class="line row"><h3 style="width:300px;">Belajar</h3><p class="f1">[Fira: apa yang paling membuka mata]</p></div>
<div class="line row"><h3 style="width:300px;">Berubah</h3><p class="f1">[Fira: cara I analisa market sekarang]</p></div></div></div>''',
'''- Macam mana Fira jumpa methodology ini, apa yang dipelajari, dan macam mana cara analisa market berubah.
**[CONFIRM]** Tiga ruang dalam kurungan perlu diisi oleh Fira. Ayat pendek sahaja.''')

# 9
slide("kenapa-share","pink",'''<h2>Kenapa I Nak Share Semua Ini Dengan You.</h2>
<div style="flex:1;"></div>
<p class="giant" style="font-size:132px;letter-spacing:-4px;line-height:1.02;">I nak you faham market. <span style="color:#FFFFFF;">Bukan sekadar follow signal.</span></p>
<div style="flex:1;"></div>
<div class="row" style="gap:56px;"><p class="f1 line">[__] tahun mengajar</p><p class="f1 line">[__] student</p><p class="f1 line">[Pencapaian yang boleh disahkan]</p></div>''',
'''- Pengalaman sebagai educator, verified achievements, pengalaman student, dan misi peribadi.
- Sebut ayat besar itu dengan perlahan.
**[CONFIRM]** Isi tiga ruang kosong dengan fakta yang boleh dibuktikan, atau padam barisan itu.''')

# 10
slide("life-goal","dark mid",'''<p class="giant" style="font-size:128px;letter-spacing:-4px;color:#85818A;">YOU ADA INCOME GOAL.</p>
<p class="giant" style="font-size:216px;letter-spacing:-8px;">TAPI YOU ADA <span class="pk">LIFE GOAL</span> TAK?</p>''',
'''**Chapter 3 · Life Direction, Mindset & Belief Systems · 20 min (slides 10–19)**
- Ini versi ringkas Life Reset. Objektif: beri mereka sebab peribadi untuk bina skill.
- Tanya: dah define ke kehidupan yang you betul-betul nak, bukan sekadar angka income?''')

# 11
def pc(t,l): return f'<div class="col" style="width:392px;">{photo(392,500,l)}<h3>{t}</h3></div>'
slide("kenapa-trading","light",f'''<h2>Kenapa Sebenarnya You Nak Trading?</h2><div style="flex:1;"></div>
<div class="row" style="gap:32px;">{pc("Family","FOTO: keluarga bersama")}{pc("Freedom","FOTO: masa sendiri")}{pc("Independence","FOTO: kerja dari rumah")}{pc("Financial Security","FOTO: urus duit keluarga")}</div>''',
'''- Fira kongsi WHY sendiri dan harapan untuk keluarga dulu. Lepas itu baru tanya audience.
- Minta mereka tulis SATU sebab dan simpan. Kita akan panggil balik di slide 56.
**[PRODUCTION]** Gambar sekarang ialah gambar rujukan dari outline, sebagai draft. Beli lesen atau ganti sebelum digunakan. Gambar sebenar Fira lebih kuat.''')

# 12
def q(t): return f'<div class="line" style="height:190px;"><p style="font-size:44px;font-weight:600;line-height:1.25;">{t}</p></div>'
slide("reality-check","dark",f'''<h2 class="big">Where Did Your <span class="pk">2026</span> Go?</h2><div style="flex:1;"></div>
<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:24px 64px;">{q("Apa yang you janji dengan diri sendiri?")}{q("Berapa banyak yang you betul-betul buat?")}{q("Apa alasan yang you selalu ulang?")}{q("Apa yang perlu berubah?")}</div>
<p style="background:#FF0067;color:#0C0B0E;padding:16px 32px;font-weight:700;font-size:32px;align-self:flex-start;">60 saat. Tulis jawapan you.</p>''',
'''**Aktiviti: 60 saat, written reflection.**
- Pasang timer. Diam. Jangan isi kesunyian.
- Tak perlu share dengan sesiapa. Jawapan ini untuk diri sendiri.''')

# 13
slide("lima-tahun","dark mid",'''<p style="font-family:'Montserrat',Arial,sans-serif;font-size:80px;font-weight:800;line-height:1.15;letter-spacing:-1.5px;width:1500px;">Kalau You Repeat Kehidupan You Sekarang Untuk 5 Tahun Lagi...</p>
<p class="giant pk fragment" style="font-size:250px;letter-spacing:-9px;">You Okay Tak?</p>''',
'''**Power question.**
- Baca ayat pertama. **Pause.** Klik untuk munculkan "You Okay Tak?"
- Berhenti 5 hingga 10 saat. Biar audience fikir.''')

# 14
slide("ideal-tuesday","light",f'''{photo(800,1080,"FOTO: satu pagi yang biasa<br>di rumah",style="position:absolute;left:1120px;top:0;")}
<h2 style="width:900px;">What Does Your Ideal Tuesday Look Like?</h2>
<p class="sub" style="width:860px;">Bayangkan satu hari biasa, Disember 2027.</p><div style="flex:1;"></div>
<div class="col" style="width:880px;gap:0;"><p class="line" style="padding-top:20px;padding-bottom:20px;">You bangun pukul berapa?</p><p class="line" style="padding-top:20px;padding-bottom:20px;">You masih bekerja dekat tempat yang sama?</p><p class="line" style="padding-top:20px;padding-bottom:20px;">You ada masa untuk family?</p><p class="line" style="padding-top:20px;padding-bottom:20px;">You masih risau bila buka banking app?</p></div>
<p class="punch" style="width:900px;">Sometimes, you just want a better ordinary day.</p>''',
'''- Minta mereka pejam mata. Bacakan soalan satu demi satu.
- Poinnya bukan kereta mewah. Kadang-kadang kita cuma nak hari biasa yang lebih baik.
**[PRODUCTION]** Gambar sekarang ialah gambar rujukan dari outline, sebagai draft. Beli lesen atau ganti sebelum digunakan.''',cls="fw")

# 15
slide("harga-kehidupan","light",'''<h2 style="width:1500px;">Berapa Sebenarnya Harga Kehidupan Yang You Nak?</h2>
<div class="row f1" style="gap:80px;align-items:center;"><div style="width:860px;"><table style="font-size:34px;"><tr><th>2027 Goals</th><th style="text-align:right;">Amount</th></tr><tr><td>Bawa parents bercuti</td><td style="text-align:right;">RM6,000</td></tr><tr><td>Emergency fund</td><td style="text-align:right;">RM6,000</td></tr><tr><td>Settle hutang</td><td style="text-align:right;">RM4,800</td></tr><tr><td>Self-development</td><td style="text-align:right;">RM1,200</td></tr><tr style="font-weight:800;"><td>Total</td><td style="text-align:right;">RM18,000</td></tr></table></div>
<div class="f1 col" style="background:#0C0B0E;color:#F7F4F5;padding:56px;gap:16px;"><p>RM18,000 ÷ 12 bulan</p><p class="giant pk" style="font-size:136px;letter-spacing:-5px;">RM1,500</p><p class="ask">setiap bulan</p><p style="color:#A8A4AC;font-size:28px;">Goal kewangan peribadi. Bukan target profit trading.</p></div></div>''',
'''**Interactive exercise.** Minta mereka tulis goal dan angka sendiri.
- Contoh: RM18,000 ÷ 12 = RM1,500 sebulan.
- Terangkan macam mana gaji, simpanan dan sumber lain boleh menyumbang.
- **Tegaskan: ini personal financial goal, bukan compulsory trading profit target.**''')

# 16
def bx(t,s,st=""): return f'<div class="col" style="flex:1;background:#1B1A1F;padding:44px 40px;gap:14px;{st}"><h3>{t}</h3><p class="sub" style="font-size:28px;">{s}</p></div>'
slide("skill-not-shortcut","dark",f'''<h2 class="big">Trading Is A Skill.<br><span class="pk">Not A Shortcut.</span></h2><div style="flex:1;"></div>
<div class="row" style="gap:20px;align-items:stretch;">{bx("Life goals","Kehidupan yang you nak")}<x-shape kind="arrow-right" style="width:44px;height:28px;background:#FF0067;align-self:center;flex-shrink:0;"></x-shape>{bx("Financial plan","Berapa, dan bila")}<x-shape kind="arrow-right" style="width:44px;height:28px;background:#FF0067;align-self:center;flex-shrink:0;"></x-shape>{bx("Skills & income sources","Career · Business · Trading · Other skills","flex:1.3;")}</div>
<p class="sub">Trading tidak menjamin income, dan bukan jalan keluar daripada tanggungjawab kewangan.</p>''',
'''- Life goals tentukan financial plan. Financial plan tentukan skill dan sumber income yang perlu dibina.
- Trading hanya SATU daripada sumber itu, bersama career, business dan skill lain.
- Trading does not guarantee income and should not be used as an escape from financial responsibilities.''')

# 17
rows=[("I mesti profit setiap hari.","I mesti ikut rules."),("Lagi banyak trade, lagi bagus.","Quality over quantity."),("Loss bermaksud strategy salah.","Review process dan risk."),("I perlukan signal.","I perlu faham reasoning."),("I kena cepat berjaya.","I kena bina skill secara konsisten.")]
slide("belief-reset","light",'''<h2>The Beliefs That Are Holding You Back.</h2><div style="flex:1;"></div>
<table style="font-size:38px;"><tr><th style="width:50%;">Old belief</th><th>New belief</th></tr>'''+"".join(f'<tr><td style="color:#6B6770;padding:24px 20px;">{a}</td><td style="font-weight:700;padding:24px 20px;">{b}</td></tr>' for a,b in rows)+'''</table><div style="flex:1;"></div>''',
'''**Belief system reset.**
- Baca old belief, tanya: "Siapa pernah fikir macam ni?" Kemudian baca new belief.
- Minta mereka pilih SATU yang paling kena dengan diri sendiri.''')

# 18
def idn(t,s): return f'<div class="line row" style="align-items:baseline;gap:40px;"><p style="font-family:\'Montserrat\',Arial,sans-serif;font-weight:900;font-size:84px;line-height:1.05;letter-spacing:-2px;width:860px;">{t}</p><p class="f1" style="font-size:34px;">{s}</p></div>'
slide("identity","dark",f'''<h2>Who Do You Need To Become?</h2><div style="flex:1;"></div>{idn("Disciplined","Ikut rules walaupun tak ada orang tengok.")}{idn("Patient","Boleh tunggu tanpa paksa entry.")}{idn("Accountable","Review kesilapan sendiri.")}{idn("Independent","Faham keputusan sendiri.")}''',
'''**Identity.**
- Minta participants kenal pasti SATU behaviour yang mereka perlu ubah. Tulis di chat.''')

# 19
slide("mindset-tak-cukup","dark",'''<h2 class="big">Mindset Sahaja<br>Tak Cukup.</h2><div style="flex:1;"></div>
<div class="row" style="gap:24px;"><div class="f1 col" style="background:#1B1A1F;padding:48px;"><p class="n">1</p><h3 style="font-size:52px;">MINDSET</h3><p>How you think</p></div><div class="f1 col" style="background:#FF0067;color:#0C0B0E;padding:48px;"><p class="n" style="color:#0C0B0E;">2</p><h3 style="font-size:52px;">SKILL</h3><p>What you do</p></div><div class="f1 col" style="background:#1B1A1F;padding:48px;"><p class="n">3</p><h3 style="font-size:52px;">ENVIRONMENT</h3><p>How you grow</p></div></div>''',
'''**Transition.** Kita dah sentuh mindset. Sekarang masuk ke skill.
- Tiga bahagian ini ialah struktur workshop: Person, Skill, Environment.
- "Jom tengok kesilapan yang paling biasa dalam trading."''')

# 20
def ml(n,t): return f'<div class="line row" style="gap:32px;align-items:baseline;padding-top:20px;"><p style="font-family:\'Montserrat\',Arial,sans-serif;font-weight:900;font-size:44px;width:60px;" class="pk">{n}</p><p class="ask f1">{t}</p></div>'
slide("five-mistakes","dark",f'''<div class="row f1" style="gap:80px;"><div style="width:800px;"><h2 style="font-size:84px;">Kenapa You Masih Struggle Walaupun Dah Belajar Banyak Strategy?</h2></div>
<div class="f1" style="display:flex;flex-direction:column;justify-content:space-between;"><p class="eye">5 KESILAPAN BIASA</p>{ml(1,"Asyik tukar strategy")}{ml(2,"Tahu WHERE, tak tahu WHY")}{ml(3,"Anggap semua SNR sama")}{ml(4,"Nampak level, terus entry")}{ml(5,"Trading tanpa improve")}</div></div>''',
'''**Chapter 4 · WOW 1: The Five Trading Mistakes · 10 min (slides 20–26)**
- Kenalkan lima kesilapan. Kira-kira satu hingga dua minit setiap satu.
- Suruh mereka kira berapa yang kena dengan mereka.
**[CONFIRM]** Fira perlu approve lima kesilapan ini.''')

def mistake(sid,n,title,visual,belief,sub,notes):
    slide(sid,"dark",f'''<div class="row f1" style="gap:72px;"><div style="width:700px;display:flex;flex-direction:column;gap:28px;"><p class="giant pk" style="font-size:180px;">{n:02d}</p><h2>{title}</h2><p class="sub">{sub}</p></div>{visual}</div>
<div class="belief fragment"><p class="bl">NEW BELIEF</p><p class="bt">{belief}</p></div>''',notes+"\n- Klik untuk munculkan **new belief**.")
VW,VH=892,570
# m1: line restarts
def restart():
    s=f'<svg aria-label="Progress line that climbs a little then drops back to zero each time the strategy changes" width="{VW}" height="{VH}" viewBox="0 0 {VW} {VH}" style="position:absolute;left:0;top:0;width:{VW}px;height:{VH}px;"><line x1="60" y1="480" x2="832" y2="480" stroke="#5D5962" stroke-width="3"/>'
    lb=''
    for k in range(4):
        x=60+k*193
        s+=f'<polyline points="{x},480 {x+60},420 {x+100},350 {x+150},250" fill="none" stroke="#F4F1F2" stroke-width="7"/><line x1="{x+150}" y1="250" x2="{x+193}" y2="480" stroke="#FF0067" stroke-width="5" stroke-dasharray="10 8"/>'
        lb+=f'<p class="clg" style="position:absolute;left:{x}px;top:500px;width:190px;">Strategy {"ABCD"[k]}</p>'
    return f'<div class="chart" style="width:{VW}px;height:{VH}px;background:#151418;">{s}</svg>{lb}<p class="clp" style="position:absolute;left:60px;top:60px;width:700px;font-size:32px;">Setiap kali tukar, mula balik dari kosong.</p></div>'
mistake("m1-strategy",1,"You Keep Changing Strategies.",restart(),"Learn, practise and evaluate one defined methodology before switching.","Sikit loss, terus tukar.",
'''- Setiap kali tukar strategy, proses belajar bermula semula.
- Tanya: "Berapa strategy you dah cuba tahun ni?"''')
m=series([(0,48),(8,34),(11,38),(20,18),(21,20),(30,40)],3)
c=Chart(m,VW,VH,pad=(60,70,60,40)); c.level(18,14,None,w=4).ring(20,18,36).at(20,18,"WHERE: entry dekat sini",-40,44,"clp")
c.at(20,18,"WHY?",-500,-150,"clp"); c.labels[-1]=c.labels[-1].replace('class="clp" style="','class="clp" style="font-size:110px;line-height:1;font-weight:800;')
mistake("m2-why",2,"You Tahu WHERE. Tapi You Tak Tahu WHY.",c.html("Sample chart with an entry marked at a low, but no reason given"),"Understand the setup, not just the signal.","Tahu harga entry tak sama dengan faham sebab di sebaliknya.",
'''- Signal beri angka. Ia tak beri reasoning.
- Kalau setup gagal, you tak tahu apa yang salah.''')
m=series([(0,30),(7,50),(13,34),(20,58),(26,42),(33,55),(40,36),(46,48)],5)
c=Chart(m,VW,VH,pad=(50,30,50,30))
for p in (30,33,35.5,38,41,43,45.5,48,50,52.5,55,58): c.level(p,0,None,w=3,op=.85)
mistake("m3-snr-sama",3,"You Anggap Semua SNR Sama.",c.html("Sample chart covered by twelve horizontal levels"),"Not every level deserves your attention.","Terlalu banyak level, tanpa context atau qualification.",
'''- Tunjuk chart: 12 garisan. Mana satu yang penting? Tak ada siapa tahu.
- Ini jambatan ke Step 03 Qualification nanti.''')
m=series([(0,54),(6,46),(9,50),(18,28),(19,29.5),(22,24),(27,14)],9)
c=Chart(m,VW,VH,pad=(60,60,60,40)); c.level(28,0,None).ring(18,28,34).at(0,28,"Level",10,16,"clp").at(18,28,"Terus entry",40,-60,"cl").at(22,20,"Harga teruskan",-250,-10,"clg")
mistake("m4-terus-entry",4,"Nampak Level, Terus Nak Entry.",c.html("Sample chart where price touches a level and carries straight on through it"),"A level is not an automatic entry.","Kenal lokasi tak sama dengan tunggu confirmation.",
'''- Level = tempat untuk beri perhatian. Confirmation = syarat yang kita tunggu.
- Beza ini akan diulang di slide 33 dan 40.''')
def lp(t,st): return f'<p style="padding:24px 28px;font-size:30px;font-weight:700;line-height:1.2;{st}">{t}</p>'
loop=f'''<div style="width:{VW}px;height:{VH}px;background:#151418;padding:48px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;"><p class="sub">Apa yang selalu jadi</p><div class="row" style="gap:16px;">{lp("Trade","background:#34323A;flex:1;")}{lp("Win / loss","background:#34323A;flex:1.3;")}{lp("Move on","background:#34323A;flex:1.2;")}{lp("Ulang","background:#34323A;flex:1;")}</div><p class="sub">Apa yang perlu ada</p><div class="row" style="gap:16px;">{lp("Trade","background:#34323A;flex:1;")}{lp("Rekod","background:#FF0067;color:#0C0B0E;flex:1;")}{lp("Review","background:#FF0067;color:#0C0B0E;flex:1.1;")}{lp("Betulkan","background:#FF0067;color:#0C0B0E;flex:1.3;")}</div></div>'''
mistake("m5-improving",5,"You Trading. Tapi You Tak Improving.",loop,"Experience without reflection does not automatically create improvement.","Tak review keputusan, tak rekod kesilapan.",
'''- Lima tahun pengalaman, atau satu tahun yang diulang lima kali?
- Practice tracker dalam toolkit akan bantu bahagian ini.''')

# 26
slide("need-a-process","pink mid",'''<p style="font-family:'Montserrat',Arial,sans-serif;font-size:80px;font-weight:800;line-height:1.1;letter-spacing:-2px;">Maybe You Don’t Need Another Strategy.</p>
<p class="giant" style="font-size:236px;letter-spacing:-9px;color:#FFFFFF;">YOU NEED A PROCESS.</p>''',
'''**WOW moment 01.** Berhenti di sini. Biar ayat ini duduk sekejap.
- Transition ke Act 2: "Sekarang I akan tunjuk process itu."''')
