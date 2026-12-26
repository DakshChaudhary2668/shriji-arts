"""Read the authorized public WooCommerce catalogue; preserve original image pixels.

Run from the repository root. Uses Python's standard library and installed Pillow.
No cart, account or payment endpoint is called. Raw originals remain under tmp/.
"""
import hashlib
import html
import io
import json
import re
import time
import urllib.request
import xml.etree.ElementTree as ET
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
CACHE = ROOT / "tmp/store-refresh"
CACHE.mkdir(parents=True, exist_ok=True)
HOST = "https://shrijiart.com"
STAMP = datetime.now(timezone.utc).isoformat()


def fetch(url, path):
    assert urlparse(url).hostname == "shrijiart.com", "Only the authorized host is allowed"
    if path.exists():
        return path.read_bytes()
    for attempt in range(3):
        try:
            request = urllib.request.Request(url, headers={"User-Agent": "ShrijiArt-Catalogue-Refresh/1.0"})
            with urllib.request.urlopen(request, timeout=45) as response:
                assert urlparse(response.url).hostname == "shrijiart.com"
                data = response.read()
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(data)
            return data
        except Exception:
            if attempt == 2:
                raise
            time.sleep(attempt + 1)


class Text(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.parts = []

    def handle_data(self, data):
        self.parts.append(data)


def plain(source):
    parser = Text()
    parser.feed(source)
    return re.sub(r"\s+", " ", " ".join(parser.parts)).strip()


def paragraphs(source):
    blocks = re.split(r"</(?:p|li|tr)>|<br\s*/?>", source, flags=re.I)
    return [text for block in blocks if (text := plain(block))]


def field(blocks, name):
    for block in blocks:
        match = re.match(rf"^{name}\s*[:：]\s*(.+)$", block, re.I)
        if match:
            return match.group(1).strip()
    return None


def unique_gallery(paths, assets):
    seen = set()
    gallery = []
    for path in paths:
        key = assets[path]["pixelSha256"]
        if key not in seen:
            seen.add(key)
            gallery.append(path)
    return gallery


def product_record(source, local_images, old):
    name = html.unescape(source["name"])
    description = paragraphs(source["short_description"])
    details = paragraphs(source["description"])
    # The yellow Monk listing has a copied red-product sentence. Retain the raw
    # source in the archive, but omit that contradictory sentence from the UI.
    if source["id"] == 3632:
        description = [block for block in description if not re.search(r"\bred\b", block, re.I)]
        details = [block for block in details if not re.search(r"\bred\b", block, re.I)]
    blocks = description + details
    material = field(blocks, "Material")
    if not material:
        material = next((word.title() for word in ["marble dust", "polyresin", "resin"] if word in name.lower()), None)
    if material and len(material) > 100:
        material = None
    size = field(blocks, "(?:Size|Product Dimensions|Dimensions|Height)")
    if size and len(size) > 120:
        size = None
    # Keep known, explicitly transcribed dimensions when the source uses prose.
    if not size and old:
        size = old.get("size")
    cats = [c["name"].lower() for c in source["categories"]]
    mappings = {"spiritual": "spiritual", "home decor": "home-decor", "gift": "gifting", "car dashboard": "car-dashboard", "hanuman ji": "hanuman"}
    categories = list(dict.fromkeys(mappings[c] for c in cats if c in mappings))
    subcategories = {"krishan ji": "Krishna", "ganesh ji": "Ganesh", "hanuman ji": "Hanuman", "shiv ji": "Shiva", "buddha": "Buddha", "lakshmi ji": "Lakshmi"}
    sub = next((subcategories[c] for c in cats if c in subcategories), "Other")
    deities = list(dict.fromkeys(subcategories[c] for c in cats if c in subcategories))
    assert source["prices"]["currency_code"] == "INR"
    assert source["prices"]["currency_minor_unit"] == 2
    price = int(source["prices"]["price"])
    assert price >= 0 and source["type"] == "simple", "Variable products require an explicit variant import"
    pack = "Set of two" if re.search(r"set of 2|pack of 2|\bpair\b", name, re.I) else "Set of three" if re.search(r"set of 3", name, re.I) else "Single piece" if re.search(r"\bsingle\b", name, re.I) else "Standard"
    short = old["shortName"] if old else name.split("|")[0].strip()
    short_overrides = {"3678": "Seven Running Horses", "3713": "Ashirwad Orange Hanuman Ji", "3112": "Marble Dust Lakshmi Mata", "3823": "Royal Elephant Set of Two", "3680": "Barahsingha Deer Pair"}
    return {
        "id": str(source["id"]), "slug": source["slug"], "name": name,
        "shortName": short_overrides.get(str(source["id"]), short), "sku": source["sku"] or None,
        "price": price, "images": local_images,
        "description": " ".join(description) or plain(source["description"]),
        "descriptionParagraphs": description, "detailParagraphs": details,
        "details": " ".join(details), "material": material, "size": size,
        "care": list(dict.fromkeys(re.sub(r"^.*?Care Instruction\s*:\s*", "", b, flags=re.I) for b in blocks if re.search(r"wipe|clean gently|keep away|handle carefully", b, re.I) and len(b) < 300)),
        "categories": categories, "subcategory": sub, "deities": deities,
        "available": bool(source["is_in_stock"] and source["is_purchasable"]),
        "variants": [{"id": "standard", "label": pack, "price": price, "image": local_images[0]}],
        "optionLabel": "Pack" if pack != "Standard" else "Design",
        "source": source["permalink"], "verifiedAt": STAMP[:10],
    }


def import_image(item):
    source, asset_id, product_ids = item
    suffix = Path(urlparse(source).path).suffix.lower()
    data = fetch(source, CACHE / "originals" / f"{asset_id}{suffix}")
    original = Image.open(io.BytesIO(data))
    image = ImageOps.exif_transpose(original)
    image = image.convert("RGBA" if "A" in image.getbands() or "transparency" in image.info else "RGB")
    destination = ROOT / "public/images/products" / f"original-{asset_id}.webp"
    destination.parent.mkdir(parents=True, exist_ok=True)
    native_destination = destination.with_suffix(suffix)
    processing = "native-size lossless WebP; decoded pixels identical"
    # Lossless native-size export: no upscaling, cropping, sharpening or generated pixels.
    if native_destination != destination and native_destination.exists() and native_destination.read_bytes() == data and original.getexif().get(274, 1) == 1:
        destination = native_destination
        processing = "byte-identical native original; responsive optimization by Next Image"
    elif not destination.exists():
        image.save(destination, "WEBP", lossless=True, method=6)
    decoded = Image.open(destination).convert(image.mode)
    assert image.tobytes() == decoded.tobytes(), f"Pixel mismatch: {asset_id}"
    if destination.suffix == ".webp" and suffix in [".jpg", ".jpeg", ".png"] and len(data) < destination.stat().st_size and original.getexif().get(274, 1) == 1:
        # Keep already efficient originals; Next Image supplies responsive AVIF/WebP.
        destination.unlink()
        destination = destination.with_suffix(suffix)
        destination.write_bytes(data)
        processing = "byte-identical native original; responsive optimization by Next Image"
    return {"source": source, "path": "/" + str(destination.relative_to(ROOT / "public")),
            "sourceSha256": hashlib.sha256(data).hexdigest(), "width": image.width, "height": image.height,
            "pixelSha256": hashlib.sha256(image.convert("RGBA").tobytes()).hexdigest(),
            "sourceBytes": len(data), "exportBytes": destination.stat().st_size, "productIds": sorted(product_ids),
            "processing": processing, "rights": "User-authorized existing brand catalogue"}


def main():
    raw = json.loads(fetch(HOST + "/wp-json/wc/store/v1/products?per_page=100&page=1", CACHE / "products-page-1.json"))
    assert isinstance(raw, list) and raw
    page2 = json.loads(fetch(HOST + "/wp-json/wc/store/v1/products?per_page=10&page=2", CACHE / "pagination-check.json"))
    assert [p["id"] for p in page2] == [p["id"] for p in raw[10:20]]
    sitemap = ET.fromstring(fetch(HOST + "/wp-sitemap-posts-product-1.xml", CACHE / "product-sitemap.xml"))
    urls = {el.text for el in sitemap.iter() if el.tag.endswith("}loc")}
    assert urls == {p["permalink"] for p in raw}, "Sitemap/API mismatch; do not silently import a partial catalogue"
    images = {}
    for product in raw:
        assert product["images"], f"Product {product['id']} has no source image"
        for image in product["images"]:
            entry = images.setdefault(image["src"], [image["src"], str(image["id"]), set()])
            entry[2].add(str(product["id"]))
    sample = list(images.values())[:5]
    manifest = [import_image(item) for item in sample]
    print("Validated five original image exports", flush=True)
    with ThreadPoolExecutor(max_workers=4) as pool:
        for index, asset in enumerate(pool.map(import_image, list(images.values())[5:]), 6):
            manifest.append(asset)
            if index % 25 == 0:
                print(f"Imported {index}/{len(images)} originals", flush=True)
    mapping = {a["source"]: a["path"] for a in manifest}
    by_path = {asset["path"]: asset for asset in manifest}
    old = {p["id"]: p for p in json.loads((ROOT / "src/data/catalogue.json").read_text())}
    records = [product_record(p, unique_gallery([mapping[i["src"]] for i in p["images"]], by_path), old.get(str(p["id"]))) for p in raw]
    # Preserve the existing homepage ordering; append every newly discovered product.
    order = list(old)
    records.sort(key=lambda p: order.index(p["id"]) if p["id"] in order else len(order) + next(i for i, r in enumerate(raw) if str(r["id"]) == p["id"]))
    (ROOT / "src/data/catalogue.json").write_text(json.dumps(records, ensure_ascii=False, indent=2) + "\n")
    (ROOT / "docs/catalogue-source.json").write_text(json.dumps({"fetchedAt": STAMP, "endpoint": HOST + "/wp-json/wc/store/v1/products?per_page=100&page=1", "products": raw}, ensure_ascii=False, indent=2) + "\n")
    (ROOT / "docs/catalogue-assets.json").write_text(json.dumps({"fetchedAt": STAMP, "products": len(records), "sourceImageReferences": sum(len(p["images"]) for p in raw), "imageReferences": sum(len(p["images"]) for p in records), "duplicateGalleryReferencesRemoved": sum(len(p["images"]) for p in raw) - sum(len(p["images"]) for p in records), "assets": manifest, "missing": []}, indent=2) + "\n")
    print(f"Imported {len(records)} products; {len(manifest)} unique original images; sitemap and pagination validated", flush=True)


if __name__ == "__main__":
    main()
