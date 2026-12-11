import { test, expect } from '@playwright/test';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { openDashboardOnMobileDevices, verifyDashboardWorksOnMobileDevices } from './UC2_TC5.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC2_TC5: Apertura della dashboard su dispositivi mobili', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC2_TC5', 'Apertura della dashboard su dispositivi mobili');
  await loginWithValidCredentials(page, null);
  await openDashboardOnMobileDevices(page, reporter);
  await verifyDashboardWorksOnMobileDevices(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});