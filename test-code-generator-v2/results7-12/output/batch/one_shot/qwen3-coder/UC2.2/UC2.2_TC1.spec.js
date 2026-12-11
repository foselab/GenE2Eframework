import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin, navigateToDashboard } from '../UC2/UC2_TC1.functions.js';

import { selectSearchParameters, confirmSearch, viewSearchResults } from './UC2.2_TC1.functions.js';

test("UC2.2_TC1 - Ricerca impianti di illuminazione con parametri validi", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.2_TC1", "Ricerca impianti di illuminazione con parametri validi");

    await performValidLogin(page, reporter);
    await navigateToDashboard(page, reporter);
    await selectSearchParameters(page, reporter);
    await confirmSearch(page, reporter);
    await viewSearchResults(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});