import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { downloadPdfWithErrorConfirmation } from './UC2.1_TC2.functions.js';

test.describe('UC2.1_TC2: Download PDF con errore di conferma', () => {
  test('Download PDF con errore di conferma', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.1_TC2", "Download PDF con errore di conferma");

    await downloadPdfWithErrorConfirmation(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});