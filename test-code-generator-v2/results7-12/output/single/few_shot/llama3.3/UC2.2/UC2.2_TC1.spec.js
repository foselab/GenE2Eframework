import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { selectComuneAndSearchParams, confirmSearch, visualizeImpiantiDetails } from './UC2.2_TC1.functions.js';

import { loginWithValidCredentials } from '../UC2/UC2_TC1.functions.js';

test("UC2.2_TC1 - Ricerca impianti di illuminazione con parametri validi", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.2_TC1", "Ricerca impianti di illuminazione con parametri validi");

    await loginWithValidCredentials(page, null);
    const dashboardPage = new DashboardPageIlluminationSearch(page);
    await dashboardPage.open();
    await selectComuneAndSearchParams(page, reporter);
    await confirmSearch(page, reporter);
    await visualizeImpiantiDetails(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});