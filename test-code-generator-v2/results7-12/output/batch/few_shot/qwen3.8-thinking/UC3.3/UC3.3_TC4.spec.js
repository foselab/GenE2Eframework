import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { setupPrecondition, openUploadModal, leaveFileFieldEmpty, attemptUploadAndAssertError } from './UC3.3_TC4.functions.js';

test("UC3.3_TC4 - Caricamento scheda censimento senza selezionare file", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.3_TC4", "Caricamento scheda censimento senza selezionare file");

    await setupPrecondition(page, reporter);
    await openUploadModal(page, reporter);
    await leaveFileFieldEmpty(page, reporter);
    await attemptUploadAndAssertError(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});