import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_loginAndOpenMenu, step2_selectUnsupportedLanguage, step3_verifyDefaultLanguage } from './UC5_TC3.functions.js';

test('UC5_TC3 - Selezione lingua non supportata', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC5_TC3', 'Selezione lingua non supportata');

  await step1_loginAndOpenMenu(page, reporter);
  await step2_selectUnsupportedLanguage(page, reporter);
  await step3_verifyDefaultLanguage(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});