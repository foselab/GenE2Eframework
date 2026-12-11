import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndAccessCensusSheetPage, downloadCensusSheetAndInterrupt, checkInterruptedDownload } from './UC3.4.1_TC5.functions.js';

test("UC3.4.1_TC5 - Download scheda censimento interrotto", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.1_TC5", "Download scheda censimento interrotto");

    await loginAndAccessCensusSheetPage(page, reporter);
    const download = await downloadCensusSheetAndInterrupt(page, reporter);
    await checkInterruptedDownload(page, download, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});