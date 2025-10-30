const { chromium } = require('playwright');
const assert = require('assert');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto(`file://${__dirname}/../index.html`);

  const accordion = await page.waitForSelector('.sanfona-fechada');
  const panel = await page.evaluateHandle(el => el.nextElementSibling, accordion);

  // Click to open the accordion
  await accordion.click();
  await page.waitForTimeout(500); // Wait for animation
  let isPanelVisible = await page.evaluate(el => window.getComputedStyle(el).display === 'block', panel);
  assert.strictEqual(isPanelVisible, true, 'The panel should be visible after the first click.');

  // Manually set style.display to 'block' to trigger the buggy code path.
  await page.evaluate(el => el.style.display = 'block', panel);

  // Click to close the accordion
  await accordion.click();
  await page.waitForTimeout(500); // Wait for animation
  isPanelVisible = await page.evaluate(el => window.getComputedStyle(el).display === 'block', panel);
  assert.strictEqual(isPanelVisible, false, 'The panel should be hidden after the second click.');

  // Click to open the accordion again. This should fail with the buggy code.
  await accordion.click();
  await page.waitForTimeout(500); // Wait for animation
  isPanelVisible = await page.evaluate(el => window.getComputedStyle(el).display === 'block', panel);
  assert.strictEqual(isPanelVisible, true, 'The panel should be visible after the third click.');


  await browser.close();
  console.log('Test passed!');
})().catch(err => {
  console.error(err);
  process.exit(1);
});
