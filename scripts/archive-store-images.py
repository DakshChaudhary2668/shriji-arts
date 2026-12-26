"""Archive the public image library and informational pages; no private/action routes."""
import hashlib
import importlib.util
import json
import re
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import urlparse
sys.dont_write_bytecode = True
spec = importlib.util.spec_from_file_location("catalogue_refresh", Path(__file__).with_name("refresh-catalogue.py"))
catalogue = importlib.util.module_from_spec(spec)
spec.loader.exec_module(catalogue)
ROOT, CACHE, HOST = catalogue.ROOT, catalogue.CACHE, catalogue.HOST


def main():
    assets = json.loads((ROOT / "docs/catalogue-assets.json").read_text())["assets"]
    imported = {asset["source"]: asset["path"] for asset in assets}
    library = []
    # The API advertises its page count in headers. A page can contain fewer than 100
    # records, so a short page is not a reliable end-of-pagination signal.
    headers = (CACHE / "media.headers").read_text()
    page_count = int(re.findall(r"^x-wp-totalpages:\s*(\d+)", headers, re.M | re.I)[-1])
    reported_total = int(re.findall(r"^x-wp-total:\s*(\d+)", headers, re.M | re.I)[-1])
    for page in range(1, page_count + 1):
        response = json.loads(catalogue.fetch(f"{HOST}/wp-json/wp/v2/media?media_type=image&per_page=100&page={page}", CACHE / f"media-page-{page}.json"))
        assert isinstance(response, list)
        library.extend(response)
    assert len({item["id"] for item in library}) == len(library)

    def archive(item):
        source = item["source_url"]
        if source in imported:
            return {"id": item["id"], "source": source, "path": imported[source], "role": "product original", "alt": item["alt_text"]}
        suffix = Path(urlparse(source).path).suffix.lower()
        data = catalogue.fetch(source, CACHE / "site-images" / f"{item['id']}{suffix}")
        if item["mime_type"] not in ["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"]:
            return {"id": item["id"], "source": source, "path": str((CACHE / "site-images" / f"{item['id']}{suffix}").relative_to(ROOT)), "role": "archived only; not published", "sha256": hashlib.sha256(data).hexdigest()}
        destination = ROOT / "public/images/store" / f"{item['id']}{suffix}"
        destination.parent.mkdir(parents=True, exist_ok=True)
        destination.write_bytes(data)
        return {"id": item["id"], "source": source, "path": "/" + str(destination.relative_to(ROOT / "public")), "alt": item["alt_text"], "width": item["media_details"].get("width"), "height": item["media_details"].get("height"), "sha256": hashlib.sha256(data).hexdigest(), "role": "public source library; not automatically used in storefront"}

    with ThreadPoolExecutor(max_workers=3) as pool:
        manifest = list(pool.map(archive, library))
    # Only reviewed, public informational routes; never account/cart/action URLs.
    pages = ["/", "/shop/", "/about-us/", "/contact-us/", "/bulk-orders/", "/gst-information/", "/cancellation-return-policy/", "/return-and-refund-policy/", "/terms-condition/", "/privacy-page/"]
    for path in pages:
        name = path.strip("/") or "home"
        catalogue.fetch(HOST + path, CACHE / "pages" / f"{name}.html")
    (ROOT / "docs/store-image-library.json").write_text(json.dumps({"fetchedAt": catalogue.STAMP, "endpoint": HOST + "/wp-json/wp/v2/media?media_type=image&per_page=100", "reportedTotal": reported_total, "total": len(library), "pages": page_count, "assets": manifest, "informationalPages": [HOST + p for p in pages], "missing": [], "limitations": [f"API headers report {reported_total} items but the public responses expose {len(library)} unique records. Only public records are archived; the discrepancy is unresolved."]}, ensure_ascii=False, indent=2) + "\n")
    print(f"Archived {len(manifest)} public image-library records and {len(pages)} informational pages")


if __name__ == "__main__":
    main()
