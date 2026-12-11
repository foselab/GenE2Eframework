import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openDashboard, searchAndSelectCities, selectValidKPI, verifyChartIsDisplayed } from './UC2.4_TC5.functions.js';

test("UC2.4_TC5 - Usabilità: selezione dei comuni e KPI tramite ricerca", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.4_TC5", "Usabilità: selezione dei comuni e KPI tramite ricerca");

    await openDashboard(page, reporter);
    await searchAndSelectCities(page, reporter);
    await selectValidKPI(page, reporter);
    await verifyChartIsDisplayed(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});