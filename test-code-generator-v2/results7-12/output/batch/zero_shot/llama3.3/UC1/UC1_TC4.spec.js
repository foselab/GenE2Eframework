import { test, expect } from '@playwright/test';

import { loginWithEmptyUsername, verifyLoginErrorEmptyUsername } from './UC1_TC4.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC1_TC4: Tentativo di login con campo username vuoto', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC1_TC4', 'Tentativo di login con campo username vuoto');
  await loginWithEmptyUsername(page, reporter);
  await verifyLoginErrorEmptyUsername(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});