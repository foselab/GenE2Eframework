import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openCensusSheetPage, clickUploadSchedaModalButton, uploadNoSheet, checkUploadError } from './UC3.3_TC4.functions.js';

test("UC3.3_TC4 - Caricamento scheda censimento senza selezionare file", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.3_TC4", "Caricamento scheda censimento senza selezionare file");

    await openCensusSheetPage(page, reporter);
    await clickUploadSchedaModalButton(page, reporter);
    await uploadNoSheet(page, reporter);
    await checkUploadError(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});