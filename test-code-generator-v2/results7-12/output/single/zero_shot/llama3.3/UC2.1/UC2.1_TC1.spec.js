import { test, expect } from '@playwright/test';

import { loginAndOpenDashboard } from '../UC2/UC2_TC1.functions.js';

import { downloadPdf, verifyDownloadSuccess } from './UC2.1_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC2.1_TC1: Download PDF con successo', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase("UC2.1_TC1", "Download PDF con successo");

  await loginAndOpenDashboard(page, reporter);
  await downloadPdf(page, reporter);
  await verifyDownloadSuccess(page, reporter);

  reporter.onTestEnd(test, { status: "passed" });
});