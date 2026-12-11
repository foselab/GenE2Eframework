import { test, expect } from '@playwright/test';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { openDashboard, verifyDashboardOpened } from '../UC2/UC2_TC1.functions.js';

import { verifyPdfFile } from './UC2_1_TC5.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC2_1_TC5: Download PDF con verifica del formato del file', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC2_1_TC5', 'Download PDF con verifica del formato del file');
  await loginWithValidCredentials(page, null);
  await openDashboard(page, reporter);
  await verifyDashboardOpened(page, reporter);
  await verifyPdfFile(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});