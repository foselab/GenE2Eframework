import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndAccessCensusSheetPage, selectDeleteOperation, cancelDeletion } from './UC3.4.2_TC2.functions.js';

test("UC3.4.2_TC2 - Annullamento eliminazione scheda censimento", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.2_TC2", "Annullamento eliminazione scheda censimento");

    await loginAndAccessCensusSheetPage(page, reporter);
    await selectDeleteOperation(page, reporter);
    await cancelDeletion(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});