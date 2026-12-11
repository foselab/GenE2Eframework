import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { navigateToCensusSheet, leaveSearchEmpty, attemptSearchWithoutParameters } from './UC3.2_TC2.functions.js';

test("UC3.2_TC2 - Ricerca senza parametri", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2_TC2", "Ricerca senza parametri");

    await navigateToCensusSheet(page, reporter);
    await leaveSearchEmpty(page, reporter);
    await attemptSearchWithoutParameters(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});