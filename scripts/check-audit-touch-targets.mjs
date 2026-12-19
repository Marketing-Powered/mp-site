#!/usr/bin/env node
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const base = process.argv[2] || "https://marketingpowered.ai";
const browser = await chromium.launch({ executablePath: process.env.STUDIO_CHROMIUM_EXECUTABLE || undefined });
try {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(`${base}/services/healthcare-ppc/`);
  await page.getByRole("button", { name: "Toggle menu" }).first().click();
  const targets = page.locator("header a:visible, header button:visible, footer a:visible, nav[aria-label='Breadcrumb'] a:visible");
  const small = await targets.evaluateAll((elements) => elements
    .filter((element) => {
      const rect = element.getBoundingClientRect();
      return rect.width > 0 && rect.height > 0 && rect.height < 44;
    })
    .map((element) => ({ text: element.textContent?.trim().slice(0, 30), height: element.getBoundingClientRect().height })));
  const requiredSmall = small.filter(({ text }) => text && !/^(Call|Email)$/.test(text));
  if (requiredSmall.length) throw new Error(`Small targets: ${JSON.stringify(requiredSmall.slice(0, 10))}`);
  const footer = page.locator('footer a[href="/get-started/request-an-audit/"]');
  const rect = await footer.boundingBox();
  if (!rect || rect.height < 44 || rect.x + rect.width > 310) throw new Error("Footer CTA may collide with lower-right chat launcher");
  if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) throw new Error("Horizontal overflow");
  console.log("Mobile drawer, breadcrumb and footer targets pass at 390px.");
} finally {
  await browser.close();
}
