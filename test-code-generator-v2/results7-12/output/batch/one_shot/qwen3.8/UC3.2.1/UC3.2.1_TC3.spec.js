import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndAuthenticate, openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

import { confirmEmptySearch, verifyErrorMessage, retryWithValidName } from './UC3.2.1_TC3.functions.js';

test("UC3.2.1_TC3 - Ricerca scheda censimento con campo nome vuoto", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2.1_TC3", "Ricerca scheda censimento con campo nome vuoto");

    await loginAndAuthenticate(page, null);
    await openCensusSheetSection(page, null);
    await confirmEmptySearch(page, reporter);
    await verifyErrorMessage(page, reporter);
    await retryWithValidName(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});