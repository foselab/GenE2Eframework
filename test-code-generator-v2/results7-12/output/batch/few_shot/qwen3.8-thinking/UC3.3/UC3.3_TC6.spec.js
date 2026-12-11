import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { setupPrecondition, openUploadModal, selectSpecialCharsFile, proceedWithUpload } from './UC3.3_TC6.functions.js';

test("UC3.3_TC6 - Caricamento scheda censimento con caratteri speciali nel nome del file", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.3_TC6", "Caricamento scheda censimento con caratteri speciali nel nome del file");

    await setupPrecondition(page, reporter);
    await openUploadModal(page, reporter);
    await selectSpecialCharsFile(page, reporter);
    await proceedWithUpload(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});