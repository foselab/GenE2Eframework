import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { enterInvalidData, verifyErrorMessages } from './UC4_TC3.functions.js';

test.describe('UC4_TC3 - Navigazione nel modulo SAVE con input non validi', () => {
  test('should handle invalid inputs in SAVE tool correctly', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC4_TC3", "Navigazione nel modulo SAVE con input non validi");
    
    try {
      await performValidLogin(page, null);
      
      await enterInvalidData(page, reporter);
      await verifyErrorMessages(page, reporter);
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});