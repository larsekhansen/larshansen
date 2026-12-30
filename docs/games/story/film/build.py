import json,sys
S=sys.argv[1]; sp={**json.load(open(S+'/sprites.json')),**json.load(open(S+'/sprites2.json'))}; film=open(S+'/film.js',encoding='utf8').read()
import re
used=[k for k in sp if re.search(r'"%s"'%re.escape(k),film)]
keep={}
for k in used:
    v=dict(sp[k]); keep[k]={'x':v['x'],'y':v['y'],'w':v['w'],'h':v['h'],'ink':v['ink'],'runs':v['runs']}
p=open(S+'/page.html',encoding='utf8').read().replace('/*SPRITES*/',json.dumps(keep,separators=(',',':'))).replace('/*FILM*/',film).replace('REPO',sys.argv[2])
import os; os.makedirs(S+'/site',exist_ok=True); open(S+'/site/index.html','w',encoding='utf8').write(p); print(len(p)//1024,'KB',used)
