import { chromium } from 'playwright';

// Replace with your list of YouTube video links
const youtubeLinks: string[] = [
  "ZDXZ9BWXvgc",
  "8ShJFisFv9M",
  "Nsn9D7eMEIA",
  "AVftJmT2IYM",
  "DATgbw96hGc",
  "MDcW5dw7e5E",
  "IuDwjeEcVZg",
  "wXGa7i201Zw",
  "reTE7TOxX9Q",
  "cdGxq_vkDO0",
];

(async () => {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  // Assumes you are already logged in. If not, login manually before running this script.
  await page.goto('https://accessibilityresources.mediaspace.kaltura.com');
  console.log('Please ensure you are logged in.');
  await page.waitForTimeout(10000); // Wait 10 seconds for manual login if needed

  for (const link of youtubeLinks) {
    await page.goto('accessibilityresources.mediaspace.kaltura.com/youtube/entry/add/type/YouTube');
    await page.fill('input[name="externalContentId"]', link);
    await page.click('#test_entry');
    await page.waitForSelector('#Entry-name');
    const currentName = await page.inputValue('#Entry-name');
    await page.fill('#Entry-name', `IT3049C - ${currentName}`);
    await page.click('#Entry-submit');
    await page.waitForTimeout(2000); // Wait for save to complete
    console.log(`Processed: ${link}`);
  }

  await browser.close();
})();
