import { test, expect } from '@playwright/test';

import { navigateToInvestmentsSection, addNewInvestment, fillInvestmentFormWithInvalidData, confirmNewInvestmentWithInvalidData } from './UC4.2_TC4.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC4.2_TC4: Aggiunta nuovo investimento con dati non validi', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC4.2_TC4', 'Aggiunta nuovo investimento con dati non validi');
  await navigateToInvestmentsSection(page, reporter);
  await addNewInvestment(page, reporter);
  await fillInvestmentFormWithInvalidData(page, reporter);
  await confirmNewInvestmentWithInvalidData(page, reporter);
  await expect(page.getByText('Errore: dati non validi')).toBeVisible({ timeout: 10000 });
  reporter.onTestEnd(test, { status: 'passed' });
});