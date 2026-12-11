import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { openSaveTool } from '../UC4/UC4_TC1.functions.js';

import { navigateToInvestmentsSection, clickAddInvestmentButton, fillInvestmentFormPartiallyAndCancel, confirmCancellation } from './UC4.2_TC3.functions.js';

test.describe('UC4.2_TC3 - Aggiunta nuovo investimento e annullamento', () => {
  test('should show cancellation message when adding investment and cancelling', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC4.2_TC3", "Aggiunta nuovo investimento e annullamento");
    
    try {
      await performValidLogin(page, null);
      
      await openSaveTool(page, null);
      await navigateToInvestmentsSection(page, reporter);
      await clickAddInvestmentButton(page, reporter);
      await fillInvestmentFormPartiallyAndCancel(page, reporter);
      await confirmCancellation(page, reporter);
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});