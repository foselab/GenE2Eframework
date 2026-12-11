import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_login, step2_clickLogout, step3_confirmLogout } from './UC6_TC1.functions.js';

test('UC6_TC1 - Logout utente con successo', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC6_TC1', 'Logout utente con successo');

  await step1_login(page, reporter);
  await step2_clickLogout(page, reporter);
  await step3_confirmLogout(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});