import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndOpenCensusSheet } from '../UC3.2/UC3.2_TC1.functions.js';

import { searchWithSpecialCharacters, confirmSearchWithSpecialCharacters, verifyResultsAccuracy } from './UC3.2.1_TC4.functions.js';

test("UC3.2.1_TC4 - Ricerca scheda censimento con caratteri speciali nel nome", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2.1_TC4", "Ricerca scheda censimento con caratteri speciali nel nome");

    await loginAndOpenCensusSheet(page, null);
    await searchWithSpecialCharacters(page, reporter);
    await confirmSearchWithSpecialCharacters(page, reporter);
    await verifyResultsAccuracy(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});