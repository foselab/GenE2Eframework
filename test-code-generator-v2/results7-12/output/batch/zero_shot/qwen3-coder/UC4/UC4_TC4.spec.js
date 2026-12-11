import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { performCommonOperations, evaluateUsability } from './UC4_TC4.functions.js';

test.describe('UC4_TC4 - Test di usabilità del modulo SAVE', () => {
  test('should perform common operations and evaluate usability of SAVE tool', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC4_TC4", "Test di usabilità del modulo SAVE");
    
    try {
      await performValidLogin(page, null);
      
      await performCommonOperations(page, reporter);
      await evaluateUsability(page, reporter);
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});