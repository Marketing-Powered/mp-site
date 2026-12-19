#!/usr/bin/env node
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const base = process.argv[2] || "https://marketingpowered.ai";
const browser = await chromium.launch({ executablePath: process.env.STUDIO_CHROMIUM_EXECUTABLE || undefined });
const tools = [
  "cpa-benchmark-calculator",
  "ai-server-tco-calculator",
  "paid-media-readiness-assessment",
  "meta-ads-readiness-score",
  "intake-funnel-health-check",
  "attribution-tracking-audit",
  "llm-visibility-check",
];
try {
  for (const slug of tools) {
    const page = await browser.newPage();
    await page.goto(`${base}/tools/${slug}/`, { waitUntil: "domcontentloaded" });
    if (slug === "cpa-benchmark-calculator") {
      await page.locator('input[type="number"]').nth(0).fill("50000");
      await page.locator('input[type="number"]').nth(1).fill("125");
    }
    if (slug === "llm-visibility-check") {
      await page.getByPlaceholder("Your brand, exactly as marketed").fill("Example Brand");
    }
    const handoff = page.locator("[data-tool-handoff]");
    await handoff.waitFor();
    await handoff.click();
    await page.waitForURL(/\/get-started\/request-an-audit\//);
    const url = new URL(page.url());
    if (url.search || url.hash) throw new Error(`${slug}: handoff exposed context in the URL`);
    const challenge = page.locator('#audit-form textarea[name="challenge"]');
    await challenge.waitFor();
    await page.waitForFunction(() => !!document.querySelector('#audit-form textarea[name="challenge"]')?.value);
    const summary = await challenge.inputValue();
    if (!summary || slug === "cpa-benchmark-calculator" && !summary.includes("$400")) {
      throw new Error(`${slug}: form did not receive the calculated summary`);
    }
    const source = await page.locator('input[name="tool_source"]').inputValue();
    if (source !== `/tools/${slug}/`) throw new Error(`${slug}: wrong tool source ${source}`);
    await page.close();
  }
  const direct = await browser.newPage();
  await direct.goto(`${base}/get-started/request-an-audit/`);
  if (await direct.locator('input[name="tool_source"]').count()) throw new Error("Direct form has stale tool source");
  console.log("All seven tool handoffs populate the audit form without URL data; direct form stays clean.");
} finally {
  await browser.close();
}
