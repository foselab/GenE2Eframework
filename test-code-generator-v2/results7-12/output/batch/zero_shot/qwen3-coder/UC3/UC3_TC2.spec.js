import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { attemptAccessWithoutAuthentication } from './UC3_TC2.functions.js';

test.describe('UC3_TC2 - Tentativo di accesso senza autenticazione', () => {
  test('should deny access without authentication', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3_TC2", "Tentativo di accesso senza autenticazione");
    
    try {
      await attemptAccessWithoutAuthentication(page, reporter);
      
      // Verify authentication was denied
      await expect(page).toHaveURL(/login/, { timeout: 20000 });
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});