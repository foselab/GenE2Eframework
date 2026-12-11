import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { accessCensusSheetSectionWithoutData, verifyNoDataMessage } from './UC3.1_TC2.functions.js';

test("UC3.1_TC2 - Visualizzazione schede censimento con nessun dato", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.1_TC2", "Visualizzazione schede censimento con nessun dato");

    await accessCensusSheetSectionWithoutData(page, reporter);
    await verifyNoDataMessage(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});