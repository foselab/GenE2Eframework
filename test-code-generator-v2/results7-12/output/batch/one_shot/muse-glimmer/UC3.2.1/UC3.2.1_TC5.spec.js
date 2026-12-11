import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { setupPrecondition, insertLongName, confirmSearch, verifyNoTruncation } from './UC3.2.1_TC5.functions.js';

test("UC3.2.1_TC5 - Ricerca scheda censimento con nome lungo", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2.1_TC5", "Ricerca scheda censimento con nome lungo");
    await setupPrecondition(page, reporter);
    await insertLongName(page, reporter);
    await confirmSearch(page, reporter);
    await verifyNoTruncation(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});