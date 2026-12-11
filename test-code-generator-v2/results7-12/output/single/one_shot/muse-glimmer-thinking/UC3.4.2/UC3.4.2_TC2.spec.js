import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { preconditionUC34, selectDeleteOperation, cancelDeletion } from './UC3.4.2_TC2.functions.js';

test("UC3.4.2_TC2 - Annullamento eliminazione scheda censimento", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.2_TC2", "Annullamento eliminazione scheda censimento");

    await preconditionUC34(page, null);
    await selectDeleteOperation(page, reporter);
    await cancelDeletion(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});