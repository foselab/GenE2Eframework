import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { verifyCrossBrowserCompatibility } from './UC2_TC4.functions.js';

test.describe('UC2_TC4 - Verifica della compatibilità con diversi browser', () => {
  test('should be compatible with different browsers', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2_TC4", "Verifica della compatibilità con diversi browser");
    
    try {
      await performValidLogin(page, reporter);
      
      await verifyCrossBrowserCompatibility(page, reporter);
      
      // Verify dashboard page is loaded
      await expect(page).toHaveURL(/dashboard|home/, { timeout: 20000 });
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});