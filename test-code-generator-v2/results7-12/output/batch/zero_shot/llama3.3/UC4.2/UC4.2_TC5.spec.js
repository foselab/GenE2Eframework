import { test, expect } from '@playwright/test';

import { navigateToInvestmentsSection, addNewInvestment, fillInvestmentFormWithBoundaryData, confirmNewInvestmentWithBoundaryData } from './UC4.2_TC5.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC4.2_TC5: Boundary test: aggiunta di un investimento con dati al limite dei campi', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC4.2_TC5', 'Boundary test: aggiunta di un investimento con dati al limite dei campi');
  await navigateToInvestmentsSection(page, reporter);
  await addNewInvestment(page, reporter);
  await fillInvestmentFormWithBoundaryData(page, reporter);
  await confirmNewInvestmentWithBoundaryData(page, reporter);
  await expect(page.getByText('Conferma aggiunta investimento')).toBeVisible({ timeout: 10000 });
  reporter.onTestEnd(test, { status: 'passed' });
});