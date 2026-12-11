import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performPasswordChangeWithInvalidChars } from './UC1_TC5.functions.js';

test.describe('UC1_TC5 - Inserimento di caratteri non ammessi nella password', () => {
  test('should display error message when invalid characters are used in password', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC1_TC5", "Inserimento di caratteri non ammessi nella password");
    
    try {
      await performPasswordChangeWithInvalidChars(page, reporter);
      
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