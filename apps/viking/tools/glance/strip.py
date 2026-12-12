"""The colour strip of the game (order 82, the colour script): for each level in line order, line 1, line 2 and the encore, the dominant
colours of a picture of its start and of its middle, by layer as a player sees them: the sky, what is far (the far layers and the
mid-ground), the street (what he runs on and what stands right behind him), and the light (the brightest twentieth of the picture: the
sun's, the sky's or the lamps'). The colours come from `colours.ts` (the page counts what each layer shows, `?debug&layers`).

    python3 tools/glance/strip.py <out.png> <label>=<colours.jsonl> [<label>=<colours.jsonl> ...] [--thumbs=<label>:<dir> ...]

One strip a label, one under the other (before, after); `<out>.tsv` beside the picture holds every colour, and `<out>-neighbours.tsv`
how far apart (CIEDE2000) each level's sky and far colours stand from the next level's on its line. A place's name starts with its
level's id and then `-start` or `-middle` (the order 81 place lists). With `--thumbs`, a small picture of each level's middle from that
folder (a file named `<level>-middle*.png`) heads its column.

The dominant colour of a layer: its pixels' colours grouped in three by k-means in CIE Lab, weighted by how many pixels each covers; the
largest group's mean.
"""
import json, os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont

LINE1 = ["langkaia", "akershus", "radhuset", "slottet", "holmenkollen", "akerselva", "nordmarka", "stortinget", "ekeberg", "nabolaget"]
LINE2 = ["bygdoy", "vigelandsparken", "korketrekkeren", "ostensjovannet", "bjorvika", "gamlebyen"]
ENCORE = ["encore"]
SHORT = {"langkaia": "Langk", "akershus": "Akersh", "radhuset": "Rådh", "slottet": "Slott", "holmenkollen": "Holmk", "akerselva": "Akersl",
         "nordmarka": "Nordm", "stortinget": "Stort", "ekeberg": "Ekeb", "nabolaget": "GOslo", "bygdoy": "Bygdø", "vigelandsparken": "Vigel",
         "korketrekkeren": "Korke", "ostensjovannet": "Østen", "bjorvika": "Bjørv", "gamlebyen": "Gamleb", "encore": "Encore"}
ROWS = ["sky", "far", "street", "light"]


def font(size):
    for f in ("/usr/share/fonts/truetype/dejavu/DejaVuSansCondensed.ttf", "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"):
        if os.path.exists(f):
            return ImageFont.truetype(f, size)
    return ImageFont.load_default()


def lab(rgb):
    c = rgb / 255.0
    c = np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)
    x = (c @ np.array([0.4124, 0.3576, 0.1805])) / 0.95047
    y = c @ np.array([0.2126, 0.7152, 0.0722])
    z = (c @ np.array([0.0193, 0.1192, 0.9505])) / 1.08883
    f = lambda t: np.where(t > 216 / 24389, np.cbrt(t), (24389 / 27 * t + 16) / 116)
    fx, fy, fz = f(x), f(y), f(z)
    return np.stack([116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)], axis=1)


