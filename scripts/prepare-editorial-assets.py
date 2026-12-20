"""Export approved-reference generated masters into the existing editorial slots.

Requires Pillow. Originals stay in output/generated-images; no product or logo is read or changed.
"""
from pathlib import Path
import json
from PIL import Image

root = Path(__file__).resolve().parents[1]
masters = root / "output/generated-images"
exports = [
    ("hero/krishna", "krishna-wide", None),
    ("hero/about-krishna", "krishna-wide", None),
    ("hero/ganesh", "ganesh", None),
    ("hero/hanuman", "hanuman-landscape", None),
    ("hero/foliage", "krishna-wide", (0, 0, 240, 800)),
    ("collections/spiritual", "ganesh-category", None),
    ("collections/home-decor", "lotus", (450, 80, 1200, 1024)),
    ("collections/gifting", "gift", (150, 400, 1000, 1320)),
    ("collections/car-dashboard", "shiva", (230, 330, 1050, 1320)),
    ("editorial/hanuman", "hanuman-close", None),
    ("editorial/ganesh", "ganesh", (450, 0, 1536, 1024)),
    ("editorial/newsletter", "lotus", (0, 320, 1536, 1024)),
    ("editorial/confirmation-krishna", "krishna", (700, 0, 1550, 992)),
    ("editorial/commerce-floor", "commerce-floor", (0, 600, 2172, 724)),
    ("editorial/commerce-leaves", "commerce-floor", (1650, 0, 2172, 420)),
]
report = []
for name, source, box in exports:
    image = Image.open(masters / f"{source}.png").convert("RGB")
    native = image.size
    if box:
        assert 0 <= box[0] < box[2] <= image.width
        assert 0 <= box[1] < box[3] <= image.height
        image = image.crop(box)
    version = 3 if name in ["collections/spiritual", "editorial/commerce-floor", "editorial/ganesh"] else 2
    target = root / f"public/images/{name}-v{version}.webp"
    image.save(target, quality=92, method=6)
    report.append({"asset": str(target.relative_to(root)), "master": source,
                   "native": native, "crop": box, "exported": image.size,
                   "bytes": target.stat().st_size, "status": "AI-generated illustrative editorial art; not catalogue photography"})
assert len(report) == 15
(root / "docs/generated-assets.json").write_text(json.dumps(report, indent=2) + "\n")
print(f"Exported {len(report)} assets, {sum(row['bytes'] for row in report):,} bytes. No upscaling.")
