import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { setupPrecondition, openUploadModal, selectOversizedFile, attemptUploadAndAssertError } from './UC3.3_TC3.functions.js';

test("UC3.3_TC3 - Caricamento scheda censimento con dimensione file eccessiva", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.3_TC3", "Caricamento scheda censimento con dimensione file eccessiva");

    await setupPrecondition(page, reporter);
    await openUploadModal(page, reporter);
    await selectOversizedFile(page, reporter);
    await attemptUploadAndAssertError(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});