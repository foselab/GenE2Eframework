import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { setupPrecondition, openUploadModal, selectUnsupportedFile, attemptUploadAndAssertError } from './UC3.3_TC2.functions.js';

test("UC3.3_TC2 - Caricamento scheda censimento con formato non supportato", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.3_TC2", "Caricamento scheda censimento con formato non supportato");

    await setupPrecondition(page, reporter);
    await openUploadModal(page, reporter);
    await selectUnsupportedFile(page, reporter);
    await attemptUploadAndAssertError(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});