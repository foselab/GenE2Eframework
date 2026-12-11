import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { setupPrecondition, openUploadModal, selectLongNameFile, proceedWithUpload } from './UC3.3_TC5.functions.js';

test("UC3.3_TC5 - Caricamento scheda censimento con nome file troppo lungo", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.3_TC5", "Caricamento scheda censimento con nome file troppo lungo");

    await setupPrecondition(page, reporter);
    await openUploadModal(page, reporter);
    await selectLongNameFile(page, reporter);
    await proceedWithUpload(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});