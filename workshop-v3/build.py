"""Writes project/ (deck.json, deck.css, slides/*.html) for the Workshop V3 deck."""
import json,os,shutil,re
import act1,act2,act3
from lib import SLIDES
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),"project"); shutil.rmtree(R,ignore_errors=True); os.makedirs(R+"/slides")
FIX={"dari-bawah":("left:128px;bottom","left:836px;bottom"),"ideal-tuesday":("right:128px;bottom:56px","right:880px;bottom:56px"),"ronaldo":("right:128px;bottom:56px","right:960px;bottom:56px")}
for i,h in SLIDES:
    if i in FIX: assert FIX[i][0] in h; h=h.replace(*FIX[i])
    h=h.replace("[__]","[__]"); open(f"{R}/slides/{i}.html","w").write(h)
S=[("Opening and big promise","cover"),("Fira’s founder story","dari-bawah"),("Life direction, mindset and belief systems","life-goal"),("WOW 1: the five trading mistakes","five-mistakes"),("Understanding Malaysian SNR","apa-itu-snr"),("WOW 2: the Malaysian SNR Blueprint","blueprint"),("Break","break"),("Practical implementation","i-we-you"),("WOW 3: knowledge vs execution","knowledge-vs-skill"),("Action plan and Fira Mastermind","remember-why"),("Q&A and closing","closing")]
ids=[i for i,_ in SLIDES]; assert len(ids)==60==len(set(ids)); assert all(s in ids for _,s in S)
g="https://fonts.googleapis.com/css2?family="
json.dump({"v":5,"createdOnFiles":{"v":1,"at":"2026-12-29T07:06:35Z"},"lists":"css","format":{"v":1,"shared":["project/deck.css"]},"title":"Malaysian SNR Workshop V3","order":ids,"cover":"cover","sections":{f"s{n+1}":{"description":d,"start":s} for n,(d,s) in enumerate(S)},"faces":{"montserrat":{"family":"Montserrat","href":g+"Montserrat:wght@700;800;900&display=swap"},"inter":{"family":"Inter","href":g+"Inter:wght@400;500;600;700;800&display=swap"}},"designSystems":[]},open(R+"/deck.json","w"),ensure_ascii=False,indent=1)
shutil.copy("project_deck.css",R+"/deck.css")
print(len(ids),sum(os.path.getsize(f"{R}/slides/{i}.html") for i in ids)//1024,"KB")
