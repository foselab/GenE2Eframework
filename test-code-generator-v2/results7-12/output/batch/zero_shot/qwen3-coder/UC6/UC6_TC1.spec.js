import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { performLogout } from './UC6_TC1.functions.js';

test.describe('UC6_TC1 - Logout utente con successo', () => {
  test('should logout successfully', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC6_TC1", "Logout utente con successo");
    
    try {
      await performValidLogin(page, reporter);
      
      await expect(page).toHaveURL(/dashboard|home/, { timeout: 20000 });
      
      await performLogout(page, reporter);
      
      // Verify logout was successful by checking that we are on login page
      await expect(page).toHaveURL(process.env.E2E_LOGIN_URL, { timeout: 10000 });
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});