import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { navigateToCensusSheet, clickDetailActionForMissingData, verifyMissingDataMessage, checkMissingDataOptions } from './UC3.4.5_TC3.functions.js';

test("UC3.4.5_TC3 - Visualizzazione dettaglio scheda censimento con dati mancanti", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.5_TC3", "Visualizzazione dettaglio scheda censimento con dati mancanti");

    await navigateToCensusSheet(page, reporter);
    await clickDetailActionForMissingData(page, reporter);
    await verifyMissingDataMessage(page, reporter);
    await checkMissingDataOptions(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});