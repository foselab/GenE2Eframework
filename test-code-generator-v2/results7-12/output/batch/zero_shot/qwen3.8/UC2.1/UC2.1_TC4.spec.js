import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { downloadPdfWithRepeatedRequest } from './UC2.1_TC4.functions.js';

test.describe('UC2.1_TC4: Download PDF con ripetizione della richiesta', () => {
  test('Download PDF con ripetizione della richiesta', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.1_TC4", "Download PDF con ripetizione della richiesta");

    await downloadPdfWithRepeatedRequest(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});