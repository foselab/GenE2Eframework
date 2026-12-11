import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { enterBoundaryValues, verifyBoundaryBehavior } from './UC4_TC5.functions.js';

test.describe('UC4_TC5 - Test di boundary nel modulo SAVE', () => {
  test('should handle boundary values in SAVE tool correctly', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC4_TC5", "Test di boundary nel modulo SAVE");
    
    try {
      await performValidLogin(page, null);
      
      await enterBoundaryValues(page, reporter);
      await verifyBoundaryBehavior(page, reporter);
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});