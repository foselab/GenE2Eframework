import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { preconditionUC345_TC3, selectDetailPartialData, verifyMissingDataMessage, checkAddOptions } from './UC3.4.5_TC3.functions.js';

test("UC3.4.5_TC3 - Visualizzazione dettaglio scheda censimento con dati mancanti", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.5_TC3", "Visualizzazione dettaglio scheda censimento con dati mancanti");
    await preconditionUC345_TC3(page, reporter);
    await selectDetailPartialData(page, reporter);
    await verifyMissingDataMessage(page, reporter);
    await checkAddOptions(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});