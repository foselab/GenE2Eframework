import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_loginAndOpenMenu, step2_selectEnglish, step3_verifyEnglish } from './UC5_TC2.functions.js';

test('UC5_TC2 - Selezione lingua inglese', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC5_TC2', 'Selezione lingua inglese');

  await step1_loginAndOpenMenu(page, reporter);
  await step2_selectEnglish(page, reporter);
  await step3_verifyEnglish(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});