import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performInvalidLogin } from './UC1_TC2.functions.js';

test.describe('UC1_TC2 - Login con credenziali errate', () => {
  test('should display error message with invalid credentials', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC1_TC2", "Login con credenziali errate");
    
    try {
      await performInvalidLogin(page, reporter);
      
      // Verify error message is displayed
      const errorMessage = await loginPage.getErrorMessage();
      expect(errorMessage).not.toBe('');
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});