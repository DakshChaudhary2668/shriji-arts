import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
const base = process.env.TEST_BASE_URL || "http://127.0.0.1:3000";
const stage = process.argv[2] || "before";
const dir = `test-results/visual-qa/${stage}`;
await fs.mkdir(dir, { recursive: true });
const products = JSON.parse(
  await fs.readFile("src/data/catalogue.json", "utf8"),
);
const editorialAssets = JSON.parse(
  await fs.readFile("docs/generated-assets.json", "utf8"),
);
const cart = [
  { productId: "3871", variantId: "standard", quantity: 1 },
  { productId: "3617", variantId: "standard", quantity: 1 },
];
const order = {
  id: "DEMO-VISUALQA",
  createdAt: "2026-12-16T08:00:00.000Z",
  items: cart.map((line) => {
    const p = products.find((p) => p.id === line.productId);
    return {
      ...line,
      name: p.shortName,
      image: p.images[0],
      unitPrice: p.price,
      variant: p.variants[0].label,
    };
  }),
  subtotal: 239800,
  total: 239800,
  shipping: 0,
  mode: "demo",
  status: "Demo placed",
};
const routes = [
  ["01-home", "/"],
  ["02-collection", "/collections/spiritual"],
  [
    "03-product",
    "/products/rising-horse-showpiece-golden-horse-statue-for-home-office",
  ],
  ["04-cart", "/cart"],
  ["05-checkout", "/checkout"],
  ["06-confirmation", "/order/success?reference=DEMO-VISUALQA"],
  ["07-account", "/account"],
  ["08-about", "/about"],
];
const browser = await chromium.launch({
  headless: true,
  executablePath:
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
});
const report = { stage, base, screens: [], consoleErrors: [] };
try {
  for (const width of [1440, 390]) {
    const context = await browser.newContext({
      viewport: { width, height: width === 1440 ? 1000 : 844 },
      baseURL: base,
      reducedMotion: "reduce",
      deviceScaleFactor: 1,
    });
    await context.addInitScript(
      ({ cart, order }) => {
        localStorage.setItem("shriji-consent", "denied");
        localStorage.setItem(
          "shriji-commerce-v1",
          JSON.stringify({
            state: {
              cart,
              wishlist: ["3871", "3817"],
              orders: [order],
              addresses: [],
              profile: { name: "Demo Shopper", email: "demo@example.com" },
            },
            version: 0,
          }),
        );
      },
      { cart, order },
    );
    const page = await context.newPage();
    page.on("console", (m) => {
      if (m.type() === "error")
        report.consoleErrors.push({ width, text: m.text() });
    });
    page.on("pageerror", (e) =>
      report.consoleErrors.push({ width, text: e.message }),
    );
    for (const [name, path] of routes) {
      const r = await page.goto(path, { waitUntil: "networkidle" });
      assert.equal(r.status(), 200, `${path}: ${r.status()}`);
      await page.evaluate(() => document.fonts.ready);
      if (name === "05-checkout") {
        for (const [key, value] of Object.entries({
          name: "Demo Shopper",
          phone: "9876543210",
          email: "demo@example.com",
          pincode: "201301",
          city: "Noida",
          address: "Example address for design preview",
        }))
          await page.locator(`#checkout-${key}`).fill(value);
        await page.locator("#checkout-state").selectOption("Uttar Pradesh");
      }
      await page.evaluate(async () => {
        for (const im of document.images) {
          if (im.loading === "lazy") im.loading = "eager";
        }
        await Promise.all(
          [...document.images].map((im) => im.decode().catch(() => {})),
        );
      });
      await page.evaluate(() => {
        if (document.activeElement instanceof HTMLElement)
          document.activeElement.blur();
        window.scrollTo({ top: 0, behavior: "instant" });
      });
      await page.waitForFunction(() => window.scrollY === 0);
      const metrics = await page.evaluate(() => ({
        width: innerWidth,
        scrollWidth: document.documentElement.scrollWidth,
        height: document.documentElement.scrollHeight,
        brokenImages: [...document.images]
          .filter((i) => !i.complete || !i.naturalWidth)
          .map((i) => i.src),
        clippedPanels: [
          ...document.querySelectorAll("main > .container, main > section"),
        ]
          .filter((element) => {
            const rect = element.getBoundingClientRect();
            return rect.left < -1 || rect.right > innerWidth + 1;
          })
          .map((element) => element.className),
      }));
      assert.ok(metrics.scrollWidth <= width, `${name} overflows at ${width}`);
      assert.deepEqual(metrics.brokenImages, [], `${name} has broken images`);
      assert.deepEqual(
        metrics.clippedPanels,
        [],
        `${name} has a panel clipped by the viewport`,
      );
      const sharpness = await page.evaluate((assets) => {
        return [...document.images].flatMap((element) => {
          const url = new URL(element.currentSrc || element.src);
          const path = url.searchParams.get("url") || url.pathname;
          const asset = assets.find((row) => row.asset === `public${path}`);
          if (!asset) return [];
          const rect = element.getBoundingClientRect();
          if (!rect.width || !rect.height) return [];
          const [width, height] = asset.exported;
          const ratios = [rect.width / width, rect.height / height];
          const scale =
            getComputedStyle(element).objectFit === "contain"
              ? Math.min(...ratios)
              : Math.max(...ratios);
          return [
            {
              asset: path,
              source: [width, height],
              box: [rect.width, rect.height],
              pixelsPerCssPixel: Number((1 / scale).toFixed(2)),
            },
          ];
        });
      }, editorialAssets);
      assert.ok(
        sharpness.every((image) => image.pixelsPerCssPixel >= 1),
        `${name} upscales editorial art at ${width}px`,
      );
      const filename = `${name}-${width}.png`;
      await page.screenshot({ path: `${dir}/${filename}`, fullPage: true });
      await page.screenshot({ path: `${dir}/${name}-${width}-viewport.png` });
      const regions = await page
        .locator("main > *, main > .container > *, .site-header, .announcement")
        .evaluateAll((els) =>
          els.map((el) => {
            const r = el.getBoundingClientRect();
            return {
              tag: el.tagName,
              class: el.className,
              top: r.top,
              width: r.width,
              height: r.height,
            };
          }),
        );
      report.screens.push({
        name,
        path,
        filename,
        ...metrics,
        regions,
        sharpness,
      });
    }
    await context.close();
  }
  await fs.writeFile(`${dir}/report.json`, JSON.stringify(report, null, 2));
  console.log(
    JSON.stringify({
      screens: report.screens.length,
      consoleErrors: report.consoleErrors.length,
      dir,
    }),
  );
} finally {
  await browser.close();
}
