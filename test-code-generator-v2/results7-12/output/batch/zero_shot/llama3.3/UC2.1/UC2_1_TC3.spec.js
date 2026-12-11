import { test, expect } from '@playwright/test';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { openDashboard, verifyDashboardOpened } from '../UC2/UC2_TC1.functions.js';

import { verifyNoDownload } from './UC2_1_TC3.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC2_1_TC3: Download PDF senza conferma', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC2_1_TC3', 'Download PDF senza conferma');
  await loginWithValidCredentials(page, null);
  await openDashboard(page, reporter);
  await verifyDashboardOpened(page, reporter);
  await verifyNoDownload(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});