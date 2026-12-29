from lib import *
import act2
# 52
slide("knowledge-vs-skill","dark",'''<h2 class="big" style="width:1560px;">Faham Teknik Tak Bermaksud Dah Mahir Trading.</h2><div style="flex:1;"></div>
<div class="row" style="gap:0;"><div class="f1 col" style="background:#1B1A1F;padding:56px;"><h3 style="font-size:64px;">KNOWLEDGE</h3><p style="font-size:38px;">Knowing what to do.</p></div><div class="col" style="flex:1.4;background:#FF0067;color:#0C0B0E;padding:56px;"><h3 style="font-size:64px;">SKILL</h3><p style="font-size:38px;">Being able to apply it consistently.</p></div></div>''',
'''**Chapter 9 · WOW 3: Knowledge vs Execution · 10 min (slides 52–55)**
- Terangkan beza antara faham dan boleh buat secara konsisten.
- "Hari ini you dah dapat knowledge. Skill datang dari latihan."''')
# 53
slide("ronaldo","dark",f'''{photo(880,1080,"FOTO: latihan bola sepak<br>(guna gambar berlesen)",style="position:absolute;left:1040px;top:0;")}
<h2 style="width:860px;font-size:72px;">Imagine One Training Session With Cristiano Ronaldo.</h2><div style="flex:1;"></div>
<div class="col" style="width:800px;gap:0;"><p class="line ask" style="padding-top:20px;padding-bottom:18px;">Positioning</p><p class="line ask" style="padding-top:20px;padding-bottom:18px;">Shooting</p><p class="line ask" style="padding-top:20px;padding-bottom:18px;">Ball control</p></div>
<p class="punch pk" style="width:820px;">Knowing the technique is only the beginning.</p>''',
'''**The football analogy.**
- Bayangkan belajar positioning, shooting dan ball control dari Ronaldo untuk satu sesi.
- Tanya: "Adakah you terus jadi footballer yang mahir?" Tunggu jawapan.
**[PRODUCTION]** Gambar sekarang ialah gambar rujukan dari outline, sebagai draft. Beli lesen atau ganti sebelum digunakan. Jangan guna gambar Ronaldo dengan cara yang nampak macam dia endorse Fira Mastermind.''')
# 54
slide("train-together","light",f'''<h2>What If You Could Train Together Regularly?</h2>{photo(1664,460,"FOTO: satu pasukan berlatih bersama")}<div style="flex:1;"></div>
<div class="row" style="gap:28px;">'''+"".join(f'<div class="f1 line"><h3 style="font-size:36px;">{t}</h3></div>' for t in ["Observe","Practise","Ask questions","Receive feedback","Correct mistakes"])+'''</div>''',
'''- Terangkan nilai persekitaran belajar yang berterusan.
- **Jangan kata belajar sendiri itu mustahil.** Cuma, feedback mempercepatkan pembetulan kesilapan.
**[PRODUCTION]** Gambar sekarang ialah gambar rujukan dari outline, sebagai draft. Beli lesen atau ganti sebelum digunakan.''')
# 55
slide("learn-apply-review","pink mid",'''<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:16px 48px;"><p class="giant" style="font-size:196px;letter-spacing:-8px;">Learn.</p><p class="giant" style="font-size:196px;letter-spacing:-8px;">Apply.</p><p class="giant" style="font-size:196px;letter-spacing:-8px;">Review.</p><p class="giant" style="font-size:196px;letter-spacing:-8px;color:#FFFFFF;">Repeat.</p></div>''',
'''**WOW moment 03.**
- The methodology has been taught. The next challenge is deliberate practice.''')
# 56
slide("remember-why","dark",f'''<h2>Remember Why You Started?</h2><div style="flex:1;"></div>
<p class="giant" style="font-size:132px;letter-spacing:-4px;line-height:1.06;">Family.<br>Freedom.<br>Independence.<br><span class="pk">Security.</span></p>
{photo(560,700,"FOTO: gambar family Fira<br>dari slide 11",style="position:absolute;left:1232px;top:230px;")}''',
'''**Chapter 10 · Action Plan & Fira Mastermind · 10 min (slides 56–59)**
- Minta participants tengok balik goal yang mereka tulis di awal tadi.
- Ingatkan: ubah hidup perlukan tindakan yang konsisten, bukan result trading yang dipaksa.''')
# 57
dd=["Review the Malaysian SNR framework","Practise identifying levels","Review market context","Practise qualifying levels","Identify confirmation and invalidation","Complete one historical chart exercise","Review your progress and mistakes"]
slide("next-7-days","light",'''<h2>Your Next 7 Days.</h2><div class="row f1" style="gap:12px;">'''+"".join(f'<div class="f1" style="background:{"#FF0067" if i==6 else "#0C0B0E"};color:{"#0C0B0E" if i==6 else "#F7F4F5"};padding:28px 20px;display:flex;flex-direction:column;justify-content:space-between;"><div><p style="font-size:26px;font-weight:600;">Day</p><p class="giant" style="font-size:120px;letter-spacing:-4px;{"" if i==6 else "color:#FF0067;"}">{i+1}</p></div><p style="font-size:26px;line-height:1.35;font-weight:600;">{t}</p></div>' for i,t in enumerate(dd))+'''</div>
<div class="col" style="gap:10px;"><p><b>Toolkit untuk you:</b> Malaysian SNR cheat sheet, five-step checklist, chart worksheet, practice tracker.</p><p class="sub" style="font-size:28px;">Semua latihan boleh dibuat dengan historical charts atau demo environment.</p></div>''',
'''- Sikit setiap hari. Tak perlu live account untuk buat latihan ini.
- Terangkan empat bahan dalam take-home toolkit dan cara dapatkannya.
**[PRODUCTION]** Sediakan toolkit: cheat sheet, five-step checklist, chart worksheet, practice tracker.''')
# 58
def pl(t,s): return f'<div class="line"><h3>{t}</h3><p class="sub" style="padding-top:8px;">{s}</p></div>'
slide("fira-mastermind","dark",f'''<div class="row f1" style="gap:80px;"><div style="width:900px;display:flex;flex-direction:column;justify-content:space-between;"><div class="col" style="gap:28px;"><p class="eye" style="color:#A8A4AC;">INTRODUCING</p><img src="{LOGO}" alt="Fira Mastermind logo" style="width:900px;height:210px;object-fit:contain;"><p class="ask">Better Traders. Better People. Better Lives.</p></div>
{pl("Personal Mastery","Mindset, habits and life direction.")}{pl("Trading Mastery","Technical education and guided practice.")}{pl("Collective Growth","Community, accountability and feedback.")}</div>
<div class="f1 col" style="gap:24px;">{photo(684,398,"SCREENSHOT: live session sebenar")}{photo(684,396,"SCREENSHOT: community sebenar")}</div></div>''',
'''**Community reveal.**
- Kenalkan pengalaman community yang sebenar, jadual live session yang sudah confirm, dan cadangan 2027 Life Reset event.
**[CONFIRM]** Jadual live session dan status 2027 Life Reset. Selagi belum confirm, sebut sebagai "dalam perancangan".
**[PRODUCTION]** Guna screenshot dan gambar live session yang sebenar. Dapatkan kebenaran ahli, dan padam nama serta nombor telefon.''')
# 59
def dt(t): return f'<div class="line row" style="padding-top:20px;"><p style="width:430px;font-weight:700;">{t}</p><p class="f1" style="color:#C90051;font-weight:600;">[confirm]</p></div>'
slide("join","light",f'''<h2>Let’s Continue This Journey Together.</h2><div class="row f1" style="gap:88px;"><div class="col" style="width:520px;gap:24px;">{photo(520,520,"QR rasmi di sini",style="background:#FFFFFF;border:4px solid #0C0B0E;")}<h3>Join Fira Mastermind</h3></div>
<div class="f1" style="display:flex;flex-direction:column;justify-content:space-between;">{dt("Cara join")}{dt("Apa yang you dapat")}{dt("Syarat access")}{dt("Kos / deposit broker")}{dt("Referral relationship")}<p style="background:#0C0B0E;color:#F7F4F5;padding:28px 32px;font-size:28px;">Trading melibatkan risiko dan boleh menyebabkan kerugian. Membership tidak menjamin profit.</p></div></div>
<p class="sub" style="font-size:28px;">Jemputan ini optional. Semua participants dapat bahan pembelajaran, sama ada join atau tidak.</p>''',
'''**Call to action.**
- Terangkan cara join, apa yang mereka dapat, syarat access sebenar, dan apa-apa kos, risiko atau referral relationship berkaitan broker.
- Beri mereka masa untuk review community details dan participation requirements.
- The invitation is optional. The educational materials are available to all workshop participants.
**[CONFIRM]** Lima medan [confirm] dan QR rasmi MESTI diisi sebelum workshop.''')
# 60
slide("closing","dark",f'''<svg data-alt="decorative" width="910" height="631" viewBox="0 0 580 402" style="position:absolute;left:1010px;top:449px;width:910px;height:631px;"><polygon fill="#FF0067" points="0,168 261,168 334,240 481,0 580,0 580,402 482,402 482,166 344,363 241,253 0,253"/></svg>
<img src="{LOGO}" alt="Fira Mastermind logo" style="position:absolute;left:128px;top:104px;width:430px;height:100px;object-fit:contain;">
<h1 style="position:absolute;left:128px;top:300px;width:1400px;font-size:132px;">YOUR QUESTIONS.<br>YOUR NEXT<br>CHAPTER.</h1>
<p style="position:absolute;left:128px;top:790px;width:760px;font-size:40px;font-weight:600;line-height:1.35;">Master your mindset.<br>Develop your skill.<br>Build your future.</p>''',
'''**Chapter 11 · Q&A and Closing · 10 min**
- Jawab soalan teknikal dulu. Kemudian tutup dengan mesej ini:

Awal tadi I tanya you, kenapa sebenarnya you nak trading?

Whatever your reason is, jangan lupa benda itu.

Tapi jangan sebab you terlalu nak ubah hidup you, you paksa market untuk bagi apa yang you nak.

Focus on becoming better. Focus on the process. Focus on the things that you can control.

I hope hari ini bukan sekadar satu kelas trading. I hope hari ini adalah permulaan kepada perubahan yang lebih baik dalam hidup you.''',foot=False)
