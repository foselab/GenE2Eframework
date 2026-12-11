import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openDashboardPage, selectAllParamsAndSearch, checkResults } from './UC2.2_TC5.functions.js';

test("UC2.2_TC5 - Boundary test: ricerca con il massimo numero di parametri", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.2_TC5", "Boundary test: ricerca con il massimo numero di parametri");

    await openDashboardPage(page, reporter);
    await selectAllParamsAndSearch(page, reporter);
    await checkResults(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});