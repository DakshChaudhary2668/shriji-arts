import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";

const base = process.env.TEST_BASE_URL || "http://127.0.0.1:3000";
const stage = process.argv[2] || "after";
assert.ok(["before", "after"].includes(stage));
const dir = `test-results/category-tabs/${stage}`;
await fs.mkdir(dir, { recursive: true });
const names = [
  "All Spiritual",
  "Krishna",
  "Ganesh",
  "Hanuman",
  "Shiva",
  "Buddha",
  "Lakshmi",
];
const report = { stage, base, checks: [], errors: [] };
const browser = await chromium.launch({
  headless: true,
  executablePath:
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
});
try {
  for (const width of [1440, 390]) {
    const context = await browser.newContext({
      baseURL: base,
      viewport: { width, height: 900 },
      deviceScaleFactor: 2,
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
    await page.goto("/collections/spiritual?max=800&sort=price-asc", {
      waitUntil: "networkidle",
    });
    await page.evaluate(() => document.fonts.ready);
    const nav = page.getByRole("navigation", { name: "Deity", exact: true });
    assert.equal(await nav.getByRole("link").count(), 7);
    await nav.screenshot({ path: `${dir}/tabs-${width}.png` });
    if (stage === "after") {
      assert.equal(await nav.locator("svg").count(), 0);
      assert.equal(await nav.locator("img").count(), 7);
      await page.keyboard.press("Tab");
      await nav.getByRole("link", { name: names[0], exact: true }).focus();
      for (const name of names) {
        const link = nav.getByRole("link", { name, exact: true });
        assert.equal(
          await link.evaluate((element) => element === document.activeElement),
          true,
          `${name}: keyboard order`,
        );
        assert.notEqual(
          await link.evaluate(
            (element) => getComputedStyle(element).outlineStyle,
          ),
          "none",
        );
        if (name !== names.at(-1)) await page.keyboard.press("Tab");
      }
      for (const [index, name] of names.entries()) {
        const link = nav.getByRole("link", { name, exact: true });
        const other = index === 0 ? names[1] : names[0];
        await nav.getByRole("link", { name: other, exact: true }).click();
        await page.waitForURL(
          (url) =>
            url.searchParams.get("sub") === (index === 0 ? "Krishna" : null),
        );
        await link.scrollIntoViewIfNeeded();
        await link.screenshot({
          path: `${dir}/${index}-${width}-unselected.png`,
        });
        await link.click();
        await page.waitForURL(
          (url) => url.searchParams.get("sub") === (index ? name : null),
        );
        assert.equal(await link.getAttribute("aria-current"), "page");
        assert.equal(await nav.locator('[aria-current="page"]').count(), 1);
        const url = new URL(page.url());
        assert.equal(url.searchParams.get("max"), "800");
        assert.equal(url.searchParams.get("sort"), "price-asc");
        const image = link.locator("img");
        await image.evaluate((element) => element.decode());
        const dimensions = await image.evaluate((element) => {
          const rect = element.getBoundingClientRect();
          return {
            width: rect.width,
            height: rect.height,
            native:
              Number(new URL(element.currentSrc).searchParams.get("w")) ||
              element.naturalWidth,
            alt: element.alt,
          };
        });
        assert.ok(dimensions.width >= 36 && dimensions.height >= 36);
        assert.ok(dimensions.native >= dimensions.width * 2);
        assert.equal(dimensions.alt, "");
        await link.screenshot({
          path: `${dir}/${index}-${width}-selected.png`,
        });
        report.checks.push({ width, name, ...dimensions });
      }
      assert.ok(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
    }
    await page.screenshot({ path: `${dir}/page-${width}.png`, fullPage: true });
    await context.close();
  }
  assert.deepEqual(report.errors, []);
  await fs.writeFile(`${dir}/report.json`, JSON.stringify(report, null, 2));
  console.log(
    JSON.stringify({
      stage,
      checks: report.checks.length,
      errors: report.errors.length,
    }),
  );
} finally {
  await browser.close();
}
