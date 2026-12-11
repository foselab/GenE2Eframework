import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { accessCensusSheetSectionWithLogin } from '../UC3.2/UC3.2_TC1.functions.js';

import { searchWithEmptyName, verifyErrorMessage, searchWithValidNameAfterError } from './UC3.2.1_TC3.functions.js';

test("UC3.2.1_TC3 - Ricerca scheda censimento con campo nome vuoto", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2.1_TC3", "Ricerca scheda censimento con campo nome vuoto");

    await accessCensusSheetSectionWithLogin(page, reporter);
    await searchWithEmptyName(page, reporter);
    await verifyErrorMessage(page, reporter);
    await searchWithValidNameAfterError(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});