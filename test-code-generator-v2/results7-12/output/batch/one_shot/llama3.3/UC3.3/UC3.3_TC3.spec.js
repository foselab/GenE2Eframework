import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openCensusSheetPage, clickUploadSchedaModalButton, uploadLargeSheet, checkUploadError } from './UC3.3_TC3.functions.js';

test("UC3.3_TC3 - Caricamento scheda censimento con dimensione file eccessiva", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.3_TC3", "Caricamento scheda censimento con dimensione file eccessiva");

    await openCensusSheetPage(page, reporter);
    await clickUploadSchedaModalButton(page, reporter);
    await uploadLargeSheet(page, reporter);
    await checkUploadError(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});