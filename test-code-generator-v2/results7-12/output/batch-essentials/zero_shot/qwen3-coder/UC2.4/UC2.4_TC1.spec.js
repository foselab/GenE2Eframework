import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { openDashboard } from '../UC2/UC2_TC1.functions.js';

import { selectMultipleCitiesAndKPI } from './UC2.4_TC1.functions.js';

test.describe('UC2.4_TC1 - Selezione di comuni e KPI validi per benchmarking', () => {
  test('should select multiple cities and valid KPI and display chart', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.4_TC1", "Selezione di comuni e KPI validi per benchmarking");
    
    try {
      await performValidLogin(page, reporter);
      
      await openDashboard(page, reporter);
      
      const results = await selectMultipleCitiesAndKPI(page, reporter);
      
      expect(results).toBe(true);
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});