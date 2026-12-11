import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performFirstTimePasswordChange } from './UC1_TC3.functions.js';

test.describe('UC1_TC3 - Cambio della prima password di accesso', () => {
  test('should accept new password and authenticate user on first login', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC1_TC3", "Cambio della prima password di accesso");
    
    try {
      await performFirstTimePasswordChange(page, reporter);
      
      // Verify authentication was successful
      await expect(page).toHaveURL(/dashboard|home/, { timeout: 20000 });
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});