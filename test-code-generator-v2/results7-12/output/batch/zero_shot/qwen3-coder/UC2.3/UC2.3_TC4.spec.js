import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { openDashboardAndScrollToGeneralData, setInvalidElementsPerPage, verifyInvalidInputHandling } from './UC2.3_TC4.functions.js';

test.describe('UC2.3_TC4 - Visualizzazione tabella dati generali con numero di elementi per pagina non valido', () => {
  test('should handle invalid elements per page input correctly', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.3_TC4", "Visualizzazione tabella dati generali con numero di elementi per pagina non valido");
    
    try {
      await performValidLogin(page, reporter);
      
      await openDashboardAndScrollToGeneralData(page, reporter);
      
      await setInvalidElementsPerPage(page, reporter);
      
      await verifyInvalidInputHandling(page, reporter);
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});