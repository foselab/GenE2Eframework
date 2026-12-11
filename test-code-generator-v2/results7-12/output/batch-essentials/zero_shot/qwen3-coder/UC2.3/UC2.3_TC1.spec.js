import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { openDashboardAndScrollToGeneralData, verifyTableVisibilityAndPagination } from './UC2.3_TC1.functions.js';

test.describe('UC2.3_TC1 - Visualizzazione tabella dati generali con impostazioni predefinite', () => {
  test('should display general data table with default settings', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.3_TC1", "Visualizzazione tabella dati generali con impostazioni predefinite");
    
    try {
      await performValidLogin(page, reporter);
      
      await openDashboardAndScrollToGeneralData(page, reporter);
      
      await verifyTableVisibilityAndPagination(page, reporter);
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});