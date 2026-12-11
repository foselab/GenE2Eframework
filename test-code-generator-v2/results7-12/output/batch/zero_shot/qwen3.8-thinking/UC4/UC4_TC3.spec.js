import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { precondition_login, step1_fillInvalidData, step2_verifyErrors } from './UC4_TC3.functions.js';

test('UC4_TC3 - Navigazione nel modulo SAVE con input non validi', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC4_TC3', 'Navigazione nel modulo SAVE con input non validi');

  await precondition_login(page, reporter);
  await step1_fillInvalidData(page, reporter);
  await step2_verifyErrors(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});