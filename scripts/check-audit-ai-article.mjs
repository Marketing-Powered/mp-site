#!/usr/bin/env node
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const base = process.argv[2] || "https://marketingpowered.ai";
const browser = await chromium.launch({ executablePath: process.env.STUDIO_CHROMIUM_EXECUTABLE || undefined });
try {
  for (const width of [1280, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 844 } });
    const response = await page.goto(`${base}/top-10-open-source-ai-models-of-2026/`);
    if (response?.status() !== 200) throw new Error(`${width}: article failed to load`);
    const early = page.locator('main header a[href="/tools/ai-server-tco-calculator/"]');
    const ending = page.locator('main aside[aria-label="Next step"] a[href="/services/private-ai-agency/"]');
    if (!await early.isVisible() || !await ending.isVisible()) throw new Error(`${width}: early or end action is missing`);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
    if (overflow) throw new Error(`${width}: horizontal scrolling`);
    await page.close();
  }
  for (const path of ["/tools/ai-server-tco-calculator/", "/services/private-ai-agency/"]) {
    const response = await fetch(base + path);
    if (!response.ok) throw new Error(`${path}: destination returned ${response.status}`);
  }
  console.log("AI article actions and destinations passed at desktop and phone widths.");
} finally {
  await browser.close();
}
