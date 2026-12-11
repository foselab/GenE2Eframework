import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { downloadPdfWithFormatVerification } from './UC2.1_TC5.functions.js';

test.describe('UC2.1_TC5: Download PDF con verifica del formato del file', () => {
  test('Download PDF con verifica del formato del file', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.1_TC5", "Download PDF con verifica del formato del file");

    await downloadPdfWithFormatVerification(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});