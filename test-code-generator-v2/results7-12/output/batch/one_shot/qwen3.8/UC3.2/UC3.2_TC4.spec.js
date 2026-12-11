import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndAuthenticate, openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

import { accessSearchSection, insertManyValidParameters, executeSearch } from './UC3.2_TC4.functions.js';

test("UC3.2_TC4 - Ricerca con molti parametri", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2_TC4", "Ricerca con molti parametri");

    await loginAndAuthenticate(page, null);
    await openCensusSheetSection(page, null);
    await accessSearchSection(page, reporter);
    await insertManyValidParameters(page, reporter);
    await executeSearch(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});