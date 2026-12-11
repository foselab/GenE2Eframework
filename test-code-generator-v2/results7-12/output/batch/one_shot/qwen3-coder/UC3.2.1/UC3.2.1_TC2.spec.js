import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { enterNonExistentName, executeSearchForNonExistent, verifyNoResultsMessage } from './UC3.2.1_TC2.functions.js';

test("UC3.2.1_TC2 - Ricerca scheda censimento con nome non esistente", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2.1_TC2", "Ricerca scheda censimento con nome non esistente");

    await enterNonExistentName(page, reporter);
    await executeSearchForNonExistent(page, reporter);
    await verifyNoResultsMessage(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});