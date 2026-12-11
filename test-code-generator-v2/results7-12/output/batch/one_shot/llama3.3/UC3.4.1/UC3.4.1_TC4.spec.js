import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndAccessCensusSheetPage, downloadCensusSheetWithSpecialChars, checkDownloadedFileWithSpecialChars } from './UC3.4.1_TC4.functions.js';

test("UC3.4.1_TC4 - Download scheda censimento con caratteri speciali nel nome", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.1_TC4", "Download scheda censimento con caratteri speciali nel nome");

    await loginAndAccessCensusSheetPage(page, reporter);
    const download = await downloadCensusSheetWithSpecialChars(page, reporter);
    await checkDownloadedFileWithSpecialChars(page, download, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});