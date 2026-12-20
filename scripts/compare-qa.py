"""Build direct PDF comparisons from the captured browser renders."""
from pathlib import Path
from PIL import Image, ImageDraw
import html, sys
prefix = (sys.argv[1] + "-") if len(sys.argv) > 1 else ""
assert not prefix or prefix.replace("-", "").isalnum()
root=Path('test-results/visual-qa'); out=root/(prefix+'comparisons');out.mkdir(exist_ok=True)
names=['01-home','02-collection','03-product','04-cart','05-checkout','06-confirmation','07-account','08-about']
for i,name in enumerate(names,1):
 for stage in ['before','after']:
  ref=Image.open(f'tmp/pdfs/screen-{i}.png').convert('RGB'); live=Image.open(root/(prefix+stage)/f'{name}-1440.png').convert('RGB')
  ref=ref.resize((720,round(ref.height*720/ref.width)));live=live.resize((720,round(live.height*.5)))
  canvas=Image.new('RGB',(1440,max(ref.height,live.height)+35),'#eee8dc');canvas.paste(ref,(0,35));canvas.paste(live,(720,35));d=ImageDraw.Draw(canvas);d.text((15,10),'APPROVED PDF',(0,0,0));d.text((735,10),stage.upper(),(0,0,0));canvas.save(out/f'{name}-{stage}.png')
sections=[]
for name in names:
 sections.append(f'''<section id="{name}"><h2>{html.escape(name[3:].title())}</h2><p>Desktop: approved PDF on the left, corrected implementation on the right. Actual products, logo and preview disclosures intentionally replace illustrative content.</p><a href="{prefix}comparisons/{name}-after.png"><img class="compare" loading="lazy" src="{prefix}comparisons/{name}-after.png" alt="{name} desktop comparison"></a><details><summary>Before correction</summary><img class="compare" loading="lazy" src="{prefix}comparisons/{name}-before.png" alt="{name} before correction"></details><div class="mobile"><figure><figcaption>390px mobile, first screen</figcaption><a href="{prefix}after/{name}-390-viewport.png"><img loading="lazy" src="{prefix}after/{name}-390-viewport.png" alt="{name} mobile viewport"></a></figure><p><a href="{prefix}after/{name}-390.png">Full mobile page</a><br><a href="{prefix}after/{name}-1440.png">Full desktop page</a></p></div></section>''')
(root/(prefix+'index.html')).write_text('''<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Shriji Art visual verification</title><style>:root{color-scheme:light}body{margin:0;background:#f3ebdd;color:#211d16;font:16px/1.5 system-ui}header,section{max-width:1440px;margin:auto;padding:32px 24px}header{position:sticky;top:0;background:#f3ebdd;border-bottom:1px solid #d9c4a8;z-index:1}h1{font-size:25px;margin:0 0 12px}h2{font-size:28px}nav{display:flex;gap:20px;flex-wrap:wrap}a{color:inherit}img{max-width:100%;height:auto;display:block}.compare{width:100%;border:1px solid #d9c4a8}section{border-bottom:1px solid #d9c4a8;scroll-margin-top:130px}details{margin-block:20px}summary{cursor:pointer;padding:12px}.mobile{display:flex;gap:30px;margin-top:25px}.mobile figure{margin:0;max-width:390px}.mobile figcaption{margin-bottom:12px}</style><header><h1>Shriji Art: PDF comparison and mobile verification</h1><nav>'''+''.join(f'<a href="#{n}">{n[3:].title()}</a>'for n in names)+'''</nav></header><main>'''+''.join(sections)+'''</main></html>''')
assert len(list((root/(prefix+'after')).glob('*-1440.png')))==8
assert len(list((root/(prefix+'after')).glob('*-390.png')))==8
print('Eight direct PDF comparisons and sixteen final full-page captures indexed in',root/(prefix+'index.html'))
