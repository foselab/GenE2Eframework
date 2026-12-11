import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import {
  ensurePrecondition,
  clickDownloadPdf,
  confirmDownloadRequest,
  verifyDownloadCompletionMessage
} from './UC2.1_TC1.functions.js';

test('UC2.1_TC1 - Download PDF con successo', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC2.1_TC1', 'Download PDF con successo');

  await ensurePrecondition(page, reporter);

  const download = await clickDownloadPdf(page, reporter);
  await confirmDownloadRequest(download, reporter);
  await verifyDownloadCompletionMessage(download, reporter);

  reporter.onTestEnd(test, { status: 'passed' });
});