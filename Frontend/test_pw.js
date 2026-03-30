const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  page.on('pageerror', error => console.log('PAGE ERROR:', error.message));
  
  try {
    await page.goto('http://localhost:5174', { waitUntil: 'load', timeout: 15000 });
    console.log('Page loaded successfully');
    const content = await page.content();
    if(content.includes('Something went wrong')) {
      console.log("ErrorBoundary caught something!");
    }
  } catch (err) {
    console.log('Navigation failed:', err);
  }

  await browser.close();
})();
