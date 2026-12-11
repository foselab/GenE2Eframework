import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { ensurePreconditionUC3, accessSearchSection, searchWithValidParams, verifySearchResults } from './UC3.2_TC1.functions.js';

test("UC3.2_TC1 - Ricerca con parametri validi", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2_TC1", "Ricerca con parametri validi");
    await ensurePreconditionUC3(page, reporter);
    await accessSearchSection(page, reporter);
    await searchWithValidParams(page, reporter);
    await verifySearchResults(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});