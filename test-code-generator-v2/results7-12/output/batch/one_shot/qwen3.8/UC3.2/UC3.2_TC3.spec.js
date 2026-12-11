import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndAuthenticate, openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

import { accessSearchSection, insertInvalidParameters, attemptSearch } from './UC3.2_TC3.functions.js';

test("UC3.2_TC3 - Ricerca con parametri non validi", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2_TC3", "Ricerca con parametri non validi");

    await loginAndAuthenticate(page, null);
    await openCensusSheetSection(page, null);
    await accessSearchSection(page, reporter);
    await insertInvalidParameters(page, reporter);
    await attemptSearch(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});