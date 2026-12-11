import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performSQLInjectionAttempt } from './UC1_TC6.functions.js';

test.describe('UC1_TC6 - Tentativo di SQL injection nel campo username', () => {
  test('should block SQL injection attempt and display generic error message', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC1_TC6", "Tentativo di SQL injection nel campo username");
    
    try {
      await performSQLInjectionAttempt(page, reporter);
      
      // Verify error message is displayed
      const errorMessage = await loginPage.getErrorMessage();
      expect(errorMessage).not.toBe('');
      
      // Verify that sensitive information is not exposed
      expect(errorMessage.toLowerCase()).not.toContain('database');
      expect(errorMessage.toLowerCase()).not.toContain('sql');
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});