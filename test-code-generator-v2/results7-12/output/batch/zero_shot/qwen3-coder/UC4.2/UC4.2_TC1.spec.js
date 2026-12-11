import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { openSaveTool } from '../UC4/UC4_TC1.functions.js';

import { navigateToInvestmentsSection, clickAddInvestmentButton, fillInvestmentFormWithValidData, confirmNewInvestment } from './UC4.2_TC1.functions.js';

test.describe('UC4.2_TC1 - Aggiunta nuovo investimento con dati validi', () => {
  test('should add a new investment with valid data and show confirmation message', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC4.2_TC1", "Aggiunta nuovo investimento con dati validi");
    
    try {
      await performValidLogin(page, null);
      
      await openSaveTool(page, null);
      await navigateToInvestmentsSection(page, reporter);
      await clickAddInvestmentButton(page, reporter);
      await fillInvestmentFormWithValidData(page, reporter, 'Test Investment');
      await confirmNewInvestment(page, reporter);
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});