import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { openDashboard } from '../UC2/UC2_TC1.functions.js';

import { searchAndSelectCityAndKPI } from './UC2.4_TC5.functions.js';

test.describe('UC2.4_TC5 - Usabilità: selezione dei comuni e KPI tramite ricerca', () => {
  test('should find cities and KPI easily and display chart clearly', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.4_TC5", "Usabilità: selezione dei comuni e KPI tramite ricerca");
    
    try {
      await performValidLogin(page, reporter);
      
      await openDashboard(page, reporter);
      
      const results = await searchAndSelectCityAndKPI(page, reporter);
      
      expect(results).toBe(true);
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});