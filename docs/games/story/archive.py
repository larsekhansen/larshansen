"""How often a phrase stands in the National Library of Norway's scanned books and newspapers: an ear that is not related to the writer.

    python3 archive.py phrases.txt      one phrase a line; prints books, newspapers, phrase

Send it common phrases, not the story. The scans have mistakes and are mostly older prose, so compare two ways of saying the same thing; a low number
alone proves nothing.
"""
import json,sys,urllib.parse,urllib.request
from concurrent.futures import ThreadPoolExecutor
def n(p):
    out=[]
    for mt in ('bøker','aviser'):
        u='https://api.nb.no/catalog/v1/items?'+urllib.parse.urlencode({'q':f'"{p}"','searchType':'FULL_TEXT_SEARCH','size':1,'filter':f'mediatype:{mt}'})
        try: out.append(json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'python'}),timeout=20))['page']['totalElements'])
        except Exception as e: out.append(str(e)[:40])
    return p,out
ps=[l.strip() for l in open(sys.argv[1],encoding='utf8') if l.strip()]
with ThreadPoolExecutor(4) as x:
    for p,o in x.map(n,ps): print(f'{str(o[0]):>9} {str(o[1]):>9}  {p}')
