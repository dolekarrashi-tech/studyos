import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';

const baseURL = process.env.SCREENSHOT_URL || 'http://127.0.0.1:4173';
await mkdir('screenshots', { recursive: true });
const browser = await chromium.launch({ headless: true });
try {
  const desktop = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
  await desktop.goto(baseURL, { waitUntil: 'networkidle', timeout: 60000 });
  await desktop.screenshot({ path: 'screenshots/desktop.png', fullPage: true });
  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await mobile.goto(baseURL, { waitUntil: 'networkidle', timeout: 60000 });
  await mobile.screenshot({ path: 'screenshots/mobile.png', fullPage: true });
  console.log('Captured desktop and mobile screenshots from', baseURL);
} finally { await browser.close(); }
