import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { preconditionUC3, accessSearchSection, leaveEmptySearch, attemptSearch } from './UC3.2_TC2.functions.js';

test("UC3.2_TC2 - Ricerca senza parametri", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2_TC2", "Ricerca senza parametri");
    await preconditionUC3(page, reporter);
    await accessSearchSection(page, reporter);
    await leaveEmptySearch(page, reporter);
    await attemptSearch(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});