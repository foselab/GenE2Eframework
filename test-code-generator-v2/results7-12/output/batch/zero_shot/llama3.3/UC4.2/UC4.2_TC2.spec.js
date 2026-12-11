import { test, expect } from '@playwright/test';

import { navigateToInvestmentsSection, addNewInvestment, fillInvestmentFormWithMissingData, confirmNewInvestmentWithMissingData } from './UC4.2_TC2.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC4.2_TC2: Aggiunta nuovo investimento con dati mancanti', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC4.2_TC2', 'Aggiunta nuovo investimento con dati mancanti');
  await navigateToInvestmentsSection(page, reporter);
  await addNewInvestment(page, reporter);
  await fillInvestmentFormWithMissingData(page, reporter);
  await confirmNewInvestmentWithMissingData(page, reporter);
  await expect(page.getByText('Errore: dati mancanti')).toBeVisible({ timeout: 10000 });
  reporter.onTestEnd(test, { status: 'passed' });
});