import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_loginOnMobile, step2_verifyMobileFunctionality } from './UC2_TC5.functions.js';

test('UC2_TC5 - Apertura della dashboard su dispositivi mobili', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC2_TC5', 'Apertura della dashboard su dispositivi mobili');

  await step1_loginOnMobile(page, reporter);
  await step2_verifyMobileFunctionality(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});