import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
const base = process.env.TEST_BASE_URL || "http://127.0.0.1:3000";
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
    if (motion === "no-preference")
      await page.waitForFunction(() =>
        document.documentElement.classList.contains("lenis"),
      );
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
    assert.equal(await page.locator(".hero-indicators").count(), 0);
    assert.equal(await page.locator(".hero h1").count(), 1);
    assert.equal(
      await page.locator(".hero-actions a").first().getAttribute("href"),
      "/shop",
    );
    report.checks.push(
      `${motion}: focused Krishna hero has no numbered indicators and retains shopping navigation`,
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
    await page.waitForFunction(
      () => !document.documentElement.classList.contains("lenis-scrolling"),
    );
    await rail.scrollIntoViewIfNeeded();
    await page.evaluate(
      () =>
        new Promise((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(resolve)),
        ),
    );
    await page.waitForFunction(
      () =>
        !document.documentElement.classList.contains("lenis-scrolling") &&
        !document.querySelector(".carousel-heading").style.transform &&
        [...document.querySelectorAll(".product-rail > .product-card")].every(
          (card) => !card.style.transform,
        ),
    );
    const y = await page.evaluate(() => scrollY);
    await page.getByRole("button", { name: "Next products" }).click();
    await page.waitForFunction(
      () => document.querySelector(".product-rail").scrollLeft > 0,
    );
    const carouselAfter = await page.evaluate(() => scrollY);
    assert.ok(
      Math.abs(carouselAfter - y) < 2,
      `${motion}: carousel changed vertical scroll from ${y} to ${carouselAfter}`,
    );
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
    if (motion === "no-preference") {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.waitForFunction(
        () =>
          getComputedStyle(document.querySelector(".featured-art"))
            .transform === "none",
      );
      await page.emulateMedia({ reducedMotion: "no-preference" });
      await page.waitForFunction(
        () =>
          getComputedStyle(document.querySelector(".featured-art"))
            .transform !== "none",
      );
    }
    await page.goto("/about", { waitUntil: "networkidle" });
    if (motion === "no-preference")
      await page.waitForFunction(
        () => !!document.querySelector(".about-promise").style.transform,
      );
    else
      assert.equal(
        await page
          .locator(".about-promise")
          .evaluate((el) => el.style.transform),
        "",
      );
    await page.locator(".about-promise").scrollIntoViewIfNeeded();
    await page.waitForFunction(
      () =>
        getComputedStyle(document.querySelector(".about-promise")).opacity ===
        "1",
    );
    await page.screenshot({
      path: `test-results/interactions/about-${motion}.png`,
    });
    await page
      .locator("header")
      .getByRole("link", { name: "Shri Ji Art™ home", exact: true })
      .click();
    await page.waitForURL("**/");
    report.checks.push(
      `${motion}: About reveal, route cleanup and live reduced-motion preference changes`,
    );
    await page.setViewportSize({ width: 390, height: 844 });
    await page.reload({ waitUntil: "networkidle" });
    await page.getByRole("button", { name: "Open navigation" }).click();
    const nav = page.getByRole("dialog", { name: "Explore Shri Ji Art" });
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
  if (process.env.TEST_STATIC_HTML === "1") {
    const staticContext = await browser.newContext({
      baseURL: base,
      javaScriptEnabled: false,
      viewport: { width: 1440, height: 900 },
    });
    const staticPage = await staticContext.newPage();
    for (const path of [
      "/",
      "/about",
      "/shop",
      "/collections/spiritual",
      "/products/rising-horse-showpiece-golden-horse-statue-for-home-office",
    ]) {
      await staticPage.goto(path, { waitUntil: "networkidle" });
      assert.equal(
        await staticPage.locator("h1").isVisible(),
        true,
        `${path} without JavaScript`,
      );
      assert.equal(
        await staticPage
          .locator("main")
          .evaluate((el) => getComputedStyle(el).opacity),
        "1",
      );
    }
    await staticContext.close();
    report.checks.push(
      "Production home, About, shop, collection and product content stays visible with JavaScript disabled",
    );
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
