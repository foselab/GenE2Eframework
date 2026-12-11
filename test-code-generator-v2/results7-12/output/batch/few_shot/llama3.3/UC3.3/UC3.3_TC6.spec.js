import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openCensusSheetPage, clickUploadButton, uploadSheetWithSpecialChars } from './UC3.3_TC6.functions.js';

test("UC3.3_TC6 - Caricamento scheda censimento con caratteri speciali nel nome del file", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.3_TC6", "Caricamento scheda censimento con caratteri speciali nel nome del file");

    await openCensusSheetPage(page, reporter);
    await clickUploadButton(page, reporter);
    await uploadSheetWithSpecialChars(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});