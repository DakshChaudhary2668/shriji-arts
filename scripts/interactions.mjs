import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
const base = process.env.TEST_BASE_URL || "http://localhost:3004";
const browser = await chromium.launch({
  headless: true,
  executablePath:
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
});
const report = { checks: [], errors: [] };
await fs.mkdir("test-results/interactions", { recursive: true });
try {
  for (const motion of ["no-preference", "reduce"]) {
    const context = await browser.newContext({
      baseURL: base,
      viewport: { width: 1440, height: 900 },
      reducedMotion: motion,
    });
    await context.addInitScript(() =>
      localStorage.setItem("shriji-consent", "denied"),
    );
    const page = await context.newPage();
    page.on("pageerror", (e) => report.errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") report.errors.push(m.text());
    });
    await page.goto("/", { waitUntil: "networkidle" });
    const shop = page.getByRole("button", { name: "Shop", exact: true });
    await shop.click();
    assert.equal(await shop.getAttribute("aria-expanded"), "true");
    await page.getByRole("heading", { name: "Art Rooted in Devotion" }).click();
    assert.equal(await shop.getAttribute("aria-expanded"), "false");
    await shop.click();
    await page.keyboard.press("Escape");
    assert.equal(await shop.getAttribute("aria-expanded"), "false");
    assert.equal(
      await shop.evaluate((el) => el === document.activeElement),
      true,
    );
    report.checks.push(
      `${motion}: menu click, outside dismissal, Escape and focus`,
    );
    await page
      .getByRole("button", { name: "Show slide 02: The Hanuman Ji collection" })
      .click();
    await page
      .getByRole("heading", { name: "A Symbol of Unwavering Faith" })
      .waitFor();
    await page
      .getByRole("button", { name: "Show slide 01: Handcrafted idols & décor" })
      .click();
    report.checks.push(
      `${motion}: hero slide controls update heading and artwork`,
    );
    await page.evaluate(() =>
      window.scrollTo({ top: 1200, behavior: "instant" }),
    );
    await page.waitForFunction(() =>
      document.querySelector(".site-header").classList.contains("is-scrolled"),
    );
    const initial = await page.evaluate(() => scrollY);
    const search = page.getByRole("button", { name: "Search products" });
    await search.click();
    const dialog = page.getByRole("dialog", {
      name: "Find something meaningful",
    });
    await dialog.waitFor();
    await page.mouse.move(100, 300);
    await page.mouse.wheel(0, 600);
    await page.waitForTimeout(250);
    assert.ok(
      Math.abs((await page.evaluate(() => scrollY)) - initial) < 2,
      "Background scroll leaked",
    );
    assert.equal(
      await page.evaluate(() => document.documentElement.style.overflowY),
      "hidden",
    );
    for (let i = 0; i < 12; i++) {
      await page.keyboard.press("Tab");
      assert.equal(
        await dialog.evaluate((el) => el.contains(document.activeElement)),
        true,
        "Focus escaped modal",
      );
    }
    await page.keyboard.press("Escape");
    assert.equal(
      await page.evaluate(() => document.documentElement.style.overflowY),
      "",
    );
    assert.ok(
      Math.abs((await page.evaluate(() => scrollY)) - initial) < 2,
      "Closing drawer changed scroll",
    );
    assert.equal(
      await search.evaluate((el) => el === document.activeElement),
      true,
    );
    await page.mouse.wheel(0, 300);
    await page.waitForFunction((y) => scrollY > y, initial);
    report.checks.push(
      `${motion}: sticky navigation, modal scroll lock, focus trap and restored scroll`,
    );
    const rail = page.getByRole("region", { name: "Product carousel" });
    await rail.scrollIntoViewIfNeeded();
    const y = await page.evaluate(() => scrollY);
    await page.getByRole("button", { name: "Next products" }).click();
    await page.waitForFunction(
      () => document.querySelector(".product-rail").scrollLeft > 0,
    );
    assert.ok(Math.abs((await page.evaluate(() => scrollY)) - y) < 2);
    await page.getByRole("button", { name: "Previous products" }).click();
    await page.waitForFunction(
      () => document.querySelector(".product-rail").scrollLeft < 2,
    );
    await page.waitForFunction(
      () =>
        document.querySelector('button[aria-label="Previous products"]')
          .disabled,
    );
    assert.equal(
      await page
        .getByRole("button", { name: "Previous products" })
        .isDisabled(),
      true,
    );
    report.checks.push(
      `${motion}: carousel advances, returns, disables edge controls and preserves vertical position`,
    );
    const feature = page.locator(".featured");
    await feature.scrollIntoViewIfNeeded();
    await page.waitForTimeout(800);
    const transform = await page
      .locator(".featured-art")
      .evaluate((el) => getComputedStyle(el).transform);
    if (motion === "reduce") assert.equal(transform, "none");
    else assert.notEqual(transform, "none");
    await page.screenshot({
      path: `test-results/interactions/scroll-${motion}.png`,
    });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.reload({ waitUntil: "networkidle" });
    await page.getByRole("button", { name: "Open navigation" }).click();
    const nav = page.getByRole("dialog", { name: "Explore Shriji Art" });
    await nav.waitFor();
    await nav.getByRole("link", { name: "Spiritual", exact: true }).click();
    await page.waitForURL("**/collections/spiritual");
    assert.equal(
      await page.evaluate(() => document.documentElement.style.overflowY),
      "",
    );
    await page
      .getByRole("button", { name: "Filter products", exact: true })
      .click();
    const filter = page.getByRole("dialog", { name: "Filter products" });
    await filter
      .getByLabel("Maximum price slider", { exact: true })
      .fill("500");
    await filter.getByRole("button", { name: "Apply filters" }).click();
    await page.waitForURL(/max=500/);
    assert.equal(
      await page
        .getByRole("button", { name: "Filter products", exact: true })
        .isVisible(),
      true,
    );
    assert.equal(
      await page.evaluate(() => document.documentElement.style.overflowY),
      "",
    );
    report.checks.push(
      `${motion}: resize, mobile navigation, touch filter range and restored scrolling`,
    );
    await page.goto(
      "/products/rising-horse-showpiece-golden-horse-statue-for-home-office",
      { waitUntil: "networkidle" },
    );
    const gallery = page.locator(".gallery-main");
    const w = await gallery.evaluate((el) => el.getBoundingClientRect().width);
    assert.ok(w > 330, `Mobile gallery shrunk to ${w}px`);
    const before = await page.locator(".gallery-main>img").getAttribute("src");
    await gallery.evaluate((el) => {
      for (const [type, clientX] of [
        ["touchstart", 280],
        ["touchend", 100],
      ]) {
        el.dispatchEvent(
          new TouchEvent(type, {
            bubbles: true,
            changedTouches: [
              new Touch({ identifier: 1, target: el, clientX, clientY: 200 }),
            ],
          }),
        );
      }
    });
    assert.notEqual(
      await page.locator(".gallery-main>img").getAttribute("src"),
      before,
    );
    await page
      .getByRole("button", { name: "Open fullscreen product image" })
      .click();
    await page.keyboard.press("Escape");
    await page.evaluate(() =>
      window.scrollTo({ top: 1000, behavior: "instant" }),
    );
    await page
      .locator(".mobile-purchase")
      .getByRole("button", { name: "Add Rising Horse to cart" })
      .click();
    await page.getByRole("dialog", { name: "Your bag (1)" }).waitFor();
    await page.keyboard.press("Escape");
    report.checks.push(
      `${motion}: full-width mobile gallery, swipe, fullscreen and sticky add-to-cart`,
    );
    await context.close();
  }
  assert.deepEqual(report.errors, []);
  report.status = "passed";
  console.log(JSON.stringify(report, null, 2));
} finally {
  await fs.writeFile(
    "test-results/interaction-report.json",
    JSON.stringify(report, null, 2),
  );
  await browser.close();
}
