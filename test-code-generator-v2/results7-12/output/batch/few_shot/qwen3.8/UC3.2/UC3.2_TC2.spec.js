import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { accessSearchSection, leaveSearchEmpty, attemptEmptySearch } from './UC3.2_TC2.functions.js';

test("UC3.2_TC2 - Ricerca senza parametri", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2_TC2", "Ricerca senza parametri");

    await accessSearchSection(page, reporter);
    await leaveSearchEmpty(page, reporter);
    await attemptEmptySearch(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});