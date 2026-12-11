import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_accessWithoutLogin, step2_tryAccessLogout } from './UC6_TC2.functions.js';

test('UC6_TC2 - Tentativo di logout senza essere autenticato', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC6_TC2', 'Tentativo di logout senza essere autenticato');

  await step1_accessWithoutLogin(page, reporter);
  await step2_tryAccessLogout(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});