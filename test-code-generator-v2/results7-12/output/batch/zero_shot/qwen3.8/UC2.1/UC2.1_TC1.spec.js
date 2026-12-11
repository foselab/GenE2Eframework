import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { downloadPdfWithSuccess } from './UC2.1_TC1.functions.js';

test.describe('UC2.1_TC1: Download PDF con successo', () => {
  test('Download PDF con successo', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.1_TC1", "Download PDF con successo");

    await downloadPdfWithSuccess(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});