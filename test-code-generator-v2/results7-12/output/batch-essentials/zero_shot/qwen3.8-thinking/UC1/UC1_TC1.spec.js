import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_fillCredentials, step2_clickLogin, step3_verifySuccess } from './UC1_TC1.functions.js';

test('UC1_TC1 - Login con credenziali valide', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC1_TC1', 'Login con credenziali valide');

  await step1_fillCredentials(page, reporter);
  await step2_clickLogin(page, reporter);
  await step3_verifySuccess(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});