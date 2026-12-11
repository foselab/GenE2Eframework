import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { openDashboardAndScrollToGeneralData, sortTableByRegion, verifySortingFunctionality } from './UC2.3_TC2.functions.js';

test.describe('UC2.3_TC2 - Visualizzazione tabella dati generali con ordinamento personalizzato', () => {
  test('should sort general data table correctly', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.3_TC2", "Visualizzazione tabella dati generali con ordinamento personalizzato");
    
    try {
      await performValidLogin(page, reporter);
      
      await openDashboardAndScrollToGeneralData(page, reporter);
      
      await sortTableByRegion(page, reporter);
      
      await verifySortingFunctionality(page, reporter);
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});