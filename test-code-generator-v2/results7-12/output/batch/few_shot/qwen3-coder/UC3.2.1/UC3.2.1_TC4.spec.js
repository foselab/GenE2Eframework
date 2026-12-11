import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { enterSearchWithSpecialCharacters, executeSearch, verifySearchResultsAccuracy } from './UC3.2.1_TC4.functions.js';

test("UC3.2.1_TC4 - Ricerca scheda censimento con caratteri speciali nel nome", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2.1_TC4", "Ricerca scheda censimento con caratteri speciali nel nome");

    await enterSearchWithSpecialCharacters(page, reporter);
    await executeSearch(page, reporter);
    await verifySearchResultsAccuracy(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});