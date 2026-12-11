import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { navigateToCensusSheet, selectDeleteAction, confirmDeleteAction } from './UC3.4.2_TC3.functions.js';

test("UC3.4.2_TC3 - Elimina scheda censimento non esistente", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.2_TC3", "Elimina scheda censimento non esistente");

    await navigateToCensusSheet(page, reporter);
    await selectDeleteAction(page, reporter);
    await confirmDeleteAction(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});