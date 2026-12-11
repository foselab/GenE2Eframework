import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { navigateToCensusSheet, enterInvalidSearchParameters, attemptSearchWithInvalidParameters } from './UC3.2_TC3.functions.js';

test("UC3.2_TC3 - Ricerca con parametri non validi", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2_TC3", "Ricerca con parametri non validi");

    await navigateToCensusSheet(page, reporter);
    await enterInvalidSearchParameters(page, reporter);
    await attemptSearchWithInvalidParameters(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});