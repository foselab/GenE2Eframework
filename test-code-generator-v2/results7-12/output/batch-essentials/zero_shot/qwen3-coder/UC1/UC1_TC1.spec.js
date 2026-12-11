import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from './UC1_TC1.functions.js';

test.describe('UC1_TC1 - Login con credenziali valide', () => {
  test('should login successfully with valid credentials', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC1_TC1", "Login con credenziali valide");
    
    try {
      await performValidLogin(page, reporter);
      
      // Verify authentication was successful
      await expect(page).toHaveURL(/dashboard|home/, { timeout: 20000 });
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});