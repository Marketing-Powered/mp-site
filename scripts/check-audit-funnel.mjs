#!/usr/bin/env node
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const base = process.argv[2] || "https://marketingpowered.ai";
const cases = [
  ["/get-started/", "audit-form"],
  ["/get-started/request-an-audit/", "audit-form"],
  ["/get-started/book-a-call/", "call-request-form"],
  ["/get-started/qualification/", "qualification-form"],
  ["/company/contact/", "contact-form"],
];
const browser = await chromium.launch({ executablePath: process.env.STUDIO_CHROMIUM_EXECUTABLE || undefined });
try {
  for (const width of [390, 1280]) {
    for (const [path, formId] of cases) {
      const page = await browser.newPage({ viewport: { width, height: 844 } });
      let requests = 0;
      await page.route("**/api/contact", async (route) => {
        requests++;
        const data = route.request().postDataJSON();
        if (!data.name || !data.email) throw new Error(`${path}: required lead fields missing`);
        await route.fulfill({ status: 200, contentType: "application/json", body: "{}" });
      });
      const response = await page.goto(base + path);
      if (response?.status() !== 200) throw new Error(`${path}: HTTP ${response?.status()}`);
      const action = page.locator(`main a[href="#${formId}"]`).first();
      if (!await action.isVisible()) throw new Error(`${path}: hero action does not target the form`);
      await action.click();
      const form = page.locator(`#${formId} form`);
      await form.waitFor();
      const required = await form.locator("[required]").all();
      for (const field of required) {
        const name = await field.getAttribute("name");
        if (await field.evaluate((element) => element.tagName) === "SELECT") {
          await field.selectOption({ index: 1 });
        } else {
          await field.fill(name === "email" ? "test@example.org" : name === "challenge" || name === "notes" ? "Please review our marketing setup." : "Test User");
        }
      }
      if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) {
        throw new Error(`${path}: horizontal overflow at ${width}px`);
      }
      await form.locator('button[type="submit"]').click();
      await page.waitForURL(/\/get-started\/thanks\//);
      if (requests !== 1) throw new Error(`${path}: expected one intercepted lead request, saw ${requests}`);
      await page.close();
    }
  }
  console.log("Five funnel routes passed at desktop and phone widths; every lead request was intercepted.");
} finally {
  await browser.close();
}
