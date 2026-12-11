import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { openSaveTool } from '../UC4/UC4_TC1.functions.js';

import { navigateToInvestmentsSection, clickAddInvestmentButton, fillInvestmentFormWithInvalidData, attemptToConfirmNewInvestment } from './UC4.2_TC4.functions.js';

test.describe('UC4.2_TC4 - Aggiunta nuovo investimento con dati non validi', () => {
  test('should show error message when adding investment with invalid data', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC4.2_TC4", "Aggiunta nuovo investimento con dati non validi");
    
    try {
      await performValidLogin(page, null);
      
      await openSaveTool(page, null);
      await navigateToInvestmentsSection(page, reporter);
      await clickAddInvestmentButton(page, reporter);
      await fillInvestmentFormWithInvalidData(page, reporter);
      await attemptToConfirmNewInvestment(page, reporter);
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});