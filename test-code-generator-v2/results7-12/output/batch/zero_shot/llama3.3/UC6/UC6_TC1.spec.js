import { test, expect } from '@playwright/test';

import { loginWithValidCredentials, verifyLoginSuccess } from '../UC1/UC1_TC1.functions.js';

import { logoutUser, verifyLogoutSuccess } from './UC6_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC6_TC1: Logout utente con successo', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC6_TC1', 'Logout utente con successo');
  await loginWithValidCredentials(page, reporter);
  await verifyLoginSuccess(page, reporter);
  await logoutUser(page, reporter);
  await verifyLogoutSuccess(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});