def de2000(a, b):
    """CIEDE2000 between two colours (r, g, b), as `render/fields.ts` has it."""
    L1, a1, b1 = lab(np.array([a], dtype=float))[0]
    L2, a2, b2 = lab(np.array([b], dtype=float))[0]
    C1, C2 = np.hypot(a1, b1), np.hypot(a2, b2)
    Cm = (C1 + C2) / 2
    G = 0.5 * (1 - np.sqrt(Cm ** 7 / (Cm ** 7 + 25 ** 7)))
    a1p, a2p = a1 * (1 + G), a2 * (1 + G)
    C1p, C2p = np.hypot(a1p, b1), np.hypot(a2p, b2)
    h1p = np.degrees(np.arctan2(b1, a1p)) % 360
    h2p = np.degrees(np.arctan2(b2, a2p)) % 360
    dLp, dCp = L2 - L1, C2p - C1p
    dh = h2p - h1p
    if C1p * C2p == 0:
        dh = 0
    elif dh > 180:
        dh -= 360
    elif dh < -180:
        dh += 360
    dHp = 2 * np.sqrt(C1p * C2p) * np.sin(np.radians(dh / 2))
    Lpm, Cpm = (L1 + L2) / 2, (C1p + C2p) / 2
    if C1p * C2p == 0:
        hpm = h1p + h2p
    elif abs(h1p - h2p) <= 180:
        hpm = (h1p + h2p) / 2
    else:
        hpm = (h1p + h2p + 360) / 2 if h1p + h2p < 360 else (h1p + h2p - 360) / 2
    T = 1 - 0.17 * np.cos(np.radians(hpm - 30)) + 0.24 * np.cos(np.radians(2 * hpm)) + 0.32 * np.cos(np.radians(3 * hpm + 6)) - 0.20 * np.cos(np.radians(4 * hpm - 63))
    dth = 30 * np.exp(-(((hpm - 275) / 25) ** 2))
    Rc = 2 * np.sqrt(Cpm ** 7 / (Cpm ** 7 + 25 ** 7))
    Sl = 1 + 0.015 * (Lpm - 50) ** 2 / np.sqrt(20 + (Lpm - 50) ** 2)
    Sc, Sh = 1 + 0.045 * Cpm, 1 + 0.015 * Cpm * T
    Rt = -np.sin(np.radians(2 * dth)) * Rc
    return float(np.sqrt((dLp / Sl) ** 2 + (dCp / Sc) ** 2 + (dHp / Sh) ** 2 + Rt * (dCp / Sc) * (dHp / Sh)))


def colours(counts):
    keys = list(counts)
    if not keys:
        return None, None
    rgb = np.array([[int(k[i:i + 2], 16) for i in (1, 3, 5)] for k in keys], dtype=float)
    n = np.array([counts[k] for k in keys], dtype=float)
    return rgb, n


def dominant(counts, k=3):
    rgb, n = colours(counts)
    if rgb is None:
        return None
    if len(rgb) <= k:
        return tuple(int(v) for v in rgb[np.argmax(n)])
    L = lab(rgb)
    # Start from the heaviest colours that stand apart (15 or more in Lab), then twelve rounds.
    order = np.argsort(-n)
    centres = [L[order[0]]]
    for i in order[1:]:
        if len(centres) == k:
            break
        if min(np.linalg.norm(L[i] - c) for c in centres) > 15:
            centres.append(L[i])
    centres = np.array(centres)
    for _ in range(12):
        d = np.linalg.norm(L[:, None, :] - centres[None, :, :], axis=2)
        which = np.argmin(d, axis=1)
        for j in range(len(centres)):
            m = which == j
            if m.any():
                centres[j] = (L[m] * n[m, None]).sum(0) / n[m].sum()
    weight = [n[which == j].sum() for j in range(len(centres))]
    j = int(np.argmax(weight))
    m = which == j
    mean = (rgb[m] * n[m, None]).sum(0) / n[m].sum()
    return tuple(int(round(v)) for v in mean)


def light(counts, share=0.05):
    rgb, n = colours(counts)
    if rgb is None:
        return None
    lum = rgb @ np.array([0.2126, 0.7152, 0.0722])
    order = np.argsort(-lum)
    want = n.sum() * share
    took, acc, wsum = 0.0, np.zeros(3), 0.0
    for i in order:
        w = min(n[i], want - took)
        acc += rgb[i] * w
        wsum += w
        took += w
        if took >= want:
            break
    return tuple(int(round(v)) for v in acc / wsum)


def merged(*maps):
    out = {}
    for m in maps:
        for k, v in m.items():
            out[k] = out.get(k, 0) + v
    return out


def read(path):
    places = {}
    for line in open(path):
        if not line.strip():
            continue
        p = json.loads(line)
        level, _, rest = p["name"].partition("-")
        kind = rest.split("-")[0]
        if kind not in ("start", "middle"):
            continue
        c = p["counts"]
        places[(level, kind)] = {"sky": dominant(c["sky"]), "far": dominant(merged(c["far"], c["mid"])), "street": dominant(c["street"]), "light": light(c["whole"])}
    return places


