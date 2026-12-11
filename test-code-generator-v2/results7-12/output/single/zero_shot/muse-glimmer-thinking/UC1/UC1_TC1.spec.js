import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { ensureNotAuthenticated, insertCredentials, clickLogin, verifySuccess } from './UC1_TC1.functions.js';

test('UC1_TC1 - Login con credenziali valide', async ({ page }, testInfo) => {
  const browserName = testInfo.project.name;
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC1_TC1', 'Login con credenziali valide');
  await ensureNotAuthenticated(page, reporter);
  await insertCredentials(page, reporter);
  await clickLogin(page, reporter);
  await verifySuccess(page, reporter);
  reporter.onTestEnd(testInfo, { status: 'passed' });
});