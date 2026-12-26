"""Verify lossless mask delivery and original-photograph integrity."""
import hashlib
import json
import unittest
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]


class ProductStudioTests(unittest.TestCase):
    def test_masks_are_lossless_and_product_sources_unchanged(self):
        assets = json.loads((ROOT / 'docs/product-studio-assets.json').read_text())
        self.assertEqual(len(assets), 50)
        for asset in assets:
            with self.subTest(product=asset['id']):
                source = ROOT / 'public' / asset['original'].lstrip('/')
                self.assertEqual(hashlib.sha256(source.read_bytes()).hexdigest(), asset['sourceSha256'])
                with Image.open(ROOT / asset['master']) as master, Image.open(ROOT / 'public' / asset['mask'].lstrip('/')) as exported:
                    self.assertEqual(master.size, exported.size)
                    self.assertEqual(master.convert('RGB').tobytes(), exported.convert('RGB').tobytes())


if __name__ == '__main__':
    unittest.main()
