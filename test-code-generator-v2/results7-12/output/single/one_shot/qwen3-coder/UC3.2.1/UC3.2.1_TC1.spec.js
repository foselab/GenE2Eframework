import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { enterSearchParameters, executeSearch, viewCensusSheetDetails } from './UC3.2.1_TC1.functions.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { navigateToCensusSheet } from '../UC3.2/UC3.2_TC1.functions.js';

test("UC3.2.1_TC1 - Ricerca scheda censimento per nome con risultati validi", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2.1_TC1", "Ricerca scheda censimento per nome con risultati validi");

    await performValidLogin(page, null);
    await navigateToCensusSheet(page, null);
    await enterSearchParameters(page, reporter);
    await executeSearch(page, reporter);
    await viewCensusSheetDetails(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});