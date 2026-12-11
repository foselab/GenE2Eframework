import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndAuthenticate, openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

import { accessSearchSection, insertSpecialCharacters, executeSearch } from './UC3.2_TC5.functions.js';

test("UC3.2_TC5 - Ricerca con caratteri speciali", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2_TC5", "Ricerca con caratteri speciali");

    await loginAndAuthenticate(page, null);
    await openCensusSheetSection(page, null);
    await accessSearchSection(page, reporter);
    await insertSpecialCharacters(page, reporter);
    await executeSearch(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});