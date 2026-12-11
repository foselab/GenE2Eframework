import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { navigateToCensusSheet, clickActionsButton, selectLongFileName, initiateDownload } from './UC3.4.1_TC3.functions.js';

test("UC3.4.1_TC3 - Download scheda censimento con nome file lungo", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.1_TC3", "Download scheda censimento con nome file lungo");

    await navigateToCensusSheet(page, reporter);
    await clickActionsButton(page, reporter);
    await selectLongFileName(page, reporter);
    await initiateDownload(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});