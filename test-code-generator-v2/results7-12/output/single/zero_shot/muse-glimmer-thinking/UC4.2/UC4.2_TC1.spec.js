import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { ensurePreconditionUC4, navigateToInvestmentsSection, clickAddInvestment, fillInvestmentForm, confirmInvestmentAddition } from './UC4.2_TC1.functions.js';

test('UC4.2_TC1 - Aggiunta nuovo investimento con dati validi', async ({ page }, testInfo) => {
  const browserName = testInfo.project.name;
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC4.2_TC1', 'Aggiunta nuovo investimento con dati validi');
  await ensurePreconditionUC4(page, reporter);
  await navigateToInvestmentsSection(page, reporter);
  await clickAddInvestment(page, reporter);
  await fillInvestmentForm(page, reporter);
  await confirmInvestmentAddition(page, reporter);
  reporter.onTestEnd(testInfo, { status: 'passed' });
});