import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { openDashboardAndScrollToGeneralData, selectMunicipalityQuickly, verifyQuickSelectionFunctionality } from './UC2.3_TC6.functions.js';

test.describe('UC2.3_TC6 - Visualizzazione tabella dati generali con selezione rapida di comuni', () => {
  test('should allow quick municipality selection', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.3_TC6", "Visualizzazione tabella dati generali con selezione rapida di comuni");
    
    try {
      await performValidLogin(page, reporter);
      
      await openDashboardAndScrollToGeneralData(page, reporter);
      
      await selectMunicipalityQuickly(page, reporter);
      
      await verifyQuickSelectionFunctionality(page, reporter);
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});