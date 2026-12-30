import json,sys,textwrap
from PIL import Image,ImageDraw,ImageFont
S=sys.argv[1]; m=json.load(open(S+'/out/meta.json')); W=4; f=ImageFont.truetype(S+'/font/v.ttf',22); fn=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',12)
a,b=int(sys.argv[2]),int(sys.argv[3]); m2=m[a:b]; im=Image.new('RGB',(W*486,((len(m2)+W-1)//W)*334),(13,10,24)); d=ImageDraw.Draw(im)
for n,x in enumerate(m2):
    ox,oy=(n%W)*486,(n//W)*334; p=Image.frombytes('RGB',(320,180),open(f'{S}/out/{a+n}.rgb','rb').read()).resize((480,270),0); im.paste(p,(ox,oy))
    for s in x['says']:
        w=d.textlength(s['t'],font=f); cx=ox+s['x']*4.8; cy=oy+s['y']*2.7; L=max(ox+2,min(ox+478-w-12,cx-w/2-6)); d.rectangle([L,cy,L+w+12,cy+24],fill='white',outline='black'); d.text((L+6,cy+2),s['t'],font=f,fill='black')
    for s in x['lines']: d.text((ox+s['x']*4.8,oy+s['y']*2.7),'\n'.join(textwrap.wrap(s['t'],44)),font=f,fill=(255,120,40))
    d.text((ox+4,oy+274),f"{x['T']:.0f}s {x['id']}\n"+'\n'.join(textwrap.wrap(x['note'] or '',68)),font=fn,fill=(230,230,240))
im.save(S+f'/look{a}.png'); print(im.size)
