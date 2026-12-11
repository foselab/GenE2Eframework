import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndAuthenticate } from '../UC3/UC3_TC1.functions.js';

import { openCensusSheetSection, sortTableByColumn, scrollTableHorizontally } from './UC3.1_TC1.functions.js';

test("UC3.1_TC1 - Visualizzazione schede censimento con dati validi e ordinamento", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.1_TC1", "Visualizzazione schede censimento con dati validi e ordinamento");

    await loginAndAuthenticate(page, null);
    await openCensusSheetSection(page, reporter);
    await sortTableByColumn(page, reporter);
    await scrollTableHorizontally(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});