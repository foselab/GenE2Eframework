import { test, expect } from '@playwright/test';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { openDashboard, verifyDashboardOpened } from '../UC2/UC2_TC1.functions.js';

import { cancelDownloadPdf, verifyError } from './UC2_1_TC2.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC2_1_TC2: Download PDF con errore di conferma', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC2_1_TC2', 'Download PDF con errore di conferma');
  await loginWithValidCredentials(page, null);
  await openDashboard(page, reporter);
  await verifyDashboardOpened(page, reporter);
  await cancelDownloadPdf(page, reporter);
  await verifyError(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});