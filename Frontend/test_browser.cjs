const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  page.on('pageerror', error => console.log('PAGE ERROR:', error.message));
  
  try {
    await page.goto('http://localhost:5174', { waitUntil: 'networkidle0', timeout: 15000 });
    const html = await page.content();
    console.log('--- HTML CONTENT ---');
    console.log(html);
  } catch (err) {
    console.log('Navigation failed:', err);
  }

  await browser.close();
})();
