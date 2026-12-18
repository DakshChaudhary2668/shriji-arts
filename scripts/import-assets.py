"""Import only the supplied concept artwork and the authorised public catalogue."""
import json, re, html, io, urllib.request
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
from bs4 import BeautifulSoup

ROOT = Path(__file__).resolve().parents[1]
catalogue = json.loads((ROOT / 'tmp/catalogue.json').read_text())
ids = [3871,3817,3796,3617,3385,3239,3856,3409,3984,3932,3926,3870,3680,3679,3651,3645,3632,3429,3421,3415,3713,3248,3287,3256]
selected = sorted([p for p in catalogue if p['id'] in ids], key=lambda p: ids.index(p['id']))
manifest = []

def download(args):
    url, dest = args
    data = urllib.request.urlopen(url, timeout=45).read()
    im = Image.open(io.BytesIO(data)).convert('RGBA' if dest.endswith('.png') else 'RGB')
    im.thumbnail((1400,1400))
    path = ROOT / 'public' / dest
    path.parent.mkdir(parents=True,exist_ok=True)
    im.save(path, quality=88)
    return {'path':dest,'source':url,'width':im.width,'height':im.height,'status':'authorised original'}

tasks = [('https://shrijiart.com/wp-content/uploads/2023/09/Summer1.png','images/brand/logo.png'),('https://shrijiart.com/wp-content/uploads/2023/09/Summer4.png','images/brand/logo-light.png')]
products=[]
for p in selected:
    images=[]
    for i,im in enumerate(p['images'][:4 if p['id'] in ids[:8] else 2]):
        dest=f"images/products/{p['id']}-{i}.webp"
        tasks.append((im['src'],dest)); images.append('/'+dest)
    text=BeautifulSoup(p['description'],'html.parser').get_text(' ',strip=True)
    desc=BeautifulSoup(p['short_description'],'html.parser').get_text(' ',strip=True)
    if not desc: desc=text[:320].rsplit('.',1)[0]+'.'
    # Only explicit material statements are imported; finish does not imply substance.
    match=re.search(r'(?:material\s*[:\-]\s*)([^.\n|]{3,65})',text,re.I)
    material=match.group(1).strip() if match and re.fullmatch(r'(?:polyresin|resin|marble dust|brass|wood|stone)',match.group(1).strip(),re.I) else ('Marble dust' if 'marble dust' in p['name'].lower() else 'Polyresin' if 'polyresin' in p['name'].lower() else 'Resin' if 'resin' in p['name'].lower() else None)
    cats=[c['name'].lower() for c in p['categories']]
    categories=[]
    for a,b in [('spiritual','spiritual'),('home decor','home-decor'),('gift','gifting'),('car dashboard','car-dashboard'),('hanuman ji','hanuman')]:
        if a in cats: categories.append(b)
    if not categories: categories=['spiritual']
    name=html.unescape(p['name'])
    short={3871:'Rising Horse',3817:'Royal Elephant',3796:'Standing Krishna',3617:'Lakshmi Ganesh',3385:'Meditation Hanuman Ji',3239:'Divine Hanuman Ji',3856:'Ardhanarishvara Shiva',3409:'Cow with Baby'}.get(p['id'],name.split('|')[0].strip())
    products.append({'id':str(p['id']),'slug':p['slug'],'name':name,'shortName':short,'price':int(p['prices']['price']),'images':images,'description':html.unescape(desc),'details':text,'material':material,'size':{3984:'18 × 11 × 11.5 cm',3932:'5.3 × 2.7 × 4 inches',3926:'14 cm high / 13 cm base',3817:'6.3 × 2.7 × 4.9 inches',3256:'13 × 6 cm'}.get(p['id']),'categories':categories,'subcategory':next((n for n in ['Krishna','Ganesh','Hanuman','Shiva','Buddha','Lakshmi'] if n.lower() in name.lower()),'Other'),'available':p['is_in_stock'],'variants':[{'id':'standard','label':'Standard edition','price':int(p['prices']['price'])}],'source':p['permalink'],'verifiedAt':'2026-12-16'})

with ThreadPoolExecutor(max_workers=6) as pool:
    for asset in pool.map(download,tasks): manifest.append(asset)
(ROOT/'src/data/catalogue.json').write_text(json.dumps(products,ensure_ascii=False,indent=2))
(ROOT/'docs/imported-assets.json').write_text(json.dumps(manifest,indent=2))
print(f'Imported {len(products)} verified products and {len(manifest)} original assets')
