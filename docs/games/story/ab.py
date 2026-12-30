"""Two versions of the same story, side by side, for readers who are not told which is newer. Half of them get them the other way round.

    python3 ab.py old.json new.json out.json [first last]
"""
import json, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor

old, new, out, *part = sys.argv[1:]
show = lambda f: subprocess.run([sys.executable, "view.py", f, "nb", *part], capture_output=True, text=True, check=True).stdout
text = {"old": show(old), "new": show(new)}
WHO = ["dramaturg som har lest tusen manus og er lei av kjente grep", "tegneserieforfatter som skriver få ord", "norsk forfatter med øre for muntlig tale", "spiller som vanligvis hopper over all tekst"]
JOBS = [(m, w, flip) for m in ("sonnet", "opus") for k, w in enumerate(WHO) for flip in [(k + (m == "opus")) % 2 == 1]]
ASK = {"behold": "Hvilken ville du beholdt? A eller B", "naturlig": "I hvilken snakker de mest naturlig norsk? A, B eller likt", "slitt": "Hvilken har flest slitte grep og klisjeer? A, B eller likt",
       "rammet": "I hvilken gjorde dødsfallet mest inntrykk? A, B eller likt", "morsom": "Hvilken er morsomst? A, B eller likt", "hvorfor": "To setninger: hva avgjorde det?", "bedre_i_den_andre": "Hva var likevel bedre i den du ikke valgte? Sitér."}


def one(job):
    model, who, flip = job
    a, b = ("new", "old") if flip else ("old", "new")
    p = f"To utkast til den samme historien i et spill, slik spilleren ser og hører den. Du får ikke vite hvem som har skrevet dem eller når.\n\n=== A ===\n{text[a]}\n\n=== B ===\n{text[b]}\n\nSvar bare med JSON med disse nøklene:\n{json.dumps(ASK, ensure_ascii=False)}"
    r = subprocess.run(["nice", "-n", "15", "claude", "-p", "--model", model, "--effort", "low", "--system-prompt", f"Du er {who}. Du sier det du mener.", "--tools", "", "--strict-mcp-config", "--setting-sources", "",
                        "--no-session-persistence", "--disable-slash-commands"], input=p, capture_output=True, text=True, cwd=tempfile.gettempdir(), timeout=170).stdout
    try:
        g = json.loads(r[r.index("{") : r.rindex("}") + 1])
    except ValueError:
        return {"error": r[:200]}
    name = {"A": a, "B": b}
    return {"model": model, "who": who, "new_first": flip, **{k: name.get(str(v).strip()[:1], "likt") if k in ("behold", "naturlig", "slitt", "rammet", "morsom") and not str(v).lower().startswith("likt") else v for k, v in g.items()}}


with ThreadPoolExecutor(3) as pool:
    res = list(pool.map(one, JOBS))
json.dump(res, open(out, "w", encoding="utf8"), ensure_ascii=False, indent=1)
for k in ("behold", "naturlig", "slitt", "rammet", "morsom"):
    v = [x.get(k) for x in res]
    print(f"{k:9} new {v.count('new')}  old {v.count('old')}  same {len(v) - v.count('new') - v.count('old')}")
for x in res:
    print("-", x.get("model"), x.get("who", "")[:22], "| new first" if x.get("new_first") else "| old first", "->", x.get("behold"), "|", x.get("hvorfor", x.get("error")), "|| BETTER IN THE OTHER:", x.get("bedre_i_den_andre"))
