"""What a player sees and hears of the story, and nothing else: for readers who are to be asked what they understood.

    python3 view.py script.json nb            the whole, in Norwegian
    python3 view.py script.json en 1 4        scenes 1 to 4, in English
    python3 view.py script.json nb --lines    the lines alone, one a row, with who says them

`script.json` is a list of scenes: {"id", "see": {"nb", "en"}, "say": [[who, nb, en] or [null, nb, en]]}; a line by nobody is
something that happens between the lines. No reasons, no names of devices, nothing a player is not shown.
"""
import json
import sys

WHO = {
    "nb": {"raven": "Ravnen", "brother": "Den andre fuglen", "viking": "Vikingen (deg)", "loki": "Loke", "far": "Langt borte", "below": "Langt nedenfra", "speaker": "Høyttaleren"},
    "en": {"raven": "The raven", "brother": "The other bird", "viking": "The viking (you)", "loki": "Loki", "far": "Far away", "below": "From far below", "speaker": "The loudspeaker"},
}


def main() -> None:
    path, lang, *rest = sys.argv[1:]
    scenes = json.load(open(path, encoding="utf8"))
    k = ("nb", "en").index(lang)
    if "--lines" in rest:
        for s in scenes:
            for who, *words in s["say"]:
                if who:
                    print(f"{s['id']}\t{who}\t{words[k]}")
        return
    first, last = (int(rest[0]), int(rest[1])) if len(rest) == 2 else (1, len(scenes))
    for n, s in enumerate(scenes[first - 1 : last], first):
        print(f"[{n}] {s['see'][lang]}")
        for who, *words in s["say"]:
            print(f"    {WHO[lang][who]}: {words[k]}" if who else f"    ({words[k]})")
        print()


if __name__ == "__main__":
    main()
