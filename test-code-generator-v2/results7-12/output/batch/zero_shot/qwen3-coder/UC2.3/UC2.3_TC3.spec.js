import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { openDashboardAndScrollToGeneralData, selectNonExistentMunicipality, verifyErrorMessage } from './UC2.3_TC3.functions.js';

test.describe('UC2.3_TC3 - Visualizzazione tabella dati generali con selezione di comune non disponibile', () => {
  test('should display error message for non-existent municipality selection', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.3_TC3", "Visualizzazione tabella dati generali con selezione di comune non disponibile");
    
    try {
      await performValidLogin(page, reporter);
      
      await openDashboardAndScrollToGeneralData(page, reporter);
      
      await selectNonExistentMunicipality(page, reporter);
      
      await verifyErrorMessage(page, reporter);
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});