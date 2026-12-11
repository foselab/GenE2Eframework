import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openCensusSheetPage, clickUploadButton, uploadSheetWithLongName } from './UC3.3_TC5.functions.js';

test("UC3.3_TC5 - Caricamento scheda censimento con nome file troppo lungo", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.3_TC5", "Caricamento scheda censimento con nome file troppo lungo");

    await openCensusSheetPage(page, reporter);
    await clickUploadButton(page, reporter);
    await uploadSheetWithLongName(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});