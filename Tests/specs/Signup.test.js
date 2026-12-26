const { Builder, By, until } = require('selenium-webdriver');

// Vite dev server of Frontend/vite-project (default port 5173)
const BASE_URL = process.env.APP_URL || 'http://localhost:5173';

describe('Signup page', () => {
  let driver;

  beforeAll(async () => {
    // The BrowserStack SDK injects the remote hub and capabilities at runtime.
    driver = await new Builder().build();
  });

  afterAll(async () => {
    if (driver) await driver.quit();
  });

  beforeEach(async () => {
    await driver.get(`${BASE_URL}/Signup`);
    await driver.wait(until.elementLocated(By.id('email')), 15000);
  });

  test('shows the signup form with email, username and password fields', async () => {
    const heading = await driver.findElement(By.css('#Data-Signup h4'));
    expect(await heading.getText()).toBe('Signup Account');

    const email = await driver.findElement(By.id('email'));
    const username = await driver.findElement(By.id('username'));
    const password = await driver.findElement(By.id('password'));
    expect(await email.getAttribute('placeholder')).toBe('Enter your email');
    expect(await username.getAttribute('placeholder')).toBe('Enter your username');
    expect(await password.getAttribute('type')).toBe('password');

    const button = await driver.findElement(By.css('#Data-Signup form button'));
    expect(await button.getText()).toBe('Signup');
  });

  test('accepts typed values in all fields', async () => {
    await driver.findElement(By.id('email')).sendKeys('demo.user@example.com');
    await driver.findElement(By.id('username')).sendKeys('demouser');
    await driver.findElement(By.id('password')).sendKeys('Password123');

    expect(await driver.findElement(By.id('email')).getAttribute('value')).toBe('demo.user@example.com');
    expect(await driver.findElement(By.id('username')).getAttribute('value')).toBe('demouser');
    expect(await driver.findElement(By.id('password')).getAttribute('value')).toBe('Password123');
  });

  test('does not submit when required fields are empty', async () => {
    await driver.findElement(By.css('#Data-Signup form button')).click();

    // Browser validation blocks submit: still on the signup page, email reported invalid
    expect(await driver.getCurrentUrl()).toContain('/Signup');
    const valid = await driver.executeScript(
      'return document.getElementById("email").checkValidity();'
    );
    expect(valid).toBe(false);
  });
});
