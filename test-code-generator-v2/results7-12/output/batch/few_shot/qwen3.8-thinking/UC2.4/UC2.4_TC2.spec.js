import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { executePrecondition, selectSingleCity, trySelectKPI, verifyErrorState } from './UC2.4_TC2.functions.js';

test("UC2.4_TC2 - Selezione di un solo comune per benchmarking", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.4_TC2", "Selezione di un solo comune per benchmarking");

    await executePrecondition(page, reporter);
    await selectSingleCity(page, reporter);
    await trySelectKPI(page, reporter);
    await verifyErrorState(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});