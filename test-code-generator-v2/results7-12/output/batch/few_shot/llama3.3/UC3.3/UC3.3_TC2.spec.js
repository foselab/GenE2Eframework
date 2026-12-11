import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openCensusSheetPage, clickUploadButton, uploadInvalidSheet } from './UC3.3_TC2.functions.js';

test("UC3.3_TC2 - Caricamento scheda censimento con formato non supportato", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.3_TC2", "Caricamento scheda censimento con formato non supportato");

    await openCensusSheetPage(page, reporter);
    await clickUploadButton(page, reporter);
    await uploadInvalidSheet(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});