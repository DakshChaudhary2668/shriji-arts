import { chromium } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import assert from "node:assert/strict";
import fs from "node:fs/promises";

const base = process.env.TEST_BASE_URL || "http://127.0.0.1:3000";
const dir = "test-results/store-refresh/final";
await fs.mkdir(dir, { recursive: true });
const products = JSON.parse(
  await fs.readFile("src/data/catalogue.json", "utf8"),
);
const byId = (id) => products.find((product) => product.id === id);
const studioAssets = JSON.parse(
  await fs.readFile("src/data/product-studio.json", "utf8"),
);
const productPath = (id) => `/products/${byId(id).slug}`;
const report = {
  routes: [],
  layouts: [],
  flows: [],
  accessibility: [],
  imageDensity: [],
  errors: [],
};
const browser = await chromium.launch({
  headless: true,
  executablePath:
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
});
const context = await browser.newContext({
  baseURL: base,
  viewport: { width: 1440, height: 900 },
  reducedMotion: "reduce",
  deviceScaleFactor: 2,
});
const page = await context.newPage();
page.on("pageerror", (error) => report.errors.push(error.message));
page.on("response", (response) => {
  if (
    response.url().startsWith(base) &&
    response.status() >= 400 &&
    !response.url().includes("/404") &&
    !response.url().includes("missing")
  )
    report.errors.push(`${response.status()} ${response.url()}`);
});
async function visit(path) {
  const response = await page.goto(path, { waitUntil: "networkidle" });
  assert.equal(response.status(), 200, path);
  await page.evaluate(async () => {
    await document.fonts.ready;
    for (const image of document.images) image.loading = "eager";
    await Promise.all(
      [...document.images].map((image) => image.decode().catch(() => {})),
    );
  });
  assert.equal(
    await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth,
    ),
    false,
    `${path} overflow`,
  );
  assert.equal(await page.locator(".consent-banner").count(), 0);
}
async function capture(name, width) {
  await page.screenshot({
    path: `${dir}/${name}-${width}.png`,
    fullPage: true,
  });
}
try {
  const routes = [
    "/",
    "/shop",
    "/about",
    "/bulk-orders",
    "/cart",
    "/checkout",
    "/order/success",
    "/account",
    "/account/orders",
    "/account/orders/missing",
    "/account/addresses",
    "/account/profile",
    "/login",
    "/register",
    "/forgot-password",
    "/search",
    "/wishlist",
    "/contact",
    "/faq",
    "/track-order",
    "/shipping-policy",
    "/returns-policy",
    "/privacy-policy",
    "/terms",
    "/sitemap.xml",
    "/robots.txt",
    ...["spiritual", "home-decor", "gifting", "car-dashboard", "hanuman"].map(
      (slug) => `/collections/${slug}`,
    ),
    ...products.map((product) => `/products/${product.slug}`),
  ];
  for (let i = 0; i < routes.length; i += 4) {
    await Promise.all(
      routes.slice(i, i + 4).map(async (route) => {
        const response = await context.request.get(route);
        assert.equal(response.status(), 200, route);
        report.routes.push(route);
      }),
    );
  }
  assert.equal((await context.request.get("/404")).status(), 404);
  assert.equal((await context.request.get("/products/missing")).status(), 404);
  report.flows.push(
    "All public routes and every imported product resolve; unknown products return 404",
  );

  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: width === 1440 ? 900 : 844 });
    for (const [name, route] of [
      ["home", "/"],
      ["shop", "/shop"],
      ["ganesh", productPath("3984")],
      ["elephant", productPath("3817")],
      ["bulk", "/bulk-orders"],
      ["checkout", "/checkout"],
      ["account", "/account"],
      ["shipping", "/shipping-policy"],
      ["returns", "/returns-policy"],
    ]) {
      await visit(route);
      assert.doesNotMatch(
        await page.locator("main").innerText(),
        /Shown design|Standard edition|Placeholder|Place Demo Order|Local demo workspace/,
      );
      const spacing = await page
        .locator(".brand-wordmark")
        .evaluateAll((marks) =>
          marks.map((mark) => {
            const words = [...mark.querySelectorAll(".brand-word")].map(
              (word) => word.getBoundingClientRect(),
            );
            return {
              first: words[1].left - words[0].right,
              second: words[2].left - words[1].right,
            };
          }),
        );
      assert.ok(
        spacing.every(
          (gap) => gap.first > 4 && Math.abs(gap.first - gap.second) < 0.2,
        ),
        "Equal wordmark gaps in navbar/footer",
      );
      const images = await page.locator("main img").evaluateAll((images) =>
        images.map((image) => ({
          src: image.currentSrc,
          decoded: image.complete && image.naturalWidth > 0,
          nativeWidth: image.naturalWidth,
          paintedWidth: image.getBoundingClientRect().width,
        })),
      );
      assert.ok(
        images.every((image) => image.decoded),
        `${name} image decoding`,
      );
      report.imageDensity.push({ name, width, images });
      if (name === "home") {
        const collections = await page
          .locator(".collection-card img")
          .evaluateAll((images) =>
            images.map((image) => image.getAttribute("src")),
          );
        assert.ok(
          collections[0].includes(
            encodeURIComponent(studioAssets["3112"].source),
          ),
        );
        assert.ok(
          collections[1].includes(
            encodeURIComponent(studioAssets["3678"].source),
          ),
        );
        assert.ok(
          collections[3].includes(
            encodeURIComponent(studioAssets["3713"].source),
          ),
        );
        assert.equal(await page.locator(".hero-indicators").count(), 0);
      }
      if (name === "ganesh") {
        assert.equal(await page.locator(".photo-variants").count(), 0);
        assert.equal(await page.locator(".product-choices a").count(), 4);
        assert.match(
          await page.locator(".purchase-promises").innerText(),
          /Cash on Delivery/,
        );
        assert.match(
          await page.locator(".purchase-promises").innerText(),
          /7-day easy returns/,
        );
        assert.match(
          await page.locator(".purchase-promises").innerText(),
          /Free Delivery/,
        );
        assert.match(
          await page.locator(".delivery-promise").innerText(),
          /4–7 days/,
        );
      }
      if (name === "bulk") {
        const top = await page
          .locator("#bulk-enquiry-title")
          .evaluate((heading) => heading.getBoundingClientRect().top);
        assert.ok(
          top < (width === 1440 ? 360 : 430),
          `Bulk form is visible higher up: ${top}`,
        );
      }
      if (["checkout", "account"].includes(name)) {
        assert.equal(
          await page.locator("main input").count(),
          0,
          "No pretend payment or account form",
        );
        assert.match(
          await page.locator("main").innerText(),
          /not available yet/,
        );
      }
      if (["home", "ganesh", "bulk", "checkout", "account"].includes(name)) {
        const audit = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
          .analyze();
        report.accessibility.push({
          name,
          width,
          violations: audit.violations,
        });
        assert.deepEqual(
          audit.violations.map((violation) => violation.id),
          [],
          `${name} ${width} accessibility`,
        );
      }
      await capture(name, width);
      report.layouts.push({ name, width });
    }

    await visit(productPath("3817"));
    const choices = page.getByRole("navigation", { name: "Pack size" });
    const pair = choices.getByRole("link", { name: /Set of two/ });
    await pair.focus();
    await page.keyboard.press("Enter");
    await page.waitForURL(`**${productPath("3823")}`);
    await page
      .getByRole("heading", { name: byId("3823").shortName, exact: true })
      .waitFor();
    assert.match(await page.locator(".purchase-price").innerText(), /1,399/);
    await page
      .getByRole("button", { name: "Increase quantity", exact: true })
      .click();
    await page
      .locator(".purchase-actions")
      .getByRole("button", { name: /^Add to Cart:/ })
      .click();
    await page.getByRole("button", { name: "Close dialog" }).click();
    await visit("/cart");
    assert.match(await page.locator("main").innerText(), /2,798/);
    await page.reload({ waitUntil: "networkidle" });
    assert.match(await page.locator("main").innerText(), /Set of two/);
    await page.getByRole("link", { name: "Arrange your order" }).click();
    await page.locator(".service-availability").waitFor();
    assert.equal(await page.locator("main input").count(), 0);
    await page.evaluate(() => localStorage.removeItem("shriji-commerce-v1"));

    await visit(productPath("3632"));
    await page
      .getByRole("navigation", { name: "Colour" })
      .getByRole("link", { name: /Red/ })
      .click();
    await page.waitForURL(`**${productPath("3626")}`);
    assert.equal(
      await page
        .getByRole("navigation", { name: "Colour" })
        .getByRole("link", { name: /Red/ })
        .getAttribute("aria-current"),
      "page",
    );
    await page.getByRole("button", { name: "Next image", exact: true }).click();
    await page
      .getByRole("button", { name: "Open fullscreen product image" })
      .click();
    await page.keyboard.press("Escape");
    assert.equal(await page.locator("dialog[open]").count(), 0);
    report.flows.push(
      `${width}px real pack/colour selection, price/image route updates, quantity totals, persistent bag and gallery keyboard controls`,
    );

    await visit("/bulk-orders");
    await page.getByRole("button", { name: "Prepare enquiry email" }).click();
    await page.locator("#bulk-name-error").waitFor();
    assert.equal(
      await page.locator(".bulk-form [aria-invalid=true]").count(),
      4,
    );
    assert.equal(
      await page
        .locator("#bulk-name")
        .evaluate((input) => input === document.activeElement),
      true,
    );
    report.flows.push(`${width}px bulk form validation and focus recovery`);
  }
  await visit("/collections/spiritual?sub=Lakshmi");
  assert.ok(
    (await page
      .locator(`.product-card a[href='${productPath("3617")}']`)
      .count()) > 0,
    "Mixed Lakshmi/Ganesh deity filtering",
  );
  await visit("/search?q=seven+horses");
  assert.match(await page.locator("main").innerText(), /Seven Running Horses/);
  await visit("/privacy-policy?utm_source=qa");
  assert.equal(
    await page
      .getByRole("button", { name: "Allow Optional Analytics" })
      .isDisabled(),
    true,
  );
  assert.equal(
    await page.evaluate(() => sessionStorage.getItem("shriji-attribution")),
    null,
  );
  report.flows.push(
    "Real catalogue search and deity filters; no optional tracking or pretend opt-in",
  );
  assert.deepEqual(report.errors, []);
  await fs.writeFile(
    "test-results/store-refresh/report.json",
    JSON.stringify(report, null, 2),
  );
  console.log(
    JSON.stringify({
      routes: report.routes.length,
      captures: report.layouts.length,
      flows: report.flows.length,
      axeAudits: report.accessibility.length,
      errors: report.errors,
    }),
  );
} finally {
  await fs.writeFile(
    "test-results/store-refresh/report.json",
    JSON.stringify(report, null, 2),
  );
  await browser.close();
}
