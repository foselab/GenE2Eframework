import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { precondition, selectSingleCity, chooseValidKPI, attemptConfirm } from './UC2.4_TC2.functions.js';

test("UC2.4_TC2 - Selezione di un solo comune per benchmarking", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.4_TC2", "Selezione di un solo comune per benchmarking");
    await precondition(page, reporter);
    await selectSingleCity(page, reporter);
    await chooseValidKPI(page, reporter);
    await attemptConfirm(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});