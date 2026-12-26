import { chromium } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
if (process.env.TEST_DEMO !== "true") {
  await import("./storefront-qa.mjs");
  process.exit(0);
}
const base = process.env.TEST_BASE_URL || "http://127.0.0.1:3000";
const browser = await chromium.launch({
  headless: true,
  executablePath:
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
});
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  baseURL: base,
  reducedMotion: "reduce",
});
await context.addInitScript(() => {
  try {
    localStorage.setItem("shriji-consent", "denied");
  } catch {}
});
const page = await context.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (message) => {
  if (message.type() === "error") errors.push(message.text());
});
await fs.mkdir("test-results/screens", { recursive: true });
const results = {
  routes: [],
  flows: [],
  overflow: [],
  accessibility: [],
  errors,
};
async function go(path) {
  const response = await page.goto(path, { waitUntil: "networkidle" });
  assert.ok(response?.status() < 400, `${path} returned ${response?.status()}`);
  await page.evaluate(() => document.fonts.ready);
}
async function shot(name) {
  await page.screenshot({
    path: `test-results/screens/${name}.png`,
    fullPage: true,
  });
}
try {
  const catalogue = JSON.parse(
    await fs.readFile("src/data/catalogue.json", "utf8"),
  );
  const routes = [
    "/",
    "/shop",
    "/collections/spiritual",
    "/collections/home-decor",
    "/collections/gifting",
    "/collections/car-dashboard",
    "/collections/hanuman",
    "/cart",
    "/checkout",
    "/order/success",
    "/account",
    "/account/orders",
    "/account/orders/DEMO-MISSING",
    "/account/addresses",
    "/account/profile",
    "/about",
    "/bulk-orders",
    "/search",
    "/wishlist",
    "/login",
    "/register",
    "/forgot-password",
    "/contact",
    "/faq",
    "/track-order",
    "/shipping-policy",
    "/returns-policy",
    "/privacy-policy",
    "/terms",
    "/404",
    "/sitemap.xml",
    "/robots.txt",
    ...catalogue.map((p) => `/products/${p.slug}`),
  ];
  for (let i = 0; i < routes.length; i += 5) {
    await Promise.all(
      routes.slice(i, i + 5).map(async (path) => {
        const r = await context.request.get(path);
        assert.equal(
          r.status(),
          path === "/404" ? 404 : 200,
          `${path}: ${r.status()}`,
        );
        results.routes.push({ path, status: r.status() });
      }),
    );
  }
  assert.equal(
    (await context.request.get("/this-page-does-not-exist")).status(),
    404,
  );
  await go("/");
  await shot("home-desktop");
  for (const width of [1920, 1440, 1280, 1024, 768, 390, 360]) {
    await page.setViewportSize({ width, height: width < 700 ? 844 : 900 });
    await page.reload({ waitUntil: "networkidle" });
    const metrics = await page.evaluate(() => ({
      width: innerWidth,
      scroll: document.documentElement.scrollWidth,
    }));
    assert.ok(
      metrics.scroll <= width,
      `home overflows at ${width}: ${metrics.scroll}`,
    );
    results.overflow.push({ route: "/", ...metrics });
    if (width === 390) await shot("home-mobile");
  }
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page
    .getByRole("navigation", { name: "Mobile navigation" })
    .getByRole("link", { name: "Spiritual", exact: true })
    .click();
  await page.waitForURL("**/collections/spiritual");
  results.flows.push("Mobile navigation and drawer focus");
  await page
    .getByRole("button", { name: "Filter products", exact: true })
    .click();
  const filter = page.getByRole("dialog", { name: "Filter products" });
  await filter.getByLabel("Maximum price in ₹", { exact: true }).fill("500");
  await filter.getByRole("button", { name: "Apply filters" }).click();
  await page.waitForURL(/max=500/);
  assert.ok((await page.locator(".product-card").count()) > 0);
  results.flows.push("Mobile filter drawer and URL synchronisation");
  await page.setViewportSize({ width: 1440, height: 900 });
  await go("/shop?sort=price-asc");
  await shot("collection-desktop");
  await go(
    "/products/rising-horse-showpiece-golden-horse-statue-for-home-office",
  );
  await shot("product-desktop");
  await page
    .getByRole("button", { name: "Open fullscreen product image" })
    .click();
  assert.equal(await page.getByRole("dialog").isVisible(), true);
  await page.keyboard.press("Escape");
  await page
    .getByRole("button", { name: "Save Rising Horse to wishlist" })
    .click();
  await page
    .getByRole("button", { name: "Add to Cart: Rising Horse" })
    .first()
    .click();
  await page.getByRole("dialog", { name: "Your bag (1)" }).waitFor();
  await page.keyboard.press("Escape");
  await go("/cart");
  await page.getByRole("button", { name: "Increase quantity" }).click();
  await page.reload({ waitUntil: "networkidle" });
  assert.equal(
    await page.locator(".quantity-selector output").innerText(),
    "2",
  );
  assert.ok((await page.locator(".grand-total").innerText()).includes("998"));
  await shot("cart-desktop");
  results.flows.push(
    "Gallery, wishlist, add to cart, quantity calculation and refresh persistence",
  );
  await page.locator(".coupon-disclosure > summary").click();
  await page.locator("#coupon").fill("PREVIEW");
  await page.getByRole("button", { name: "Apply", exact: true }).click();
  assert.ok(
    (await page.locator(".coupon [role=status]").innerText()).includes(
      "can’t validate coupon codes",
    ),
  );
  await go("/checkout");
  await shot("checkout-desktop");
  await page.getByRole("button", { name: "Proceed to Payment" }).click();
  await page.locator("#error-name").waitFor();
  assert.ok((await page.locator("#error-name").innerText()).length > 0);
  const values = {
    name: "Demo Shopper",
    phone: "9876543210",
    email: "demo@example.com",
    pincode: "201301",
    city: "Noida",
    address: "Example address for a demo",
  };
  for (const [key, value] of Object.entries(values))
    await page.locator(`#checkout-${key}`).fill(value);
  await page.locator("#checkout-state").selectOption("Uttar Pradesh");
  await page.getByRole("button", { name: "Proceed to Payment" }).click();
  await page.waitForFunction(
    () => document.activeElement?.id === "checkout-step-heading",
  );
  assert.equal(
    await page.locator("#checkout-step-heading").innerText(),
    "Payment Method",
  );
  await page.getByRole("button", { name: "Review Order", exact: true }).click();
  await page.waitForFunction(
    () => document.activeElement?.id === "checkout-step-heading",
  );
  await page.getByRole("button", { name: "Edit shipping details" }).click();
  assert.equal(
    await page.locator("#checkout-address").inputValue(),
    values.address,
  );
  await page.getByRole("button", { name: "Proceed to Payment" }).click();
  await page.getByRole("button", { name: "Review Order", exact: true }).click();
  await page.getByRole("button", { name: "Place Demo Order" }).click();
  await page.waitForURL(/order\/success\?reference=DEMO-/);
  await page
    .getByRole("heading", { name: "Thank You for Your Order!" })
    .waitFor();
  await shot("confirmation-desktop");
  results.flows.push(
    "Validated three-step guest checkout and explicit demo confirmation",
  );
  const reference = new URL(page.url()).searchParams.get("reference");
  await go(`/track-order?reference=${reference}`);
  assert.ok(
    (await page.locator(".tracking-result").innerText()).includes(
      "No real shipment",
    ),
  );
  await go(`/account/orders/${reference}`);
  assert.ok(
    (await page.locator(".account-content").innerText()).includes(
      "No payment or shipment",
    ),
  );
  await go("/account");
  await shot("account-desktop");
  results.flows.push("Local order history, order details and demo tracking");
  await go("/account/profile");
  await page.getByLabel("Full Name").fill("Demo Shopper");
  await page
    .getByLabel("Email Address", { exact: true })
    .fill("demo@example.com");
  await page.getByRole("button", { name: "Save Details" }).click();
  await page.reload({ waitUntil: "networkidle" });
  assert.equal(await page.getByLabel("Full Name").inputValue(), "Demo Shopper");
  results.flows.push("Local profile editing and persistence");
  await go("/account/addresses");
  await page.getByRole("button", { name: "Add Address" }).click();
  const address = page.locator(".address-form");
  for (const [key, value] of Object.entries({
    ...values,
    state: "Uttar Pradesh",
  })) {
    if (key !== "email") await address.locator(`[name=${key}]`).fill(value);
  }
  await address.getByRole("button", { name: "Save Address" }).click();
  await page.locator(".address-list article").waitFor();
  await page.getByRole("button", { name: "Edit", exact: true }).click();
  await page.locator(".address-form [name=city]").fill("Delhi");
  await page.getByRole("button", { name: "Save Address", exact: true }).click();
  assert.ok(
    (await page.locator(".address-list").innerText()).includes("Delhi"),
  );
  await go(
    "/products/rising-horse-showpiece-golden-horse-statue-for-home-office",
  );
  await page.getByRole("button", { name: "Buy Now", exact: true }).click();
  await page.waitForURL(/checkout/);
  await page.locator("#checkout-email").fill("demo@example.com");
  await page
    .getByLabel("Use a saved demo address")
    .selectOption({ label: "Demo Shopper — Delhi, 201301" });
  assert.equal(
    await page.locator("#checkout-name").inputValue(),
    "Demo Shopper",
  );
  assert.equal(await page.locator("#checkout-city").inputValue(), "Delhi");
  assert.equal(
    await page.locator("#checkout-email").inputValue(),
    "demo@example.com",
  );
  await page.getByRole("button", { name: "Proceed to Payment" }).click();
  await page.getByRole("button", { name: "Review Order", exact: true }).click();
  assert.ok(
    (await page.locator(".checkout-review").innerText()).includes("Delhi"),
  );
  results.flows.push(
    "Saved address reuse preserves contact email; shipping can be edited from review with focus restored",
  );
  await go("/account/addresses");
  await page
    .getByRole("button", { name: "Remove address for Demo Shopper" })
    .click();
  assert.equal(await page.locator(".address-list article").count(), 0);
  results.flows.push("Validated address add, edit and remove");
  await go("/wishlist");
  assert.equal(await page.locator(".product-card").count(), 1);
  await page.reload({ waitUntil: "networkidle" });
  assert.equal(await page.locator(".product-card").count(), 1);
  results.flows.push("Wishlist refresh persistence");
  await go("/search?q=horse");
  assert.ok((await page.locator(".product-card").count()) > 0);
  results.flows.push("Server-rendered search results");
  await go("/collections/spiritual?max=800&sort=price-asc&page=2");
  await page
    .getByRole("navigation", { name: "Deity" })
    .getByRole("link", { name: "Hanuman", exact: true })
    .click();
  await page.waitForURL(/sub=Hanuman/);
  assert.equal(new URL(page.url()).searchParams.get("max"), "800");
  assert.equal(new URL(page.url()).searchParams.get("sort"), "price-asc");
  assert.equal(new URL(page.url()).searchParams.has("page"), false);
  await page.goBack({ waitUntil: "networkidle" });
  assert.equal(
    await page.getByLabel("Maximum price in ₹", { exact: true }).inputValue(),
    "800",
  );
  results.flows.push(
    "Deity navigation retains filters and sorting; browser back restores controls",
  );
  for (const [path, submit] of [
    ["/login", "Sign In"],
    ["/register", "Create Account"],
    ["/forgot-password", "Request Reset Link"],
  ]) {
    await go(path);
    if (path === "/register")
      await page.getByLabel("Full Name").fill("Demo Shopper");
    await page
      .getByLabel("Email Address", { exact: true })
      .fill("demo@example.com");
    if (path !== "/forgot-password") {
      await page
        .getByLabel("Password", { exact: true })
        .fill("demo-only-password");
      await page
        .getByRole("button", { name: "Show password", exact: true })
        .click();
      assert.equal(
        await page.getByLabel("Password", { exact: true }).getAttribute("type"),
        "text",
      );
    }
    await page.getByRole("button", { name: submit, exact: true }).click();
    assert.match(
      await page.locator(".auth-panel [role=alert]").innerText(),
      /not connected yet/,
    );
  }
  results.flows.push(
    "All three authentication forms validate and honestly report the pending backend",
  );
  await go("/privacy-policy?utm_source=qa");
  await page.evaluate(() => {
    localStorage.removeItem("shriji-consent");
    window.dispatchEvent(new Event("shriji-consent-change"));
  });
  assert.equal(
    await page
      .getByRole("complementary", { name: "Analytics preferences" })
      .count(),
    0,
  );
  assert.equal(
    await page
      .getByRole("button", { name: "Allow Optional Analytics", exact: true })
      .isDisabled(),
    true,
  );
  await page.evaluate(() => {
    localStorage.setItem("shriji-consent", "granted");
    sessionStorage.setItem("shriji-attribution", '{"utm_source":"old"}');
  });
  await go("/privacy-policy?utm_source=qa");
  assert.equal(
    await page.evaluate(() => sessionStorage.getItem("shriji-attribution")),
    null,
  );
  await page
    .getByRole("button", { name: "Disable Optional Analytics", exact: true })
    .click();
  assert.equal(
    await page.evaluate(() => sessionStorage.getItem("shriji-attribution")),
    null,
  );
  results.flows.push(
    "No analytics prompt or optional attribution without a provider; withdrawal remains available",
  );
  for (const path of [
    "/",
    "/shop",
    "/products/rising-horse-showpiece-golden-horse-statue-for-home-office",
    "/cart",
    "/checkout",
    "/account",
    "/about",
    "/login",
    "/contact",
  ]) {
    await go(path);
    const axe = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    results.accessibility.push({
      route: path,
      violations: axe.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        description: v.description,
        nodes: v.nodes.map((n) => ({
          target: n.target,
          summary: n.failureSummary,
        })),
      })),
    });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.reload({ waitUntil: "networkidle" });
    const metrics = await page.evaluate(() => ({
      width: innerWidth,
      scroll: document.documentElement.scrollWidth,
    }));
    assert.ok(metrics.scroll <= 390, `${path} mobile overflow`);
    results.overflow.push({ route: path, ...metrics });
    if (
      [
        "/shop",
        "/products/rising-horse-showpiece-golden-horse-statue-for-home-office",
        "/account",
        "/about",
      ].includes(path)
    )
      await shot(
        path === "/"
          ? "home-mobile"
          : path.startsWith("/products")
            ? "product-mobile"
            : `${path.slice(1)}-mobile`,
      );
    await page.setViewportSize({ width: 1440, height: 900 });
  }
  assert.equal(errors.length, 0, errors.join("\n"));
  results.status = "completed";
  await fs.writeFile(
    "test-results/browser-report.json",
    JSON.stringify(results, null, 2),
  );
  console.log(
    JSON.stringify(
      {
        status: results.status,
        routes: results.routes.length,
        flows: results.flows,
        overflowChecks: results.overflow.length,
        axeViolations: results.accessibility.map((a) => ({
          route: a.route,
          count: a.violations.length,
        })),
        errors,
      },
      null,
      2,
    ),
  );
} catch (e) {
  results.status = "failed";
  results.failure = String(e);
  await page.screenshot({ path: "test-results/failure.png", fullPage: true });
  await fs.writeFile(
    "test-results/browser-report.json",
    JSON.stringify(results, null, 2),
  );
  throw e;
} finally {
  await browser.close();
}
