import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { selectOneCity, selectKPIWithoutCities, tryToConfirmRequest } from './UC2.4_TC2.functions.js';

test("UC2.4_TC2 - Selezione di un solo comune per benchmarking", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.4_TC2", "Selezione di un solo comune per benchmarking");

    await selectOneCity(page, reporter);
    await selectKPIWithoutCities(page, reporter);
    await tryToConfirmRequest(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});