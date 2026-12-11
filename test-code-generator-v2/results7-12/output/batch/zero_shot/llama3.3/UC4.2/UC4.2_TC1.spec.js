import { test, expect } from '@playwright/test';

import { navigateToInvestmentsSection, addNewInvestment, fillInvestmentForm, confirmNewInvestment } from './UC4.2_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC4.2_TC1: Aggiunta nuovo investimento con dati validi', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC4.2_TC1', 'Aggiunta nuovo investimento con dati validi');
  await navigateToInvestmentsSection(page, reporter);
  await addNewInvestment(page, reporter);
  await fillInvestmentForm(page, reporter);
  await confirmNewInvestment(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});