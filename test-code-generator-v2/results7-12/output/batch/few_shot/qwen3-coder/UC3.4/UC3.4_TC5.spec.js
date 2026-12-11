import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { navigateToCensusSheet, selectAndCancelAction } from './UC3.4_TC5.functions.js';

test("UC3.4_TC5 - Annullamento dell’azione selezionata", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4_TC5", "Annullamento dell’azione selezionata");

    await navigateToCensusSheet(page, reporter);
    await selectAndCancelAction(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});