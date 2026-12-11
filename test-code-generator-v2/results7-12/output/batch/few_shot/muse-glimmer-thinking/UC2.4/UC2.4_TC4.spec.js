import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { setupPrecondition, selectMaxCities, chooseKPI, confirmAndVerifyChart } from './UC2.4_TC4.functions.js';

test("UC2.4_TC4 - Boundary test: selezione del massimo numero di comuni consentito", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.4_TC4", "Boundary test: selezione del massimo numero di comuni consentito");
    await setupPrecondition(page, reporter);
    await selectMaxCities(page, reporter);
    await chooseKPI(page, reporter);
    await confirmAndVerifyChart(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});