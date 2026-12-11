import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndAuthenticate, openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

import { insertSpecialCharsName, confirmSpecialCharsSearch, verifySpecialCharsResults } from './UC3.2.1_TC4.functions.js';

test("UC3.2.1_TC4 - Ricerca scheda censimento con caratteri speciali nel nome", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2.1_TC4", "Ricerca scheda censimento con caratteri speciali nel nome");

    await loginAndAuthenticate(page, null);
    await openCensusSheetSection(page, null);
    await insertSpecialCharsName(page, reporter);
    await confirmSpecialCharsSearch(page, reporter);
    await verifySpecialCharsResults(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});