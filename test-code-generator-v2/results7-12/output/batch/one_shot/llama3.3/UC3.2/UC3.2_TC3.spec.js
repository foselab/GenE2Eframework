import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { accessCensusSheetSectionWithLoginTC3, insertInvalidSearchParameters, tryToExecuteSearchWithInvalidParameters } from './UC3.2_TC3.functions.js';

test("UC3.2_TC3 - Ricerca con parametri non validi", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2_TC3", "Ricerca con parametri non validi");

    await accessCensusSheetSectionWithLoginTC3(page, reporter);
    await insertInvalidSearchParameters(page, reporter);
    await tryToExecuteSearchWithInvalidParameters(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});