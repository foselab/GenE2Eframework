import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { attemptLogoutWithExpiredSession } from './UC6_TC4.functions.js';

test.describe('UC6_TC4 - Boundary test: logout con dati di sessione scaduti', () => {
  test('should handle expired session correctly', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC6_TC4", "Boundary test: logout con dati di sessione scaduti");
    
    try {
      await performValidLogin(page, reporter);
      
      await expect(page).toHaveURL(/dashboard|home/, { timeout: 20000 });
      
      // Simulate expired session by navigating to logout URL directly
      await attemptLogoutWithExpiredSession(page, reporter);
      
      // Verify we are redirected to login page
      await expect(page).toHaveURL(process.env.E2E_LOGIN_URL, { timeout: 10000 });
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});