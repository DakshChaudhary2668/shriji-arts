import test from "node:test";
import assert from "node:assert/strict";
import { studioGeometry } from "../src/lib/product-photo";
import assets from "../src/data/product-studio.json";
import { products } from "../src/data/catalogue";
import maskAudit from "../docs/product-studio-assets.json";
import { existsSync, readFileSync } from "node:fs";

test("every studio view uses an original photo belonging to that product and an aligned mask", () => {
  assert.equal(Object.keys(assets).length, products.length);
  for (const product of products) {
    const asset = (
      assets as Record<
        string,
        {
          source: string;
          mask: string;
          width: number;
          height: number;
          bounds: number[];
        }
      >
    )[product.id];
    assert.ok(asset, product.id);
    assert.ok(
      product.images.includes(asset.source),
      `${product.id}: source belongs to product`,
    );
    assert.ok(existsSync(`public${asset.source}`));
    const mask = readFileSync(`public${asset.mask}`);
    assert.equal(mask.subarray(8, 12).toString(), "WEBP");
    const master = maskAudit.find((entry) => entry.id === product.id)!;
    const maskRatio = master.width / master.height;
    assert.ok(
      Math.abs(asset.width / asset.height / maskRatio - 1) < 0.002,
      `${product.id}: mask stays aligned`,
    );
    assert.ok(asset.bounds.every((value) => value >= 0 && value <= 1));
    assert.ok(
      asset.bounds[2] > asset.bounds[0] && asset.bounds[3] > asset.bounds[1],
    );
  }
});

test("studio framing fits portrait, landscape and offset products without stretching", () => {
  for (const [width, height, bounds] of [
    [1000, 1500, [0.2, 0.1, 0.8, 0.9]],
    [1500, 1000, [0.1, 0.2, 0.9, 0.8]],
    [1200, 1200, [0.4, 0.05, 0.9, 0.85]],
  ] as const) {
    const { scale, x, y } = studioGeometry(bounds, width, height);
    const rx = width / Math.max(width, height);
    const ry = height / Math.max(width, height);
    const productWidth = (bounds[2] - bounds[0]) * rx * scale;
    const productHeight = (bounds[3] - bounds[1]) * ry * scale;
    assert.ok(productWidth <= 0.800001 && productHeight <= 0.800001);
    assert.ok(Math.abs(Math.max(productWidth, productHeight) - 0.8) < 0.000001);
    assert.ok(
      Math.abs(((bounds[0] + bounds[2]) / 2 - 0.5) * rx + x / 100) < 0.000001,
    );
    const bottom = 0.5 + ((bounds[3] - 0.5) * ry + y / 100) * scale;
    assert.ok(
      Math.abs(bottom - 0.9) < 0.000001,
      "Product sits on the shared baseline",
    );
  }
});
