import { test, expect } from '@playwright/test';

import { loginWithSqlInjection, verifyLoginErrorSqlInjection } from './UC1_TC6.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC1_TC6: Tentativo di SQL injection nel campo username', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC1_TC6', 'Tentativo di SQL injection nel campo username');
  await loginWithSqlInjection(page, reporter);
  await verifyLoginErrorSqlInjection(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});