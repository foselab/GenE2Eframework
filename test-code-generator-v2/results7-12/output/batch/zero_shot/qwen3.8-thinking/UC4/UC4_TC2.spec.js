import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { precondition_login, step1_tryAccessSave, step2_verifyAccessBlocked } from './UC4_TC2.functions.js';

test('UC4_TC2 - Apertura modulo SAVE senza autorizzazione', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC4_TC2', 'Apertura modulo SAVE senza autorizzazione');

  await precondition_login(page, reporter);
  await step1_tryAccessSave(page, reporter);
  await step2_verifyAccessBlocked(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});