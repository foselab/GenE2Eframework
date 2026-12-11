import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { precondition_login } from '../UC4/UC4_TC1.functions.js';

import { step1_navigateToInvestments, step2_clickAddInvestment, step3_fillPartiallyAndCancel, step4_verifyCancellation } from './UC4.2_TC3.functions.js';

test('UC4.2_TC3 - Aggiunta nuovo investimento e annullamento', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC4.2_TC3', 'Aggiunta nuovo investimento e annullamento');

  await precondition_login(page, reporter);
  await step1_navigateToInvestments(page, reporter);
  await step2_clickAddInvestment(page, reporter);
  await step3_fillPartiallyAndCancel(page, reporter);
  await step4_verifyCancellation(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});