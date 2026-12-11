import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { openDashboardAndScrollToGeneralData, verifyAccessibility, verifyWCAGCompliance } from './UC2.3_TC7.functions.js';

test.describe('UC2.3_TC7 - Visualizzazione tabella dati generali con accessibilità per utenti disabili', () => {
  test('should display general data table with accessibility features', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.3_TC7", "Visualizzazione tabella dati generali con accessibilità per utenti disabili");
    
    try {
      await performValidLogin(page, reporter);
      
      await openDashboardAndScrollToGeneralData(page, reporter);
      
      await verifyAccessibility(page, reporter);
      
      await verifyWCAGCompliance(page, reporter);
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});