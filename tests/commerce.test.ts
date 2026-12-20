import test from "node:test";
import assert from "node:assert/strict";
import { products } from "../src/data/catalogue";
import {
  filterProducts,
  formatMoney,
  resolveLines,
  subtotalOf,
  cataloguePage,
  subcategoryHref,
} from "../src/lib/commerce";
import { shippingSchema } from "../src/lib/validation";
import { checkoutService } from "../src/lib/services";
test("persisted store imports safely without browser storage", async () => {
  const { useCommerce } = await import("../src/stores/commerce");
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(useCommerce.getState().hydrated, false);
  assert.deepEqual(useCommerce.getState().cart, []);
});
test("catalogue pagination accepts whole pages and deity links retain filters", () => {
  for (const value of ["1.5", "NaN", "Infinity", "garbage", undefined])
    assert.equal(cataloguePage(value, 3), 1);
  assert.equal(cataloguePage("99", 3), 3);
  assert.equal(cataloguePage("-1", 3), 1);
  assert.equal(cataloguePage("2", 3), 2);
  const href = subcategoryHref(
    "/collections/spiritual",
    { max: "800", material: "resin", sort: "price-asc", page: "2" },
    "Hanuman",
  );
  const params = new URL(href, "https://example.com").searchParams;
  assert.equal(params.get("max"), "800");
  assert.equal(params.get("sort"), "price-asc");
  assert.equal(params.get("material"), "resin");
  assert.equal(params.get("sub"), "Hanuman");
  assert.equal(params.has("page"), false);
  assert.equal(
    subcategoryHref("/shop", { sub: "Hanuman", page: "2" }),
    "/shop",
  );
});
test("money uses verified catalogue prices and integer paise", () => {
  const cart = [
    { productId: "3871", variantId: "standard", quantity: 2 },
    { productId: "3617", variantId: "standard", quantity: 1 },
  ];
  assert.equal(subtotalOf(cart), 289700);
  assert.equal(formatMoney(289700), "₹2,897");
  assert.equal(resolveLines(cart)[0].unitPrice, 49900);
});
test("rejects unknown products, unavailable variants and invalid quantities", () => {
  for (const line of [
    { productId: "missing", variantId: "standard", quantity: 1 },
    { productId: "3871", variantId: "invented", quantity: 1 },
    { productId: "3871", variantId: "standard", quantity: -1 },
    { productId: "3871", variantId: "standard", quantity: 1.5 },
    { productId: "3871", variantId: "standard", quantity: 100 },
  ])
    assert.equal(resolveLines([line]).length, 0);
});
test("filters and sorts without mutating the catalogue", () => {
  const original = products.map((p) => p.id);
  const result = filterProducts(
    new URLSearchParams({ q: "Hanuman", max: "800", sort: "price-asc" }),
  );
  assert.ok(result.length > 0);
  assert.ok(
    result.every(
      (p) => p.name.toLowerCase().includes("hanuman") && p.price <= 80000,
    ),
  );
  assert.ok(result.every((p, i) => !i || p.price >= result[i - 1].price));
  assert.deepEqual(
    products.map((p) => p.id),
    original,
  );
  assert.equal(
    filterProducts(new URLSearchParams({ q: "not-a-real-piece" })).length,
    0,
  );
});
const shipping = {
  name: "Demo Shopper",
  email: "demo@example.com",
  phone: "9876543210",
  pincode: "201301",
  city: "Noida",
  state: "Uttar Pradesh",
  address: "Example address for preview",
};
test("shipping validation rejects malformed trust-boundary input", () => {
  assert.equal(shippingSchema.safeParse(shipping).success, true);
  for (const invalid of [
    { phone: "123" },
    { pincode: "000000" },
    { email: "invalid" },
    { name: " " },
    { address: "x" },
  ])
    assert.equal(
      shippingSchema.safeParse({ ...shipping, ...invalid }).success,
      false,
    );
});
test("mock checkout creates only a demo order and rejects an invalid cart", async () => {
  const order = await checkoutService.createDemoOrder(
    [{ productId: "3871", variantId: "standard", quantity: 2 }],
    shipping,
  );
  assert.equal(order.mode, "demo");
  assert.match(order.id, /^DEMO-/);
  assert.equal(order.total, 99800);
  assert.equal(order.items[0].unitPrice, 49900);
  assert.equal("email" in order, false);
  assert.equal("address" in order, false);
  await assert.rejects(() => checkoutService.createDemoOrder([], shipping));
});
