"""look.py <picture.png> [columns] [x0,y0,x1,y1]: a picture in the terminal, two pixels to a character (the upper half block, its
colour above and the cell's below), in 24-bit colour; for looking at a picture over ssh with no screen (from-a-phone.md). Scaled to
`columns` wide (80 by default; a phone's terminal held upright is about 50). With a box, only that part of the picture, so a crop
can be looked at closely: look.py shot.png 60 0,300,390,600."""
import sys
from PIL import Image

if len(sys.argv) < 2:
    sys.exit("usage: python3 look.py <picture.png> [columns] [x0,y0,x1,y1]")
im = Image.open(sys.argv[1]).convert("RGB")
if len(sys.argv) > 3:
    im = im.crop(tuple(int(v) for v in sys.argv[3].split(",")))
cols = int(sys.argv[2]) if len(sys.argv) > 2 else 80
rows = max(1, round(im.height * cols / im.width / 2)) * 2
im = im.resize((cols, rows), Image.NEAREST if im.width <= cols * 2 else Image.BOX)
px = im.load()
ESC = "\x1b"
for y in range(0, rows, 2):
    line = []
    for x in range(cols):
        a, b = px[x, y], px[x, y + 1]
        line.append(f"{ESC}[38;2;{a[0]};{a[1]};{a[2]}m{ESC}[48;2;{b[0]};{b[1]};{b[2]}m▀")
    print("".join(line) + f"{ESC}[0m")
print(f"{sys.argv[1]}: {Image.open(sys.argv[1]).size[0]} x {Image.open(sys.argv[1]).size[1]}")
