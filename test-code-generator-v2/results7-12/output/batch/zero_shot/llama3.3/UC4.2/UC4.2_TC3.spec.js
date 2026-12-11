import { test, expect } from '@playwright/test';

import { navigateToInvestmentsSection, addNewInvestment, fillInvestmentFormPartially, cancelNewInvestment } from './UC4.2_TC3.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC4.2_TC3: Aggiunta nuovo investimento e annullamento', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC4.2_TC3', 'Aggiunta nuovo investimento e annullamento');
  await navigateToInvestmentsSection(page, reporter);
  await addNewInvestment(page, reporter);
  await fillInvestmentFormPartially(page, reporter);
  await cancelNewInvestment(page, reporter);
  await expect(page.getByText('Annullamento avvenuto con successo')).toBeVisible({ timeout: 10000 });
  reporter.onTestEnd(test, { status: 'passed' });
});