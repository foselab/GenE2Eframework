import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { openDashboard } from '../UC2/UC2_TC1.functions.js';

import { selectSingleCityAndTryKPI } from './UC2.4_TC2.functions.js';

test.describe('UC2.4_TC2 - Selezione di un solo comune per benchmarking', () => {
  test('should show error when selecting only one city and try to confirm', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.4_TC2", "Selezione di un solo comune per benchmarking");
    
    try {
      await performValidLogin(page, reporter);
      
      await openDashboard(page, reporter);
      
      const results = await selectSingleCityAndTryKPI(page, reporter);
      
      expect(results).toBe(false);
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});