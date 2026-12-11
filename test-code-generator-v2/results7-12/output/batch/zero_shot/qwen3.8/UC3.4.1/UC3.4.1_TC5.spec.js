import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { interruptCensusSheetDownload } from './UC3.4.1_TC5.functions.js';

test.describe('UC3.4.1_TC5: Download scheda censimento interrotto', () => {
  test('Download scheda censimento interrotto', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.1_TC5", "Download scheda censimento interrotto");

    await interruptCensusSheetDownload(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});