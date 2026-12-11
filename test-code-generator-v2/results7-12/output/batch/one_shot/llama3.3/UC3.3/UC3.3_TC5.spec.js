import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openCensusSheetPage, clickUploadSchedaModalButton, uploadSheetWithLongName, checkUploadSuccess } from './UC3.3_TC5.functions.js';

test("UC3.3_TC5 - Caricamento scheda censimento con nome file troppo lungo", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.3_TC5", "Caricamento scheda censimento con nome file troppo lungo");

    await openCensusSheetPage(page, reporter);
    await clickUploadSchedaModalButton(page, reporter);
    await uploadSheetWithLongName(page, reporter);
    await checkUploadSuccess(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});