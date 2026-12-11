import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { openDashboardAndScrollToGeneralData, sortTableByMultipleColumns, verifyMultiColumnSorting } from './UC2.3_TC5.functions.js';

test.describe('UC2.3_TC5 - Visualizzazione tabella dati generali con ordinamento su più colonne', () => {
  test('should sort general data table correctly with multiple columns', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.3_TC5", "Visualizzazione tabella dati generali con ordinamento su più colonne");
    
    try {
      await performValidLogin(page, reporter);
      
      await openDashboardAndScrollToGeneralData(page, reporter);
      
      await sortTableByMultipleColumns(page, reporter);
      
      await verifyMultiColumnSorting(page, reporter);
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});