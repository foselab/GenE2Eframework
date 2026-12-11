import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndAuthenticate } from '../UC3/UC3_TC1.functions.js';

import { openCensusSheetSection, sortTableByMultipleColumns } from './UC3.1_TC3.functions.js';

test("UC3.1_TC3 - Visualizzazione schede censimento con ordinamento su più colonne", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.1_TC3", "Visualizzazione schede censimento con ordinamento su più colonne");

    await loginAndAuthenticate(page, null);
    await openCensusSheetSection(page, reporter);
    await sortTableByMultipleColumns(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});