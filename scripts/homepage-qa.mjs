import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
const base = process.env.TEST_BASE_URL || "http://127.0.0.1:3000";
const stage = process.argv[2] || "after";
assert.ok(["before", "after"].includes(stage));
const dir = `test-results/homepage-spacing/${stage}`;
await fs.mkdir(dir, { recursive: true });
const browser = await chromium.launch({
  headless: true,
  executablePath:
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
});
const report = { stage, base, layouts: [], motion: [], errors: [] };
try {
  const context = await browser.newContext({
    baseURL: base,
    reducedMotion: "reduce",
  });
  await context.addInitScript(() =>
    localStorage.setItem("shriji-consent", "denied"),
  );
  const page = await context.newPage();
  page.on("pageerror", (error) => report.errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") report.errors.push(message.text());
  });
  for (const width of stage === "before"
    ? [1440, 390]
    : [1920, 1440, 1280, 1024, 768, 390, 360]) {
    await page.setViewportSize({ width, height: width < 701 ? 844 : 900 });
    await page.goto("/", { waitUntil: "networkidle" });
    await page.evaluate(async () => {
      await document.fonts.ready;
      for (const image of document.images) image.loading = "eager";
      await Promise.all(
        [...document.images].map((image) => image.decode().catch(() => {})),
      );
    });
    if (stage === "after") {
      if (width >= 1280) {
        assert.ok(
          await page
            .locator(".desktop-nav > a, .nav-dropdown > button")
            .evaluateAll((elements) =>
              elements.every(
                (element) => getComputedStyle(element).fontWeight === "600",
              ),
            ),
          "Homepage navigation weight",
        );
      }
      assert.equal(await page.locator(".hero-indicators").count(), 0);
      assert.equal(await page.locator(".collection-card").count(), 4);
      const geometry = await page.evaluate(() => {
        const hero = document.querySelector(".hero").getBoundingClientRect();
        const grid = document
          .querySelector(".collection-grid")
          .getBoundingClientRect();
        const cards = [...document.querySelectorAll(".collection-card")].map(
          (card) => {
            const image = card
              .querySelector(".collection-card-media")
              .getBoundingClientRect();
            const caption = card
              .querySelector(".collection-card-caption")
              .getBoundingClientRect();
            return {
              imageBottom: image.bottom,
              captionTop: caption.top,
              width: image.width,
              left: image.left,
              right: image.right,
            };
          },
        );
        return {
          overflow: document.documentElement.scrollWidth > innerWidth,
          separation: grid.top - hero.bottom,
          cards,
          lenis: document.documentElement.classList.contains("lenis"),
        };
      });
      assert.equal(geometry.overflow, false, `${width}px overflow`);
      assert.equal(
        geometry.lenis,
        false,
        "Reduced motion must use native scrolling",
      );
      assert.ok(
        geometry.separation >= 80,
        `${width}px collection breathing room`,
      );
      assert.ok(
        geometry.cards.every(
          (card) =>
            card.captionTop >= card.imageBottom + 12 &&
            card.left >= 0 &&
            card.right <= width,
        ),
      );
      const expectedColumns = width > 1000 ? 4 : 2;
      assert.equal(
        new Set(geometry.cards.map((card) => Math.round(card.left))).size,
        expectedColumns,
      );
      report.layouts.push({ width, ...geometry });
    }
    if ([1440, 390].includes(width)) {
      await page.screenshot({
        path: `${dir}/home-${width}.png`,
        fullPage: true,
      });
      await page.screenshot({ path: `${dir}/hero-${width}.png` });
      await page
        .locator(".collection-section")
        .screenshot({ path: `${dir}/collections-${width}.png` });
    }
  }
  await context.close();
  if (stage === "after") {
    for (const width of [1440, 390]) {
      const motionContext = await browser.newContext({
        baseURL: base,
        viewport: { width, height: 900 },
        reducedMotion: "no-preference",
      });
      await motionContext.addInitScript(() =>
        localStorage.setItem("shriji-consent", "denied"),
      );
      const motionPage = await motionContext.newPage();
      motionPage.on("pageerror", (error) => report.errors.push(error.message));
      await motionPage.goto("/", { waitUntil: "networkidle" });
      await motionPage.waitForFunction(
        () => !!document.querySelector(".collection-card").style.transform,
      );
      if (width === 1440)
        await motionPage.waitForFunction(() =>
          document.documentElement.classList.contains("lenis"),
        );
      else
        assert.equal(
          await motionPage.evaluate(() =>
            document.documentElement.classList.contains("lenis"),
          ),
          false,
        );
      await motionPage.mouse.wheel(0, 700);
      await motionPage.waitForFunction(() => scrollY > 100);
      await motionPage.locator(".collection-grid").scrollIntoViewIfNeeded();
      await motionPage.waitForFunction(() =>
        [...document.querySelectorAll(".collection-card")].every(
          (element) => getComputedStyle(element).opacity === "1",
        ),
      );
      await motionPage.screenshot({ path: `${dir}/reveal-${width}.png` });
      await motionPage.emulateMedia({ reducedMotion: "reduce" });
      await motionPage.waitForFunction(
        () =>
          !document.documentElement.classList.contains("lenis") &&
          [...document.querySelectorAll(".collection-card")].every(
            (element) => !element.style.transform && !element.style.opacity,
          ),
      );
      await motionPage.emulateMedia({ reducedMotion: "no-preference" });
      if (width === 1440)
        await motionPage.waitForFunction(() =>
          document.documentElement.classList.contains("lenis"),
        );
      if (width === 1440) {
        await motionPage.mouse.wheel(0, 300);
        await motionPage.waitForFunction(() =>
          document.documentElement.classList.contains("lenis-scrolling"),
        );
        await motionPage.locator(".collection-card").first().focus();
        const focusedPosition = await motionPage.evaluate(() => scrollY);
        await motionPage.waitForTimeout(200);
        assert.ok(
          Math.abs(
            (await motionPage.evaluate(() => scrollY)) - focusedPosition,
          ) < 2,
          "Focus must stop residual wheel momentum",
        );
      }
      await motionPage
        .getByRole("button", { name: "Search products", exact: true })
        .click();
      await motionPage.getByRole("dialog").waitFor();
      const locked = await motionPage.evaluate(() => scrollY);
      await motionPage.mouse.move(5, 400);
      await motionPage.mouse.wheel(0, 400);
      await motionPage.waitForTimeout(250);
      assert.ok(
        Math.abs((await motionPage.evaluate(() => scrollY)) - locked) < 2,
      );
      await motionPage.keyboard.press("Escape");
      await motionPage.keyboard.press("PageDown");
      await motionPage.waitForFunction(
        (position) => scrollY > position,
        locked,
      );
      await motionPage.goto("/about", { waitUntil: "networkidle" });
      assert.equal(
        await motionPage.evaluate(() =>
          document.documentElement.classList.contains("lenis"),
        ),
        false,
        "Lenis must be cleaned up outside home",
      );
      report.motion.push({
        width,
        reveals: true,
        reducedMotion: true,
        modalLock: true,
        keyboardScroll: true,
        routeCleanup: true,
      });
      await motionContext.close();
    }
  }
  assert.deepEqual(report.errors, []);
  await fs.writeFile(`${dir}/report.json`, JSON.stringify(report, null, 2));
  console.log(
    JSON.stringify({
      stage,
      layouts: report.layouts.length,
      motion: report.motion.length,
      errors: report.errors.length,
    }),
  );
} finally {
  await browser.close();
}
