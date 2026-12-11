import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openCensusSheetPage, clickUploadSchedaModalButton, uploadSheetWithSpecialChars, checkUploadSuccess } from './UC3.3_TC6.functions.js';

test("UC3.3_TC6 - Caricamento scheda censimento con caratteri speciali nel nome del file", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.3_TC6", "Caricamento scheda censimento con caratteri speciali nel nome del file");

    await openCensusSheetPage(page, reporter);
    await clickUploadSchedaModalButton(page, reporter);
    await uploadSheetWithSpecialChars(page, reporter);
    await checkUploadSuccess(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});