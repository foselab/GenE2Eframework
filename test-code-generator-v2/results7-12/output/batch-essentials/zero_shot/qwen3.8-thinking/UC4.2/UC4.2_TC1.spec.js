import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { precondition_login } from '../UC4/UC4_TC1.functions.js';

import { step1_navigateToInvestments, step2_clickAddInvestment, step3_fillValidForm, step4_confirmAndVerify } from './UC4.2_TC1.functions.js';

test('UC4.2_TC1 - Aggiunta nuovo investimento con dati validi', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC4.2_TC1', 'Aggiunta nuovo investimento con dati validi');

  await precondition_login(page, reporter);
  await step1_navigateToInvestments(page, reporter);
  await step2_clickAddInvestment(page, reporter);
  await step3_fillValidForm(page, reporter);
  await step4_confirmAndVerify(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});