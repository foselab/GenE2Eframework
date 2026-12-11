import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndOpenCensusSheet, searchWithMultipleParams, executeSearchWithMultipleParams } from './UC3.2_TC4.functions.js';

test("UC3.2_TC4 - Ricerca con molti parametri", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2_TC4", "Ricerca con molti parametri");

    await loginAndOpenCensusSheet(page, reporter);
    await searchWithMultipleParams(page, reporter);
    await executeSearchWithMultipleParams(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});