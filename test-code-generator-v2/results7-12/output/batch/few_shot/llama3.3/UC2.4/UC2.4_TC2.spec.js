import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndOpenDashboardPage, selectOneCity, tryToConfirm } from './UC2.4_TC2.functions.js';

test("UC2.4_TC2 - Selezione di un solo comune per benchmarking", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.4_TC2", "Selezione di un solo comune per benchmarking");

    await loginAndOpenDashboardPage(page, reporter);
    await selectOneCity(page, reporter);
    await tryToConfirm(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});