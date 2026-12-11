import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { navigateToLogin } from './UC6_TC2.functions.js';

import { attemptLogout } from './UC6_TC2.functions.js';

test.describe('UC6_TC2 - Tentativo di logout senza essere autenticato', () => {
  test('should not allow logout without authentication', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC6_TC2", "Tentativo di logout senza essere autenticato");
    
    try {
      await navigateToLogin(page, reporter);
      
      await attemptLogout(page, reporter);
      
      // Verify we are still on login page
      await expect(page).toHaveURL(process.env.E2E_LOGIN_URL, { timeout: 10000 });
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});