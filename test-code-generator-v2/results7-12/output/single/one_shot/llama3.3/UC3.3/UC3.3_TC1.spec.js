import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndOpenCensusSheetSection, clickUploadButton, uploadValidSheet, checkUploadSuccess } from './UC3.3_TC1.functions.js';

test("UC3.3_TC1 - Caricamento scheda censimento con dati validi e formato supportato", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.3_TC1", "Caricamento scheda censimento con dati validi e formato supportato");

    await loginAndOpenCensusSheetSection(page, reporter);
    await clickUploadButton(page, reporter);
    await uploadValidSheet(page, reporter);
    await checkUploadSuccess(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});