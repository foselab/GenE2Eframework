import { test, expect } from '@playwright/test';

import { loginWithInvalidPassword, verifyLoginErrorInvalidPassword } from './UC1_TC5.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC1_TC5: Inserimento di caratteri non ammessi nella password', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC1_TC5', 'Inserimento di caratteri non ammessi nella password');
  await loginWithInvalidPassword(page, reporter);
  await verifyLoginErrorInvalidPassword(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});