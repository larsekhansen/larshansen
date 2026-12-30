"""What does a reader hear in the brother's last words, seen cold (only the scene at Ekeberg) or after the road there? One spelling per reader."""
import json,subprocess,sys,tempfile
from concurrent.futures import ThreadPoolExecutor
NB=["Fø'gh mhe'.","Følll mmed.","Følllmmed.","Fmøl mmed."]
EN=["Hee' uh'.","Keeph uph.","Keeemph uhp."]
COLD=[("haiku","nb"),("haiku","nb"),("sonnet","nb"),("sonnet","nb"),("sonnet","nb"),("sonnet","en"),("sonnet","en"),("sonnet","en"),("opus","nb"),("opus","en")]
S={"nb":"En tegneserieside i et mobilspill. Rute 1: To ravner møtes på en stol, nebb mot nebb. Rute 2: En rockestjerne med stor rosa parykk sier: «Jeg holdt av en plass.» Rute 3: Den ene ravnen sier: «Han kom bare for parykken.» Rute 4: Den andre ravnen har revet av rockestjernen parykken og sitter med hele parykken i nebbet. Med nebbet fullt av hår sier den: «%s» Rute 5: En stor hånd i hvit hanske griper mot deg.",
"en":"A comic page in a Norwegian mobile game (the talk is in Norwegian). Frame 1: two ravens meet on a chair, beak to beak. Frame 2: a rock star with a huge pink wig says: \"Jeg holdt av en plass.\" Frame 3: one raven says: \"Han kom bare for parykken.\" Frame 4: the other raven has pulled the wig off the rock star and sits with all of it in its beak. With its beak full of hair it says: \"%s\" Frame 5: a big hand in a white glove reaches for you.",
"enen":"A comic page in a mobile game. Frame 1: two ravens meet on a chair, beak to beak. Frame 2: a rock star with a huge pink wig says: \"I saved a seat.\" Frame 3: one raven says: \"He only came for the wig.\" Frame 4: the other raven has pulled the wig off the rock star and sits with all of it in its beak. With its beak full of hair it says: \"%s\" Frame 5: a big hand in a white glove reaches for you."}
Q={"nb":'Svar bare med ett JSON-objekt: {"først": det aller første du hørte i den grøtete replikken, "tror": hva du tror fuglen egentlig prøver å si, "annet": andre ting det kan høres ut som, som liste, "grøtete": 0 til 10 hvor tydelig det er at munnen er full}',
"en":'Answer only with one JSON object: {"først": the very first thing you heard in the mumbled line, "tror": what you think the bird is really trying to say, "annet": other things it could sound like, as a list, "grøtete": 0 to 10 how clear it is that the mouth is full}'}
def ask(j):
    line,m,k,i=j; l="nb" if k=="nb" else "en"
    for _ in range(2):
        try:
            r=subprocess.run(["nice","-n","15","claude","-p","--model",m,"--effort","low","--system-prompt","Du er en vanlig norsk spiller. Du svarer ærlig og kort." if l=="nb" else "You are an ordinary player. You answer honestly and briefly.","--tools","","--strict-mcp-config","--setting-sources","","--no-session-persistence","--disable-slash-commands"],input=S[k]%line+"\n\n"+Q[l],capture_output=True,text=True,cwd=tempfile.gettempdir(),timeout=90).stdout
            return line,m,k,json.loads(r[r.index("{"):r.rindex("}")+1])
        except Exception as e: err=str(e)[:80]
    return line,m,k,{"error":err}
lang=sys.argv[1]
jobs=[(x,m,k,i) for x in NB for i,(m,k) in enumerate(COLD)] if lang=="nb" else [(x,m,"enen",i) for x in EN for i,m in enumerate(["haiku","haiku","sonnet","sonnet","sonnet","sonnet","opus","opus"])]
with ThreadPoolExecutor(int(sys.argv[2])) as p: res=list(p.map(ask,jobs))
json.dump(res,open(f"cold-2-{lang}.json","w"),ensure_ascii=False,indent=1)
for x in (NB if lang=="nb" else EN):
    a=[r for r in res if r[0]==x and "error" not in r[3]]; t=[json.dumps(r[3],ensure_ascii=False).lower() for r in a]; goal="følg med" if lang=="nb" else "keep up"
    rude=lambda s: any(w in s for w in ("fuck","føkk","fokk","fitte","føkking","faen"))
    print(f"{x:14} n{len(a)} right {sum(goal in str(r[3].get('tror')).lower() for r in a)} | rude first {sum(rude(str(r[3].get('først')).lower()) for r in a)} anywhere {sum(map(rude,t))} | full {sum(float(r[3].get('grøtete') or 0) for r in a)/max(1,len(a)):.1f} | "+" / ".join(str(r[3].get('først'))[:28] for r in a))
