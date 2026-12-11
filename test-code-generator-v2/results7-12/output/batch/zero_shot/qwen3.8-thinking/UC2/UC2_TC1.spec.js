import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_loginAndVerifyHome, step2_navigateToDashboard } from './UC2_TC1.functions.js';

test('UC2_TC1 - Apertura della dashboard con utente autorizzato', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC2_TC1', 'Apertura della dashboard con utente autorizzato');

  await step1_loginAndVerifyHome(page, reporter);
  await step2_navigateToDashboard(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});