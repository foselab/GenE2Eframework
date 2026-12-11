import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openDashboardPage, trySearchWithoutComune, checkError } from './UC2.2_TC2.functions.js';

test("UC2.2_TC2 - Ricerca senza selezionare il comune", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.2_TC2", "Ricerca senza selezionare il comune");

    await openDashboardPage(page, reporter);
    await trySearchWithoutComune(page, reporter);
    await checkError(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});