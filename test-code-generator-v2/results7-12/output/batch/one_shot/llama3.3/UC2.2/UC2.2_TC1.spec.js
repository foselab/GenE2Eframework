import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { selectComuneAndSearch, checkResults, checkDetails } from './UC2.2_TC1.functions.js';

test("UC2.2_TC1 - Ricerca impianti di illuminazione con parametri validi", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.2_TC1", "Ricerca impianti di illuminazione con parametri validi");

    await selectComuneAndSearch(page, reporter);
    await checkResults(page, reporter);
    await checkDetails(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});