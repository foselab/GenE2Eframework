import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndAuthenticate, openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

import { accessSearchSection, leaveSearchEmpty, attemptSearch } from './UC3.2_TC2.functions.js';

test("UC3.2_TC2 - Ricerca senza parametri", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2_TC2", "Ricerca senza parametri");

    await loginAndAuthenticate(page, null);
    await openCensusSheetSection(page, null);
    await accessSearchSection(page, reporter);
    await leaveSearchEmpty(page, reporter);
    await attemptSearch(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});