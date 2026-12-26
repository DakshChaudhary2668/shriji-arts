import { chromium } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { constants } from "node:fs";

const base = process.env.TEST_BASE_URL || "http://127.0.0.1:3000";
const dir = "test-results/product-studio";
const products = JSON.parse(
  await fs.readFile("src/data/catalogue.json", "utf8"),
);
const assets = JSON.parse(
  await fs.readFile("src/data/product-studio.json", "utf8"),
);
assert.equal(Object.keys(assets).length, products.length);
await fs.mkdir(`${dir}/cards`, { recursive: true });
await fs.mkdir(`${dir}/before`, { recursive: true });
for (const width of [1440, 390]) {
  for (const name of ["home", "shop", "elephant"]) {
    await fs
      .copyFile(
        `test-results/store-refresh/${name}-${width}.png`,
        `${dir}/before/${name}-${width}.png`,
        constants.COPYFILE_EXCL,
      )
      .catch(() => {});
  }
}
const browser = await chromium.launch({
  headless: true,
  executablePath:
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
});
const report = {
  cards: [],
  galleries: [],
  accessibility: [],
  motion: [],
  errors: [],
};
try {
  const context = await browser.newContext({
    baseURL: base,
    reducedMotion: "reduce",
    deviceScaleFactor: 2,
  });
  const page = await context.newPage();
  page.on("pageerror", (error) => report.errors.push(error.message));
  page.on("response", (response) => {
    if (response.status() >= 400 && response.url().startsWith(base))
      report.errors.push(`${response.status()} ${response.url()}`);
  });
  async function visit(path) {
    const response = await page.goto(path, { waitUntil: "networkidle" });
    assert.equal(response.status(), 200);
    await page.evaluate(async () => {
      await document.fonts.ready;
      for (const image of document.images) image.loading = "eager";
      await Promise.all([...document.images].map((image) => image.decode()));
    });
    assert.equal(
      await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      ),
      false,
      `${path}: overflow`,
    );
  }
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: width === 1440 ? 900 : 844 });
    await visit("/");
    assert.equal(
      await page.locator(".collection-card [data-product-photo]").count(),
      3,
    );
    await page
      .locator(".collection-section")
      .screenshot({ path: `${dir}/collections-${width}.png` });
    const seen = new Set();
    for (let number = 1; number <= Math.ceil(products.length / 8); number++) {
      await visit(`/shop?page=${number}`);
      for (const card of await page.locator(".product-card").all()) {
        const image = card.locator("[data-product-photo]");
        const id = await image.getAttribute("data-product-photo");
        assert.ok(assets[id], `Product ${id} has studio presentation`);
        seen.add(id);
        const geometry = await card
          .locator(".product-card-media")
          .boundingBox();
        assert.ok(Math.abs(geometry.width - geometry.height) < 1);
        const mask = await image
          .locator(".studio-subject")
          .evaluate((element) => getComputedStyle(element).maskImage);
        assert.ok(mask.includes(assets[id].mask));
        const response = await context.request.get(assets[id].mask);
        assert.equal(response.status(), 200);
        if (width === 1440)
          await card
            .locator(".product-card-media")
            .screenshot({ path: `${dir}/cards/${id}.png` });
        report.cards.push({ id, width, square: true, maskLoaded: true });
      }
      await page
        .locator(".product-grid")
        .screenshot({ path: `${dir}/shop-${number}-${width}.png` });
      if (number === 1) {
        const audit = await new AxeBuilder({ page }).analyze();
        assert.deepEqual(
          audit.violations.map((v) => v.id),
          [],
        );
        report.accessibility.push({ page: "shop", width, violations: 0 });
        const wishlist = page
          .locator(".product-card")
          .first()
          .getByRole("button", { name: /wishlist/i });
        const previous = await wishlist.getAttribute("aria-pressed");
        await wishlist.focus();
        await page.keyboard.press("Enter");
        assert.notEqual(await wishlist.getAttribute("aria-pressed"), previous);
      }
    }
    assert.equal(seen.size, products.length);
    for (const id of ["3817", "3679", "3678", "3984", "3112", "3870", "3651"]) {
      const product = products.find((item) => item.id === id);
      await visit(`/products/${product.slug}`);
      const thumbs = page.locator(".gallery-thumbs button");
      assert.equal(await thumbs.count(), product.images.length + 1);
      assert.equal(
        await page.locator(".gallery-main [data-product-photo]").count(),
        1,
      );
      const first = await thumbs.first().boundingBox();
      assert.ok(first.width >= 44 && first.height >= 44);
      await thumbs.nth(1).click();
      assert.ok(
        (
          await page.locator(".gallery-main > img").getAttribute("src")
        ).includes(encodeURIComponent(product.images[0])),
      );
      await thumbs.first().focus();
      await page.keyboard.press("Enter");
      const zoom = page.getByRole("button", {
        name: "Open fullscreen product image",
      });
      await zoom.click();
      assert.equal(await page.getByRole("dialog").count(), 1);
      await page.keyboard.press("Escape");
      assert.equal(await page.getByRole("dialog").count(), 0);
      assert.ok(
        await zoom.evaluate((element) => element === document.activeElement),
      );
      await page
        .locator(".product-gallery")
        .screenshot({ path: `${dir}/product-${id}-${width}.png` });
      if (id === "3679") {
        const audit = await new AxeBuilder({ page }).analyze();
        assert.deepEqual(
          audit.violations.map((v) => v.id),
          [],
        );
        report.accessibility.push({ page: "product", width, violations: 0 });
      }
      report.galleries.push({
        id,
        width,
        originalPhotos: product.images.length,
        studioView: true,
        keyboardAndFocus: true,
      });
    }
  }
  await context.close();
  for (const reducedMotion of ["reduce", "no-preference"]) {
    const motionContext = await browser.newContext({
      baseURL: base,
      reducedMotion,
      viewport: { width: 1440, height: 900 },
    });
    const motionPage = await motionContext.newPage();
    await motionPage.goto("/", { waitUntil: "networkidle" });
    const card = motionPage.locator(".collection-card").first();
    await card.scrollIntoViewIfNeeded();
    await card.hover();
    assert.equal(
      await card
        .locator(".studio-subject img")
        .evaluate((element) => getComputedStyle(element).transform),
      "none",
      "Hover must not shift original pixels inside their mask",
    );
    report.motion.push({ reducedMotion, maskAlignmentPreserved: true });
    await motionContext.close();
  }
  assert.deepEqual(report.errors, []);
} finally {
  await fs.writeFile(`${dir}/report.json`, JSON.stringify(report, null, 2));
  await browser.close();
}
console.log(
  JSON.stringify({
    cards: report.cards.length,
    galleries: report.galleries.length,
    accessibility: report.accessibility.length,
    motion: report.motion.length,
    errors: report.errors.length,
  }),
);
