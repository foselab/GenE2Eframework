import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_enterSqlInjection, step2_clickLogin, step3_verifySystemIntegrity } from './UC1_TC6.functions.js';

test('UC1_TC6 - Tentativo di SQL injection nel campo username', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC1_TC6', 'Tentativo di SQL injection nel campo username');

  await step1_enterSqlInjection(page, reporter);
  await step2_clickLogin(page, reporter);
  await step3_verifySystemIntegrity(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});