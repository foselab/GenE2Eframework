import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { downloadCensusSheetWithSpecialChars } from './UC3.4.1_TC4.functions.js';

test.describe('UC3.4.1_TC4: Download scheda censimento con caratteri speciali nel nome', () => {
  test('Download scheda censimento con caratteri speciali nel nome', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.1_TC4", "Download scheda censimento con caratteri speciali nel nome");

    await downloadCensusSheetWithSpecialChars(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});