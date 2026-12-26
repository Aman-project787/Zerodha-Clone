const { Builder } = require('selenium-webdriver');

// Vite dev server of Frontend/vite-project (default port 5173)
const BASE_URL = process.env.APP_URL || 'http://localhost:5173';

describe('Zerodha landing page', () => {
  let driver;

  beforeAll(async () => {
    // The BrowserStack SDK injects the remote hub and capabilities at runtime.
    driver = await new Builder().build();
  });

  afterAll(async () => {
    if (driver) await driver.quit();
  });

  test('loads with the expected title', async () => {
    await driver.get(BASE_URL);
    const title = await driver.getTitle();
    expect(title).toContain('Zerodha');
  });
});
