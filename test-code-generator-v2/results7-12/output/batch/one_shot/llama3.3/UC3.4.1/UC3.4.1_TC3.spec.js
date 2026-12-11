import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndAccessCensusSheetPage, downloadCensusSheetWithLongName, checkDownloadedFileWithLongName } from './UC3.4.1_TC3.functions.js';

test("UC3.4.1_TC3 - Download scheda censimento con nome file lungo", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.1_TC3", "Download scheda censimento con nome file lungo");

    await loginAndAccessCensusSheetPage(page, reporter);
    const download = await downloadCensusSheetWithLongName(page, reporter);
    await checkDownloadedFileWithLongName(page, download, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});