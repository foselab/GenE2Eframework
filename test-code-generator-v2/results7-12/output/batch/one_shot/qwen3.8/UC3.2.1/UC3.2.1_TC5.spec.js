import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndAuthenticate, openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

import { insertLongName, confirmLongNameSearch, verifyNoTruncation } from './UC3.2.1_TC5.functions.js';

test("UC3.2.1_TC5 - Ricerca scheda censimento con nome lungo", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2.1_TC5", "Ricerca scheda censimento con nome lungo");

    await loginAndAuthenticate(page, null);
    await openCensusSheetSection(page, null);
    await insertLongName(page, reporter);
    await confirmLongNameSearch(page, reporter);
    await verifyNoTruncation(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});