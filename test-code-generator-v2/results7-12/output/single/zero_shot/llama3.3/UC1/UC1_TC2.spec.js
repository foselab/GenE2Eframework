import { test, expect } from '@playwright/test';

import { loginWithInvalidCredentials, clickLoginButton, verifyErrorMessage, verifyRetryAccess } from './UC1_TC2.functions.js';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC1_TC2: Login con credenziali errate', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC1_TC2', 'Login con credenziali errate');

  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginWithInvalidCredentials(page, reporter);
  await clickLoginButton(page, reporter);
  await verifyErrorMessage(page, reporter);
  await verifyRetryAccess(page, reporter);

  reporter.onTestEnd(test, { status: 'passed' });
});