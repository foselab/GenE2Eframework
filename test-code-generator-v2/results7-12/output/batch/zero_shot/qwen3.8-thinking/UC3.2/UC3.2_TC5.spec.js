import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_precondition, step2_verifySearchBar, step3_enterSpecialChars, step4_verifyHandled } from './UC3.2_TC5.functions.js';

test('UC3.2_TC5 - Ricerca con caratteri speciali', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC3.2_TC5', 'Ricerca con caratteri speciali');

  await step1_precondition(page, reporter);
  await step2_verifySearchBar(page, reporter);
  await step3_enterSpecialChars(page, reporter);
  await step4_verifyHandled(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});