def hexof(c):
    return "#%02x%02x%02x" % c if c else "-"


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    thumbs = dict(a.split("=", 1)[1].split(":", 1) for a in sys.argv[1:] if a.startswith("--thumbs="))
    out, sets = args[0], [a.split("=", 1) for a in args[1:]]
    CW, GAP, LGAP, RH, TH, LABEL = 26, 6, 20, 34, 40, 64
    small, big = font(11), font(13)
    levels = LINE1 + LINE2 + ENCORE
    xs, x = {}, LABEL
    for i, l in enumerate(levels):
        if l in (LINE2[0], ENCORE[0]):
            x += LGAP
        xs[l] = x
        x += 2 * CW + GAP
    width = x + 6
    one = 36 + (TH + 4 if thumbs else 0) + len(ROWS) * RH + 10
    sheet = Image.new("RGB", (width, 6 + one * len(sets)), (32, 32, 34))
    d = ImageDraw.Draw(sheet)
    tsv = ["label\tlevel\tplace\t" + "\t".join(ROWS)]
    near = ["label\tlevel\tnext\tsky apart\tfar apart"]
    for s, (label, path) in enumerate(sets):
        places = read(path)
        y0 = 6 + s * one
        d.text((6, y0 + 2), label, fill=(240, 240, 240), font=big)
        for name, first in (("line 1", LINE1[0]), ("line 2", LINE2[0]), ("the encore", ENCORE[0])):
            d.text((xs[first], y0 + 2), name, fill=(170, 170, 170), font=small)
        for l in levels:
            d.text((xs[l], y0 + 18), SHORT[l], fill=(225, 225, 225), font=small)
        y = y0 + 36
        if thumbs.get(label):
            folder = thumbs[label]
            for l in levels:
                f = next((f for f in sorted(os.listdir(folder)) if f.startswith(f"{l}-middle") and f.endswith(".png")), None)
                if not f:
                    continue
                im = Image.open(os.path.join(folder, f)).convert("RGB")
                W, H = im.size
                bar = int(H * 0.2) if W > H else int(H * 0.1)
                im = im.crop((0, bar, W, H)).resize((2 * CW, TH), Image.LANCZOS)
                sheet.paste(im, (xs[l], y))
            y += TH + 4
        for r, row in enumerate(ROWS):
            d.text((6, y + r * RH + 9), row, fill=(200, 200, 200), font=small)
            for l in levels:
                for j, kind in enumerate(("start", "middle")):
                    c = places.get((l, kind), {}).get(row)
                    if c:
                        d.rectangle([xs[l] + j * CW, y + r * RH, xs[l] + (j + 1) * CW - 1, y + (r + 1) * RH - 2], fill=c)
        for l in levels:
            for kind in ("start", "middle"):
                p = places.get((l, kind), {})
                tsv.append(f"{label}\t{l}\t{kind}\t" + "\t".join(hexof(p.get(row)) for row in ROWS))
        # Neighbours on a line: how far apart their skies and their far colours stand (the larger of start's and middle's distance).
        for line in (LINE1, LINE2):
            for a, b in zip(line, line[1:]):
                far = lambda row: max((de2000(places[(a, k)][row], places[(b, k)][row]) for k in ("start", "middle") if places.get((a, k), {}).get(row) and places.get((b, k), {}).get(row)), default=float("nan"))
                near.append(f"{label}\t{a}\t{b}\t{far('sky'):.1f}\t{far('far'):.1f}")
    sheet.save(out)
    open(os.path.splitext(out)[0] + ".tsv", "w").write("\n".join(tsv) + "\n")
    open(os.path.splitext(out)[0] + "-neighbours.tsv", "w").write("\n".join(near) + "\n")
    print(out, sheet.size)


if __name__ == "__main__":
    main()
