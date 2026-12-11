import { test, expect } from '@playwright/test';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { openDashboard, verifyDashboardOpened } from '../UC2/UC2_TC1.functions.js';

import { retryDownloadPdf, verifyDownloadCompletedAgain } from './UC2_1_TC4.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC2_1_TC4: Download PDF con ripetizione della richiesta', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC2_1_TC4', 'Download PDF con ripetizione della richiesta');
  await loginWithValidCredentials(page, null);
  await openDashboard(page, reporter);
  await verifyDashboardOpened(page, reporter);
  await retryDownloadPdf(page, reporter);
  await verifyDownloadCompletedAgain(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});