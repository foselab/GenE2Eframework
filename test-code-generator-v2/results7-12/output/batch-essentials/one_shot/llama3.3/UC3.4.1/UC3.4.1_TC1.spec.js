import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndAccessCensusSheetPage, downloadCensusSheet, checkDownloadedFile } from './UC3.4.1_TC1.functions.js';

test("UC3.4.1_TC1 - Download scheda censimento con successo", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.1_TC1", "Download scheda censimento con successo");

    await loginAndAccessCensusSheetPage(page, reporter);
    const download = await downloadCensusSheet(page, reporter);
    await checkDownloadedFile(page, download, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});