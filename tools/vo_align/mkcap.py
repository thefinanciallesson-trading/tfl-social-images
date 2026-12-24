from capdata import EP
D="Educational content only. Not financial advice. Trading involves risk of loss."
out=[]
def tiktok(n,t,hook,les,nxt,tags):
    L=[hook,"",f"Trading, Explained Simply · Episode {n}: {t}","",les,"","Save this so you can come back to it."]
    L.append("Want to learn the full Rainbow Momentum Method? Tap the link in bio.")
    L.append(f"{nxt} Follow so you don't miss it." if nxt else "That's the full series. Start from Episode 1 if you missed any.")
    L+=["Full lessons: link in bio.","",D,"",' '.join(tags+['#thefinanciallesson'])]
    return '\n'.join(L)
def insta(n,t,hook,les,nxt,tags):
    L=[hook,"",f"Trading, Explained Simply · Episode {n}: {t}","",les,"","Save this for later, and share it with a friend who's learning too."]
    L.append("Want to learn the full Rainbow Momentum Method? Tap the link in bio.")
    L.append(f"{nxt} Follow so you don't miss it." if nxt else "That's the full series. Start from Episode 1 if you missed any.")
    L+=["Full lessons: link in bio.","",D,"",' '.join(tags+['#thefinanciallesson','#tradingeducation'])]
    return '\n'.join(L)
def yt(n,t,hook,les,nxt,tags):
    title=f"{t} | Trading, Explained Simply Ep {n}"
    if len(title)>95: title=f"{t} | Ep {n}"
    L=[hook,"",les,""]
    L.append(f"{nxt} Subscribe so you don't miss it." if nxt else "That's the full series. Start from Episode 1 if you missed any.")
    L+=["Learn the full Rainbow Momentum Method: https://www.thefinanciallesson.com","",D,"",' '.join(['#shorts']+tags[:3]+['#thefinanciallesson'])]
    return title,'\n'.join(L)
for n in range(1,31):
    t,hook,les,nxt,tags=EP[n]
    ytt,ytd=yt(n,t,hook,les,nxt,tags)
    out.append(f"{'='*60}\nEPISODE {n}: {t}\n{'='*60}\n\n--- TIKTOK ---\n{tiktok(n,t,hook,les,nxt,tags)}\n\n--- INSTAGRAM ---\n{insta(n,t,hook,les,nxt,tags)}\n\n--- YOUTUBE SHORTS ---\nTITLE: {ytt}\n\nDESCRIPTION:\n{ytd}\n")
open('/home/claude/rmm/eli5/captions/TES_Captions_All_30.txt','w').write('\n\n'.join(out))
print(len(out))
