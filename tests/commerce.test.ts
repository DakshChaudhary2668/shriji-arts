import test from "node:test";
import assert from "node:assert/strict";
import { products } from "../src/data/catalogue";
import { productChoices, relatedProducts } from "../src/data/product-options";
import { readFileSync } from "node:fs";
import {
  filterProducts,
  formatMoney,
  resolveLines,
  subtotalOf,
  cataloguePage,
  subcategoryHref,
} from "../src/lib/commerce";
import { shippingSchema, bulkEnquirySchema } from "../src/lib/validation";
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
test("photo-led options retain real catalogue images and verified pack labels", () => {
  for (const product of products) {
    assert.equal(product.variants.length, 1);
    assert.equal(product.variants[0].id, "standard");
    assert.equal(product.variants[0].price, product.price);
    assert.ok(product.images.includes(product.variants[0].image!));
    assert.equal(
      resolveLines([
        { productId: product.id, variantId: "standard", quantity: 1 },
      ])[0].image,
      product.variants[0].image,
    );
  }
  assert.equal(
    products.find((p) => p.id === "3817")!.variants[0].label,
    "Single piece",
  );
  assert.equal(
    products.find((p) => p.id === "3680")!.variants[0].label,
    "Set of two",
  );
  assert.equal(
    products.find((p) => p.id === "3256")!.variants[0].label,
    "Set of three",
  );
});
test("full catalogue matches source identities, prices, stock and complete deduplicated galleries", () => {
  const source = JSON.parse(
    readFileSync("docs/catalogue-source.json", "utf8"),
  ) as {
    products: {
      id: number;
      permalink: string;
      prices: { price: string };
      is_in_stock: boolean;
      is_purchasable: boolean;
      images: { id: number }[];
    }[];
  };
  assert.equal(products.length, source.products.length);
  for (const raw of source.products) {
    const product = products.find((product) => product.id === String(raw.id));
    assert.ok(product, `Missing source product ${raw.id}`);
    assert.equal(product.price, Number(raw.prices.price));
    assert.equal(product.available, raw.is_in_stock && raw.is_purchasable);
    assert.equal(product.source, raw.permalink);
    assert.equal(new Set(product.images).size, product.images.length);
    assert.equal(
      product.images.length,
      raw.images.length - (raw.id === 3713 ? 1 : 0),
    );
  }
});
test("pack and colour choices point to real separately priced products", () => {
  const elephants = productChoices("3817")!;
  assert.equal(elephants.label, "Pack size");
  assert.deepEqual(
    elephants.options.map(({ product }) => [product.id, product.price]),
    [
      ["3817", 79900],
      ["3823", 139900],
    ],
  );
  assert.deepEqual(
    productChoices("3632")!.options.map(({ label }) => label),
    ["Yellow", "Red"],
  );
  assert.equal(productChoices("3871"), undefined);
  for (const { product } of elephants.options)
    assert.equal(
      resolveLines([
        { productId: product.id, variantId: "standard", quantity: 1 },
      ])[0].unitPrice,
      product.price,
    );
});
test("mixed deity listings appear in both Lakshmi and Ganesh filters", () => {
  for (const sub of ["Lakshmi", "Ganesh"])
    assert.ok(
      filterProducts(new URLSearchParams({ sub })).some(
        (product) => product.id === "3617",
      ),
    );
});
test("related recommendations exclude the selected product and its listed options", () => {
  const product = products.find((product) => product.id === "3984")!;
  const excluded = new Set(
    productChoices(product.id)!.options.map(({ product }) => product.id),
  );
  const related = relatedProducts(product);
  assert.ok(related.length > 0);
  assert.ok(related.every((candidate) => !excluded.has(candidate.id)));
  assert.equal(
    new Set(related.map((product) => product.id)).size,
    related.length,
  );
  assert.ok(
    related.every((candidate) =>
      candidate.categories.some((category) =>
        product.categories.includes(category),
      ),
    ),
  );
});
test("bulk enquiry rejects invalid quantities and incomplete contact details", () => {
  const enquiry = {
    name: "Demo Shopper",
    email: "demo@example.com",
    quantity: "25",
    message: "Please confirm the available configurations.",
  };
  assert.equal(bulkEnquirySchema.safeParse(enquiry).success, true);
  for (const quantity of ["0", "-1", "1.5", "2e3", "1000000", "twenty"])
    assert.equal(
      bulkEnquirySchema.safeParse({ ...enquiry, quantity }).success,
      false,
    );
  for (const invalid of [
    { name: " " },
    { email: "invalid" },
    { message: "short" },
  ])
    assert.equal(
      bulkEnquirySchema.safeParse({ ...enquiry, ...invalid }).success,
      false,
    );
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
test("frontend search matches real product words without requiring adjacent text", () => {
  assert.ok(
    filterProducts(new URLSearchParams({ q: "seven horses" })).some(
      (product) => product.id === "3678",
    ),
  );
  assert.ok(
    filterProducts(new URLSearchParams({ q: "orange hanuman" })).some(
      (product) => product.id === "3713",
    ),
  );
  assert.ok(
    filterProducts(new URLSearchParams({ q: "SJA-011" })).some(
      (product) => product.id === "3112",
    ),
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
