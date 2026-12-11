import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginToPlatform, openDashboard } from '../UC2/UC2_TC1.functions.js';

import { selectSingleCity, selectKPIWithSingleCity, confirmAndVerifyError } from './UC2.4_TC2.functions.js';

test("UC2.4_TC2 - Selezione di un solo comune per benchmarking", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.4_TC2", "Selezione di un solo comune per benchmarking");

    await loginToPlatform(page, null);
    await openDashboard(page, null);
    await selectSingleCity(page, reporter);
    await selectKPIWithSingleCity(page, reporter);
    await confirmAndVerifyError(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});