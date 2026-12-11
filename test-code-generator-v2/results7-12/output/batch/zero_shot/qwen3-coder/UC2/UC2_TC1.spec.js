import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { openDashboard } from './UC2_TC1.functions.js';

test.describe('UC2_TC1 - Apertura della dashboard con utente autorizzato', () => {
  test('should open dashboard successfully with authorized user', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2_TC1", "Apertura della dashboard con utente autorizzato");
    
    try {
      await performValidLogin(page, reporter);
      
      await openDashboard(page, reporter);
      
      // Verify dashboard page is loaded
      await expect(page).toHaveURL(/dashboard/, { timeout: 20000 });
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});