#!/usr/bin/env node
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const base = process.argv[2] || "https://marketingpowered.ai";
const browser = await chromium.launch({ executablePath: process.env.STUDIO_CHROMIUM_EXECUTABLE || undefined });
try {
  for (const width of [1280, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 844 } });
    await page.goto(`${base}/services/healthcare-ppc/`, { waitUntil: "domcontentloaded" });
    const buttons = page.locator('button[aria-controls$="-answer-0"], button[aria-controls$="-answer-1"]');
    if (await buttons.count() !== 2) throw new Error(`${width}: expected two FAQ controls`);
    const first = buttons.nth(0);
    const second = buttons.nth(1);
    const firstId = await first.getAttribute("aria-controls");
    const secondId = await second.getAttribute("aria-controls");
    if (!firstId || !secondId || firstId === secondId) throw new Error(`${width}: FAQ IDs are missing or duplicated`);
    if (await first.getAttribute("aria-expanded") !== "true" || await second.getAttribute("aria-expanded") !== "false") {
      throw new Error(`${width}: incorrect initial FAQ state`);
    }
    await second.click();
    if (await first.getAttribute("aria-expanded") !== "false" || await second.getAttribute("aria-expanded") !== "true") {
      throw new Error(`${width}: FAQ toggle state did not update`);
    }
    if (!await page.locator(`[id="${secondId}"]`).isVisible()) throw new Error(`${width}: expanded FAQ answer is hidden`);
    if (await page.locator(`[id="${firstId}"]`).isVisible()) throw new Error(`${width}: collapsed FAQ answer is visible`);
    await page.close();
  }
  console.log("FAQ controls and answer visibility passed at desktop and phone widths.");
} finally {
  await browser.close();
}
