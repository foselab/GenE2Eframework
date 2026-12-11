import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_accessWithoutLogin, step2_invalidCredentials } from './UC3_TC2.functions.js';

test('UC3_TC2 - Tentativo di accesso senza autenticazione', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC3_TC2', 'Tentativo di accesso senza autenticazione');

  await step1_accessWithoutLogin(page, reporter);
  await step2_invalidCredentials(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});