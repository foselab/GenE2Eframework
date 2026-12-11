import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { attemptDirectDashboardAccess } from './UC2_TC2.functions.js';

test.describe('UC2_TC2 - Tentativo di accesso alla dashboard senza autorizzazione', () => {
  test('should be denied access to dashboard without authorization', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2_TC2", "Tentativo di accesso alla dashboard senza autorizzazione");
    
    try {
      await performValidLogin(page, reporter);
      
      await attemptDirectDashboardAccess(page, reporter);
      
      // Verify login is required
      await expect(page).toHaveURL(/login|register/, { timeout: 20000 });
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});