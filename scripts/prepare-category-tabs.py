"""Make small transparent category images from generated masters; never touch product/logo assets."""
from pathlib import Path
from PIL import Image
import json

root = Path(__file__).resolve().parents[1]
names = ["all", "krishna", "ganesh", "hanuman", "shiva", "buddha", "lakshmi"]
report = []
for name in names:
    source = root / f"output/generated-images/category-tabs/{name}.png"
    if not source.exists():
        continue
    image = Image.open(source).convert("RGBA")
    assert image.getchannel("A").getextrema() == (0, 255), name
    bounds = image.getbbox()
    assert bounds is not None
    crop = image.crop(bounds)
    assert min(crop.size) >= 144
    crop.thumbnail((144, 144), Image.Resampling.LANCZOS)
    canvas = Image.new("RGBA", (160, 160))
    canvas.alpha_composite(crop, ((160 - crop.width) // 2, (160 - crop.height) // 2))
    target = root / f"public/images/category-tabs/{name}-v1.webp"
    canvas.save(target, quality=94, method=6)
    report.append({"category": name, "source": str(source.relative_to(root)), "native": image.size,
                   "crop": bounds, "asset": str(target.relative_to(root)), "exported": canvas.size,
                   "display": [40, 40], "alpha": True, "bytes": target.stat().st_size,
                   "status": "Generated illustrative category art, not a product photograph"})
assert len(report) == 7, "All seven generated source images are required."
(root / "docs/category-tab-assets.json").write_text(json.dumps(report, indent=2) + "\n")
print(f"Prepared {len(report)}/7 transparent category assets ({sum(row['bytes'] for row in report):,} bytes)")
