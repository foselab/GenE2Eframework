import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { precondition, openDashboardPage, searchAndSelectCities, searchAndSelectKPI, verifyChartDisplayed } from './UC2.4_TC5.functions.js';

test("UC2.4_TC5 - Usabilità: selezione dei comuni e KPI tramite ricerca", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.4_TC5", "Usabilità: selezione dei comuni e KPI tramite ricerca");
    await precondition(page, reporter);
    await openDashboardPage(page, reporter);
    await searchAndSelectCities(page, reporter);
    await searchAndSelectKPI(page, reporter);
    await verifyChartDisplayed(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});