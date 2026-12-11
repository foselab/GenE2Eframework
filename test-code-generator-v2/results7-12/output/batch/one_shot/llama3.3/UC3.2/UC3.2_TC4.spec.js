import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { accessCensusSheetSectionWithLoginTC4, insertManyValidSearchParameters, executeSearchWithManyParameters } from './UC3.2_TC4.functions.js';

test("UC3.2_TC4 - Ricerca con molti parametri", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2_TC4", "Ricerca con molti parametri");

    await accessCensusSheetSectionWithLoginTC4(page, reporter);
    await insertManyValidSearchParameters(page, reporter);
    await executeSearchWithManyParameters(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});