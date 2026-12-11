import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openCensusSheetPage, clickUploadSchedaModalButton, uploadValidSheet, clickUploadApplyButton } from './UC3.3_TC1.functions.js';

test("UC3.3_TC1 - Caricamento scheda censimento con dati validi e formato supportato", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.3_TC1", "Caricamento scheda censimento con dati validi e formato supportato");

    await openCensusSheetPage(page, reporter);
    await clickUploadSchedaModalButton(page, reporter);
    await uploadValidSheet(page, reporter);
    await clickUploadApplyButton(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});