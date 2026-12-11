import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { setupPrecondition, insertNonExistentName, confirmSearch, verifyFeedback } from './UC3.2.1_TC2.functions.js';

test("UC3.2.1_TC2 - Ricerca scheda censimento con nome non esistente", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2.1_TC2", "Ricerca scheda censimento con nome non esistente");
    await setupPrecondition(page, reporter);
    await insertNonExistentName(page, reporter);
    await confirmSearch(page, reporter);
    await verifyFeedback(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});