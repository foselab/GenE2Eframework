import { test, expect } from '@playwright/test';

import { changePassword, verifyPasswordChange } from './UC1_TC3.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC1_TC3: Cambio della prima password di accesso', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC1_TC3', 'Cambio della prima password di accesso');
  await changePassword(page, reporter);
  await verifyPasswordChange(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});