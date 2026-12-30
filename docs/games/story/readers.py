"""Asks fresh readers what they understood of the story, a part at a time, so that nobody knows what is coming.

    python3 readers.py script.json out.json [--only=end]

Each question goes to eight readers with different tastes on three models, each a `claude -p` of its own: no tools, no settings, no
memory, no word about who wrote it or that anything is being compared. They read Norwegian. At most three run at a time.
"""
import json
import os
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__))
READERS = [
    ("haiku", "en utålmodig fjortenåring som mest vil hoppe"),
    ("haiku", "en sliten småbarnsforelder som spiller ti minutter på bussen"),
    ("haiku", "en pensjonert norsklærer som er streng med språk"),
    ("sonnet", "en filmanmelder som er lei av snakkende dyr og billige dødsfall"),
    ("sonnet", "en sykepleier som mistet en bror for noen år siden"),
    ("sonnet", "en spillutvikler som leser alt og husker detaljer"),
    ("opus", "en dramatiker som skriver komedier"),
    ("opus", "en vanlig spiller uten særlig interesse for litteratur"),
]
IDS = [s["id"] for s in json.load(open(sys.argv[1], encoding="utf8"))]
upto = lambda name: IDS.index(name) + 1
PARTS = {
    "goal": (upto("langkaia"), {"hvem": "Hvem leter ravnen etter?", "oppgave": "Hva skal du gjøre i spillet, i én setning?"}),
    "death": (upto("ekeberg"), {
        "skjedde": "Hva skjedde på slutten her, i to setninger?", "død": "Er den andre fuglen død? ja/nei/usikker",
        "nebbet": "Hva sier fuglen med parykken i nebbet? Skriv ordene slik du tror de skal være.", "parykken": "Smilte du da fuglen satt der med parykken? Var noe av det smilet igjen da neste bilde kom, og ødela eller hjalp det?", "skriket": "Hvordan virket skriket på deg? Ett ord eller to.", "videre": "Hva tror du skjer nå?", "kjent": "Var det noe her du har sett for mange ganger før? Hva? Eller 'nei'."}),
    "turn": (upto("gamleoslo"), {
        "morsomt": "Er den siste scenen morsom? 0 til 10, som tall", "falsk": "Gjør den siste scenen skriket på Ekeberg falskt? ja/nei/litt", "hvorfor": "Hvorfor eller hvorfor ikke, i én setning.",
        "nå": "Hva skal du gjøre nå?"}),
    "end": (len(IDS), {
        "hvorfor_døde": "Hvorfor døde broren på Ekeberg? Svar med det DU tror, i én setning.",
        "mente": "Mente broren å dø? ja/nei/umulig å si, og ett ord om hvorfor.", "sikker": "Hvor sikker er du på det? 0 til 10, som tall", "andre": "Hvilke andre forklaringer finnes, om noen? Liste med korte setninger.",
        "ravnen": "Hva er det ravnen ikke sier rett ut, om det er noe?", "nei": "Aller siste scene: vikingen spør «Var det viktig?» og ravnen svarer «Nei.» Hva betyr det svaret?", "igjen": "Hva betyr «Igjen?» helt til slutt?",
        "handler_om": "Hva handler dette om, i én setning?", "brettet": "Hva gjorde brettspillet i historien?",
        "best": "Den beste replikken, ordrett.", "svakest": "Den svakeste eller mest unaturlige replikken, ordrett, og hvorfor.", "uklart": "Noe du ikke skjønte?"}),
}


def ask(job):
    part, i = job
    model, who = READERS[i]
    last, questions = PARTS[part]
    text = subprocess.run([sys.executable, f"{HERE}/view.py", sys.argv[1], "nb", "1", str(last)], capture_output=True, text=True, check=True).stdout
    prompt = (f"Her er det en spiller ser og hører i et lite mobilspill, bane for bane{'' if part == 'end' else ', så langt han er kommet'}. Du har aldri hørt om det før.\n\n{text}\n"
              f"Svar ærlig og kort, slik du ville svart en venn, bare med ett JSON-objekt med disse nøklene:\n" + "\n".join(f'"{k}": {q}' for k, q in questions.items()))
    for _ in range(2):
        r = subprocess.run(["nice", "-n", "15", "claude", "-p", "--model", model, "--effort", "low", "--system-prompt", f"Du er {who}. Du svarer på norsk og sier det du faktisk mener. Du smigrer ingen.", "--tools", "",
                            "--strict-mcp-config", "--setting-sources", "", "--no-session-persistence", "--disable-slash-commands"],
                           input=prompt, capture_output=True, text=True, cwd=tempfile.gettempdir(), timeout=240)
        out = r.stdout
        try:
            return part, i, json.loads(out[out.index("{") : out.rindex("}") + 1])
        except ValueError:
            continue
    return part, i, {"error": out[-300:] + r.stderr[-300:]}


def main():
    only = [a.split("=")[1] for a in sys.argv if a.startswith("--only=")]
    jobs = [(p, i) for p in PARTS if not only or p in only for i in range(len(READERS))]
    with ThreadPoolExecutor(3) as pool:
        got = list(pool.map(ask, jobs))
    res = {p: {f"{READERS[i][0]} {i}": a for q, i, a in got if q == p} for p in PARTS}
    json.dump(res, open(sys.argv[2], "w", encoding="utf8"), ensure_ascii=False, indent=1)


if __name__ == "__main__":
    main()
