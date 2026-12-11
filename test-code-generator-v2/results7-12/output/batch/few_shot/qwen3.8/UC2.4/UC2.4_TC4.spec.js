import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginToPlatform, openDashboard } from '../UC2/UC2_TC1.functions.js';

import { selectMaxCities, selectKPIForMaxCities, confirmAndVerifyMaxCitiesChart } from './UC2.4_TC4.functions.js';

test("UC2.4_TC4 - Boundary test: selezione del massimo numero di comuni consentito", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.4_TC4", "Boundary test: selezione del massimo numero di comuni consentito");

    await loginToPlatform(page, null);
    await openDashboard(page, null);
    await selectMaxCities(page, reporter);
    await selectKPIForMaxCities(page, reporter);
    await confirmAndVerifyMaxCitiesChart(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});