import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { openSaveTool } from '../UC4/UC4_TC1.functions.js';

import { navigateToInvestmentsSection, clickAddInvestmentButton, fillInvestmentFormWithBoundaryData, confirmNewInvestment } from './UC4.2_TC5.functions.js';

test.describe('UC4.2_TC5 - Boundary test: aggiunta di un investimento con dati al limite dei campi', () => {
  test('should handle investment with boundary data correctly', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC4.2_TC5", "Boundary test: aggiunta di un investimento con dati al limite dei campi");
    
    try {
      await performValidLogin(page, null);
      
      await openSaveTool(page, null);
      await navigateToInvestmentsSection(page, reporter);
      await clickAddInvestmentButton(page, reporter);
      await fillInvestmentFormWithBoundaryData(page, reporter);
      await confirmNewInvestment(page, reporter);
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});