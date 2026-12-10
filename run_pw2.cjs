const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-setuid-sandbox'] });
  const page = await browser.newPage();
  
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  page.on('pageerror', err => console.log('PAGE ERROR:', err.message));
  
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);
  
  const rootHtml = await page.evaluate(() => document.getElementById('root').innerHTML);
  console.log("ROOT HTML LENGTH:", rootHtml.length);
  if (rootHtml.length < 500) {
     console.log("ROOT HTML CONTENT:", rootHtml);
  }
  
  await browser.close();
})();
