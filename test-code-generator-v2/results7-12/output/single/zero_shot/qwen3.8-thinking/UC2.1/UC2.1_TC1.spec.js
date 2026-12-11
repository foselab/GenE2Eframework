import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import {
  precondition_onDashboard,
  step1_clickDownloadPDF,
  step2_verifyDownloadStarted,
  step3_verifyCompletion
} from './UC2.1_TC1.functions.js';

test.describe('UC2.1_TC1 - Download PDF con successo', () => {
  test('Download PDF con successo', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC2.1_TC1', 'Download PDF con successo');

    await precondition_onDashboard(page, reporter);
    const download = await step1_clickDownloadPDF(page, reporter);
    await step2_verifyDownloadStarted(page, download, reporter);
    await step3_verifyCompletion(page, download, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
  });
});