// tests/performance/lighthouse-detail.test.js
const puppeteer = require('puppeteer');
const lighthouse = require('lighthouse').default;
const fs = require('fs');

(async () => {
  console.log('Starting Lighthouse performance test for: /article/1');
  let browser;
  try {
    // Launch headless Chrome
    browser = await puppeteer.launch({ 
      headless: true, 
      args: ['--no-sandbox', '--disable-setuid-sandbox'] 
    });
    
    const appUrl = 'http://localhost:3000/article/1';
    const wsPort = (new URL(browser.wsEndpoint())).port;
    
    console.log(`Running Lighthouse audit on ${appUrl} via port ${wsPort}...`);
    
    const { lhr } = await lighthouse(appUrl, {
      port: wsPort,
      output: 'json',
      logLevel: 'info',
    });

    // Ensure the reports directory exists
    if (!fs.existsSync('performance-reports')) {
      fs.mkdirSync('performance-reports');
    }

    // Save the report
    fs.writeFileSync('performance-reports/article-detail-lighthouse.json', JSON.stringify(lhr, null, 2));

    const perfScore = lhr.categories.performance.score * 100;
    const accScore = lhr.categories.accessibility.score * 100;
    console.log(`Lighthouse score for ${appUrl}:`);
    console.log(`  - Performance: ${perfScore.toFixed(0)}`);
    console.log(`  - Accessibility: ${accScore.toFixed(0)}`);

  } catch (error) {
    console.error('Error during Lighthouse test:', error);
    process.exit(1);
  } finally {
    if (browser) {
      await browser.close();
    }
  }
})();
