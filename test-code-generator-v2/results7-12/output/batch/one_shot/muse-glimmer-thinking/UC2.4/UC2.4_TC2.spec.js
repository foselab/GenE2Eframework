import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { precondition, openDashboardPage, selectSingleCity, selectValidKPI, verifyErrorNoChart } from './UC2.4_TC2.functions.js';

test("UC2.4_TC2 - Selezione di un solo comune per benchmarking", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.4_TC2", "Selezione di un solo comune per benchmarking");
    await precondition(page, reporter);
    await openDashboardPage(page, reporter);
    await selectSingleCity(page, reporter);
    await selectValidKPI(page, reporter);
    await verifyErrorNoChart(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});