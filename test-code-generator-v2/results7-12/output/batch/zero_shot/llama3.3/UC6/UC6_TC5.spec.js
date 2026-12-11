import { test, expect } from '@playwright/test';

import { loginWithValidCredentials, verifyLoginSuccess } from '../UC1/UC1_TC1.functions.js';

import { loginFromAnotherDevice, tryLogoutFromAnotherDevice, verifyLogoutSuccessFromAnotherDevice } from './UC6_TC5.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC6_TC5: Edge case: logout da dispositivo diverso', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC6_TC5', 'Edge case: logout da dispositivo diverso');
  await loginWithValidCredentials(page, reporter);
  await verifyLoginSuccess(page, reporter);
  const newPage = await page.context().newPage();
  await loginFromAnotherDevice(newPage, reporter);
  await tryLogoutFromAnotherDevice(newPage, reporter);
  await verifyLogoutSuccessFromAnotherDevice(newPage, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});