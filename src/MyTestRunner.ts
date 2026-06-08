import { chromium, webkit, expect, BrowserType } from '@playwright/test';



async function runTest(browserType: BrowserType<{}>) {
  const browser = await browserType.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto('https://playwright.dev/');
  await expect(page).toHaveTitle(/Playwright/);
  await browser.close();
  console.log(`✅ ${browserType.name()} test finished`);
}


// Immediately-invoked async function to run both tests in parallel
(async () => {
  try {
    await Promise.all([
     await runTest(chromium),
     await runTest(webkit)
    ]);
  } catch (err) {
    console.error('❌ One of the tests failed:', err);
  }
})();