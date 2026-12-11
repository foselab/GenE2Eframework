import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndAuthenticate, openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

import { openUploadModal, selectUnsupportedFile, attemptUpload } from './UC3.3_TC2.functions.js';

test("UC3.3_TC2 - Caricamento scheda censimento con formato non supportato", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.3_TC2", "Caricamento scheda censimento con formato non supportato");

    await loginAndAuthenticate(page, null);
    await openCensusSheetSection(page, null);
    await openUploadModal(page, reporter);
    await selectUnsupportedFile(page, reporter);
    await attemptUpload(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});