import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { navigateToCensusSheetSection, sortTableByColumn, scrollHorizontally } from './UC3.1_TC1.functions.js';

import { authenticateUser, navigateToCensusSheet } from '../UC3/UC3_TC1.functions.js';

test("UC3.1_TC1 - Visualizzazione schede censimento con dati validi e ordinamento", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.1_TC1", "Visualizzazione schede censimento con dati validi e ordinamento");

    await authenticateUser(page, null);
    await navigateToCensusSheet(page, null);
    await navigateToCensusSheetSection(page, reporter);
    await sortTableByColumn(page, reporter);
    await scrollHorizontally(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});