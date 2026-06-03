const { expect, test } = require('@playwright/test');
import { logTcId } from "../utils/logging";

const sleep = require('util').promisify(setTimeout)
test('BStack local is working', async ({ page }) => {
  logTcId(page,test.info().title);

  await page.goto('http://bs-local.com:45454/');
  const title = await page.title();
  expect(title).toContain('BrowserStack Local');
});
