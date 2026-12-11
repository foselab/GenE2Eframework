import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndAccessCensusSheetPage, selectDeleteOperation, confirmDeletion } from './UC3.4.2_TC5.functions.js';

test("UC3.4.2_TC5 - Usabilità: eliminazione di scheda censimento con messaggio di conferma chiaro", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.2_TC5", "Usabilità: eliminazione di scheda censimento con messaggio di conferma chiaro");

    await loginAndAccessCensusSheetPage(page, reporter);
    await selectDeleteOperation(page, reporter);
    await confirmDeletion(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});