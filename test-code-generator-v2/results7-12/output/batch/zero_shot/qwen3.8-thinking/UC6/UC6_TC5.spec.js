import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_loginFirstDevice, step2_loginSecondDevice, step3_logoutSecondDevice, step4_verifyFirstDevice } from './UC6_TC5.functions.js';

test('UC6_TC5 - Edge case: logout da dispositivo diverso', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC6_TC5', 'Edge case: logout da dispositivo diverso');

  await step1_loginFirstDevice(page, reporter);
  await step2_loginSecondDevice(page, reporter);
  await step3_logoutSecondDevice(page, reporter);
  await step4_verifyFirstDevice(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});