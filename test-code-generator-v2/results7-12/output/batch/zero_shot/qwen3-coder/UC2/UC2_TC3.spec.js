import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { verifyUserRoleFeatures } from './UC2_TC3.functions.js';

test.describe('UC2_TC3 - Apertura della dashboard con diverse autorizzazioni', () => {
  test('should adapt dashboard to user permissions', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2_TC3", "Apertura della dashboard con diverse autorizzazioni");
    
    try {
      await performValidLogin(page, reporter);
      
      await verifyUserRoleFeatures(page, reporter);
      
      // Verify dashboard page is loaded
      await expect(page).toHaveURL(/dashboard|home/, { timeout: 20000 });
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});