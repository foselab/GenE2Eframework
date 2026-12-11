import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndNavigateToCensusSheet, verifySearchBarVisible, insertSearchParameters, verifySearchResults } from './UC3.2_TC1.functions.js';

test("UC3.2_TC1 - Ricerca con parametri validi", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2_TC1", "Ricerca con parametri validi");

    await loginAndNavigateToCensusSheet(page, reporter);
    await verifySearchBarVisible(page, reporter);
    await insertSearchParameters(page, reporter);
    await verifySearchResults(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});