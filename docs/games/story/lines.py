"""Blind judges for single Norwegian lines, shuffled with control lines that are known to be good or bad.

    python3 lines.py script.json out.json [extra.json]

`extra.json`: [[who, situation, line], ...], other ways to say a line, judged beside it without anybody being told that they belong together. A judge who
passes more than one of the known bad lines, or fails more than one of the known good ones, is not counted.
"""
import json, os, random, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor

BAD = ["Nå har han gått og dødd igjen.", "Han er uutholdelig når vi er sene.", "Jeg har fått ryggen din.", "Det gjør ikke noe sans for meg.", "Du gjorde dagen min, bror.", "Kan du vennligst bare la meg være alene?"]
GOOD = ["Han er ikke helt god, han.", "Nei, nå får du gi deg.", "Det ordner seg vel.", "Er det mer kaffe igjen?", "Å, er det deg?", "Han kunne jo bare ha ringt."]
JUDGES = [("sonnet", "språkkonsulent som retter oversatte filmtekster"), ("sonnet", "skuespiller som må si replikkene høyt"), ("opus", "forfatter som skriver hørespill på norsk"), ("opus", "bussjåfør fra Oslo som irriterer seg over dårlig norsk på tv"), ("haiku", "norsklærer på ungdomsskolen")]
script = json.load(open(sys.argv[1], encoding="utf8"))
extra = json.load(open(sys.argv[3], encoding="utf8")) if len(sys.argv) > 3 else []
SKIP = {"Hm?", "Hm.", "Vindr!", "Vindr.", "Váfuðr.", "Æpir!", "Hviðuðr!", "Bróðir minn."}
ours = [l[1] for s in script for l in s["say"] if l[0] and l[1] not in SKIP]
lines = list(dict.fromkeys(ours + [e[2] for e in extra] + BAD + GOOD))


def judge(k):
    model, who = JUDGES[k]
    order = lines[:]
    random.Random(100 + k).shuffle(order)
    prompt = ("Her er korte replikker fra flere forskjellige manus og opptak, i tilfeldig rekkefølge. Noen er sagt av virkelige folk, noen er oversatt, noen er skrevet av nybegynnere. "
              "Figurene er tørre og muntlige. Noen replikker sies av dyr eller guder; det er ikke feil i seg selv.\n\nFor hver: ville et levende menneske med norsk som morsmål sagt det akkurat slik? "
              "2 = ja, 1 = nesten, noe skurrer, 0 = nei. Vær streng, men finn ikke feil som ikke er der.\n\n" + "\n".join(f"{i}. {l}" for i, l in enumerate(order))
              + '\n\nSvar bare med JSON: {"nummer": [poeng, "kort hvorfor og hva du ville sagt, bare hvis under 2"], ...} for alle.')
    r = subprocess.run(["nice", "-n", "15", "claude", "-p", "--model", model, "--effort", "low", "--system-prompt", f"Du er {who}. Du har norsk som morsmål og et nøyaktig øre.", "--tools", "", "--strict-mcp-config", "--setting-sources", "",
                        "--no-session-persistence", "--disable-slash-commands"], input=prompt, capture_output=True, text=True, cwd=tempfile.gettempdir(), timeout=280).stdout
    got = json.loads(r[r.index("{") : r.rindex("}") + 1])
    return {order[int(i)]: (v if isinstance(v, list) else [v, ""]) for i, v in got.items()}


with ThreadPoolExecutor(3) as pool:
    all_ = list(pool.map(judge, range(len(JUDGES))))
ok = []
for k, g in enumerate(all_):
    missed = [b for b in BAD if g.get(b, [2])[0] == 2]
    wrong = [b for b in GOOD if g.get(b, [0])[0] == 0]
    counts = len(missed) <= 1 and len(wrong) <= 1
    print(JUDGES[k], "counts" if counts else "NOT COUNTED", "| bad lines passed:", missed, "| good lines failed:", wrong)
    if counts:
        ok.append(k)
res = {l: {"points": [all_[k].get(l, ["?"])[0] for k in ok], "why": [all_[k][l][1] for k in ok if l in all_[k] and len(all_[k][l]) > 1 and all_[k][l][1]]} for l in lines}
json.dump({"judges": [JUDGES[k] for k in ok], "lines": res}, open(sys.argv[2], "w", encoding="utf8"), ensure_ascii=False, indent=1)
full = 2 * len(ok)
for l, v in sorted(res.items(), key=lambda x: sum(p for p in x[1]["points"] if p != "?")):
    n = sum(p for p in v["points"] if p != "?")
    tag = "bad" if l in BAD else "good" if l in GOOD else "alt" if l not in ours else ""
    if n < full - 1:
        print(f"{n}/{full} {tag:4} {l}  ||  " + " / ".join(w[:90] for w in v["why"]))
print("all but clean:", sum(1 for l in ours if sum(p for p in res[l]["points"] if p != "?") >= full - 1), "of", len(set(ours)))
