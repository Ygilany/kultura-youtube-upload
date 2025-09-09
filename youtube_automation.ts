import { chromium } from 'playwright';
import { youtubeLinks, courseName } from './youtube-links';

(async () => {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  // Assumes you are already logged in. If not, login manually before running this script.
  await page.goto('https://accessibilityresources.mediaspace.kaltura.com');
  console.log('Please ensure you are logged in.');
  await page.waitForTimeout(10000); // Wait 10 seconds for manual login if needed

  for (const link of youtubeLinks) {
    await page.goto('https://accessibilityresources.mediaspace.kaltura.com/youtube/entry/add/type/YouTube');
    await page.fill('input[name="externalContentId"]', link);
    await page.click('#test_entry');
    await page.waitForSelector('#Entry-name');
    const currentName = await page.inputValue('#Entry-name');
    await page.fill('#Entry-name', `${courseName} - ${currentName}`);
    await page.click('#Entry-submit');
    await page.waitForTimeout(2000); // Wait for save to complete
    console.log(`Processed: ${link}`);
  }

  await browser.close();
})();
