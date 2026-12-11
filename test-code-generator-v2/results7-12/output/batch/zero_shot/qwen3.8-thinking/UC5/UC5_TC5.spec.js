import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_loginAndOpenMenu, step2_selectSpecialCharLanguage, step3_verifyDefaultLanguage } from './UC5_TC5.functions.js';

test('UC5_TC5 - Selezione lingua con caratteri speciali', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC5_TC5', 'Selezione lingua con caratteri speciali');

  await step1_loginAndOpenMenu(page, reporter);
  await step2_selectSpecialCharLanguage(page, reporter);
  await step3_verifyDefaultLanguage(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});