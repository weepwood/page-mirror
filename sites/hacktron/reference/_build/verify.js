const { chromium } = require('D:/App/DevEnv/caches/npm/cache/_npx/e41f203b7505f1fb/node_modules/playwright');
const BASE = process.argv[2] || 'http://127.0.0.1:18765/';
const TAG = process.argv[3] || 'local';

(async () => {
  const browser = await chromium.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: true,
    args: ['--no-sandbox', '--no-proxy-server', '--enable-unsafe-swiftshader', '--disable-dev-shm-usage'],
  });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  const problems = [];
  page.on('console', (m) => { if (m.type() === 'error') problems.push('console: ' + m.text().slice(0, 220)); });
  page.on('requestfailed', (r) => problems.push('request: ' + r.url().slice(0, 160) + ' ' + (r.failure() || {}).errorText));
  page.on('response', (r) => { if (r.status() >= 400) problems.push('http ' + r.status() + ': ' + r.url().slice(0, 160)); });

  await page.goto(BASE, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForTimeout(6000);
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  console.log('page height', height);

  // Scroll through the page so lazy-loaded scenes get a chance to run.
  for (let y = 0; y < height; y += 700) {
    await page.evaluate((v) => window.scrollTo(0, v), y);
    await page.waitForTimeout(350);
  }
  await page.waitForTimeout(7000);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(1200);

  await page.screenshot({ path: `${TAG}-full.png`, fullPage: true });
  await page.screenshot({ path: `${TAG}-hero.png` });
  for (const [name, y] of [['products', 1200], ['customers', 3300], ['press', 5000], ['pricing', 6500], ['footer', Math.max(0, height - 900)]]) {
    await page.evaluate((v) => window.scrollTo(0, v), y);
    await page.waitForTimeout(1500);
    await page.screenshot({ path: `${TAG}-${name}.png` });
  }

  // Inspect iframe health.
  const frames = await page.evaluate(() => [...document.querySelectorAll('iframe')].map((f) => ({
    src: f.getAttribute('src'),
    title: f.title,
    live: (() => { try { return f.contentDocument?.querySelector('.stage')?.dataset?.live ?? null; } catch { return 'cross-origin'; } })(),
    error: (() => { try { return f.contentDocument?.querySelector('.stage')?.dataset?.error ?? null; } catch { return null; } })(),
    canvas: (() => { try { return !!f.contentDocument?.querySelector('canvas'); } catch { return false; } })(),
  })));
  console.log('iframes', JSON.stringify(frames, null, 2));
  console.log('problems', problems.length);
  [...new Set(problems)].slice(0, 40).forEach((p) => console.log('  ', p));
  await browser.close();
})();
