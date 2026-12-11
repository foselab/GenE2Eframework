import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { precondition, openDashboardPage, selectMultipleCities, selectValidKPI, verifyChartDisplayed } from './UC2.4_TC1.functions.js';

test("UC2.4_TC1 - Selezione di comuni e KPI validi per benchmarking", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.4_TC1", "Selezione di comuni e KPI validi per benchmarking");
    await precondition(page, reporter);
    await openDashboardPage(page, reporter);
    await selectMultipleCities(page, reporter);
    await selectValidKPI(page, reporter);
    await verifyChartDisplayed(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});