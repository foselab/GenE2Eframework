import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performLoginPrecondition, openDashboard } from '../UC2/UC2_TC1.functions.js';

import { selectParameters, confirmSearch, viewDetails } from './UC2.2_TC1.functions.js';

test("UC2.2_TC1 - Ricerca impianti di illuminazione con parametri validi", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.2_TC1", "Ricerca impianti di illuminazione con parametri validi");

    await performLoginPrecondition(page, reporter);
    await openDashboard(page, reporter);
    await selectParameters(page, reporter);
    await confirmSearch(page, reporter);
    await viewDetails(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});