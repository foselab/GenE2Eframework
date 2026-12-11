import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { performLogout } from './UC6_TC3.functions.js';

test.describe('UC6_TC3 - Logout con più sessioni aperte', () => {
  test('should logout all sessions when one is closed', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC6_TC3", "Logout con più sessioni aperte");
    
    try {
      await performValidLogin(page, reporter);
      
      await expect(page).toHaveURL(/dashboard|home/, { timeout: 20000 });
      
      // Open a new tab and login
      const newPage = await page.context().newPage();
      await newPage.goto(process.env.E2E_LOGIN_URL);
      await performValidLogin(newPage, reporter);
      
      // Verify both tabs are authenticated
      await expect(page).toHaveURL(/dashboard|home/, { timeout: 10000 });
      await expect(newPage).toHaveURL(/dashboard|home/, { timeout: 10000 });
      
      // Logout from one tab
      await performLogout(page, reporter);
      
      // Verify both tabs are no longer authenticated
      await expect(page).toHaveURL(process.env.E2E_LOGIN_URL, { timeout: 10000 });
      await expect(newPage).toHaveURL(process.env.E2E_LOGIN_URL, { timeout: 10000 });
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});