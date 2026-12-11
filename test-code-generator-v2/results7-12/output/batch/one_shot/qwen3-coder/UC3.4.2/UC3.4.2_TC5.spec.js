import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { navigateToCensusSheet, clickActionsButton, selectDeleteOperation, confirmDeleteOperation } from './UC3.4.2_TC5.functions.js';

test("UC3.4.2_TC5 - Usabilità: eliminazione di scheda censimento con messaggio di conferma chiaro", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.2_TC5", "Usabilità: eliminazione di scheda censimento con messaggio di conferma chiaro");

    await navigateToCensusSheet(page, reporter);
    await clickActionsButton(page, reporter);
    await selectDeleteOperation(page, reporter);
    await confirmDeleteOperation(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});