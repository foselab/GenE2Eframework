import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { accessSearchSection, insertManyValidParameters, executeManySearch } from './UC3.2_TC4.functions.js';

test("UC3.2_TC4 - Ricerca con molti parametri", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2_TC4", "Ricerca con molti parametri");

    await accessSearchSection(page, reporter);
    await insertManyValidParameters(page, reporter);
    await executeManySearch(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});