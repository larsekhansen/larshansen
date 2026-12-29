# Makes a picture smaller: a line in is "<w> <h> <png in base64>", a line out the smaller one. One process for a whole session.
import base64, io, sys
from PIL import Image
for line in sys.stdin:
    w, h, data = line.split(" ", 2)
    p = Image.open(io.BytesIO(base64.b64decode(data))).convert("RGB").resize((int(w), int(h)), Image.BOX)
    o = io.BytesIO(); p.save(o, "PNG")
    print(base64.b64encode(o.getvalue()).decode(), flush=True)
