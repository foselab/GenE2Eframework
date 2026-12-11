import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { performLogout } from './UC6_TC5.functions.js';

test.describe('UC6_TC5 - Edge case: logout da dispositivo diverso', () => {
  test('should handle logout from different device correctly', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC6_TC5", "Edge case: logout da dispositivo diverso");
    
    try {
      await performValidLogin(page, reporter);
      
      await expect(page).toHaveURL(/dashboard|home/, { timeout: 20000 });
      
      // Simulate logout from another device by navigating to logout URL directly
      await page.goto(process.env.E2E_SAVE_URL + '/logout');
      
      // Verify we are redirected to login page
      await expect(page).toHaveURL(process.env.E2E_LOGIN_URL, { timeout: 10000 });
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});