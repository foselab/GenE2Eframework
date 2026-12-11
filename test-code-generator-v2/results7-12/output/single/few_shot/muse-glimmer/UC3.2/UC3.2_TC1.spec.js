import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { authenticateUser, openCensusSection } from '../UC3/UC3_TC1.functions.js';

import { accessSearchSection, insertSearchParams, executeSearch } from './UC3.2_TC1.functions.js';

test("UC3.2_TC1 - Ricerca con parametri validi", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2_TC1", "Ricerca con parametri validi");

    await authenticateUser(page, null);
    await openCensusSection(page, null);

    await accessSearchSection(page, reporter);
    await insertSearchParams(page, reporter);
    await executeSearch(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});