import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import {
  preconditionUC4,
  navigateToInvestmentsSection,
  clickAddInvestmentButton,
  fillInvestmentForm,
  confirmAddition
} from './UC4.2_TC1.functions.js';

test('UC4.2_TC1 - Aggiunta nuovo investimento con dati validi', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC4.2_TC1', 'Aggiunta nuovo investimento con dati validi');

  await preconditionUC4(page, reporter);
  await navigateToInvestmentsSection(page, reporter);
  await clickAddInvestmentButton(page, reporter);
  await fillInvestmentForm(page, reporter);
  await confirmAddition(page, reporter);

  reporter.onTestEnd(test, { status: 'passed' });
});