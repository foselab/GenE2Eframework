import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndNavigate, selectMaxParameters, confirmSearch, verifyMaxParamResults } from './UC2.2_TC5.functions.js';

test("UC2.2_TC5 - Boundary test: ricerca con il massimo numero di parametri", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.2_TC5", "Boundary test: ricerca con il massimo numero di parametri");

    await loginAndNavigate(page, reporter);
    await selectMaxParameters(page, reporter);
    await confirmSearch(page, reporter);
    await verifyMaxParamResults(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});