import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performPreconditionUC2, selectMaxParameters, confirmSearchMax } from './UC2.2_TC5.functions.js';

test("UC2.2_TC5 - Boundary test: ricerca con il massimo numero di parametri", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.2_TC5", "Boundary test: ricerca con il massimo numero di parametri");
    await performPreconditionUC2(page, reporter);
    await selectMaxParameters(page, reporter);
    await confirmSearchMax(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});