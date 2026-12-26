"""Offline checks for source parsing, duplicate handling and image preservation."""
import importlib.util
import json
import sys
import unittest
from pathlib import Path

sys.dont_write_bytecode = True
spec = importlib.util.spec_from_file_location("refresh", Path(__file__).resolve().parents[1] / "scripts/refresh-catalogue.py")
refresh = importlib.util.module_from_spec(spec)
spec.loader.exec_module(refresh)


class CatalogueImportTests(unittest.TestCase):
    def test_field_alternatives_and_entities(self):
        self.assertEqual(refresh.field(["Height: 18 cm"], "(?:Size|Height)"), "18 cm")
        self.assertEqual(refresh.plain("<p>Gold &amp; white</p>"), "Gold & white")
        self.assertIsNone(refresh.field(["Crafted for your home"], "Material"))

    def test_only_exact_duplicate_pixels_are_removed(self):
        assets = {"a": {"pixelSha256": "same"}, "b": {"pixelSha256": "same"}, "c": {"pixelSha256": "different-angle"}}
        self.assertEqual(refresh.unique_gallery(["a", "b", "c"], assets), ["a", "c"])

    def test_unknown_material_is_not_fabricated(self):
        source = json.loads((refresh.ROOT / "docs/catalogue-source.json").read_text())["products"]
        horse = next(item for item in source if item["id"] == 3871)
        record = refresh.product_record(horse, ["/original.jpg"], None)
        self.assertIsNone(record["material"])
        self.assertEqual(record["price"], int(horse["prices"]["price"]))
        self.assertNotIn("Shown design", record["variants"][0]["label"])

    def test_all_exported_assets_retain_native_dimensions_and_pixel_hash(self):
        from PIL import Image
        manifest = json.loads((refresh.ROOT / "docs/catalogue-assets.json").read_text())
        for asset in manifest["assets"]:
            path = refresh.ROOT / "public" / asset["path"].lstrip("/")
            with Image.open(path) as image:
                self.assertEqual(image.size, (asset["width"], asset["height"]))
            self.assertEqual(len(asset["pixelSha256"]), 64)
        self.assertEqual(manifest["duplicateGalleryReferencesRemoved"], 1)


if __name__ == "__main__":
    unittest.main()
