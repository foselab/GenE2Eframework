import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { authenticateUser, navigateToCensusSheet } from '../UC3/UC3_TC1.functions.js';

import { clickUploadButton, selectValidFile, proceedWithUpload } from './UC3.3_TC1.functions.js';

test("UC3.3_TC1 - Caricamento scheda censimento con dati validi e formato supportato", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.3_TC1", "Caricamento scheda censimento con dati validi e formato supportato");

    await authenticateUser(page, null);
    await navigateToCensusSheet(page, null);
    await clickUploadButton(page, reporter);
    await selectValidFile(page, reporter);
    await proceedWithUpload(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});