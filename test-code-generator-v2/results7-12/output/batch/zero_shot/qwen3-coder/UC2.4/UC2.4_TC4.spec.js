import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { openDashboard } from '../UC2/UC2_TC1.functions.js';

import { selectMaxCitiesAndValidKPI } from './UC2.4_TC4.functions.js';

test.describe('UC2.4_TC4 - Boundary test: selezione del massimo numero di comuni consentito', () => {
  test('should handle maximum number of cities and display chart correctly', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.4_TC4", "Boundary test: selezione del massimo numero di comuni consentito");
    
    try {
      await performValidLogin(page, reporter);
      
      await openDashboard(page, reporter);
      
      const results = await selectMaxCitiesAndValidKPI(page, reporter);
      
      expect(results).toBe(true);
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});