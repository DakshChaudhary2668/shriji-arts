import { chromium } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import assert from "node:assert/strict";
import fs from "node:fs/promises";

const base = process.env.TEST_BASE_URL || "http://127.0.0.1:3000";
const dir = "test-results/paras-iterations/after";
await fs.mkdir(dir, { recursive: true });
const products = JSON.parse(
  await fs.readFile("src/data/catalogue.json", "utf8"),
);
const productPath = (id) =>
  `/products/${products.find((p) => p.id === id).slug}`;
const browser = await chromium.launch({
  headless: true,
  executablePath:
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
});
const report = { base, layouts: [], flows: [], accessibility: [], errors: [] };

async function visit(page, path) {
  const response = await page.goto(base + path, { waitUntil: "networkidle" });
  assert.equal(response.status(), 200, path);
  await page.evaluate(async () => {
    await document.fonts.ready;
    for (const image of document.images) image.loading = "eager";
    await Promise.all(
      [...document.images].map((image) => image.decode().catch(() => {})),
    );
  });
  assert.equal(await page.locator(".consent-banner").count(), 0);
  assert.equal(
    await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth,
    ),
    false,
    path,
  );
}

try {
  for (const width of [1440, 390]) {
    const context = await browser.newContext({
      viewport: { width, height: 900 },
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    page.on("pageerror", (error) => report.errors.push(error.message));
    for (const [name, path] of [
      ["home", "/?utm_source=qa"],
      ["shop", "/shop"],
      ["elephant", productPath("3817")],
      ["lakshmi", productPath("3617")],
      ["bulk-orders", "/bulk-orders"],
      ["privacy", "/privacy-policy"],
    ]) {
      await visit(page, path);
      if (name === "home") {
        assert.ok(
          await page
            .locator(".purpose-art")
            .evaluate((el) => el.getBoundingClientRect().width > 100),
          "Story image must retain its width on mobile",
        );
        assert.equal(
          await page.evaluate(
            () =>
              document.querySelector(".bestsellers").getBoundingClientRect()
                .bottom <=
              document.querySelector(".purpose").getBoundingClientRect().top,
          ),
          true,
        );
        assert.equal(
          await page.evaluate(() =>
            sessionStorage.getItem("shriji-attribution"),
          ),
          null,
        );
      }
      const photos = await page
        .locator(".product-card-media")
        .evaluateAll((frames) =>
          frames.map((frame) => {
            const bounds = frame.getBoundingClientRect();
            const image = frame.querySelector("img");
            return {
              ratio: bounds.width / bounds.height,
              fit: getComputedStyle(image).objectFit,
              decoded: image.complete && image.naturalWidth > 0,
            };
          }),
        );
      assert.ok(
        photos.every(
          (photo) =>
            Math.abs(photo.ratio - 1) < 0.01 &&
            photo.fit === "contain" &&
            photo.decoded,
        ),
        `${name}: original photo presentation`,
      );
      await page.screenshot({
        path: `${dir}/${name}-${width}.png`,
        fullPage: true,
      });
      if (["bulk-orders", "elephant", "privacy"].includes(name)) {
        const axe = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
          .analyze();
        report.accessibility.push({ name, width, violations: axe.violations });
        assert.deepEqual(
          axe.violations.map((v) => v.id),
          [],
          `${name} accessibility`,
        );
      }
      report.layouts.push({ name, width, photoCount: photos.length });
    }

    await visit(page, "/");
    if (width === 390) {
      await page.getByRole("button", { name: "Open navigation" }).click();
      const nav = page.getByRole("navigation", { name: "Mobile navigation" });
      assert.ok(
        (await nav.locator("a").allTextContents()).findIndex((text) =>
          text.includes("Bulk Orders"),
        ) <
          (await nav.locator("a").allTextContents()).findIndex((text) =>
            text.includes("Our story"),
          ),
      );
      await nav.getByRole("link", { name: "Bulk Orders" }).focus();
      await page.keyboard.press("Enter");
      await page.waitForURL("**/bulk-orders");
      assert.equal(await page.locator("dialog[open]").count(), 0);
    } else {
      const links = await page.locator(".desktop-nav > a").allTextContents();
      assert.ok(links.indexOf("Bulk Orders") < links.indexOf("About"));
      await page
        .locator(".desktop-nav")
        .getByRole("link", { name: "Bulk Orders" })
        .focus();
      await page.keyboard.press("Enter");
      await page.waitForURL("**/bulk-orders");
    }
    const submit = page.getByRole("button", { name: "Prepare enquiry email" });
    await submit.click();
    await page.locator("#bulk-name-error").waitFor();
    assert.equal(
      await page.locator(".bulk-form [aria-invalid=true]").count(),
      4,
    );
    assert.equal(
      await page
        .locator("#bulk-name")
        .evaluate((el) => el === document.activeElement),
      true,
    );
    await page.getByLabel("Your name", { exact: true }).fill("Demo Shopper");
    await page
      .getByLabel("Email address", { exact: true })
      .fill("demo@example.com");
    await page.getByLabel("Estimated quantity", { exact: true }).fill("25");
    await page
      .getByLabel("Pieces and customization", { exact: true })
      .fill("Please confirm which pieces can be supplied for an event.");
    await submit.click();
    await page
      .getByRole("status")
      .filter({ hasText: "Email draft requested" })
      .waitFor();
    assert.equal(
      await page.locator(".bulk-form [aria-invalid=true]").count(),
      0,
    );
    report.flows.push(
      `${width}px navigation, form errors, focus recovery and email draft`,
    );

    await visit(page, productPath("3817"));
    const option = page
      .getByRole("navigation", { name: "Pack size" })
      .getByRole("link", { name: /Single piece/ });
    assert.equal(await option.getAttribute("aria-current"), "page");
    await option.focus();
    assert.equal(
      await option.evaluate((el) => getComputedStyle(el).outlineStyle),
      "solid",
    );
    assert.equal(
      await option.locator(".choice-photo").getAttribute("aria-hidden"),
      "true",
    );
    await page.getByRole("button", { name: "Next image", exact: true }).click();
    assert.match(
      await page.locator(".gallery-pagination").innerText(),
      new RegExp(
        `2 / ${products.find((product) => product.id === "3817").images.length + 1}`,
      ),
    );
    await page
      .getByRole("button", { name: "Open fullscreen product image" })
      .click();
    await page.getByRole("button", { name: "Close dialog" }).click();
    await page
      .getByRole("button", { name: "Increase quantity", exact: true })
      .click();
    await page
      .locator(".purchase-actions")
      .getByRole("button", { name: "Add to Cart: Royal Elephant" })
      .click();
    await page.getByRole("button", { name: "Close dialog" }).click();
    await visit(page, "/cart");
    assert.match(await page.locator("main").innerText(), /Single piece/);
    assert.match(await page.locator("main").innerText(), /1,598/);
    await page.reload({ waitUntil: "networkidle" });
    assert.match(await page.locator("main").innerText(), /Single piece/);
    const stored = await page.evaluate(
      () => JSON.parse(localStorage.getItem("shriji-commerce-v1")).state.cart,
    );
    assert.deepEqual(stored, [
      { productId: "3817", variantId: "standard", quantity: 2 },
    ]);
    await visit(page, productPath("3823"));
    assert.equal(
      await page
        .getByRole("navigation", { name: "Pack size" })
        .getByRole("link", { name: /Set of two/ })
        .getAttribute("aria-current"),
      "page",
    );
    await visit(page, productPath("3617"));
    assert.equal(await page.getByRole("radio").count(), 0);
    assert.equal(await page.locator(".product-choices a").count(), 3);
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
      /4–7 days/,
    );
    report.flows.push(
      `${width}px real pack/design images, keyboard focus, gallery, cart quantity and persistence`,
    );
    await context.close();
  }
  assert.deepEqual(report.errors, []);
  await fs.writeFile(
    "test-results/paras-iterations/report.json",
    JSON.stringify(report, null, 2),
  );
  console.log(
    JSON.stringify({
      layouts: report.layouts.length,
      flows: report.flows.length,
      accessibility: report.accessibility.length,
      errors: report.errors,
    }),
  );
} finally {
  await browser.close();
}
