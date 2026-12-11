import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { downloadCensusSheetWithLongName } from './UC3.4.1_TC3.functions.js';

test.describe('UC3.4.1_TC3: Download scheda censimento con nome file lungo', () => {
  test('Download scheda censimento con nome file lungo', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.1_TC3", "Download scheda censimento con nome file lungo");

    await downloadCensusSheetWithLongName(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});