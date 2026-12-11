import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { navigateToCensusSheet, clickActionsButton, initiateDownload, simulateDownloadCancellation } from './UC3.4.1_TC5.functions.js';

test("UC3.4.1_TC5 - Download scheda censimento interrotto", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.1_TC5", "Download scheda censimento interrotto");

    await navigateToCensusSheet(page, reporter);
    await clickActionsButton(page, reporter);
    await initiateDownload(page, reporter);
    await simulateDownloadCancellation(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});