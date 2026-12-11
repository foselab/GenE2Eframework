import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performLoginWithEmptyUsername } from './UC1_TC4.functions.js';

test.describe('UC1_TC4 - Tentativo di login con campo username vuoto', () => {
  test('should display error message when username is empty', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC1_TC4", "Tentativo di login con campo username vuoto");
    
    try {
      await performLoginWithEmptyUsername(page, reporter);
      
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