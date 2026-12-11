import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { prepareDashboard, clickDownloadPDF, confirmDownload, verifyCompletion } from './UC2.1_TC1.functions.js';

test('UC2.1_TC1 - Download PDF con successo', async ({ page }, testInfo) => {
  const browserName = testInfo.project.name;
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC2.1_TC1', 'Download PDF con successo');

  await prepareDashboard(page, reporter);
  await clickDownloadPDF(page, reporter);
  await confirmDownload(page, reporter);
  await verifyCompletion(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});