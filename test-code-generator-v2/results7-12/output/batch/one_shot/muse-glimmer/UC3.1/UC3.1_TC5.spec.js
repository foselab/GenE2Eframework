import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { preconditionUC3, accessCensusSection, searchTerm } from './UC3.1_TC5.functions.js';

test("UC3.1_TC5 - Visualizzazione schede censimento con ricerca", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.1_TC5", "Visualizzazione schede censimento con ricerca");
    await preconditionUC3(page, reporter);
    await accessCensusSection(page, reporter);
    await searchTerm(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});